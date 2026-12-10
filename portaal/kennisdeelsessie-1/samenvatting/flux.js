var Ha=Object.create;var xi=Object.defineProperty;var Ua=Object.getOwnPropertyDescriptor;var Wa=Object.getOwnPropertyNames;var qa=Object.getPrototypeOf,Xa=Object.prototype.hasOwnProperty;var Ja=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ka=(n,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Wa(e))!Xa.call(n,r)&&r!==t&&xi(n,r,{get:()=>e[r],enumerable:!(o=Ua(e,r))||o.enumerable});return n};var es=(n,e,t)=>(t=n!=null?Ha(qa(n)):{},Ka(e||!n||!n.__esModule?xi(t,"default",{value:n,enumerable:!0}):t,n));var Ga=Ja(()=>{var Na;(function(n){(function(e){var t=typeof globalThis=="object"?globalThis:typeof global=="object"?global:typeof self=="object"?self:typeof this=="object"?this:s(),o=r(n);typeof t.Reflect<"u"&&(o=r(t.Reflect,o)),e(o,t),typeof t.Reflect>"u"&&(t.Reflect=n);function r(b,M){return function(T,G){Object.defineProperty(b,T,{configurable:!0,writable:!0,value:G}),M&&M(T,G)}}function i(){try{return Function("return this;")()}catch{}}function l(){try{return(0,eval)("(function() { return this; })()")}catch{}}function s(){return i()||l()}})(function(e,t){var o=Object.prototype.hasOwnProperty,r=typeof Symbol=="function",i=r&&typeof Symbol.toPrimitive<"u"?Symbol.toPrimitive:"@@toPrimitive",l=r&&typeof Symbol.iterator<"u"?Symbol.iterator:"@@iterator",s=typeof Object.create=="function",b={__proto__:[]}instanceof Array,M=!s&&!b,T={create:s?function(){return x(Object.create(null))}:b?function(){return x({__proto__:null})}:function(){return x({})},has:M?function(a,v){return o.call(a,v)}:function(a,v){return v in a},get:M?function(a,v){return o.call(a,v)?a[v]:void 0}:function(a,v){return a[v]}},G=Object.getPrototypeOf(Function),q=typeof Map=="function"&&typeof Map.prototype.entries=="function"?Map:qe(),Y=typeof Set=="function"&&typeof Set.prototype.entries=="function"?Set:Re(),re=typeof WeakMap=="function"?WeakMap:g(),he=r?Symbol.for("@reflect-metadata:registry"):void 0,ae=V(),Ze=K(ae);function Le(a,v,u,w){if(O(u)){if(!be(a))throw new TypeError;if(!pe(v))throw new TypeError;return Te(a,v)}else{if(!be(a))throw new TypeError;if(!ie(v))throw new TypeError;if(!ie(w)&&!O(w)&&!We(w))throw new TypeError;return We(w)&&(w=void 0),u=$(u),Ue(a,v,u,w)}}e("decorate",Le);function _e(a,v){function u(w,A){if(!ie(w))throw new TypeError;if(!O(A)&&!ft(A))throw new TypeError;at(a,v,w,A)}return u}e("metadata",_e);function Be(a,v,u,w){if(!ie(u))throw new TypeError;return O(w)||(w=$(w)),at(a,v,u,w)}e("defineMetadata",Be);function Ge(a,v,u){if(!ie(v))throw new TypeError;return O(u)||(u=$(u)),lt(a,v,u)}e("hasMetadata",Ge);function Q(a,v,u){if(!ie(v))throw new TypeError;return O(u)||(u=$(u)),ce(a,v,u)}e("hasOwnMetadata",Q);function H(a,v,u){if(!ie(v))throw new TypeError;return O(u)||(u=$(u)),Ke(a,v,u)}e("getMetadata",H);function se(a,v,u){if(!ie(v))throw new TypeError;return O(u)||(u=$(u)),Ae(a,v,u)}e("getOwnMetadata",se);function ve(a,v){if(!ie(a))throw new TypeError;return O(v)||(v=$(v)),ze(a,v)}e("getMetadataKeys",ve);function Me(a,v){if(!ie(a))throw new TypeError;return O(v)||(v=$(v)),st(a,v)}e("getOwnMetadataKeys",Me);function Pe(a,v,u){if(!ie(v))throw new TypeError;if(O(u)||(u=$(u)),!ie(v))throw new TypeError;O(u)||(u=$(u));var w=le(v,u,!1);return O(w)?!1:w.OrdinaryDeleteMetadata(a,v,u)}e("deleteMetadata",Pe);function Te(a,v){for(var u=a.length-1;u>=0;--u){var w=a[u],A=w(v);if(!O(A)&&!We(A)){if(!pe(A))throw new TypeError;v=A}}return v}function Ue(a,v,u,w){for(var A=a.length-1;A>=0;--A){var ee=a[A],de=ee(v,u,w);if(!O(de)&&!We(de)){if(!ie(de))throw new TypeError;w=de}}return w}function lt(a,v,u){var w=ce(a,v,u);if(w)return!0;var A=E(v);return We(A)?!1:lt(a,A,u)}function ce(a,v,u){var w=le(v,u,!1);return O(w)?!1:_(w.OrdinaryHasOwnMetadata(a,v,u))}function Ke(a,v,u){var w=ce(a,v,u);if(w)return Ae(a,v,u);var A=E(v);if(!We(A))return Ke(a,A,u)}function Ae(a,v,u){var w=le(v,u,!1);if(!O(w))return w.OrdinaryGetOwnMetadata(a,v,u)}function at(a,v,u,w){var A=le(u,w,!0);A.OrdinaryDefineOwnMetadata(a,v,u,w)}function ze(a,v){var u=st(a,v),w=E(a);if(w===null)return u;var A=ze(w,v);if(A.length<=0)return u;if(u.length<=0)return A;for(var ee=new Y,de=[],W=0,I=u;W<I.length;W++){var z=I[W],D=ee.has(z);D||(ee.add(z),de.push(z))}for(var N=0,X=A;N<X.length;N++){var z=X[N],D=ee.has(z);D||(ee.add(z),de.push(z))}return de}function st(a,v){var u=le(a,v,!1);return u?u.OrdinaryOwnMetadataKeys(a,v):[]}function co(a){if(a===null)return 1;switch(typeof a){case"undefined":return 0;case"boolean":return 2;case"string":return 3;case"symbol":return 4;case"number":return 5;case"object":return a===null?1:6;default:return 6}}function O(a){return a===void 0}function We(a){return a===null}function fo(a){return typeof a=="symbol"}function ie(a){return typeof a=="object"?a!==null:typeof a=="function"}function vo(a,v){switch(co(a)){case 0:return a;case 1:return a;case 2:return a;case 3:return a;case 4:return a;case 5:return a}var u=v===3?"string":v===5?"number":"default",w=d(a,i);if(w!==void 0){var A=w.call(a,u);if(ie(A))throw new TypeError;return A}return ct(a,u==="default"?"number":u)}function ct(a,v){if(v==="string"){var u=a.toString;if(U(u)){var w=u.call(a);if(!ie(w))return w}var A=a.valueOf;if(U(A)){var w=A.call(a);if(!ie(w))return w}}else{var A=a.valueOf;if(U(A)){var w=A.call(a);if(!ie(w))return w}var ee=a.toString;if(U(ee)){var w=ee.call(a);if(!ie(w))return w}}throw new TypeError}function _(a){return!!a}function C(a){return""+a}function $(a){var v=vo(a,3);return fo(v)?v:C(v)}function be(a){return Array.isArray?Array.isArray(a):a instanceof Object?a instanceof Array:Object.prototype.toString.call(a)==="[object Array]"}function U(a){return typeof a=="function"}function pe(a){return typeof a=="function"}function ft(a){switch(co(a)){case 3:return!0;case 4:return!0;default:return!1}}function Mo(a,v){return a===v||a!==a&&v!==v}function d(a,v){var u=a[v];if(u!=null){if(!U(u))throw new TypeError;return u}}function f(a){var v=d(a,l);if(!U(v))throw new TypeError;var u=v.call(a);if(!ie(u))throw new TypeError;return u}function p(a){return a.value}function h(a){var v=a.next();return v.done?!1:v}function y(a){var v=a.return;v&&v.call(a)}function E(a){var v=Object.getPrototypeOf(a);if(typeof a!="function"||a===G||v!==G)return v;var u=a.prototype,w=u&&Object.getPrototypeOf(u);if(w==null||w===Object.prototype)return v;var A=w.constructor;return typeof A!="function"||A===a?v:A}function R(){var a;!O(he)&&typeof t.Reflect<"u"&&!(he in t.Reflect)&&typeof t.Reflect.defineMetadata=="function"&&(a=ue(t.Reflect));var v,u,w,A=new re,ee={registerProvider:de,getProvider:I,setProvider:D};return ee;function de(N){if(!Object.isExtensible(ee))throw new Error("Cannot add provider to a frozen registry.");switch(!0){case a===N:break;case O(v):v=N;break;case v===N:break;case O(u):u=N;break;case u===N:break;default:w===void 0&&(w=new Y),w.add(N);break}}function W(N,X){if(!O(v)){if(v.isProviderFor(N,X))return v;if(!O(u)){if(u.isProviderFor(N,X))return v;if(!O(w))for(var fe=f(w);;){var ge=h(fe);if(!ge)return;var et=p(ge);if(et.isProviderFor(N,X))return y(fe),et}}}if(!O(a)&&a.isProviderFor(N,X))return a}function I(N,X){var fe=A.get(N),ge;return O(fe)||(ge=fe.get(X)),O(ge)&&(ge=W(N,X),O(ge)||(O(fe)&&(fe=new q,A.set(N,fe)),fe.set(X,ge))),ge}function z(N){if(O(N))throw new TypeError;return v===N||u===N||!O(w)&&w.has(N)}function D(N,X,fe){if(!z(fe))throw new Error("Metadata provider not registered.");var ge=I(N,X);if(ge!==fe){if(!O(ge))return!1;var et=A.get(N);O(et)&&(et=new q,A.set(N,et)),et.set(X,fe)}return!0}}function V(){var a;return!O(he)&&ie(t.Reflect)&&Object.isExtensible(t.Reflect)&&(a=t.Reflect[he]),O(a)&&(a=R()),!O(he)&&ie(t.Reflect)&&Object.isExtensible(t.Reflect)&&Object.defineProperty(t.Reflect,he,{enumerable:!1,configurable:!1,writable:!1,value:a}),a}function K(a){var v=new re,u={isProviderFor:function(z,D){var N=v.get(z);return O(N)?!1:N.has(D)},OrdinaryDefineOwnMetadata:de,OrdinaryHasOwnMetadata:A,OrdinaryGetOwnMetadata:ee,OrdinaryOwnMetadataKeys:W,OrdinaryDeleteMetadata:I};return ae.registerProvider(u),u;function w(z,D,N){var X=v.get(z),fe=!1;if(O(X)){if(!N)return;X=new q,v.set(z,X),fe=!0}var ge=X.get(D);if(O(ge)){if(!N)return;if(ge=new q,X.set(D,ge),!a.setProvider(z,D,u))throw X.delete(D),fe&&v.delete(z),new Error("Wrong provider for target.")}return ge}function A(z,D,N){var X=w(D,N,!1);return O(X)?!1:_(X.has(z))}function ee(z,D,N){var X=w(D,N,!1);if(!O(X))return X.get(z)}function de(z,D,N,X){var fe=w(N,X,!0);fe.set(z,D)}function W(z,D){var N=[],X=w(z,D,!1);if(O(X))return N;for(var fe=X.keys(),ge=f(fe),et=0;;){var gi=h(ge);if(!gi)return N.length=et,N;var Va=p(gi);try{N[et]=Va}catch(Ya){try{y(ge)}finally{throw Ya}}et++}}function I(z,D,N){var X=w(D,N,!1);if(O(X)||!X.delete(z))return!1;if(X.size===0){var fe=v.get(D);O(fe)||(fe.delete(N),fe.size===0&&v.delete(fe))}return!0}}function ue(a){var v=a.defineMetadata,u=a.hasOwnMetadata,w=a.getOwnMetadata,A=a.getOwnMetadataKeys,ee=a.deleteMetadata,de=new re,W={isProviderFor:function(I,z){var D=de.get(I);return!O(D)&&D.has(z)?!0:A(I,z).length?(O(D)&&(D=new Y,de.set(I,D)),D.add(z),!0):!1},OrdinaryDefineOwnMetadata:v,OrdinaryHasOwnMetadata:u,OrdinaryGetOwnMetadata:w,OrdinaryOwnMetadataKeys:A,OrdinaryDeleteMetadata:ee};return W}function le(a,v,u){var w=ae.getProvider(a,v);if(!O(w))return w;if(u){if(ae.setProvider(a,v,Ze))return Ze;throw new Error("Illegal state.")}}function qe(){var a={},v=[],u=(function(){function W(I,z,D){this._index=0,this._keys=I,this._values=z,this._selector=D}return W.prototype["@@iterator"]=function(){return this},W.prototype[l]=function(){return this},W.prototype.next=function(){var I=this._index;if(I>=0&&I<this._keys.length){var z=this._selector(this._keys[I],this._values[I]);return I+1>=this._keys.length?(this._index=-1,this._keys=v,this._values=v):this._index++,{value:z,done:!1}}return{value:void 0,done:!0}},W.prototype.throw=function(I){throw this._index>=0&&(this._index=-1,this._keys=v,this._values=v),I},W.prototype.return=function(I){return this._index>=0&&(this._index=-1,this._keys=v,this._values=v),{value:I,done:!0}},W})(),w=(function(){function W(){this._keys=[],this._values=[],this._cacheKey=a,this._cacheIndex=-2}return Object.defineProperty(W.prototype,"size",{get:function(){return this._keys.length},enumerable:!0,configurable:!0}),W.prototype.has=function(I){return this._find(I,!1)>=0},W.prototype.get=function(I){var z=this._find(I,!1);return z>=0?this._values[z]:void 0},W.prototype.set=function(I,z){var D=this._find(I,!0);return this._values[D]=z,this},W.prototype.delete=function(I){var z=this._find(I,!1);if(z>=0){for(var D=this._keys.length,N=z+1;N<D;N++)this._keys[N-1]=this._keys[N],this._values[N-1]=this._values[N];return this._keys.length--,this._values.length--,Mo(I,this._cacheKey)&&(this._cacheKey=a,this._cacheIndex=-2),!0}return!1},W.prototype.clear=function(){this._keys.length=0,this._values.length=0,this._cacheKey=a,this._cacheIndex=-2},W.prototype.keys=function(){return new u(this._keys,this._values,A)},W.prototype.values=function(){return new u(this._keys,this._values,ee)},W.prototype.entries=function(){return new u(this._keys,this._values,de)},W.prototype["@@iterator"]=function(){return this.entries()},W.prototype[l]=function(){return this.entries()},W.prototype._find=function(I,z){if(!Mo(this._cacheKey,I)){this._cacheIndex=-1;for(var D=0;D<this._keys.length;D++)if(Mo(this._keys[D],I)){this._cacheIndex=D;break}}return this._cacheIndex<0&&z&&(this._cacheIndex=this._keys.length,this._keys.push(I),this._values.push(void 0)),this._cacheIndex},W})();return w;function A(W,I){return W}function ee(W,I){return I}function de(W,I){return[W,I]}}function Re(){var a=(function(){function v(){this._map=new q}return Object.defineProperty(v.prototype,"size",{get:function(){return this._map.size},enumerable:!0,configurable:!0}),v.prototype.has=function(u){return this._map.has(u)},v.prototype.add=function(u){return this._map.set(u,u),this},v.prototype.delete=function(u){return this._map.delete(u)},v.prototype.clear=function(){this._map.clear()},v.prototype.keys=function(){return this._map.keys()},v.prototype.values=function(){return this._map.keys()},v.prototype.entries=function(){return this._map.entries()},v.prototype["@@iterator"]=function(){return this.keys()},v.prototype[l]=function(){return this.keys()},v})();return a}function g(){var a=16,v=T.create(),u=w();return(function(){function I(){this._key=w()}return I.prototype.has=function(z){var D=A(z,!1);return D!==void 0?T.has(D,this._key):!1},I.prototype.get=function(z){var D=A(z,!1);return D!==void 0?T.get(D,this._key):void 0},I.prototype.set=function(z,D){var N=A(z,!0);return N[this._key]=D,this},I.prototype.delete=function(z){var D=A(z,!1);return D!==void 0?delete D[this._key]:!1},I.prototype.clear=function(){this._key=w()},I})();function w(){var I;do I="@@WeakMap@@"+W();while(T.has(v,I));return v[I]=!0,I}function A(I,z){if(!o.call(I,u)){if(!z)return;Object.defineProperty(I,u,{value:T.create()})}return I[u]}function ee(I,z){for(var D=0;D<z;++D)I[D]=Math.random()*255|0;return I}function de(I){if(typeof Uint8Array=="function"){var z=new Uint8Array(I);return typeof crypto<"u"?crypto.getRandomValues(z):typeof msCrypto<"u"?msCrypto.getRandomValues(z):ee(z,I),z}return ee(new Array(I),I)}function W(){var I=de(a);I[6]=I[6]&79|64,I[8]=I[8]&191|128;for(var z="",D=0;D<a;++D){var N=I[D];(D===4||D===6||D===8)&&(z+="-"),N<16&&(z+="0"),z+=N.toString(16).toLowerCase()}return z}}function x(a){return a.__=void 0,delete a.__,a}})})(Na||(Na={}))});var ht=class n extends HTMLElement{constructor(e=null,t){super(),this.allowCustomCSS=!0,e&&this.shadow(e,t)}static get attributePrefix(){return""}static get observedAttributes(){let t=[[`${this.attributePrefix}spacer-none`]].concat(this._observedAttributes.concat(this._observedPrefixAttributes)),o=this._observedClassAttributes.concat(this._observedPrefixClassAttributes),r=this._observedChildClassAttributes.concat(this._observedPrefixChildClassAttributes);return t.concat(o).concat(r)}static get _observedAttributes(){return[]}static get _observedClassAttributes(){return[]}static get _observedChildClassAttributes(){return[]}static get _observedPrefixAttributes(){return this._observedAttributes.map(e=>n.attributePrefix+e)}static get _observedPrefixClassAttributes(){return this._observedClassAttributes.map(e=>n.attributePrefix+e)}static get _observedPrefixChildClassAttributes(){return this._observedChildClassAttributes.map(e=>n.attributePrefix+e)}connectedCallback(){this.addCustomCSS()}attributeChangedCallback(e,t,o){let r=Object.getPrototypeOf(this).constructor;e.startsWith(n.attributePrefix)&&(e=e.replace(n.attributePrefix,"")),r._observedClassAttributes.concat(r._observedPrefixClassAttributes).filter(b=>b==e||b==n.attributePrefix+e).forEach(b=>{this.__changeAttribute(this,t,o,b)}),r._observedChildClassAttributes.concat(r._observedPrefixChildClassAttributes).filter(b=>b==e||b==n.attributePrefix+e).forEach(b=>{this.__changeAttribute(this._element,t,o,b)});let i=b=>this[`_${b.split("-").join("_")}ChangedCallback`],l=b=>{let M=b.split("-"),T=G=>`${G.charAt(0).toUpperCase()}${G.slice(1)}`;return this[`_${M.shift()}${M.map(T).join("")}ChangedCallback`]},s=l(e)||i(e)||l(`${n.attributePrefix}${e}`)||i(`${n.attributePrefix}${e}`);s&&s.call(this,t,o)}get name(){return this.getAttribute("name")}set name(e){e===null?this.removeAttribute(`${n.attributePrefix}name`):this.setAttribute(`${n.attributePrefix}name`,e)}get form(){return this.closest("form")}get _classPrefix(){return console.error("class prefix is undefined"),null}get _element(){return this._shadow?.lastElementChild||this}getAttribute(e){return super.hasAttribute(n.attributePrefix+e)?super.getAttribute(n.attributePrefix+e):super.getAttribute(e)}getTranslation(e){return vl?.i18n?.i18n[e]}hasAttribute(e){return this.getAttribute(e)!=null}shadow(e,t){this._shadow=this.attachShadow({mode:"open"}),this._shadow.innerHTML=e,t&&(this._shadow.adoptedStyleSheets=t)}_template(e){let t=document.createElement("template");return t.innerHTML=e,t.content}_changeClass(e,t,o,r){e.classList.contains((r||this._classPrefix)+t)&&e.classList.remove((r||this._classPrefix)+t),o!=null&&e.classList.add((r||this._classPrefix)+o)}_toggleClass(e,t,o){t!=null||t?e.classList.add(o):e.classList.remove(o)}_spacerNoneChangedCallback(e,t){this._toggleClass(this._element,t,"vl-u-spacer--none")}_changeTranslation(e,t){vl.i18n.i18n[e]=t}__changeAttribute(e,t,o,r,i=null){t!=o&&(this.getAttribute(r)!=null?e.classList.add((i||this._classPrefix)+r):e.classList.remove((i||this._classPrefix)+r))}addCustomCSS(){let e=this.getAttribute("custom-css");if(e&&!this.allowCustomCSS){console.warn("Custom CSS is niet toegelaten voor dit component.");return}if(e&&!this._shadow){console.warn("Dit component heeft geen shadow DOM om custom CSS aan toe te voegen.");return}if(e&&this._shadow){let t=new CSSStyleSheet;t.replaceSync(e),this._shadow.adoptedStyleSheets=[...this._shadow.adoptedStyleSheets,t]}}};var ln=globalThis,an=ln.ShadowRoot&&(ln.ShadyCSS===void 0||ln.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,jn=Symbol(),wi=new WeakMap,Co=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==jn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(an&&e===void 0){let o=t!==void 0&&t.length===1;o&&(e=wi.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&wi.set(t,e))}return e}toString(){return this.cssText}},S=n=>new Co(typeof n=="string"?n:n+"",void 0,jn),c=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((o,r,i)=>o+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[i+1],n[0]);return new Co(t,n,jn)},yi=(n,e)=>{if(an)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let o=document.createElement("style"),r=ln.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=t.cssText,n.appendChild(o)}},$n=an?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let o of e.cssRules)t+=o.cssText;return S(t)})(n):n;var{is:ts,defineProperty:os,getOwnPropertyDescriptor:ns,getOwnPropertyNames:rs,getOwnPropertySymbols:is,getPrototypeOf:ls}=Object,sn=globalThis,_i=sn.trustedTypes,as=_i?_i.emptyScript:"",ss=sn.reactiveElementPolyfillSupport,Lo=(n,e)=>n,To={toAttribute(n,e){switch(e){case Boolean:n=n?as:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},cn=(n,e)=>!ts(n,e),ki={attribute:!0,type:String,converter:To,reflect:!1,useDefault:!1,hasChanged:cn};Symbol.metadata??=Symbol("metadata"),sn.litPropertyMetadata??=new WeakMap;var ut=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ki){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let o=Symbol(),r=this.getPropertyDescriptor(e,o,t);r!==void 0&&os(this.prototype,e,r)}}static getPropertyDescriptor(e,t,o){let{get:r,set:i}=ns(this.prototype,e)??{get(){return this[t]},set(l){this[t]=l}};return{get:r,set(l){let s=r?.call(this);i?.call(this,l),this.requestUpdate(e,s,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ki}static _$Ei(){if(this.hasOwnProperty(Lo("elementProperties")))return;let e=ls(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Lo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Lo("properties"))){let t=this.properties,o=[...rs(t),...is(t)];for(let r of o)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[o,r]of t)this.elementProperties.set(o,r)}this._$Eh=new Map;for(let[t,o]of this.elementProperties){let r=this._$Eu(t,o);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let r of o)t.unshift($n(r))}else e!==void 0&&t.push($n(e));return t}static _$Eu(e,t){let o=t.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yi(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){let o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(r!==void 0&&o.reflect===!0){let i=(o.converter?.toAttribute!==void 0?o.converter:To).toAttribute(t,o.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let o=this.constructor,r=o._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=o.getPropertyOptions(r),l=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:To;this._$Em=r;let s=l.fromAttribute(t,i.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,o,r=!1,i){if(e!==void 0){let l=this.constructor;if(r===!1&&(i=this[e]),o??=l.getPropertyOptions(e),!((o.hasChanged??cn)(i,t)||o.useDefault&&o.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(l._$Eu(e,o))))return;this.C(e,t,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:r,wrapped:i},l){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,l??t??this[e]),i!==!0||l!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[r,i]of o){let{wrapped:l}=i,s=this[r];l!==!0||this._$AL.has(r)||s===void 0||this.C(r,void 0,i,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(t)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ut.elementStyles=[],ut.shadowRootOptions={mode:"open"},ut[Lo("elementProperties")]=new Map,ut[Lo("finalized")]=new Map,ss?.({ReactiveElement:ut}),(sn.reactiveElementVersions??=[]).push("2.1.2");var Zn=globalThis,Si=n=>n,fn=Zn.trustedTypes,Mi=fn?fn.createPolicy("lit-html",{createHTML:n=>n}):void 0,Bn="$lit$",mt=`lit$${Math.random().toFixed(9).slice(2)}$`,Pn="?"+mt,cs=`<${Pn}>`,jt=document,Eo=()=>jt.createComment(""),Ao=n=>n===null||typeof n!="object"&&typeof n!="function",Qn=Array.isArray,Ai=n=>Qn(n)||typeof n?.[Symbol.iterator]=="function",On=`[ 	
\f\r]`,Io=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ci=/-->/g,Li=/>/g,Gt=RegExp(`>|${On}(?:([^\\s"'>=/]+)(${On}*=${On}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ti=/'/g,Ii=/"/g,zi=/^(?:script|style|textarea|title)$/i,Vn=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),m=Vn(1),Fi=Vn(2),Di=Vn(3),je=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),Ei=new WeakMap,Rt=jt.createTreeWalker(jt,129);function Ni(n,e){if(!Qn(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Mi!==void 0?Mi.createHTML(e):e}var Gi=(n,e)=>{let t=n.length-1,o=[],r,i=e===2?"<svg>":e===3?"<math>":"",l=Io;for(let s=0;s<t;s++){let b=n[s],M,T,G=-1,q=0;for(;q<b.length&&(l.lastIndex=q,T=l.exec(b),T!==null);)q=l.lastIndex,l===Io?T[1]==="!--"?l=Ci:T[1]!==void 0?l=Li:T[2]!==void 0?(zi.test(T[2])&&(r=RegExp("</"+T[2],"g")),l=Gt):T[3]!==void 0&&(l=Gt):l===Gt?T[0]===">"?(l=r??Io,G=-1):T[1]===void 0?G=-2:(G=l.lastIndex-T[2].length,M=T[1],l=T[3]===void 0?Gt:T[3]==='"'?Ii:Ti):l===Ii||l===Ti?l=Gt:l===Ci||l===Li?l=Io:(l=Gt,r=void 0);let Y=l===Gt&&n[s+1].startsWith("/>")?" ":"";i+=l===Io?b+cs:G>=0?(o.push(M),b.slice(0,G)+Bn+b.slice(G)+mt+Y):b+mt+(G===-2?s:Y)}return[Ni(n,i+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},zo=class n{constructor({strings:e,_$litType$:t},o){let r;this.parts=[];let i=0,l=0,s=e.length-1,b=this.parts,[M,T]=Gi(e,t);if(this.el=n.createElement(M,o),Rt.currentNode=this.el.content,t===2||t===3){let G=this.el.content.firstChild;G.replaceWith(...G.childNodes)}for(;(r=Rt.nextNode())!==null&&b.length<s;){if(r.nodeType===1){if(r.hasAttributes())for(let G of r.getAttributeNames())if(G.endsWith(Bn)){let q=T[l++],Y=r.getAttribute(G).split(mt),re=/([.?@])?(.*)/.exec(q);b.push({type:1,index:i,name:re[2],strings:Y,ctor:re[1]==="."?dn:re[1]==="?"?pn:re[1]==="@"?hn:Ot}),r.removeAttribute(G)}else G.startsWith(mt)&&(b.push({type:6,index:i}),r.removeAttribute(G));if(zi.test(r.tagName)){let G=r.textContent.split(mt),q=G.length-1;if(q>0){r.textContent=fn?fn.emptyScript:"";for(let Y=0;Y<q;Y++)r.append(G[Y],Eo()),Rt.nextNode(),b.push({type:2,index:++i});r.append(G[q],Eo())}}}else if(r.nodeType===8)if(r.data===Pn)b.push({type:2,index:i});else{let G=-1;for(;(G=r.data.indexOf(mt,G+1))!==-1;)b.push({type:7,index:i}),G+=mt.length-1}i++}}static createElement(e,t){let o=jt.createElement("template");return o.innerHTML=e,o}};function $t(n,e,t=n,o){if(e===je)return e;let r=o!==void 0?t._$Co?.[o]:t._$Cl,i=Ao(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(n),r._$AT(n,t,o)),o!==void 0?(t._$Co??=[])[o]=r:t._$Cl=r),r!==void 0&&(e=$t(n,r._$AS(n,e.values),r,o)),e}var vn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:o}=this._$AD,r=(e?.creationScope??jt).importNode(t,!0);Rt.currentNode=r;let i=Rt.nextNode(),l=0,s=0,b=o[0];for(;b!==void 0;){if(l===b.index){let M;b.type===2?M=new po(i,i.nextSibling,this,e):b.type===1?M=new b.ctor(i,b.name,b.strings,this,e):b.type===6&&(M=new un(i,this,e)),this._$AV.push(M),b=o[++s]}l!==b?.index&&(i=Rt.nextNode(),l++)}return Rt.currentNode=jt,r}p(e){let t=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}},po=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,o,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=$t(this,e,t),Ao(e)?e===k||e==null||e===""?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==je&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ai(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&Ao(this._$AH)?this._$AA.nextSibling.data=e:this.T(jt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:o}=e,r=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=zo.createElement(Ni(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new vn(r,this),l=i.u(this.options);i.p(t),this.T(l),this._$AH=i}}_$AC(e){let t=Ei.get(e.strings);return t===void 0&&Ei.set(e.strings,t=new zo(e)),t}k(e){Qn(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,o,r=0;for(let i of e)r===t.length?t.push(o=new n(this.O(Eo()),this.O(Eo()),this,this.options)):o=t[r],o._$AI(i),r++;r<t.length&&(this._$AR(o&&o._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let o=Si(e).nextSibling;Si(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ot=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,r,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=k}_$AI(e,t=this,o,r){let i=this.strings,l=!1;if(i===void 0)e=$t(this,e,t,0),l=!Ao(e)||e!==this._$AH&&e!==je,l&&(this._$AH=e);else{let s=e,b,M;for(e=i[0],b=0;b<i.length-1;b++)M=$t(this,s[o+b],t,b),M===je&&(M=this._$AH[b]),l||=!Ao(M)||M!==this._$AH[b],M===k?e=k:e!==k&&(e+=(M??"")+i[b+1]),this._$AH[b]=M}l&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},dn=class extends Ot{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},pn=class extends Ot{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},hn=class extends Ot{constructor(e,t,o,r,i){super(e,t,o,r,i),this.type=5}_$AI(e,t=this){if((e=$t(this,e,t,0)??k)===je)return;let o=this._$AH,r=e===k&&o!==k||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,i=e!==k&&(o===k||r);r&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},un=class{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){$t(this,e)}},Ri={M:Bn,P:mt,A:Pn,C:1,L:Gi,R:vn,D:Ai,V:$t,I:po,H:Ot,N:pn,U:hn,B:dn,F:un},fs=Zn.litHtmlPolyfillSupport;fs?.(zo,po),(Zn.litHtmlVersions??=[]).push("3.3.3");var mn=(n,e,t)=>{let o=t?.renderBefore??e,r=o._$litPart$;if(r===void 0){let i=t?.renderBefore??null;o._$litPart$=r=new po(e.insertBefore(Eo(),i),i,void 0,t??{})}return r._$AI(n),r};var Yn=globalThis,Ie=class extends ut{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=mn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return je}};Ie._$litElement$=!0,Ie.finalized=!0,Yn.litElementHydrateSupport?.({LitElement:Ie});var vs=Yn.litElementPolyfillSupport;vs?.({LitElement:Ie});(Yn.litElementVersions??=[]).push("4.2.2");var Lt="Flanders Art Sans",ds="vlaanderen-icon",gt="./fonts",ji=`${gt}/iconfont/vlaanderen-icon`,bt=(n,e,t,o)=>c`
    @font-face {
        font-family: ${S(n)};
        src: url(${S(`${e}.woff2`)}) format('woff2'),
            url(${S(`${e}.woff`)}) format('woff');
        font-weight: ${S(t)};
        font-style: ${S(o)};
    }
`,$i=c`
    ${bt(Lt,`${gt}/flanders/sans/FlandersArtSans-Light`,300,"normal")}
    ${bt(Lt,`${gt}/flanders/sans/FlandersArtSans-Regular`,400,"normal")}
    ${bt(Lt,`${gt}/flanders/sans/FlandersArtSans-Medium`,500,"normal")}
    ${bt(Lt,`${gt}/flanders/sans/FlandersArtSans-Bold`,700,"normal")}

    ${bt(Lt,`${gt}/flanders/italic/FlandersArtSans-Light`,300,"italic")}
    ${bt(Lt,`${gt}/flanders/italic/FlandersArtSans-Regular`,400,"italic")}
    ${bt(Lt,`${gt}/flanders/italic/FlandersArtSans-Medium`,500,"italic")}
    ${bt(Lt,`${gt}/flanders/italic/FlandersArtSans-Bold`,700,"italic")}

    ${bt(ds,`${ji}`,"normal","normal")}
`;var Fo=()=>c`
    position: absolute;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    margin: -1px;
    padding: 0;
    border: 0;
    left: 0;
    top: 0;
`;var Do=(n,e)=>c`
    @keyframes ${S(n)} {
        0% {
            box-shadow: 10px -0px ${S(e)}, 20px -0px ${S(e)}, 30px 0px ${S(e)};
        }

        10% {
            box-shadow: 10px -3px ${S(e)}, 20px -0px ${S(e)}, 30px -0px ${S(e)};
        }

        20% {
            box-shadow: 10px -6px ${S(e)}, 20px -3px ${S(e)}, 30px -0px ${S(e)};
        }

        30% {
            box-shadow: 10px -3px ${S(e)}, 20px -6px ${S(e)}, 30px -3px ${S(e)};
        }

        40% {
            box-shadow: 10px -0px ${S(e)}, 20px -3px ${S(e)}, 30px -6px ${S(e)};
        }

        50% {
            box-shadow: 10px -0px ${S(e)}, 20px -0px ${S(e)}, 30px -3px ${S(e)};
        }

        60% {
            box-shadow: 10px -0px ${S(e)}, 20px -0px ${S(e)}, 30px -0px ${S(e)};
        }

        100% {
            box-shadow: 10px -0px ${S(e)}, 20px -0px ${S(e)}, 30px -0px ${S(e)};
        }
    }
`;var Zt=()=>c`
    hyphens: auto;
    hyphenate-limit-chars: 12 5 5;
    hyphenate-limit-lines: 2;
    hyphenate-limit-last: always;
    hyphenate-limit-zone: 8%;
`;var J=()=>c`
    box-shadow: none;
    outline: 3px solid var(--vl-color--focus);
    outline-offset: 2px;
`;var te=c`
    /*
    http://meyerweb.com/eric/tools/css/reset/
    v2.0 | 20110126
    License: none (public domain)
     */

    html,
    body,
    div,
    span,
    applet,
    object,
    iframe,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    p,
    blockquote,
    pre,
    a,
    abbr,
    acronym,
    address,
    big,
    cite,
    code,
    del,
    dfn,
    em,
    img,
    ins,
    kbd,
    q,
    s,
    samp,
    small,
    strike,
    strong,
    sub,
    sup,
    tt,
    var,
    b,
    u,
    i,
    center,
    dl,
    dt,
    dd,
    ol,
    ul,
    li,
    fieldset,
    form,
    label,
    legend,
    table,
    caption,
    tbody,
    tfoot,
    thead,
    tr,
    th,
    td,
    article,
    aside,
    canvas,
    details,
    embed,
    figure,
    figcaption,
    footer,
    header,
    hgroup,
    menu,
    nav,
    output,
    ruby,
    section,
    summary,
    time,
    mark,
    audio,
    video {
        margin: 0;
        padding: 0;
        border: 0;
        font-size: 100%;
        font: inherit;
        vertical-align: baseline;
    }

    strong {
        font-weight: 500;
    }

    /* HTML5 display-role reset for older browsers */
    article,
    aside,
    details,
    figcaption,
    figure,
    footer,
    header,
    hgroup,
    menu,
    nav,
    section {
        display: block;
    }
    body {
        line-height: 1;
    }
    ol,
    ul {
        list-style: none;
    }
    blockquote,
    q {
        quotes: none;
    }
    blockquote:before,
    blockquote:after,
    q:before,
    q:after {
        content: '';
        content: none;
    }
    table {
        border-collapse: collapse;
        border-spacing: 0;
    }

    button {
        background: transparent;
    }

    img {
        max-width: 100%;
    }

    button::-moz-focus-inner {
        border: 0;
    }

    :-moz-submit-invalid {
        box-shadow: none;
    }

    :-moz-ui-invalid {
        box-shadow: none;
    }
`;var Hn=`/* Uit: https://assets.vlaanderen.be/image/upload/v1746006009/repositories-prd/kleurenpaletOMG_zcsfqh.pdf */
:root {
    --vl-color--domg-hoofdkleur: #447a6d;
    --vl-color--domg-hoofdkleur-light: #47a491;
    --vl-color--domg-hoofdkleur-extra-light: #56baa4;

    --vl-color--domg-steunkleur: #6c5a44;
    --vl-color--domg-steunkleur-light: #a67d43;
    --vl-color--domg-steunkleur-extra-light: #c58835;
}`;var Un=`/* Uit Vlaanderen Design System: https://www.vlaanderen.be/vlaanderen-design-system/foundations/kleuren */
:root {
    /* \u2500\u2500 Alias definitions \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--white:                #ffffff;
    --vl-color--grey-100:             #f7f9fc;
    --vl-color--grey-200:             #eceff4;
    --vl-color--grey-300:             #cfd5dd;
    --vl-color--grey-400:             #c3cad3;
    --vl-color--grey-500:             #a7b1bf;
    --vl-color--grey-600:             #8695a8;
    --vl-color--grey-700:             #788799;
    --vl-color--grey-800:             #687483;
    /* edit FLUX: Door de transparantie is deze kleur ook conform de WCAG contrast ratio richtlijnen bij gebruik 
       op een lichtgrijze achtergrond. Getest met nieuwe en oude grijswaarden: #e8ebee, #f3f5f6, #f7f9fc, #ffffff
     */
    --vl-color--grey-800-transparent:  rgba(0, 20, 46, 0.6);
    --vl-color--grey-900:             #4d535b;
    --vl-color--grey-1000:            #333332;

    --vl-color--primary-100:          #fffdf2;
    --vl-color--primary-200:          #fffce4;
    --vl-color--primary-300:          #fff8c6;
    --vl-color--primary-400:          #fff4a1;
    --vl-color--primary-500:          #fff172;
    --vl-color--primary-600:          #ffed00;
    --vl-color--primary-700:          #e4d400;
    --vl-color--primary-800:          #c6b800;
    --vl-color--primary-900:          #a19600;
    --vl-color--primary-1000:         #726a00;
    --vl-color--primary:              var(--vl-color--primary-600);

    --vl-color--primary-niveau2-100:  #f2f9f9;
    --vl-color--primary-niveau2-200:  #e5f2f3;
    --vl-color--primary-niveau2-300:  #c8e5e7;
    --vl-color--primary-niveau2-400:  #a6d7da;
    --vl-color--primary-niveau2-500:  #7ac7cd;
    --vl-color--primary-niveau2-600:  #32b7be;
    --vl-color--primary-niveau2-700:  #2da4aa;
    --vl-color--primary-niveau2-800:  #278e93;
    --vl-color--primary-niveau2-900:  #207478;
    --vl-color--primary-niveau2-1000: #165255;
    --vl-color--primary-niveau2:      var(--vl-color--primary-niveau2-600);

    --vl-color--action-100:           #e4ebf5;
    --vl-color--action-200:           #b2ccef;
    --vl-color--action-300:           #8db4e8;
    --vl-color--action-400:           #5990de;
    --vl-color--action-500:           #2971d6;
    --vl-color--action-600:           #0055cc;
    --vl-color--action-700:           #0048ad;
    --vl-color--action-800:           #003b8e;
    --vl-color--action-900:           #002f70;
    --vl-color--action-1000:          #00265b;
    --vl-color--action:               var(--vl-color--action-600);

    --vl-color--error-100:            #fbeded;
    --vl-color--error-400:            #f1aeae;
    --vl-color--error-600:            #d2373c;
    --vl-color--error-700:            #bc3136;
    --vl-color--error-800:            #aa2729;
    --vl-color--error-900:            #852326;
    --vl-color--error:                var(--vl-color--error-600);

    --vl-color--warning-100:          #fff9e8;
    --vl-color--warning-400:          #ffe49c;
    --vl-color--warning-600:          #ffa10a;
    --vl-color--warning-700:          #d07b06;
    --vl-color--warning-800:          #9f5804;
    --vl-color--warning:              var(--vl-color--warning-600);

    --vl-color--success-100:          #ecf6ee;
    --vl-color--success-400:          #9fd5af;
    --vl-color--success-600:          #009e47;
    --vl-color--success-800:          #007a37;
    --vl-color--success:              var(--vl-color--success-600);

    --vl-color--on-primary:           var(--vl-color--grey-1000);
    --vl-color--focus-on-primary:     var(--vl-color--action-800);

    /* \u2500\u2500 Background tokens (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--background-default:          var(--vl-color--white);
    --vl-color--background-subtle:           var(--vl-color--grey-100);
    --vl-color--background-bold:             var(--vl-color--grey-300);
    --vl-color--background-bolder:           var(--vl-color--grey-600);
    --vl-color--background-disabled:         var(--vl-color--grey-300);
    --vl-color--background-disabled-subtle:  var(--vl-color--grey-100);
    --vl-color--background-inverse:          var(--vl-color--grey-800);
    --vl-color--background-action:           var(--vl-color--action);
    --vl-color--background-action-soft:      var(--vl-color--action-400);
    --vl-color--background-action-subtle:    var(--vl-color--action-100);
    --vl-color--background-selected:         var(--vl-color--action);
    --vl-color--background-primary:          var(--vl-color--primary);
    --vl-color--background-primary-subtle:   var(--vl-color--primary-100);
    --vl-color--background-error:            var(--vl-color--error-600);
    --vl-color--background-error-subtle:     var(--vl-color--error-100);
    --vl-color--background-warning:          var(--vl-color--warning-600);
    --vl-color--background-warning-subtle:   var(--vl-color--warning-100);
    --vl-color--background-success:          var(--vl-color--success-600);
    --vl-color--background-success-subtle:   var(--vl-color--success-100);
    --vl-color--background-info-subtle:      var(--vl-color--grey-200);
    --vl-color--background-backdrop:         var(--vl-color--grey-200);
    --vl-color--background-on-primary:       var(--vl-color--on-primary);

    /* \u2500\u2500 Border tokens (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--border-default:              var(--vl-color--grey-300);
    --vl-color--border-bold:                 var(--vl-color--grey-600);
    --vl-color--border-boldest:              var(--vl-color--grey-1000);
    --vl-color--border-input:                var(--vl-color--grey-600);
    --vl-color--border-disabled:             var(--vl-color--grey-300);
    --vl-color--border-inverse:              var(--vl-color--white);
    --vl-color--border-primary:              var(--vl-color--primary);
    --vl-color--border-primary-subtle:       var(--vl-color--primary-300);
    --vl-color--border-error:                var(--vl-color--error-600);
    --vl-color--border-error-subtle:         var(--vl-color--error-400);
    --vl-color--border-warning:              var(--vl-color--warning-600);
    --vl-color--border-warning-subtle:       var(--vl-color--warning-400);
    --vl-color--border-success:              var(--vl-color--success-600);
    --vl-color--border-success-subtle:       var(--vl-color--success-400);
    --vl-color--border-action:               var(--vl-color--action);
    --vl-color--border-action-subtle:        var(--vl-color--action-400);
    --vl-color--border-on-primary:           var(--vl-color--on-primary);
    --vl-color--border-focus:                var(--vl-color--action-400);
    --vl-color--border-focus-on-primary:     var(--vl-color--focus-on-primary);

    /* \u2500\u2500 Icon tokens (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--icon-default:                var(--vl-color--grey-1000);
    --vl-color--icon-subtle:                 var(--vl-color--grey-800-transparent); /* edit FLUX */
    --vl-color--icon-disabled:               var(--vl-color--grey-600);
    --vl-color--icon-inverse:                var(--vl-color--white);
    --vl-color--icon-primary:                var(--vl-color--primary);
    --vl-color--icon-action:                 var(--vl-color--action);
    --vl-color--icon-error:                  var(--vl-color--error-600);
    --vl-color--icon-warning:                var(--vl-color--warning-700);
    --vl-color--icon-success:                var(--vl-color--success-600);
    --vl-color--icon-on-primary:             var(--vl-color--on-primary);
    --vl-color--icon-on-action:              var(--vl-color--white);

    /* \u2500\u2500 Link tokens (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--link-default:                var(--vl-color--action);
    --vl-color--link-hover:                  var(--vl-color--action-800);
    --vl-color--link-active:                 var(--vl-color--action-900);

    /* \u2500\u2500 Text tokens (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--text-default:                var(--vl-color--grey-1000);
    --vl-color--text-subtle:                 var(--vl-color--grey-800-transparent); /* edit FLUX */ 
    --vl-color--text-disabled:               var(--vl-color--grey-600);
    --vl-color--text-inverse:                var(--vl-color--white);
    --vl-color--text-primary:                var(--vl-color--grey-1000);
    --vl-color--text-action:                 var(--vl-color--action);
    --vl-color--text-error:                  var(--vl-color--error-700);
    --vl-color--text-warning:                var(--vl-color--warning-800);
    --vl-color--text-success:                var(--vl-color--success-800);
    --vl-color--text-on-primary:             var(--vl-color--on-primary);
    --vl-color--text-on-action:              var(--vl-color--white);

    /* \u2500\u2500 State: Active (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--active-bg-action:            var(--vl-color--action-900);
    --vl-color--active-bg-error:             var(--vl-color--error-900);
    --vl-color--active-border-action:       var(--vl-color--action-900);
    --vl-color--active-border-error:        var(--vl-color--error-900);
    --vl-color--active-icon-action:         var(--vl-color--action-900);
    --vl-color--active-icon-error:          var(--vl-color--error-900);
    --vl-color--active-text-action:         var(--vl-color--action-900);
    --vl-color--active-text-error:          var(--vl-color--error-900);

    /* \u2500\u2500 State: Hover (reference aliases) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
    --vl-color--hover-bg-action:             var(--vl-color--action-800);
    --vl-color--hover-bg-error:              var(--vl-color--error-800);
    --vl-color--hover-border-action:        var(--vl-color--action-800);
    --vl-color--hover-border-error:         var(--vl-color--error-800);
    --vl-color--hover-icon-action:          var(--vl-color--action-800);
    --vl-color--hover-icon-error:           var(--vl-color--error-800);
    --vl-color--hover-text-action:          var(--vl-color--action-800);
    --vl-color--hover-text-error:           var(--vl-color--error-800);
}
`;var Wn=`/* Legacy kleuren */
:root {
    --vl-color--white: #ffffff;

    --vl-color--accent: #ffe615;
    --vl-color--background: var(--vl-color--white);
    --vl-color--background-alt: #f7f9fc;
    --vl-color--map-background: #ffffff;
    --vl-color--doormat-background: #33333233;

    --vl-color--text: #333332;
    --vl-color--text-alt: #687483;
    --vl-color--text-light: #8695a8;

    --vl-color--border: #cbd2da;
    --vl-color--border-alt: #8695a8;
    --vl-color--border-alt--background: #f3f5f6;

    --vl-color--action: #0055cc;
    --vl-color--action-hover: #003bb0;
    --vl-color--action-hover-background: #e6eefa;
    --vl-color--action-active: #004099; /* --vl-color--action 10% darker */
    --vl-color--action-visited: #660599;
    --vl-color--action-disabled: #687483;
    --vl-color--action-disabled-background: #cbd2d9;
    --vl-color--action-tertiary: var(--vl-color--action);
    --vl-color--action-tertiary-hover: var(--vl-color--action);
    --vl-color--action-tertiary-border: #c6cdd3;
    --vl-color--action-tertiary-border-hover: #5990de;
    
    --vl-color--error: #d2373c;
    --vl-color--error-hover: #aa2729;
    --vl-color--error-background: #fbebec;
    --vl-color--error-bg: var(--vl-color--error-background);
    --vl-color--error-text: var(--vl-color--error-hover);
    --vl-color--error-border: #f1aeae;

    --vl-color--success: #009e47;
    --vl-color--success-bg: #e6f5ed;
    --vl-color--success-text: #007a37;
    --vl-color--success-border: #99d8b5;

    --vl-color--warning: #ffa10a;
    --vl-color--warning-bg: #fff6e7;
    --vl-color--warning-text: #9f5804;
    --vl-color--warning-border: #ffd99d;

    --vl-color--focus: rgba(0, 85, 204, 0.65); /* --vl-color--action 65% opacity \u2014 8-digit hex (#0055cca6) fails in Edge outline-color context */

    --vl-color--label: #687483;
}
`;var qn=c`
    ${S(Wn)}
    ${S(Un)}
    ${S(Hn)}
`,Jf=`
${Wn}
${Un}
${Hn}
`.trim();var xt=c`
    .vl-visually-hidden,
    .vl-skip-link {
        ${Fo()};
    }

    .vl-skip-link:focus {
        position: absolute;
        height: unset;
        width: unset;
        overflow: unset;
        clip: unset;
        margin: unset;
        cursor: pointer;
        background: white;
        z-index: var(--vl-z-layer--skip-link);
        ${J()};
    }
`;var Bt=c`
    .vl-content-block {
        position: relative;
        margin: 0 auto;
        min-width: var(--vl-page--max-width);
        max-width: var(--vl-page--max-width-wide);
        padding: 0 var(--vl-spacing--medium);
        box-sizing: border-box;

        @media screen and (max-width: ${1023}px) {
            width: auto;
            min-width: var(--vl-page--min-width);
            max-width: var(--vl-page--max-width-wide);
        }

        @media screen and (max-width: ${767}px) {
            width: auto;
            min-width: 0;
            padding: 0 var(--vl-spacing--small);
        }

        &.vl-content-block--full-width {
            --vl-page--max-width-wide: 100%;

            *,
            *::before,
            *::after {
                box-sizing: border-box;
            }
        }
    }
`;var Oi=`:root {
    --vl-grid-row-gap: var(--vl-spacing--small);
    --vl-grid-col-gap: var(--vl-spacing--small);
}
`;var Zi=()=>c`
    &.vl-column--1 {
        grid-column-end: span 1;
    }
    &.vl-column--2 {
        grid-column-end: span 2;
    }
    &.vl-column--3 {
        grid-column-end: span 3;
    }
    &.vl-column--4 {
        grid-column-end: span 4;
    }
    &.vl-column--5 {
        grid-column-end: span 5;
    }
    &.vl-column--6 {
        grid-column-end: span 6;
    }
    &.vl-column--7 {
        grid-column-end: span 7;
    }
    &.vl-column--8 {
        grid-column-end: span 8;
    }
    &.vl-column--9 {
        grid-column-end: span 9;
    }
    &.vl-column--10 {
        grid-column-end: span 10;
    }
    &.vl-column--11 {
        grid-column-end: span 11;
    }
    &.vl-column--12 {
        grid-column-end: span 12;
    }

    &.vl-column--start-auto {
        grid-column-start: auto;
    }
    &.vl-column--start-1 {
        grid-column-start: 1;
    }
    &.vl-column--start-2 {
        grid-column-start: 2;
    }
    &.vl-column--start-3 {
        grid-column-start: 3;
    }
    &.vl-column--start-4 {
        grid-column-start: 4;
    }
    &.vl-column--start-5 {
        grid-column-start: 5;
    }
    &.vl-column--start-6 {
        grid-column-start: 6;
    }
    &.vl-column--start-7 {
        grid-column-start: 7;
    }
    &.vl-column--start-8 {
        grid-column-start: 8;
    }
    &.vl-column--start-9 {
        grid-column-start: 9;
    }
    &.vl-column--start-10 {
        grid-column-start: 10;
    }
    &.vl-column--start-11 {
        grid-column-start: 11;
    }
    &.vl-column--start-12 {
        grid-column-start: 12;
    }

    &.vl-column--justify-self-start {
        justify-self: start;
    }
    &.vl-column--justify-self-end {
        justify-self: end;
    }
    &.vl-column--justify-self-center {
        justify-self: center;
    }
    &.vl-column--justify-self-stretch {
        justify-self: stretch;
    }

    &.vl-column--align-self-start {
        align-self: start;
    }
    &.vl-column--align-self-end {
        align-self: end;
    }
    &.vl-column--align-self-center {
        align-self: center;
    }
    &.vl-column--align-self-stretch {
        align-self: stretch;
    }
`;var Bi=()=>c`
    &.vl-column--m-1 {
        grid-column-end: span 1;
    }
    &.vl-column--m-2 {
        grid-column-end: span 2;
    }
    &.vl-column--m-3 {
        grid-column-end: span 3;
    }
    &.vl-column--m-4 {
        grid-column-end: span 4;
    }
    &.vl-column--m-5 {
        grid-column-end: span 5;
    }
    &.vl-column--m-6 {
        grid-column-end: span 6;
    }
    &.vl-column--m-7 {
        grid-column-end: span 7;
    }
    &.vl-column--m-8 {
        grid-column-end: span 8;
    }
    &.vl-column--m-9 {
        grid-column-end: span 9;
    }
    &.vl-column--m-10 {
        grid-column-end: span 10;
    }
    &.vl-column--m-11 {
        grid-column-end: span 11;
    }
    &.vl-column--m-12 {
        grid-column-end: span 12;
    }

    &.vl-column--m-start-auto {
        grid-column-start: auto;
    }
    &.vl-column--m-start-1 {
        grid-column-start: 1;
    }
    &.vl-column--m-start-2 {
        grid-column-start: 2;
    }
    &.vl-column--m-start-3 {
        grid-column-start: 3;
    }
    &.vl-column--m-start-4 {
        grid-column-start: 4;
    }
    &.vl-column--m-start-5 {
        grid-column-start: 5;
    }
    &.vl-column--m-start-6 {
        grid-column-start: 6;
    }
    &.vl-column--m-start-7 {
        grid-column-start: 7;
    }
    &.vl-column--m-start-8 {
        grid-column-start: 8;
    }
    &.vl-column--m-start-9 {
        grid-column-start: 9;
    }
    &.vl-column--m-start-10 {
        grid-column-start: 10;
    }
    &.vl-column--m-start-11 {
        grid-column-start: 11;
    }
    &.vl-column--m-start-12 {
        grid-column-start: 12;
    }

    &.vl-column--m-justify-self-start {
        justify-self: start;
    }
    &.vl-column--m-justify-self-end {
        justify-self: end;
    }
    &.vl-column--m-justify-self-center {
        justify-self: center;
    }
    &.vl-column--m-justify-self-stretch {
        justify-self: stretch;
    }

    &.vl-column--m-align-self-start {
        align-self: start;
    }
    &.vl-column--m-align-self-end {
        align-self: end;
    }
    &.vl-column--m-align-self-center {
        align-self: center;
    }
    &.vl-column--m-align-self-stretch {
        align-self: stretch;
    }
`;var Pi=()=>c`
    &.vl-column--s-1 {
        grid-column-end: span 1;
    }
    &.vl-column--s-2 {
        grid-column-end: span 2;
    }
    &.vl-column--s-3 {
        grid-column-end: span 3;
    }
    &.vl-column--s-4 {
        grid-column-end: span 4;
    }
    &.vl-column--s-5 {
        grid-column-end: span 5;
    }
    &.vl-column--s-6 {
        grid-column-end: span 6;
    }
    &.vl-column--s-7 {
        grid-column-end: span 7;
    }
    &.vl-column--s-8 {
        grid-column-end: span 8;
    }
    &.vl-column--s-9 {
        grid-column-end: span 9;
    }
    &.vl-column--s-10 {
        grid-column-end: span 10;
    }
    &.vl-column--s-11 {
        grid-column-end: span 11;
    }
    &.vl-column--s-12 {
        grid-column-end: span 12;
    }

    &.vl-column--s-start-auto {
        grid-column-start: auto;
    }
    &.vl-column--s-start-1 {
        grid-column-start: 1;
    }
    &.vl-column--s-start-2 {
        grid-column-start: 2;
    }
    &.vl-column--s-start-3 {
        grid-column-start: 3;
    }
    &.vl-column--s-start-4 {
        grid-column-start: 4;
    }
    &.vl-column--s-start-5 {
        grid-column-start: 5;
    }
    &.vl-column--s-start-6 {
        grid-column-start: 6;
    }
    &.vl-column--s-start-7 {
        grid-column-start: 7;
    }
    &.vl-column--s-start-8 {
        grid-column-start: 8;
    }
    &.vl-column--s-start-9 {
        grid-column-start: 9;
    }
    &.vl-column--s-start-10 {
        grid-column-start: 10;
    }
    &.vl-column--s-start-11 {
        grid-column-start: 11;
    }
    &.vl-column--s-start-12 {
        grid-column-start: 12;
    }

    &.vl-column--s-justify-self-start {
        justify-self: start;
    }
    &.vl-column--s-justify-self-end {
        justify-self: end;
    }
    &.vl-column--s-justify-self-center {
        justify-self: center;
    }
    &.vl-column--s-justify-self-stretch {
        justify-self: stretch;
    }

    &.vl-column--s-align-self-start {
        align-self: start;
    }
    &.vl-column--s-align-self-end {
        align-self: end;
    }
    &.vl-column--s-align-self-center {
        align-self: center;
    }
    &.vl-column--s-align-self-stretch {
        align-self: stretch;
    }
`;var Qi=()=>c`
    &.vl-column--xs-1 {
        grid-column-end: span 1;
    }
    &.vl-column--xs-2 {
        grid-column-end: span 2;
    }
    &.vl-column--xs-3 {
        grid-column-end: span 3;
    }
    &.vl-column--xs-4 {
        grid-column-end: span 4;
    }
    &.vl-column--xs-5 {
        grid-column-end: span 5;
    }
    &.vl-column--xs-6 {
        grid-column-end: span 6;
    }
    &.vl-column--xs-7 {
        grid-column-end: span 7;
    }
    &.vl-column--xs-8 {
        grid-column-end: span 8;
    }
    &.vl-column--xs-9 {
        grid-column-end: span 9;
    }
    &.vl-column--xs-10 {
        grid-column-end: span 10;
    }
    &.vl-column--xs-11 {
        grid-column-end: span 11;
    }
    &.vl-column--xs-12 {
        grid-column-end: span 12;
    }

    &.vl-column--xs-start-auto {
        grid-column-start: auto;
    }
    &.vl-column--xs-start-1 {
        grid-column-start: 1;
    }
    &.vl-column--xs-start-2 {
        grid-column-start: 2;
    }
    &.vl-column--xs-start-3 {
        grid-column-start: 3;
    }
    &.vl-column--xs-start-4 {
        grid-column-start: 4;
    }
    &.vl-column--xs-start-5 {
        grid-column-start: 5;
    }
    &.vl-column--xs-start-6 {
        grid-column-start: 6;
    }
    &.vl-column--xs-start-7 {
        grid-column-start: 7;
    }
    &.vl-column--xs-start-8 {
        grid-column-start: 8;
    }
    &.vl-column--xs-start-9 {
        grid-column-start: 9;
    }
    &.vl-column--xs-start-10 {
        grid-column-start: 10;
    }
    &.vl-column--xs-start-11 {
        grid-column-start: 11;
    }
    &.vl-column--xs-start-12 {
        grid-column-start: 12;
    }

    &.vl-column--xs-justify-self-start {
        justify-self: start;
    }
    &.vl-column--xs-justify-self-end {
        justify-self: end;
    }
    &.vl-column--xs-justify-self-center {
        justify-self: center;
    }
    &.vl-column--xs-justify-self-stretch {
        justify-self: stretch;
    }

    &.vl-column--xs-align-self-start {
        align-self: start;
    }
    &.vl-column--xs-align-self-end {
        align-self: end;
    }
    &.vl-column--xs-align-self-center {
        align-self: center;
    }
    &.vl-column--xs-align-self-stretch {
        align-self: stretch;
    }
`;var Vi=()=>c`
    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--justify-items-start {
        justify-items: start;
    }
    &.vl-grid--justify-items-end {
        justify-items: end;
    }
    &.vl-grid--justify-items-center {
        justify-items: center;
    }
    &.vl-grid--justify-items-stretch {
        justify-items: stretch;
    }

    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--align-items-start {
        align-items: start;
    }
    &.vl-grid--align-items-end {
        align-items: end;
    }
    &.vl-grid--align-items-center {
        align-items: center;
    }
    &.vl-grid--align-items-stretch {
        align-items: stretch;
    }
`;var Yi=()=>c`
    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--m-justify-items-start {
        justify-items: start;
    }
    &.vl-grid--m-justify-items-end {
        justify-items: end;
    }
    &.vl-grid--m-justify-items-center {
        justify-items: center;
    }
    &.vl-grid--m-justify-items-stretch {
        justify-items: stretch;
    }

    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--m-align-items-start {
        align-items: start;
    }
    &.vl-grid--m-align-items-end {
        align-items: end;
    }
    &.vl-grid--m-align-items-center {
        align-items: center;
    }
    &.vl-grid--m-align-items-stretch {
        align-items: stretch;
    }
`;var Hi=()=>c`
    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--s-justify-items-start {
        justify-items: start;
    }
    &.vl-grid--s-justify-items-end {
        justify-items: end;
    }
    &.vl-grid--s-justify-items-center {
        justify-items: center;
    }
    &.vl-grid--s-justify-items-stretch {
        justify-items: stretch;
    }

    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--s-align-items-start {
        align-items: start;
    }
    &.vl-grid--s-align-items-end {
        align-items: end;
    }
    &.vl-grid--s-align-items-center {
        align-items: center;
    }
    &.vl-grid--s-align-items-stretch {
        align-items: stretch;
    }
`;var Ui=()=>c`
    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--xs-justify-items-start {
        justify-items: start;
    }
    &.vl-grid--xs-justify-items-end {
        justify-items: end;
    }
    &.vl-grid--xs-justify-items-center {
        justify-items: center;
    }
    &.vl-grid--xs-justify-items-stretch {
        justify-items: stretch;
    }

    /* in order for this to work, all elements must have a defined width and height */
    &.vl-grid--xs-align-items-start {
        align-items: start;
    }
    &.vl-grid--xs-align-items-end {
        align-items: end;
    }
    &.vl-grid--xs-align-items-center {
        align-items: center;
    }
    &.vl-grid--xs-align-items-stretch {
        align-items: stretch;
    }
`;var wt=c`
    ${S(Oi)}
    .vl-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        grid-row-gap: var(--vl-grid-row-gap);
        grid-column-gap: var(--vl-grid-col-gap);

        .vl-column {
            ${Vi()};
            ${Zi()};

            @media screen and (max-width: ${1023}px) {
                ${Yi()}
                ${Bi()}
            }

            @media screen and (max-width: ${767}px) {
                ${Hi()}
                ${Pi()}
            }

            @media screen and (max-width: ${500}px) {
                ${Qi()};
                ${Ui()};
            }
        }
    }
`;var Xn=c`
    .vl-group {
        display: flex;
        gap: 1.4rem;

        &.vl-group--column {
            flex-direction: column;
        }

        &.vl-group--stretch-children {
            & > * {
                width: 100%;
            }
        }

        &.vl-group--no-gap {
            gap: 0;
        }

        &.vl-group--no-row-gap {
            row-gap: 0;
        }

        &.vl-group--no-column-gap {
            column-gap: 0;
        }

        &.vl-group--wrap {
            flex-wrap: wrap;
        }

        &.vl-group--space-between {
            justify-content: space-between;
        }

        &.vl-group--justify-start {
            justify-content: flex-start;
        }

        &.vl-group--justify-center {
            justify-content: center;
        }

        &.vl-group--justify-end {
            justify-content: flex-end;
        }

        &.vl-group--align-start {
            align-items: flex-start;
        }

        &.vl-group--align-center {
            align-items: center;
        }

        &.vl-group--align-end {
            align-items: flex-end;
        }

        &.vl-group--baseline {
            align-items: baseline;

            vl-link::part(link),
            vl-link::part(button) {
                align-items: baseline;
            }
            vl-link::part(icon) {
                align-self: center;
            }
        }

        &.vl-group--separator-row {
            > * + * {
                &::before {
                    content: '';
                    border-left: 1px solid #cbd2da;
                    padding-left: calc(1.4rem - 1px);
                    margin-top: 0.6rem;
                    margin-bottom: 0.6rem;
                }
            }

            &.vl-group--separator-row-before {
                > :first-child::before {
                    content: '';
                    border-left: 1px solid #cbd2da;
                    padding-left: calc(1.4rem - 1px);
                    margin-top: 0.6rem;
                    margin-bottom: 0.6rem;
                }
            }

            &.vl-group--separator-row-after {
                > :last-child::after {
                    content: '';
                    border-right: 1px solid #cbd2da;
                    padding-right: calc(1.4rem - 1px);
                    margin-top: 0.6rem;
                    margin-bottom: 0.6rem;
                }
            }
        }

        &.vl-group--separator-column {
            > * + * {
                padding-top: 1.5rem;
                border-top: 1px solid #cbd2da;
            }

            &.vl-group--separator-column-before {
                > :first-child {
                    padding-top: 1.5rem;
                    border-top: 1px solid #cbd2da;
                }
            }

            &.vl-group--separator-column-after {
                > :last-child {
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid #cbd2da;
                }
            }
        }

        &.vl-group--input-group {
            gap: 0;

            :first-child:focus {
                z-index: 1;
            }
        }

        @media screen and (min-width: ${1023}px) {
            &.vl-group--collapse-l {
                flex-direction: column;
                align-items: flex-start;
            }
        }

        @media screen and (max-width: ${1023}px) {
            &.vl-group--collapse-m {
                flex-direction: column;
                align-items: flex-start;
            }
        }

        @media screen and (max-width: ${767}px) {
            &.vl-group--collapse-s {
                flex-direction: column;
                align-items: flex-start;
            }
        }

        @media screen and (max-width: ${500}px) {
            &.vl-group--collapse-xs {
                flex-direction: column;
                align-items: flex-start;
            }
        }
    }
`;var Jn=c`
    .vl-margin--small {
        margin: var(--vl-spacing--small) 0;

        @media screen and (max-width: ${767}px) {
            margin: var(--vl-spacing--normal) 0;
        }
    }

    .vl-margin--medium {
        margin: var(--vl-spacing--medium) 0;

        @media screen and (max-width: ${767}px) {
            margin: var(--vl-spacing--normal) 0;
        }
    }

    .vl-margin--no {
        margin: 0;
    }

    .vl-margin--no-bottom {
        margin-bottom: 0;
    }

    .vl-margin--no-top {
        margin-top: 0;
    }
`;var Kn=c`
    .vl-padding--small {
        padding: var(--vl-spacing--small) 0;

        @media screen and (max-width: ${767}px) {
            padding: var(--vl-spacing--normal) 0;
        }
    }

    .vl-padding--medium {
        padding: var(--vl-spacing--medium) 0;

        @media screen and (max-width: ${767}px) {
            padding: var(--vl-spacing--normal) 0;
        }
    }

    .vl-padding--no {
        padding: 0;
    }

    .vl-padding--no-bottom {
        padding-bottom: 0;
    }

    .vl-padding--no-top {
        padding-top: 0;
    }
`;var Wi=`:root {
    --vl-section--border: var(--vl-color--border-default);
    --vl-section--alt-bg: var(--vl-color--background-subtle);
    --vl-section--overlap-black-transparent: transparent;
    --vl-section--overlap-bg: var(--vl-color--background-subtle);
}
`;var Pt=c`
    ${S(Wi)}

    .vl-section {
        margin: 0 auto;
        padding: var(--vl-spacing--medium) 0 var(--vl-spacing--large);

        /* de eerste sectie krijgt bovenaan meer witruimte */
        &:first-child {
            padding-top: var(--vl-spacing--large);

            @media screen and (max-width: ${767}px) {
                padding-top: var(--vl-spacing--normal);
            }
        }

        /* opeenvolgende sectie's die geen alt-secties zijn krijgen geen top-padding */
        &:not(.vl-section--alt) + .vl-section:not(.vl-section--alt) {
            padding-top: 0;
        }

        /* alt-sectie met een achtergrond kleur */
        &.vl-section--alt {
            background-color: var(--vl-section--alt-bg);
        }

        /* smalle witruimte boven en onder */
        &.vl-section--small {
            padding: var(--vl-spacing--small) 0;

            @media screen and (max-width: ${767}px) {
                padding: var(--vl-spacing--normal) 0;
            }
        }

        /* medium witruimte boven en onder */
        &.vl-section--medium {
            padding: var(--vl-spacing--medium) 0;

            @media screen and (max-width: ${767}px) {
                padding: var(--vl-spacing--normal) 0;
            }
        }

        /*
            scheidingslijnen tussen opeenvolgende sectie's via een border bovenaan
             -> de eerste sectie heeft bovenaan geen lijn
             -> de laatste sectie heeft onderdaan geen lijn
        */
        &.vl-section--bordered + &.vl-section--bordered {
            border-top: 1px solid var(--vl-section--border);

            /* opeenvolgende 'alt' sectie's krijgen een witte scheidingslijn */
            &.vl-section--alt {
                border-top-color: var(--vl-color--white);
            }
        }

        /*
            een gewone sectie gevolgd door een alt-sectie of een alt-sectie gevolgd door een gewone sectie
             -> krijgt grote top-padding
        */
        &:not(.vl-section--alt) + &.vl-section--alt,
        &.vl-section--alt + &:not(&.vl-section--alt) {
            padding-top: var(--vl-spacing--large);

            @media screen and (max-width: ${767}px) {
                padding-top: var(--vl-spacing--medium);
            }
        }

        /*
            een sectie met daarin een kader (vl-layout), de sectie heeft bovenaan
            een witte / transparante kleur en eronder een lichtgrijze kleur
        */
        &.vl-section--overlap {
            background: linear-gradient(
                to bottom,
                var(--vl-section--overlap-black-transparent) calc(50% - 30px),
                var(--vl-section--overlap-bg) calc(50% - 30px),
                var(--vl-section--overlap-bg) 100%
            );

            .vl-content-block {
                border: 1px var(--vl-color--border) solid;
                padding-top: 50px;
                padding-bottom: 50px;
                background: var(--vl-color--white);

                @media only screen and (max-width: calc(${1280}px + 15px)) {
                    margin: 15px;
                }

                @media screen and (max-width: ${1023}px) {
                    padding-top: 20px;
                    padding-bottom: 20px;
                }
            }
        }

        /* een alt-sectie na een overlap sectie heeft geen top-padding */
        &.vl-section--overlap + &.vl-section--alt {
            padding-top: 0 !important;
        }
    }
`;var er=c`
    .vl-separator {
        border: none;
        border-bottom: 1px solid var(--vl-color--border);
        margin-top: 0;
        margin-bottom: 0;
    }

    .vl-separator-slash {
        border: none;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6.04 5.99'%3E%3Cdefs%3E%3Cstyle%3E.cls-1%7Bfill:%23bec5cf;%7D%3C/style%3E%3C/defs%3E%3Ctitle%3EAsset 1%3C/title%3E%3Cg id='Layer_2' data-name='Layer 2'%3E%3Cg id='Layer_1-2' data-name='Layer 1'%3E%3Crect class='cls-1' x='1.01' y='3.99' width='1.01' height='1'/%3E%3Crect class='cls-1' y='4.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='3.02' y='2' width='1.01' height='1'/%3E%3Crect class='cls-1' x='2.01' y='2.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='5.04' width='1.01' height='1'/%3E%3Crect class='cls-1' x='4.03' y='1' width='1.01' height='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
            repeat-x;
        background-size: 6px 6px;
        min-height: 6px;
    }

    .vl-separator-wave {
        border: none;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='19' viewBox='0 0 100 19' %3E%3Cpath d='M0,3.5c12.5,0,12.5,12,25,12s12.5-12,25-12,12.5,12,25,12,12.5-12,25-12' fill='none' stroke='%23d2d7dd' stroke-miterlimit='10' stroke-width='6'/%3E%3C/svg%3E")
            repeat-x;
        background-size: 20px 4px;
        height: 4px;
    }
`;var tr=c`
    .vl-spacer {
        margin-bottom: var(--vl-spacing--normal);
    }

    .vl-spacer-xxsmall {
        margin-bottom: var(--vl-spacing--xxsmall);
    }

    .vl-spacer-xsmall {
        margin-bottom: var(--vl-spacing--xsmall);
    }

    .vl-spacer-small {
        margin-bottom: var(--vl-spacing--small);
    }

    .vl-spacer-medium {
        margin-bottom: var(--vl-spacing--medium);
    }

    .vl-spacer-large {
        margin-bottom: var(--vl-spacing--large);

        @media screen and (max-width: ${767}px) {
            margin-bottom: var(--vl-spacing--medium);
        }
    }

    .vl-spacer-none {
        margin-bottom: 0;
    }
`;var or=c`
    .vl-stacked {
        display: flex;
        flex-direction: column;
    }

    .vl-stacked-small {
        row-gap: var(--vl-spacing--small);
    }

    .vl-stacked-medium {
        row-gap: var(--vl-spacing--medium);
    }

    .vl-stacked-large {
        row-gap: var(--vl-spacing--large);

        @media screen and (max-width: ${1023}px) {
            row-gap: var(--vl-spacing--medium);
        }
    }
`;(function(){"use strict";if(typeof document>"u"||"adoptedStyleSheets"in document)return;var n="ShadyCSS"in window&&!ShadyCSS.nativeShadow,e=document.implementation.createHTMLDocument(""),t=new WeakMap,o=typeof DOMException=="object"?Error:DOMException,r=Object.defineProperty,i=Array.prototype.forEach,l=/@import.+?;?$/gm;function s(_){var C=_.replace(l,"");return C!==_&&console.warn("@import rules are not allowed here. See https://github.com/WICG/construct-stylesheets/issues/119#issuecomment-588352418"),C.trim()}function b(_){return"isConnected"in _?_.isConnected:document.contains(_)}function M(_){return _.filter(function(C,$){return _.indexOf(C)===$})}function T(_,C){return _.filter(function($){return C.indexOf($)===-1})}function G(_){_.parentNode.removeChild(_)}function q(_){return _.shadowRoot||t.get(_)}var Y=["addRule","deleteRule","insertRule","removeRule"],re=CSSStyleSheet,he=re.prototype;he.replace=function(){return Promise.reject(new o("Can't call replace on non-constructed CSSStyleSheets."))},he.replaceSync=function(){throw new o("Failed to execute 'replaceSync' on 'CSSStyleSheet': Can't call replaceSync on non-constructed CSSStyleSheets.")};function ae(_){return typeof _=="object"?Te.isPrototypeOf(_)||he.isPrototypeOf(_):!1}function Ze(_){return typeof _=="object"?he.isPrototypeOf(_):!1}var Le=new WeakMap,_e=new WeakMap,Be=new WeakMap,Ge=new WeakMap;function Q(_,C){var $=document.createElement("style");return Be.get(_).set(C,$),_e.get(_).push(C),$}function H(_,C){return Be.get(_).get(C)}function se(_,C){Be.get(_).delete(C),_e.set(_,_e.get(_).filter(function($){return $!==C}))}function ve(_,C){requestAnimationFrame(function(){C.textContent=Le.get(_).textContent,Ge.get(_).forEach(function($){return C.sheet[$.method].apply(C.sheet,$.args)})})}function Me(_){if(!Le.has(_))throw new TypeError("Illegal invocation")}function Pe(){var _=this,C=document.createElement("style");e.body.appendChild(C),Le.set(_,C),_e.set(_,[]),Be.set(_,new WeakMap),Ge.set(_,[])}var Te=Pe.prototype;Te.replace=function(C){try{return this.replaceSync(C),Promise.resolve(this)}catch($){return Promise.reject($)}},Te.replaceSync=function(C){if(Me(this),typeof C=="string"){var $=this;Le.get($).textContent=s(C),Ge.set($,[]),_e.get($).forEach(function(be){be.isConnected()&&ve($,H($,be))})}},r(Te,"cssRules",{configurable:!0,enumerable:!0,get:function(){return Me(this),Le.get(this).sheet.cssRules}}),r(Te,"media",{configurable:!0,enumerable:!0,get:function(){return Me(this),Le.get(this).sheet.media}}),Y.forEach(function(_){Te[_]=function(){var C=this;Me(C);var $=arguments;Ge.get(C).push({method:_,args:$}),_e.get(C).forEach(function(U){if(U.isConnected()){var pe=H(C,U).sheet;pe[_].apply(pe,$)}});var be=Le.get(C).sheet;return be[_].apply(be,$)}}),r(Pe,Symbol.hasInstance,{configurable:!0,value:ae});var Ue={childList:!0,subtree:!0},lt=new WeakMap;function ce(_){var C=lt.get(_);return C||(C=new fo(_),lt.set(_,C)),C}function Ke(_){r(_.prototype,"adoptedStyleSheets",{configurable:!0,enumerable:!0,get:function(){return ce(this).sheets},set:function(C){ce(this).update(C)}})}function Ae(_,C){for(var $=document.createNodeIterator(_,NodeFilter.SHOW_ELEMENT,function(U){return q(U)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT},null,!1),be=void 0;be=$.nextNode();)C(q(be))}var at=new WeakMap,ze=new WeakMap,st=new WeakMap;function co(_,C){return C instanceof HTMLStyleElement&&ze.get(_).some(function($){return H($,_)})}function O(_){var C=at.get(_);return C instanceof Document?C.body:C}function We(_){var C=document.createDocumentFragment(),$=ze.get(_),be=st.get(_),U=O(_);be.disconnect(),$.forEach(function(pe){C.appendChild(H(pe,_)||Q(pe,_))}),U.insertBefore(C,null),be.observe(U,Ue),$.forEach(function(pe){ve(pe,H(pe,_))})}function fo(_){var C=this;C.sheets=[],at.set(C,_),ze.set(C,[]),st.set(C,new MutationObserver(function($,be){if(!document){be.disconnect();return}$.forEach(function(U){n||i.call(U.addedNodes,function(pe){pe instanceof Element&&Ae(pe,function(ft){ce(ft).connect()})}),i.call(U.removedNodes,function(pe){pe instanceof Element&&(co(C,pe)&&We(C),n||Ae(pe,function(ft){ce(ft).disconnect()}))})})}))}if(fo.prototype={isConnected:function(){var _=at.get(this);return _ instanceof Document?_.readyState!=="loading":b(_.host)},connect:function(){var _=O(this);st.get(this).observe(_,Ue),ze.get(this).length>0&&We(this),Ae(_,function(C){ce(C).connect()})},disconnect:function(){st.get(this).disconnect()},update:function(_){var C=this,$=at.get(C)===document?"Document":"ShadowRoot";if(!Array.isArray(_))throw new TypeError("Failed to set the 'adoptedStyleSheets' property on "+$+": Iterator getter is not callable.");if(!_.every(ae))throw new TypeError("Failed to set the 'adoptedStyleSheets' property on "+$+": Failed to convert value to 'CSSStyleSheet'");if(_.some(Ze))throw new TypeError("Failed to set the 'adoptedStyleSheets' property on "+$+": Can't adopt non-constructed stylesheets");C.sheets=_;var be=ze.get(C),U=M(_),pe=T(be,U);pe.forEach(function(ft){G(H(ft,C)),se(ft,C)}),ze.set(C,U),C.isConnected()&&U.length>0&&We(C)}},window.CSSStyleSheet=Pe,Ke(Document),"ShadowRoot"in window){Ke(ShadowRoot);var ie=Element.prototype,vo=ie.attachShadow;ie.attachShadow=function(C){var $=vo.call(this,C);return C.mode==="closed"&&t.set(this,$),$}}var ct=ce(document);ct.isConnected()?ct.connect():document.addEventListener("DOMContentLoaded",ct.connect.bind(ct))})();var xs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-u-visually-hidden {
  position: absolute !important;
  height: 1px;
  width: 1px;
  overflow: hidden;
  clip: rect(1px, 1px, 1px, 1px);
  margin: -1px;
  padding: 0;
  border: 0;
  left: 0;
  top: 0;
}
@media screen and (min-width: 1023px) {
  .vl-u-visually-hidden--l {
    position: absolute !important;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    margin: -1px;
    padding: 0;
    border: 0;
    left: 0;
    top: 0;
  }
}
@media screen and (max-width: 1023px) {
  .vl-u-visually-hidden--m {
    position: absolute !important;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    margin: -1px;
    padding: 0;
    border: 0;
    left: 0;
    top: 0;
  }
}
@media screen and (max-width: 767px) {
  .vl-u-visually-hidden--s {
    position: absolute !important;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    margin: -1px;
    padding: 0;
    border: 0;
    left: 0;
    top: 0;
  }
}
@media screen and (max-width: 500px) {
  .vl-u-visually-hidden--xs {
    position: absolute !important;
    height: 1px;
    width: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    margin: -1px;
    padding: 0;
    border: 0;
    left: 0;
    top: 0;
  }
}
`,No=xs;var ws=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-u-align-left {
  text-align: left !important;
}

.vl-u-align-center {
  text-align: center !important;
}

.vl-u-align-right {
  text-align: right !important;
}

@media screen and (min-width: 1023px) {
  .vl-u-align-left--l {
    text-align: left !important;
  }
  .vl-u-align-center--l {
    text-align: center !important;
  }
  .vl-u-align-right--l {
    text-align: right !important;
  }
}
@media screen and (max-width: 1023px) {
  .vl-u-align-left--m {
    text-align: left !important;
  }
  .vl-u-align-center--m {
    text-align: center !important;
  }
  .vl-u-align-right--m {
    text-align: right !important;
  }
}
@media screen and (max-width: 767px) {
  .vl-u-align-left--s {
    text-align: left !important;
  }
  .vl-u-align-center--s {
    text-align: center !important;
  }
  .vl-u-align-right--s {
    text-align: right !important;
  }
}
@media screen and (max-width: 500px) {
  .vl-u-align-left--xs {
    text-align: left !important;
  }
  .vl-u-align-center--xs {
    text-align: center !important;
  }
  .vl-u-align-right--xs {
    text-align: right !important;
  }
}
.vl-u-flex-v-left,
.vl-u-flex-v-flex-start {
  align-items: flex-start !important;
}

.vl-u-flex-v-center {
  align-items: center !important;
}

.vl-u-flex-v-right,
.vl-u-flex-v-flex-end {
  align-items: flex-end !important;
}

.vl-u-flex-v-baseline {
  align-items: baseline !important;
}

.vl-u-flex-v-stretch {
  align-items: stretch !important;
}

.vl-u-flex-align-top,
.vl-u-flex-align-flex-start {
  justify-content: flex-start !important;
}

.vl-u-flex-align-center {
  justify-content: center !important;
}

.vl-u-flex-align-bottom,
.vl-u-flex-align-flex-end {
  justify-content: flex-end !important;
}

.vl-u-flex-align-space-between {
  justify-content: space-between !important;
}

.vl-u-flex-align-space-around {
  justify-content: space-around !important;
}

.vl-u-flex-direction-row {
  flex-direction: row !important;
}

.vl-u-flex-direction-column {
  flex-direction: column !important;
}

.vl-u-flex-direction-row-reverse {
  flex-direction: row-reverse !important;
}

.vl-u-flex-direction-column-reverse {
  flex-direction: column-reverse !important;
}

.vl-u-flex-wrap-wrap {
  flex-wrap: wrap !important;
}

.vl-u-flex-wrap-nowrap {
  flex-wrap: nowrap !important;
}

.vl-u-flex-wrap-reverse {
  flex-wrap: wrap-reverse !important;
}

@media screen and (min-width: 1023px) {
  .vl-u-flex-align-left--l {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-left--l,
  .vl-u-flex-align-flex-start--l {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-center--l {
    align-items: center !important;
  }
  .vl-u-flex-align-right--l,
  .vl-u-flex-align-flex-end--l {
    align-items: flex-end !important;
  }
  .vl-u-flex-align-baseline--l {
    align-items: baseline !important;
  }
  .vl-u-flex-align-stretch--l {
    align-items: stretch !important;
  }
  .vl-u-flex-v-top--l,
  .vl-u-flex-v-flex-start--l {
    justify-content: flex-start !important;
  }
  .vl-u-flex-v-center--l {
    justify-content: center !important;
  }
  .vl-u-flex-v-bottom--l,
  .vl-u-flex-v-flex-end--l {
    justify-content: flex-end !important;
  }
  .vl-u-flex-v-space-between--l {
    justify-content: space-between !important;
  }
  .vl-u-flex-v-space-around--l {
    justify-content: space-around !important;
  }
  .vl-u-flex-direction-row--l {
    flex-direction: row !important;
  }
  .vl-u-flex-direction-column--l {
    flex-direction: column !important;
  }
  .vl-u-flex-direction-row-reverse--l {
    flex-direction: row-reverse !important;
  }
  .vl-u-flex-direction-column-reverse--l {
    flex-direction: column-reverse !important;
  }
  .vl-u-flex-wrap-wrap--l {
    flex-wrap: wrap !important;
  }
  .vl-u-flex-wrap-nowrap--l {
    flex-wrap: nowrap !important;
  }
  .vl-u-flex-wrap-reverse--l {
    flex-wrap: wrap-reverse !important;
  }
}
@media screen and (max-width: 1023px) {
  .vl-u-flex-align-left--m {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-left--m,
  .vl-u-flex-align-flex-start--m {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-center--m {
    align-items: center !important;
  }
  .vl-u-flex-align-right--m,
  .vl-u-flex-align-flex-end--m {
    align-items: flex-end !important;
  }
  .vl-u-flex-align-baseline--m {
    align-items: baseline !important;
  }
  .vl-u-flex-align-stretch--m {
    align-items: stretch !important;
  }
  .vl-u-flex-v-top--m,
  .vl-u-flex-v-flex-start--m {
    justify-content: flex-start !important;
  }
  .vl-u-flex-v-center--m {
    justify-content: center !important;
  }
  .vl-u-flex-v-bottom--m,
  .vl-u-flex-v-flex-end--m {
    justify-content: flex-end !important;
  }
  .vl-u-flex-v-space-between--m {
    justify-content: space-between !important;
  }
  .vl-u-flex-v-space-around--m {
    justify-content: space-around !important;
  }
  .vl-u-flex-direction-row--m {
    flex-direction: row !important;
  }
  .vl-u-flex-direction-column--m {
    flex-direction: column !important;
  }
  .vl-u-flex-direction-row-reverse--m {
    flex-direction: row-reverse !important;
  }
  .vl-u-flex-direction-column-reverse--m {
    flex-direction: column-reverse !important;
  }
  .vl-u-flex-wrap-wrap--m {
    flex-wrap: wrap !important;
  }
  .vl-u-flex-wrap-nowrap--m {
    flex-wrap: nowrap !important;
  }
  .vl-u-flex-wrap-reverse--m {
    flex-wrap: wrap-reverse !important;
  }
}
@media screen and (max-width: 767px) {
  .vl-u-flex-align-left--s {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-left--s,
  .vl-u-flex-align-flex-start--s {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-center--s {
    align-items: center !important;
  }
  .vl-u-flex-align-right--s,
  .vl-u-flex-align-flex-end--s {
    align-items: flex-end !important;
  }
  .vl-u-flex-align-baseline--s {
    align-items: baseline !important;
  }
  .vl-u-flex-align-stretch--s {
    align-items: stretch !important;
  }
  .vl-u-flex-v-top--s,
  .vl-u-flex-v-flex-start--s {
    justify-content: flex-start !important;
  }
  .vl-u-flex-v-center--s {
    justify-content: center !important;
  }
  .vl-u-flex-v-bottom--s,
  .vl-u-flex-v-flex-end--s {
    justify-content: flex-end !important;
  }
  .vl-u-flex-v-space-between--s {
    justify-content: space-between !important;
  }
  .vl-u-flex-v-space-around--s {
    justify-content: space-around !important;
  }
  .vl-u-flex-direction-row--s {
    flex-direction: row !important;
  }
  .vl-u-flex-direction-column--s {
    flex-direction: column !important;
  }
  .vl-u-flex-direction-row-reverse--s {
    flex-direction: row-reverse !important;
  }
  .vl-u-flex-direction-column-reverse--s {
    flex-direction: column-reverse !important;
  }
  .vl-u-flex-wrap-wrap--s {
    flex-wrap: wrap !important;
  }
  .vl-u-flex-wrap-nowrap--s {
    flex-wrap: nowrap !important;
  }
  .vl-u-flex-wrap-reverse--s {
    flex-wrap: wrap-reverse !important;
  }
}
@media screen and (max-width: 500px) {
  .vl-u-flex-align-left--xs {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-left--xs,
  .vl-u-flex-align-flex-start--xs {
    align-items: flex-start !important;
  }
  .vl-u-flex-align-center--xs {
    align-items: center !important;
  }
  .vl-u-flex-align-right--xs,
  .vl-u-flex-align-flex-end--xs {
    align-items: flex-end !important;
  }
  .vl-u-flex-align-baseline--xs {
    align-items: baseline !important;
  }
  .vl-u-flex-align-stretch--xs {
    align-items: stretch !important;
  }
  .vl-u-flex-v-top--xs,
  .vl-u-flex-v-flex-start--xs {
    justify-content: flex-start !important;
  }
  .vl-u-flex-v-center--xs {
    justify-content: center !important;
  }
  .vl-u-flex-v-bottom--xs,
  .vl-u-flex-v-flex-end--xs {
    justify-content: flex-end !important;
  }
  .vl-u-flex-v-space-between--xs {
    justify-content: space-between !important;
  }
  .vl-u-flex-v-space-around--xs {
    justify-content: space-around !important;
  }
  .vl-u-flex-direction-row--xs {
    flex-direction: row !important;
  }
  .vl-u-flex-direction-column--xs {
    flex-direction: column !important;
  }
  .vl-u-flex-direction-row-reverse--xs {
    flex-direction: row-reverse !important;
  }
  .vl-u-flex-direction-column-reverse--xs {
    flex-direction: column-reverse !important;
  }
  .vl-u-flex-wrap-wrap--xs {
    flex-wrap: wrap !important;
  }
  .vl-u-flex-wrap-nowrap--xs {
    flex-wrap: nowrap !important;
  }
  .vl-u-flex-wrap-reverse--xs {
    flex-wrap: wrap-reverse !important;
  }
}
`,nr=ws;var ys=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-u-bg {
  background-color: #fff;
}

.vl-u-bg-alt {
  background-color: #f7f9fc;
}

.vl-u-bg-error {
  background-color: #fbebec;
}

.vl-u-bg-warning {
  background-color: #fff6e7;
}

.vl-u-bg-success {
  background-color: #e6f5ed;
}
`,rr=ys;var _s=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

* {
  box-sizing: border-box;
}
*::before, *::after {
  box-sizing: inherit;
}

html {
  min-height: 100%;
  font-family: "Flanders Art Sans", sans-serif;
  font-size: 62.5%;
}

body {
  width: 100%;
  min-height: 100%;
  background: #fff;
  color: #333332;
  font-size: 1.8rem;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: none;
}
@media screen and (max-width: 767px) {
  body {
    font-size: 1.6rem;
    line-height: 1.33;
  }
}
body::before {
  display: none;
  content: "large";
}
@media screen and (max-width: 1023px) {
  body::before {
    content: "medium";
  }
}
@media screen and (min-width: 767px) {
  body::before {
    content: "medium-up";
  }
}
@media screen and (max-width: 767px) {
  body::before {
    content: "small";
  }
}
@media screen and (max-width: 500px) {
  body::before {
    content: "xsmall";
  }
}
@media screen and (min-width: 1600px) {
  body::before {
    content: "xlarge";
  }
}
`,Qt=_s;var ks=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

a {
  color: var(--vl-theme-action-color, #05c);
  text-decoration: underline;
  text-decoration-skip-ink: auto;
}
a:hover, a:focus {
  text-decoration: none;
  color: var(--vl-theme-action-hover-color, #003bb0);
}
a:focus {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
}
@supports (outline-offset: 2px) {
  a:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
@supports (outline-offset: 2px) {
  a:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
a:visited {
  color: #660599;
}

button {
  font-family: "Flanders Art Sans", sans-serif;
  cursor: pointer;
}
button:focus {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
}
@supports (outline-offset: 2px) {
  button:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}

img.vl-image--error {
  overflow-wrap: break-word;
  padding: 10px;
  line-height: 1.25;
  font-size: 1.6rem;
  color: var(--vl-theme-fg-color);
  background-color: #f7f9fc;
}

sub {
  vertical-align: sub;
  font-size: 1.2rem;
}

sup {
  vertical-align: super;
  font-size: 1.2rem;
}
`,Go=ks;var Ss=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-page {
  position: relative;
  width: 100%;
  background-color: #fff;
}
.vl-page .vl-main-content > .vl-region:last-child {
  padding-bottom: 10rem;
}
@media screen and (max-width: 767px) {
  .vl-page .vl-main-content > .vl-region:last-child {
    padding-bottom: 7rem;
  }
}

.vl-main-content {
  outline: none;
  position: relative;
}

.vl-region {
  margin: 0 auto;
  padding: 3rem 0 6rem;
}
@media screen and (max-width: 767px) {
  .vl-region {
    padding: 3rem 0;
  }
}

.vl-region:not(.vl-region--alt) + .vl-region:not(.vl-region--alt) {
  padding-top: 0;
}

.vl-region--alt {
  background-color: #f7f9fc;
}

.vl-region--overlap {
  background: linear-gradient(to bottom, transparent calc(50% - 30px), #f7f9fc calc(50% - 30px), #f7f9fc 100%);
  filter: progid:DXImageTransform.Microsoft.gradient( startColorstr="#00000000", endColorstr="#000000",GradientType=0 );
}
.vl-region--overlap .vl-layout {
  border: 1px #cbd2da solid;
  padding-top: 50px;
  padding-bottom: 50px;
  background: #fff;
}
@media only screen and (max-width: 1295px) {
  .vl-region--overlap .vl-layout {
    margin: 15px;
  }
}
@media screen and (max-width: 1023px) {
  .vl-region--overlap .vl-layout {
    padding-top: 20px;
    padding-bottom: 20px;
  }
}

.vl-region--overlap + .vl-region--alt {
  padding-top: 0 !important;
}

.vl-region:not(.vl-region--alt) + .vl-region--alt,
.vl-region--alt + .vl-region:not(.vl-region--alt) {
  padding-top: 6rem;
}
@media screen and (max-width: 767px) {
  .vl-region:not(.vl-region--alt) + .vl-region--alt,
  .vl-region--alt + .vl-region:not(.vl-region--alt) {
    padding-top: 3rem;
  }
}

.vl-region:first-child {
  padding-top: 6rem;
}
@media screen and (max-width: 767px) {
  .vl-region:first-child {
    padding-top: 2rem;
  }
}

.vl-region--small {
  padding: 1.5rem 0;
}
@media screen and (max-width: 767px) {
  .vl-region--small {
    padding: 2rem 0;
  }
}

.vl-region--medium {
  padding: 3rem 0;
}
@media screen and (max-width: 767px) {
  .vl-region--medium {
    padding: 2rem 0;
  }
}

.vl-region--bordered + .vl-region--bordered {
  border-top: 1px solid #f7f9fc;
}
.vl-region--bordered + .vl-region--bordered.vl-region--alt {
  border-top-color: #fff;
}

.vl-region.vl-region--no-space {
  padding: 0;
}

.vl-region.vl-region--no-space-bottom {
  padding-bottom: 0;
}

.vl-region.vl-region--no-space-top {
  padding-top: 0;
}

.vl-layout {
  position: relative;
  margin: 0 auto;
  min-width: 1024px;
  max-width: 1280px;
  padding: 0 3rem;
}
@media screen and (max-width: 1023px) {
  .vl-layout {
    width: auto;
    min-width: 768px;
    max-width: 1280px;
  }
}
@media screen and (max-width: 767px) {
  .vl-layout {
    width: auto;
    min-width: 0;
    padding: 0 1.5rem;
  }
}
`,ir=Ss;var Ms=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-u-mark {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(255, 197, 21, 0.3);
}

.vl-u-mark--accent {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(var(--vl-theme-primary-color-rgb, 255, 230, 21), 0.3);
}

.vl-u-mark--info {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(203, 210, 218, 0.4);
}

.vl-u-mark--success {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(0, 158, 71, 0.2);
}

.vl-u-mark--warning {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(255, 161, 10, 0.2);
}

.vl-u-mark--error {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(210, 55, 60, 0.2);
}
`,lr=Ms;var Cs=c`
html, body, div, span, applet, object, iframe,
h1, h2, h3, h4, h5, h6, p, blockquote, pre,
a, abbr, acronym, address, big, cite, code,
del, dfn, em, img, ins, kbd, q, s, samp,
small, strike, strong, sub, sup, tt, var,
b, u, i, center,
dl, dt, dd, ol, ul, li,
fieldset, form, label, legend,
table, caption, tbody, tfoot, thead, tr, th, td,
article, aside, canvas, details, embed,
figure, figcaption, footer, header, hgroup,
menu, nav, output, ruby, section, summary,
time, mark, audio, video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}

strong {
  font-weight: 500;
}

/* HTML5 display-role reset for older browsers */
article, aside, details, figcaption, figure,
footer, header, hgroup, menu, nav, section {
  display: block;
}

body {
  line-height: 1;
}

ol, ul {
  list-style: none;
}

blockquote, q {
  quotes: none;
}

blockquote:before, blockquote:after,
q:before, q:after {
  content: "";
  content: none;
}

table {
  border-collapse: collapse;
  border-spacing: 0;
}

button {
  background: transparent;
}

img {
  max-width: 100%;
}

button::-moz-focus-inner {
  border: 0;
}

:-moz-submit-invalid {
  box-shadow: none;
}

:-moz-ui-invalid {
  box-shadow: none;
}
`,yt=Cs;var Ls=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/sans/FlandersArtSans-Light.woff2") format("woff2"), url("./fonts/flanders/sans/FlandersArtSans-Light.woff") format("woff");
  font-weight: 300;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/sans/FlandersArtSans-Regular.woff2") format("woff2"), url("./fonts/flanders/sans/FlandersArtSans-Regular.woff") format("woff");
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/sans/FlandersArtSans-Medium.woff2") format("woff2"), url("./fonts/flanders/sans/FlandersArtSans-Medium.woff") format("woff");
  font-weight: 500;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/sans/FlandersArtSans-Bold.woff2") format("woff2"), url("./fonts/flanders/sans/FlandersArtSans-Bold.woff") format("woff");
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/italic/FlandersArtSans-Light.woff2") format("woff2"), url("./fonts/flanders/italic/FlandersArtSans-Light.woff") format("woff");
  font-weight: 300;
  font-style: italic;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/italic/FlandersArtSans-Regular.woff2") format("woff2"), url("./fonts/flanders/italic/FlandersArtSans-Regular.woff") format("woff");
  font-weight: 400;
  font-style: italic;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/italic/FlandersArtSans-Medium.woff2") format("woff2"), url("./fonts/flanders/italic/FlandersArtSans-Medium.woff") format("woff");
  font-weight: 500;
  font-style: italic;
}
@font-face {
  font-family: "Flanders Art Sans";
  src: url("./fonts/flanders/italic/FlandersArtSans-Bold.woff2") format("woff2"), url("./fonts/flanders/italic/FlandersArtSans-Bold.woff") format("woff");
  font-weight: 700;
  font-style: italic;
}
@font-face {
  font-family: "Flanders Art Serif";
  src: url("./fonts/flanders/serif/FlandersArtSerif-Light.woff2") format("woff2"), url("./fonts/flanders/serif/FlandersArtSerif-Light.woff") format("woff");
  font-weight: 300;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Serif";
  src: url("./fonts/flanders/serif/FlandersArtSerif-Regular.woff2") format("woff2"), url("./fonts/flanders/serif/FlandersArtSerif-Regular.woff") format("woff");
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Serif";
  src: url("./fonts/flanders/serif/FlandersArtSerif-Medium.woff2") format("woff2"), url("./fonts/flanders/serif/FlandersArtSerif-Medium.woff") format("woff");
  font-weight: 500;
  font-style: normal;
}
@font-face {
  font-family: "Flanders Art Serif";
  src: url("./fonts/flanders/serif/FlandersArtSerif-Bold.woff2") format("woff2"), url("./fonts/flanders/serif/FlandersArtSerif-Bold.woff") format("woff");
  font-weight: 700;
  font-style: normal;
}
.vl-u-text--ellipse {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.vl-u-text--uppercase {
  text-transform: uppercase;
}

.vl-u-text--lowercase {
  text-transform: lowercase;
}

.vl-u-text--capitalize::first-letter {
  text-transform: uppercase;
}

.vl-u-text--success {
  color: #007a37;
}

.vl-u-text--warning {
  color: #9f5804;
}

.vl-u-text--error {
  color: #d2373c;
}

.vl-u-text--bold {
  font-weight: 500;
}

.vl-u-text--italic {
  font-style: italic;
}

.vl-u-text--small {
  font-size: 1.4rem !important;
}

.vl-u-text--medium {
  font-size: 1.6rem !important;
}

.vl-u-text--xsmall {
  font-size: 1.2rem !important;
}

.vl-u-text--xxsmall {
  font-size: 1rem !important;
}

mark,
.vl-u-text--marked {
  background-color: transparent;
  box-shadow: inset 0 -10px 0 0 rgba(255, 197, 21, 0.3);
}
`,ar=Ls;var Ts=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@media screen and (min-width: 1023px) {
  .vl-u-visible--l {
    display: block !important;
  }
}
@media screen and (max-width: 1023px) {
  .vl-u-visible--m {
    display: block !important;
  }
}
@media screen and (max-width: 767px) {
  .vl-u-visible--s {
    display: block !important;
  }
}
@media screen and (max-width: 500px) {
  .vl-u-visible--xs {
    display: block !important;
  }
}

.vl-u-hidden {
  display: none;
}
@media screen and (min-width: 1023px) {
  .vl-u-hidden--l {
    display: none !important;
  }
}
@media screen and (max-width: 1023px) {
  .vl-u-hidden--m {
    display: none !important;
  }
}
@media screen and (max-width: 767px) {
  .vl-u-hidden--s {
    display: none !important;
  }
}
@media screen and (max-width: 500px) {
  .vl-u-hidden--xs {
    display: none !important;
  }
}
`,sr=Ts;var Is=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-alert {
  display: flex;
  position: relative;
  background-color: #e8ebee;
  border: 0.1rem solid #cfd5dd;
  padding: 2.5rem 3rem;
  border-radius: 0.3rem;
}
@media screen and (max-width: 767px) {
  .vl-alert {
    padding: 1.5rem;
  }
}
.vl-alert__close {
  display: flex;
  position: absolute;
  border: 0;
  cursor: pointer;
  top: 0.9rem;
  right: 0.9rem;
  padding: 0.5rem;
  font-size: 1.6rem;
  overflow: hidden;
}
.vl-alert__close:hover, .vl-alert__close:focus {
  color: #003bb0;
}
.vl-alert__close > .vl-vi {
  display: inline-flex;
}
.vl-alert__content-wrapper {
  display: flex;
  flex: 1;
  overflow: hidden;
}
@media screen and (max-width: 767px) {
  .vl-alert__content-wrapper {
    flex-wrap: wrap;
  }
}
.vl-alert__content {
  display: flex;
  justify-content: center;
  flex-direction: column;
  flex-basis: 100%;
}
@media screen and (max-width: 767px) {
  .vl-alert__content {
    flex-basis: auto;
    flex-grow: 1;
  }
}
.vl-alert__icon {
  flex: 0 0 auto;
  margin-right: 2.5rem;
  font-size: 2.4rem;
  line-height: 1;
}
@media screen and (max-width: 767px) {
  .vl-alert__icon {
    margin-right: 1.5rem;
    font-size: 1.6rem;
    margin-top: 3px;
  }
}
.vl-alert__title {
  font-size: 1.8rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.4rem;
  line-height: 1.44;
  margin-bottom: 0.3rem;
}
@media screen and (max-width: 767px) {
  .vl-alert__title {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }
}
.vl-alert__actions {
  margin-top: 1.5rem;
}
.vl-alert__message {
  color: #333332;
}
.vl-alert--cta::before {
  content: "";
  position: absolute;
  top: -0.1rem;
  left: -0.1rem;
  width: calc(100% + 0.2rem);
  height: 0.3rem;
  background: #05c;
}
.vl-alert--accent {
  background-color: rgba(var(--vl-theme-primary-color-rgb, 255, 230, 21), 0.1);
  border-color: rgba(var(--vl-theme-primary-color-rgb, 255, 230, 21), 0.3);
}
.vl-alert--accent .vl-alert__icon {
  color: #000;
}
.vl-alert--error {
  background-color: #fbebec;
  border-color: #edafb1;
}
.vl-alert--error .vl-alert__icon {
  color: #aa2729;
}
.vl-alert--warning {
  background-color: #fff6e7;
  border-color: #ffd99d;
}
.vl-alert--warning .vl-alert__icon {
  color: #d07b06;
}
.vl-alert--success {
  background-color: #e6f5ed;
  border-color: #99d8b5;
}
.vl-alert--success .vl-alert__icon {
  color: #007a37;
}
.vl-alert--info {
  background-color: #f7f9fc;
  border-color: #e8ebee;
}
.vl-alert--naked {
  background: transparent;
  padding: 0;
  border: 0;
  border-radius: 0;
}
.vl-alert--naked .vl-alert__icon {
  margin-right: 1.5rem;
}
.vl-alert--naked .vl-alert__content {
  display: block;
}
.vl-alert--naked .vl-alert__title {
  margin-bottom: 0;
}
.vl-alert--naked .vl-alert__title > * {
  display: inline;
}
.vl-alert--naked.vl-alert--error .vl-alert__icon {
  color: #d2373c;
}
.vl-alert--naked p {
  display: inline;
}
.vl-alert--small {
  font-size: 1.4rem;
  line-height: 1.2;
  padding: 1.5rem;
}
.vl-alert--small .vl-alert__title {
  font-size: 1.6rem;
}
.vl-alert--small .vl-alert__icon {
  width: 2rem;
  height: 2rem;
  font-size: 2rem;
  margin-right: 1.5rem;
}
.vl-alert--small .vl-alert__actions {
  margin-top: 1rem;
}
.vl-alert--large {
  padding: 5rem 5.5rem;
}
@media screen and (max-width: 767px) {
  .vl-alert--large {
    padding: 1.5rem;
  }
}
.vl-alert--large .vl-alert__title {
  font-size: 2.2rem;
}
@media screen and (max-width: 767px) {
  .vl-alert--large .vl-alert__title {
    font-size: 2rem;
  }
}
.vl-alert--center {
  align-items: center;
}

.vl-alert__image {
  width: 8rem;
  height: auto;
  margin-right: 4rem;
}
@media screen and (max-width: 767px) {
  .vl-alert__image {
    width: 7rem;
    margin-right: 1rem;
    margin-bottom: 1rem;
  }
  .vl-alert__image + .vl-alert__content {
    max-width: calc(100% - 8rem);
  }
}
@media screen and (max-width: 500px) {
  .vl-alert__image + .vl-alert__content {
    max-width: none;
  }
}
`,cr=Is;var Es=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

a.vl-button {
  cursor: pointer;
}

.vl-button {
  border-radius: 0;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  background-color: transparent;
  padding: 0;
  display: inline-flex;
  align-items: center;
  min-height: 3.5rem;
  font-size: 1.6rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  padding: 0.5rem 2rem;
  background-color: var(--vl-theme-action-color, #05c);
  text-decoration: none;
  border-radius: 0.3rem;
  color: #fff;
  text-align: center;
  outline: 0;
  max-width: 100%;
  cursor: default;
}
@media screen and (max-width: 767px) {
  .vl-button {
    font-size: 1.6rem;
    padding: 1rem;
  }
}
.vl-button:hover, .vl-button:focus {
  color: #fff;
}
.vl-button:hover {
  background-color: var(--vl-theme-action-hover-color, #003bb0);
  text-decoration: none;
}
.vl-button:focus {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
}
@supports (outline-offset: 2px) {
  .vl-button:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
.vl-button:active {
  background-color: var(--vl-theme-action-active-color, #004099);
}
.vl-button:visited {
  color: #fff;
}
.vl-button--ellipse {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vl-button--ellipse .vl-button__label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vl-button--secondary {
  background-color: transparent;
  color: var(--vl-theme-action-color, #05c);
  border: 0.2rem solid currentColor;
  transition: color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.vl-button--secondary:visited {
  color: #05c;
}
.vl-button--secondary:focus {
  color: var(--vl-theme-action-active-color, #05c);
}
.vl-button--secondary:hover, .vl-button--secondary:active {
  color: var(--vl-theme-action-hover-color, #003bb0);
  background-color: transparent;
  border-color: var(--vl-theme-action-hover-color, #003bb0);
}
.vl-button--tertiary {
  background-color: transparent;
  color: var(--vl-theme-action-color, #05c);
  border: 0.1rem #c6cdd3 solid;
  transition: background-color 0.2s, box-shadow 0.2s;
}
.vl-button--tertiary:visited {
  color: var(--vl-theme-action-color, #05c);
}
.vl-button--tertiary:focus {
  color: var(--vl-theme-action-hover-color, #05c);
  border-color: var(--vl-theme-action-hover-color, #c6cdd3);
}
.vl-button--tertiary:hover, .vl-button--tertiary:active {
  color: var(--vl-theme-action-hover-color, #05c);
  background-color: transparent;
  border-color: var(--vl-theme-action-hover-color, #5990de);
  border-width: 0.2rem;
  padding: 0 calc(2rem - 0.1rem);
}
@media screen and (max-width: 767px) {
  .vl-button--tertiary:hover, .vl-button--tertiary:active {
    padding: calc(1rem - 0.1rem);
  }
}
.vl-button--tertiary.vl-button--large:hover, .vl-button--tertiary.vl-button--large:active {
  padding: calc(2rem - 0.1rem);
  padding-top: calc(1.5rem - 0.1rem);
  padding-bottom: calc(1.5rem - 0.1rem);
}
@media screen and (max-width: 767px) {
  .vl-button--tertiary.vl-button--large:hover, .vl-button--tertiary.vl-button--large:active {
    padding-left: calc(1rem - 0.1rem);
    padding-right: calc(1rem - 0.1rem);
  }
}
.vl-button--tertiary.vl-button--loading:hover, .vl-button--tertiary.vl-button--loading:active {
  padding: 0 calc(8rem - 0.1rem) 0 calc(4rem - 0.1rem);
}
@media screen and (max-width: 767px) {
  .vl-button--tertiary.vl-button--loading:hover, .vl-button--tertiary.vl-button--loading:active {
    padding: 1rem calc(8rem - 0.1rem) 1rem calc(4rem - 0.1rem);
  }
}
.vl-button--tertiary.vl-button--loading:focus {
  color: #fff;
}
.vl-button--block {
  display: flex;
  justify-content: center;
  width: 100%;
}
.vl-button--block.vl-button--icon-after, .vl-button--block.vl-button--icon-before {
  width: 100%;
}
.vl-button--icon {
  width: 3.5rem;
}
.vl-button--icon.vl-button {
  padding: 0;
}
.vl-button--icon.vl-button .vl-button__icon {
  margin: auto;
}
.vl-button--error {
  background-color: #d2373c;
}
.vl-button--error.vl-button--secondary {
  background-color: #fff;
  color: #d2373c;
}
.vl-button--error.vl-button--secondary:visited {
  color: #d2373c;
}
.vl-button--error.vl-button--secondary:hover, .vl-button--error.vl-button--secondary:active {
  color: #aa2729;
  border-color: #aa2729;
  background-color: transparent;
}
.vl-button--error.vl-button--tertiary {
  background-color: #fff;
  color: #d2373c;
  border-color: #d2373c;
}
.vl-button--error.vl-button--tertiary:visited {
  color: #d2373c;
}
.vl-button--error.vl-button--tertiary:hover, .vl-button--error.vl-button--tertiary:active {
  color: #aa2729;
  border-color: #aa2729;
  background-color: transparent;
}
.vl-button--error:hover, .vl-button--error:active {
  color: #fff;
  background-color: #aa2729;
}
.vl-button--large {
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  font-size: 1.8rem;
}
.vl-button--wide {
  padding-left: 6rem;
  padding-right: 6rem;
}
.vl-button--narrow {
  padding-left: 1rem;
  padding-right: 1rem;
}
.vl-button--narrow.vl-button--tertiary:hover, .vl-button--narrow.vl-button--tertiary:active {
  padding: 0 calc(1rem - 0.1rem);
}
.vl-button--disabled {
  background-color: #cbd2d9;
  border-color: #cbd2d9;
  color: #687483;
  cursor: not-allowed;
}
.vl-button--disabled:hover, .vl-button--disabled:active {
  background-color: #cbd2d9;
  border-color: #cbd2d9;
  color: #687483;
}
.vl-button--loading {
  background-color: #cbd2d9;
  position: relative;
  color: #fff;
  padding: 1rem 8rem 1rem 4rem;
}
.vl-button--loading:hover, .vl-button--loading:active {
  background-color: #cbd2d9;
  color: #fff;
}
.vl-button--loading:focus {
  color: #fff;
}
.vl-button--loading::after {
  animation: waving-light infinite 1s linear;
  content: "";
  display: block;
  position: absolute;
  top: 50%;
  right: 4rem;
  margin-top: -0.2rem;
  margin-right: 3.2rem;
  width: 0.4rem;
  height: 0.4rem;
  background-color: #cbd2d9;
  border-radius: 50%;
  box-shadow: 1rem 0 #fff, 2rem 0 #fff, 3rem 0 #fff;
}
@keyframes waving-light {
  0% {
    box-shadow: 10px 0px #687483, 20px 0px #687483, 30px 0px #687483;
  }
  10% {
    box-shadow: 10px -3px #687483, 20px 0px #687483, 30px 0px #687483;
  }
  20% {
    box-shadow: 10px -6px #687483, 20px -3px #687483, 30px 0px #687483;
  }
  30% {
    box-shadow: 10px -3px #687483, 20px -6px #687483, 30px -3px #687483;
  }
  40% {
    box-shadow: 10px 0px #687483, 20px -3px #687483, 30px -6px #687483;
  }
  50% {
    box-shadow: 10px 0px #687483, 20px 0px #687483, 30px -3px #687483;
  }
  60% {
    box-shadow: 10px 0px #687483, 20px 0px #687483, 30px 0px #687483;
  }
  100% {
    box-shadow: 10px 0px #687483, 20px 0px #687483, 30px 0px #687483;
  }
}
.vl-button--naked, .vl-button--naked-action {
  background-color: transparent;
  border: 0;
  color: #333332;
}
.vl-button--naked:hover, .vl-button--naked:focus, .vl-button--naked:active, .vl-button--naked:visited, .vl-button--naked-action:hover, .vl-button--naked-action:focus, .vl-button--naked-action:active, .vl-button--naked-action:visited {
  border: 0;
  color: #333332;
  background-color: transparent;
}
.vl-button--naked.vl-button--disabled, .vl-button--naked-action.vl-button--disabled {
  color: #687483;
}
.vl-button--naked.vl-button--disabled:hover, .vl-button--naked.vl-button--disabled:focus, .vl-button--naked.vl-button--disabled:active, .vl-button--naked.vl-button--disabled:visited, .vl-button--naked-action.vl-button--disabled:hover, .vl-button--naked-action.vl-button--disabled:focus, .vl-button--naked-action.vl-button--disabled:active, .vl-button--naked-action.vl-button--disabled:visited {
  color: #687483;
}
.vl-button--naked-action {
  color: var(--vl-theme-action-color, #05c);
}
.vl-button--naked-action:hover, .vl-button--naked-action:focus, .vl-button--naked-action:active, .vl-button--naked-action:visited {
  color: var(--vl-theme-action-color, #05c);
}
.vl-button__icon {
  display: inline-flex;
}
.vl-button__icon.vl-icon {
  display: inline-flex;
}
.vl-button__icon--before {
  margin-right: 0.8rem;
}
.vl-button__icon--after {
  margin-left: 0.8rem;
}

.vl-button-group {
  display: flex;
  flex-wrap: wrap;
}
.vl-button-group .vl-button {
  margin-right: 1rem;
  margin-bottom: 1rem;
}
`,fr=Es;var As=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-content-header {
  background-color: var(--vl-theme-primary-color);
  min-width: 768px;
  overflow: hidden;
  max-height: 40rem;
  min-height: 10rem;
  position: relative;
  color: #333332;
}
@media screen and (max-width: 767px) {
  .vl-content-header > .vl-layout {
    position: static;
  }
}
.vl-content-header__logo-wrapper {
  display: flex;
  align-items: center;
}
.vl-content-header__logo-wrapper + * {
  margin-top: 0.4rem;
}
.vl-content-header__wrapper {
  overflow: hidden;
}
.vl-content-header--has-logo {
  background-color: #fff;
}
.vl-content-header--no-image {
  border-bottom: 1px solid #cbd2da;
}
@media screen and (max-width: 767px) {
  .vl-content-header {
    min-width: 0;
    max-height: none;
    display: none;
  }
  .vl-content-header.vl-content-header--show-mobile {
    display: block;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header:not(.vl-content-header--show-mobile) .vl-content-header__context {
    position: absolute;
    float: none;
    left: 0;
    max-width: 100%;
    bottom: 100%;
    margin-bottom: 1rem;
    padding: 0.3rem 1rem 0.4rem;
  }
}

.vl-content-header--alt .vl-content-header__context__content, .vl-content-header--alt .vl-content-header__context__link,
.vl-content-header--alt .vl-content-header__title__content,
.vl-content-header--alt .vl-content-header__title__link {
  color: #333332;
}
.vl-content-header--alt .vl-content-header__context__content:hover, .vl-content-header--alt .vl-content-header__context__content:focus, .vl-content-header--alt .vl-content-header__context__link:hover, .vl-content-header--alt .vl-content-header__context__link:focus,
.vl-content-header--alt .vl-content-header__title__content:hover,
.vl-content-header--alt .vl-content-header__title__content:focus,
.vl-content-header--alt .vl-content-header__title__link:hover,
.vl-content-header--alt .vl-content-header__title__link:focus {
  color: #333332;
  background: linear-gradient(-110deg, transparent 20px, var(--vl-theme-primary-color-70) 21px);
}
.vl-content-header--alt .vl-content-header__context__content,
.vl-content-header--alt .vl-content-header__title__content {
  background-color: var(--vl-theme-primary-color);
}
.vl-content-header--alt .vl-content-header__context__content:hover, .vl-content-header--alt .vl-content-header__context__content:focus,
.vl-content-header--alt .vl-content-header__title__content:hover,
.vl-content-header--alt .vl-content-header__title__content:focus {
  background: var(--vl-theme-primary-color-70);
}
.vl-content-header--alt.vl-content-header--has-context .vl-content-header__title__link {
  background: linear-gradient(70deg, transparent 20px, var(--vl-theme-primary-color) 21px);
}
.vl-content-header--alt.vl-content-header--has-context .vl-content-header__title__link:hover, .vl-content-header--alt.vl-content-header--has-context .vl-content-header__title__link:focus {
  background: linear-gradient(70deg, transparent 20px, var(--vl-theme-primary-color-70) 21px);
}

.vl-content-header__bg {
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  max-height: 40rem;
}
.vl-content-header__bg img {
  position: absolute;
  top: -9999px;
  bottom: -9999px;
  left: -9999px;
  right: -9999px;
  margin: auto;
  width: auto;
  height: auto;
  min-width: 100%;
  min-height: 100%;
  display: block;
  max-width: none;
}
@supports (object-fit: cover) {
  .vl-content-header__bg img {
    object-fit: cover;
    object-position: center;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }
}
.vl-content-header--half-image .vl-content-header__bg {
  position: absolute;
  left: 50%;
  right: -20%;
  transform: skew(20deg);
  overflow: hidden;
  transform-origin: 100% 50%;
}
.vl-content-header--half-image .vl-content-header__bg img {
  transform-origin: 100% 0%;
  transform: skew(-20deg);
}

.vl-content-header--large, .vl-content-header--small, .vl-content-header--xsmall {
  max-height: none;
}
.vl-content-header--large .vl-content-header__wrapper, .vl-content-header--small .vl-content-header__wrapper, .vl-content-header--xsmall .vl-content-header__wrapper {
  display: flex;
  flex-direction: row;
}
.vl-content-header--large .vl-content-header__wrapper > .vl-layout, .vl-content-header--small .vl-content-header__wrapper > .vl-layout, .vl-content-header--xsmall .vl-content-header__wrapper > .vl-layout {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex: 1 1 auto;
}
.vl-content-header--large .vl-content-header__content, .vl-content-header--small .vl-content-header__content, .vl-content-header--xsmall .vl-content-header__content {
  position: relative;
  bottom: auto;
}
.vl-content-header--large .vl-content-header__content > *, .vl-content-header--small .vl-content-header__content > *, .vl-content-header--xsmall .vl-content-header__content > * {
  vertical-align: bottom;
}
.vl-content-header--small .vl-content-header__wrapper > .vl-layout {
  min-height: 15rem;
  padding-top: 4rem;
  padding-bottom: 4rem;
}
@media screen and (max-width: 1023px) {
  .vl-content-header--small .vl-content-header__wrapper > .vl-layout {
    min-height: 11rem;
    padding-bottom: 2rem;
    padding-top: 2rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header--small .vl-content-header__wrapper > .vl-layout {
    min-height: 8rem;
    padding-bottom: 1rem;
    padding-top: 1rem;
  }
}
.vl-content-header--large .vl-content-header__wrapper > .vl-layout {
  min-height: 31.5rem;
  padding-bottom: 6rem;
  padding-top: 6rem;
}
@media screen and (max-width: 1023px) {
  .vl-content-header--large .vl-content-header__wrapper > .vl-layout {
    min-height: 25.5rem;
    padding-bottom: 3rem;
    padding-top: 3rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header--large .vl-content-header__wrapper > .vl-layout {
    min-height: 11rem;
    padding-bottom: 2rem;
    padding-top: 2rem;
  }
}
.vl-content-header--xsmall {
  min-height: 9.5rem;
}
@media screen and (max-width: 767px) {
  .vl-content-header--xsmall {
    min-height: 5.5rem;
  }
}
.vl-content-header--xsmall .vl-content-header {
  min-height: 9.5rem;
}
.vl-content-header--xsmall .vl-content-header__wrapper > .vl-layout {
  min-height: 9.5rem;
  padding-bottom: 2.5rem;
  padding-top: 2.5rem;
}
@media screen and (max-width: 767px) {
  .vl-content-header--xsmall .vl-content-header__wrapper > .vl-layout {
    min-height: 5.5rem;
    padding-bottom: 1.5rem;
    padding-top: 1.5rem;
  }
}

.vl-content-header__logo {
  background-color: #fff;
  white-space: nowrap;
  position: relative;
  color: #333332;
  display: inline-block;
  vertical-align: middle;
}
.vl-content-header__logo__img {
  background-color: var(--vl-theme-primary-color);
  width: 8rem;
  height: 9rem;
  display: inline-block;
  vertical-align: middle;
  position: relative;
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__img {
    width: 4.5rem;
    height: 5rem;
  }
}
.vl-content-header__logo__img svg {
  width: 3.9rem;
  height: 6rem;
  margin-top: 1.5rem;
  margin-left: 1.5rem;
  fill: #333332;
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__img svg {
    width: 2.9rem;
    height: 3rem;
    margin-top: 1rem;
    margin-left: 0.3rem;
  }
}
.vl-content-header__logo__img::after {
  display: block;
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  border-top: 9rem solid #fff;
  border-left: 3.0781812899rem solid transparent;
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__img::after {
    border-top: 5rem solid #fff;
    border-left: 1.7101007166rem solid transparent;
  }
}
.vl-content-header--no-image .vl-content-header__logo__img, .vl-content-header--half-image .vl-content-header__logo__img {
  background-color: transparent;
}
.vl-content-header--no-image .vl-content-header__logo__img::after, .vl-content-header--half-image .vl-content-header__logo__img::after {
  height: 100%;
  border: 0;
  width: 1px;
  background-color: #333332;
  transform: rotate(-20deg);
  transform-origin: 100% 80%;
}
.vl-content-header--no-image .vl-content-header__logo, .vl-content-header--half-image .vl-content-header__logo {
  background-color: transparent;
  color: #333332;
}
.vl-content-header__logo__text {
  display: inline-block;
  vertical-align: middle;
  position: relative;
  padding-right: 2rem;
  margin-left: -0.2rem;
  line-height: 1;
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__text {
    padding-right: 1rem;
  }
}
.vl-content-header__logo__title {
  font-weight: 500;
  font-size: 3rem;
  margin-bottom: 0.3rem;
}
@media screen and (max-width: 1023px) {
  .vl-content-header__logo__title {
    font-size: 2.4rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__title {
    font-size: 1.6rem;
  }
}
.vl-content-header__logo__tagline {
  display: block;
  font-size: 1.7rem;
  margin-left: 5px;
  font-weight: normal;
  margin-top: 2px;
}
@media screen and (max-width: 1023px) {
  .vl-content-header__logo__tagline {
    font-size: 1.35rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header__logo__tagline {
    margin-left: 3px;
    font-size: 1.1rem;
  }
}

.vl-content-header__entity-logo + .vl-content-header__logo {
  vertical-align: top;
  margin-left: -1.5rem;
}
@media screen and (max-width: 1023px) {
  .vl-content-header__entity-logo + .vl-content-header__logo {
    margin-left: -1.5rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header__entity-logo + .vl-content-header__logo {
    display: none;
  }
}

.vl-content-header__entity-logo {
  display: inline-block;
  vertical-align: top;
  padding: 1rem 2rem;
  font-size: 2.6rem;
  line-height: 0.95;
  text-transform: uppercase;
  background-color: var(--vl-theme-primary-color);
  color: #333332;
  text-decoration: none;
}
.vl-content-header__entity-logo--right {
  text-align: right;
}
.vl-content-header__entity-logo--lowercase {
  text-transform: none;
}
.vl-content-header__entity-logo--serif {
  font-family: "Flanders Art Serif", serif;
}
.vl-content-header__entity-logo--neutral {
  color: #333332;
}
@media screen and (max-width: 1023px) {
  .vl-content-header__entity-logo {
    font-size: 2rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-content-header__entity-logo {
    font-size: 1.6rem;
    padding: 0.5rem 1rem;
    text-align: left;
  }
}
.vl-content-header__entity-logo__prefix, .vl-content-header__entity-logo__title {
  display: block;
}
.vl-content-header__entity-logo__title {
  font-weight: 500;
}
.vl-content-header__entity-logo--small {
  font-size: 1.6rem;
}
.vl-content-header--alt .vl-content-header__entity-logo {
  color: #333332;
  background-color: #fff;
}
.vl-content-header--has-logo .vl-content-header__entity-logo {
  height: 9rem;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
}
@media screen and (max-width: 767px) {
  .vl-content-header--has-logo .vl-content-header__entity-logo {
    height: 5rem;
  }
}
.vl-content-header--has-logo .vl-content-header__entity-logo + .vl-content-header__logo {
  vertical-align: top;
  margin-left: -1.5rem;
}

a.vl-content-header__entity-logo:hover, a.vl-content-header__entity-logo:focus {
  background-color: var(--vl-theme-primary-color);
  color: #333332;
}
.vl-content-header--alt a.vl-content-header__entity-logo:hover, .vl-content-header--alt a.vl-content-header__entity-logo:focus {
  background-color: white;
  color: #003bb0;
}

.vl-content-header__img-logo {
  display: inline-block;
}
.vl-content-header__img-logo__img {
  max-width: 30rem;
  max-height: 7.5rem;
  width: auto;
  height: auto;
}
@media screen and (max-width: 767px) {
  .vl-content-header__img-logo__img {
    max-width: 15rem;
    max-height: 3.5rem;
  }
}

.vl-content-header--has-actions::before {
  content: "";
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 0.3rem;
  background-color: #f7f9fc;
  z-index: 2;
}
@media screen and (max-width: 767px) {
  .vl-content-header--has-actions::before {
    display: none;
  }
}
.vl-content-header__actions {
  background-color: #f7f9fc;
}
.vl-content-header .vl-content-header__action {
  color: #333332;
}
.vl-content-header .vl-content-header__action + .vl-content-header__action {
  border-left: 1px solid #333332;
}
.vl-content-header .vl-content-header__action a,
.vl-content-header .vl-content-header__action button {
  color: #333332;
}
.vl-content-header .vl-content-header__action a:hover, .vl-content-header .vl-content-header__action a:focus,
.vl-content-header .vl-content-header__action button:hover,
.vl-content-header .vl-content-header__action button:focus {
  color: #05c;
}

.vl-content-header__actions {
  padding: 1.5rem 0.5rem 1rem;
  float: right;
  display: flex;
  background-color: #f7f9fc;
  position: absolute;
  top: 0;
  right: 3rem;
}
.vl-content-header__actions::before, .vl-content-header__actions::after {
  content: "";
  display: table;
}
.vl-content-header__actions::after {
  clear: both;
}
@media screen and (max-width: 767px) {
  .vl-content-header__actions {
    display: none;
  }
}
.vl-content-header .vl-content-header__action {
  padding: 0 0.5rem;
  font-size: 1.4rem;
  line-height: 1;
  color: #333332;
}
.vl-content-header .vl-content-header__action + .vl-content-header__action {
  border-left: 1px solid #333332;
}
.vl-content-header .vl-content-header__action a,
.vl-content-header .vl-content-header__action button {
  line-height: inherit;
  color: #333332;
  margin: 0;
}

.vl-content-header__title {
  display: block;
  color: #333332;
}
.vl-content-header__context--has-link + .vl-content-header__title .vl-content-header__title__content {
  padding: 0.5rem 2rem 1.1rem;
  font-weight: 400;
  font-size: 4.8rem;
  line-height: 1.1;
  margin-top: 1px;
  background: white;
}
.vl-content-header__title--has-link {
  display: inline-block;
}
@media screen and (max-width: 767px) {
  .vl-content-header__title--has-link {
    display: none;
  }
}
.vl-content-header__title__content, .vl-content-header__title__link {
  padding: 0.4rem 2rem 0.7rem;
  font-weight: 500;
  font-size: 3.4rem;
  line-height: 1.2;
  display: inline-block;
  background-color: white;
  color: #333332;
  text-decoration: none;
}
@media screen and (max-width: 767px) {
  .vl-content-header__title__content, .vl-content-header__title__link {
    font-size: 1.8rem;
    padding: 0.3rem 1rem 0.4rem;
    font-weight: 500;
  }
}
.vl-content-header--has-context .vl-content-header__title__content, .vl-content-header--has-context .vl-content-header__title__link {
  font-size: 2.3rem;
  line-height: 1.1;
  font-weight: 300;
  padding: 0.9rem 2rem 0.9rem 3.5rem;
  font-size: 2.4rem;
  line-height: 1.1;
  background: linear-gradient(70deg, transparent 20px, white 21px);
}

.vl-content-header__subtitle {
  background-color: white;
}

.vl-content-header__context {
  font-size: 2.3rem;
  line-height: 1.1;
  font-weight: 500;
  background: linear-gradient(-110deg, transparent 20px, white 21px);
  display: inline-block;
}
.vl-content-header--alt .vl-content-header__context {
  background: linear-gradient(-110deg, transparent 20px, var(--vl-theme-primary-color) 21px);
}
.vl-content-header__context__link {
  font-size: 2.3rem;
  line-height: 1.1;
  font-weight: 500;
  font-size: 2.4rem;
  line-height: 1.1;
  display: block;
  padding: 0.9rem 3.5rem 0.9rem 2rem;
  background: linear-gradient(-110deg, transparent 20px, white 21px);
  color: #333332;
  text-decoration: none;
}
@media screen and (max-width: 767px) {
  .vl-content-header__context__link {
    background: white;
    font-size: 1.8rem;
    font-weight: 500;
    padding: 0.3rem 1rem 0.4rem;
  }
}
.vl-content-header--alt .vl-content-header__context__link {
  background: linear-gradient(-110deg, transparent 20px, var(--vl-theme-primary-color) 21px);
  color: #333332;
}
.vl-content-header__context--has-link {
  margin-right: -2.6rem;
}
@media screen and (max-width: 767px) {
  .vl-content-header__context--has-link {
    margin-right: 0;
  }
}

.vl-content-header__line {
  position: absolute;
  bottom: 0;
  transform-origin: 100%;
  transition: transform 0.1s;
}
.vl-content-header__line::before {
  display: block;
  content: "";
  height: 2px;
  background-color: var(--vl-theme-primary-color);
  width: 1000vw;
  transform-origin: 50%;
}
.vl-content-header__line-1 {
  left: 8rem;
}
@media screen and (max-width: 767px) {
  .vl-content-header__line-1 {
    left: 1rem;
  }
}
.vl-content-header__line-1::before {
  transform: translateX(-50%) rotate(71deg);
  background-color: #c6cdd3;
}
.vl-content-header__line-2 {
  left: -977vw;
  bottom: 3.5rem;
}
@media screen and (max-width: 767px) {
  .vl-content-header__line-2 {
    bottom: 0;
  }
}
.vl-content-header__line-2::before {
  transform: translateX(50%) rotate(-25deg);
}
.vl-content-header__line-3 {
  left: -970vw;
  bottom: 0;
}
@media screen and (max-width: 767px) {
  .vl-content-header__line-3 {
    right: 31rem;
  }
}
.vl-content-header__line-3::before {
  transform: translateX(50%) rotate(-40deg);
  background-color: rgba(198, 205, 211, 0.6);
}
`,vr=As;var zs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-description-data__label, .vl-description-data__subdata {
  display: block;
  font-size: 1.6rem;
  font-weight: 400;
  color: #687483;
  margin-bottom: 0.75rem;
}
@media screen and (max-width: 767px) {
  .vl-description-data__label, .vl-description-data__subdata {
    font-size: 1.4rem;
  }
}
.vl-description-data__label {
  display: inline-flex;
  gap: 0.5rem;
}
.vl-description-data__label__icon, .vl-description-data__label__icon.vl-icon {
  position: absolute;
  font-size: 2.2rem;
  color: #687483;
  top: -0.4rem;
  left: 0;
}
@media screen and (max-width: 767px) {
  .vl-description-data__label__icon, .vl-description-data__label__icon.vl-icon {
    font-size: 1.8rem;
    top: -0.2rem;
  }
}
.vl-description-data__label--icon {
  position: relative;
  padding: 0 0 0 4rem;
}
.vl-description-data__label--icon + .vl-description-data__value {
  padding: 0 0 0 4rem;
}
@media screen and (max-width: 767px) {
  .vl-description-data__label--icon {
    padding: 0 0 0 3rem;
  }
  .vl-description-data__label--icon + .vl-description-data__value {
    padding: 0 0 0 3rem;
  }
}
.vl-description-data__label--icon--top {
  padding: 5rem 0 0;
}
.vl-description-data__label--icon--top .vl-description-data__label__icon {
  font-size: 3.2rem;
}
.vl-description-data__label--icon--top + .vl-description-data__value {
  padding: 0;
}
.vl-description-data__label + .vl-description-data__value > .vl-description-data__subdata {
  font-size: inherit;
  color: inherit;
  margin-top: 0;
}
.vl-description-data__subdata {
  margin-top: 0.5rem;
  margin-bottom: 0;
}
.vl-description-data__value, .vl-description-data__data {
  display: block;
  font-size: 1.8rem;
  font-weight: 500;
  color: #333332;
}
@media screen and (max-width: 767px) {
  .vl-description-data__value, .vl-description-data__data {
    font-size: 1.6rem;
  }
}
.vl-description-data--bordered {
  min-height: 6px;
  border: 0;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6.04 5.99'%3E%3Cdefs%3E%3Cstyle%3E.cls-1%7Bfill:%23bec5cf;%7D%3C/style%3E%3C/defs%3E%3Ctitle%3EAsset 1%3C/title%3E%3Cg id='Layer_2' data-name='Layer 2'%3E%3Cg id='Layer_1-2' data-name='Layer 1'%3E%3Crect class='cls-1' x='1.01' y='3.99' width='1.01' height='1'/%3E%3Crect class='cls-1' y='4.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='3.02' y='2' width='1.01' height='1'/%3E%3Crect class='cls-1' x='2.01' y='2.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='5.04' width='1.01' height='1'/%3E%3Crect class='cls-1' x='4.03' y='1' width='1.01' height='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat-x;
  background-size: 6px 6px;
  padding: 3rem 0;
}
.vl-description-data--bordered::after {
  content: "";
  width: 100%;
  display: block;
  min-height: 6px;
  border: 0;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6.04 5.99'%3E%3Cdefs%3E%3Cstyle%3E.cls-1%7Bfill:%23bec5cf;%7D%3C/style%3E%3C/defs%3E%3Ctitle%3EAsset 1%3C/title%3E%3Cg id='Layer_2' data-name='Layer 2'%3E%3Cg id='Layer_1-2' data-name='Layer 1'%3E%3Crect class='cls-1' x='1.01' y='3.99' width='1.01' height='1'/%3E%3Crect class='cls-1' y='4.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='3.02' y='2' width='1.01' height='1'/%3E%3Crect class='cls-1' x='2.01' y='2.99' width='1.01' height='1'/%3E%3Crect class='cls-1' x='5.04' width='1.01' height='1'/%3E%3Crect class='cls-1' x='4.03' y='1' width='1.01' height='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat-x;
  background-size: 6px 6px;
  height: 3rem;
  background-position: bottom center;
}
`,Ro=zs;var Fs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-document {
  display: flex;
  align-items: center;
  text-decoration: none;
}
.vl-document::before, .vl-document::after {
  content: "";
  display: table;
}
.vl-document::after {
  clear: both;
}
.vl-document__type {
  min-height: 7.5rem;
  margin-right: 3rem;
  position: relative;
  padding: 3rem 0 0 2rem;
}
.vl-document__type .vl-vi {
  font-size: 7.5rem;
  position: absolute;
  left: 0.5rem;
  transform: translateY(-50%);
  color: #b2b2b2;
  top: 50%;
}
.vl-document__type__text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  position: relative;
  border-radius: 100%;
  width: 40px;
  height: 40px;
  font-size: 1.5rem;
  line-height: 40px;
  font-weight: 500;
  color: #333332;
  background-color: var(--vl-theme-primary-color);
  text-align: center;
  top: 1rem;
  left: 2rem;
}
.vl-document__content {
  overflow: hidden;
}
.vl-document__title {
  font-weight: 500;
  line-height: 1.25;
}
.vl-document__metadata {
  display: block;
  color: #687483;
  font-size: 1.6rem;
  margin-top: 0.6rem;
}
@media screen and (max-width: 767px) {
  .vl-document__metadata {
    font-size: 1.4rem;
  }
}
`,dr=Fs;var Ds=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

/**
 * Webcomponents design refresh
 * This is still in alpha phase, don't touch & don't use!
*/
.vl-doormat {
  display: flex;
  position: relative;
  padding: 1.5rem 2rem;
  background-color: #fff;
  text-decoration: none;
  border: 1px #cbd2da solid;
}
.vl-doormat::before, .vl-doormat--graphic .vl-doormat__graphic-wrapper::before {
  content: "";
  position: absolute;
  top: -1px;
  left: -1px;
  bottom: -1px;
  background-color: var(--vl-theme-primary-color);
  width: 0.5rem;
  height: 100%;
  margin-left: 1px;
  margin-top: 1px;
}
.vl-doormat--alt {
  background-color: #f7f9fc;
}
.vl-doormat--graphic {
  flex-direction: column;
  border-top: none;
}
.vl-doormat--graphic .vl-doormat__graphic-wrapper {
  display: block;
  position: relative;
  margin-top: -1.5rem;
  margin-right: -2.1rem;
  margin-bottom: 1.6rem;
  margin-left: -2.1rem;
  overflow: hidden;
}
.vl-doormat--graphic .vl-doormat__graphic-wrapper::before {
  background-color: rgba(51, 51, 50, 0.2);
  width: 0.6rem;
  z-index: 2;
}
.vl-doormat--graphic .vl-doormat__graphic-wrapper .vl-doormat__graphic {
  width: 100%;
  display: block;
  transition: transform 0.2s;
}
.vl-doormat--graphic:hover .vl-doormat__graphic, .vl-doormat--graphic:focus .vl-doormat__graphic {
  transform: scale(1.05);
}
.vl-doormat[href]::before {
  background-color: var(--vl-theme-primary-color);
  transition: background-color 0.2s;
}
.vl-doormat[href]:hover .vl-doormat__title, .vl-doormat[href]:focus .vl-doormat__title {
  text-decoration: underline;
}
.vl-doormat[href]:hover::before {
  background-color: var(--vl-theme-primary-color);
}
.vl-doormat[href]:focus::before {
  background-color: var(--vl-theme-primary-color);
}
.vl-doormat[href]:visited::before {
  background: var(--vl-theme-primary-color);
}
.vl-doormat__title {
  font-size: 2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.6rem;
  line-height: 1.4;
  margin-bottom: 0;
}
@media screen and (max-width: 767px) {
  .vl-doormat__title {
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-doormat__title {
    margin-bottom: 0;
  }
}
.vl-doormat__text, .vl-doormat__content {
  font-size: 1.8rem;
  line-height: 1.5;
}
@media screen and (max-width: 767px) {
  .vl-doormat__text, .vl-doormat__content {
    font-size: 1.6rem;
    line-height: 1.33;
  }
}
.vl-doormat__text {
  color: #333332;
  margin-top: 1rem;
}
.vl-doormat__image {
  max-width: 15rem;
  float: right;
  flex-shrink: 0;
  margin-left: 1.5rem;
}
`,pr=Ds;var Ns=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@font-face {
  font-family: "vlaanderen-icon";
  src: url("./fonts/iconfont/vlaanderen-icon.woff2") format("woff2"), url("./fonts/iconfont/vlaanderen-icon.woff") format("woff");
  font-weight: normal;
  font-style: normal;
}
.vl-vi-add::before {
  content: "\\f101";
}

.vl-vi-add--after::after {
  content: "\\f101";
}

.vl-vi-addressbook::before {
  content: "\\f102";
}

.vl-vi-addressbook--after::after {
  content: "\\f102";
}

.vl-vi-airplane::before {
  content: "\\f103";
}

.vl-vi-airplane--after::after {
  content: "\\f103";
}

.vl-vi-alarm-silent::before {
  content: "\\f104";
}

.vl-vi-alarm-silent--after::after {
  content: "\\f104";
}

.vl-vi-alarm::before {
  content: "\\f105";
}

.vl-vi-alarm--after::after {
  content: "\\f105";
}

.vl-vi-alert-circle-filled::before {
  content: "\\f106";
}

.vl-vi-alert-circle-filled--after::after {
  content: "\\f106";
}

.vl-vi-alert-circle::before {
  content: "\\f107";
}

.vl-vi-alert-circle--after::after {
  content: "\\f107";
}

.vl-vi-alert-small::before {
  content: "\\f108";
}

.vl-vi-alert-small--after::after {
  content: "\\f108";
}

.vl-vi-alert-triangle-filled::before {
  content: "\\f109";
}

.vl-vi-alert-triangle-filled--after::after {
  content: "\\f109";
}

.vl-vi-alert-triangle::before {
  content: "\\f10a";
}

.vl-vi-alert-triangle--after::after {
  content: "\\f10a";
}

.vl-vi-align-center::before {
  content: "\\f10b";
}

.vl-vi-align-center--after::after {
  content: "\\f10b";
}

.vl-vi-align-justify::before {
  content: "\\f10c";
}

.vl-vi-align-justify--after::after {
  content: "\\f10c";
}

.vl-vi-align-left::before {
  content: "\\f10d";
}

.vl-vi-align-left--after::after {
  content: "\\f10d";
}

.vl-vi-align-right::before {
  content: "\\f10e";
}

.vl-vi-align-right--after::after {
  content: "\\f10e";
}

.vl-vi-apple::before {
  content: "\\f10f";
}

.vl-vi-apple--after::after {
  content: "\\f10f";
}

.vl-vi-area::before {
  content: "\\f110";
}

.vl-vi-area--after::after {
  content: "\\f110";
}

.vl-vi-arrange-1-to-9::before {
  content: "\\f111";
}

.vl-vi-arrange-1-to-9--after::after {
  content: "\\f111";
}

.vl-vi-arrange-9-to-1::before {
  content: "\\f112";
}

.vl-vi-arrange-9-to-1--after::after {
  content: "\\f112";
}

.vl-vi-arrange-a-to-z::before {
  content: "\\f113";
}

.vl-vi-arrange-a-to-z--after::after {
  content: "\\f113";
}

.vl-vi-arrange-amount-large-to-small::before {
  content: "\\f114";
}

.vl-vi-arrange-amount-large-to-small--after::after {
  content: "\\f114";
}

.vl-vi-arrange-amount-small-to-large::before {
  content: "\\f115";
}

.vl-vi-arrange-amount-small-to-large--after::after {
  content: "\\f115";
}

.vl-vi-arrange-z-to-a::before {
  content: "\\f116";
}

.vl-vi-arrange-z-to-a--after::after {
  content: "\\f116";
}

.vl-vi-arrow-bottom::before {
  content: "\\f117";
}

.vl-vi-arrow-bottom--after::after {
  content: "\\f117";
}

.vl-vi-arrow-down-fat::before {
  content: "\\f118";
}

.vl-vi-arrow-down-fat--after::after {
  content: "\\f118";
}

.vl-vi-arrow-down-thin::before {
  content: "\\f119";
}

.vl-vi-arrow-down-thin--after::after {
  content: "\\f119";
}

.vl-vi-arrow-down::before {
  content: "\\f11a";
}

.vl-vi-arrow-down--after::after {
  content: "\\f11a";
}

.vl-vi-arrow-freemove::before {
  content: "\\f11b";
}

.vl-vi-arrow-freemove--after::after {
  content: "\\f11b";
}

.vl-vi-arrow-left-fat::before {
  content: "\\f11c";
}

.vl-vi-arrow-left-fat--after::after {
  content: "\\f11c";
}

.vl-vi-arrow-left-thin::before {
  content: "\\f11d";
}

.vl-vi-arrow-left-thin--after::after {
  content: "\\f11d";
}

.vl-vi-arrow-left::before {
  content: "\\f11e";
}

.vl-vi-arrow-left--after::after {
  content: "\\f11e";
}

.vl-vi-arrow-right-fat::before {
  content: "\\f11f";
}

.vl-vi-arrow-right-fat--after::after {
  content: "\\f11f";
}

.vl-vi-arrow-right-thin::before {
  content: "\\f120";
}

.vl-vi-arrow-right-thin--after::after {
  content: "\\f120";
}

.vl-vi-arrow-right::before {
  content: "\\f121";
}

.vl-vi-arrow-right--after::after {
  content: "\\f121";
}

.vl-vi-arrow-thin::before {
  content: "\\f122";
}

.vl-vi-arrow-thin--after::after {
  content: "\\f122";
}

.vl-vi-arrow-up-fat::before {
  content: "\\f123";
}

.vl-vi-arrow-up-fat--after::after {
  content: "\\f123";
}

.vl-vi-arrow-up-thin::before {
  content: "\\f124";
}

.vl-vi-arrow-up-thin--after::after {
  content: "\\f124";
}

.vl-vi-arrow-up::before {
  content: "\\f125";
}

.vl-vi-arrow-up--after::after {
  content: "\\f125";
}

.vl-vi-arrow::before {
  content: "\\f126";
}

.vl-vi-arrow--after::after {
  content: "\\f126";
}

.vl-vi-asterisk::before {
  content: "\\f127";
}

.vl-vi-asterisk--after::after {
  content: "\\f127";
}

.vl-vi-audio-description::before {
  content: "\\f128";
}

.vl-vi-audio-description--after::after {
  content: "\\f128";
}

.vl-vi-back::before {
  content: "\\f129";
}

.vl-vi-back--after::after {
  content: "\\f129";
}

.vl-vi-ban::before {
  content: "\\f12a";
}

.vl-vi-ban--after::after {
  content: "\\f12a";
}

.vl-vi-banking-bill-euro::before {
  content: "\\f12b";
}

.vl-vi-banking-bill-euro--after::after {
  content: "\\f12b";
}

.vl-vi-battery-charging::before {
  content: "\\f12c";
}

.vl-vi-battery-charging--after::after {
  content: "\\f12c";
}

.vl-vi-bell::before {
  content: "\\f12d";
}

.vl-vi-bell--after::after {
  content: "\\f12d";
}

.vl-vi-bike-closed-criterium::before {
  content: "\\f12e";
}

.vl-vi-bike-closed-criterium--after::after {
  content: "\\f12e";
}

.vl-vi-bike-open-criterium::before {
  content: "\\f12f";
}

.vl-vi-bike-open-criterium--after::after {
  content: "\\f12f";
}

.vl-vi-bike::before {
  content: "\\f130";
}

.vl-vi-bike--after::after {
  content: "\\f130";
}

.vl-vi-bin::before {
  content: "\\f131";
}

.vl-vi-bin--after::after {
  content: "\\f131";
}

.vl-vi-binoculars::before {
  content: "\\f132";
}

.vl-vi-binoculars--after::after {
  content: "\\f132";
}

.vl-vi-boat-ship::before {
  content: "\\f133";
}

.vl-vi-boat-ship--after::after {
  content: "\\f133";
}

.vl-vi-bold::before {
  content: "\\f134";
}

.vl-vi-bold--after::after {
  content: "\\f134";
}

.vl-vi-book::before {
  content: "\\f135";
}

.vl-vi-book--after::after {
  content: "\\f135";
}

.vl-vi-bookmark-alt-1::before {
  content: "\\f136";
}

.vl-vi-bookmark-alt-1--after::after {
  content: "\\f136";
}

.vl-vi-bookmark-alt-2::before {
  content: "\\f137";
}

.vl-vi-bookmark-alt-2--after::after {
  content: "\\f137";
}

.vl-vi-bookmark::before {
  content: "\\f138";
}

.vl-vi-bookmark--after::after {
  content: "\\f138";
}

.vl-vi-breadcrumb-separator::before {
  content: "\\f139";
}

.vl-vi-breadcrumb-separator--after::after {
  content: "\\f139";
}

.vl-vi-briefcase::before {
  content: "\\f13a";
}

.vl-vi-briefcase--after::after {
  content: "\\f13a";
}

.vl-vi-building-2::before {
  content: "\\f13b";
}

.vl-vi-building-2--after::after {
  content: "\\f13b";
}

.vl-vi-building-big::before {
  content: "\\f13c";
}

.vl-vi-building-big--after::after {
  content: "\\f13c";
}

.vl-vi-building::before {
  content: "\\f13d";
}

.vl-vi-building--after::after {
  content: "\\f13d";
}

.vl-vi-bullet::before {
  content: "\\f13e";
}

.vl-vi-bullet--after::after {
  content: "\\f13e";
}

.vl-vi-burger-alt::before {
  content: "\\f13f";
}

.vl-vi-burger-alt--after::after {
  content: "\\f13f";
}

.vl-vi-burger::before {
  content: "\\f140";
}

.vl-vi-burger--after::after {
  content: "\\f140";
}

.vl-vi-burgerprofiel::before {
  content: "\\f141";
}

.vl-vi-burgerprofiel--after::after {
  content: "\\f141";
}

.vl-vi-bus::before {
  content: "\\f142";
}

.vl-vi-bus--after::after {
  content: "\\f142";
}

.vl-vi-business-graph-bar::before {
  content: "\\f143";
}

.vl-vi-business-graph-bar--after::after {
  content: "\\f143";
}

.vl-vi-business-graph-pie::before {
  content: "\\f144";
}

.vl-vi-business-graph-pie--after::after {
  content: "\\f144";
}

.vl-vi-cabinet::before {
  content: "\\f145";
}

.vl-vi-cabinet--after::after {
  content: "\\f145";
}

.vl-vi-cake::before {
  content: "\\f146";
}

.vl-vi-cake--after::after {
  content: "\\f146";
}

.vl-vi-calculator::before {
  content: "\\f147";
}

.vl-vi-calculator--after::after {
  content: "\\f147";
}

.vl-vi-calendar-add::before {
  content: "\\f148";
}

.vl-vi-calendar-add--after::after {
  content: "\\f148";
}

.vl-vi-calendar-check::before {
  content: "\\f149";
}

.vl-vi-calendar-check--after::after {
  content: "\\f149";
}

.vl-vi-calendar-subtract::before {
  content: "\\f14a";
}

.vl-vi-calendar-subtract--after::after {
  content: "\\f14a";
}

.vl-vi-calendar::before {
  content: "\\f14b";
}

.vl-vi-calendar--after::after {
  content: "\\f14b";
}

.vl-vi-calendar_check::before {
  content: "\\f14c";
}

.vl-vi-calendar_check--after::after {
  content: "\\f14c";
}

.vl-vi-calendar_date::before {
  content: "\\f14d";
}

.vl-vi-calendar_date--after::after {
  content: "\\f14d";
}

.vl-vi-camera::before {
  content: "\\f14e";
}

.vl-vi-camera--after::after {
  content: "\\f14e";
}

.vl-vi-car-wheel::before {
  content: "\\f14f";
}

.vl-vi-car-wheel--after::after {
  content: "\\f14f";
}

.vl-vi-car::before {
  content: "\\f150";
}

.vl-vi-car--after::after {
  content: "\\f150";
}

.vl-vi-chat-bubble-square-alert::before {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alert--after::after {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alt::before {
  content: "\\f152";
}

.vl-vi-chat-bubble-square-alt--after::after {
  content: "\\f152";
}

.vl-vi-chat-bubble-square::before {
  content: "\\f153";
}

.vl-vi-chat-bubble-square--after::after {
  content: "\\f153";
}

.vl-vi-chat-help::before {
  content: "\\f154";
}

.vl-vi-chat-help--after::after {
  content: "\\f154";
}

.vl-vi-chat::before {
  content: "\\f155";
}

.vl-vi-chat--after::after {
  content: "\\f155";
}

.vl-vi-check-circle::before {
  content: "\\f156";
}

.vl-vi-check-circle--after::after {
  content: "\\f156";
}

.vl-vi-check-filled::before {
  content: "\\f157";
}

.vl-vi-check-filled--after::after {
  content: "\\f157";
}

.vl-vi-check-naked::before {
  content: "\\f158";
}

.vl-vi-check-naked--after::after {
  content: "\\f158";
}

.vl-vi-check-shield::before {
  content: "\\f159";
}

.vl-vi-check-shield--after::after {
  content: "\\f159";
}

.vl-vi-check-small::before {
  content: "\\f15a";
}

.vl-vi-check-small--after::after {
  content: "\\f15a";
}

.vl-vi-check-thin::before {
  content: "\\f15b";
}

.vl-vi-check-thin--after::after {
  content: "\\f15b";
}

.vl-vi-check::before {
  content: "\\f15c";
}

.vl-vi-check--after::after {
  content: "\\f15c";
}

.vl-vi-child::before {
  content: "\\f15d";
}

.vl-vi-child--after::after {
  content: "\\f15d";
}

.vl-vi-clock::before {
  content: "\\f15e";
}

.vl-vi-clock--after::after {
  content: "\\f15e";
}

.vl-vi-close-filled::before {
  content: "\\f15f";
}

.vl-vi-close-filled--after::after {
  content: "\\f15f";
}

.vl-vi-close-light::before {
  content: "\\f160";
}

.vl-vi-close-light--after::after {
  content: "\\f160";
}

.vl-vi-close-naked::before {
  content: "\\f161";
}

.vl-vi-close-naked--after::after {
  content: "\\f161";
}

.vl-vi-close::before {
  content: "\\f162";
}

.vl-vi-close--after::after {
  content: "\\f162";
}

.vl-vi-cloud-download::before {
  content: "\\f163";
}

.vl-vi-cloud-download--after::after {
  content: "\\f163";
}

.vl-vi-cloud-upload::before {
  content: "\\f164";
}

.vl-vi-cloud-upload--after::after {
  content: "\\f164";
}

.vl-vi-cloud::before {
  content: "\\f165";
}

.vl-vi-cloud--after::after {
  content: "\\f165";
}

.vl-vi-code-branch::before {
  content: "\\f166";
}

.vl-vi-code-branch--after::after {
  content: "\\f166";
}

.vl-vi-coffee-cup::before {
  content: "\\f167";
}

.vl-vi-coffee-cup--after::after {
  content: "\\f167";
}

.vl-vi-cog::before {
  content: "\\f168";
}

.vl-vi-cog--after::after {
  content: "\\f168";
}

.vl-vi-coin-stack::before {
  content: "\\f169";
}

.vl-vi-coin-stack--after::after {
  content: "\\f169";
}

.vl-vi-compass::before {
  content: "\\f16a";
}

.vl-vi-compass--after::after {
  content: "\\f16a";
}

.vl-vi-computer-screen::before {
  content: "\\f16b";
}

.vl-vi-computer-screen--after::after {
  content: "\\f16b";
}

.vl-vi-confluence::before {
  content: "\\f16c";
}

.vl-vi-confluence--after::after {
  content: "\\f16c";
}

.vl-vi-construction-crane::before {
  content: "\\f16d";
}

.vl-vi-construction-crane--after::after {
  content: "\\f16d";
}

.vl-vi-construction-shack::before {
  content: "\\f16e";
}

.vl-vi-construction-shack--after::after {
  content: "\\f16e";
}

.vl-vi-contactbook::before {
  content: "\\f16f";
}

.vl-vi-contactbook--after::after {
  content: "\\f16f";
}

.vl-vi-contacts::before {
  content: "\\f170";
}

.vl-vi-contacts--after::after {
  content: "\\f170";
}

.vl-vi-content-book-favorite-star::before {
  content: "\\f171";
}

.vl-vi-content-book-favorite-star--after::after {
  content: "\\f171";
}

.vl-vi-content-book::before {
  content: "\\f172";
}

.vl-vi-content-book--after::after {
  content: "\\f172";
}

.vl-vi-content-box::before {
  content: "\\f173";
}

.vl-vi-content-box--after::after {
  content: "\\f173";
}

.vl-vi-content-filter::before {
  content: "\\f174";
}

.vl-vi-content-filter--after::after {
  content: "\\f174";
}

.vl-vi-content-layers-hide::before {
  content: "\\f175";
}

.vl-vi-content-layers-hide--after::after {
  content: "\\f175";
}

.vl-vi-content-layers-show::before {
  content: "\\f176";
}

.vl-vi-content-layers-show--after::after {
  content: "\\f176";
}

.vl-vi-content-note::before {
  content: "\\f177";
}

.vl-vi-content-note--after::after {
  content: "\\f177";
}

.vl-vi-content-view-column::before {
  content: "\\f178";
}

.vl-vi-content-view-column--after::after {
  content: "\\f178";
}

.vl-vi-content-view-module::before {
  content: "\\f179";
}

.vl-vi-content-view-module--after::after {
  content: "\\f179";
}

.vl-vi-contract::before {
  content: "\\f17a";
}

.vl-vi-contract--after::after {
  content: "\\f17a";
}

.vl-vi-control-cross-over::before {
  content: "\\f17b";
}

.vl-vi-control-cross-over--after::after {
  content: "\\f17b";
}

.vl-vi-copy-paste::before {
  content: "\\f17c";
}

.vl-vi-copy-paste--after::after {
  content: "\\f17c";
}

.vl-vi-copyright::before {
  content: "\\f17d";
}

.vl-vi-copyright--after::after {
  content: "\\f17d";
}

.vl-vi-credit-card::before {
  content: "\\f17e";
}

.vl-vi-credit-card--after::after {
  content: "\\f17e";
}

.vl-vi-crop::before {
  content: "\\f17f";
}

.vl-vi-crop--after::after {
  content: "\\f17f";
}

.vl-vi-cross-thin::before {
  content: "\\f180";
}

.vl-vi-cross-thin--after::after {
  content: "\\f180";
}

.vl-vi-cross::before {
  content: "\\f181";
}

.vl-vi-cross--after::after {
  content: "\\f181";
}

.vl-vi-cursor-arrow-big::before {
  content: "\\f182";
}

.vl-vi-cursor-arrow-big--after::after {
  content: "\\f182";
}

.vl-vi-cursor-arrow-small::before {
  content: "\\f183";
}

.vl-vi-cursor-arrow-small--after::after {
  content: "\\f183";
}

.vl-vi-cursor-finger-down::before {
  content: "\\f184";
}

.vl-vi-cursor-finger-down--after::after {
  content: "\\f184";
}

.vl-vi-cursor-finger-left::before {
  content: "\\f185";
}

.vl-vi-cursor-finger-left--after::after {
  content: "\\f185";
}

.vl-vi-cursor-finger-right::before {
  content: "\\f186";
}

.vl-vi-cursor-finger-right--after::after {
  content: "\\f186";
}

.vl-vi-cursor-finger-up::before {
  content: "\\f187";
}

.vl-vi-cursor-finger-up--after::after {
  content: "\\f187";
}

.vl-vi-cursor-hand::before {
  content: "\\f188";
}

.vl-vi-cursor-hand--after::after {
  content: "\\f188";
}

.vl-vi-cursor-hold::before {
  content: "\\f189";
}

.vl-vi-cursor-hold--after::after {
  content: "\\f189";
}

.vl-vi-dashboard::before {
  content: "\\f18a";
}

.vl-vi-dashboard--after::after {
  content: "\\f18a";
}

.vl-vi-data-download::before {
  content: "\\f18b";
}

.vl-vi-data-download--after::after {
  content: "\\f18b";
}

.vl-vi-data-transfer::before {
  content: "\\f18c";
}

.vl-vi-data-transfer--after::after {
  content: "\\f18c";
}

.vl-vi-data-upload::before {
  content: "\\f18d";
}

.vl-vi-data-upload--after::after {
  content: "\\f18d";
}

.vl-vi-demonstration::before {
  content: "\\f18e";
}

.vl-vi-demonstration--after::after {
  content: "\\f18e";
}

.vl-vi-diagram::before {
  content: "\\f18f";
}

.vl-vi-diagram--after::after {
  content: "\\f18f";
}

.vl-vi-direction-sign::before {
  content: "\\f190";
}

.vl-vi-direction-sign--after::after {
  content: "\\f190";
}

.vl-vi-document-small::before {
  content: "\\f191";
}

.vl-vi-document-small--after::after {
  content: "\\f191";
}

.vl-vi-document::before {
  content: "\\f192";
}

.vl-vi-document--after::after {
  content: "\\f192";
}

.vl-vi-double-arrow::before {
  content: "\\f193";
}

.vl-vi-double-arrow--after::after {
  content: "\\f193";
}

.vl-vi-download-harddisk::before {
  content: "\\f194";
}

.vl-vi-download-harddisk--after::after {
  content: "\\f194";
}

.vl-vi-drawer-down::before {
  content: "\\f195";
}

.vl-vi-drawer-down--after::after {
  content: "\\f195";
}

.vl-vi-drawer::before {
  content: "\\f196";
}

.vl-vi-drawer--after::after {
  content: "\\f196";
}

.vl-vi-drink-bottle::before {
  content: "\\f197";
}

.vl-vi-drink-bottle--after::after {
  content: "\\f197";
}

.vl-vi-eco-throw-trash::before {
  content: "\\f198";
}

.vl-vi-eco-throw-trash--after::after {
  content: "\\f198";
}

.vl-vi-edit::before {
  content: "\\f199";
}

.vl-vi-edit--after::after {
  content: "\\f199";
}

.vl-vi-eloket::before {
  content: "\\f19a";
}

.vl-vi-eloket--after::after {
  content: "\\f19a";
}

.vl-vi-email-read::before {
  content: "\\f19b";
}

.vl-vi-email-read--after::after {
  content: "\\f19b";
}

.vl-vi-email::before {
  content: "\\f19c";
}

.vl-vi-email--after::after {
  content: "\\f19c";
}

.vl-vi-enlarge::before {
  content: "\\f19d";
}

.vl-vi-enlarge--after::after {
  content: "\\f19d";
}

.vl-vi-envelope::before {
  content: "\\f19e";
}

.vl-vi-envelope--after::after {
  content: "\\f19e";
}

.vl-vi-expand-horizontal-alt::before {
  content: "\\f19f";
}

.vl-vi-expand-horizontal-alt--after::after {
  content: "\\f19f";
}

.vl-vi-expand-horizontal::before {
  content: "\\f1a0";
}

.vl-vi-expand-horizontal--after::after {
  content: "\\f1a0";
}

.vl-vi-expand-vertical::before {
  content: "\\f1a1";
}

.vl-vi-expand-vertical--after::after {
  content: "\\f1a1";
}

.vl-vi-expand::before {
  content: "\\f1a2";
}

.vl-vi-expand--after::after {
  content: "\\f1a2";
}

.vl-vi-external::before {
  content: "\\f1a3";
}

.vl-vi-external--after::after {
  content: "\\f1a3";
}

.vl-vi-face-id::before {
  content: "\\f1a4";
}

.vl-vi-face-id--after::after {
  content: "\\f1a4";
}

.vl-vi-facebook::before {
  content: "\\f1a5";
}

.vl-vi-facebook--after::after {
  content: "\\f1a5";
}

.vl-vi-faq::before {
  content: "\\f1a6";
}

.vl-vi-faq--after::after {
  content: "\\f1a6";
}

.vl-vi-fastback::before {
  content: "\\f1a7";
}

.vl-vi-fastback--after::after {
  content: "\\f1a7";
}

.vl-vi-fastforward::before {
  content: "\\f1a8";
}

.vl-vi-fastforward--after::after {
  content: "\\f1a8";
}

.vl-vi-fax::before {
  content: "\\f1a9";
}

.vl-vi-fax--after::after {
  content: "\\f1a9";
}

.vl-vi-field::before {
  content: "\\f1aa";
}

.vl-vi-field--after::after {
  content: "\\f1aa";
}

.vl-vi-file-audio::before {
  content: "\\f1ab";
}

.vl-vi-file-audio--after::after {
  content: "\\f1ab";
}

.vl-vi-file-copy::before {
  content: "\\f1ac";
}

.vl-vi-file-copy--after::after {
  content: "\\f1ac";
}

.vl-vi-file-download::before {
  content: "\\f1ad";
}

.vl-vi-file-download--after::after {
  content: "\\f1ad";
}

.vl-vi-file-edit::before {
  content: "\\f1ae";
}

.vl-vi-file-edit--after::after {
  content: "\\f1ae";
}

.vl-vi-file-image::before {
  content: "\\f1af";
}

.vl-vi-file-image--after::after {
  content: "\\f1af";
}

.vl-vi-file-new::before {
  content: "\\f1b0";
}

.vl-vi-file-new--after::after {
  content: "\\f1b0";
}

.vl-vi-file-office-doc::before {
  content: "\\f1b1";
}

.vl-vi-file-office-doc--after::after {
  content: "\\f1b1";
}

.vl-vi-file-office-pdf::before {
  content: "\\f1b2";
}

.vl-vi-file-office-pdf--after::after {
  content: "\\f1b2";
}

.vl-vi-file-office-ppt::before {
  content: "\\f1b3";
}

.vl-vi-file-office-ppt--after::after {
  content: "\\f1b3";
}

.vl-vi-file-office-xls::before {
  content: "\\f1b4";
}

.vl-vi-file-office-xls--after::after {
  content: "\\f1b4";
}

.vl-vi-file-swap::before {
  content: "\\f1b5";
}

.vl-vi-file-swap--after::after {
  content: "\\f1b5";
}

.vl-vi-file-tasks-check::before {
  content: "\\f1b6";
}

.vl-vi-file-tasks-check--after::after {
  content: "\\f1b6";
}

.vl-vi-file-upload::before {
  content: "\\f1b7";
}

.vl-vi-file-upload--after::after {
  content: "\\f1b7";
}

.vl-vi-file-video::before {
  content: "\\f1b8";
}

.vl-vi-file-video--after::after {
  content: "\\f1b8";
}

.vl-vi-file-zipped-new::before {
  content: "\\f1b9";
}

.vl-vi-file-zipped-new--after::after {
  content: "\\f1b9";
}

.vl-vi-file-zipped-vice::before {
  content: "\\f1ba";
}

.vl-vi-file-zipped-vice--after::after {
  content: "\\f1ba";
}

.vl-vi-file::before {
  content: "\\f1bb";
}

.vl-vi-file--after::after {
  content: "\\f1bb";
}

.vl-vi-files-coding::before {
  content: "\\f1bc";
}

.vl-vi-files-coding--after::after {
  content: "\\f1bc";
}

.vl-vi-film::before {
  content: "\\f1bd";
}

.vl-vi-film--after::after {
  content: "\\f1bd";
}

.vl-vi-fingerprint::before {
  content: "\\f1be";
}

.vl-vi-fingerprint--after::after {
  content: "\\f1be";
}

.vl-vi-flickr::before {
  content: "\\f1bf";
}

.vl-vi-flickr--after::after {
  content: "\\f1bf";
}

.vl-vi-focus::before {
  content: "\\f1c0";
}

.vl-vi-focus--after::after {
  content: "\\f1c0";
}

.vl-vi-folder::before {
  content: "\\f1c1";
}

.vl-vi-folder--after::after {
  content: "\\f1c1";
}

.vl-vi-font::before {
  content: "\\f1c2";
}

.vl-vi-font--after::after {
  content: "\\f1c2";
}

.vl-vi-food-apple::before {
  content: "\\f1c3";
}

.vl-vi-food-apple--after::after {
  content: "\\f1c3";
}

.vl-vi-food-grain::before {
  content: "\\f1c4";
}

.vl-vi-food-grain--after::after {
  content: "\\f1c4";
}

.vl-vi-gender-female-male::before {
  content: "\\f1c5";
}

.vl-vi-gender-female-male--after::after {
  content: "\\f1c5";
}

.vl-vi-gender-female::before {
  content: "\\f1c6";
}

.vl-vi-gender-female--after::after {
  content: "\\f1c6";
}

.vl-vi-gender-male::before {
  content: "\\f1c7";
}

.vl-vi-gender-male--after::after {
  content: "\\f1c7";
}

.vl-vi-gender-transgender::before {
  content: "\\f1c8";
}

.vl-vi-gender-transgender--after::after {
  content: "\\f1c8";
}

.vl-vi-globe-alt::before {
  content: "\\f1c9";
}

.vl-vi-globe-alt--after::after {
  content: "\\f1c9";
}

.vl-vi-globe::before {
  content: "\\f1ca";
}

.vl-vi-globe--after::after {
  content: "\\f1ca";
}

.vl-vi-google-play::before {
  content: "\\f1cb";
}

.vl-vi-google-play--after::after {
  content: "\\f1cb";
}

.vl-vi-googleplus::before {
  content: "\\f1cc";
}

.vl-vi-googleplus--after::after {
  content: "\\f1cc";
}

.vl-vi-graduate::before {
  content: "\\f1cd";
}

.vl-vi-graduate--after::after {
  content: "\\f1cd";
}

.vl-vi-graduation-hat::before {
  content: "\\f1ce";
}

.vl-vi-graduation-hat--after::after {
  content: "\\f1ce";
}

.vl-vi-hammer-anvil::before {
  content: "\\f1cf";
}

.vl-vi-hammer-anvil--after::after {
  content: "\\f1cf";
}

.vl-vi-hammer::before {
  content: "\\f1d0";
}

.vl-vi-hammer--after::after {
  content: "\\f1d0";
}

.vl-vi-hand-hint::before {
  content: "\\f1d1";
}

.vl-vi-hand-hint--after::after {
  content: "\\f1d1";
}

.vl-vi-harddisk::before {
  content: "\\f1d2";
}

.vl-vi-harddisk--after::after {
  content: "\\f1d2";
}

.vl-vi-headphone::before {
  content: "\\f1d3";
}

.vl-vi-headphone--after::after {
  content: "\\f1d3";
}

.vl-vi-health-first-aid-kit::before {
  content: "\\f1d4";
}

.vl-vi-health-first-aid-kit--after::after {
  content: "\\f1d4";
}

.vl-vi-health-heart-pulse::before {
  content: "\\f1d5";
}

.vl-vi-health-heart-pulse--after::after {
  content: "\\f1d5";
}

.vl-vi-health-hospital::before {
  content: "\\f1d6";
}

.vl-vi-health-hospital--after::after {
  content: "\\f1d6";
}

.vl-vi-hide::before {
  content: "\\f1d7";
}

.vl-vi-hide--after::after {
  content: "\\f1d7";
}

.vl-vi-hierarchy::before {
  content: "\\f1d8";
}

.vl-vi-hierarchy--after::after {
  content: "\\f1d8";
}

.vl-vi-hotel-bath-shower::before {
  content: "\\f1d9";
}

.vl-vi-hotel-bath-shower--after::after {
  content: "\\f1d9";
}

.vl-vi-hotel-bed::before {
  content: "\\f1da";
}

.vl-vi-hotel-bed--after::after {
  content: "\\f1da";
}

.vl-vi-hotel-fire-alarm::before {
  content: "\\f1db";
}

.vl-vi-hotel-fire-alarm--after::after {
  content: "\\f1db";
}

.vl-vi-hotel-shower::before {
  content: "\\f1dc";
}

.vl-vi-hotel-shower--after::after {
  content: "\\f1dc";
}

.vl-vi-hourglass::before {
  content: "\\f1dd";
}

.vl-vi-hourglass--after::after {
  content: "\\f1dd";
}

.vl-vi-id-card::before {
  content: "\\f1de";
}

.vl-vi-id-card--after::after {
  content: "\\f1de";
}

.vl-vi-id::before {
  content: "\\f1df";
}

.vl-vi-id--after::after {
  content: "\\f1df";
}

.vl-vi-images-copy::before {
  content: "\\f1e0";
}

.vl-vi-images-copy--after::after {
  content: "\\f1e0";
}

.vl-vi-images::before {
  content: "\\f1e1";
}

.vl-vi-images--after::after {
  content: "\\f1e1";
}

.vl-vi-inbox::before {
  content: "\\f1e2";
}

.vl-vi-inbox--after::after {
  content: "\\f1e2";
}

.vl-vi-indent-left::before {
  content: "\\f1e3";
}

.vl-vi-indent-left--after::after {
  content: "\\f1e3";
}

.vl-vi-indent-right::before {
  content: "\\f1e4";
}

.vl-vi-indent-right--after::after {
  content: "\\f1e4";
}

.vl-vi-info-circle::before {
  content: "\\f1e5";
}

.vl-vi-info-circle--after::after {
  content: "\\f1e5";
}

.vl-vi-info-filled::before {
  content: "\\f1e6";
}

.vl-vi-info-filled--after::after {
  content: "\\f1e6";
}

.vl-vi-info-naked::before {
  content: "\\f1e7";
}

.vl-vi-info-naked--after::after {
  content: "\\f1e7";
}

.vl-vi-info::before {
  content: "\\f1e8";
}

.vl-vi-info--after::after {
  content: "\\f1e8";
}

.vl-vi-instagram::before {
  content: "\\f1e9";
}

.vl-vi-instagram--after::after {
  content: "\\f1e9";
}

.vl-vi-ironing::before {
  content: "\\f1ea";
}

.vl-vi-ironing--after::after {
  content: "\\f1ea";
}

.vl-vi-italic::before {
  content: "\\f1eb";
}

.vl-vi-italic--after::after {
  content: "\\f1eb";
}

.vl-vi-jira::before {
  content: "\\f1ec";
}

.vl-vi-jira--after::after {
  content: "\\f1ec";
}

.vl-vi-key::before {
  content: "\\f1ed";
}

.vl-vi-key--after::after {
  content: "\\f1ed";
}

.vl-vi-keyboard::before {
  content: "\\f1ee";
}

.vl-vi-keyboard--after::after {
  content: "\\f1ee";
}

.vl-vi-laptop::before {
  content: "\\f1ef";
}

.vl-vi-laptop--after::after {
  content: "\\f1ef";
}

.vl-vi-leisure-ticket::before {
  content: "\\f1f0";
}

.vl-vi-leisure-ticket--after::after {
  content: "\\f1f0";
}

.vl-vi-lightbulb::before {
  content: "\\f1f1";
}

.vl-vi-lightbulb--after::after {
  content: "\\f1f1";
}

.vl-vi-link-broken::before {
  content: "\\f1f2";
}

.vl-vi-link-broken--after::after {
  content: "\\f1f2";
}

.vl-vi-link::before {
  content: "\\f1f3";
}

.vl-vi-link--after::after {
  content: "\\f1f3";
}

.vl-vi-linkedin::before {
  content: "\\f1f4";
}

.vl-vi-linkedin--after::after {
  content: "\\f1f4";
}

.vl-vi-list-add::before {
  content: "\\f1f5";
}

.vl-vi-list-add--after::after {
  content: "\\f1f5";
}

.vl-vi-list-bullets-alt::before {
  content: "\\f1f6";
}

.vl-vi-list-bullets-alt--after::after {
  content: "\\f1f6";
}

.vl-vi-list-bullets::before {
  content: "\\f1f7";
}

.vl-vi-list-bullets--after::after {
  content: "\\f1f7";
}

.vl-vi-list-numbers::before {
  content: "\\f1f8";
}

.vl-vi-list-numbers--after::after {
  content: "\\f1f8";
}

.vl-vi-list::before {
  content: "\\f1f9";
}

.vl-vi-list--after::after {
  content: "\\f1f9";
}

.vl-vi-loader::before {
  content: "\\f1fa";
}

.vl-vi-loader--after::after {
  content: "\\f1fa";
}

.vl-vi-location-direction-arrow::before {
  content: "\\f1fb";
}

.vl-vi-location-direction-arrow--after::after {
  content: "\\f1fb";
}

.vl-vi-location-gps::before {
  content: "\\f1fc";
}

.vl-vi-location-gps--after::after {
  content: "\\f1fc";
}

.vl-vi-location-map::before {
  content: "\\f1fd";
}

.vl-vi-location-map--after::after {
  content: "\\f1fd";
}

.vl-vi-location::before {
  content: "\\f1fe";
}

.vl-vi-location--after::after {
  content: "\\f1fe";
}

.vl-vi-lock-unlock::before {
  content: "\\f1ff";
}

.vl-vi-lock-unlock--after::after {
  content: "\\f1ff";
}

.vl-vi-lock::before {
  content: "\\f200";
}

.vl-vi-lock--after::after {
  content: "\\f200";
}

.vl-vi-login::before {
  content: "\\f201";
}

.vl-vi-login--after::after {
  content: "\\f201";
}

.vl-vi-logout::before {
  content: "\\f202";
}

.vl-vi-logout--after::after {
  content: "\\f202";
}

.vl-vi-long-arrow::before {
  content: "\\f203";
}

.vl-vi-long-arrow--after::after {
  content: "\\f203";
}

.vl-vi-magic-wand::before {
  content: "\\f204";
}

.vl-vi-magic-wand--after::after {
  content: "\\f204";
}

.vl-vi-magnifier::before {
  content: "\\f205";
}

.vl-vi-magnifier--after::after {
  content: "\\f205";
}

.vl-vi-mail::before {
  content: "\\f206";
}

.vl-vi-mail--after::after {
  content: "\\f206";
}

.vl-vi-market::before {
  content: "\\f207";
}

.vl-vi-market--after::after {
  content: "\\f207";
}

.vl-vi-menu::before {
  content: "\\f208";
}

.vl-vi-menu--after::after {
  content: "\\f208";
}

.vl-vi-messenger::before {
  content: "\\f209";
}

.vl-vi-messenger--after::after {
  content: "\\f209";
}

.vl-vi-microphone-off::before {
  content: "\\f20a";
}

.vl-vi-microphone-off--after::after {
  content: "\\f20a";
}

.vl-vi-microphone::before {
  content: "\\f20b";
}

.vl-vi-microphone--after::after {
  content: "\\f20b";
}

.vl-vi-milk-carton::before {
  content: "\\f20c";
}

.vl-vi-milk-carton--after::after {
  content: "\\f20c";
}

.vl-vi-minus-circle::before {
  content: "\\f20d";
}

.vl-vi-minus-circle--after::after {
  content: "\\f20d";
}

.vl-vi-minus::before {
  content: "\\f20e";
}

.vl-vi-minus--after::after {
  content: "\\f20e";
}

.vl-vi-mobile-phone::before {
  content: "\\f20f";
}

.vl-vi-mobile-phone--after::after {
  content: "\\f20f";
}

.vl-vi-money-note::before {
  content: "\\f210";
}

.vl-vi-money-note--after::after {
  content: "\\f210";
}

.vl-vi-move-down::before {
  content: "\\f211";
}

.vl-vi-move-down--after::after {
  content: "\\f211";
}

.vl-vi-move-left-right::before {
  content: "\\f212";
}

.vl-vi-move-left-right--after::after {
  content: "\\f212";
}

.vl-vi-move-up::before {
  content: "\\f213";
}

.vl-vi-move-up--after::after {
  content: "\\f213";
}

.vl-vi-moving-elevator::before {
  content: "\\f214";
}

.vl-vi-moving-elevator--after::after {
  content: "\\f214";
}

.vl-vi-music-note::before {
  content: "\\f215";
}

.vl-vi-music-note--after::after {
  content: "\\f215";
}

.vl-vi-nature-leaf::before {
  content: "\\f216";
}

.vl-vi-nature-leaf--after::after {
  content: "\\f216";
}

.vl-vi-nature-tree::before {
  content: "\\f217";
}

.vl-vi-nature-tree--after::after {
  content: "\\f217";
}

.vl-vi-nav-down-double::before {
  content: "\\f218";
}

.vl-vi-nav-down-double--after::after {
  content: "\\f218";
}

.vl-vi-nav-down-light::before {
  content: "\\f219";
}

.vl-vi-nav-down-light--after::after {
  content: "\\f219";
}

.vl-vi-nav-down::before {
  content: "\\f21a";
}

.vl-vi-nav-down--after::after {
  content: "\\f21a";
}

.vl-vi-nav-left-double::before {
  content: "\\f21b";
}

.vl-vi-nav-left-double--after::after {
  content: "\\f21b";
}

.vl-vi-nav-left-light::before {
  content: "\\f21c";
}

.vl-vi-nav-left-light--after::after {
  content: "\\f21c";
}

.vl-vi-nav-left::before {
  content: "\\f21d";
}

.vl-vi-nav-left--after::after {
  content: "\\f21d";
}

.vl-vi-nav-right-double::before {
  content: "\\f21e";
}

.vl-vi-nav-right-double--after::after {
  content: "\\f21e";
}

.vl-vi-nav-right-light::before {
  content: "\\f21f";
}

.vl-vi-nav-right-light--after::after {
  content: "\\f21f";
}

.vl-vi-nav-right::before {
  content: "\\f220";
}

.vl-vi-nav-right--after::after {
  content: "\\f220";
}

.vl-vi-nav-show-more-horizontal::before {
  content: "\\f221";
}

.vl-vi-nav-show-more-horizontal--after::after {
  content: "\\f221";
}

.vl-vi-nav-show-more-vertical::before {
  content: "\\f222";
}

.vl-vi-nav-show-more-vertical--after::after {
  content: "\\f222";
}

.vl-vi-nav-up-double::before {
  content: "\\f223";
}

.vl-vi-nav-up-double--after::after {
  content: "\\f223";
}

.vl-vi-nav-up-light::before {
  content: "\\f224";
}

.vl-vi-nav-up-light--after::after {
  content: "\\f224";
}

.vl-vi-nav-up::before {
  content: "\\f225";
}

.vl-vi-nav-up--after::after {
  content: "\\f225";
}

.vl-vi-news::before {
  content: "\\f226";
}

.vl-vi-news--after::after {
  content: "\\f226";
}

.vl-vi-newsletter::before {
  content: "\\f227";
}

.vl-vi-newsletter--after::after {
  content: "\\f227";
}

.vl-vi-newspaper::before {
  content: "\\f228";
}

.vl-vi-newspaper--after::after {
  content: "\\f228";
}

.vl-vi-next::before {
  content: "\\f229";
}

.vl-vi-next--after::after {
  content: "\\f229";
}

.vl-vi-organization-network::before {
  content: "\\f22a";
}

.vl-vi-organization-network--after::after {
  content: "\\f22a";
}

.vl-vi-other-annoyances-alt::before {
  content: "\\f22b";
}

.vl-vi-other-annoyances-alt--after::after {
  content: "\\f22b";
}

.vl-vi-other-annoyances::before {
  content: "\\f22c";
}

.vl-vi-other-annoyances--after::after {
  content: "\\f22c";
}

.vl-vi-paint-brush::before {
  content: "\\f22d";
}

.vl-vi-paint-brush--after::after {
  content: "\\f22d";
}

.vl-vi-paint-palette::before {
  content: "\\f22e";
}

.vl-vi-paint-palette--after::after {
  content: "\\f22e";
}

.vl-vi-paper::before {
  content: "\\f22f";
}

.vl-vi-paper--after::after {
  content: "\\f22f";
}

.vl-vi-paperclip::before {
  content: "\\f230";
}

.vl-vi-paperclip--after::after {
  content: "\\f230";
}

.vl-vi-paperplane::before {
  content: "\\f231";
}

.vl-vi-paperplane--after::after {
  content: "\\f231";
}

.vl-vi-paragraph::before {
  content: "\\f232";
}

.vl-vi-paragraph--after::after {
  content: "\\f232";
}

.vl-vi-pause::before {
  content: "\\f233";
}

.vl-vi-pause--after::after {
  content: "\\f233";
}

.vl-vi-pencil-ruler::before {
  content: "\\f234";
}

.vl-vi-pencil-ruler--after::after {
  content: "\\f234";
}

.vl-vi-pencil-write::before {
  content: "\\f235";
}

.vl-vi-pencil-write--after::after {
  content: "\\f235";
}

.vl-vi-pencil::before {
  content: "\\f236";
}

.vl-vi-pencil--after::after {
  content: "\\f236";
}

.vl-vi-pennants::before {
  content: "\\f237";
}

.vl-vi-pennants--after::after {
  content: "\\f237";
}

.vl-vi-phone-incoming::before {
  content: "\\f238";
}

.vl-vi-phone-incoming--after::after {
  content: "\\f238";
}

.vl-vi-phone-off::before {
  content: "\\f239";
}

.vl-vi-phone-off--after::after {
  content: "\\f239";
}

.vl-vi-phone-outgoing::before {
  content: "\\f23a";
}

.vl-vi-phone-outgoing--after::after {
  content: "\\f23a";
}

.vl-vi-phone-record::before {
  content: "\\f23b";
}

.vl-vi-phone-record--after::after {
  content: "\\f23b";
}

.vl-vi-phone-signal-low::before {
  content: "\\f23c";
}

.vl-vi-phone-signal-low--after::after {
  content: "\\f23c";
}

.vl-vi-phone-speaker::before {
  content: "\\f23d";
}

.vl-vi-phone-speaker--after::after {
  content: "\\f23d";
}

.vl-vi-phone::before {
  content: "\\f23e";
}

.vl-vi-phone--after::after {
  content: "\\f23e";
}

.vl-vi-pick-up::before {
  content: "\\f23f";
}

.vl-vi-pick-up--after::after {
  content: "\\f23f";
}

.vl-vi-pin-paper::before {
  content: "\\f240";
}

.vl-vi-pin-paper--after::after {
  content: "\\f240";
}

.vl-vi-pin::before {
  content: "\\f241";
}

.vl-vi-pin--after::after {
  content: "\\f241";
}

.vl-vi-pinterest::before {
  content: "\\f242";
}

.vl-vi-pinterest--after::after {
  content: "\\f242";
}

.vl-vi-places-factory::before {
  content: "\\f243";
}

.vl-vi-places-factory--after::after {
  content: "\\f243";
}

.vl-vi-places-home::before {
  content: "\\f244";
}

.vl-vi-places-home--after::after {
  content: "\\f244";
}

.vl-vi-play::before {
  content: "\\f245";
}

.vl-vi-play--after::after {
  content: "\\f245";
}

.vl-vi-playstreet::before {
  content: "\\f246";
}

.vl-vi-playstreet--after::after {
  content: "\\f246";
}

.vl-vi-plug::before {
  content: "\\f247";
}

.vl-vi-plug--after::after {
  content: "\\f247";
}

.vl-vi-plus-circle-filled::before {
  content: "\\f248";
}

.vl-vi-plus-circle-filled--after::after {
  content: "\\f248";
}

.vl-vi-plus-circle::before {
  content: "\\f249";
}

.vl-vi-plus-circle--after::after {
  content: "\\f249";
}

.vl-vi-plus-naked::before {
  content: "\\f24a";
}

.vl-vi-plus-naked--after::after {
  content: "\\f24a";
}

.vl-vi-plus::before {
  content: "\\f24b";
}

.vl-vi-plus--after::after {
  content: "\\f24b";
}

.vl-vi-power-button::before {
  content: "\\f24c";
}

.vl-vi-power-button--after::after {
  content: "\\f24c";
}

.vl-vi-printer-view::before {
  content: "\\f24d";
}

.vl-vi-printer-view--after::after {
  content: "\\f24d";
}

.vl-vi-printer::before {
  content: "\\f24e";
}

.vl-vi-printer--after::after {
  content: "\\f24e";
}

.vl-vi-profile-active::before {
  content: "\\f24f";
}

.vl-vi-profile-active--after::after {
  content: "\\f24f";
}

.vl-vi-programming-bug::before {
  content: "\\f250";
}

.vl-vi-programming-bug--after::after {
  content: "\\f250";
}

.vl-vi-programming-jigsaw::before {
  content: "\\f251";
}

.vl-vi-programming-jigsaw--after::after {
  content: "\\f251";
}

.vl-vi-publication::before {
  content: "\\f252";
}

.vl-vi-publication--after::after {
  content: "\\f252";
}

.vl-vi-question-mark-filled::before {
  content: "\\f253";
}

.vl-vi-question-mark-filled--after::after {
  content: "\\f253";
}

.vl-vi-question-mark-naked::before {
  content: "\\f254";
}

.vl-vi-question-mark-naked--after::after {
  content: "\\f254";
}

.vl-vi-question-mark-small::before {
  content: "\\f255";
}

.vl-vi-question-mark-small--after::after {
  content: "\\f255";
}

.vl-vi-question-mark::before {
  content: "\\f256";
}

.vl-vi-question-mark--after::after {
  content: "\\f256";
}

.vl-vi-question::before {
  content: "\\f257";
}

.vl-vi-question--after::after {
  content: "\\f257";
}

.vl-vi-recreation::before {
  content: "\\f258";
}

.vl-vi-recreation--after::after {
  content: "\\f258";
}

.vl-vi-reply-all::before {
  content: "\\f259";
}

.vl-vi-reply-all--after::after {
  content: "\\f259";
}

.vl-vi-reply::before {
  content: "\\f25a";
}

.vl-vi-reply--after::after {
  content: "\\f25a";
}

.vl-vi-rewards-certified-badge::before {
  content: "\\f25b";
}

.vl-vi-rewards-certified-badge--after::after {
  content: "\\f25b";
}

.vl-vi-rewards-gift::before {
  content: "\\f25c";
}

.vl-vi-rewards-gift--after::after {
  content: "\\f25c";
}

.vl-vi-road-block::before {
  content: "\\f25d";
}

.vl-vi-road-block--after::after {
  content: "\\f25d";
}

.vl-vi-road::before {
  content: "\\f25e";
}

.vl-vi-road--after::after {
  content: "\\f25e";
}

.vl-vi-romance-marriage-license::before {
  content: "\\f25f";
}

.vl-vi-romance-marriage-license--after::after {
  content: "\\f25f";
}

.vl-vi-ruler::before {
  content: "\\f260";
}

.vl-vi-ruler--after::after {
  content: "\\f260";
}

.vl-vi-safe::before {
  content: "\\f261";
}

.vl-vi-safe--after::after {
  content: "\\f261";
}

.vl-vi-save::before {
  content: "\\f262";
}

.vl-vi-save--after::after {
  content: "\\f262";
}

.vl-vi-scaffold::before {
  content: "\\f263";
}

.vl-vi-scaffold--after::after {
  content: "\\f263";
}

.vl-vi-scan::before {
  content: "\\f264";
}

.vl-vi-scan--after::after {
  content: "\\f264";
}

.vl-vi-scissors::before {
  content: "\\f265";
}

.vl-vi-scissors--after::after {
  content: "\\f265";
}

.vl-vi-search::before {
  content: "\\f266";
}

.vl-vi-search--after::after {
  content: "\\f266";
}

.vl-vi-server::before {
  content: "\\f267";
}

.vl-vi-server--after::after {
  content: "\\f267";
}

.vl-vi-settings::before {
  content: "\\f268";
}

.vl-vi-settings--after::after {
  content: "\\f268";
}

.vl-vi-share-megaphone::before {
  content: "\\f269";
}

.vl-vi-share-megaphone--after::after {
  content: "\\f269";
}

.vl-vi-share-rss-feed::before {
  content: "\\f26a";
}

.vl-vi-share-rss-feed--after::after {
  content: "\\f26a";
}

.vl-vi-share::before {
  content: "\\f26b";
}

.vl-vi-share--after::after {
  content: "\\f26b";
}

.vl-vi-shipping-truck::before {
  content: "\\f26c";
}

.vl-vi-shipping-truck--after::after {
  content: "\\f26c";
}

.vl-vi-shopping-basket-add::before {
  content: "\\f26d";
}

.vl-vi-shopping-basket-add--after::after {
  content: "\\f26d";
}

.vl-vi-shopping-basket-subtract::before {
  content: "\\f26e";
}

.vl-vi-shopping-basket-subtract--after::after {
  content: "\\f26e";
}

.vl-vi-shopping-basket::before {
  content: "\\f26f";
}

.vl-vi-shopping-basket--after::after {
  content: "\\f26f";
}

.vl-vi-shopping-cart::before {
  content: "\\f270";
}

.vl-vi-shopping-cart--after::after {
  content: "\\f270";
}

.vl-vi-shopping::before {
  content: "\\f271";
}

.vl-vi-shopping--after::after {
  content: "\\f271";
}

.vl-vi-shrink::before {
  content: "\\f272";
}

.vl-vi-shrink--after::after {
  content: "\\f272";
}

.vl-vi-sign-disable::before {
  content: "\\f273";
}

.vl-vi-sign-disable--after::after {
  content: "\\f273";
}

.vl-vi-sign-recycle::before {
  content: "\\f274";
}

.vl-vi-sign-recycle--after::after {
  content: "\\f274";
}

.vl-vi-sitemap::before {
  content: "\\f275";
}

.vl-vi-sitemap--after::after {
  content: "\\f275";
}

.vl-vi-skype::before {
  content: "\\f276";
}

.vl-vi-skype--after::after {
  content: "\\f276";
}

.vl-vi-smiley-poker-face::before {
  content: "\\f277";
}

.vl-vi-smiley-poker-face--after::after {
  content: "\\f277";
}

.vl-vi-smiley-smile::before {
  content: "\\f278";
}

.vl-vi-smiley-smile--after::after {
  content: "\\f278";
}

.vl-vi-snapchat::before {
  content: "\\f279";
}

.vl-vi-snapchat--after::after {
  content: "\\f279";
}

.vl-vi-snippet::before {
  content: "\\f27a";
}

.vl-vi-snippet--after::after {
  content: "\\f27a";
}

.vl-vi-sort::before {
  content: "\\f27b";
}

.vl-vi-sort--after::after {
  content: "\\f27b";
}

.vl-vi-speaker-volume-decrease::before {
  content: "\\f27c";
}

.vl-vi-speaker-volume-decrease--after::after {
  content: "\\f27c";
}

.vl-vi-speaker-volume-high::before {
  content: "\\f27d";
}

.vl-vi-speaker-volume-high--after::after {
  content: "\\f27d";
}

.vl-vi-speaker-volume-increase::before {
  content: "\\f27e";
}

.vl-vi-speaker-volume-increase--after::after {
  content: "\\f27e";
}

.vl-vi-speaker-volume-low::before {
  content: "\\f27f";
}

.vl-vi-speaker-volume-low--after::after {
  content: "\\f27f";
}

.vl-vi-speaker-volume-medium::before {
  content: "\\f280";
}

.vl-vi-speaker-volume-medium--after::after {
  content: "\\f280";
}

.vl-vi-speaker-volume-off::before {
  content: "\\f281";
}

.vl-vi-speaker-volume-off--after::after {
  content: "\\f281";
}

.vl-vi-sports-competition::before {
  content: "\\f282";
}

.vl-vi-sports-competition--after::after {
  content: "\\f282";
}

.vl-vi-spotify::before {
  content: "\\f283";
}

.vl-vi-spotify--after::after {
  content: "\\f283";
}

.vl-vi-stop::before {
  content: "\\f284";
}

.vl-vi-stop--after::after {
  content: "\\f284";
}

.vl-vi-subtract-filled::before {
  content: "\\f285";
}

.vl-vi-subtract-filled--after::after {
  content: "\\f285";
}

.vl-vi-subtract-naked::before {
  content: "\\f286";
}

.vl-vi-subtract-naked--after::after {
  content: "\\f286";
}

.vl-vi-subtract::before {
  content: "\\f287";
}

.vl-vi-subtract--after::after {
  content: "\\f287";
}

.vl-vi-subway::before {
  content: "\\f288";
}

.vl-vi-subway--after::after {
  content: "\\f288";
}

.vl-vi-suitcase::before {
  content: "\\f289";
}

.vl-vi-suitcase--after::after {
  content: "\\f289";
}

.vl-vi-switches::before {
  content: "\\f28a";
}

.vl-vi-switches--after::after {
  content: "\\f28a";
}

.vl-vi-symbol-wifi-check::before {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-check--after::after {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-close::before {
  content: "\\f28c";
}

.vl-vi-symbol-wifi-close--after::after {
  content: "\\f28c";
}

.vl-vi-symbol-wifi::before {
  content: "\\f28d";
}

.vl-vi-symbol-wifi--after::after {
  content: "\\f28d";
}

.vl-vi-synchronize-timeout::before {
  content: "\\f28e";
}

.vl-vi-synchronize-timeout--after::after {
  content: "\\f28e";
}

.vl-vi-synchronize::before {
  content: "\\f28f";
}

.vl-vi-synchronize--after::after {
  content: "\\f28f";
}

.vl-vi-t-shirt::before {
  content: "\\f290";
}

.vl-vi-t-shirt--after::after {
  content: "\\f290";
}

.vl-vi-tablet::before {
  content: "\\f291";
}

.vl-vi-tablet--after::after {
  content: "\\f291";
}

.vl-vi-tag-add::before {
  content: "\\f292";
}

.vl-vi-tag-add--after::after {
  content: "\\f292";
}

.vl-vi-tag-check::before {
  content: "\\f293";
}

.vl-vi-tag-check--after::after {
  content: "\\f293";
}

.vl-vi-tag-close::before {
  content: "\\f294";
}

.vl-vi-tag-close--after::after {
  content: "\\f294";
}

.vl-vi-tag-double::before {
  content: "\\f295";
}

.vl-vi-tag-double--after::after {
  content: "\\f295";
}

.vl-vi-tag-edit::before {
  content: "\\f296";
}

.vl-vi-tag-edit--after::after {
  content: "\\f296";
}

.vl-vi-tag-subtract::before {
  content: "\\f297";
}

.vl-vi-tag-subtract--after::after {
  content: "\\f297";
}

.vl-vi-tag-view::before {
  content: "\\f298";
}

.vl-vi-tag-view--after::after {
  content: "\\f298";
}

.vl-vi-tag::before {
  content: "\\f299";
}

.vl-vi-tag--after::after {
  content: "\\f299";
}

.vl-vi-taxi::before {
  content: "\\f29a";
}

.vl-vi-taxi--after::after {
  content: "\\f29a";
}

.vl-vi-television::before {
  content: "\\f29b";
}

.vl-vi-television--after::after {
  content: "\\f29b";
}

.vl-vi-terrace::before {
  content: "\\f29c";
}

.vl-vi-terrace--after::after {
  content: "\\f29c";
}

.vl-vi-text-cursor::before {
  content: "\\f29d";
}

.vl-vi-text-cursor--after::after {
  content: "\\f29d";
}

.vl-vi-text-eraser::before {
  content: "\\f29e";
}

.vl-vi-text-eraser--after::after {
  content: "\\f29e";
}

.vl-vi-text-redo::before {
  content: "\\f29f";
}

.vl-vi-text-redo--after::after {
  content: "\\f29f";
}

.vl-vi-text-undo::before {
  content: "\\f2a0";
}

.vl-vi-text-undo--after::after {
  content: "\\f2a0";
}

.vl-vi-timeline::before {
  content: "\\f2a1";
}

.vl-vi-timeline--after::after {
  content: "\\f2a1";
}

.vl-vi-tint::before {
  content: "\\f2a2";
}

.vl-vi-tint--after::after {
  content: "\\f2a2";
}

.vl-vi-train::before {
  content: "\\f2a3";
}

.vl-vi-train--after::after {
  content: "\\f2a3";
}

.vl-vi-trash::before {
  content: "\\f2a4";
}

.vl-vi-trash--after::after {
  content: "\\f2a4";
}

.vl-vi-trophy::before {
  content: "\\f2a5";
}

.vl-vi-trophy--after::after {
  content: "\\f2a5";
}

.vl-vi-twitter::before {
  content: "\\f2a6";
}

.vl-vi-twitter--after::after {
  content: "\\f2a6";
}

.vl-vi-underline::before {
  content: "\\f2a7";
}

.vl-vi-underline--after::after {
  content: "\\f2a7";
}

.vl-vi-university::before {
  content: "\\f2a8";
}

.vl-vi-university--after::after {
  content: "\\f2a8";
}

.vl-vi-up-down-arrows::before {
  content: "\\f2a9";
}

.vl-vi-up-down-arrows--after::after {
  content: "\\f2a9";
}

.vl-vi-upload-harddisk::before {
  content: "\\f2aa";
}

.vl-vi-upload-harddisk--after::after {
  content: "\\f2aa";
}

.vl-vi-usb::before {
  content: "\\f2ab";
}

.vl-vi-usb--after::after {
  content: "\\f2ab";
}

.vl-vi-user-alt::before {
  content: "\\f2ac";
}

.vl-vi-user-alt--after::after {
  content: "\\f2ac";
}

.vl-vi-user-box::before {
  content: "\\f2ad";
}

.vl-vi-user-box--after::after {
  content: "\\f2ad";
}

.vl-vi-user-download::before {
  content: "\\f2ae";
}

.vl-vi-user-download--after::after {
  content: "\\f2ae";
}

.vl-vi-user-email::before {
  content: "\\f2af";
}

.vl-vi-user-email--after::after {
  content: "\\f2af";
}

.vl-vi-user-female::before {
  content: "\\f2b0";
}

.vl-vi-user-female--after::after {
  content: "\\f2b0";
}

.vl-vi-user-group::before {
  content: "\\f2b1";
}

.vl-vi-user-group--after::after {
  content: "\\f2b1";
}

.vl-vi-user-male::before {
  content: "\\f2b2";
}

.vl-vi-user-male--after::after {
  content: "\\f2b2";
}

.vl-vi-user-reception::before {
  content: "\\f2b3";
}

.vl-vi-user-reception--after::after {
  content: "\\f2b3";
}

.vl-vi-user-redirect::before {
  content: "\\f2b4";
}

.vl-vi-user-redirect--after::after {
  content: "\\f2b4";
}

.vl-vi-user-remove::before {
  content: "\\f2b5";
}

.vl-vi-user-remove--after::after {
  content: "\\f2b5";
}

.vl-vi-user-setting::before {
  content: "\\f2b6";
}

.vl-vi-user-setting--after::after {
  content: "\\f2b6";
}

.vl-vi-user-signup::before {
  content: "\\f2b7";
}

.vl-vi-user-signup--after::after {
  content: "\\f2b7";
}

.vl-vi-user::before {
  content: "\\f2b8";
}

.vl-vi-user--after::after {
  content: "\\f2b8";
}

.vl-vi-vaccum-cleaner::before {
  content: "\\f2b9";
}

.vl-vi-vaccum-cleaner--after::after {
  content: "\\f2b9";
}

.vl-vi-video-subtitle::before {
  content: "\\f2ba";
}

.vl-vi-video-subtitle--after::after {
  content: "\\f2ba";
}

.vl-vi-view-add::before {
  content: "\\f2bb";
}

.vl-vi-view-add--after::after {
  content: "\\f2bb";
}

.vl-vi-view-hide::before {
  content: "\\f2bc";
}

.vl-vi-view-hide--after::after {
  content: "\\f2bc";
}

.vl-vi-vlaanderen::before {
  content: "\\f2bd";
}

.vl-vi-vlaanderen--after::after {
  content: "\\f2bd";
}

.vl-vi-vote-flag::before {
  content: "\\f2be";
}

.vl-vi-vote-flag--after::after {
  content: "\\f2be";
}

.vl-vi-vote-heart::before {
  content: "\\f2bf";
}

.vl-vi-vote-heart--after::after {
  content: "\\f2bf";
}

.vl-vi-vote-star-filled::before {
  content: "\\f2c0";
}

.vl-vi-vote-star-filled--after::after {
  content: "\\f2c0";
}

.vl-vi-vote-star::before {
  content: "\\f2c1";
}

.vl-vi-vote-star--after::after {
  content: "\\f2c1";
}

.vl-vi-vote-thumbs-down::before {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-down--after::after {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-up::before {
  content: "\\f2c3";
}

.vl-vi-vote-thumbs-up--after::after {
  content: "\\f2c3";
}

.vl-vi-voucher-check::before {
  content: "\\f2c4";
}

.vl-vi-voucher-check--after::after {
  content: "\\f2c4";
}

.vl-vi-voucher-download::before {
  content: "\\f2c5";
}

.vl-vi-voucher-download--after::after {
  content: "\\f2c5";
}

.vl-vi-voucher-scissors::before {
  content: "\\f2c6";
}

.vl-vi-voucher-scissors--after::after {
  content: "\\f2c6";
}

.vl-vi-vouchers-list::before {
  content: "\\f2c7";
}

.vl-vi-vouchers-list--after::after {
  content: "\\f2c7";
}

.vl-vi-wallet::before {
  content: "\\f2c8";
}

.vl-vi-wallet--after::after {
  content: "\\f2c8";
}

.vl-vi-warning::before {
  content: "\\f2c9";
}

.vl-vi-warning--after::after {
  content: "\\f2c9";
}

.vl-vi-whatsapp::before {
  content: "\\f2ca";
}

.vl-vi-whatsapp--after::after {
  content: "\\f2ca";
}

.vl-vi-whiskey-bottle-glass::before {
  content: "\\f2cb";
}

.vl-vi-whiskey-bottle-glass--after::after {
  content: "\\f2cb";
}

.vl-vi-window-forward::before {
  content: "\\f2cc";
}

.vl-vi-window-forward--after::after {
  content: "\\f2cc";
}

.vl-vi-wrench::before {
  content: "\\f2cd";
}

.vl-vi-wrench--after::after {
  content: "\\f2cd";
}

.vl-vi-www::before {
  content: "\\f2ce";
}

.vl-vi-www--after::after {
  content: "\\f2ce";
}

.vl-vi-x::before {
  content: "\\f2cf";
}

.vl-vi-x--after::after {
  content: "\\f2cf";
}

.vl-vi-youtube::before {
  content: "\\f2d0";
}

.vl-vi-youtube--after::after {
  content: "\\f2d0";
}

.vl-vi-zoom-in::before {
  content: "\\f2d1";
}

.vl-vi-zoom-in--after::after {
  content: "\\f2d1";
}

.vl-vi-zoom-out::before {
  content: "\\f2d2";
}

.vl-vi-zoom-out--after::after {
  content: "\\f2d2";
}

.vl-functional-header {
  color: #333332;
  position: relative;
  background-color: #f7f9fc;
}
@media screen and (max-width: 767px) {
  .vl-functional-header .vl-layout {
    padding: 0;
  }
}
.vl-functional-header .vl-breadcrumb {
  font-size: 16px;
}
.vl-functional-header .vl-title {
  font-size: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-functional-header .vl-title {
    font-size: 1.8rem;
  }
}
.vl-functional-header .vl-tabs {
  margin-bottom: 0;
  border-bottom: none;
}
@media screen and (max-width: 767px) {
  .vl-functional-header .vl-tabs {
    margin-bottom: 0;
    margin-top: 0;
  }
}
.vl-functional-header .vl-tabs:not(.vl-tabs--overflow) {
  border: none;
}
@media screen and (max-width: 767px) {
  .vl-functional-header .vl-tabs:not(.vl-tabs--overflow) {
    border: none;
  }
  .vl-functional-header .vl-tabs:not(.vl-tabs--overflow) .vl-tab {
    margin: 0 1rem 0 0;
    border: none;
  }
}
.vl-functional-header .vl-tabs .vl-tab {
  top: 0;
  margin: 0 2rem 0 0;
  padding: 0;
}
.vl-functional-header .vl-tabs .vl-tab .vl-tab__link {
  padding: 1rem 0;
  border: 0;
  text-decoration: none;
}
@media screen and (max-width: 767px) {
  .vl-functional-header .vl-tabs .vl-tab .vl-tab__link {
    padding: 0.5rem 0;
  }
}
.vl-functional-header .vl-tabs__toggle {
  border: none;
  margin: 0;
}
.vl-functional-header .vl-tabs__toggle:after {
  display: none;
}
.vl-functional-header--has-actions::before {
  content: "";
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 0.3rem;
  background-color: #e1e8f4;
  z-index: 2;
}
.vl-functional-header__row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.vl-functional-header__actions {
  padding: 0.8rem 0.5rem 0.8rem;
  background: #e1e8f4;
  margin-top: 3px;
}
@media screen and (max-width: 500px) {
  .vl-functional-header__actions {
    text-align: center;
    padding: 0.7rem 0.5rem 0.5rem;
  }
}
.vl-functional-header__actions--neutral {
  background: transparent;
}
.vl-functional-header__action {
  float: left;
  padding: 0 1rem;
  font-size: 1.4rem;
}
@media screen and (max-width: 500px) {
  .vl-functional-header__action {
    float: none;
  }
}
.vl-functional-header__action + .vl-functional-header__action {
  position: relative;
}
.vl-functional-header__action + .vl-functional-header__action:before {
  content: "";
  position: absolute;
  top: 0;
  width: 1px;
  height: 100%;
  left: 0;
  background-color: #cbd2da;
}
@media screen and (max-width: 500px) {
  .vl-functional-header__action + .vl-functional-header__action:before {
    display: none;
  }
}
.vl-functional-header__action > a,
.vl-functional-header__action > button {
  line-height: inherit;
  margin: 0;
}
.vl-functional-header__content {
  display: flex;
  align-items: center;
  margin-top: 1rem;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__content {
    margin-left: 1rem;
  }
}
.vl-functional-header__sub {
  position: relative;
  display: flex;
  align-items: center;
}
.vl-functional-header__sub:before {
  content: "";
  position: absolute;
  top: 0;
  width: 100%;
  height: 1px;
  left: 0;
  background-color: #cbd2da;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub {
    padding: 1rem;
    flex-direction: column;
    align-items: normal;
  }
}
.vl-functional-header__sub__actions {
  display: flex;
  align-items: flex-start;
  font-size: 0;
}
.vl-functional-header__sub__action {
  font-size: 1.6rem;
  display: inline-flex;
  vertical-align: middle;
  position: relative;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub__action {
    font-size: 1.6rem;
  }
}
.vl-functional-header__sub__action + .vl-functional-header__sub__action::before {
  content: "";
  height: 2.4rem;
  width: 1px;
  margin: 0 1rem;
  background-color: #cbd2da;
  flex: 0 0 auto;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub__action + .vl-functional-header__sub__action::before {
    height: 2rem;
    margin: 0 0.6rem 0 0.8rem;
  }
}
.vl-functional-header__sub__title {
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 700;
  font-size: 1.6rem;
  display: inline-block;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub__title {
    font-size: 1.5rem;
  }
}
.vl-functional-header__sub-row {
  margin: 1rem 0;
}
.vl-functional-header__sub-row:not(:last-child) {
  margin-right: 3rem;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub-row {
    margin: 0;
  }
}
@media screen and (max-width: 767px) {
  .vl-functional-header__sub-row:not(:first-child):before {
    content: "";
    display: block;
    width: calc(100% + 2rem);
    height: 1px;
    margin: 1rem;
    margin-left: -1rem;
    background-color: #cbd2da;
  }
}
.vl-functional-header__tabs {
  align-self: flex-end;
  margin: 0;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__tabs {
    width: 100%;
    align-self: flex-start;
    margin-top: -1rem;
    margin-bottom: -1rem;
  }
}
.vl-functional-header__search {
  margin-left: auto;
}
.vl-functional-header__search .vl-search {
  padding: 0;
}
.vl-functional-header__search__input {
  display: inline-block;
  vertical-align: middle;
  font-size: 1.4rem;
  font-weight: 400;
  width: 100%;
  padding-right: 3.2rem;
  transition: max-width 0.3s ease-in-out;
}
.vl-functional-header__search__input.vl-input-field {
  max-width: 20rem;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__search__input.vl-input-field {
    max-width: 100%;
  }
}
.vl-functional-header__search__input.vl-input-field:focus {
  max-width: 24rem;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__search__input.vl-input-field:focus {
    max-width: 100%;
  }
}
.vl-functional-header__search__input.vl-input-field:focus + .vl-functional-header__search__submit {
  opacity: 1;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__search__input {
    transition: max-width 0s ease-in-out;
    max-width: 100%;
  }
  .vl-functional-header__search__input:focus {
    max-width: 100%;
  }
}
.vl-functional-header__search__submit {
  position: absolute;
  top: 0;
  right: 0;
  color: #333332;
  border: 0;
  background: none;
  font-size: 1.6rem;
  outline: none;
  margin: 0.6rem 0 0;
  padding: 0.8rem 1.1rem;
  cursor: pointer;
  transition: opacity 0.1s, color 0.2s ease-in-out;
  opacity: 0.7;
}
.vl-functional-header__search__submit:hover, .vl-functional-header__search__submit:focus {
  color: #05c;
  opacity: 1;
}
@media screen and (max-width: 767px) {
  .vl-functional-header__search__submit {
    margin: 0.1rem 0 0;
    right: 1rem;
    top: 1rem;
  }
}
.vl-functional-header--themed {
  background-color: var(--vl-theme-primary-color);
  color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed.vl-functional-header--has-actions::before {
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
.vl-functional-header--themed .vl-functional-header__title,
.vl-functional-header--themed .vl-functional-header__title .vl-link,
.vl-functional-header--themed .vl-functional-header__actions a,
.vl-functional-header--themed .vl-functional-header__actions li,
.vl-functional-header--themed .vl-functional-header__sub a,
.vl-functional-header--themed .vl-functional-header__sub-row:not(.vl-functional-header__search) span {
  color: var(--vl-theme-fg-color) !important;
}
.vl-functional-header--themed .vl-functional-header__actions {
  position: relative;
  background: transparent;
}
.vl-functional-header--themed .vl-functional-header__actions:before {
  content: "";
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  left: 0;
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
.vl-functional-header--themed .vl-functional-header__sub:before {
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
.vl-functional-header--themed .vl-functional-header__sub-row:before {
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
.vl-functional-header--themed .vl-tabs__toggle::before {
  color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tabs__toggle:hover, .vl-functional-header--themed .vl-tabs__toggle:focus {
  text-decoration-color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tabs__toggle:hover::before, .vl-functional-header--themed .vl-tabs__toggle:focus::before {
  color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tab:hover {
  border-color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tab--active {
  border-color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tab--active .vl-tab__link {
  color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-tab--active .vl-tab__link:visited {
  color: var(--vl-theme-fg-color);
}
.vl-functional-header--themed .vl-functional-header__action + .vl-functional-header__action:before {
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
.vl-functional-header--themed .vl-functional-header__sub__action::before {
  background-color: var(--vl-theme-fg-color);
  opacity: 0.1;
}
`,hr=Ns;var Gs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@font-face {
  font-family: "vlaanderen-icon";
  src: url("./fonts/iconfont/vlaanderen-icon.woff2") format("woff2"), url("./fonts/iconfont/vlaanderen-icon.woff") format("woff");
  font-weight: normal;
  font-style: normal;
}
.vl-vi-add::before {
  content: "\\f101";
}

.vl-vi-add--after::after {
  content: "\\f101";
}

.vl-vi-addressbook::before {
  content: "\\f102";
}

.vl-vi-addressbook--after::after {
  content: "\\f102";
}

.vl-vi-airplane::before {
  content: "\\f103";
}

.vl-vi-airplane--after::after {
  content: "\\f103";
}

.vl-vi-alarm-silent::before {
  content: "\\f104";
}

.vl-vi-alarm-silent--after::after {
  content: "\\f104";
}

.vl-vi-alarm::before {
  content: "\\f105";
}

.vl-vi-alarm--after::after {
  content: "\\f105";
}

.vl-vi-alert-circle-filled::before {
  content: "\\f106";
}

.vl-vi-alert-circle-filled--after::after {
  content: "\\f106";
}

.vl-vi-alert-circle::before {
  content: "\\f107";
}

.vl-vi-alert-circle--after::after {
  content: "\\f107";
}

.vl-vi-alert-small::before {
  content: "\\f108";
}

.vl-vi-alert-small--after::after {
  content: "\\f108";
}

.vl-vi-alert-triangle-filled::before {
  content: "\\f109";
}

.vl-vi-alert-triangle-filled--after::after {
  content: "\\f109";
}

.vl-vi-alert-triangle::before {
  content: "\\f10a";
}

.vl-vi-alert-triangle--after::after {
  content: "\\f10a";
}

.vl-vi-align-center::before {
  content: "\\f10b";
}

.vl-vi-align-center--after::after {
  content: "\\f10b";
}

.vl-vi-align-justify::before {
  content: "\\f10c";
}

.vl-vi-align-justify--after::after {
  content: "\\f10c";
}

.vl-vi-align-left::before {
  content: "\\f10d";
}

.vl-vi-align-left--after::after {
  content: "\\f10d";
}

.vl-vi-align-right::before {
  content: "\\f10e";
}

.vl-vi-align-right--after::after {
  content: "\\f10e";
}

.vl-vi-apple::before {
  content: "\\f10f";
}

.vl-vi-apple--after::after {
  content: "\\f10f";
}

.vl-vi-area::before {
  content: "\\f110";
}

.vl-vi-area--after::after {
  content: "\\f110";
}

.vl-vi-arrange-1-to-9::before {
  content: "\\f111";
}

.vl-vi-arrange-1-to-9--after::after {
  content: "\\f111";
}

.vl-vi-arrange-9-to-1::before {
  content: "\\f112";
}

.vl-vi-arrange-9-to-1--after::after {
  content: "\\f112";
}

.vl-vi-arrange-a-to-z::before {
  content: "\\f113";
}

.vl-vi-arrange-a-to-z--after::after {
  content: "\\f113";
}

.vl-vi-arrange-amount-large-to-small::before {
  content: "\\f114";
}

.vl-vi-arrange-amount-large-to-small--after::after {
  content: "\\f114";
}

.vl-vi-arrange-amount-small-to-large::before {
  content: "\\f115";
}

.vl-vi-arrange-amount-small-to-large--after::after {
  content: "\\f115";
}

.vl-vi-arrange-z-to-a::before {
  content: "\\f116";
}

.vl-vi-arrange-z-to-a--after::after {
  content: "\\f116";
}

.vl-vi-arrow-bottom::before {
  content: "\\f117";
}

.vl-vi-arrow-bottom--after::after {
  content: "\\f117";
}

.vl-vi-arrow-down-fat::before {
  content: "\\f118";
}

.vl-vi-arrow-down-fat--after::after {
  content: "\\f118";
}

.vl-vi-arrow-down-thin::before {
  content: "\\f119";
}

.vl-vi-arrow-down-thin--after::after {
  content: "\\f119";
}

.vl-vi-arrow-down::before {
  content: "\\f11a";
}

.vl-vi-arrow-down--after::after {
  content: "\\f11a";
}

.vl-vi-arrow-freemove::before {
  content: "\\f11b";
}

.vl-vi-arrow-freemove--after::after {
  content: "\\f11b";
}

.vl-vi-arrow-left-fat::before {
  content: "\\f11c";
}

.vl-vi-arrow-left-fat--after::after {
  content: "\\f11c";
}

.vl-vi-arrow-left-thin::before {
  content: "\\f11d";
}

.vl-vi-arrow-left-thin--after::after {
  content: "\\f11d";
}

.vl-vi-arrow-left::before {
  content: "\\f11e";
}

.vl-vi-arrow-left--after::after {
  content: "\\f11e";
}

.vl-vi-arrow-right-fat::before {
  content: "\\f11f";
}

.vl-vi-arrow-right-fat--after::after {
  content: "\\f11f";
}

.vl-vi-arrow-right-thin::before {
  content: "\\f120";
}

.vl-vi-arrow-right-thin--after::after {
  content: "\\f120";
}

.vl-vi-arrow-right::before {
  content: "\\f121";
}

.vl-vi-arrow-right--after::after {
  content: "\\f121";
}

.vl-vi-arrow-thin::before {
  content: "\\f122";
}

.vl-vi-arrow-thin--after::after {
  content: "\\f122";
}

.vl-vi-arrow-up-fat::before {
  content: "\\f123";
}

.vl-vi-arrow-up-fat--after::after {
  content: "\\f123";
}

.vl-vi-arrow-up-thin::before {
  content: "\\f124";
}

.vl-vi-arrow-up-thin--after::after {
  content: "\\f124";
}

.vl-vi-arrow-up::before {
  content: "\\f125";
}

.vl-vi-arrow-up--after::after {
  content: "\\f125";
}

.vl-vi-arrow::before {
  content: "\\f126";
}

.vl-vi-arrow--after::after {
  content: "\\f126";
}

.vl-vi-asterisk::before {
  content: "\\f127";
}

.vl-vi-asterisk--after::after {
  content: "\\f127";
}

.vl-vi-audio-description::before {
  content: "\\f128";
}

.vl-vi-audio-description--after::after {
  content: "\\f128";
}

.vl-vi-back::before {
  content: "\\f129";
}

.vl-vi-back--after::after {
  content: "\\f129";
}

.vl-vi-ban::before {
  content: "\\f12a";
}

.vl-vi-ban--after::after {
  content: "\\f12a";
}

.vl-vi-banking-bill-euro::before {
  content: "\\f12b";
}

.vl-vi-banking-bill-euro--after::after {
  content: "\\f12b";
}

.vl-vi-battery-charging::before {
  content: "\\f12c";
}

.vl-vi-battery-charging--after::after {
  content: "\\f12c";
}

.vl-vi-bell::before {
  content: "\\f12d";
}

.vl-vi-bell--after::after {
  content: "\\f12d";
}

.vl-vi-bike-closed-criterium::before {
  content: "\\f12e";
}

.vl-vi-bike-closed-criterium--after::after {
  content: "\\f12e";
}

.vl-vi-bike-open-criterium::before {
  content: "\\f12f";
}

.vl-vi-bike-open-criterium--after::after {
  content: "\\f12f";
}

.vl-vi-bike::before {
  content: "\\f130";
}

.vl-vi-bike--after::after {
  content: "\\f130";
}

.vl-vi-bin::before {
  content: "\\f131";
}

.vl-vi-bin--after::after {
  content: "\\f131";
}

.vl-vi-binoculars::before {
  content: "\\f132";
}

.vl-vi-binoculars--after::after {
  content: "\\f132";
}

.vl-vi-boat-ship::before {
  content: "\\f133";
}

.vl-vi-boat-ship--after::after {
  content: "\\f133";
}

.vl-vi-bold::before {
  content: "\\f134";
}

.vl-vi-bold--after::after {
  content: "\\f134";
}

.vl-vi-book::before {
  content: "\\f135";
}

.vl-vi-book--after::after {
  content: "\\f135";
}

.vl-vi-bookmark-alt-1::before {
  content: "\\f136";
}

.vl-vi-bookmark-alt-1--after::after {
  content: "\\f136";
}

.vl-vi-bookmark-alt-2::before {
  content: "\\f137";
}

.vl-vi-bookmark-alt-2--after::after {
  content: "\\f137";
}

.vl-vi-bookmark::before {
  content: "\\f138";
}

.vl-vi-bookmark--after::after {
  content: "\\f138";
}

.vl-vi-breadcrumb-separator::before {
  content: "\\f139";
}

.vl-vi-breadcrumb-separator--after::after {
  content: "\\f139";
}

.vl-vi-briefcase::before {
  content: "\\f13a";
}

.vl-vi-briefcase--after::after {
  content: "\\f13a";
}

.vl-vi-building-2::before {
  content: "\\f13b";
}

.vl-vi-building-2--after::after {
  content: "\\f13b";
}

.vl-vi-building-big::before {
  content: "\\f13c";
}

.vl-vi-building-big--after::after {
  content: "\\f13c";
}

.vl-vi-building::before {
  content: "\\f13d";
}

.vl-vi-building--after::after {
  content: "\\f13d";
}

.vl-vi-bullet::before {
  content: "\\f13e";
}

.vl-vi-bullet--after::after {
  content: "\\f13e";
}

.vl-vi-burger-alt::before {
  content: "\\f13f";
}

.vl-vi-burger-alt--after::after {
  content: "\\f13f";
}

.vl-vi-burger::before {
  content: "\\f140";
}

.vl-vi-burger--after::after {
  content: "\\f140";
}

.vl-vi-burgerprofiel::before {
  content: "\\f141";
}

.vl-vi-burgerprofiel--after::after {
  content: "\\f141";
}

.vl-vi-bus::before {
  content: "\\f142";
}

.vl-vi-bus--after::after {
  content: "\\f142";
}

.vl-vi-business-graph-bar::before {
  content: "\\f143";
}

.vl-vi-business-graph-bar--after::after {
  content: "\\f143";
}

.vl-vi-business-graph-pie::before {
  content: "\\f144";
}

.vl-vi-business-graph-pie--after::after {
  content: "\\f144";
}

.vl-vi-cabinet::before {
  content: "\\f145";
}

.vl-vi-cabinet--after::after {
  content: "\\f145";
}

.vl-vi-cake::before {
  content: "\\f146";
}

.vl-vi-cake--after::after {
  content: "\\f146";
}

.vl-vi-calculator::before {
  content: "\\f147";
}

.vl-vi-calculator--after::after {
  content: "\\f147";
}

.vl-vi-calendar-add::before {
  content: "\\f148";
}

.vl-vi-calendar-add--after::after {
  content: "\\f148";
}

.vl-vi-calendar-check::before {
  content: "\\f149";
}

.vl-vi-calendar-check--after::after {
  content: "\\f149";
}

.vl-vi-calendar-subtract::before {
  content: "\\f14a";
}

.vl-vi-calendar-subtract--after::after {
  content: "\\f14a";
}

.vl-vi-calendar::before {
  content: "\\f14b";
}

.vl-vi-calendar--after::after {
  content: "\\f14b";
}

.vl-vi-calendar_check::before {
  content: "\\f14c";
}

.vl-vi-calendar_check--after::after {
  content: "\\f14c";
}

.vl-vi-calendar_date::before {
  content: "\\f14d";
}

.vl-vi-calendar_date--after::after {
  content: "\\f14d";
}

.vl-vi-camera::before {
  content: "\\f14e";
}

.vl-vi-camera--after::after {
  content: "\\f14e";
}

.vl-vi-car-wheel::before {
  content: "\\f14f";
}

.vl-vi-car-wheel--after::after {
  content: "\\f14f";
}

.vl-vi-car::before {
  content: "\\f150";
}

.vl-vi-car--after::after {
  content: "\\f150";
}

.vl-vi-chat-bubble-square-alert::before {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alert--after::after {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alt::before {
  content: "\\f152";
}

.vl-vi-chat-bubble-square-alt--after::after {
  content: "\\f152";
}

.vl-vi-chat-bubble-square::before {
  content: "\\f153";
}

.vl-vi-chat-bubble-square--after::after {
  content: "\\f153";
}

.vl-vi-chat-help::before {
  content: "\\f154";
}

.vl-vi-chat-help--after::after {
  content: "\\f154";
}

.vl-vi-chat::before {
  content: "\\f155";
}

.vl-vi-chat--after::after {
  content: "\\f155";
}

.vl-vi-check-circle::before {
  content: "\\f156";
}

.vl-vi-check-circle--after::after {
  content: "\\f156";
}

.vl-vi-check-filled::before {
  content: "\\f157";
}

.vl-vi-check-filled--after::after {
  content: "\\f157";
}

.vl-vi-check-naked::before {
  content: "\\f158";
}

.vl-vi-check-naked--after::after {
  content: "\\f158";
}

.vl-vi-check-shield::before {
  content: "\\f159";
}

.vl-vi-check-shield--after::after {
  content: "\\f159";
}

.vl-vi-check-small::before {
  content: "\\f15a";
}

.vl-vi-check-small--after::after {
  content: "\\f15a";
}

.vl-vi-check-thin::before {
  content: "\\f15b";
}

.vl-vi-check-thin--after::after {
  content: "\\f15b";
}

.vl-vi-check::before {
  content: "\\f15c";
}

.vl-vi-check--after::after {
  content: "\\f15c";
}

.vl-vi-child::before {
  content: "\\f15d";
}

.vl-vi-child--after::after {
  content: "\\f15d";
}

.vl-vi-clock::before {
  content: "\\f15e";
}

.vl-vi-clock--after::after {
  content: "\\f15e";
}

.vl-vi-close-filled::before {
  content: "\\f15f";
}

.vl-vi-close-filled--after::after {
  content: "\\f15f";
}

.vl-vi-close-light::before {
  content: "\\f160";
}

.vl-vi-close-light--after::after {
  content: "\\f160";
}

.vl-vi-close-naked::before {
  content: "\\f161";
}

.vl-vi-close-naked--after::after {
  content: "\\f161";
}

.vl-vi-close::before {
  content: "\\f162";
}

.vl-vi-close--after::after {
  content: "\\f162";
}

.vl-vi-cloud-download::before {
  content: "\\f163";
}

.vl-vi-cloud-download--after::after {
  content: "\\f163";
}

.vl-vi-cloud-upload::before {
  content: "\\f164";
}

.vl-vi-cloud-upload--after::after {
  content: "\\f164";
}

.vl-vi-cloud::before {
  content: "\\f165";
}

.vl-vi-cloud--after::after {
  content: "\\f165";
}

.vl-vi-code-branch::before {
  content: "\\f166";
}

.vl-vi-code-branch--after::after {
  content: "\\f166";
}

.vl-vi-coffee-cup::before {
  content: "\\f167";
}

.vl-vi-coffee-cup--after::after {
  content: "\\f167";
}

.vl-vi-cog::before {
  content: "\\f168";
}

.vl-vi-cog--after::after {
  content: "\\f168";
}

.vl-vi-coin-stack::before {
  content: "\\f169";
}

.vl-vi-coin-stack--after::after {
  content: "\\f169";
}

.vl-vi-compass::before {
  content: "\\f16a";
}

.vl-vi-compass--after::after {
  content: "\\f16a";
}

.vl-vi-computer-screen::before {
  content: "\\f16b";
}

.vl-vi-computer-screen--after::after {
  content: "\\f16b";
}

.vl-vi-confluence::before {
  content: "\\f16c";
}

.vl-vi-confluence--after::after {
  content: "\\f16c";
}

.vl-vi-construction-crane::before {
  content: "\\f16d";
}

.vl-vi-construction-crane--after::after {
  content: "\\f16d";
}

.vl-vi-construction-shack::before {
  content: "\\f16e";
}

.vl-vi-construction-shack--after::after {
  content: "\\f16e";
}

.vl-vi-contactbook::before {
  content: "\\f16f";
}

.vl-vi-contactbook--after::after {
  content: "\\f16f";
}

.vl-vi-contacts::before {
  content: "\\f170";
}

.vl-vi-contacts--after::after {
  content: "\\f170";
}

.vl-vi-content-book-favorite-star::before {
  content: "\\f171";
}

.vl-vi-content-book-favorite-star--after::after {
  content: "\\f171";
}

.vl-vi-content-book::before {
  content: "\\f172";
}

.vl-vi-content-book--after::after {
  content: "\\f172";
}

.vl-vi-content-box::before {
  content: "\\f173";
}

.vl-vi-content-box--after::after {
  content: "\\f173";
}

.vl-vi-content-filter::before {
  content: "\\f174";
}

.vl-vi-content-filter--after::after {
  content: "\\f174";
}

.vl-vi-content-layers-hide::before {
  content: "\\f175";
}

.vl-vi-content-layers-hide--after::after {
  content: "\\f175";
}

.vl-vi-content-layers-show::before {
  content: "\\f176";
}

.vl-vi-content-layers-show--after::after {
  content: "\\f176";
}

.vl-vi-content-note::before {
  content: "\\f177";
}

.vl-vi-content-note--after::after {
  content: "\\f177";
}

.vl-vi-content-view-column::before {
  content: "\\f178";
}

.vl-vi-content-view-column--after::after {
  content: "\\f178";
}

.vl-vi-content-view-module::before {
  content: "\\f179";
}

.vl-vi-content-view-module--after::after {
  content: "\\f179";
}

.vl-vi-contract::before {
  content: "\\f17a";
}

.vl-vi-contract--after::after {
  content: "\\f17a";
}

.vl-vi-control-cross-over::before {
  content: "\\f17b";
}

.vl-vi-control-cross-over--after::after {
  content: "\\f17b";
}

.vl-vi-copy-paste::before {
  content: "\\f17c";
}

.vl-vi-copy-paste--after::after {
  content: "\\f17c";
}

.vl-vi-copyright::before {
  content: "\\f17d";
}

.vl-vi-copyright--after::after {
  content: "\\f17d";
}

.vl-vi-credit-card::before {
  content: "\\f17e";
}

.vl-vi-credit-card--after::after {
  content: "\\f17e";
}

.vl-vi-crop::before {
  content: "\\f17f";
}

.vl-vi-crop--after::after {
  content: "\\f17f";
}

.vl-vi-cross-thin::before {
  content: "\\f180";
}

.vl-vi-cross-thin--after::after {
  content: "\\f180";
}

.vl-vi-cross::before {
  content: "\\f181";
}

.vl-vi-cross--after::after {
  content: "\\f181";
}

.vl-vi-cursor-arrow-big::before {
  content: "\\f182";
}

.vl-vi-cursor-arrow-big--after::after {
  content: "\\f182";
}

.vl-vi-cursor-arrow-small::before {
  content: "\\f183";
}

.vl-vi-cursor-arrow-small--after::after {
  content: "\\f183";
}

.vl-vi-cursor-finger-down::before {
  content: "\\f184";
}

.vl-vi-cursor-finger-down--after::after {
  content: "\\f184";
}

.vl-vi-cursor-finger-left::before {
  content: "\\f185";
}

.vl-vi-cursor-finger-left--after::after {
  content: "\\f185";
}

.vl-vi-cursor-finger-right::before {
  content: "\\f186";
}

.vl-vi-cursor-finger-right--after::after {
  content: "\\f186";
}

.vl-vi-cursor-finger-up::before {
  content: "\\f187";
}

.vl-vi-cursor-finger-up--after::after {
  content: "\\f187";
}

.vl-vi-cursor-hand::before {
  content: "\\f188";
}

.vl-vi-cursor-hand--after::after {
  content: "\\f188";
}

.vl-vi-cursor-hold::before {
  content: "\\f189";
}

.vl-vi-cursor-hold--after::after {
  content: "\\f189";
}

.vl-vi-dashboard::before {
  content: "\\f18a";
}

.vl-vi-dashboard--after::after {
  content: "\\f18a";
}

.vl-vi-data-download::before {
  content: "\\f18b";
}

.vl-vi-data-download--after::after {
  content: "\\f18b";
}

.vl-vi-data-transfer::before {
  content: "\\f18c";
}

.vl-vi-data-transfer--after::after {
  content: "\\f18c";
}

.vl-vi-data-upload::before {
  content: "\\f18d";
}

.vl-vi-data-upload--after::after {
  content: "\\f18d";
}

.vl-vi-demonstration::before {
  content: "\\f18e";
}

.vl-vi-demonstration--after::after {
  content: "\\f18e";
}

.vl-vi-diagram::before {
  content: "\\f18f";
}

.vl-vi-diagram--after::after {
  content: "\\f18f";
}

.vl-vi-direction-sign::before {
  content: "\\f190";
}

.vl-vi-direction-sign--after::after {
  content: "\\f190";
}

.vl-vi-document-small::before {
  content: "\\f191";
}

.vl-vi-document-small--after::after {
  content: "\\f191";
}

.vl-vi-document::before {
  content: "\\f192";
}

.vl-vi-document--after::after {
  content: "\\f192";
}

.vl-vi-double-arrow::before {
  content: "\\f193";
}

.vl-vi-double-arrow--after::after {
  content: "\\f193";
}

.vl-vi-download-harddisk::before {
  content: "\\f194";
}

.vl-vi-download-harddisk--after::after {
  content: "\\f194";
}

.vl-vi-drawer-down::before {
  content: "\\f195";
}

.vl-vi-drawer-down--after::after {
  content: "\\f195";
}

.vl-vi-drawer::before {
  content: "\\f196";
}

.vl-vi-drawer--after::after {
  content: "\\f196";
}

.vl-vi-drink-bottle::before {
  content: "\\f197";
}

.vl-vi-drink-bottle--after::after {
  content: "\\f197";
}

.vl-vi-eco-throw-trash::before {
  content: "\\f198";
}

.vl-vi-eco-throw-trash--after::after {
  content: "\\f198";
}

.vl-vi-edit::before {
  content: "\\f199";
}

.vl-vi-edit--after::after {
  content: "\\f199";
}

.vl-vi-eloket::before {
  content: "\\f19a";
}

.vl-vi-eloket--after::after {
  content: "\\f19a";
}

.vl-vi-email-read::before {
  content: "\\f19b";
}

.vl-vi-email-read--after::after {
  content: "\\f19b";
}

.vl-vi-email::before {
  content: "\\f19c";
}

.vl-vi-email--after::after {
  content: "\\f19c";
}

.vl-vi-enlarge::before {
  content: "\\f19d";
}

.vl-vi-enlarge--after::after {
  content: "\\f19d";
}

.vl-vi-envelope::before {
  content: "\\f19e";
}

.vl-vi-envelope--after::after {
  content: "\\f19e";
}

.vl-vi-expand-horizontal-alt::before {
  content: "\\f19f";
}

.vl-vi-expand-horizontal-alt--after::after {
  content: "\\f19f";
}

.vl-vi-expand-horizontal::before {
  content: "\\f1a0";
}

.vl-vi-expand-horizontal--after::after {
  content: "\\f1a0";
}

.vl-vi-expand-vertical::before {
  content: "\\f1a1";
}

.vl-vi-expand-vertical--after::after {
  content: "\\f1a1";
}

.vl-vi-expand::before {
  content: "\\f1a2";
}

.vl-vi-expand--after::after {
  content: "\\f1a2";
}

.vl-vi-external::before {
  content: "\\f1a3";
}

.vl-vi-external--after::after {
  content: "\\f1a3";
}

.vl-vi-face-id::before {
  content: "\\f1a4";
}

.vl-vi-face-id--after::after {
  content: "\\f1a4";
}

.vl-vi-facebook::before {
  content: "\\f1a5";
}

.vl-vi-facebook--after::after {
  content: "\\f1a5";
}

.vl-vi-faq::before {
  content: "\\f1a6";
}

.vl-vi-faq--after::after {
  content: "\\f1a6";
}

.vl-vi-fastback::before {
  content: "\\f1a7";
}

.vl-vi-fastback--after::after {
  content: "\\f1a7";
}

.vl-vi-fastforward::before {
  content: "\\f1a8";
}

.vl-vi-fastforward--after::after {
  content: "\\f1a8";
}

.vl-vi-fax::before {
  content: "\\f1a9";
}

.vl-vi-fax--after::after {
  content: "\\f1a9";
}

.vl-vi-field::before {
  content: "\\f1aa";
}

.vl-vi-field--after::after {
  content: "\\f1aa";
}

.vl-vi-file-audio::before {
  content: "\\f1ab";
}

.vl-vi-file-audio--after::after {
  content: "\\f1ab";
}

.vl-vi-file-copy::before {
  content: "\\f1ac";
}

.vl-vi-file-copy--after::after {
  content: "\\f1ac";
}

.vl-vi-file-download::before {
  content: "\\f1ad";
}

.vl-vi-file-download--after::after {
  content: "\\f1ad";
}

.vl-vi-file-edit::before {
  content: "\\f1ae";
}

.vl-vi-file-edit--after::after {
  content: "\\f1ae";
}

.vl-vi-file-image::before {
  content: "\\f1af";
}

.vl-vi-file-image--after::after {
  content: "\\f1af";
}

.vl-vi-file-new::before {
  content: "\\f1b0";
}

.vl-vi-file-new--after::after {
  content: "\\f1b0";
}

.vl-vi-file-office-doc::before {
  content: "\\f1b1";
}

.vl-vi-file-office-doc--after::after {
  content: "\\f1b1";
}

.vl-vi-file-office-pdf::before {
  content: "\\f1b2";
}

.vl-vi-file-office-pdf--after::after {
  content: "\\f1b2";
}

.vl-vi-file-office-ppt::before {
  content: "\\f1b3";
}

.vl-vi-file-office-ppt--after::after {
  content: "\\f1b3";
}

.vl-vi-file-office-xls::before {
  content: "\\f1b4";
}

.vl-vi-file-office-xls--after::after {
  content: "\\f1b4";
}

.vl-vi-file-swap::before {
  content: "\\f1b5";
}

.vl-vi-file-swap--after::after {
  content: "\\f1b5";
}

.vl-vi-file-tasks-check::before {
  content: "\\f1b6";
}

.vl-vi-file-tasks-check--after::after {
  content: "\\f1b6";
}

.vl-vi-file-upload::before {
  content: "\\f1b7";
}

.vl-vi-file-upload--after::after {
  content: "\\f1b7";
}

.vl-vi-file-video::before {
  content: "\\f1b8";
}

.vl-vi-file-video--after::after {
  content: "\\f1b8";
}

.vl-vi-file-zipped-new::before {
  content: "\\f1b9";
}

.vl-vi-file-zipped-new--after::after {
  content: "\\f1b9";
}

.vl-vi-file-zipped-vice::before {
  content: "\\f1ba";
}

.vl-vi-file-zipped-vice--after::after {
  content: "\\f1ba";
}

.vl-vi-file::before {
  content: "\\f1bb";
}

.vl-vi-file--after::after {
  content: "\\f1bb";
}

.vl-vi-files-coding::before {
  content: "\\f1bc";
}

.vl-vi-files-coding--after::after {
  content: "\\f1bc";
}

.vl-vi-film::before {
  content: "\\f1bd";
}

.vl-vi-film--after::after {
  content: "\\f1bd";
}

.vl-vi-fingerprint::before {
  content: "\\f1be";
}

.vl-vi-fingerprint--after::after {
  content: "\\f1be";
}

.vl-vi-flickr::before {
  content: "\\f1bf";
}

.vl-vi-flickr--after::after {
  content: "\\f1bf";
}

.vl-vi-focus::before {
  content: "\\f1c0";
}

.vl-vi-focus--after::after {
  content: "\\f1c0";
}

.vl-vi-folder::before {
  content: "\\f1c1";
}

.vl-vi-folder--after::after {
  content: "\\f1c1";
}

.vl-vi-font::before {
  content: "\\f1c2";
}

.vl-vi-font--after::after {
  content: "\\f1c2";
}

.vl-vi-food-apple::before {
  content: "\\f1c3";
}

.vl-vi-food-apple--after::after {
  content: "\\f1c3";
}

.vl-vi-food-grain::before {
  content: "\\f1c4";
}

.vl-vi-food-grain--after::after {
  content: "\\f1c4";
}

.vl-vi-gender-female-male::before {
  content: "\\f1c5";
}

.vl-vi-gender-female-male--after::after {
  content: "\\f1c5";
}

.vl-vi-gender-female::before {
  content: "\\f1c6";
}

.vl-vi-gender-female--after::after {
  content: "\\f1c6";
}

.vl-vi-gender-male::before {
  content: "\\f1c7";
}

.vl-vi-gender-male--after::after {
  content: "\\f1c7";
}

.vl-vi-gender-transgender::before {
  content: "\\f1c8";
}

.vl-vi-gender-transgender--after::after {
  content: "\\f1c8";
}

.vl-vi-globe-alt::before {
  content: "\\f1c9";
}

.vl-vi-globe-alt--after::after {
  content: "\\f1c9";
}

.vl-vi-globe::before {
  content: "\\f1ca";
}

.vl-vi-globe--after::after {
  content: "\\f1ca";
}

.vl-vi-google-play::before {
  content: "\\f1cb";
}

.vl-vi-google-play--after::after {
  content: "\\f1cb";
}

.vl-vi-googleplus::before {
  content: "\\f1cc";
}

.vl-vi-googleplus--after::after {
  content: "\\f1cc";
}

.vl-vi-graduate::before {
  content: "\\f1cd";
}

.vl-vi-graduate--after::after {
  content: "\\f1cd";
}

.vl-vi-graduation-hat::before {
  content: "\\f1ce";
}

.vl-vi-graduation-hat--after::after {
  content: "\\f1ce";
}

.vl-vi-hammer-anvil::before {
  content: "\\f1cf";
}

.vl-vi-hammer-anvil--after::after {
  content: "\\f1cf";
}

.vl-vi-hammer::before {
  content: "\\f1d0";
}

.vl-vi-hammer--after::after {
  content: "\\f1d0";
}

.vl-vi-hand-hint::before {
  content: "\\f1d1";
}

.vl-vi-hand-hint--after::after {
  content: "\\f1d1";
}

.vl-vi-harddisk::before {
  content: "\\f1d2";
}

.vl-vi-harddisk--after::after {
  content: "\\f1d2";
}

.vl-vi-headphone::before {
  content: "\\f1d3";
}

.vl-vi-headphone--after::after {
  content: "\\f1d3";
}

.vl-vi-health-first-aid-kit::before {
  content: "\\f1d4";
}

.vl-vi-health-first-aid-kit--after::after {
  content: "\\f1d4";
}

.vl-vi-health-heart-pulse::before {
  content: "\\f1d5";
}

.vl-vi-health-heart-pulse--after::after {
  content: "\\f1d5";
}

.vl-vi-health-hospital::before {
  content: "\\f1d6";
}

.vl-vi-health-hospital--after::after {
  content: "\\f1d6";
}

.vl-vi-hide::before {
  content: "\\f1d7";
}

.vl-vi-hide--after::after {
  content: "\\f1d7";
}

.vl-vi-hierarchy::before {
  content: "\\f1d8";
}

.vl-vi-hierarchy--after::after {
  content: "\\f1d8";
}

.vl-vi-hotel-bath-shower::before {
  content: "\\f1d9";
}

.vl-vi-hotel-bath-shower--after::after {
  content: "\\f1d9";
}

.vl-vi-hotel-bed::before {
  content: "\\f1da";
}

.vl-vi-hotel-bed--after::after {
  content: "\\f1da";
}

.vl-vi-hotel-fire-alarm::before {
  content: "\\f1db";
}

.vl-vi-hotel-fire-alarm--after::after {
  content: "\\f1db";
}

.vl-vi-hotel-shower::before {
  content: "\\f1dc";
}

.vl-vi-hotel-shower--after::after {
  content: "\\f1dc";
}

.vl-vi-hourglass::before {
  content: "\\f1dd";
}

.vl-vi-hourglass--after::after {
  content: "\\f1dd";
}

.vl-vi-id-card::before {
  content: "\\f1de";
}

.vl-vi-id-card--after::after {
  content: "\\f1de";
}

.vl-vi-id::before {
  content: "\\f1df";
}

.vl-vi-id--after::after {
  content: "\\f1df";
}

.vl-vi-images-copy::before {
  content: "\\f1e0";
}

.vl-vi-images-copy--after::after {
  content: "\\f1e0";
}

.vl-vi-images::before {
  content: "\\f1e1";
}

.vl-vi-images--after::after {
  content: "\\f1e1";
}

.vl-vi-inbox::before {
  content: "\\f1e2";
}

.vl-vi-inbox--after::after {
  content: "\\f1e2";
}

.vl-vi-indent-left::before {
  content: "\\f1e3";
}

.vl-vi-indent-left--after::after {
  content: "\\f1e3";
}

.vl-vi-indent-right::before {
  content: "\\f1e4";
}

.vl-vi-indent-right--after::after {
  content: "\\f1e4";
}

.vl-vi-info-circle::before {
  content: "\\f1e5";
}

.vl-vi-info-circle--after::after {
  content: "\\f1e5";
}

.vl-vi-info-filled::before {
  content: "\\f1e6";
}

.vl-vi-info-filled--after::after {
  content: "\\f1e6";
}

.vl-vi-info-naked::before {
  content: "\\f1e7";
}

.vl-vi-info-naked--after::after {
  content: "\\f1e7";
}

.vl-vi-info::before {
  content: "\\f1e8";
}

.vl-vi-info--after::after {
  content: "\\f1e8";
}

.vl-vi-instagram::before {
  content: "\\f1e9";
}

.vl-vi-instagram--after::after {
  content: "\\f1e9";
}

.vl-vi-ironing::before {
  content: "\\f1ea";
}

.vl-vi-ironing--after::after {
  content: "\\f1ea";
}

.vl-vi-italic::before {
  content: "\\f1eb";
}

.vl-vi-italic--after::after {
  content: "\\f1eb";
}

.vl-vi-jira::before {
  content: "\\f1ec";
}

.vl-vi-jira--after::after {
  content: "\\f1ec";
}

.vl-vi-key::before {
  content: "\\f1ed";
}

.vl-vi-key--after::after {
  content: "\\f1ed";
}

.vl-vi-keyboard::before {
  content: "\\f1ee";
}

.vl-vi-keyboard--after::after {
  content: "\\f1ee";
}

.vl-vi-laptop::before {
  content: "\\f1ef";
}

.vl-vi-laptop--after::after {
  content: "\\f1ef";
}

.vl-vi-leisure-ticket::before {
  content: "\\f1f0";
}

.vl-vi-leisure-ticket--after::after {
  content: "\\f1f0";
}

.vl-vi-lightbulb::before {
  content: "\\f1f1";
}

.vl-vi-lightbulb--after::after {
  content: "\\f1f1";
}

.vl-vi-link-broken::before {
  content: "\\f1f2";
}

.vl-vi-link-broken--after::after {
  content: "\\f1f2";
}

.vl-vi-link::before {
  content: "\\f1f3";
}

.vl-vi-link--after::after {
  content: "\\f1f3";
}

.vl-vi-linkedin::before {
  content: "\\f1f4";
}

.vl-vi-linkedin--after::after {
  content: "\\f1f4";
}

.vl-vi-list-add::before {
  content: "\\f1f5";
}

.vl-vi-list-add--after::after {
  content: "\\f1f5";
}

.vl-vi-list-bullets-alt::before {
  content: "\\f1f6";
}

.vl-vi-list-bullets-alt--after::after {
  content: "\\f1f6";
}

.vl-vi-list-bullets::before {
  content: "\\f1f7";
}

.vl-vi-list-bullets--after::after {
  content: "\\f1f7";
}

.vl-vi-list-numbers::before {
  content: "\\f1f8";
}

.vl-vi-list-numbers--after::after {
  content: "\\f1f8";
}

.vl-vi-list::before {
  content: "\\f1f9";
}

.vl-vi-list--after::after {
  content: "\\f1f9";
}

.vl-vi-loader::before {
  content: "\\f1fa";
}

.vl-vi-loader--after::after {
  content: "\\f1fa";
}

.vl-vi-location-direction-arrow::before {
  content: "\\f1fb";
}

.vl-vi-location-direction-arrow--after::after {
  content: "\\f1fb";
}

.vl-vi-location-gps::before {
  content: "\\f1fc";
}

.vl-vi-location-gps--after::after {
  content: "\\f1fc";
}

.vl-vi-location-map::before {
  content: "\\f1fd";
}

.vl-vi-location-map--after::after {
  content: "\\f1fd";
}

.vl-vi-location::before {
  content: "\\f1fe";
}

.vl-vi-location--after::after {
  content: "\\f1fe";
}

.vl-vi-lock-unlock::before {
  content: "\\f1ff";
}

.vl-vi-lock-unlock--after::after {
  content: "\\f1ff";
}

.vl-vi-lock::before {
  content: "\\f200";
}

.vl-vi-lock--after::after {
  content: "\\f200";
}

.vl-vi-login::before {
  content: "\\f201";
}

.vl-vi-login--after::after {
  content: "\\f201";
}

.vl-vi-logout::before {
  content: "\\f202";
}

.vl-vi-logout--after::after {
  content: "\\f202";
}

.vl-vi-long-arrow::before {
  content: "\\f203";
}

.vl-vi-long-arrow--after::after {
  content: "\\f203";
}

.vl-vi-magic-wand::before {
  content: "\\f204";
}

.vl-vi-magic-wand--after::after {
  content: "\\f204";
}

.vl-vi-magnifier::before {
  content: "\\f205";
}

.vl-vi-magnifier--after::after {
  content: "\\f205";
}

.vl-vi-mail::before {
  content: "\\f206";
}

.vl-vi-mail--after::after {
  content: "\\f206";
}

.vl-vi-market::before {
  content: "\\f207";
}

.vl-vi-market--after::after {
  content: "\\f207";
}

.vl-vi-menu::before {
  content: "\\f208";
}

.vl-vi-menu--after::after {
  content: "\\f208";
}

.vl-vi-messenger::before {
  content: "\\f209";
}

.vl-vi-messenger--after::after {
  content: "\\f209";
}

.vl-vi-microphone-off::before {
  content: "\\f20a";
}

.vl-vi-microphone-off--after::after {
  content: "\\f20a";
}

.vl-vi-microphone::before {
  content: "\\f20b";
}

.vl-vi-microphone--after::after {
  content: "\\f20b";
}

.vl-vi-milk-carton::before {
  content: "\\f20c";
}

.vl-vi-milk-carton--after::after {
  content: "\\f20c";
}

.vl-vi-minus-circle::before {
  content: "\\f20d";
}

.vl-vi-minus-circle--after::after {
  content: "\\f20d";
}

.vl-vi-minus::before {
  content: "\\f20e";
}

.vl-vi-minus--after::after {
  content: "\\f20e";
}

.vl-vi-mobile-phone::before {
  content: "\\f20f";
}

.vl-vi-mobile-phone--after::after {
  content: "\\f20f";
}

.vl-vi-money-note::before {
  content: "\\f210";
}

.vl-vi-money-note--after::after {
  content: "\\f210";
}

.vl-vi-move-down::before {
  content: "\\f211";
}

.vl-vi-move-down--after::after {
  content: "\\f211";
}

.vl-vi-move-left-right::before {
  content: "\\f212";
}

.vl-vi-move-left-right--after::after {
  content: "\\f212";
}

.vl-vi-move-up::before {
  content: "\\f213";
}

.vl-vi-move-up--after::after {
  content: "\\f213";
}

.vl-vi-moving-elevator::before {
  content: "\\f214";
}

.vl-vi-moving-elevator--after::after {
  content: "\\f214";
}

.vl-vi-music-note::before {
  content: "\\f215";
}

.vl-vi-music-note--after::after {
  content: "\\f215";
}

.vl-vi-nature-leaf::before {
  content: "\\f216";
}

.vl-vi-nature-leaf--after::after {
  content: "\\f216";
}

.vl-vi-nature-tree::before {
  content: "\\f217";
}

.vl-vi-nature-tree--after::after {
  content: "\\f217";
}

.vl-vi-nav-down-double::before {
  content: "\\f218";
}

.vl-vi-nav-down-double--after::after {
  content: "\\f218";
}

.vl-vi-nav-down-light::before {
  content: "\\f219";
}

.vl-vi-nav-down-light--after::after {
  content: "\\f219";
}

.vl-vi-nav-down::before {
  content: "\\f21a";
}

.vl-vi-nav-down--after::after {
  content: "\\f21a";
}

.vl-vi-nav-left-double::before {
  content: "\\f21b";
}

.vl-vi-nav-left-double--after::after {
  content: "\\f21b";
}

.vl-vi-nav-left-light::before {
  content: "\\f21c";
}

.vl-vi-nav-left-light--after::after {
  content: "\\f21c";
}

.vl-vi-nav-left::before {
  content: "\\f21d";
}

.vl-vi-nav-left--after::after {
  content: "\\f21d";
}

.vl-vi-nav-right-double::before {
  content: "\\f21e";
}

.vl-vi-nav-right-double--after::after {
  content: "\\f21e";
}

.vl-vi-nav-right-light::before {
  content: "\\f21f";
}

.vl-vi-nav-right-light--after::after {
  content: "\\f21f";
}

.vl-vi-nav-right::before {
  content: "\\f220";
}

.vl-vi-nav-right--after::after {
  content: "\\f220";
}

.vl-vi-nav-show-more-horizontal::before {
  content: "\\f221";
}

.vl-vi-nav-show-more-horizontal--after::after {
  content: "\\f221";
}

.vl-vi-nav-show-more-vertical::before {
  content: "\\f222";
}

.vl-vi-nav-show-more-vertical--after::after {
  content: "\\f222";
}

.vl-vi-nav-up-double::before {
  content: "\\f223";
}

.vl-vi-nav-up-double--after::after {
  content: "\\f223";
}

.vl-vi-nav-up-light::before {
  content: "\\f224";
}

.vl-vi-nav-up-light--after::after {
  content: "\\f224";
}

.vl-vi-nav-up::before {
  content: "\\f225";
}

.vl-vi-nav-up--after::after {
  content: "\\f225";
}

.vl-vi-news::before {
  content: "\\f226";
}

.vl-vi-news--after::after {
  content: "\\f226";
}

.vl-vi-newsletter::before {
  content: "\\f227";
}

.vl-vi-newsletter--after::after {
  content: "\\f227";
}

.vl-vi-newspaper::before {
  content: "\\f228";
}

.vl-vi-newspaper--after::after {
  content: "\\f228";
}

.vl-vi-next::before {
  content: "\\f229";
}

.vl-vi-next--after::after {
  content: "\\f229";
}

.vl-vi-organization-network::before {
  content: "\\f22a";
}

.vl-vi-organization-network--after::after {
  content: "\\f22a";
}

.vl-vi-other-annoyances-alt::before {
  content: "\\f22b";
}

.vl-vi-other-annoyances-alt--after::after {
  content: "\\f22b";
}

.vl-vi-other-annoyances::before {
  content: "\\f22c";
}

.vl-vi-other-annoyances--after::after {
  content: "\\f22c";
}

.vl-vi-paint-brush::before {
  content: "\\f22d";
}

.vl-vi-paint-brush--after::after {
  content: "\\f22d";
}

.vl-vi-paint-palette::before {
  content: "\\f22e";
}

.vl-vi-paint-palette--after::after {
  content: "\\f22e";
}

.vl-vi-paper::before {
  content: "\\f22f";
}

.vl-vi-paper--after::after {
  content: "\\f22f";
}

.vl-vi-paperclip::before {
  content: "\\f230";
}

.vl-vi-paperclip--after::after {
  content: "\\f230";
}

.vl-vi-paperplane::before {
  content: "\\f231";
}

.vl-vi-paperplane--after::after {
  content: "\\f231";
}

.vl-vi-paragraph::before {
  content: "\\f232";
}

.vl-vi-paragraph--after::after {
  content: "\\f232";
}

.vl-vi-pause::before {
  content: "\\f233";
}

.vl-vi-pause--after::after {
  content: "\\f233";
}

.vl-vi-pencil-ruler::before {
  content: "\\f234";
}

.vl-vi-pencil-ruler--after::after {
  content: "\\f234";
}

.vl-vi-pencil-write::before {
  content: "\\f235";
}

.vl-vi-pencil-write--after::after {
  content: "\\f235";
}

.vl-vi-pencil::before {
  content: "\\f236";
}

.vl-vi-pencil--after::after {
  content: "\\f236";
}

.vl-vi-pennants::before {
  content: "\\f237";
}

.vl-vi-pennants--after::after {
  content: "\\f237";
}

.vl-vi-phone-incoming::before {
  content: "\\f238";
}

.vl-vi-phone-incoming--after::after {
  content: "\\f238";
}

.vl-vi-phone-off::before {
  content: "\\f239";
}

.vl-vi-phone-off--after::after {
  content: "\\f239";
}

.vl-vi-phone-outgoing::before {
  content: "\\f23a";
}

.vl-vi-phone-outgoing--after::after {
  content: "\\f23a";
}

.vl-vi-phone-record::before {
  content: "\\f23b";
}

.vl-vi-phone-record--after::after {
  content: "\\f23b";
}

.vl-vi-phone-signal-low::before {
  content: "\\f23c";
}

.vl-vi-phone-signal-low--after::after {
  content: "\\f23c";
}

.vl-vi-phone-speaker::before {
  content: "\\f23d";
}

.vl-vi-phone-speaker--after::after {
  content: "\\f23d";
}

.vl-vi-phone::before {
  content: "\\f23e";
}

.vl-vi-phone--after::after {
  content: "\\f23e";
}

.vl-vi-pick-up::before {
  content: "\\f23f";
}

.vl-vi-pick-up--after::after {
  content: "\\f23f";
}

.vl-vi-pin-paper::before {
  content: "\\f240";
}

.vl-vi-pin-paper--after::after {
  content: "\\f240";
}

.vl-vi-pin::before {
  content: "\\f241";
}

.vl-vi-pin--after::after {
  content: "\\f241";
}

.vl-vi-pinterest::before {
  content: "\\f242";
}

.vl-vi-pinterest--after::after {
  content: "\\f242";
}

.vl-vi-places-factory::before {
  content: "\\f243";
}

.vl-vi-places-factory--after::after {
  content: "\\f243";
}

.vl-vi-places-home::before {
  content: "\\f244";
}

.vl-vi-places-home--after::after {
  content: "\\f244";
}

.vl-vi-play::before {
  content: "\\f245";
}

.vl-vi-play--after::after {
  content: "\\f245";
}

.vl-vi-playstreet::before {
  content: "\\f246";
}

.vl-vi-playstreet--after::after {
  content: "\\f246";
}

.vl-vi-plug::before {
  content: "\\f247";
}

.vl-vi-plug--after::after {
  content: "\\f247";
}

.vl-vi-plus-circle-filled::before {
  content: "\\f248";
}

.vl-vi-plus-circle-filled--after::after {
  content: "\\f248";
}

.vl-vi-plus-circle::before {
  content: "\\f249";
}

.vl-vi-plus-circle--after::after {
  content: "\\f249";
}

.vl-vi-plus-naked::before {
  content: "\\f24a";
}

.vl-vi-plus-naked--after::after {
  content: "\\f24a";
}

.vl-vi-plus::before {
  content: "\\f24b";
}

.vl-vi-plus--after::after {
  content: "\\f24b";
}

.vl-vi-power-button::before {
  content: "\\f24c";
}

.vl-vi-power-button--after::after {
  content: "\\f24c";
}

.vl-vi-printer-view::before {
  content: "\\f24d";
}

.vl-vi-printer-view--after::after {
  content: "\\f24d";
}

.vl-vi-printer::before {
  content: "\\f24e";
}

.vl-vi-printer--after::after {
  content: "\\f24e";
}

.vl-vi-profile-active::before {
  content: "\\f24f";
}

.vl-vi-profile-active--after::after {
  content: "\\f24f";
}

.vl-vi-programming-bug::before {
  content: "\\f250";
}

.vl-vi-programming-bug--after::after {
  content: "\\f250";
}

.vl-vi-programming-jigsaw::before {
  content: "\\f251";
}

.vl-vi-programming-jigsaw--after::after {
  content: "\\f251";
}

.vl-vi-publication::before {
  content: "\\f252";
}

.vl-vi-publication--after::after {
  content: "\\f252";
}

.vl-vi-question-mark-filled::before {
  content: "\\f253";
}

.vl-vi-question-mark-filled--after::after {
  content: "\\f253";
}

.vl-vi-question-mark-naked::before {
  content: "\\f254";
}

.vl-vi-question-mark-naked--after::after {
  content: "\\f254";
}

.vl-vi-question-mark-small::before {
  content: "\\f255";
}

.vl-vi-question-mark-small--after::after {
  content: "\\f255";
}

.vl-vi-question-mark::before {
  content: "\\f256";
}

.vl-vi-question-mark--after::after {
  content: "\\f256";
}

.vl-vi-question::before {
  content: "\\f257";
}

.vl-vi-question--after::after {
  content: "\\f257";
}

.vl-vi-recreation::before {
  content: "\\f258";
}

.vl-vi-recreation--after::after {
  content: "\\f258";
}

.vl-vi-reply-all::before {
  content: "\\f259";
}

.vl-vi-reply-all--after::after {
  content: "\\f259";
}

.vl-vi-reply::before {
  content: "\\f25a";
}

.vl-vi-reply--after::after {
  content: "\\f25a";
}

.vl-vi-rewards-certified-badge::before {
  content: "\\f25b";
}

.vl-vi-rewards-certified-badge--after::after {
  content: "\\f25b";
}

.vl-vi-rewards-gift::before {
  content: "\\f25c";
}

.vl-vi-rewards-gift--after::after {
  content: "\\f25c";
}

.vl-vi-road-block::before {
  content: "\\f25d";
}

.vl-vi-road-block--after::after {
  content: "\\f25d";
}

.vl-vi-road::before {
  content: "\\f25e";
}

.vl-vi-road--after::after {
  content: "\\f25e";
}

.vl-vi-romance-marriage-license::before {
  content: "\\f25f";
}

.vl-vi-romance-marriage-license--after::after {
  content: "\\f25f";
}

.vl-vi-ruler::before {
  content: "\\f260";
}

.vl-vi-ruler--after::after {
  content: "\\f260";
}

.vl-vi-safe::before {
  content: "\\f261";
}

.vl-vi-safe--after::after {
  content: "\\f261";
}

.vl-vi-save::before {
  content: "\\f262";
}

.vl-vi-save--after::after {
  content: "\\f262";
}

.vl-vi-scaffold::before {
  content: "\\f263";
}

.vl-vi-scaffold--after::after {
  content: "\\f263";
}

.vl-vi-scan::before {
  content: "\\f264";
}

.vl-vi-scan--after::after {
  content: "\\f264";
}

.vl-vi-scissors::before {
  content: "\\f265";
}

.vl-vi-scissors--after::after {
  content: "\\f265";
}

.vl-vi-search::before {
  content: "\\f266";
}

.vl-vi-search--after::after {
  content: "\\f266";
}

.vl-vi-server::before {
  content: "\\f267";
}

.vl-vi-server--after::after {
  content: "\\f267";
}

.vl-vi-settings::before {
  content: "\\f268";
}

.vl-vi-settings--after::after {
  content: "\\f268";
}

.vl-vi-share-megaphone::before {
  content: "\\f269";
}

.vl-vi-share-megaphone--after::after {
  content: "\\f269";
}

.vl-vi-share-rss-feed::before {
  content: "\\f26a";
}

.vl-vi-share-rss-feed--after::after {
  content: "\\f26a";
}

.vl-vi-share::before {
  content: "\\f26b";
}

.vl-vi-share--after::after {
  content: "\\f26b";
}

.vl-vi-shipping-truck::before {
  content: "\\f26c";
}

.vl-vi-shipping-truck--after::after {
  content: "\\f26c";
}

.vl-vi-shopping-basket-add::before {
  content: "\\f26d";
}

.vl-vi-shopping-basket-add--after::after {
  content: "\\f26d";
}

.vl-vi-shopping-basket-subtract::before {
  content: "\\f26e";
}

.vl-vi-shopping-basket-subtract--after::after {
  content: "\\f26e";
}

.vl-vi-shopping-basket::before {
  content: "\\f26f";
}

.vl-vi-shopping-basket--after::after {
  content: "\\f26f";
}

.vl-vi-shopping-cart::before {
  content: "\\f270";
}

.vl-vi-shopping-cart--after::after {
  content: "\\f270";
}

.vl-vi-shopping::before {
  content: "\\f271";
}

.vl-vi-shopping--after::after {
  content: "\\f271";
}

.vl-vi-shrink::before {
  content: "\\f272";
}

.vl-vi-shrink--after::after {
  content: "\\f272";
}

.vl-vi-sign-disable::before {
  content: "\\f273";
}

.vl-vi-sign-disable--after::after {
  content: "\\f273";
}

.vl-vi-sign-recycle::before {
  content: "\\f274";
}

.vl-vi-sign-recycle--after::after {
  content: "\\f274";
}

.vl-vi-sitemap::before {
  content: "\\f275";
}

.vl-vi-sitemap--after::after {
  content: "\\f275";
}

.vl-vi-skype::before {
  content: "\\f276";
}

.vl-vi-skype--after::after {
  content: "\\f276";
}

.vl-vi-smiley-poker-face::before {
  content: "\\f277";
}

.vl-vi-smiley-poker-face--after::after {
  content: "\\f277";
}

.vl-vi-smiley-smile::before {
  content: "\\f278";
}

.vl-vi-smiley-smile--after::after {
  content: "\\f278";
}

.vl-vi-snapchat::before {
  content: "\\f279";
}

.vl-vi-snapchat--after::after {
  content: "\\f279";
}

.vl-vi-snippet::before {
  content: "\\f27a";
}

.vl-vi-snippet--after::after {
  content: "\\f27a";
}

.vl-vi-sort::before {
  content: "\\f27b";
}

.vl-vi-sort--after::after {
  content: "\\f27b";
}

.vl-vi-speaker-volume-decrease::before {
  content: "\\f27c";
}

.vl-vi-speaker-volume-decrease--after::after {
  content: "\\f27c";
}

.vl-vi-speaker-volume-high::before {
  content: "\\f27d";
}

.vl-vi-speaker-volume-high--after::after {
  content: "\\f27d";
}

.vl-vi-speaker-volume-increase::before {
  content: "\\f27e";
}

.vl-vi-speaker-volume-increase--after::after {
  content: "\\f27e";
}

.vl-vi-speaker-volume-low::before {
  content: "\\f27f";
}

.vl-vi-speaker-volume-low--after::after {
  content: "\\f27f";
}

.vl-vi-speaker-volume-medium::before {
  content: "\\f280";
}

.vl-vi-speaker-volume-medium--after::after {
  content: "\\f280";
}

.vl-vi-speaker-volume-off::before {
  content: "\\f281";
}

.vl-vi-speaker-volume-off--after::after {
  content: "\\f281";
}

.vl-vi-sports-competition::before {
  content: "\\f282";
}

.vl-vi-sports-competition--after::after {
  content: "\\f282";
}

.vl-vi-spotify::before {
  content: "\\f283";
}

.vl-vi-spotify--after::after {
  content: "\\f283";
}

.vl-vi-stop::before {
  content: "\\f284";
}

.vl-vi-stop--after::after {
  content: "\\f284";
}

.vl-vi-subtract-filled::before {
  content: "\\f285";
}

.vl-vi-subtract-filled--after::after {
  content: "\\f285";
}

.vl-vi-subtract-naked::before {
  content: "\\f286";
}

.vl-vi-subtract-naked--after::after {
  content: "\\f286";
}

.vl-vi-subtract::before {
  content: "\\f287";
}

.vl-vi-subtract--after::after {
  content: "\\f287";
}

.vl-vi-subway::before {
  content: "\\f288";
}

.vl-vi-subway--after::after {
  content: "\\f288";
}

.vl-vi-suitcase::before {
  content: "\\f289";
}

.vl-vi-suitcase--after::after {
  content: "\\f289";
}

.vl-vi-switches::before {
  content: "\\f28a";
}

.vl-vi-switches--after::after {
  content: "\\f28a";
}

.vl-vi-symbol-wifi-check::before {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-check--after::after {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-close::before {
  content: "\\f28c";
}

.vl-vi-symbol-wifi-close--after::after {
  content: "\\f28c";
}

.vl-vi-symbol-wifi::before {
  content: "\\f28d";
}

.vl-vi-symbol-wifi--after::after {
  content: "\\f28d";
}

.vl-vi-synchronize-timeout::before {
  content: "\\f28e";
}

.vl-vi-synchronize-timeout--after::after {
  content: "\\f28e";
}

.vl-vi-synchronize::before {
  content: "\\f28f";
}

.vl-vi-synchronize--after::after {
  content: "\\f28f";
}

.vl-vi-t-shirt::before {
  content: "\\f290";
}

.vl-vi-t-shirt--after::after {
  content: "\\f290";
}

.vl-vi-tablet::before {
  content: "\\f291";
}

.vl-vi-tablet--after::after {
  content: "\\f291";
}

.vl-vi-tag-add::before {
  content: "\\f292";
}

.vl-vi-tag-add--after::after {
  content: "\\f292";
}

.vl-vi-tag-check::before {
  content: "\\f293";
}

.vl-vi-tag-check--after::after {
  content: "\\f293";
}

.vl-vi-tag-close::before {
  content: "\\f294";
}

.vl-vi-tag-close--after::after {
  content: "\\f294";
}

.vl-vi-tag-double::before {
  content: "\\f295";
}

.vl-vi-tag-double--after::after {
  content: "\\f295";
}

.vl-vi-tag-edit::before {
  content: "\\f296";
}

.vl-vi-tag-edit--after::after {
  content: "\\f296";
}

.vl-vi-tag-subtract::before {
  content: "\\f297";
}

.vl-vi-tag-subtract--after::after {
  content: "\\f297";
}

.vl-vi-tag-view::before {
  content: "\\f298";
}

.vl-vi-tag-view--after::after {
  content: "\\f298";
}

.vl-vi-tag::before {
  content: "\\f299";
}

.vl-vi-tag--after::after {
  content: "\\f299";
}

.vl-vi-taxi::before {
  content: "\\f29a";
}

.vl-vi-taxi--after::after {
  content: "\\f29a";
}

.vl-vi-television::before {
  content: "\\f29b";
}

.vl-vi-television--after::after {
  content: "\\f29b";
}

.vl-vi-terrace::before {
  content: "\\f29c";
}

.vl-vi-terrace--after::after {
  content: "\\f29c";
}

.vl-vi-text-cursor::before {
  content: "\\f29d";
}

.vl-vi-text-cursor--after::after {
  content: "\\f29d";
}

.vl-vi-text-eraser::before {
  content: "\\f29e";
}

.vl-vi-text-eraser--after::after {
  content: "\\f29e";
}

.vl-vi-text-redo::before {
  content: "\\f29f";
}

.vl-vi-text-redo--after::after {
  content: "\\f29f";
}

.vl-vi-text-undo::before {
  content: "\\f2a0";
}

.vl-vi-text-undo--after::after {
  content: "\\f2a0";
}

.vl-vi-timeline::before {
  content: "\\f2a1";
}

.vl-vi-timeline--after::after {
  content: "\\f2a1";
}

.vl-vi-tint::before {
  content: "\\f2a2";
}

.vl-vi-tint--after::after {
  content: "\\f2a2";
}

.vl-vi-train::before {
  content: "\\f2a3";
}

.vl-vi-train--after::after {
  content: "\\f2a3";
}

.vl-vi-trash::before {
  content: "\\f2a4";
}

.vl-vi-trash--after::after {
  content: "\\f2a4";
}

.vl-vi-trophy::before {
  content: "\\f2a5";
}

.vl-vi-trophy--after::after {
  content: "\\f2a5";
}

.vl-vi-twitter::before {
  content: "\\f2a6";
}

.vl-vi-twitter--after::after {
  content: "\\f2a6";
}

.vl-vi-underline::before {
  content: "\\f2a7";
}

.vl-vi-underline--after::after {
  content: "\\f2a7";
}

.vl-vi-university::before {
  content: "\\f2a8";
}

.vl-vi-university--after::after {
  content: "\\f2a8";
}

.vl-vi-up-down-arrows::before {
  content: "\\f2a9";
}

.vl-vi-up-down-arrows--after::after {
  content: "\\f2a9";
}

.vl-vi-upload-harddisk::before {
  content: "\\f2aa";
}

.vl-vi-upload-harddisk--after::after {
  content: "\\f2aa";
}

.vl-vi-usb::before {
  content: "\\f2ab";
}

.vl-vi-usb--after::after {
  content: "\\f2ab";
}

.vl-vi-user-alt::before {
  content: "\\f2ac";
}

.vl-vi-user-alt--after::after {
  content: "\\f2ac";
}

.vl-vi-user-box::before {
  content: "\\f2ad";
}

.vl-vi-user-box--after::after {
  content: "\\f2ad";
}

.vl-vi-user-download::before {
  content: "\\f2ae";
}

.vl-vi-user-download--after::after {
  content: "\\f2ae";
}

.vl-vi-user-email::before {
  content: "\\f2af";
}

.vl-vi-user-email--after::after {
  content: "\\f2af";
}

.vl-vi-user-female::before {
  content: "\\f2b0";
}

.vl-vi-user-female--after::after {
  content: "\\f2b0";
}

.vl-vi-user-group::before {
  content: "\\f2b1";
}

.vl-vi-user-group--after::after {
  content: "\\f2b1";
}

.vl-vi-user-male::before {
  content: "\\f2b2";
}

.vl-vi-user-male--after::after {
  content: "\\f2b2";
}

.vl-vi-user-reception::before {
  content: "\\f2b3";
}

.vl-vi-user-reception--after::after {
  content: "\\f2b3";
}

.vl-vi-user-redirect::before {
  content: "\\f2b4";
}

.vl-vi-user-redirect--after::after {
  content: "\\f2b4";
}

.vl-vi-user-remove::before {
  content: "\\f2b5";
}

.vl-vi-user-remove--after::after {
  content: "\\f2b5";
}

.vl-vi-user-setting::before {
  content: "\\f2b6";
}

.vl-vi-user-setting--after::after {
  content: "\\f2b6";
}

.vl-vi-user-signup::before {
  content: "\\f2b7";
}

.vl-vi-user-signup--after::after {
  content: "\\f2b7";
}

.vl-vi-user::before {
  content: "\\f2b8";
}

.vl-vi-user--after::after {
  content: "\\f2b8";
}

.vl-vi-vaccum-cleaner::before {
  content: "\\f2b9";
}

.vl-vi-vaccum-cleaner--after::after {
  content: "\\f2b9";
}

.vl-vi-video-subtitle::before {
  content: "\\f2ba";
}

.vl-vi-video-subtitle--after::after {
  content: "\\f2ba";
}

.vl-vi-view-add::before {
  content: "\\f2bb";
}

.vl-vi-view-add--after::after {
  content: "\\f2bb";
}

.vl-vi-view-hide::before {
  content: "\\f2bc";
}

.vl-vi-view-hide--after::after {
  content: "\\f2bc";
}

.vl-vi-vlaanderen::before {
  content: "\\f2bd";
}

.vl-vi-vlaanderen--after::after {
  content: "\\f2bd";
}

.vl-vi-vote-flag::before {
  content: "\\f2be";
}

.vl-vi-vote-flag--after::after {
  content: "\\f2be";
}

.vl-vi-vote-heart::before {
  content: "\\f2bf";
}

.vl-vi-vote-heart--after::after {
  content: "\\f2bf";
}

.vl-vi-vote-star-filled::before {
  content: "\\f2c0";
}

.vl-vi-vote-star-filled--after::after {
  content: "\\f2c0";
}

.vl-vi-vote-star::before {
  content: "\\f2c1";
}

.vl-vi-vote-star--after::after {
  content: "\\f2c1";
}

.vl-vi-vote-thumbs-down::before {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-down--after::after {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-up::before {
  content: "\\f2c3";
}

.vl-vi-vote-thumbs-up--after::after {
  content: "\\f2c3";
}

.vl-vi-voucher-check::before {
  content: "\\f2c4";
}

.vl-vi-voucher-check--after::after {
  content: "\\f2c4";
}

.vl-vi-voucher-download::before {
  content: "\\f2c5";
}

.vl-vi-voucher-download--after::after {
  content: "\\f2c5";
}

.vl-vi-voucher-scissors::before {
  content: "\\f2c6";
}

.vl-vi-voucher-scissors--after::after {
  content: "\\f2c6";
}

.vl-vi-vouchers-list::before {
  content: "\\f2c7";
}

.vl-vi-vouchers-list--after::after {
  content: "\\f2c7";
}

.vl-vi-wallet::before {
  content: "\\f2c8";
}

.vl-vi-wallet--after::after {
  content: "\\f2c8";
}

.vl-vi-warning::before {
  content: "\\f2c9";
}

.vl-vi-warning--after::after {
  content: "\\f2c9";
}

.vl-vi-whatsapp::before {
  content: "\\f2ca";
}

.vl-vi-whatsapp--after::after {
  content: "\\f2ca";
}

.vl-vi-whiskey-bottle-glass::before {
  content: "\\f2cb";
}

.vl-vi-whiskey-bottle-glass--after::after {
  content: "\\f2cb";
}

.vl-vi-window-forward::before {
  content: "\\f2cc";
}

.vl-vi-window-forward--after::after {
  content: "\\f2cc";
}

.vl-vi-wrench::before {
  content: "\\f2cd";
}

.vl-vi-wrench--after::after {
  content: "\\f2cd";
}

.vl-vi-www::before {
  content: "\\f2ce";
}

.vl-vi-www--after::after {
  content: "\\f2ce";
}

.vl-vi-x::before {
  content: "\\f2cf";
}

.vl-vi-x--after::after {
  content: "\\f2cf";
}

.vl-vi-youtube::before {
  content: "\\f2d0";
}

.vl-vi-youtube--after::after {
  content: "\\f2d0";
}

.vl-vi-zoom-in::before {
  content: "\\f2d1";
}

.vl-vi-zoom-in--after::after {
  content: "\\f2d1";
}

.vl-vi-zoom-out::before {
  content: "\\f2d2";
}

.vl-vi-zoom-out--after::after {
  content: "\\f2d2";
}

.vl-icon-wrapper {
  display: flex;
}
.vl-icon-wrapper .vl-icon {
  display: inline-block;
}

.vl-icon {
  font-size: 1em;
  display: inline;
  color: inherit;
}
.vl-icon svg {
  height: 1em;
  width: auto;
  fill: currentColor;
  display: inline-block;
  font-size: inherit;
  overflow: visible;
  vertical-align: middle;
}
.vl-icon--small {
  font-size: 0.8em;
}
.vl-icon--small svg {
  height: 0.8em;
  width: auto;
}
.vl-icon--large {
  font-size: 1.2em;
}
.vl-icon--large svg {
  height: 1.2em;
  width: auto;
}
.vl-icon--light {
  color: #8695a8;
}
.vl-icon--before {
  margin-right: 0.5em;
}
.vl-icon--after {
  margin-left: 0.5em;
}
.vl-icon--inline-svg:before {
  display: none;
}
`,ur=Gs;var Rs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-icon-list__item {
  padding-left: 3rem;
  margin-bottom: 1rem;
  position: relative;
  display: flex;
  align-items: center;
}
.vl-icon-list__item .vl-vi {
  font-size: 2rem;
  position: absolute;
  left: 0;
}
.vl-icon-list--small .vl-icon-list__item {
  font-size: 1.6rem;
}
.vl-icon-list--small .vl-icon-list__item .vl-vi {
  font-size: 1.8rem;
}
.vl-icon-list--xsmall .vl-icon-list__item {
  padding-left: 2.5rem;
  font-size: 1.4rem;
}
.vl-icon-list--xsmall .vl-icon-list__item .vl-vi {
  font-size: 1.6rem;
}
`,mr=Rs;var js=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-infotext {
  display: block;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  color: #687483;
  text-align: center;
  text-decoration: none;
}
@media screen and (max-width: 767px) {
  .vl-infotext:not(.vl-infotext--badge) .vl-infotext__value {
    font-size: 2.4rem;
  }
}
.vl-infotext--badge, .vl-infotext--accent {
  position: relative;
  display: block;
  background-color: #f7f9fc;
  border: 1px solid #8695a8;
  border-radius: 50%;
  padding-top: 100%;
}
.vl-infotext--badge .vl-infotext__value,
.vl-infotext--badge .vl-infotext__text, .vl-infotext--accent .vl-infotext__value,
.vl-infotext--accent .vl-infotext__text {
  position: absolute;
  text-align: center;
  line-height: 1;
  right: 0;
  left: 0;
}
.vl-infotext--badge .vl-infotext__value, .vl-infotext--accent .vl-infotext__value {
  padding: 0 1.1rem;
  bottom: 45%;
}
.vl-infotext--badge .vl-infotext__text, .vl-infotext--accent .vl-infotext__text {
  font-size: 1.3rem;
  font-weight: 400;
  padding: 1rem 1rem 0;
  top: 52%;
}
@media screen and (max-width: 1023px) {
  .vl-infotext--badge .vl-infotext__text, .vl-infotext--accent .vl-infotext__text {
    font-size: 1.2rem;
  }
}
.vl-infotext--accent {
  background-color: var(--vl-theme-primary-color);
  border: 1px solid var(--vl-theme-primary-color);
}
.vl-infotext-wrapper {
  max-width: 14rem;
}
.vl-infotext__value {
  font-size: 4.8rem;
  line-height: 1.5;
  white-space: nowrap;
}
.vl-infotext__text {
  font-size: 1.8rem;
}
@media screen and (max-width: 767px) {
  .vl-infotext__text {
    font-size: 1.4rem;
  }
}

a.vl-infotext {
  color: #05c;
}
a.vl-infotext:hover, a.vl-infotext:focus {
  color: #003bb0;
}
a.vl-infotext:hover .vl-infotext__text, a.vl-infotext:focus .vl-infotext__text {
  text-decoration: underline;
}
`,br=js;var $s=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-input-addon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 3.5rem;
  line-height: 3.5rem;
  min-width: 3.5rem;
  border: 0.1rem solid #8695a8;
  text-decoration: none;
  padding: 0 1rem;
  font-weight: 500;
  font-size: 1.6rem;
  color: #333332;
  background: #fff;
  margin: 0;
}
.vl-input-addon[type=button] .vl-vi, .vl-input-addon[href] .vl-vi {
  color: #05c;
}
.vl-input-addon[type=button]:hover, .vl-input-addon[href]:hover {
  box-shadow: inset 0 0 0 0.1rem rgba(0, 85, 204, 0.65);
  border-color: rgba(0, 85, 204, 0.65);
  background: rgba(179, 207, 245, 0.3);
}
.vl-input-addon[type=button]:hover .vl-vi, .vl-input-addon[type=button]:focus .vl-vi, .vl-input-addon[href]:hover .vl-vi, .vl-input-addon[href]:focus .vl-vi {
  color: #003bb0;
}
.vl-input-addon[type=button]:focus, .vl-input-addon[href]:focus {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
}
@supports (outline-offset: 2px) {
  .vl-input-addon[type=button]:focus, .vl-input-addon[href]:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
@supports (outline-offset: 2px) {
  .vl-input-addon[type=button]:focus, .vl-input-addon[href]:focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
.vl-input-addon[type=button]:hover:focus, .vl-input-addon[href]:hover:focus {
  box-shadow: inset 0 0 0 0.1rem rgba(0, 85, 204, 0.65), 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
}
.vl-input-addon--disabled[type=button], .vl-input-addon--disabled[href] {
  background-color: #cbd2d9;
  cursor: not-allowed;
}
.vl-input-addon--disabled[type=button] .vl-vi, .vl-input-addon--disabled[href] .vl-vi {
  color: #687483;
}
.vl-input-addon--disabled[type=button]:hover, .vl-input-addon--disabled[type=button]:active, .vl-input-addon--disabled[href]:hover, .vl-input-addon--disabled[href]:active {
  background-color: #cbd2d9;
  border-color: #cbd2d9;
}
.vl-input-addon--disabled[type=button]:hover .vl-vi, .vl-input-addon--disabled[type=button]:active .vl-vi, .vl-input-addon--disabled[href]:hover .vl-vi, .vl-input-addon--disabled[href]:active .vl-vi {
  color: #687483;
}
.vl-input-addon--disabled[type=button]:focus .vl-vi, .vl-input-addon--disabled[href]:focus .vl-vi {
  color: #687483;
}
.vl-input-addon .vl-vi {
  display: inline-flex;
  color: inherit;
}
.vl-input-addon .vl-vi::before, .vl-input-addon .vl-vi::after {
  font-size: 1.8rem;
}
`,gr=$s;var Os=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-input-field {
  display: inline-block;
  background: #fff;
  font-family: "Flanders Art Sans", sans-serif;
  font-size: 1.6rem;
  color: #333332;
  max-width: 100%;
  height: 3.5rem;
  line-height: 3.5rem;
  border-radius: 0.3rem;
  border: 0.1rem solid #8695a8;
  -webkit-appearance: none;
  -moz-appearance: textfield;
  padding: 0 1rem;
  transition: background-color 0.2s;
}
@media screen and (max-width: 767px) {
  .vl-input-field {
    font-size: 1.6rem;
  }
}
.vl-input-field:hover {
  border: 0.2rem solid rgba(0, 85, 204, 0.65);
  padding: 0 0.9rem;
}
.vl-input-field:hover.vl-input-field--error, .vl-input-field:hover.invalid.validated {
  border-color: #d2373c;
}
.vl-input-field:hover.vl-input-field--success, .vl-input-field:hover.valid.validated {
  border-color: #009e47;
}
.vl-input-field:hover.vl-input-field--small {
  padding: 0 0.7rem;
}
.vl-input-field:focus, .vl-input-field--focus {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
  border: 0.1rem solid #8695a8;
  padding: 0 1rem;
}
@supports (outline-offset: 2px) {
  .vl-input-field:focus, .vl-input-field--focus {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
.vl-input-field:focus.vl-input-field--error, .vl-input-field:focus.invalid.validated, .vl-input-field--focus.vl-input-field--error, .vl-input-field--focus.invalid.validated {
  border-color: #d2373c;
}
.vl-input-field:focus.vl-input-field--success, .vl-input-field:focus.valid.validated, .vl-input-field--focus.vl-input-field--success, .vl-input-field--focus.valid.validated {
  border-color: #009e47;
}
.vl-input-field:focus:hover, .vl-input-field--focus:hover {
  padding: 0 1rem;
}
.vl-input-field:focus.vl-input-field--small, .vl-input-field--focus.vl-input-field--small {
  padding: 0 0.8rem;
}
.vl-input-field::placeholder {
  color: #687483;
}
.vl-input-field::-webkit-search-cancel-button {
  -webkit-appearance: none;
}
.vl-input-field--block {
  display: block;
  width: 100%;
}
.vl-input-field--small {
  max-width: 6rem;
  padding: 0 0.8rem;
}
.vl-input-field--error, .vl-input-field.invalid.validated {
  border-color: #d2373c;
  background-color: #fbebec;
  display: inline;
}
.vl-input-field--error .vl-select, .vl-input-field.invalid.validated .vl-select {
  border-color: #d2373c;
  background-color: #fbebec;
}
.vl-input-field--error .js-vl-select[data-type*=select-one], .vl-input-field--error .js-vl-select[data-type*=select-multiple], .vl-input-field.invalid.validated .js-vl-select[data-type*=select-one], .vl-input-field.invalid.validated .js-vl-select[data-type*=select-multiple] {
  border-color: #d2373c;
  background-color: #fbebec;
}
.vl-input-field--error .js-vl-select[data-type*=select-one] .vl-select__inner, .vl-input-field--error .js-vl-select[data-type*=select-multiple] .vl-select__inner, .vl-input-field.invalid.validated .js-vl-select[data-type*=select-one] .vl-select__inner, .vl-input-field.invalid.validated .js-vl-select[data-type*=select-multiple] .vl-select__inner {
  border-color: #d2373c;
  background-color: #fbebec;
  background-color: transparent;
}
.vl-input-field--success, .vl-input-field.valid.validated {
  border-color: #009e47;
  background-color: #e6f5ed;
  display: inline;
}
.vl-input-field--success .vl-select, .vl-input-field.valid.validated .vl-select {
  border-color: #009e47;
  background-color: #e6f5ed;
}
.vl-input-field--success .js-vl-select[data-type*=select-one], .vl-input-field--success .js-vl-select[data-type*=select-multiple], .vl-input-field.valid.validated .js-vl-select[data-type*=select-one], .vl-input-field.valid.validated .js-vl-select[data-type*=select-multiple] {
  border-color: #009e47;
  background-color: #e6f5ed;
}
.vl-input-field--success .js-vl-select[data-type*=select-one] .vl-select__inner, .vl-input-field--success .js-vl-select[data-type*=select-multiple] .vl-select__inner, .vl-input-field.valid.validated .js-vl-select[data-type*=select-one] .vl-select__inner, .vl-input-field.valid.validated .js-vl-select[data-type*=select-multiple] .vl-select__inner {
  border-color: #009e47;
  background-color: #e6f5ed;
  background-color: transparent;
}
.vl-input-field--disabled, .vl-input-field[disabled] {
  background-color: #f3f5f6;
  border-color: #8695a8;
}
.vl-input-field--disabled:hover, .vl-input-field[disabled]:hover {
  border-width: 0.1rem;
  padding: 0 1rem;
}
.vl-input-field--inline {
  position: relative;
  display: block;
  max-width: 100%;
}
@media screen and (max-width: 767px) {
  .vl-input-field--inline {
    display: block;
    width: auto;
  }
}
.vl-input-field--inline .vl-input-field__submit {
  position: absolute;
  display: block;
  color: #fff;
  width: 4.3rem;
  height: 3.5rem;
  opacity: 0;
  padding: 0;
  margin-bottom: -2rem;
  transform: translateX(100%);
  top: 0;
  right: 0;
  z-index: -1;
}
.vl-input-field--inline .vl-input-field__submit:focus {
  transform: translateX(0%);
  transition: opacity 0.2s, transform 0.2s;
  opacity: 1;
  z-index: 1;
}
.vl-input-field--inline .vl-input-field__submit::before {
  position: absolute;
  font-size: 1.7rem;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
}
.vl-input-field--inline .vl-input-field__input {
  display: block;
  width: 100%;
  text-align: left;
  padding-right: 5rem;
}
.vl-input-field--inline .vl-input-field__input:focus, .vl-input-field--inline .vl-input-field__input--focus {
  width: calc(100% - 5.2rem);
  padding-right: 0;
  transition: width 0.2s;
}
.vl-input-field--inline .vl-input-field__input:focus + .vl-input-field__submit, .vl-input-field--inline .vl-input-field__input--focus + .vl-input-field__submit {
  transform: translateX(0%);
  transition: opacity 0.2s, transform 0.2s;
  opacity: 1;
  z-index: 1;
}
`,xr=Os;var Zs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-introduction {
  font-family: "Flanders Art Sans", sans-serif;
  font-size: 2.2rem;
  color: #687483;
  line-height: 1.5;
}
@media screen and (max-width: 1023px) {
  .vl-introduction {
    font-size: 2rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-introduction {
    font-size: 1.8rem;
  }
}
.vl-introduction--bold {
  font-weight: 500;
}
`,wr=Zs;var Bs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

[type=submit].vl-link.vl-link--icon {
  padding-left: 1.8rem;
}

button.vl-link {
  cursor: default;
}

.vl-link {
  border-radius: 0;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  background-color: transparent;
  padding: 0;
  text-decoration: underline;
  display: inline-block;
  cursor: pointer;
  font-weight: inherit;
  text-align: left;
  font-family: inherit;
  font-size: inherit;
  color: var(--vl-theme-action-color, #05c);
  position: relative;
  word-break: break-word;
  line-height: inherit;
}
.vl-link:hover {
  text-decoration: none;
}
.vl-link:focus, .vl-link:active {
  text-decoration: none;
}
.vl-link:hover, .vl-link:focus, .vl-link:active {
  color: var(--vl-theme-action-hover-color, #003bb0);
  text-decoration: none;
}
.vl-link:focus, .vl-link:active {
  color: var(--vl-theme-action-active-color, #004099);
}
.vl-link:visited {
  color: #660599;
}
.vl-link:visited .vl-link__icon:not(.vl-link__icon--neutral) {
  color: #660599;
}
.vl-link--bold {
  font-weight: 500;
  text-decoration: none;
}
.vl-link--bold:hover, .vl-link--bold:focus, .vl-link--bold:active {
  text-decoration: underline;
}
.vl-link--small {
  font-size: 1.6rem;
}
@media screen and (max-width: 767px) {
  .vl-link--small {
    font-size: 1.5rem;
  }
}
.vl-link--large {
  font-size: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-link--large {
    font-size: 1.8rem;
  }
}
.vl-link--block {
  display: block;
}
.vl-link--inline {
  display: inline;
}
.vl-link--flex {
  display: flex;
  align-items: center;
}
.vl-link--error {
  color: #d2373c;
}
.vl-link--error:hover, .vl-link--error:focus, .vl-link--error:active, .vl-link--error:visited {
  color: #aa2729;
}
.vl-link--neutral {
  color: #333332;
}
.vl-link--neutral:hover, .vl-link--neutral:focus, .vl-link--neutral:active, .vl-link--neutral:visited {
  color: #333332;
}

.vl-link__icon {
  position: relative;
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  line-height: 1;
  margin-top: -0.1em;
  flex-shrink: 0;
}
.vl-link__icon::before, .vl-link__icon::after {
  display: inline-block;
}
.vl-link__icon--before {
  padding-right: 0.4rem;
}
.vl-link__icon--after {
  padding-left: 0.4rem;
}
.vl-link__icon--standalone {
  padding: 0;
  float: none;
  position: relative;
}
.vl-link__icon--light {
  color: #687483;
}
.vl-link__icon--neutral {
  color: #333332;
}
.vl-link__icon--borderless {
  overflow: visible;
}
.vl-link__icon--borderless::after {
  position: absolute;
  display: block;
  height: 0.1rem;
  left: 0;
  width: 100%;
  bottom: 0;
  margin-bottom: -0.3rem;
  background-color: #fff;
  content: "";
}
.vl-link__icon.vl-vi-external {
  font-size: 1em;
}
`,yr=Bs;var Ps=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-link-list__item {
  font-size: 1.8rem;
  line-height: 1.5;
}
.vl-link-list__item:not(:last-of-type) {
  margin-bottom: 2rem;
}
.vl-link-list__item:last-child {
  padding-bottom: 0;
  margin-bottom: 0;
}
@media screen and (max-width: 767px) {
  .vl-link-list__item {
    font-size: 1.6rem;
  }
}
.vl-link-list--bordered .vl-link-list__item {
  margin-bottom: 1.3rem;
  padding-bottom: 1.3rem;
  border-bottom: 1px solid #cbd2d9;
}
.vl-region--alt .vl-link-list--bordered .vl-link-list__item {
  border-bottom-color: #aeb9c3;
}
.vl-link-list--bordered .vl-link-list__item--no-border {
  border-bottom: 0;
}
.vl-link-list--bordered-alt .vl-link-list__item {
  margin-bottom: 1.3rem;
  padding-bottom: 1.3rem;
  position: relative;
  border-bottom-width: 1px;
  border-bottom-style: solid;
  border-image: linear-gradient(90deg, #cbd2d9 0, #cbd2d9 40px, transparent 41px, transparent 100%);
  border-image-slice: 1;
}
.vl-region--alt .vl-link-list--bordered-alt .vl-link-list__item {
  border-bottom-color: #aeb9c3;
}
.vl-link-list--bordered-alt .vl-link-list__item--no-border {
  border-bottom: 0;
}
.vl-link-list--small .vl-link-list__item {
  font-size: 1.6rem;
}
.vl-link-list--inline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin: 0 -0.75rem;
}
.vl-link-list--inline .vl-link-list__item {
  padding: 0 0.75rem;
  margin-bottom: 1rem;
}
.vl-link-list--display-inline {
  display: inline-flex;
}
`,_r=Ps;var Qs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@font-face {
  font-family: "vlaanderen-icon";
  src: url("./fonts/iconfont/vlaanderen-icon.woff2") format("woff2"), url("./fonts/iconfont/vlaanderen-icon.woff") format("woff");
  font-weight: normal;
  font-style: normal;
}
.vl-vi-add::before {
  content: "\\f101";
}

.vl-vi-add--after::after {
  content: "\\f101";
}

.vl-vi-addressbook::before {
  content: "\\f102";
}

.vl-vi-addressbook--after::after {
  content: "\\f102";
}

.vl-vi-airplane::before {
  content: "\\f103";
}

.vl-vi-airplane--after::after {
  content: "\\f103";
}

.vl-vi-alarm-silent::before {
  content: "\\f104";
}

.vl-vi-alarm-silent--after::after {
  content: "\\f104";
}

.vl-vi-alarm::before {
  content: "\\f105";
}

.vl-vi-alarm--after::after {
  content: "\\f105";
}

.vl-vi-alert-circle-filled::before {
  content: "\\f106";
}

.vl-vi-alert-circle-filled--after::after {
  content: "\\f106";
}

.vl-vi-alert-circle::before {
  content: "\\f107";
}

.vl-vi-alert-circle--after::after {
  content: "\\f107";
}

.vl-vi-alert-small::before {
  content: "\\f108";
}

.vl-vi-alert-small--after::after {
  content: "\\f108";
}

.vl-vi-alert-triangle-filled::before {
  content: "\\f109";
}

.vl-vi-alert-triangle-filled--after::after {
  content: "\\f109";
}

.vl-vi-alert-triangle::before {
  content: "\\f10a";
}

.vl-vi-alert-triangle--after::after {
  content: "\\f10a";
}

.vl-vi-align-center::before {
  content: "\\f10b";
}

.vl-vi-align-center--after::after {
  content: "\\f10b";
}

.vl-vi-align-justify::before {
  content: "\\f10c";
}

.vl-vi-align-justify--after::after {
  content: "\\f10c";
}

.vl-vi-align-left::before {
  content: "\\f10d";
}

.vl-vi-align-left--after::after {
  content: "\\f10d";
}

.vl-vi-align-right::before {
  content: "\\f10e";
}

.vl-vi-align-right--after::after {
  content: "\\f10e";
}

.vl-vi-apple::before {
  content: "\\f10f";
}

.vl-vi-apple--after::after {
  content: "\\f10f";
}

.vl-vi-area::before {
  content: "\\f110";
}

.vl-vi-area--after::after {
  content: "\\f110";
}

.vl-vi-arrange-1-to-9::before {
  content: "\\f111";
}

.vl-vi-arrange-1-to-9--after::after {
  content: "\\f111";
}

.vl-vi-arrange-9-to-1::before {
  content: "\\f112";
}

.vl-vi-arrange-9-to-1--after::after {
  content: "\\f112";
}

.vl-vi-arrange-a-to-z::before {
  content: "\\f113";
}

.vl-vi-arrange-a-to-z--after::after {
  content: "\\f113";
}

.vl-vi-arrange-amount-large-to-small::before {
  content: "\\f114";
}

.vl-vi-arrange-amount-large-to-small--after::after {
  content: "\\f114";
}

.vl-vi-arrange-amount-small-to-large::before {
  content: "\\f115";
}

.vl-vi-arrange-amount-small-to-large--after::after {
  content: "\\f115";
}

.vl-vi-arrange-z-to-a::before {
  content: "\\f116";
}

.vl-vi-arrange-z-to-a--after::after {
  content: "\\f116";
}

.vl-vi-arrow-bottom::before {
  content: "\\f117";
}

.vl-vi-arrow-bottom--after::after {
  content: "\\f117";
}

.vl-vi-arrow-down-fat::before {
  content: "\\f118";
}

.vl-vi-arrow-down-fat--after::after {
  content: "\\f118";
}

.vl-vi-arrow-down-thin::before {
  content: "\\f119";
}

.vl-vi-arrow-down-thin--after::after {
  content: "\\f119";
}

.vl-vi-arrow-down::before {
  content: "\\f11a";
}

.vl-vi-arrow-down--after::after {
  content: "\\f11a";
}

.vl-vi-arrow-freemove::before {
  content: "\\f11b";
}

.vl-vi-arrow-freemove--after::after {
  content: "\\f11b";
}

.vl-vi-arrow-left-fat::before {
  content: "\\f11c";
}

.vl-vi-arrow-left-fat--after::after {
  content: "\\f11c";
}

.vl-vi-arrow-left-thin::before {
  content: "\\f11d";
}

.vl-vi-arrow-left-thin--after::after {
  content: "\\f11d";
}

.vl-vi-arrow-left::before {
  content: "\\f11e";
}

.vl-vi-arrow-left--after::after {
  content: "\\f11e";
}

.vl-vi-arrow-right-fat::before {
  content: "\\f11f";
}

.vl-vi-arrow-right-fat--after::after {
  content: "\\f11f";
}

.vl-vi-arrow-right-thin::before {
  content: "\\f120";
}

.vl-vi-arrow-right-thin--after::after {
  content: "\\f120";
}

.vl-vi-arrow-right::before {
  content: "\\f121";
}

.vl-vi-arrow-right--after::after {
  content: "\\f121";
}

.vl-vi-arrow-thin::before {
  content: "\\f122";
}

.vl-vi-arrow-thin--after::after {
  content: "\\f122";
}

.vl-vi-arrow-up-fat::before {
  content: "\\f123";
}

.vl-vi-arrow-up-fat--after::after {
  content: "\\f123";
}

.vl-vi-arrow-up-thin::before {
  content: "\\f124";
}

.vl-vi-arrow-up-thin--after::after {
  content: "\\f124";
}

.vl-vi-arrow-up::before {
  content: "\\f125";
}

.vl-vi-arrow-up--after::after {
  content: "\\f125";
}

.vl-vi-arrow::before {
  content: "\\f126";
}

.vl-vi-arrow--after::after {
  content: "\\f126";
}

.vl-vi-asterisk::before {
  content: "\\f127";
}

.vl-vi-asterisk--after::after {
  content: "\\f127";
}

.vl-vi-audio-description::before {
  content: "\\f128";
}

.vl-vi-audio-description--after::after {
  content: "\\f128";
}

.vl-vi-back::before {
  content: "\\f129";
}

.vl-vi-back--after::after {
  content: "\\f129";
}

.vl-vi-ban::before {
  content: "\\f12a";
}

.vl-vi-ban--after::after {
  content: "\\f12a";
}

.vl-vi-banking-bill-euro::before {
  content: "\\f12b";
}

.vl-vi-banking-bill-euro--after::after {
  content: "\\f12b";
}

.vl-vi-battery-charging::before {
  content: "\\f12c";
}

.vl-vi-battery-charging--after::after {
  content: "\\f12c";
}

.vl-vi-bell::before {
  content: "\\f12d";
}

.vl-vi-bell--after::after {
  content: "\\f12d";
}

.vl-vi-bike-closed-criterium::before {
  content: "\\f12e";
}

.vl-vi-bike-closed-criterium--after::after {
  content: "\\f12e";
}

.vl-vi-bike-open-criterium::before {
  content: "\\f12f";
}

.vl-vi-bike-open-criterium--after::after {
  content: "\\f12f";
}

.vl-vi-bike::before {
  content: "\\f130";
}

.vl-vi-bike--after::after {
  content: "\\f130";
}

.vl-vi-bin::before {
  content: "\\f131";
}

.vl-vi-bin--after::after {
  content: "\\f131";
}

.vl-vi-binoculars::before {
  content: "\\f132";
}

.vl-vi-binoculars--after::after {
  content: "\\f132";
}

.vl-vi-boat-ship::before {
  content: "\\f133";
}

.vl-vi-boat-ship--after::after {
  content: "\\f133";
}

.vl-vi-bold::before {
  content: "\\f134";
}

.vl-vi-bold--after::after {
  content: "\\f134";
}

.vl-vi-book::before {
  content: "\\f135";
}

.vl-vi-book--after::after {
  content: "\\f135";
}

.vl-vi-bookmark-alt-1::before {
  content: "\\f136";
}

.vl-vi-bookmark-alt-1--after::after {
  content: "\\f136";
}

.vl-vi-bookmark-alt-2::before {
  content: "\\f137";
}

.vl-vi-bookmark-alt-2--after::after {
  content: "\\f137";
}

.vl-vi-bookmark::before {
  content: "\\f138";
}

.vl-vi-bookmark--after::after {
  content: "\\f138";
}

.vl-vi-breadcrumb-separator::before {
  content: "\\f139";
}

.vl-vi-breadcrumb-separator--after::after {
  content: "\\f139";
}

.vl-vi-briefcase::before {
  content: "\\f13a";
}

.vl-vi-briefcase--after::after {
  content: "\\f13a";
}

.vl-vi-building-2::before {
  content: "\\f13b";
}

.vl-vi-building-2--after::after {
  content: "\\f13b";
}

.vl-vi-building-big::before {
  content: "\\f13c";
}

.vl-vi-building-big--after::after {
  content: "\\f13c";
}

.vl-vi-building::before {
  content: "\\f13d";
}

.vl-vi-building--after::after {
  content: "\\f13d";
}

.vl-vi-bullet::before {
  content: "\\f13e";
}

.vl-vi-bullet--after::after {
  content: "\\f13e";
}

.vl-vi-burger-alt::before {
  content: "\\f13f";
}

.vl-vi-burger-alt--after::after {
  content: "\\f13f";
}

.vl-vi-burger::before {
  content: "\\f140";
}

.vl-vi-burger--after::after {
  content: "\\f140";
}

.vl-vi-burgerprofiel::before {
  content: "\\f141";
}

.vl-vi-burgerprofiel--after::after {
  content: "\\f141";
}

.vl-vi-bus::before {
  content: "\\f142";
}

.vl-vi-bus--after::after {
  content: "\\f142";
}

.vl-vi-business-graph-bar::before {
  content: "\\f143";
}

.vl-vi-business-graph-bar--after::after {
  content: "\\f143";
}

.vl-vi-business-graph-pie::before {
  content: "\\f144";
}

.vl-vi-business-graph-pie--after::after {
  content: "\\f144";
}

.vl-vi-cabinet::before {
  content: "\\f145";
}

.vl-vi-cabinet--after::after {
  content: "\\f145";
}

.vl-vi-cake::before {
  content: "\\f146";
}

.vl-vi-cake--after::after {
  content: "\\f146";
}

.vl-vi-calculator::before {
  content: "\\f147";
}

.vl-vi-calculator--after::after {
  content: "\\f147";
}

.vl-vi-calendar-add::before {
  content: "\\f148";
}

.vl-vi-calendar-add--after::after {
  content: "\\f148";
}

.vl-vi-calendar-check::before {
  content: "\\f149";
}

.vl-vi-calendar-check--after::after {
  content: "\\f149";
}

.vl-vi-calendar-subtract::before {
  content: "\\f14a";
}

.vl-vi-calendar-subtract--after::after {
  content: "\\f14a";
}

.vl-vi-calendar::before {
  content: "\\f14b";
}

.vl-vi-calendar--after::after {
  content: "\\f14b";
}

.vl-vi-calendar_check::before {
  content: "\\f14c";
}

.vl-vi-calendar_check--after::after {
  content: "\\f14c";
}

.vl-vi-calendar_date::before {
  content: "\\f14d";
}

.vl-vi-calendar_date--after::after {
  content: "\\f14d";
}

.vl-vi-camera::before {
  content: "\\f14e";
}

.vl-vi-camera--after::after {
  content: "\\f14e";
}

.vl-vi-car-wheel::before {
  content: "\\f14f";
}

.vl-vi-car-wheel--after::after {
  content: "\\f14f";
}

.vl-vi-car::before {
  content: "\\f150";
}

.vl-vi-car--after::after {
  content: "\\f150";
}

.vl-vi-chat-bubble-square-alert::before {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alert--after::after {
  content: "\\f151";
}

.vl-vi-chat-bubble-square-alt::before {
  content: "\\f152";
}

.vl-vi-chat-bubble-square-alt--after::after {
  content: "\\f152";
}

.vl-vi-chat-bubble-square::before {
  content: "\\f153";
}

.vl-vi-chat-bubble-square--after::after {
  content: "\\f153";
}

.vl-vi-chat-help::before {
  content: "\\f154";
}

.vl-vi-chat-help--after::after {
  content: "\\f154";
}

.vl-vi-chat::before {
  content: "\\f155";
}

.vl-vi-chat--after::after {
  content: "\\f155";
}

.vl-vi-check-circle::before {
  content: "\\f156";
}

.vl-vi-check-circle--after::after {
  content: "\\f156";
}

.vl-vi-check-filled::before {
  content: "\\f157";
}

.vl-vi-check-filled--after::after {
  content: "\\f157";
}

.vl-vi-check-naked::before {
  content: "\\f158";
}

.vl-vi-check-naked--after::after {
  content: "\\f158";
}

.vl-vi-check-shield::before {
  content: "\\f159";
}

.vl-vi-check-shield--after::after {
  content: "\\f159";
}

.vl-vi-check-small::before {
  content: "\\f15a";
}

.vl-vi-check-small--after::after {
  content: "\\f15a";
}

.vl-vi-check-thin::before {
  content: "\\f15b";
}

.vl-vi-check-thin--after::after {
  content: "\\f15b";
}

.vl-vi-check::before {
  content: "\\f15c";
}

.vl-vi-check--after::after {
  content: "\\f15c";
}

.vl-vi-child::before {
  content: "\\f15d";
}

.vl-vi-child--after::after {
  content: "\\f15d";
}

.vl-vi-clock::before {
  content: "\\f15e";
}

.vl-vi-clock--after::after {
  content: "\\f15e";
}

.vl-vi-close-filled::before {
  content: "\\f15f";
}

.vl-vi-close-filled--after::after {
  content: "\\f15f";
}

.vl-vi-close-light::before {
  content: "\\f160";
}

.vl-vi-close-light--after::after {
  content: "\\f160";
}

.vl-vi-close-naked::before {
  content: "\\f161";
}

.vl-vi-close-naked--after::after {
  content: "\\f161";
}

.vl-vi-close::before {
  content: "\\f162";
}

.vl-vi-close--after::after {
  content: "\\f162";
}

.vl-vi-cloud-download::before {
  content: "\\f163";
}

.vl-vi-cloud-download--after::after {
  content: "\\f163";
}

.vl-vi-cloud-upload::before {
  content: "\\f164";
}

.vl-vi-cloud-upload--after::after {
  content: "\\f164";
}

.vl-vi-cloud::before {
  content: "\\f165";
}

.vl-vi-cloud--after::after {
  content: "\\f165";
}

.vl-vi-code-branch::before {
  content: "\\f166";
}

.vl-vi-code-branch--after::after {
  content: "\\f166";
}

.vl-vi-coffee-cup::before {
  content: "\\f167";
}

.vl-vi-coffee-cup--after::after {
  content: "\\f167";
}

.vl-vi-cog::before {
  content: "\\f168";
}

.vl-vi-cog--after::after {
  content: "\\f168";
}

.vl-vi-coin-stack::before {
  content: "\\f169";
}

.vl-vi-coin-stack--after::after {
  content: "\\f169";
}

.vl-vi-compass::before {
  content: "\\f16a";
}

.vl-vi-compass--after::after {
  content: "\\f16a";
}

.vl-vi-computer-screen::before {
  content: "\\f16b";
}

.vl-vi-computer-screen--after::after {
  content: "\\f16b";
}

.vl-vi-confluence::before {
  content: "\\f16c";
}

.vl-vi-confluence--after::after {
  content: "\\f16c";
}

.vl-vi-construction-crane::before {
  content: "\\f16d";
}

.vl-vi-construction-crane--after::after {
  content: "\\f16d";
}

.vl-vi-construction-shack::before {
  content: "\\f16e";
}

.vl-vi-construction-shack--after::after {
  content: "\\f16e";
}

.vl-vi-contactbook::before {
  content: "\\f16f";
}

.vl-vi-contactbook--after::after {
  content: "\\f16f";
}

.vl-vi-contacts::before {
  content: "\\f170";
}

.vl-vi-contacts--after::after {
  content: "\\f170";
}

.vl-vi-content-book-favorite-star::before {
  content: "\\f171";
}

.vl-vi-content-book-favorite-star--after::after {
  content: "\\f171";
}

.vl-vi-content-book::before {
  content: "\\f172";
}

.vl-vi-content-book--after::after {
  content: "\\f172";
}

.vl-vi-content-box::before {
  content: "\\f173";
}

.vl-vi-content-box--after::after {
  content: "\\f173";
}

.vl-vi-content-filter::before {
  content: "\\f174";
}

.vl-vi-content-filter--after::after {
  content: "\\f174";
}

.vl-vi-content-layers-hide::before {
  content: "\\f175";
}

.vl-vi-content-layers-hide--after::after {
  content: "\\f175";
}

.vl-vi-content-layers-show::before {
  content: "\\f176";
}

.vl-vi-content-layers-show--after::after {
  content: "\\f176";
}

.vl-vi-content-note::before {
  content: "\\f177";
}

.vl-vi-content-note--after::after {
  content: "\\f177";
}

.vl-vi-content-view-column::before {
  content: "\\f178";
}

.vl-vi-content-view-column--after::after {
  content: "\\f178";
}

.vl-vi-content-view-module::before {
  content: "\\f179";
}

.vl-vi-content-view-module--after::after {
  content: "\\f179";
}

.vl-vi-contract::before {
  content: "\\f17a";
}

.vl-vi-contract--after::after {
  content: "\\f17a";
}

.vl-vi-control-cross-over::before {
  content: "\\f17b";
}

.vl-vi-control-cross-over--after::after {
  content: "\\f17b";
}

.vl-vi-copy-paste::before {
  content: "\\f17c";
}

.vl-vi-copy-paste--after::after {
  content: "\\f17c";
}

.vl-vi-copyright::before {
  content: "\\f17d";
}

.vl-vi-copyright--after::after {
  content: "\\f17d";
}

.vl-vi-credit-card::before {
  content: "\\f17e";
}

.vl-vi-credit-card--after::after {
  content: "\\f17e";
}

.vl-vi-crop::before {
  content: "\\f17f";
}

.vl-vi-crop--after::after {
  content: "\\f17f";
}

.vl-vi-cross-thin::before {
  content: "\\f180";
}

.vl-vi-cross-thin--after::after {
  content: "\\f180";
}

.vl-vi-cross::before {
  content: "\\f181";
}

.vl-vi-cross--after::after {
  content: "\\f181";
}

.vl-vi-cursor-arrow-big::before {
  content: "\\f182";
}

.vl-vi-cursor-arrow-big--after::after {
  content: "\\f182";
}

.vl-vi-cursor-arrow-small::before {
  content: "\\f183";
}

.vl-vi-cursor-arrow-small--after::after {
  content: "\\f183";
}

.vl-vi-cursor-finger-down::before {
  content: "\\f184";
}

.vl-vi-cursor-finger-down--after::after {
  content: "\\f184";
}

.vl-vi-cursor-finger-left::before {
  content: "\\f185";
}

.vl-vi-cursor-finger-left--after::after {
  content: "\\f185";
}

.vl-vi-cursor-finger-right::before {
  content: "\\f186";
}

.vl-vi-cursor-finger-right--after::after {
  content: "\\f186";
}

.vl-vi-cursor-finger-up::before {
  content: "\\f187";
}

.vl-vi-cursor-finger-up--after::after {
  content: "\\f187";
}

.vl-vi-cursor-hand::before {
  content: "\\f188";
}

.vl-vi-cursor-hand--after::after {
  content: "\\f188";
}

.vl-vi-cursor-hold::before {
  content: "\\f189";
}

.vl-vi-cursor-hold--after::after {
  content: "\\f189";
}

.vl-vi-dashboard::before {
  content: "\\f18a";
}

.vl-vi-dashboard--after::after {
  content: "\\f18a";
}

.vl-vi-data-download::before {
  content: "\\f18b";
}

.vl-vi-data-download--after::after {
  content: "\\f18b";
}

.vl-vi-data-transfer::before {
  content: "\\f18c";
}

.vl-vi-data-transfer--after::after {
  content: "\\f18c";
}

.vl-vi-data-upload::before {
  content: "\\f18d";
}

.vl-vi-data-upload--after::after {
  content: "\\f18d";
}

.vl-vi-demonstration::before {
  content: "\\f18e";
}

.vl-vi-demonstration--after::after {
  content: "\\f18e";
}

.vl-vi-diagram::before {
  content: "\\f18f";
}

.vl-vi-diagram--after::after {
  content: "\\f18f";
}

.vl-vi-direction-sign::before {
  content: "\\f190";
}

.vl-vi-direction-sign--after::after {
  content: "\\f190";
}

.vl-vi-document-small::before {
  content: "\\f191";
}

.vl-vi-document-small--after::after {
  content: "\\f191";
}

.vl-vi-document::before {
  content: "\\f192";
}

.vl-vi-document--after::after {
  content: "\\f192";
}

.vl-vi-double-arrow::before {
  content: "\\f193";
}

.vl-vi-double-arrow--after::after {
  content: "\\f193";
}

.vl-vi-download-harddisk::before {
  content: "\\f194";
}

.vl-vi-download-harddisk--after::after {
  content: "\\f194";
}

.vl-vi-drawer-down::before {
  content: "\\f195";
}

.vl-vi-drawer-down--after::after {
  content: "\\f195";
}

.vl-vi-drawer::before {
  content: "\\f196";
}

.vl-vi-drawer--after::after {
  content: "\\f196";
}

.vl-vi-drink-bottle::before {
  content: "\\f197";
}

.vl-vi-drink-bottle--after::after {
  content: "\\f197";
}

.vl-vi-eco-throw-trash::before {
  content: "\\f198";
}

.vl-vi-eco-throw-trash--after::after {
  content: "\\f198";
}

.vl-vi-edit::before {
  content: "\\f199";
}

.vl-vi-edit--after::after {
  content: "\\f199";
}

.vl-vi-eloket::before {
  content: "\\f19a";
}

.vl-vi-eloket--after::after {
  content: "\\f19a";
}

.vl-vi-email-read::before {
  content: "\\f19b";
}

.vl-vi-email-read--after::after {
  content: "\\f19b";
}

.vl-vi-email::before {
  content: "\\f19c";
}

.vl-vi-email--after::after {
  content: "\\f19c";
}

.vl-vi-enlarge::before {
  content: "\\f19d";
}

.vl-vi-enlarge--after::after {
  content: "\\f19d";
}

.vl-vi-envelope::before {
  content: "\\f19e";
}

.vl-vi-envelope--after::after {
  content: "\\f19e";
}

.vl-vi-expand-horizontal-alt::before {
  content: "\\f19f";
}

.vl-vi-expand-horizontal-alt--after::after {
  content: "\\f19f";
}

.vl-vi-expand-horizontal::before {
  content: "\\f1a0";
}

.vl-vi-expand-horizontal--after::after {
  content: "\\f1a0";
}

.vl-vi-expand-vertical::before {
  content: "\\f1a1";
}

.vl-vi-expand-vertical--after::after {
  content: "\\f1a1";
}

.vl-vi-expand::before {
  content: "\\f1a2";
}

.vl-vi-expand--after::after {
  content: "\\f1a2";
}

.vl-vi-external::before {
  content: "\\f1a3";
}

.vl-vi-external--after::after {
  content: "\\f1a3";
}

.vl-vi-face-id::before {
  content: "\\f1a4";
}

.vl-vi-face-id--after::after {
  content: "\\f1a4";
}

.vl-vi-facebook::before {
  content: "\\f1a5";
}

.vl-vi-facebook--after::after {
  content: "\\f1a5";
}

.vl-vi-faq::before {
  content: "\\f1a6";
}

.vl-vi-faq--after::after {
  content: "\\f1a6";
}

.vl-vi-fastback::before {
  content: "\\f1a7";
}

.vl-vi-fastback--after::after {
  content: "\\f1a7";
}

.vl-vi-fastforward::before {
  content: "\\f1a8";
}

.vl-vi-fastforward--after::after {
  content: "\\f1a8";
}

.vl-vi-fax::before {
  content: "\\f1a9";
}

.vl-vi-fax--after::after {
  content: "\\f1a9";
}

.vl-vi-field::before {
  content: "\\f1aa";
}

.vl-vi-field--after::after {
  content: "\\f1aa";
}

.vl-vi-file-audio::before {
  content: "\\f1ab";
}

.vl-vi-file-audio--after::after {
  content: "\\f1ab";
}

.vl-vi-file-copy::before {
  content: "\\f1ac";
}

.vl-vi-file-copy--after::after {
  content: "\\f1ac";
}

.vl-vi-file-download::before {
  content: "\\f1ad";
}

.vl-vi-file-download--after::after {
  content: "\\f1ad";
}

.vl-vi-file-edit::before {
  content: "\\f1ae";
}

.vl-vi-file-edit--after::after {
  content: "\\f1ae";
}

.vl-vi-file-image::before {
  content: "\\f1af";
}

.vl-vi-file-image--after::after {
  content: "\\f1af";
}

.vl-vi-file-new::before {
  content: "\\f1b0";
}

.vl-vi-file-new--after::after {
  content: "\\f1b0";
}

.vl-vi-file-office-doc::before {
  content: "\\f1b1";
}

.vl-vi-file-office-doc--after::after {
  content: "\\f1b1";
}

.vl-vi-file-office-pdf::before {
  content: "\\f1b2";
}

.vl-vi-file-office-pdf--after::after {
  content: "\\f1b2";
}

.vl-vi-file-office-ppt::before {
  content: "\\f1b3";
}

.vl-vi-file-office-ppt--after::after {
  content: "\\f1b3";
}

.vl-vi-file-office-xls::before {
  content: "\\f1b4";
}

.vl-vi-file-office-xls--after::after {
  content: "\\f1b4";
}

.vl-vi-file-swap::before {
  content: "\\f1b5";
}

.vl-vi-file-swap--after::after {
  content: "\\f1b5";
}

.vl-vi-file-tasks-check::before {
  content: "\\f1b6";
}

.vl-vi-file-tasks-check--after::after {
  content: "\\f1b6";
}

.vl-vi-file-upload::before {
  content: "\\f1b7";
}

.vl-vi-file-upload--after::after {
  content: "\\f1b7";
}

.vl-vi-file-video::before {
  content: "\\f1b8";
}

.vl-vi-file-video--after::after {
  content: "\\f1b8";
}

.vl-vi-file-zipped-new::before {
  content: "\\f1b9";
}

.vl-vi-file-zipped-new--after::after {
  content: "\\f1b9";
}

.vl-vi-file-zipped-vice::before {
  content: "\\f1ba";
}

.vl-vi-file-zipped-vice--after::after {
  content: "\\f1ba";
}

.vl-vi-file::before {
  content: "\\f1bb";
}

.vl-vi-file--after::after {
  content: "\\f1bb";
}

.vl-vi-files-coding::before {
  content: "\\f1bc";
}

.vl-vi-files-coding--after::after {
  content: "\\f1bc";
}

.vl-vi-film::before {
  content: "\\f1bd";
}

.vl-vi-film--after::after {
  content: "\\f1bd";
}

.vl-vi-fingerprint::before {
  content: "\\f1be";
}

.vl-vi-fingerprint--after::after {
  content: "\\f1be";
}

.vl-vi-flickr::before {
  content: "\\f1bf";
}

.vl-vi-flickr--after::after {
  content: "\\f1bf";
}

.vl-vi-focus::before {
  content: "\\f1c0";
}

.vl-vi-focus--after::after {
  content: "\\f1c0";
}

.vl-vi-folder::before {
  content: "\\f1c1";
}

.vl-vi-folder--after::after {
  content: "\\f1c1";
}

.vl-vi-font::before {
  content: "\\f1c2";
}

.vl-vi-font--after::after {
  content: "\\f1c2";
}

.vl-vi-food-apple::before {
  content: "\\f1c3";
}

.vl-vi-food-apple--after::after {
  content: "\\f1c3";
}

.vl-vi-food-grain::before {
  content: "\\f1c4";
}

.vl-vi-food-grain--after::after {
  content: "\\f1c4";
}

.vl-vi-gender-female-male::before {
  content: "\\f1c5";
}

.vl-vi-gender-female-male--after::after {
  content: "\\f1c5";
}

.vl-vi-gender-female::before {
  content: "\\f1c6";
}

.vl-vi-gender-female--after::after {
  content: "\\f1c6";
}

.vl-vi-gender-male::before {
  content: "\\f1c7";
}

.vl-vi-gender-male--after::after {
  content: "\\f1c7";
}

.vl-vi-gender-transgender::before {
  content: "\\f1c8";
}

.vl-vi-gender-transgender--after::after {
  content: "\\f1c8";
}

.vl-vi-globe-alt::before {
  content: "\\f1c9";
}

.vl-vi-globe-alt--after::after {
  content: "\\f1c9";
}

.vl-vi-globe::before {
  content: "\\f1ca";
}

.vl-vi-globe--after::after {
  content: "\\f1ca";
}

.vl-vi-google-play::before {
  content: "\\f1cb";
}

.vl-vi-google-play--after::after {
  content: "\\f1cb";
}

.vl-vi-googleplus::before {
  content: "\\f1cc";
}

.vl-vi-googleplus--after::after {
  content: "\\f1cc";
}

.vl-vi-graduate::before {
  content: "\\f1cd";
}

.vl-vi-graduate--after::after {
  content: "\\f1cd";
}

.vl-vi-graduation-hat::before {
  content: "\\f1ce";
}

.vl-vi-graduation-hat--after::after {
  content: "\\f1ce";
}

.vl-vi-hammer-anvil::before {
  content: "\\f1cf";
}

.vl-vi-hammer-anvil--after::after {
  content: "\\f1cf";
}

.vl-vi-hammer::before {
  content: "\\f1d0";
}

.vl-vi-hammer--after::after {
  content: "\\f1d0";
}

.vl-vi-hand-hint::before {
  content: "\\f1d1";
}

.vl-vi-hand-hint--after::after {
  content: "\\f1d1";
}

.vl-vi-harddisk::before {
  content: "\\f1d2";
}

.vl-vi-harddisk--after::after {
  content: "\\f1d2";
}

.vl-vi-headphone::before {
  content: "\\f1d3";
}

.vl-vi-headphone--after::after {
  content: "\\f1d3";
}

.vl-vi-health-first-aid-kit::before {
  content: "\\f1d4";
}

.vl-vi-health-first-aid-kit--after::after {
  content: "\\f1d4";
}

.vl-vi-health-heart-pulse::before {
  content: "\\f1d5";
}

.vl-vi-health-heart-pulse--after::after {
  content: "\\f1d5";
}

.vl-vi-health-hospital::before {
  content: "\\f1d6";
}

.vl-vi-health-hospital--after::after {
  content: "\\f1d6";
}

.vl-vi-hide::before {
  content: "\\f1d7";
}

.vl-vi-hide--after::after {
  content: "\\f1d7";
}

.vl-vi-hierarchy::before {
  content: "\\f1d8";
}

.vl-vi-hierarchy--after::after {
  content: "\\f1d8";
}

.vl-vi-hotel-bath-shower::before {
  content: "\\f1d9";
}

.vl-vi-hotel-bath-shower--after::after {
  content: "\\f1d9";
}

.vl-vi-hotel-bed::before {
  content: "\\f1da";
}

.vl-vi-hotel-bed--after::after {
  content: "\\f1da";
}

.vl-vi-hotel-fire-alarm::before {
  content: "\\f1db";
}

.vl-vi-hotel-fire-alarm--after::after {
  content: "\\f1db";
}

.vl-vi-hotel-shower::before {
  content: "\\f1dc";
}

.vl-vi-hotel-shower--after::after {
  content: "\\f1dc";
}

.vl-vi-hourglass::before {
  content: "\\f1dd";
}

.vl-vi-hourglass--after::after {
  content: "\\f1dd";
}

.vl-vi-id-card::before {
  content: "\\f1de";
}

.vl-vi-id-card--after::after {
  content: "\\f1de";
}

.vl-vi-id::before {
  content: "\\f1df";
}

.vl-vi-id--after::after {
  content: "\\f1df";
}

.vl-vi-images-copy::before {
  content: "\\f1e0";
}

.vl-vi-images-copy--after::after {
  content: "\\f1e0";
}

.vl-vi-images::before {
  content: "\\f1e1";
}

.vl-vi-images--after::after {
  content: "\\f1e1";
}

.vl-vi-inbox::before {
  content: "\\f1e2";
}

.vl-vi-inbox--after::after {
  content: "\\f1e2";
}

.vl-vi-indent-left::before {
  content: "\\f1e3";
}

.vl-vi-indent-left--after::after {
  content: "\\f1e3";
}

.vl-vi-indent-right::before {
  content: "\\f1e4";
}

.vl-vi-indent-right--after::after {
  content: "\\f1e4";
}

.vl-vi-info-circle::before {
  content: "\\f1e5";
}

.vl-vi-info-circle--after::after {
  content: "\\f1e5";
}

.vl-vi-info-filled::before {
  content: "\\f1e6";
}

.vl-vi-info-filled--after::after {
  content: "\\f1e6";
}

.vl-vi-info-naked::before {
  content: "\\f1e7";
}

.vl-vi-info-naked--after::after {
  content: "\\f1e7";
}

.vl-vi-info::before {
  content: "\\f1e8";
}

.vl-vi-info--after::after {
  content: "\\f1e8";
}

.vl-vi-instagram::before {
  content: "\\f1e9";
}

.vl-vi-instagram--after::after {
  content: "\\f1e9";
}

.vl-vi-ironing::before {
  content: "\\f1ea";
}

.vl-vi-ironing--after::after {
  content: "\\f1ea";
}

.vl-vi-italic::before {
  content: "\\f1eb";
}

.vl-vi-italic--after::after {
  content: "\\f1eb";
}

.vl-vi-jira::before {
  content: "\\f1ec";
}

.vl-vi-jira--after::after {
  content: "\\f1ec";
}

.vl-vi-key::before {
  content: "\\f1ed";
}

.vl-vi-key--after::after {
  content: "\\f1ed";
}

.vl-vi-keyboard::before {
  content: "\\f1ee";
}

.vl-vi-keyboard--after::after {
  content: "\\f1ee";
}

.vl-vi-laptop::before {
  content: "\\f1ef";
}

.vl-vi-laptop--after::after {
  content: "\\f1ef";
}

.vl-vi-leisure-ticket::before {
  content: "\\f1f0";
}

.vl-vi-leisure-ticket--after::after {
  content: "\\f1f0";
}

.vl-vi-lightbulb::before {
  content: "\\f1f1";
}

.vl-vi-lightbulb--after::after {
  content: "\\f1f1";
}

.vl-vi-link-broken::before {
  content: "\\f1f2";
}

.vl-vi-link-broken--after::after {
  content: "\\f1f2";
}

.vl-vi-link::before {
  content: "\\f1f3";
}

.vl-vi-link--after::after {
  content: "\\f1f3";
}

.vl-vi-linkedin::before {
  content: "\\f1f4";
}

.vl-vi-linkedin--after::after {
  content: "\\f1f4";
}

.vl-vi-list-add::before {
  content: "\\f1f5";
}

.vl-vi-list-add--after::after {
  content: "\\f1f5";
}

.vl-vi-list-bullets-alt::before {
  content: "\\f1f6";
}

.vl-vi-list-bullets-alt--after::after {
  content: "\\f1f6";
}

.vl-vi-list-bullets::before {
  content: "\\f1f7";
}

.vl-vi-list-bullets--after::after {
  content: "\\f1f7";
}

.vl-vi-list-numbers::before {
  content: "\\f1f8";
}

.vl-vi-list-numbers--after::after {
  content: "\\f1f8";
}

.vl-vi-list::before {
  content: "\\f1f9";
}

.vl-vi-list--after::after {
  content: "\\f1f9";
}

.vl-vi-loader::before {
  content: "\\f1fa";
}

.vl-vi-loader--after::after {
  content: "\\f1fa";
}

.vl-vi-location-direction-arrow::before {
  content: "\\f1fb";
}

.vl-vi-location-direction-arrow--after::after {
  content: "\\f1fb";
}

.vl-vi-location-gps::before {
  content: "\\f1fc";
}

.vl-vi-location-gps--after::after {
  content: "\\f1fc";
}

.vl-vi-location-map::before {
  content: "\\f1fd";
}

.vl-vi-location-map--after::after {
  content: "\\f1fd";
}

.vl-vi-location::before {
  content: "\\f1fe";
}

.vl-vi-location--after::after {
  content: "\\f1fe";
}

.vl-vi-lock-unlock::before {
  content: "\\f1ff";
}

.vl-vi-lock-unlock--after::after {
  content: "\\f1ff";
}

.vl-vi-lock::before {
  content: "\\f200";
}

.vl-vi-lock--after::after {
  content: "\\f200";
}

.vl-vi-login::before {
  content: "\\f201";
}

.vl-vi-login--after::after {
  content: "\\f201";
}

.vl-vi-logout::before {
  content: "\\f202";
}

.vl-vi-logout--after::after {
  content: "\\f202";
}

.vl-vi-long-arrow::before {
  content: "\\f203";
}

.vl-vi-long-arrow--after::after {
  content: "\\f203";
}

.vl-vi-magic-wand::before {
  content: "\\f204";
}

.vl-vi-magic-wand--after::after {
  content: "\\f204";
}

.vl-vi-magnifier::before {
  content: "\\f205";
}

.vl-vi-magnifier--after::after {
  content: "\\f205";
}

.vl-vi-mail::before {
  content: "\\f206";
}

.vl-vi-mail--after::after {
  content: "\\f206";
}

.vl-vi-market::before {
  content: "\\f207";
}

.vl-vi-market--after::after {
  content: "\\f207";
}

.vl-vi-menu::before {
  content: "\\f208";
}

.vl-vi-menu--after::after {
  content: "\\f208";
}

.vl-vi-messenger::before {
  content: "\\f209";
}

.vl-vi-messenger--after::after {
  content: "\\f209";
}

.vl-vi-microphone-off::before {
  content: "\\f20a";
}

.vl-vi-microphone-off--after::after {
  content: "\\f20a";
}

.vl-vi-microphone::before {
  content: "\\f20b";
}

.vl-vi-microphone--after::after {
  content: "\\f20b";
}

.vl-vi-milk-carton::before {
  content: "\\f20c";
}

.vl-vi-milk-carton--after::after {
  content: "\\f20c";
}

.vl-vi-minus-circle::before {
  content: "\\f20d";
}

.vl-vi-minus-circle--after::after {
  content: "\\f20d";
}

.vl-vi-minus::before {
  content: "\\f20e";
}

.vl-vi-minus--after::after {
  content: "\\f20e";
}

.vl-vi-mobile-phone::before {
  content: "\\f20f";
}

.vl-vi-mobile-phone--after::after {
  content: "\\f20f";
}

.vl-vi-money-note::before {
  content: "\\f210";
}

.vl-vi-money-note--after::after {
  content: "\\f210";
}

.vl-vi-move-down::before {
  content: "\\f211";
}

.vl-vi-move-down--after::after {
  content: "\\f211";
}

.vl-vi-move-left-right::before {
  content: "\\f212";
}

.vl-vi-move-left-right--after::after {
  content: "\\f212";
}

.vl-vi-move-up::before {
  content: "\\f213";
}

.vl-vi-move-up--after::after {
  content: "\\f213";
}

.vl-vi-moving-elevator::before {
  content: "\\f214";
}

.vl-vi-moving-elevator--after::after {
  content: "\\f214";
}

.vl-vi-music-note::before {
  content: "\\f215";
}

.vl-vi-music-note--after::after {
  content: "\\f215";
}

.vl-vi-nature-leaf::before {
  content: "\\f216";
}

.vl-vi-nature-leaf--after::after {
  content: "\\f216";
}

.vl-vi-nature-tree::before {
  content: "\\f217";
}

.vl-vi-nature-tree--after::after {
  content: "\\f217";
}

.vl-vi-nav-down-double::before {
  content: "\\f218";
}

.vl-vi-nav-down-double--after::after {
  content: "\\f218";
}

.vl-vi-nav-down-light::before {
  content: "\\f219";
}

.vl-vi-nav-down-light--after::after {
  content: "\\f219";
}

.vl-vi-nav-down::before {
  content: "\\f21a";
}

.vl-vi-nav-down--after::after {
  content: "\\f21a";
}

.vl-vi-nav-left-double::before {
  content: "\\f21b";
}

.vl-vi-nav-left-double--after::after {
  content: "\\f21b";
}

.vl-vi-nav-left-light::before {
  content: "\\f21c";
}

.vl-vi-nav-left-light--after::after {
  content: "\\f21c";
}

.vl-vi-nav-left::before {
  content: "\\f21d";
}

.vl-vi-nav-left--after::after {
  content: "\\f21d";
}

.vl-vi-nav-right-double::before {
  content: "\\f21e";
}

.vl-vi-nav-right-double--after::after {
  content: "\\f21e";
}

.vl-vi-nav-right-light::before {
  content: "\\f21f";
}

.vl-vi-nav-right-light--after::after {
  content: "\\f21f";
}

.vl-vi-nav-right::before {
  content: "\\f220";
}

.vl-vi-nav-right--after::after {
  content: "\\f220";
}

.vl-vi-nav-show-more-horizontal::before {
  content: "\\f221";
}

.vl-vi-nav-show-more-horizontal--after::after {
  content: "\\f221";
}

.vl-vi-nav-show-more-vertical::before {
  content: "\\f222";
}

.vl-vi-nav-show-more-vertical--after::after {
  content: "\\f222";
}

.vl-vi-nav-up-double::before {
  content: "\\f223";
}

.vl-vi-nav-up-double--after::after {
  content: "\\f223";
}

.vl-vi-nav-up-light::before {
  content: "\\f224";
}

.vl-vi-nav-up-light--after::after {
  content: "\\f224";
}

.vl-vi-nav-up::before {
  content: "\\f225";
}

.vl-vi-nav-up--after::after {
  content: "\\f225";
}

.vl-vi-news::before {
  content: "\\f226";
}

.vl-vi-news--after::after {
  content: "\\f226";
}

.vl-vi-newsletter::before {
  content: "\\f227";
}

.vl-vi-newsletter--after::after {
  content: "\\f227";
}

.vl-vi-newspaper::before {
  content: "\\f228";
}

.vl-vi-newspaper--after::after {
  content: "\\f228";
}

.vl-vi-next::before {
  content: "\\f229";
}

.vl-vi-next--after::after {
  content: "\\f229";
}

.vl-vi-organization-network::before {
  content: "\\f22a";
}

.vl-vi-organization-network--after::after {
  content: "\\f22a";
}

.vl-vi-other-annoyances-alt::before {
  content: "\\f22b";
}

.vl-vi-other-annoyances-alt--after::after {
  content: "\\f22b";
}

.vl-vi-other-annoyances::before {
  content: "\\f22c";
}

.vl-vi-other-annoyances--after::after {
  content: "\\f22c";
}

.vl-vi-paint-brush::before {
  content: "\\f22d";
}

.vl-vi-paint-brush--after::after {
  content: "\\f22d";
}

.vl-vi-paint-palette::before {
  content: "\\f22e";
}

.vl-vi-paint-palette--after::after {
  content: "\\f22e";
}

.vl-vi-paper::before {
  content: "\\f22f";
}

.vl-vi-paper--after::after {
  content: "\\f22f";
}

.vl-vi-paperclip::before {
  content: "\\f230";
}

.vl-vi-paperclip--after::after {
  content: "\\f230";
}

.vl-vi-paperplane::before {
  content: "\\f231";
}

.vl-vi-paperplane--after::after {
  content: "\\f231";
}

.vl-vi-paragraph::before {
  content: "\\f232";
}

.vl-vi-paragraph--after::after {
  content: "\\f232";
}

.vl-vi-pause::before {
  content: "\\f233";
}

.vl-vi-pause--after::after {
  content: "\\f233";
}

.vl-vi-pencil-ruler::before {
  content: "\\f234";
}

.vl-vi-pencil-ruler--after::after {
  content: "\\f234";
}

.vl-vi-pencil-write::before {
  content: "\\f235";
}

.vl-vi-pencil-write--after::after {
  content: "\\f235";
}

.vl-vi-pencil::before {
  content: "\\f236";
}

.vl-vi-pencil--after::after {
  content: "\\f236";
}

.vl-vi-pennants::before {
  content: "\\f237";
}

.vl-vi-pennants--after::after {
  content: "\\f237";
}

.vl-vi-phone-incoming::before {
  content: "\\f238";
}

.vl-vi-phone-incoming--after::after {
  content: "\\f238";
}

.vl-vi-phone-off::before {
  content: "\\f239";
}

.vl-vi-phone-off--after::after {
  content: "\\f239";
}

.vl-vi-phone-outgoing::before {
  content: "\\f23a";
}

.vl-vi-phone-outgoing--after::after {
  content: "\\f23a";
}

.vl-vi-phone-record::before {
  content: "\\f23b";
}

.vl-vi-phone-record--after::after {
  content: "\\f23b";
}

.vl-vi-phone-signal-low::before {
  content: "\\f23c";
}

.vl-vi-phone-signal-low--after::after {
  content: "\\f23c";
}

.vl-vi-phone-speaker::before {
  content: "\\f23d";
}

.vl-vi-phone-speaker--after::after {
  content: "\\f23d";
}

.vl-vi-phone::before {
  content: "\\f23e";
}

.vl-vi-phone--after::after {
  content: "\\f23e";
}

.vl-vi-pick-up::before {
  content: "\\f23f";
}

.vl-vi-pick-up--after::after {
  content: "\\f23f";
}

.vl-vi-pin-paper::before {
  content: "\\f240";
}

.vl-vi-pin-paper--after::after {
  content: "\\f240";
}

.vl-vi-pin::before {
  content: "\\f241";
}

.vl-vi-pin--after::after {
  content: "\\f241";
}

.vl-vi-pinterest::before {
  content: "\\f242";
}

.vl-vi-pinterest--after::after {
  content: "\\f242";
}

.vl-vi-places-factory::before {
  content: "\\f243";
}

.vl-vi-places-factory--after::after {
  content: "\\f243";
}

.vl-vi-places-home::before {
  content: "\\f244";
}

.vl-vi-places-home--after::after {
  content: "\\f244";
}

.vl-vi-play::before {
  content: "\\f245";
}

.vl-vi-play--after::after {
  content: "\\f245";
}

.vl-vi-playstreet::before {
  content: "\\f246";
}

.vl-vi-playstreet--after::after {
  content: "\\f246";
}

.vl-vi-plug::before {
  content: "\\f247";
}

.vl-vi-plug--after::after {
  content: "\\f247";
}

.vl-vi-plus-circle-filled::before {
  content: "\\f248";
}

.vl-vi-plus-circle-filled--after::after {
  content: "\\f248";
}

.vl-vi-plus-circle::before {
  content: "\\f249";
}

.vl-vi-plus-circle--after::after {
  content: "\\f249";
}

.vl-vi-plus-naked::before {
  content: "\\f24a";
}

.vl-vi-plus-naked--after::after {
  content: "\\f24a";
}

.vl-vi-plus::before {
  content: "\\f24b";
}

.vl-vi-plus--after::after {
  content: "\\f24b";
}

.vl-vi-power-button::before {
  content: "\\f24c";
}

.vl-vi-power-button--after::after {
  content: "\\f24c";
}

.vl-vi-printer-view::before {
  content: "\\f24d";
}

.vl-vi-printer-view--after::after {
  content: "\\f24d";
}

.vl-vi-printer::before {
  content: "\\f24e";
}

.vl-vi-printer--after::after {
  content: "\\f24e";
}

.vl-vi-profile-active::before {
  content: "\\f24f";
}

.vl-vi-profile-active--after::after {
  content: "\\f24f";
}

.vl-vi-programming-bug::before {
  content: "\\f250";
}

.vl-vi-programming-bug--after::after {
  content: "\\f250";
}

.vl-vi-programming-jigsaw::before {
  content: "\\f251";
}

.vl-vi-programming-jigsaw--after::after {
  content: "\\f251";
}

.vl-vi-publication::before {
  content: "\\f252";
}

.vl-vi-publication--after::after {
  content: "\\f252";
}

.vl-vi-question-mark-filled::before {
  content: "\\f253";
}

.vl-vi-question-mark-filled--after::after {
  content: "\\f253";
}

.vl-vi-question-mark-naked::before {
  content: "\\f254";
}

.vl-vi-question-mark-naked--after::after {
  content: "\\f254";
}

.vl-vi-question-mark-small::before {
  content: "\\f255";
}

.vl-vi-question-mark-small--after::after {
  content: "\\f255";
}

.vl-vi-question-mark::before {
  content: "\\f256";
}

.vl-vi-question-mark--after::after {
  content: "\\f256";
}

.vl-vi-question::before {
  content: "\\f257";
}

.vl-vi-question--after::after {
  content: "\\f257";
}

.vl-vi-recreation::before {
  content: "\\f258";
}

.vl-vi-recreation--after::after {
  content: "\\f258";
}

.vl-vi-reply-all::before {
  content: "\\f259";
}

.vl-vi-reply-all--after::after {
  content: "\\f259";
}

.vl-vi-reply::before {
  content: "\\f25a";
}

.vl-vi-reply--after::after {
  content: "\\f25a";
}

.vl-vi-rewards-certified-badge::before {
  content: "\\f25b";
}

.vl-vi-rewards-certified-badge--after::after {
  content: "\\f25b";
}

.vl-vi-rewards-gift::before {
  content: "\\f25c";
}

.vl-vi-rewards-gift--after::after {
  content: "\\f25c";
}

.vl-vi-road-block::before {
  content: "\\f25d";
}

.vl-vi-road-block--after::after {
  content: "\\f25d";
}

.vl-vi-road::before {
  content: "\\f25e";
}

.vl-vi-road--after::after {
  content: "\\f25e";
}

.vl-vi-romance-marriage-license::before {
  content: "\\f25f";
}

.vl-vi-romance-marriage-license--after::after {
  content: "\\f25f";
}

.vl-vi-ruler::before {
  content: "\\f260";
}

.vl-vi-ruler--after::after {
  content: "\\f260";
}

.vl-vi-safe::before {
  content: "\\f261";
}

.vl-vi-safe--after::after {
  content: "\\f261";
}

.vl-vi-save::before {
  content: "\\f262";
}

.vl-vi-save--after::after {
  content: "\\f262";
}

.vl-vi-scaffold::before {
  content: "\\f263";
}

.vl-vi-scaffold--after::after {
  content: "\\f263";
}

.vl-vi-scan::before {
  content: "\\f264";
}

.vl-vi-scan--after::after {
  content: "\\f264";
}

.vl-vi-scissors::before {
  content: "\\f265";
}

.vl-vi-scissors--after::after {
  content: "\\f265";
}

.vl-vi-search::before {
  content: "\\f266";
}

.vl-vi-search--after::after {
  content: "\\f266";
}

.vl-vi-server::before {
  content: "\\f267";
}

.vl-vi-server--after::after {
  content: "\\f267";
}

.vl-vi-settings::before {
  content: "\\f268";
}

.vl-vi-settings--after::after {
  content: "\\f268";
}

.vl-vi-share-megaphone::before {
  content: "\\f269";
}

.vl-vi-share-megaphone--after::after {
  content: "\\f269";
}

.vl-vi-share-rss-feed::before {
  content: "\\f26a";
}

.vl-vi-share-rss-feed--after::after {
  content: "\\f26a";
}

.vl-vi-share::before {
  content: "\\f26b";
}

.vl-vi-share--after::after {
  content: "\\f26b";
}

.vl-vi-shipping-truck::before {
  content: "\\f26c";
}

.vl-vi-shipping-truck--after::after {
  content: "\\f26c";
}

.vl-vi-shopping-basket-add::before {
  content: "\\f26d";
}

.vl-vi-shopping-basket-add--after::after {
  content: "\\f26d";
}

.vl-vi-shopping-basket-subtract::before {
  content: "\\f26e";
}

.vl-vi-shopping-basket-subtract--after::after {
  content: "\\f26e";
}

.vl-vi-shopping-basket::before {
  content: "\\f26f";
}

.vl-vi-shopping-basket--after::after {
  content: "\\f26f";
}

.vl-vi-shopping-cart::before {
  content: "\\f270";
}

.vl-vi-shopping-cart--after::after {
  content: "\\f270";
}

.vl-vi-shopping::before {
  content: "\\f271";
}

.vl-vi-shopping--after::after {
  content: "\\f271";
}

.vl-vi-shrink::before {
  content: "\\f272";
}

.vl-vi-shrink--after::after {
  content: "\\f272";
}

.vl-vi-sign-disable::before {
  content: "\\f273";
}

.vl-vi-sign-disable--after::after {
  content: "\\f273";
}

.vl-vi-sign-recycle::before {
  content: "\\f274";
}

.vl-vi-sign-recycle--after::after {
  content: "\\f274";
}

.vl-vi-sitemap::before {
  content: "\\f275";
}

.vl-vi-sitemap--after::after {
  content: "\\f275";
}

.vl-vi-skype::before {
  content: "\\f276";
}

.vl-vi-skype--after::after {
  content: "\\f276";
}

.vl-vi-smiley-poker-face::before {
  content: "\\f277";
}

.vl-vi-smiley-poker-face--after::after {
  content: "\\f277";
}

.vl-vi-smiley-smile::before {
  content: "\\f278";
}

.vl-vi-smiley-smile--after::after {
  content: "\\f278";
}

.vl-vi-snapchat::before {
  content: "\\f279";
}

.vl-vi-snapchat--after::after {
  content: "\\f279";
}

.vl-vi-snippet::before {
  content: "\\f27a";
}

.vl-vi-snippet--after::after {
  content: "\\f27a";
}

.vl-vi-sort::before {
  content: "\\f27b";
}

.vl-vi-sort--after::after {
  content: "\\f27b";
}

.vl-vi-speaker-volume-decrease::before {
  content: "\\f27c";
}

.vl-vi-speaker-volume-decrease--after::after {
  content: "\\f27c";
}

.vl-vi-speaker-volume-high::before {
  content: "\\f27d";
}

.vl-vi-speaker-volume-high--after::after {
  content: "\\f27d";
}

.vl-vi-speaker-volume-increase::before {
  content: "\\f27e";
}

.vl-vi-speaker-volume-increase--after::after {
  content: "\\f27e";
}

.vl-vi-speaker-volume-low::before {
  content: "\\f27f";
}

.vl-vi-speaker-volume-low--after::after {
  content: "\\f27f";
}

.vl-vi-speaker-volume-medium::before {
  content: "\\f280";
}

.vl-vi-speaker-volume-medium--after::after {
  content: "\\f280";
}

.vl-vi-speaker-volume-off::before {
  content: "\\f281";
}

.vl-vi-speaker-volume-off--after::after {
  content: "\\f281";
}

.vl-vi-sports-competition::before {
  content: "\\f282";
}

.vl-vi-sports-competition--after::after {
  content: "\\f282";
}

.vl-vi-spotify::before {
  content: "\\f283";
}

.vl-vi-spotify--after::after {
  content: "\\f283";
}

.vl-vi-stop::before {
  content: "\\f284";
}

.vl-vi-stop--after::after {
  content: "\\f284";
}

.vl-vi-subtract-filled::before {
  content: "\\f285";
}

.vl-vi-subtract-filled--after::after {
  content: "\\f285";
}

.vl-vi-subtract-naked::before {
  content: "\\f286";
}

.vl-vi-subtract-naked--after::after {
  content: "\\f286";
}

.vl-vi-subtract::before {
  content: "\\f287";
}

.vl-vi-subtract--after::after {
  content: "\\f287";
}

.vl-vi-subway::before {
  content: "\\f288";
}

.vl-vi-subway--after::after {
  content: "\\f288";
}

.vl-vi-suitcase::before {
  content: "\\f289";
}

.vl-vi-suitcase--after::after {
  content: "\\f289";
}

.vl-vi-switches::before {
  content: "\\f28a";
}

.vl-vi-switches--after::after {
  content: "\\f28a";
}

.vl-vi-symbol-wifi-check::before {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-check--after::after {
  content: "\\f28b";
}

.vl-vi-symbol-wifi-close::before {
  content: "\\f28c";
}

.vl-vi-symbol-wifi-close--after::after {
  content: "\\f28c";
}

.vl-vi-symbol-wifi::before {
  content: "\\f28d";
}

.vl-vi-symbol-wifi--after::after {
  content: "\\f28d";
}

.vl-vi-synchronize-timeout::before {
  content: "\\f28e";
}

.vl-vi-synchronize-timeout--after::after {
  content: "\\f28e";
}

.vl-vi-synchronize::before {
  content: "\\f28f";
}

.vl-vi-synchronize--after::after {
  content: "\\f28f";
}

.vl-vi-t-shirt::before {
  content: "\\f290";
}

.vl-vi-t-shirt--after::after {
  content: "\\f290";
}

.vl-vi-tablet::before {
  content: "\\f291";
}

.vl-vi-tablet--after::after {
  content: "\\f291";
}

.vl-vi-tag-add::before {
  content: "\\f292";
}

.vl-vi-tag-add--after::after {
  content: "\\f292";
}

.vl-vi-tag-check::before {
  content: "\\f293";
}

.vl-vi-tag-check--after::after {
  content: "\\f293";
}

.vl-vi-tag-close::before {
  content: "\\f294";
}

.vl-vi-tag-close--after::after {
  content: "\\f294";
}

.vl-vi-tag-double::before {
  content: "\\f295";
}

.vl-vi-tag-double--after::after {
  content: "\\f295";
}

.vl-vi-tag-edit::before {
  content: "\\f296";
}

.vl-vi-tag-edit--after::after {
  content: "\\f296";
}

.vl-vi-tag-subtract::before {
  content: "\\f297";
}

.vl-vi-tag-subtract--after::after {
  content: "\\f297";
}

.vl-vi-tag-view::before {
  content: "\\f298";
}

.vl-vi-tag-view--after::after {
  content: "\\f298";
}

.vl-vi-tag::before {
  content: "\\f299";
}

.vl-vi-tag--after::after {
  content: "\\f299";
}

.vl-vi-taxi::before {
  content: "\\f29a";
}

.vl-vi-taxi--after::after {
  content: "\\f29a";
}

.vl-vi-television::before {
  content: "\\f29b";
}

.vl-vi-television--after::after {
  content: "\\f29b";
}

.vl-vi-terrace::before {
  content: "\\f29c";
}

.vl-vi-terrace--after::after {
  content: "\\f29c";
}

.vl-vi-text-cursor::before {
  content: "\\f29d";
}

.vl-vi-text-cursor--after::after {
  content: "\\f29d";
}

.vl-vi-text-eraser::before {
  content: "\\f29e";
}

.vl-vi-text-eraser--after::after {
  content: "\\f29e";
}

.vl-vi-text-redo::before {
  content: "\\f29f";
}

.vl-vi-text-redo--after::after {
  content: "\\f29f";
}

.vl-vi-text-undo::before {
  content: "\\f2a0";
}

.vl-vi-text-undo--after::after {
  content: "\\f2a0";
}

.vl-vi-timeline::before {
  content: "\\f2a1";
}

.vl-vi-timeline--after::after {
  content: "\\f2a1";
}

.vl-vi-tint::before {
  content: "\\f2a2";
}

.vl-vi-tint--after::after {
  content: "\\f2a2";
}

.vl-vi-train::before {
  content: "\\f2a3";
}

.vl-vi-train--after::after {
  content: "\\f2a3";
}

.vl-vi-trash::before {
  content: "\\f2a4";
}

.vl-vi-trash--after::after {
  content: "\\f2a4";
}

.vl-vi-trophy::before {
  content: "\\f2a5";
}

.vl-vi-trophy--after::after {
  content: "\\f2a5";
}

.vl-vi-twitter::before {
  content: "\\f2a6";
}

.vl-vi-twitter--after::after {
  content: "\\f2a6";
}

.vl-vi-underline::before {
  content: "\\f2a7";
}

.vl-vi-underline--after::after {
  content: "\\f2a7";
}

.vl-vi-university::before {
  content: "\\f2a8";
}

.vl-vi-university--after::after {
  content: "\\f2a8";
}

.vl-vi-up-down-arrows::before {
  content: "\\f2a9";
}

.vl-vi-up-down-arrows--after::after {
  content: "\\f2a9";
}

.vl-vi-upload-harddisk::before {
  content: "\\f2aa";
}

.vl-vi-upload-harddisk--after::after {
  content: "\\f2aa";
}

.vl-vi-usb::before {
  content: "\\f2ab";
}

.vl-vi-usb--after::after {
  content: "\\f2ab";
}

.vl-vi-user-alt::before {
  content: "\\f2ac";
}

.vl-vi-user-alt--after::after {
  content: "\\f2ac";
}

.vl-vi-user-box::before {
  content: "\\f2ad";
}

.vl-vi-user-box--after::after {
  content: "\\f2ad";
}

.vl-vi-user-download::before {
  content: "\\f2ae";
}

.vl-vi-user-download--after::after {
  content: "\\f2ae";
}

.vl-vi-user-email::before {
  content: "\\f2af";
}

.vl-vi-user-email--after::after {
  content: "\\f2af";
}

.vl-vi-user-female::before {
  content: "\\f2b0";
}

.vl-vi-user-female--after::after {
  content: "\\f2b0";
}

.vl-vi-user-group::before {
  content: "\\f2b1";
}

.vl-vi-user-group--after::after {
  content: "\\f2b1";
}

.vl-vi-user-male::before {
  content: "\\f2b2";
}

.vl-vi-user-male--after::after {
  content: "\\f2b2";
}

.vl-vi-user-reception::before {
  content: "\\f2b3";
}

.vl-vi-user-reception--after::after {
  content: "\\f2b3";
}

.vl-vi-user-redirect::before {
  content: "\\f2b4";
}

.vl-vi-user-redirect--after::after {
  content: "\\f2b4";
}

.vl-vi-user-remove::before {
  content: "\\f2b5";
}

.vl-vi-user-remove--after::after {
  content: "\\f2b5";
}

.vl-vi-user-setting::before {
  content: "\\f2b6";
}

.vl-vi-user-setting--after::after {
  content: "\\f2b6";
}

.vl-vi-user-signup::before {
  content: "\\f2b7";
}

.vl-vi-user-signup--after::after {
  content: "\\f2b7";
}

.vl-vi-user::before {
  content: "\\f2b8";
}

.vl-vi-user--after::after {
  content: "\\f2b8";
}

.vl-vi-vaccum-cleaner::before {
  content: "\\f2b9";
}

.vl-vi-vaccum-cleaner--after::after {
  content: "\\f2b9";
}

.vl-vi-video-subtitle::before {
  content: "\\f2ba";
}

.vl-vi-video-subtitle--after::after {
  content: "\\f2ba";
}

.vl-vi-view-add::before {
  content: "\\f2bb";
}

.vl-vi-view-add--after::after {
  content: "\\f2bb";
}

.vl-vi-view-hide::before {
  content: "\\f2bc";
}

.vl-vi-view-hide--after::after {
  content: "\\f2bc";
}

.vl-vi-vlaanderen::before {
  content: "\\f2bd";
}

.vl-vi-vlaanderen--after::after {
  content: "\\f2bd";
}

.vl-vi-vote-flag::before {
  content: "\\f2be";
}

.vl-vi-vote-flag--after::after {
  content: "\\f2be";
}

.vl-vi-vote-heart::before {
  content: "\\f2bf";
}

.vl-vi-vote-heart--after::after {
  content: "\\f2bf";
}

.vl-vi-vote-star-filled::before {
  content: "\\f2c0";
}

.vl-vi-vote-star-filled--after::after {
  content: "\\f2c0";
}

.vl-vi-vote-star::before {
  content: "\\f2c1";
}

.vl-vi-vote-star--after::after {
  content: "\\f2c1";
}

.vl-vi-vote-thumbs-down::before {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-down--after::after {
  content: "\\f2c2";
}

.vl-vi-vote-thumbs-up::before {
  content: "\\f2c3";
}

.vl-vi-vote-thumbs-up--after::after {
  content: "\\f2c3";
}

.vl-vi-voucher-check::before {
  content: "\\f2c4";
}

.vl-vi-voucher-check--after::after {
  content: "\\f2c4";
}

.vl-vi-voucher-download::before {
  content: "\\f2c5";
}

.vl-vi-voucher-download--after::after {
  content: "\\f2c5";
}

.vl-vi-voucher-scissors::before {
  content: "\\f2c6";
}

.vl-vi-voucher-scissors--after::after {
  content: "\\f2c6";
}

.vl-vi-vouchers-list::before {
  content: "\\f2c7";
}

.vl-vi-vouchers-list--after::after {
  content: "\\f2c7";
}

.vl-vi-wallet::before {
  content: "\\f2c8";
}

.vl-vi-wallet--after::after {
  content: "\\f2c8";
}

.vl-vi-warning::before {
  content: "\\f2c9";
}

.vl-vi-warning--after::after {
  content: "\\f2c9";
}

.vl-vi-whatsapp::before {
  content: "\\f2ca";
}

.vl-vi-whatsapp--after::after {
  content: "\\f2ca";
}

.vl-vi-whiskey-bottle-glass::before {
  content: "\\f2cb";
}

.vl-vi-whiskey-bottle-glass--after::after {
  content: "\\f2cb";
}

.vl-vi-window-forward::before {
  content: "\\f2cc";
}

.vl-vi-window-forward--after::after {
  content: "\\f2cc";
}

.vl-vi-wrench::before {
  content: "\\f2cd";
}

.vl-vi-wrench--after::after {
  content: "\\f2cd";
}

.vl-vi-www::before {
  content: "\\f2ce";
}

.vl-vi-www--after::after {
  content: "\\f2ce";
}

.vl-vi-x::before {
  content: "\\f2cf";
}

.vl-vi-x--after::after {
  content: "\\f2cf";
}

.vl-vi-youtube::before {
  content: "\\f2d0";
}

.vl-vi-youtube--after::after {
  content: "\\f2d0";
}

.vl-vi-zoom-in::before {
  content: "\\f2d1";
}

.vl-vi-zoom-in--after::after {
  content: "\\f2d1";
}

.vl-vi-zoom-out::before {
  content: "\\f2d2";
}

.vl-vi-zoom-out--after::after {
  content: "\\f2d2";
}

.vl-pill {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  background-color: #fff;
  font-size: 1.4rem;
  font-weight: 500;
  color: #687483;
  text-decoration: none;
  vertical-align: middle;
  border-radius: 0.3rem;
  border: 0.1rem solid #8695a8;
  transition: color 0.2s, background-color 0.2s, box-shadow 0.2s;
  padding: 0 1.4rem;
  line-height: calc(2.4rem - 0.2rem);
  min-width: 0;
}
.vl-pill__text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}
.vl-pill__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #05c;
  width: 2.4rem;
  height: 2.4rem;
  border: 0.1rem solid #8695a8;
  text-decoration: none;
  margin-left: 1.4rem;
  padding: 0;
  border-radius: 0 0.3rem 0.3rem 0;
  transition: color 0.2s, background-color 0.2s, box-shadow 0.2s;
  margin-top: -0.1rem;
  margin-right: -0.1rem;
  margin-bottom: -0.1rem;
  min-width: 2.4rem;
}
.vl-pill__close:hover:not([disabled]) {
  color: #003bb0;
  box-shadow: inset 0 0 0 0.1rem #05c;
  border: #05c 0.1rem solid;
  background-color: #e6eefa;
}
.vl-pill__close:focus {
  outline: transparent solid 0.2rem;
  border: #05c 0.1rem solid;
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65), inset 0 0 0 0.1rem #05c;
}
[dir=rtl] .vl-pill__close {
  border-left: 0;
  border-right: #8695a8 0.1rem solid;
}
.is-disabled .vl-pill__close, .vl-pill__close[disabled] {
  color: #687483;
  cursor: default;
}
.vl-pill__close__icon {
  line-height: 0;
}
.vl-pill__close__icon::before, .vl-pill__close__icon::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
}
.vl-pill__close__icon::before {
  content: "\\f162";
}
.vl-pill__close__icon::before {
  display: inline-block;
  font-size: 0.8rem;
  text-indent: 0;
  line-height: 1;
  font-weight: bold;
}
.vl-pill--success {
  background-color: #e6f5ed;
  border-color: #009e47;
  color: #007a37;
}
.vl-pill--warning {
  background-color: #fff6e7;
  border-color: #ffA10a;
  color: #9f5804;
}
.vl-pill--error {
  background-color: #fbebec;
  border-color: #d2373c;
  color: #aa2729;
}
.vl-pill--disabled:not(.vl-pill--checkable):not(.vl-pill--closable) {
  background-color: #cbd2d9;
}
.vl-pill--closable {
  padding-right: 0;
}
.vl-pill--closable.vl-pill--disabled .vl-pill__close {
  background-color: #cbd2d9;
}
.vl-pill--clickable:not(.vl-pill--disabled) {
  color: #05c;
}
.vl-pill--clickable:not(.vl-pill--disabled):hover {
  background-color: #e6eefa;
  color: #003bb0;
  border-color: #05c;
  box-shadow: inset 0 0 0 0.1rem #05c;
}
.vl-pill--clickable:not(.vl-pill--disabled):focus {
  outline: transparent solid 0.2rem;
  border-color: #05c;
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65), inset 0 0 0 0.1rem #05c;
}
.vl-pill--checkable {
  position: relative;
  padding-left: 3.6rem;
  margin-bottom: 0.3rem;
}
.vl-pill--checkable:not(.vl-pill--disabled) {
  cursor: pointer;
  color: #05c;
}
.vl-pill--checkable:not(.vl-pill--disabled):hover {
  box-shadow: inset 0 0 0 0.1rem #05c;
  border: #05c 0.1rem solid;
  background-color: #e6eefa;
}
.vl-pill--checkable__checkbox {
  position: absolute;
  overflow: hidden;
  clip: rect(0 0 0 0);
  width: 0.1rem;
  height: 0.1rem;
  padding: 0;
  margin: -0.1rem;
}
.vl-pill--checkable__checkbox[disabled] + span {
  background-color: #cbd2d9;
  color: #687483;
}
.vl-pill--checkable__checkbox:not([disabled]):focus + span {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65), inset 0 0 0 0.1rem #05c;
  border: #05c 0.1rem solid;
}
.vl-pill--checkable__checkbox:not([disabled]):active + span {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65), inset 0 0 0 0.1rem #05c;
  border: #05c 0.1rem solid;
}
.vl-pill--checkable__checkbox:not([disabled]):checked + span {
  background: #05c;
}
.vl-pill--checkable__checkbox:not([disabled]):checked + span::before {
  transform: translateZ(0) translate(-50%, -50%) scale(1);
}
.vl-pill--checkable__checkbox + span {
  position: absolute;
  display: inline-block;
  background: #fff;
  width: 2.4rem;
  height: 2.4rem;
  cursor: pointer;
  overflow: hidden;
  white-space: nowrap;
  border-top-left-radius: 0.3rem;
  border-bottom-left-radius: 0.3rem;
  transition: background-color 0.2s, box-shadow 0.2s;
  margin: 0 1.4rem 0 0;
  left: -0.1rem;
  top: -0.1rem;
  border: 0.1rem solid #8695a8;
}
.vl-pill--checkable__checkbox + span::before, .vl-pill--checkable__checkbox + span::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
}
.vl-pill--checkable__checkbox + span::before {
  content: "\\f15c";
}
.vl-pill--checkable__checkbox + span::before {
  position: absolute;
  display: block;
  font-size: 0.8rem;
  color: #fff;
  line-height: 1;
  text-align: center;
  transition: all 0.3s cubic-bezier(1, 0.1, 0, 0.9) 0.1s, background-color 0.2, box-shadow 0.2s;
  transform: translateZ(0) translate(-50%, -50%) scale(0);
  top: 50%;
  left: 50%;
}
.vl-pill--checkable__checkbox[disabled] + span {
  cursor: auto;
}
`,kr=Qs;var Vs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-pill-input__inner {
  display: inline-block;
  width: 100%;
  max-width: 100%;
  height: auto;
  min-height: 3.5rem;
  padding: 0 0.5rem;
  line-height: calc(3.5rem - 0.3rem);
  border: 1px solid #8695a8;
  border-radius: 0.3rem;
  color: #666;
  font-family: "Flanders Art Sans", sans-serif;
  font-size: 1.6rem;
  overflow: hidden;
  vertical-align: top;
}
.vl-pill-input__inner .vl-pill__input {
  border: 0;
  outline: 0;
  background: transparent;
  max-width: 100%;
  font-family: "Flanders Art Sans", sans-serif;
  font-size: 1.6rem;
  transform: translateY(1px);
}
.vl-pill-input__inner .vl-pill__input.is-hidden {
  display: none;
}
.is-disabled .vl-pill-input__inner {
  background-color: #f3f5f6;
  border-color: #8695a8;
  pointer-events: none;
}
.is-focused .vl-pill-input__inner {
  box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
  outline: transparent solid 0.2rem;
}
@supports (outline-offset: 2px) {
  .is-focused .vl-pill-input__inner {
    box-shadow: none;
    outline: 3px solid rgba(0, 85, 204, 0.65);
    outline-offset: 2px;
  }
}
[dir=rtl] .vl-pill-input__inner {
  padding: 0 1rem 0 6rem;
}

.vl-pill-input__list {
  line-height: 1;
}

.vl-pill-input__list--multiple {
  display: inline;
}
.vl-pill-input__list--multiple .vl-pill {
  vertical-align: middle;
  word-break: break-all;
  margin-right: 0.5rem;
}
.vl-pill-input__list--multiple .vl-pill[data-deletable] {
  padding-right: 0;
}
[dir=rtl] .vl-pill-input__list--multiple .vl-pill[data-deletable] {
  padding-right: 0.7rem;
  padding-left: 0;
}
[dir=rtl] .vl-pill-input__list--multiple .vl-pill {
  margin: 0.3rem 0 0 0.5rem;
}
`,Sr=Vs;var Ys=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

@keyframes slideIn {
  0% {
    display: none;
  }
  1% {
    display: block;
    opacity: 0;
  }
  100% {
    opacity: 1;
    transform: translateY(0%);
  }
}
@keyframes slideOut {
  0% {
    transform: translateY(0%);
    opacity: 1;
    display: block;
  }
  99% {
    opacity: 0;
    transform: translateY(120%);
  }
  100% {
    display: none;
  }
}
.vl-popover {
  display: inline-block;
  position: relative;
}
.vl-popover .vl-popover__arrow {
  display: none;
  position: absolute;
  right: 0.5rem;
  bottom: -1.1rem;
  border: 0.9rem solid transparent;
  border-bottom-color: #cfd5dd;
  border-top-width: 0;
  z-index: 99999;
}
.vl-popover .vl-popover__arrow::before {
  content: "";
  position: absolute;
  border: 0.9rem solid transparent;
  border-bottom-color: #fff;
  border-top-width: 0;
  transform: translate(-50%, 1px);
}
@media screen and (max-width: 767px) {
  .vl-popover .vl-popover__arrow {
    display: none;
  }
}
.vl-popover--static {
  position: static;
}
.vl-popover--static .vl-popover__arrow {
  position: relative;
}
.vl-popover--align-left .vl-popover__arrow {
  left: 0.4rem;
  right: auto;
}
.vl-popover--align-center .vl-popover__arrow {
  left: 50%;
  transform: translateX(-50%);
  right: auto;
  margin: auto;
}
.vl-popover--align-top .vl-popover__arrow {
  top: -1rem;
  bottom: auto;
  transform: scale(-1);
}
.vl-popover .vl-popover__toggle {
  border-radius: 0;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  background-color: transparent;
  padding: 0;
  text-decoration: none;
  display: inline-block;
  font-size: 1.6rem;
  font-family: "Flanders Art Sans", sans-serif;
}
.vl-popover .vl-popover__toggle .vl-vi-arrow {
  transition: cubic-bezier(1, 0.1, 0, 0.9) 0.2s transform;
}
.vl-popover .vl-popover__toggle .vl-popover__toggle-icon {
  margin-left: 0.8rem;
}
.vl-popover .vl-popover__toggle .vl-badge {
  margin-top: 0.5rem;
}
.vl-popover.js-vl-popover--open .vl-popover__arrow {
  display: block;
}
@media screen and (max-width: 767px) {
  .vl-popover.js-vl-popover--open .vl-popover__arrow {
    display: none;
  }
}
@media screen and (max-width: 767px) {
  .vl-popover.js-vl-popover--open .vl-popover__content {
    display: block;
    opacity: 0;
    animation: slideIn 0.5s cubic-bezier(1, 0.1, 0, 0.9);
    animation-fill-mode: forwards;
  }
}
@media screen and (min-width: 767px) {
  .vl-popover.js-vl-popover--open .vl-popover__content {
    visibility: visible;
    opacity: 1;
  }
}
.vl-popover.js-vl-popover--open .vl-vi-arrow {
  transform: rotate(-180deg);
}
@media screen and (max-width: 767px) {
  .vl-popover.js-vl-popover--closing .vl-popover__content {
    will-change: transform;
    display: block;
    animation: slideOut 0.5s cubic-bezier(1, 0.1, 0, 0.9);
    animation-fill-mode: forwards;
  }
}
.vl-popover--closable .vl-popover__close-btn {
  display: inline-flex;
}
.vl-popover--closable .vl-popover__close-btn:hover {
  color: #05c;
}
.vl-popover--closable .vl-popover__close-btn:focus {
  color: #004099;
}
@media screen and (min-width: 767px) {
  .vl-popover--closable .vl-popover__close-btn {
    padding: 1.5rem;
    right: 0;
    width: auto;
  }
  .vl-popover--closable .vl-popover__close-btn .vl-button__icon {
    margin: 0;
  }
}

.vl-popover__close-btn {
  display: none;
  position: absolute;
  right: 0.5rem;
  top: 0;
  font-size: 1.4rem;
}
@media screen and (max-width: 767px) {
  .vl-popover__close-btn {
    display: inline-flex;
    top: -4.5rem;
  }
}

.vl-backdrop {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 10008;
  background-color: rgba(232, 235, 238, 0.95);
  opacity: 0.95;
  opacity: 0;
  z-index: -1;
  transition: cubic-bezier(1, 0.1, 0, 0.9) 0.4s opacity, cubic-bezier(1, 0.1, 0, 0.9) 0.4s z-index;
  will-change: opacity;
}
@media screen and (max-width: 767px) {
  .vl-backdrop--active {
    opacity: 1;
    z-index: 10008;
  }
}

.vl-popover__content-overflow {
  max-height: 30rem;
  overflow-y: auto;
  padding: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-popover__content-overflow {
    max-height: 65vh;
  }
}
@media screen and (min-width: 767px) {
  .vl-popover--closable .vl-popover__content-overflow {
    padding-right: 5rem;
  }
}

.vl-popover__content {
  background-color: #fff;
  box-shadow: 0 0 2.1rem 0 rgba(0, 0, 0, 0.1);
  width: 23rem;
  min-width: 23rem;
  max-width: 90vw;
  z-index: 10003;
  border: 0.1rem solid #cfd5dd;
}
@media screen and (max-width: 767px) {
  .vl-popover__content {
    width: 100%;
    max-width: 100%;
    margin: 0;
    position: fixed;
    bottom: 0;
    left: 0;
    top: auto;
    display: none;
    z-index: 10009;
    transform: translateY(120%);
  }
}
@media screen and (min-width: 767px) {
  .vl-popover__content {
    visibility: hidden;
    opacity: 0;
    margin: 0;
    margin-top: 0.3rem;
  }
}
@media screen and (min-width: 767px) {
  .vl-popover--large .vl-popover__content {
    width: 45rem;
  }
}

.vl-popover .vl-link-list,
.vl-popover__link-list {
  padding: 0;
}
.vl-popover .vl-link-list li,
.vl-popover .vl-link-list .vl-link-list__item,
.vl-popover__link-list li,
.vl-popover__link-list .vl-link-list__item {
  padding: 0.6rem 0;
}
.vl-popover .vl-link-list li:first-child,
.vl-popover .vl-link-list .vl-link-list__item:first-child,
.vl-popover__link-list li:first-child,
.vl-popover__link-list .vl-link-list__item:first-child {
  padding-top: 0;
}
.vl-popover--closable .vl-popover .vl-link-list li:first-child,
.vl-popover--closable .vl-popover .vl-link-list .vl-link-list__item:first-child,
.vl-popover--closable .vl-popover__link-list li:first-child,
.vl-popover--closable .vl-popover__link-list .vl-link-list__item:first-child {
  max-width: calc(100% - 4.5rem);
}
.vl-popover .vl-link-list li:last-of-type,
.vl-popover .vl-link-list .vl-link-list__item:last-of-type,
.vl-popover__link-list li:last-of-type,
.vl-popover__link-list .vl-link-list__item:last-of-type {
  padding-bottom: 0;
  margin-bottom: 0;
}
.vl-popover .vl-link-list li.vl-popover__link-list__separator,
.vl-popover .vl-link-list .vl-link-list__item.vl-popover__link-list__separator,
.vl-popover__link-list li.vl-popover__link-list__separator,
.vl-popover__link-list .vl-link-list__item.vl-popover__link-list__separator {
  height: 0.1rem;
  background: #cfd5dd;
  padding: 0;
  margin: 0.5rem 0;
}
.vl-popover .vl-link-list--bordered .vl-popover .vl-link-list__item:not(:last-of-type) .vl-link,
.vl-popover .vl-link-list--bordered .vl-popover__link-list__item:not(:last-of-type) .vl-link,
.vl-popover__link-list--bordered .vl-popover .vl-link-list__item:not(:last-of-type) .vl-link,
.vl-popover__link-list--bordered .vl-popover__link-list__item:not(:last-of-type) .vl-link {
  position: relative;
}
`,Mr=Ys;var Hs=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-spotlight {
  display: block;
  text-decoration: none;
  position: relative;
  padding: 2rem 0rem;
}
.vl-spotlight::before {
  display: block;
  content: "";
  height: 0.2rem;
  left: 0;
  right: 0;
  position: absolute;
  top: 0;
  background-color: #cbd2da;
  z-index: 3;
}
.vl-spotlight.vl-spotlight--alt-focus .vl-spotlight__link-wrapper {
  box-shadow: none;
  text-decoration: none;
}
.vl-spotlight--link::before {
  background-color: #05c;
}
.vl-spotlight--alt {
  background-color: #f7f9fc;
  padding: 2rem;
}
.vl-spotlight--alt.vl-spotlight--no-border {
  padding: 2rem;
}
.vl-spotlight--alt.vl-spotlight--no-border.vl-spotlight--image {
  padding-top: 0;
}
.vl-region--alt .vl-spotlight--alt {
  background-color: #fff;
}
.vl-spotlight--image-icon::before {
  top: 85px;
  z-index: 0;
}
@media screen and (max-width: 500px) {
  .vl-spotlight--image-icon::before {
    top: 60px;
  }
}
.vl-spotlight--image-icon .vl-spotlight__image--icon {
  margin-bottom: 2rem;
  padding-top: 0;
}
.vl-spotlight--image-icon .vl-spotlight__image--icon .vl-badge {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}
@media screen and (max-width: 500px) {
  .vl-spotlight--image-icon .vl-spotlight__image--icon {
    margin-bottom: 1rem;
  }
  .vl-spotlight--image-icon .vl-spotlight__image--icon .vl-badge {
    width: 75px;
    height: 75px;
  }
}
.vl-spotlight--horizontal .vl-spotlight__main {
  display: flex;
  align-items: center;
}
.vl-spotlight--horizontal .vl-spotlight__container {
  flex: 1;
}
.vl-spotlight--horizontal .vl-spotlight__header {
  overflow: visible;
}
.vl-spotlight--horizontal .vl-spotlight__color-block--rounded {
  background: transparent;
}
.vl-spotlight--horizontal .vl-spotlight__transparent-block,
.vl-spotlight--horizontal .vl-spotlight__color-block,
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon) {
  max-width: 15rem;
  width: 15rem;
}
@media screen and (max-width: 500px) {
  .vl-spotlight--horizontal .vl-spotlight__transparent-block,
  .vl-spotlight--horizontal .vl-spotlight__color-block,
  .vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon) {
    max-width: 7.5rem;
  }
}
.vl-spotlight--horizontal .vl-spotlight__transparent-block .vl-icon,
.vl-spotlight--horizontal .vl-spotlight__color-block .vl-icon,
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon) .vl-icon {
  font-size: 6rem;
}
.vl-spotlight--horizontal .vl-spotlight__transparent-block .vl-badge,
.vl-spotlight--horizontal .vl-spotlight__color-block .vl-badge,
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon) .vl-badge {
  height: 100%;
  font-size: 0;
}
@media screen and (max-width: 500px) {
  .vl-spotlight--horizontal .vl-spotlight__transparent-block .vl-badge,
  .vl-spotlight--horizontal .vl-spotlight__color-block .vl-badge,
  .vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon) .vl-badge {
    width: 100%;
    height: auto;
  }
}
.vl-spotlight--horizontal .vl-spotlight__transparent-block,
.vl-spotlight--horizontal .vl-spotlight__color-block,
.vl-spotlight--horizontal .vl-spotlight__image {
  margin-right: 3rem;
  margin-bottom: 0;
}
@media screen and (max-width: 767px) {
  .vl-spotlight--horizontal .vl-spotlight__transparent-block,
  .vl-spotlight--horizontal .vl-spotlight__color-block,
  .vl-spotlight--horizontal .vl-spotlight__image {
    margin-bottom: 0rem;
    margin-right: 1.8rem;
  }
}
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon).vl-spotlight__image--square {
  padding-top: 77%;
}
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon).vl-spotlight__image--vertical {
  padding-top: 100%;
}
.vl-spotlight--horizontal .vl-spotlight__image:not(.vl-spotlight__image--icon).vl-spotlight__color-block {
  background: transparent;
}
.vl-spotlight--horizontal.vl-spotlight--s .vl-spotlight__transparent-block,
.vl-spotlight--horizontal.vl-spotlight--s .vl-spotlight__color-block,
.vl-spotlight--horizontal.vl-spotlight--s .vl-spotlight__image, .vl-spotlight--horizontal.vl-spotlight--xs .vl-spotlight__transparent-block,
.vl-spotlight--horizontal.vl-spotlight--xs .vl-spotlight__color-block,
.vl-spotlight--horizontal.vl-spotlight--xs .vl-spotlight__image {
  margin-bottom: 0rem;
  margin-right: 1.8rem;
}
.vl-spotlight--no-border {
  padding: 0;
}
@media screen and (max-width: 767px) {
  .vl-spotlight--no-border {
    padding: 0.6rem 0;
  }
}
.vl-spotlight--no-border::before {
  display: none;
}
.vl-spotlight--no-visual-border .vl-spotlight__transparent-block--visual {
  border: 0;
  padding: 0;
}
.vl-spotlight--no-visual-border .vl-spotlight__image__transparent {
  box-shadow: 0 1px 6px 0 #cfd5dd;
}
.vl-spotlight--inline {
  display: inline-block;
}
.vl-spotlight__link-wrapper {
  display: block;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
}
.vl-spotlight__link-wrapper .vl-link__icon {
  display: none;
}
.vl-spotlight__link-wrapper:hover ~ .vl-spotlight__main .vl-link, .vl-spotlight__link-wrapper:focus ~ .vl-spotlight__main .vl-link {
  text-decoration: underline;
}

.vl-spotlight__header {
  position: relative;
  overflow: hidden;
  margin-top: -2rem;
  margin-left: 0;
  margin-right: 0;
}
.vl-spotlight--no-border .vl-spotlight__header {
  margin-top: 0;
}
.vl-spotlight--alt .vl-spotlight__header {
  margin-left: -2rem;
  margin-right: -2rem;
}

.vl-spotlight__image,
.vl-spotlight__color-block,
.vl-spotlight__transparent-block {
  padding-top: 56.25%;
  position: relative;
  margin-bottom: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-spotlight__image,
  .vl-spotlight__color-block,
  .vl-spotlight__transparent-block {
    margin-bottom: 1rem;
  }
}

.vl-spotlight__color-block,
.vl-spotlight__transparent-block {
  text-align: center;
}
.vl-spotlight__color-block .vl-icon,
.vl-spotlight__color-block .vl-badge,
.vl-spotlight__transparent-block .vl-icon,
.vl-spotlight__transparent-block .vl-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate3d(-50%, -50%, 0);
}
.vl-spotlight__color-block .vl-icon,
.vl-spotlight__transparent-block .vl-icon {
  font-size: 6rem;
}
@supports (-webkit-background-clip: text) {
  .vl-spotlight__color-block .vl-icon::before,
  .vl-spotlight__transparent-block .vl-icon::before {
    background: var(--vl-spotlight-accent-fg-color, var(--vl-theme-primary-color)) url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: var(--vl-spotlight-accent-fg-color, var(--vl-theme-primary-color));
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}
@supports (background-clip: text) {
  .vl-spotlight__color-block .vl-icon::before,
  .vl-spotlight__transparent-block .vl-icon::before {
    background: var(--vl-spotlight-accent-fg-color, var(--vl-theme-primary-color)) url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: var(--vl-spotlight-accent-fg-color, var(--vl-theme-primary-color));
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}
.vl-spotlight__color-block .vl-badge,
.vl-spotlight__transparent-block .vl-badge {
  width: auto;
  height: calc(100% - 4rem);
  border-radius: 50%;
  aspect-ratio: 1;
}
.vl-spotlight__color-block .vl-badge.vl-badge--initials span,
.vl-spotlight__transparent-block .vl-badge.vl-badge--initials span {
  font-size: inherit;
}

.vl-spotlight__color-block {
  background-color: var(--vl-spotlight-accent-color, var(--vl-theme-primary-color));
}
.vl-spotlight__color-block--rounded {
  background-color: #e4ebf5;
}
.vl-spotlight__color-block.vl-spotlight__image {
  background-color: #e4ebf5;
}
@supports (-webkit-background-clip: text) {
  .vl-spotlight__color-block.vl-spotlight__image .vl-icon::before {
    background: #638ac4 url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: #638ac4;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}
@supports (background-clip: text) {
  .vl-spotlight__color-block.vl-spotlight__image .vl-icon::before {
    background: #638ac4 url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: #638ac4;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}

.vl-spotlight__transparent-block {
  background: transparent;
  border: 1px solid #cbd2da;
}
.vl-spotlight__transparent-block .vl-icon {
  font-size: 12rem;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate3d(-50%, -50%, 0);
}
@supports (-webkit-background-clip: text) {
  .vl-spotlight__transparent-block .vl-icon::before {
    background: #cbd2da url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: #cbd2da;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}
@supports (background-clip: text) {
  .vl-spotlight__transparent-block .vl-icon::before {
    background: #cbd2da url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIzLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxNiAxNiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMTYgMTY7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHRpdGxlPmRvdHNfc21hbGw8L3RpdGxlPgo8cGF0aCBpZD0iU2hhcGUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik00LDExYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM0LDEwLjQsNCwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTAuNCw4LDExIi8+CjxwYXRoIGlkPSJTaGFwZS0zIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsMTFjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzEyLDEwLjQsMTIsMTEiLz4KPHBhdGggaWQ9IlNoYXBlLTQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwxMWMwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTYsMTAuNCwxNiwxMSIvPgo8cGF0aCBpZD0iU2hhcGUtNSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsM2MwLDAuNi0wLjQsMS0xLDFTMiwzLjYsMiwzczAuNC0xLDEtMVM0LDIuNCw0LDMiLz4KPHBhdGggaWQ9IlNoYXBlLTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik04LDNjMCwwLjYtMC40LDEtMSwxUzYsMy42LDYsM3MwLjQtMSwxLTFTOCwyLjQsOCwzIi8+CjxwYXRoIGlkPSJTaGFwZS03IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTIsM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTIsMi40LDEyLDMiLz4KPHBhdGggaWQ9IlNoYXBlLTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiwzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwyLjQsMTYsMyIvPgo8cGF0aCBpZD0iU2hhcGUtOSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzQsMTQuNCw0LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTgsMTVjMCwwLjYtMC40LDEtMSwxcy0xLTAuNC0xLTFzMC40LTEsMS0xUzgsMTQuNCw4LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMSIgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiwxNC40LDEyLDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTE2LDE1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiwxNC40LDE2LDE1Ii8+CjxwYXRoIGlkPSJTaGFwZS0xMyIgZmlsbD0iI0ZGRkZGRiIgZD0iTTQsN2MwLDAuNi0wLjQsMS0xLDFTMiw3LjYsMiw3czAuNC0xLDEtMVM0LDYuNCw0LDciLz4KPHBhdGggaWQ9IlNoYXBlLTE0IiBmaWxsPSIjRkZGRkZGIiBkPSJNOCw3YzAsMC42LTAuNCwxLTEsMVM2LDcuNiw2LDdzMC40LTEsMS0xUzgsNi40LDgsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxMiw2LjQsMTIsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTYiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNiw3YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNiw2LjQsMTYsNyIvPgo8cGF0aCBpZD0iU2hhcGUtMTciIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMyLDEyLjQsMiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik02LDEzYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVM2LDEyLjQsNiwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMTkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTAsMTIuNCwxMCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjAiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxM2MwLDAuNi0wLjQsMS0xLDFzLTEtMC40LTEtMXMwLjQtMSwxLTFTMTQsMTIuNCwxNCwxMyIvPgo8cGF0aCBpZD0iU2hhcGUtMjEiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDVjMCwwLjYtMC40LDEtMSwxUzAsNS42LDAsNXMwLjQtMSwxLTFTMiw0LjQsMiw1Ii8+CjxwYXRoIGlkPSJTaGFwZS0yMiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsNWMwLDAuNi0wLjQsMS0xLDFTNCw1LjYsNCw1czAuNC0xLDEtMVM2LDQuNCw2LDUiLz4KPHBhdGggaWQ9IlNoYXBlLTIzIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsNWMwLDAuNi0wLjQsMS0xLDFTOCw1LjYsOCw1czAuNC0xLDEtMVMxMCw0LjQsMTAsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjQiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw1YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw0LjQsMTQsNSIvPgo8cGF0aCBpZD0iU2hhcGUtMjUiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDFjMCwwLjYtMC40LDEtMSwxUzAsMS42LDAsMXMwLjQtMSwxLTFTMiwwLjQsMiwxIi8+CjxwYXRoIGlkPSJTaGFwZS0yNiIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsMWMwLDAuNi0wLjQsMS0xLDFTNCwxLjYsNCwxczAuNC0xLDEtMVM2LDAuNCw2LDEiLz4KPHBhdGggaWQ9IlNoYXBlLTI3IiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsMWMwLDAuNi0wLjQsMS0xLDFTOCwxLjYsOCwxczAuNC0xLDEtMVMxMCwwLjQsMTAsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjgiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCwxYzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCwwLjQsMTQsMSIvPgo8cGF0aCBpZD0iU2hhcGUtMjkiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0yLDljMCwwLjYtMC40LDEtMSwxUzAsOS42LDAsOXMwLjQtMSwxLTFTMiw4LjQsMiw5Ii8+CjxwYXRoIGlkPSJTaGFwZS0zMCIgZmlsbD0iI0ZGRkZGRiIgZD0iTTYsOWMwLDAuNi0wLjQsMS0xLDFTNCw5LjYsNCw5czAuNC0xLDEtMVM2LDguNCw2LDkiLz4KPHBhdGggaWQ9IlNoYXBlLTMxIiBmaWxsPSIjRkZGRkZGIiBkPSJNMTAsOWMwLDAuNi0wLjQsMS0xLDFTOCw5LjYsOCw5czAuNC0xLDEtMVMxMCw4LjQsMTAsOSIvPgo8cGF0aCBpZD0iU2hhcGUtMzIiIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xNCw5YzAsMC42LTAuNCwxLTEsMXMtMS0wLjQtMS0xczAuNC0xLDEtMVMxNCw4LjQsMTQsOSIvPgo8L3N2Zz4K");
    background-size: 12px;
    -webkit-background-clip: text;
    background-clip: text;
    color: #cbd2da;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }
}
@media screen and (max-width: 1023px) {
  .vl-spotlight__transparent-block .vl-icon {
    font-size: 10rem;
  }
}
.vl-spotlight__transparent-block--visual:not(.vl-spotlight__image) {
  padding: 1rem;
  line-height: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}
.vl-spotlight__transparent-block--hidden {
  display: none;
}

.vl-spotlight__image__img {
  position: absolute;
  top: -9999px;
  bottom: -9999px;
  left: -9999px;
  right: -9999px;
  margin: auto;
  width: auto;
  height: auto;
  min-width: 100%;
  min-height: 100%;
  transition: transform 0.2s;
  backface-visibility: hidden;
  transform: translate3d(0, 0, 0);
}
@supports (object-fit: cover) {
  .vl-spotlight__image__img {
    object-fit: cover;
    object-position: center;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }
}
.vl-spotlight__image--focus-center-right .vl-spotlight__image__img, .vl-spotlight__image--focus-top-right .vl-spotlight__image__img, .vl-spotlight__image--focus-bottom-right .vl-spotlight__image__img {
  right: 0;
  left: auto;
  margin-left: 0;
  margin-right: 0;
}
.vl-spotlight__image--focus-center-left .vl-spotlight__image__img, .vl-spotlight__image--focus-top-left .vl-spotlight__image__img, .vl-spotlight__image--focus-bottom-left .vl-spotlight__image__img {
  right: auto;
  left: 0;
  margin-left: 0;
  margin-right: 0;
}
.vl-spotlight__image--focus-top-right .vl-spotlight__image__img, .vl-spotlight__image--focus-top-center .vl-spotlight__image__img, .vl-spotlight__image--focus-top-left .vl-spotlight__image__img {
  top: 0;
  bottom: auto;
  margin-top: 0;
  margin-bottom: 0;
}
.vl-spotlight__image--focus-bottom-right .vl-spotlight__image__img, .vl-spotlight__image--focus-bottom-center .vl-spotlight__image__img, .vl-spotlight__image--focus-bottom-left .vl-spotlight__image__img {
  bottom: 0;
  top: auto;
  margin-top: 0;
  margin-bottom: 0;
}
.vl-spotlight__image--contained .vl-spotlight__image__img {
  object-fit: contain;
}

.vl-spotlight__title-wrapper {
  display: flex;
  align-items: flex-start;
  position: relative;
}
.vl-spotlight--alt .vl-spotlight__title-wrapper .vl-spotlight__title, .vl-region--alt .vl-spotlight__title-wrapper .vl-spotlight__title {
  padding-left: 2rem;
  background-color: #f7f9fc;
}
.vl-spotlight--alt .vl-spotlight__title-wrapper .vl-spotlight__title::before, .vl-region--alt .vl-spotlight__title-wrapper .vl-spotlight__title::before {
  background-color: #f7f9fc;
}
.vl-spotlight__container .vl-spotlight__title-wrapper .vl-spotlight__title {
  padding-left: 0;
}
.vl-region--alt .vl-spotlight--alt .vl-spotlight__title-wrapper .vl-spotlight__title, .vl-region--alt .vl-spotlight--alt .vl-spotlight__title-wrapper::before {
  background-color: #fff;
}
.vl-spotlight__title-wrapper::before {
  content: "";
  display: block;
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0rem;
  background-color: #fff;
}
.vl-spotlight__title-wrapper .vl-spotlight__title {
  display: inline-flex;
  max-width: calc(100% - 1rem);
  padding-right: 0.5rem;
  word-break: normal;
  hyphens: auto;
}
@supports (overflow-wrap: break-word) {
  .vl-spotlight__title-wrapper .vl-spotlight__title {
    overflow-wrap: break-word;
  }
}

.vl-spotlight__title {
  line-height: 1.2;
  position: relative;
  font-size: 2rem;
  font-weight: 500;
  transition: color 0.2s;
}
@media screen and (max-width: 767px) {
  .vl-spotlight__title {
    font-size: 1.8rem;
  }
}
.vl-spotlight__title.vl-link {
  font-weight: 500;
}
.vl-spotlight--xs .vl-spotlight__title {
  font-size: 1.6rem;
}
.vl-spotlight--s .vl-spotlight__title {
  font-size: 1.8rem;
}
@media screen and (max-width: 767px) {
  .vl-spotlight--s .vl-spotlight__title {
    font-size: 1.6rem;
  }
}
.vl-spotlight--l .vl-spotlight__title {
  font-size: 2.6rem;
}

.vl-spotlight__subtitle {
  font-size: 1.5rem;
  text-transform: uppercase;
  font-weight: 500;
  color: #687483;
  margin-top: 0.6rem;
}
@media screen and (max-width: 767px) {
  .vl-spotlight__subtitle {
    font-size: 1.3rem;
  }
}
.vl-spotlight--xs .vl-spotlight__subtitle {
  font-size: 1.2rem;
}
.vl-spotlight--s .vl-spotlight__subtitle {
  font-size: 1.3rem;
}
.vl-spotlight--l .vl-spotlight__subtitle {
  font-size: 1.5rem;
}

.vl-spotlight__content .vl-document__type {
  padding: 3.6rem 0 0 2rem;
}

.vl-spotlight__annotation.vl-typography {
  margin-top: 1rem;
  font-size: 1.8rem;
  line-height: 1.5;
}
@media screen and (max-width: 767px) {
  .vl-spotlight__annotation.vl-typography {
    margin-top: 0.5rem;
    font-size: 1.6rem;
  }
}
.vl-spotlight--xs .vl-spotlight__annotation.vl-typography {
  margin-top: 0.5rem;
  font-size: 1.4rem;
}
.vl-spotlight--s .vl-spotlight__annotation.vl-typography {
  margin-top: 0.5rem;
  font-size: 1.6rem;
}

.vl-spotlight__data {
  margin: 0.7rem 0;
  color: #687483;
}

.vl-spotlight__text {
  margin-top: 1rem;
  font-size: 1.8rem;
  line-height: 1.5;
  color: #333332;
  text-decoration: none;
}
@media screen and (max-width: 767px) {
  .vl-spotlight__text {
    margin-top: 0.5rem;
    font-size: 1.6rem;
  }
}
.vl-spotlight--xs .vl-spotlight__text {
  margin-top: 0.5rem;
  font-size: 1.4rem;
}
.vl-spotlight--s .vl-spotlight__text {
  font-size: 1.6rem;
}
.vl-spotlight--l .vl-spotlight__text {
  font-size: 1.8rem;
}
`,Cr=Hs;var Us=c`
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-title--alt {
  text-transform: uppercase;
  font-weight: 500;
  border-bottom: 3px solid #e8ebee;
  font-size: 1.8rem;
  padding: 0 0 0.7rem;
  margin: 0 0 2rem;
  padding-top: 1.3rem;
}
.vl-title--has-border {
  border-bottom: 1px solid #cbd2da;
  margin-bottom: 1.5rem;
}
@media screen and (max-width: 767px) {
  .vl-title--has-border {
    margin-bottom: 1rem;
  }
}
.vl-title a {
  text-decoration: none;
}
.vl-title a:not(.vl-link):hover, .vl-title a:not(.vl-link):focus {
  text-decoration: underline;
}
.vl-title--h1 {
  font-size: 4.4rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 6rem;
  line-height: 1.18;
}
@media screen and (max-width: 1023px) {
  .vl-title--h1 {
    font-size: 4rem;
    margin-bottom: 4.5rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-title--h1 {
    font-size: 3rem;
    margin-bottom: 3rem;
  }
}
.vl-title--h2 {
  font-size: 3.2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 2rem;
  line-height: 1.24;
}
@media screen and (max-width: 767px) {
  .vl-title--h2 {
    font-size: 2.6rem;
    margin-bottom: 1.5rem;
  }
}
.vl-title--h3 {
  font-size: 2.6rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 2rem;
  line-height: 1.3;
}
@media screen and (max-width: 767px) {
  .vl-title--h3 {
    font-size: 2.2rem;
    margin-bottom: 1.5rem;
  }
}
.vl-title--h4 {
  font-size: 2.2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.8rem;
  line-height: 1.36;
}
@media screen and (max-width: 767px) {
  .vl-title--h4 {
    font-size: 2rem;
    margin-bottom: 1.4rem;
  }
}
.vl-title--h5 {
  font-size: 2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.6rem;
  line-height: 1.4;
}
@media screen and (max-width: 767px) {
  .vl-title--h5 {
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
  }
}
.vl-title--h6 {
  font-size: 1.8rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.4rem;
  line-height: 1.44;
}
@media screen and (max-width: 767px) {
  .vl-title--h6 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }
}

.vl-typography h1 {
  font-size: 4.4rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 6rem;
  line-height: 1.18;
}
@media screen and (max-width: 1023px) {
  .vl-typography h1 {
    font-size: 4rem;
    margin-bottom: 4.5rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-typography h1 {
    font-size: 3rem;
    margin-bottom: 3rem;
  }
}
.vl-typography h1:not(:first-child) {
  margin-top: 12rem;
}

.vl-typography h2 {
  font-size: 3.2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 2rem;
  line-height: 1.24;
}
@media screen and (max-width: 767px) {
  .vl-typography h2 {
    font-size: 2.6rem;
    margin-bottom: 1.5rem;
  }
}
.vl-typography h2:not(:first-child) {
  margin-top: 4rem;
}

.vl-typography h3 {
  font-size: 2.6rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 2rem;
  line-height: 1.3;
}
@media screen and (max-width: 767px) {
  .vl-typography h3 {
    font-size: 2.2rem;
    margin-bottom: 1.5rem;
  }
}
.vl-typography h3:not(:first-child) {
  margin-top: 4rem;
}

.vl-typography h4 {
  font-size: 2.2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.8rem;
  line-height: 1.36;
}
@media screen and (max-width: 767px) {
  .vl-typography h4 {
    font-size: 2rem;
    margin-bottom: 1.4rem;
  }
}
.vl-typography h4:not(:first-child) {
  margin-top: 3.6rem;
}

.vl-typography h5 {
  font-size: 2rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.6rem;
  line-height: 1.4;
}
@media screen and (max-width: 767px) {
  .vl-typography h5 {
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
  }
}
.vl-typography h5:not(:first-child) {
  margin-top: 3.2rem;
}

.vl-typography h6 {
  font-size: 1.8rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 500;
  margin-bottom: 1.4rem;
  line-height: 1.44;
}
@media screen and (max-width: 767px) {
  .vl-typography h6 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }
}
.vl-typography h6:not(:first-child) {
  margin-top: 2.8rem;
}

.vl-title-wrapper__title {
  margin-bottom: 0;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper__vl-title {
    margin-bottom: 0;
  }
}
.vl-title-wrapper--h1 {
  margin-bottom: 6rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h1 {
    margin-bottom: 3rem;
  }
}
.vl-title-wrapper--h2 {
  margin-bottom: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h2 {
    margin-bottom: 1.5rem;
  }
}
.vl-title-wrapper--h3 {
  margin-bottom: 2rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h3 {
    margin-bottom: 1.5rem;
  }
}
.vl-title-wrapper--h4 {
  margin-bottom: 1.8rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h4 {
    margin-bottom: 1.4rem;
  }
}
.vl-title-wrapper--h5 {
  margin-bottom: 1.6rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h5 {
    margin-bottom: 1.2rem;
  }
}
.vl-title-wrapper--h6 {
  margin-bottom: 1.4rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--h6 {
    margin-bottom: 1rem;
  }
}

.vl-title-wrapper--cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3rem;
}
@media screen and (max-width: 767px) {
  .vl-title-wrapper--cta__title {
    float: none;
  }
}
.vl-title-wrapper--cta__cta--small {
  font-size: 1.4rem;
  margin: 0.8rem 0 0;
}

.vl-title-wrapper--sublink .vl-title,
.vl-title-wrapper--cta .vl-title {
  margin-bottom: 0;
}

.vl-title--no-space-bottom {
  margin-bottom: 0;
}
`,Lr=Us;var Ws=c`
@charset "UTF-8";
:root {
  --vl-theme-primary-color: #ffe615;
  --vl-theme-primary-color-60: #fff073;
  --vl-theme-primary-color-70: #ffee5b;
  --vl-theme-primary-color-rgba-30: rgba(255, 230, 21, 0.3);
  --vl-theme-fg-color: #333332;
  --vl-theme-fg-color-60: #858584;
  --vl-theme-fg-color-70: #707070;
}

.vl-vi::before, .vl-vi::after {
  font-family: "vlaanderen-icon" !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-style: normal;
  font-variant: normal;
  font-weight: normal;
  text-decoration: none;
  text-transform: none;
  display: inline-block;
  vertical-align: middle;
}
.vl-vi.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
  vertical-align: middle;
}

.vl-vi-u-xs::before {
  font-size: 0.8rem;
}

.vl-vi-u-s::before {
  font-size: 1.3rem;
}

.vl-vi-u-m::before {
  font-size: 1.7rem;
}

.vl-vi-u-l::before {
  font-size: 2rem;
}

.vl-vi-u-xl::before {
  font-size: 2.2rem;
}

.vl-vi-u-90deg::before {
  display: inline-block;
  transform: rotate(90deg);
}

.vl-vi-u-180deg::before {
  display: inline-block;
  transform: rotate(180deg);
}

.vl-typography ul,
.ul {
  list-style-type: disc;
}

.vl-typography ol,
.ol {
  list-style-type: decimal;
}
.vl-typography ol ol,
.vl-typography ol .ol,
.ol ol,
.ol .ol {
  list-style-type: lower-latin;
}

.vl-typography ol,
.ol,
.vl-typography ul,
.ul {
  display: block;
  margin: 1.8rem 0 2rem 1rem;
  padding-left: 2rem;
}
.vl-typography ol:first-child,
.ol:first-child,
.vl-typography ul:first-child,
.ul:first-child {
  margin-top: 0;
}
.vl-typography ol:last-child,
.ol:last-child,
.vl-typography ul:last-child,
.ul:last-child {
  margin-bottom: 0;
}
.vl-typography ol li,
.ol li,
.vl-typography ul li,
.ul li {
  display: list-item;
  margin-bottom: 0.5em;
}
.vl-typography ol li:last-child,
.ol li:last-child,
.vl-typography ul li:last-child,
.ul li:last-child {
  margin-bottom: 0;
}
.vl-typography ol ul,
.ol ul,
.vl-typography ul ul,
.ul ul {
  list-style-type: circle;
}
.vl-typography ol ul,
.vl-typography ol ol,
.ol ul,
.ol ol,
.vl-typography ul ul,
.vl-typography ul ol,
.ul ul,
.ul ol {
  margin: 0.5em 0 0.5rem 1.5em;
}
.vl-typography ol ul:first-child,
.vl-typography ol ol:first-child,
.ol ul:first-child,
.ol ol:first-child,
.vl-typography ul ul:first-child,
.vl-typography ul ol:first-child,
.ul ul:first-child,
.ul ol:first-child {
  margin-top: 0;
}
.vl-typography ol ul:last-child,
.vl-typography ol ol:last-child,
.ol ul:last-child,
.ol ol:last-child,
.vl-typography ul ul:last-child,
.vl-typography ul ol:last-child,
.ul ul:last-child,
.ul ol:last-child {
  margin-bottom: 0;
}

.vl-typography p,
.p {
  margin-bottom: 1.8rem;
}
.vl-typography p:last-child,
.p:last-child {
  margin-bottom: 0;
}

.vl-typography ul li p:last-child,
.vl-typography ul li .p:last-child {
  margin-bottom: 1.8rem;
}

.vl-typography strong,
.vl-typography b {
  font-weight: 500;
}
.vl-typography em,
.vl-typography i {
  font-style: italic;
}
.vl-typography strike,
.vl-typography s {
  text-decoration: line-through;
}
.vl-typography hr {
  display: block;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  margin-left: auto;
  margin-right: auto;
  border: 0;
  border-top: 1px solid #cbd2da;
}
.vl-typography table {
  width: 100%;
  max-width: 100%;
  margin-bottom: 2rem;
}
.vl-typography table thead tr {
  border-bottom: 3px #cbd2da solid;
}
.vl-typography table tbody tr {
  border-bottom: 1px #cbd2da solid;
}
.vl-typography table tbody tr[data-vl-table-selectable] {
  transition: background 0.2s ease-in-out;
  cursor: pointer;
}
.vl-typography table tbody tr[data-vl-table-selectable]:hover {
  background: #f3f5f6;
}
.vl-typography table tbody tr.vl-data-table__grouped-row:not(.vl-data-table__grouped-row--last) {
  border-bottom: 0;
}
.vl-typography table td,
.vl-typography table th {
  text-align: left;
  font-size: 1.6rem;
  line-height: 1.3;
  vertical-align: top;
  padding: 1.2rem 1rem;
}
@media screen and (max-width: 767px) {
  .vl-typography table td,
  .vl-typography table th {
    padding: 1rem;
  }
}
@media screen and (max-width: 767px) {
  .vl-typography table td,
  .vl-typography table th {
    font-size: 1.4rem;
  }
}
.vl-typography table td:first-child,
.vl-typography table th:first-child {
  border-left: 0;
}
.vl-typography table th {
  font-weight: 500;
}
.vl-typography table .vl-data-table__grouped-row td {
  padding: 0.3rem 1rem 0.3rem 0;
}
@media screen and (max-width: 767px) {
  .vl-typography table .vl-data-table__grouped-row td {
    padding: 0.3rem 1rem 0.3rem 0;
  }
}
.vl-typography table .vl-data-table__grouped-row--first td {
  padding-top: 1.2rem;
}
@media screen and (max-width: 767px) {
  .vl-typography table .vl-data-table__grouped-row--first td {
    padding-top: 1rem;
  }
}
.vl-typography table .vl-data-table__grouped-row--last td {
  padding-bottom: 1.2rem;
}
@media screen and (max-width: 767px) {
  .vl-typography table .vl-data-table__grouped-row--last td {
    padding-bottom: 1rem;
  }
}
.vl-typography table__header-title--sortable {
  text-decoration: none;
}
.vl-typography table__header-title--sortable .vl-data-table__header-title__sort-icon {
  opacity: 0;
}
.vl-typography table__header-title--sortable:hover, .vl-typography table__header-title--sortable:focus {
  text-decoration: underline;
}
.vl-typography table__header-title--sortable:hover .vl-data-table__header-title__sort-icon, .vl-typography table__header-title--sortable:focus .vl-data-table__header-title__sort-icon {
  opacity: 0.5;
}
.vl-typography table__header-title--sortable-active .vl-data-table__header-title__sort-icon {
  opacity: 1;
}
.vl-typography table__body-title {
  max-width: 30rem;
}
.vl-typography table--alt tr td:not(:first-child) {
  padding: 1.2rem;
}
.vl-typography table--alt tr th:not(:first-child) {
  padding: 0 1.2rem 1.2rem;
}
.vl-typography table--alt tr th:first-child,
.vl-typography table--alt tr td:first-child {
  border-right: 1px #cbd2da solid;
}
.vl-typography table.vl-data-table--no-header tbody tr:first-child {
  border-top: 3px #cbd2da solid;
}
.vl-typography table .vl-pill {
  vertical-align: middle;
}
@media screen and (max-width: 767px) {
  .vl-typography table .vl-pill {
    height: 2rem;
    line-height: 2rem;
    padding: 0 0.5rem;
    font-size: 1.4rem;
  }
}
.vl-typography blockquote {
  position: relative;
  padding-left: 9rem;
  font-size: 3.4rem;
  font-family: "Flanders Art Sans", sans-serif;
  font-weight: 400;
  margin-bottom: 2rem;
  line-height: 1.5;
}
@media screen and (max-width: 767px) {
  .vl-typography blockquote {
    padding-left: 5rem;
  }
}
.vl-typography blockquote::before {
  position: absolute;
  content: "“";
  font-size: 9rem;
  left: 0;
  top: 0;
  padding-top: 1rem;
  padding-left: 1rem;
  width: 7rem;
  height: 6rem;
  line-height: 1;
  color: var(--vl-theme-fg-color);
  background: linear-gradient(-110deg, transparent 20px, var(--vl-theme-primary-color) 20px);
}
@media screen and (max-width: 767px) {
  .vl-typography blockquote::before {
    width: 4.6rem;
    font-size: 6rem;
    height: 3.6rem;
    padding-right: 1.5rem;
    padding-top: 0.5rem;
    padding-left: 0.5rem;
    margin-right: 0rem;
  }
}
.vl-typography pre:not([class*=language]) {
  padding: 1.5rem;
  background-color: #333332;
  color: #fff;
  display: block;
  white-space: pre;
  overflow-x: scroll;
  tab-size: 2;
  word-break: normal;
  hyphens: none;
}
.vl-typography pre:not([class*=language]) code,
.vl-typography pre:not([class*=language]) kdb,
.vl-typography pre:not([class*=language]) samp {
  background-color: transparent;
  padding: 0;
}
.vl-typography code,
.vl-typography kdb,
.vl-typography samp {
  font-family: monospace;
  background: #e8ebee;
  padding: 0.2rem;
}
.vl-typography a,
.vl-typography .vl-link {
  display: inline;
  text-decoration: underline;
}
.vl-typography a:hover,
.vl-typography .vl-link:hover {
  text-decoration: none;
}
.vl-typography a:focus, .vl-typography a:active,
.vl-typography .vl-link:focus,
.vl-typography .vl-link:active {
  text-decoration: none;
}
.vl-typography--prewrapped {
  white-space: pre-wrap;
}
`,Tr=Ws;var qs=[No,nr,Qt,Go,sr,rr],Xs=[fr,pr,ur,br,gr,xr,wr,yr,_r,kr,Sr,Mr],De=[...qs,...Xs];var qi=c`
    html {
        font-family: var(--vl-font);
        /* 62.5% of 16px user agent font size is 10px */
        font-size: 62.5%;
    }

    body {
        font-size: var(--vl-font-size);
        line-height: var(--vl-line-height);
        color: var(--vl-color--text);

        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        -webkit-text-size-adjust: none;

        @media screen and (max-width: ${767}px) {
            font-size: var(--vl-font-size--mobile);
            line-height: var(--vl-line-height--mobile);
        }
    }
`;var Xi=`:root {
    --vl-page--min-width: 768px;
    --vl-page--max-width: 1024px;
    --vl-page--max-width-wide: 1280px;
    --vl-page--padding: 30px;

    /* breakpoints */
    --vl-bp--xsmall: 500px;
    --vl-bp--small: 767px;
    --vl-bp--medium: 1023px;
    --vl-bp--large: 1600px;

    --vl-box--max-width: 1600px;

    /* Border */
    --vl-border--radius: 0.3rem;
    --vl-border--width: 0.1rem;

    /* Transitions */
    --vl-transition--fast: 0.1s cubic-bezier(1, 0.1, 0, 0.9);
    --vl-transition: 0.2s cubic-bezier(1, 0.1, 0, 0.9);
    --vl-transition--slow: 0.3s ease;

    /* Focus state */
    --vl-focus--shadow: 0 0 0 2px var(--vl-color--white), 0 0 0 5px var(--vl-color--focus);
    --vl-focus--outline: 3px solid var(--vl-color--focus);
    --vl-focus--outline-offset: 2px;
}
`;var Ji=c`
    ${S(Xi)}
`;var Ki=`:root {
    --vl-spacing--xxsmall: 0.5rem;
    --vl-spacing--xsmall: 1rem;
    --vl-spacing--small: 1.5rem;
    --vl-spacing--normal: 2rem;
    --vl-spacing--medium: 3rem;
    --vl-spacing--large: 6rem;
}
`;var el=c`
    ${S(Ki)}
`;var tl=`:root {
    --vl-font: 'Flanders Art Sans', sans-serif;
    --vl-icon-font: 'vlaanderen-icon';

    --vl-font-size--xxlarge: 2.8rem;
    --vl-font-size--xlarge: 2.2rem;
    --vl-font-size--large: 2rem;
    --vl-font-size: 1.8rem;
    --vl-font-size--mobile: 1.6rem;
    --vl-font-size--small: 1.6rem;
    --vl-font-size--xsmall: 1.4rem;
    --vl-font-size--xxsmall: 1.2rem;

    --vl-line-height: 1.5;
    --vl-line-height--mobile: 1.33;
}
`;var ol=c`
    ${S(tl)}
`;var nl=`:root {
    /*
    Waardes overgenomen uit @domg/govflanders-style
    */
    --vl-z-layer--toaster: 10012;
    --vl-z-layer--multiselect: 10013;
    --vl-z-layer--select-dropdown: 999;
    --vl-z-layer--select-dropdown-open: 1000;
    /*
    Waardes gedefinieerd in flux-web-components
    */
    --vl-z-layer--select-list-dropdown: 100;
    --vl-z-layer--select-list-dropdown-open: 101;
    --vl-z-layer--autocomplete: 1000;
    --vl-z-layer--datepicker: 1000;
    --vl-z-layer--search: 1000;
    --vl-z-layer--search-filter: 10011;
    --vl-z-layer--side-sheet: 1001;
    --vl-z-layer--side-sheet-open: 1002;
    --vl-z-layer--info-tile-menu: 10009;
    --vl-z-layer--popover: 10010;
    --vl-z-layer--skip-link: 10100;
}
`;var rl=c`
    ${S(nl)}
`;var il=`:root {
    --vl-side-sheet-width: 33.3333333333%;
    --vl-side-sheet-width-mobile: calc(100vw - 56px);

    --vl-side-navigation-top: 50px;
    --vl-side-navigation--child-spacing-margin: 1.3rem;

    --vl-toaster-width: 30rem;

    --vl-info-tile-icon-background-color: var(--vl-color--background-subtle);
    --vl-info-tile-icon-border-color: var(--vl-color--border-default);
    --vl-info-tile-icon-color: inherit;
}
`;var ll=c`
    ${S(il)}
`;var al=[xt,Pt,wt,Xn,Jn,Kn,er,tr,or,Bt],Ir=[Ji,qn,el,ol,rl,ll,$i,qi,...al];var sl=()=>({autoRegisterStyles:!0,logWebComponentRegistration:!1,logTreeshakeRegistration:!1}),tt=class{static setPreferences(e){this.preferences?console.error("er worden expliciete flux preferences gezet, maar te laat"):(this.preferences={...sl(),...e},console.info("expliciete flux preferences: ",this.preferences))}static getPreferences(){return this.initialisePreferences(),this.preferences}static initialisePreferences(){if(!this.preferences){if(this.preferences=sl(),typeof document<"u")for(let e of document?.scripts)e.src.indexOf("domg-wc")>=0&&(e.getAttribute("auto-register-styles")==="false"&&(this.preferences.autoRegisterStyles=!1),e.getAttribute("log-web-component-registration")==="true"&&(this.preferences.logWebComponentRegistration=!0),e.getAttribute("log-treeshake-registration")==="true"&&(this.preferences.logTreeshakeRegistration=!0));console.info("geconfigureerde flux preferences: ",this.preferences)}}};tt.preferences=null;var It=class n{constructor(){this.defaultStyles=[],this.registered=!1,this.customCss=[],this.registeredCustomCss=!1}static getInstance(e=[te,...De,...Ir]){return this.instance?this.instance:(this.instance=new n,this.instance.defaultStyles=e,this.instance)}register(){this.registered||(tt.getPreferences().autoRegisterStyles?(document.adoptedStyleSheets=[...document.adoptedStyleSheets,...this.defaultStyles.map(e=>e.styleSheet)],console.info("GlobalStyles: global styling toegevoegd aan het document")):console.info("GlobalStyles: geen global styling toegevoegd aan het document - autoRegisterStyles is uitgeschakeld"),this.registered=!0,this.registerCustomCSS())}addCustomCss(e){this.customCss=[...this.customCss,...e],this.registeredCustomCss=!1,this.registerCustomCSS()}registerCustomCSS(){this.registered&&this.customCss.length>0&&!this.registeredCustomCss&&(document.adoptedStyleSheets=[...document.adoptedStyleSheets,...this.customCss.map(e=>e.styleSheet)],this.customCss=[],this.registeredCustomCss=!0,console.info("GlobalStyles: custom global styling toegevoegd aan het document"))}};It.instance=null;var j=class extends Ie{constructor(){super(),this.allowCustomCSS=!0,this.customCSS=null,this.customCSSPrefix=null,It.getInstance().register()}static get properties(){return{customCSS:{type:String,attribute:"custom-css",reflect:!0}}}getRootNode(e){return super.getRootNode(e)}connectedCallback(){super.connectedCallback(),this.addCustomCSS()}addCustomCSS(){if(this.customCSS=this.customCSSPrefix?this.customCSSPrefix:this.customCSS,this.customCSS&&!this.allowCustomCSS){console.warn("Custom CSS is niet toegelaten voor dit component.");return}if(this.customCSS&&!this.shadowRoot){console.warn("Dit component heeft geen shadow DOM om custom CSS aan toe te voegen.");return}if(this.customCSS&&this.shadowRoot){let e=new CSSStyleSheet;e.replaceSync(this.customCSS),this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,e]}}};var Er={none:"0",small:"0.5rem",medium:"1rem",large:"2rem"};var ho={BEFORE:"before",AFTER:"after"};var fl=0,nc=(n,e)=>{let t=[],o=r=>{typeof r.elementsFromPoint=="function"&&r.elementsFromPoint(n,e).forEach(i=>{t.includes(i)||(t.push(i),i.shadowRoot&&o(i.shadowRoot))})};return o(document),t},rc=n=>{let e=getComputedStyle(n);if(e.position!=="fixed"&&e.position!=="sticky")return 0;let{top:t,height:o}=n.getBoundingClientRect();if(o<=0)return 0;let r=e.position==="sticky"?parseFloat(e.top):NaN;return(Number.isNaN(r)?t:r)+o},bn=n=>{let e=document.documentElement.clientWidth,t=document.documentElement.clientHeight,{left:o,width:r}=n.getBoundingClientRect(),i=r>0?o+r/2:e/2,l=Math.min(Math.max(i,1),e-1),s=t*.5,b=0;for(let M=0;M<4&&b<s;M++){let T=Math.max(0,...nc(l,b+1).map(rc));if(T<=b)break;b=T}return Math.min(b,s)},cl=n=>parseFloat(getComputedStyle(n).scrollMarginTop)||0,ic=(n,e)=>{let t=performance.now(),o=n.getBoundingClientRect().top,r=0,i=l=>{let{top:s}=n.getBoundingClientRect();r=s===o?r+1:0,o=s,r>=5||l-t>=3e3?e():requestAnimationFrame(i)};requestAnimationFrame(i)},lc=(n,e)=>{n.scrollIntoView({behavior:e});let t=bn(n);t<=0||n.getBoundingClientRect().top>=t||(n.style.scrollMarginTop=`${t}px`,n.scrollIntoView({behavior:e}))},ac=(n,e)=>{let t=bn(n);cl(n)<t&&(n.style.scrollMarginTop=`${t}px`),n.scrollIntoView({behavior:"smooth"}),ic(n,()=>{if(e!==fl)return;let{top:o}=n.getBoundingClientRect(),r=o>=cl(n)-1,i=bn(n);!r||o>=i-1||(n.style.scrollMarginTop=`${i}px`,n.scrollIntoView({behavior:"smooth"}))})},Vt=(n,{behavior:e="auto"}={})=>{let t=++fl;e==="smooth"?ac(n,t):lc(n,e)};var B=n=>n??k;var xe=n=>{tt.getPreferences().logTreeshakeRegistration&&console.debug("treeshake registratie van",n.map(e=>e?.name).toString())},zr=(n,e,t)=>{customElements.get(e)?tt.getPreferences().logWebComponentRegistration&&console.debug(`${e} werd reeds geregistreerd`):(tt.getPreferences().logWebComponentRegistration&&console.debug("registratie",e),window.customElements.define(e,n,t))};var Fr=(n,e)=>{let t=performance.now();return(...o)=>{let r=performance.now();r-t>e&&(t=r,n(o))}};var _t=(n,e)=>n?Array.from(n.querySelectorAll("*")).filter(o=>!!o.shadowRoot).map(o=>_t(o.shadowRoot,e)).find(o=>!!o)||n.querySelector(e):null,dl=(n,e)=>{if(!e)return!1;try{if(n.matches(e)||n.closest(e))return!0}catch(t){console.warn(`[findElements] Invalid exclude selector: "${e}"`,t)}return!1},Ar=(n,e)=>{if(!e)return!1;try{return n.matches(e)}catch(t){console.warn(`[findElements] Invalid exclude selector: "${e}"`,t)}return!1},Yt=(n,e,t,o=0,r)=>{if(!n||t!==void 0&&o>t)return[];let i=Array.from(n.querySelectorAll(e)),l=new Set;return i.forEach(M=>{dl(M,r)||l.add(M)}),Array.from(n.querySelectorAll("slot")).forEach(M=>{M instanceof HTMLSlotElement&&M.assignedElements({flatten:!0}).forEach(G=>{if(Ar(G,r))return;G.matches(e)&&!dl(G,r)&&l.add(G),Yt(G,e,t,o,r).forEach(Y=>l.add(Y))})}),t===0&&o===0||(Array.from(n.querySelectorAll("*")).filter(M=>!!M.shadowRoot).filter(M=>!Ar(M,r)).forEach(M=>{Yt(M.shadowRoot,e,t,o+1,r).forEach(G=>l.add(G))}),(n instanceof ShadowRoot||n instanceof Document)&&Array.from(n.childNodes).filter(T=>T.nodeType===Node.ELEMENT_NODE).filter(T=>!T.shadowRoot&&T instanceof HTMLElement&&T.tagName.includes("-")).filter(T=>!Ar(T,r)).forEach(T=>{Yt(T,e,t,o+1,r).forEach(q=>l.add(q))})),Array.from(l)},kt=(n,e)=>n?.querySelectorAll(`:scope > [slot=${e}]`);var Dr=n=>n.assignedNodes({flatten:!0}).every(e=>e.nodeType===Node.TEXT_NODE&&!e.textContent?.trim()||e.nodeType===Node.COMMENT_NODE),sc=/^((?!chrome|android).)*safari/i.test(navigator.userAgent);var Nr="vl-navigate-to-anchor",cc=["H1","H2","H3","H4","H5","H6"],hl=n=>{if(!n.shadowRoot||n.tabIndex>=0||n.hasAttribute("role"))return null;let e=[...n.shadowRoot.children].filter(t=>!["STYLE","LINK"].includes(t.tagName));return e.length===1&&cc.includes(e[0].tagName)?e[0]:null},uo=(n,{updateHash:e=!1}={})=>{let t=decodeURIComponent((n??"").replace(/^#/,""));if(!t)return!1;let o=_t(document.body,`#${CSS.escape(t)}`);if(!o)return!1;Vt(o);let r=hl(o)??o;return r.tabIndex<0&&(r.tabIndex=-1),r.focus({preventScroll:!0}),e&&location.hash!==`#${t}`&&history.pushState(null,"",`#${t}`),!0},pl=!1,Gr=()=>{pl||(pl=!0,document.addEventListener(Nr,n=>{uo(n.detail?.hash,{updateHash:n.detail?.updateHash})&&n.preventDefault()}),window.addEventListener("hashchange",()=>{uo(location.hash,{updateHash:!1})}),location.hash&&uo(location.hash,{updateHash:!1}))},ul=(n,e,{updateHash:t=!1}={})=>{let o=new CustomEvent(Nr,{detail:{hash:e,updateHash:t},bubbles:!0,composed:!0,cancelable:!0});return n.dispatchEvent(o),o.defaultPrevented},Rr=(n,{updateHash:e=!1}={})=>{if(n.defaultPrevented||n.button!==0||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey)return;let t=n.composedPath().find(i=>i instanceof HTMLAnchorElement);if(!t)return;let o=new URL(t.href,document.baseURI),r=o.pathname===location.pathname&&o.search===location.search;!o.hash||!r||ul(t,o.hash,{updateHash:e})&&n.preventDefault()};var P=(n,e)=>t=>{zr(t,n,e)};var fc=(n,e="\xA0")=>e==="."?n:n.replaceAll(".",e===" "?"\xA0":e);var jr=(n,e)=>fc(new Intl.NumberFormat("nl-BE",{minimumFractionDigits:e?.noTrailingZeros?0:e?.decimals,maximumFractionDigits:e?.decimals,useGrouping:"min2"}).format(n),e?.thousandsSeparator);var bl=Symbol.for(""),vc=n=>{if(n?.r===bl)return n?._$litStatic$};var Ht=(n,...e)=>({_$litStatic$:e.reduce((t,o,r)=>t+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+n[r+1],n[0]),r:bl}),ml=new Map,$r=n=>(e,...t)=>{let o=t.length,r,i,l=[],s=[],b,M=0,T=!1;for(;M<o;){for(b=e[M];M<o&&(i=t[M],(r=vc(i))!==void 0);)b+=r+e[++M],T=!0;M!==o&&s.push(i),l.push(b),M++}if(M===o&&l.push(e[o]),T){let G=l.join("$$lit$$");(e=ml.get(G))===void 0&&(l.raw=l,ml.set(G,e=l)),t=s}return n(e,...t)},gn=$r(m),Eu=$r(Fi),Au=$r(Di);var dc=["1","2","3","4","5","6"],pc={1:Ht`h1`,2:Ht`h2`,3:Ht`h3`,4:Ht`h4`,5:Ht`h5`,6:Ht`h6`},gl=n=>{let e=String(n);return dc.includes(e)?e:void 0},xl=n=>gl(n)!==void 0,wl=(n,e)=>pc[gl(n)??e],yl=(n,e)=>`${n.localName}: de waarde "${e}" van het attribuut "heading-level" is ongeldig. Gebruik een waarde tussen 1 en 6.`;var jo={type:String,reflect:!0,attribute:"heading-level"},Ut=class{constructor(e,t){this.host=e,this.fallback=t,this.host.addController(this)}get tag(){return wl(this.host.headingLevel,this.fallback)}hostUpdate(){let e=this.host.headingLevel;e!==this.checkedLevel&&(this.checkedLevel=e,e!==""&&e!=null&&!xl(e)&&console.warn(yl(this.host,e)))}};var $o=(n,e,t={childList:!0})=>{let o=new MutationObserver(r=>{r.forEach(i=>{i.addedNodes.length&&e(i.addedNodes),i.removedNodes.length&&e(i.removedNodes),(i.type==="characterData"||i.type==="attributes")&&e()})});return o.observe(n,t),o};var _l="Ga meteen naar de inhoud",Or=["Denk eraan om een skip-to-content-id mee te geven zodat er een skip-link kan gerenderd worden.","Gebruik hiervoor de ID van de eerste heading van de content.","(WCAG 2.4.1: https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html)"],Zr=n=>{let e=`${n.startsWith("#")?"":"#"}${n}`,t=document.createElement("a");return t.setAttribute("href",e),t.classList.add("vl-skip-link"),t.textContent=_l,t.addEventListener("click",o=>{o.preventDefault(),uo(e)}),t};(function(n){typeof define=="function"&&define.amd?define(n):n()})(function(){"use strict";function n(d){"@babel/helpers - typeof";return n=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(f){return typeof f}:function(f){return f&&typeof Symbol=="function"&&f.constructor===Symbol&&f!==Symbol.prototype?"symbol":typeof f},n(d)}function e(d,f){if(!(d instanceof f))throw new TypeError("Cannot call a class as a function")}function t(d,f){for(var p=0;p<f.length;p++){var h=f[p];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(d,h.key,h)}}function o(d,f,p){return f&&t(d.prototype,f),p&&t(d,p),Object.defineProperty(d,"prototype",{writable:!1}),d}window.vl=window.vl||{ns:"vl-"};var r=function(f,p){var h=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,y;return function(){var E=this,R=arguments,V,K;V=function(){y=null,h||f.apply(E,R)},K=h&&!y,window.clearTimeout(y),y=window.setTimeout(V,p),K&&f.apply(E,R)}},i=function(f){var p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:250,h=arguments.length>2?arguments[2]:void 0,y,E;return function(){var R=h||this,V=Number(new Date),K=arguments;y&&V<y+p?(window.clearTimeout(E),E=window.setTimeout(function(){y=V,f.apply(R,K)},p)):(y=V,f.apply(R,K))}},l=function(f,p){f.classList.add(p)},s=function(f,p){f.classList.remove(p)},b=function(f,p){return f.classList.contains(p)},M=function(f,p){f.classList.toggle(p)},T=function(f,p,h){l(f,p),window.setTimeout(function(){s(f,p)},h)},G=function(f,p){return f.replace(/\$\{(\w+)\}/gi,function(h,y){return typeof p[y]<"u"?p[y]:h})},q=function(f,p){var h=f,y;document.createEvent?(y=document.createEvent("MouseEvents"),y.initEvent(p,!0,!1),h.dispatchEvent(y)):document.createEventObject&&(y=document.createEventObject(),h.fireEvent("on".concat(p),y))},Y=function(f){return f.filter(function(p,h,y){return y.indexOf(p)===h})},re=function(f,p){return Math.round(f/p)*p},he=function(f){var p=f.getBoundingClientRect(),h=f.ownerDocument,y=h.defaultView||h.parentWindow,E=h.documentElement,R=y.pageXOffset;return/webkit.*Chrome.*Mobile/i.test(navigator.userAgent)&&(R=0),{top:p.top+y.pageYOffset-E.clientTop,left:p.left+R-E.clientLeft}},ae=function(f,p){var h=p.parentNode;h.lastchild===p?h.appendChild(f):h.insertBefore(f,p.nextSibling)},Ze=function(f){var p=f.parentNode;p.removeChild(f)},Le=function(f){return!isNaN(parseFloat(f))&&isFinite(f)},_e=function(f,p){var h=f.parentNode,y=f.nextSibling;p.appendChild(f),y?h.insertBefore(p,y):h.appendChild(p)},Be=function(f){var p=document.createElement("div");return p.innerHTML=f,p.textContent||p.innerText},Ge=function(){var f=32,p="".concat((Math.floor(Math.random()*25)+10).toString(36),"_");p+="".concat(new Date().getTime().toString(36),"_");do p+=Math.floor(Math.random()*35).toString(36);while(p.length<f);return p},Q=function(){return Math.random().toString(36).substring(2,5)},H=function(f){var p=Math.pow(10,7);return Number((Math.round(f*p)/p).toFixed(7))},se=function(f){return Math.max(Math.min(f,100),0)},ve=function(f){return Array.isArray(f)?f:[f]},Me=function(f){var p=f.split(".");return p.length>0?p[1].length:0},Pe=function d(f,p,h){var y=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(){},E=f.scrollTop,R=p-E,V;h<0||(V=R/h*10,window.setTimeout(function(){E===p||h<=0?y():(f.scrollTop=E+V,d(f,p,h-10,y))},10))},Te=function(f,p){return Math.floor(Math.random()*(p-f+1)+f)},Ue=function(f,p){for(var h=f.length,y=0;y<h;y++)p(f[y],y)},lt=function(f){var p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,h=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return!!(typeof f<"u"&&(p||f!==null)&&(h||f!==""))},ce=function(f){var p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0,h=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1024,y=["Bytes","KB","MB","GB","TB"],E=null,R;return f===0?E=p?"0 bytes":0:(R=parseInt(Math.floor(Math.log(f)/Math.log(h)),10),p||(E=Math.round(f/Math.pow(h,R),2)),E=p?Math.round(f/Math.pow(h,R),2)+" "+y[R]:Math.round(f/Math.pow(h,R),2)),E},Ke=function(f,p){var h=new XMLHttpRequest;h.open("get",f,!0),h.responseType="json",h.onload=function(){var y=h.status;y===200?p(null,h.response):p(y)},h.send()},Ae=function(f,p){var h=[],y;for(p&&(y=p.charAt(0));f&&f!==document;f=f.parentNode)p?(y==="."&&f.classList.contains(p.substr(1))&&h.push(f),y==="#"&&f.id===p.substr(1)&&h.push(f),y==="["&&f.hasAttribute(p.substr(1,p.length-1))&&h.push(f),f.tagName.toLowerCase()===p&&h.push(f)):h.push(f);return h.length===0?null:h},at=function(f,p,h){var y=[],E,R;for(p&&(E=p.charAt(0)),h&&(R=h.charAt(0));f&&f!==document&&!(p&&(E==="."&&f.classList.contains(p.substr(1))||E==="#"&&f.id===p.substr(1)||E==="["&&f.hasAttribute(p.substr(1,p.length-1))||f.tagName.toLowerCase()===p));f=f.parentNode)h?(R==="."&&f.classList.contains(h.substr(1))&&y.push(f),R==="#"&&f.id===h.substr(1)&&y.push(f),R==="["&&f.hasAttribute(h.substr(1,h.length-1))&&y.push(f),f.tagName.toLowerCase()===h&&y.push(f)):y.push(f);return y.length===0?null:y},ze=o(function d(){e(this,d),this.addClass=l,this.removeClass=s,this.hasClass=b,this.toggleClass=M,this.addClassFor=T,this.parseTemplate=G,this.triggerEvent=q,this.unique=Y,this.closest=re,this.offset=he,this.insertAfter=ae,this.removeElement=Ze,this.isNumeric=Le,this.wrap=_e,this.stripTags=Be,this.uniqueId=Ge,this.uniqueName=Q,this.accurateNumber=H,this.limit=se,this.asArray=ve,this.countDecimals=Me,this.scrollTo=Pe,this.randomIntFromInterval=Te,this.debounce=r,this.throttle=i,this.each=Ue,this.exists=lt,this.bytesToSize=ce,this.getJson=Ke,this.getParents=Ae,this.getParentsUntil=at});vl.util=new ze;var st="no-js",co="js",O=function(){vl.util.hasClass(document.documentElement,st)&&vl.util.removeClass(document.documentElement,st),vl.util.addClass(document.documentElement,co)};O();var We=setTimeout;function fo(){}function ie(d,f){return function(){d.apply(f,arguments)}}function vo(d,f){for(;d._state===3;)d=d._value;if(d._state===0){d._deferreds.push(f);return}d._handled=!0,U._immediateFn(function(){var p=d._state===1?f.onFulfilled:f.onRejected;if(p===null){(d._state===1?ct:_)(f.promise,d._value);return}var h;try{h=p(d._value)}catch(y){_(f.promise,y);return}ct(f.promise,h)})}function ct(d,f){try{if(f===d)throw new TypeError("A promise cannot be resolved with itself.");if(f&&(n(f)==="object"||typeof f=="function")){var p=f.then;if(f instanceof U){d._state=3,d._value=f,C(d);return}else if(typeof p=="function"){be(ie(p,f),d);return}}d._state=1,d._value=f,C(d)}catch(h){_(d,h)}}function _(d,f){d._state=2,d._value=f,C(d)}function C(d){d._state===2&&d._deferreds.length===0&&U._immediateFn(function(){d._handled||U._unhandledRejectionFn(d._value)});for(var f=0,p=d._deferreds.length;f<p;f++)vo(d,d._deferreds[f]);d._deferreds=null}function $(d,f,p){this.onFulfilled=typeof d=="function"?d:null,this.onRejected=typeof f=="function"?f:null,this.promise=p}function be(d,f){var p=!1;try{d(function(h){p||(p=!0,ct(f,h))},function(h){p||(p=!0,_(f,h))})}catch(h){if(p)return;p=!0,_(f,h)}}function U(d){if(!(this instanceof U))throw new TypeError("Promises must be constructed via new");if(typeof d!="function")throw new TypeError("not a function");this._state=0,this._handled=!1,this._value=void 0,this._deferreds=[],be(d,this)}var pe=U.prototype;pe.catch=function(d){return this.then(null,d)},pe.then=function(d,f){var p=new this.constructor(fo);return vo(this,new $(d,f,p)),p},U.all=function(d){return new U(function(f,p){if(!d||typeof d.length>"u")throw new TypeError("Promise.all accepts an array");var h=Array.prototype.slice.call(d);if(h.length===0)return f([]);var y=h.length;function E(V,K){try{if(K&&(n(K)==="object"||typeof K=="function")){var ue=K.then;if(typeof ue=="function"){ue.call(K,function(le){E(V,le)},p);return}}h[V]=K,--y===0&&f(h)}catch(le){p(le)}}for(var R=0;R<h.length;R++)E(R,h[R])})},U.resolve=function(d){return d&&n(d)==="object"&&d.constructor===U?d:new U(function(f){f(d)})},U.reject=function(d){return new U(function(f,p){p(d)})},U.race=function(d){return new U(function(f,p){for(var h=0,y=d.length;h<y;h++)d[h].then(f,p)})},U._immediateFn=typeof setImmediate=="function"&&function(d){setImmediate(d)}||function(d){We(d,0)},U._unhandledRejectionFn=function(f){typeof console<"u"&&console&&console.warn("Possible Unhandled Promise Rejection:",f)},(function(d,f){if("IntersectionObserver"in d&&"IntersectionObserverEntry"in d&&"intersectionRatio"in d.IntersectionObserverEntry.prototype){"isIntersecting"in d.IntersectionObserverEntry.prototype||Object.defineProperty(d.IntersectionObserverEntry.prototype,"isIntersecting",{get:function(){return this.intersectionRatio>0}});return}function p(g){this.time=g.time,this.target=g.target,this.rootBounds=g.rootBounds,this.boundingClientRect=g.boundingClientRect,this.intersectionRect=g.intersectionRect||le(),this.isIntersecting=!!g.intersectionRect;var x=this.boundingClientRect,a=x.width*x.height,v=this.intersectionRect,u=v.width*v.height;a?this.intersectionRatio=Number((u/a).toFixed(4)):this.intersectionRatio=this.isIntersecting?1:0}function h(g,x){var a=x||{};if(typeof g!="function")throw new Error("callback must be a function");if(a.root&&a.root.nodeType!=1)throw new Error("root must be an Element");this._checkForIntersections=E(this._checkForIntersections.bind(this),this.THROTTLE_TIMEOUT),this._callback=g,this._observationTargets=[],this._queuedEntries=[],this._rootMarginValues=this._parseRootMargin(a.rootMargin),this.thresholds=this._initThresholds(a.threshold),this.root=a.root||null,this.rootMargin=this._rootMarginValues.map(function(v){return v.value+v.unit}).join(" ")}h.prototype.THROTTLE_TIMEOUT=100,h.prototype.POLL_INTERVAL=null,h.prototype.USE_MUTATION_OBSERVER=!0,h.prototype.observe=function(g){var x=this._observationTargets.some(function(a){return a.element==g});if(!x){if(!(g&&g.nodeType==1))throw new Error("target must be an Element");this._registerInstance(),this._observationTargets.push({element:g,entry:null}),this._monitorIntersections(),this._checkForIntersections()}},h.prototype.unobserve=function(g){this._observationTargets=this._observationTargets.filter(function(x){return x.element!=g}),this._observationTargets.length||(this._unmonitorIntersections(),this._unregisterInstance())},h.prototype.disconnect=function(){this._observationTargets=[],this._unmonitorIntersections(),this._unregisterInstance()},h.prototype.takeRecords=function(){var g=this._queuedEntries.slice();return this._queuedEntries=[],g},h.prototype._initThresholds=function(g){var x=g||[0];return Array.isArray(x)||(x=[x]),x.sort().filter(function(a,v,u){if(typeof a!="number"||isNaN(a)||a<0||a>1)throw new Error("threshold must be a number between 0 and 1 inclusively");return a!==u[v-1]})},h.prototype._parseRootMargin=function(g){var x=g||"0px",a=x.split(/\s+/).map(function(v){var u=/^(-?\d*\.?\d+)(px|%)$/.exec(v);if(!u)throw new Error("rootMargin must be specified in pixels or percent");return{value:parseFloat(u[1]),unit:u[2]}});return a[1]=a[1]||a[0],a[2]=a[2]||a[0],a[3]=a[3]||a[1],a},h.prototype._monitorIntersections=function(){this._monitoringIntersections||(this._monitoringIntersections=!0,this.POLL_INTERVAL?this._monitoringInterval=setInterval(this._checkForIntersections,this.POLL_INTERVAL):(R(d,"resize",this._checkForIntersections,!0),R(f,"scroll",this._checkForIntersections,!0),this.USE_MUTATION_OBSERVER&&"MutationObserver"in d&&(this._domObserver=new MutationObserver(this._checkForIntersections),this._domObserver.observe(f,{attributes:!0,childList:!0,characterData:!0,subtree:!0}))))},h.prototype._unmonitorIntersections=function(){this._monitoringIntersections&&(this._monitoringIntersections=!1,clearInterval(this._monitoringInterval),this._monitoringInterval=null,V(d,"resize",this._checkForIntersections,!0),V(f,"scroll",this._checkForIntersections,!0),this._domObserver&&(this._domObserver.disconnect(),this._domObserver=null))},h.prototype._checkForIntersections=function(){var g=this._rootIsInDom(),x=g?this._getRootRect():le();this._observationTargets.forEach(function(a){var v=a.element,u=ue(v),w=this._rootContainsTarget(v),A=a.entry,ee=g&&w&&this._computeTargetAndRootIntersection(v,x),de=a.entry=new p({time:y(),target:v,boundingClientRect:u,rootBounds:x,intersectionRect:ee});A?g&&w?this._hasCrossedThreshold(A,de)&&this._queuedEntries.push(de):A&&A.isIntersecting&&this._queuedEntries.push(de):this._queuedEntries.push(de)},this),this._queuedEntries.length&&this._callback(this.takeRecords(),this)},h.prototype._computeTargetAndRootIntersection=function(g,x){if(d.getComputedStyle(g).display!="none"){for(var a=ue(g),v=a,u=Re(g),w=!1;!w;){var A=null,ee=u.nodeType==1?d.getComputedStyle(u):{};if(ee.display=="none")return;if(u==this.root||u==f?(w=!0,A=x):u!=f.body&&u!=f.documentElement&&ee.overflow!="visible"&&(A=ue(u)),A&&(v=K(A,v),!v))break;u=Re(u)}return v}},h.prototype._getRootRect=function(){var g;if(this.root)g=ue(this.root);else{var x=f.documentElement,a=f.body;g={top:0,left:0,right:x.clientWidth||a.clientWidth,width:x.clientWidth||a.clientWidth,bottom:x.clientHeight||a.clientHeight,height:x.clientHeight||a.clientHeight}}return this._expandRectByRootMargin(g)},h.prototype._expandRectByRootMargin=function(g){var x=this._rootMarginValues.map(function(v,u){return v.unit=="px"?v.value:v.value*(u%2?g.width:g.height)/100}),a={top:g.top-x[0],right:g.right+x[1],bottom:g.bottom+x[2],left:g.left-x[3]};return a.width=a.right-a.left,a.height=a.bottom-a.top,a},h.prototype._hasCrossedThreshold=function(g,x){var a=g&&g.isIntersecting?g.intersectionRatio||0:-1,v=x.isIntersecting?x.intersectionRatio||0:-1;if(a!==v)for(var u=0;u<this.thresholds.length;u++){var w=this.thresholds[u];if(w==a||w==v||w<a!=w<v)return!0}},h.prototype._rootIsInDom=function(){return!this.root||qe(f,this.root)},h.prototype._rootContainsTarget=function(g){return qe(this.root||f,g)},h.prototype._registerInstance=function(){},h.prototype._unregisterInstance=function(){};function y(){return d.performance&&performance.now&&performance.now()}function E(g,x){var a=null;return function(){a||(a=setTimeout(function(){g(),a=null},x))}}function R(g,x,a,v){typeof g.addEventListener=="function"?g.addEventListener(x,a,v||!1):typeof g.attachEvent=="function"&&g.attachEvent("on"+x,a)}function V(g,x,a,v){typeof g.removeEventListener=="function"?g.removeEventListener(x,a,v||!1):typeof g.detatchEvent=="function"&&g.detatchEvent("on"+x,a)}function K(g,x){var a=Math.max(g.top,x.top),v=Math.min(g.bottom,x.bottom),u=Math.max(g.left,x.left),w=Math.min(g.right,x.right),A=w-u,ee=v-a;return A>=0&&ee>=0&&{top:a,bottom:v,left:u,right:w,width:A,height:ee}}function ue(g){var x;try{x=g.getBoundingClientRect()}catch{}return x?(x.width&&x.height||(x={top:x.top,right:x.right,bottom:x.bottom,left:x.left,width:x.right-x.left,height:x.bottom-x.top}),x):le()}function le(){return{top:0,bottom:0,left:0,right:0,width:0,height:0}}function qe(g,x){for(var a=x;a;){if(a==g)return!0;a=Re(a)}return!1}function Re(g){var x=g.parentNode;return x&&x.nodeType==11&&x.host?x.host:x}d.IntersectionObserver=h,d.IntersectionObserverEntry=p})(window,document);"document"in window.self&&((!("classList"in document.createElement("_"))||document.createElementNS&&!("classList"in document.createElementNS("http://www.w3.org/2000/svg","g")))&&(function(d){if("Element"in d){var f="classList",p="prototype",h=d.Element[p],y=Object,E=String[p].trim||function(){return this.replace(/^\s+|\s+$/g,"")},R=Array[p].indexOf||function(g){for(var x=0,a=this.length;x<a;x++)if(x in this&&this[x]===g)return x;return-1},V=function(x,a){this.name=x,this.code=DOMException[x],this.message=a},K=function(x,a){if(a==="")throw new V("SYNTAX_ERR","An invalid or illegal string was specified");if(/\s/.test(a))throw new V("INVALID_CHARACTER_ERR","String contains an invalid character");return R.call(x,a)},ue=function(x){for(var a=E.call(x.getAttribute("class")||""),v=a?a.split(/\s+/):[],u=0,w=v.length;u<w;u++)this.push(v[u]);this._updateClassName=function(){x.setAttribute("class",this.toString())}},le=ue[p]=[],qe=function(){return new ue(this)};if(V[p]=Error[p],le.item=function(g){return this[g]||null},le.contains=function(g){return g+="",K(this,g)!==-1},le.add=function(){var g=arguments,x=0,a=g.length,v,u=!1;do v=g[x]+"",K(this,v)===-1&&(this.push(v),u=!0);while(++x<a);u&&this._updateClassName()},le.remove=function(){var g=arguments,x=0,a=g.length,v,u=!1,w;do for(v=g[x]+"",w=K(this,v);w!==-1;)this.splice(w,1),u=!0,w=K(this,v);while(++x<a);u&&this._updateClassName()},le.toggle=function(g,x){g+="";var a=this.contains(g),v=a?x!==!0&&"remove":x!==!1&&"add";return v&&this[v](g),x===!0||x===!1?x:!a},le.toString=function(){return this.join(" ")},y.defineProperty){var Re={get:qe,enumerable:!0,configurable:!0};try{y.defineProperty(h,f,Re)}catch(g){(g.number===void 0||g.number===-2146823252)&&(Re.enumerable=!1,y.defineProperty(h,f,Re))}}else y[p].__defineGetter__&&h.__defineGetter__(f,qe)}})(window.self),(function(){var d=document.createElement("_");if(d.classList.add("c1","c2"),!d.classList.contains("c2")){var f=function(y){var E=DOMTokenList.prototype[y];DOMTokenList.prototype[y]=function(R){var V,K=arguments.length;for(V=0;V<K;V++)R=arguments[V],E.call(this,R)}};f("add"),f("remove")}if(d.classList.toggle("c3",!1),d.classList.contains("c3")){var p=DOMTokenList.prototype.toggle;DOMTokenList.prototype.toggle=function(h,y){return 1 in arguments&&!this.contains(h)==!y?y:p.call(this,h)}}d=null})()),Array.from||(Array.from=(function(){var d=Object.prototype.toString,f=function(R){return typeof R=="function"||d.call(R)==="[object Function]"},p=function(R){var V=Number(R);return isNaN(V)?0:V===0||!isFinite(V)?V:(V>0?1:-1)*Math.floor(Math.abs(V))},h=Math.pow(2,53)-1,y=function(R){var V=p(R);return Math.min(Math.max(V,0),h)};return function(R){var V=this,K=Object(R);if(R==null)throw new TypeError("Array.from requires an array-like object - not null or undefined");var ue=arguments.length>1?arguments[1]:void 0,le;if(typeof ue<"u"){if(!f(ue))throw new TypeError("Array.from: when provided, the second argument must be a function");arguments.length>2&&(le=arguments[2])}for(var qe=y(K.length),Re=f(V)?Object(new V(qe)):new Array(qe),g=0,x;g<qe;)x=K[g],ue?Re[g]=typeof le>"u"?ue(x,g):ue.call(le,x,g):Re[g]=x,g+=1;return Re.length=qe,Re}})()),(function(d){typeof d.matches!="function"&&(d.matches=d.msMatchesSelector||d.mozMatchesSelector||d.webkitMatchesSelector||function(p){for(var h=this,y=(h.document||h.ownerDocument).querySelectorAll(p),E=0;y[E]&&y[E]!==h;)++E;return!!y[E]}),typeof d.closest!="function"&&(d.closest=function(p){for(var h=this;h&&h.nodeType===1;){if(h.matches(p))return h;h=h.parentNode}return null})})(window.Element.prototype),Array.prototype.forEach||(Array.prototype.forEach=function(d,f){var p,h;if(this===null)throw new TypeError(" this is null or not defined");var y=Object(this),E=y.length>>>0;if(typeof d!="function")throw new TypeError("".concat(d," is not a function"));for(arguments.length>1&&(p=f),h=0;h<E;){var R=void 0;h in y&&(R=y[h],d.call(p,R,h,y)),h++}}),Array.prototype.map||(Array.prototype.map=function(d){if(this===void 0||this===null)throw new TypeError;var f=Object(this),p=f.length>>>0;if(typeof d!="function")throw new TypeError;for(var h=new Array(p),y=arguments.length>=2?arguments[1]:void 0,E=0;E<p;E++)E in f&&(h[E]=d.call(y,f[E],E,f));return h}),typeof Object.assign!="function"&&Object.defineProperty(Object,"assign",{value:function(f,p){if(f==null)throw new TypeError("Cannot convert undefined or null to object");for(var h=Object(f),y=1;y<arguments.length;y++){var E=arguments[y];if(E!=null)for(var R in E)Object.prototype.hasOwnProperty.call(E,R)&&(h[R]=E[R])}return h},writable:!0,configurable:!0}),(function(){if("content"in document.createElement("template"))return!1;for(var d=document.getElementsByTagName("template"),f=d.length,p=0;p<f;++p){for(var h=d[p],y=h.childNodes,E=document.createDocumentFragment();y[0];)E.appendChild(y[0]);h.content=E}})(),Math.trunc=Math.trunc||function(d){return d<0?Math.ceil(d):Math.floor(d)},(function(){if(typeof window.CustomEvent=="function")return!1;function d(f,p){p=p||{bubbles:!1,cancelable:!1,detail:void 0};var h=document.createEvent("CustomEvent");return h.initCustomEvent(f,p.bubbles,p.cancelable,p.detail),h}d.prototype=window.Event.prototype,window.CustomEvent=d})(),Array.prototype.includes||(Array.prototype.includes=function(d){var f=!1;return this.indexOf(d)!==-1&&(f=!0),f}),Array.prototype.find||Object.defineProperty(Array.prototype,"find",{value:function(f){if(this==null)throw TypeError('"this" is null or not defined');var p=Object(this),h=p.length>>>0;if(typeof f!="function")throw TypeError("predicate must be a function");for(var y=arguments[1],E=0;E<h;){var R=p[E];if(f.call(y,R,E,p))return R;E++}},configurable:!0,writable:!0});var ft={"generic.are":"zijn","generic.is":"is","drilldown.close_menu":"Sluit menu","drilldown.search":"Zoek","drilldown.back_to_level":"Terug naar niveau $1","drilldown.no_results":"Geen resultaten gevonden","slider.next_slide":"volgende slide","slider.prev_slide":"vorige slide","lightbox.next_slide":"Volgende (Pijltje naar rechts)","lightbox.prev_slide":"Vorige (Pijltje naar links)","lightbox.zoom_in_out":"Zoom in/uit","lightbox.close":"Esc/sluiten","codepreview.copy":"Copy","codepreview.copied":"Copied","codepreview.copy_to_clipboard":"Copy to clipboard","autocomplete.my_location":"Mijn Locatie","autocomplete.loading_location":"Locatie ophalen...","autocomplete.no_results":"Geen resultaten","autocomplete.no_results_found":"Er zijn geen resultaten beschikbaar","autocomplete.results_found":"Er $2 $1 beschikbaar","autocomplete.results":"resultaten","autocomplete.result":"resultaat","select.search_placeholder_value":"Zoek item","select.placeholder_value":"Selecteer item","select.no_results":"Geen resultaten gevonden","select.no_more_options":"Geen resterende opties gevonden","upload.add_files":"Bijlage toevoegen","upload.add_files_subtitle":"Sleep de bijlage naar hier om toe te voegen","upload.file_to_big":"Het bestand mag maximaal $1 zijn.","upload.file-type_not_allowed":"Dit bestandstype is niet toegestaan.","upload.to_many_files":"Je kan maximaal $1 bestand(en) uploaden.","upload.response_error":"Er liep iets fout bij het uploaden."},Mo=(function(){function d(){e(this,d),this.i18n=ft}return o(d,[{key:"t",value:function(p){var h=this.i18n[p];if(h){for(var y=0,E=arguments.length,R=new Array(E>1?E-1:0),V=1;V<E;V++)R[V-1]=arguments[V];for(var K=0,ue=R;K<ue.length;K++){var le=ue[K];y++,h=h.replace("$"+y,le.toString())}}else return p;return h}}]),d})();window.vl=window.vl||{},vl.ns=vl.ns||"vl-",window.Promise||(window.Promise=U),vl.i18n=new Mo});var Br=class{constructor(){this.value=null}_getBreakpoint(){return window.getComputedStyle(document.body,":before").getPropertyValue("content").replace(/"/g,"")}dress(){this.value=this._getBreakpoint(),window.addEventListener("resize",vl.util.debounce(()=>{this.refreshValue()}),50)}refreshValue(){let e=this._getBreakpoint(),t=this.value!==e;this.value=e,t&&window.dispatchEvent(new CustomEvent("vl-breakpoint-changed",{detail:{breakpoint:e}}))}};"breakpoint"in vl||(vl.breakpoint=new Br,vl.breakpoint.dress());var hc=window.vl,uc=window.breakpoint;var ot={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Wt=n=>(...e)=>({_$litDirective$:n,values:e}),Et=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,o){this._$Ct=e,this._$AM=t,this._$Ci=o}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Z=Wt(class extends Et{constructor(n){if(super(n),n.type!==ot.ATTRIBUTE||n.name!=="class"||n.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(n){return" "+Object.keys(n).filter(e=>n[e]).join(" ")+" "}update(n,[e]){if(this.st===void 0){this.st=new Set,n.strings!==void 0&&(this.nt=new Set(n.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let t=n.element.classList;for(let o of this.st)o in e||(t.remove(o),this.st.delete(o));for(let o in e){let r=!!e[o];r===this.st.has(o)||this.nt?.has(o)||(r?(t.add(o),this.st.add(o)):(t.remove(o),this.st.delete(o)))}return je}});var kl=c`
    .vl-icon--add::before {
        content: '\\F101';
    }

    .vl-icon--addressbook::before {
        content: '\\F102';
    }

    .vl-icon--airplane::before {
        content: '\\F103';
    }

    .vl-icon--alarm-silent::before {
        content: '\\F104';
    }

    .vl-icon--alarm::before {
        content: '\\F105';
    }

    .vl-icon--alert-circle-filled::before {
        content: '\\F106';
    }

    .vl-icon--alert-circle::before {
        content: '\\F107';
    }

    .vl-icon--alert-small::before {
        content: '\\F108';
    }

    .vl-icon--alert-triangle-filled::before {
        content: '\\F109';
    }

    .vl-icon--alert-triangle::before {
        content: '\\F10A';
    }

    .vl-icon--align-center::before {
        content: '\\F10B';
    }

    .vl-icon--align-justify::before {
        content: '\\F10C';
    }

    .vl-icon--align-left::before {
        content: '\\F10D';
    }

    .vl-icon--align-right::before {
        content: '\\F10E';
    }

    .vl-icon--apple::before {
        content: '\\F10F';
    }

    .vl-icon--area::before {
        content: '\\F110';
    }

    .vl-icon--arrange-1-to-9::before {
        content: '\\F111';
    }

    .vl-icon--arrange-9-to-1::before {
        content: '\\F112';
    }

    .vl-icon--arrange-a-to-z::before {
        content: '\\F113';
    }

    .vl-icon--arrange-amount-large-to-small::before {
        content: '\\F114';
    }

    .vl-icon--arrange-amount-small-to-large::before {
        content: '\\F115';
    }

    .vl-icon--arrange-z-to-a::before {
        content: '\\F116';
    }

    .vl-icon--arrow-bottom::before {
        content: '\\F117';
    }

    .vl-icon--arrow-down-fat::before {
        content: '\\F118';
    }

    .vl-icon--arrow-down-thin::before {
        content: '\\F119';
    }

    .vl-icon--arrow-down::before {
        content: '\\F11A';
    }

    .vl-icon--arrow-freemove::before {
        content: '\\F11B';
    }

    .vl-icon--arrow-left-fat::before {
        content: '\\F11C';
    }

    .vl-icon--arrow-left-thin::before {
        content: '\\F11D';
    }

    .vl-icon--arrow-left::before {
        content: '\\F11E';
    }

    .vl-icon--arrow-right-fat::before {
        content: '\\F11F';
    }

    .vl-icon--arrow-right-thin::before {
        content: '\\F120';
    }

    .vl-icon--arrow-right::before {
        content: '\\F121';
    }

    .vl-icon--arrow-thin::before {
        content: '\\F122';
    }

    .vl-icon--arrow-up-fat::before {
        content: '\\F123';
    }

    .vl-icon--arrow-up-thin::before {
        content: '\\F124';
    }

    .vl-icon--arrow-up::before {
        content: '\\F125';
    }

    .vl-icon--arrow::before {
        content: '\\F126';
    }

    .vl-icon--asterisk::before {
        content: '\\F127';
    }

    .vl-icon--audio-description::before {
        content: '\\F128';
    }

    .vl-icon--back::before {
        content: '\\F129';
    }

    .vl-icon--ban::before {
        content: '\\F12A';
    }

    .vl-icon--banking-bill-euro::before {
        content: '\\F12B';
    }

    .vl-icon--battery-charging::before {
        content: '\\F12C';
    }

    .vl-icon--bell::before {
        content: '\\F12D';
    }

    .vl-icon--bike-closed-criterium::before {
        content: '\\F12E';
    }

    .vl-icon--bike-open-criterium::before {
        content: '\\F12F';
    }

    .vl-icon--bike::before {
        content: '\\F130';
    }

    .vl-icon--bin::before {
        content: '\\F131';
    }

    .vl-icon--binoculars::before {
        content: '\\F132';
    }

    .vl-icon--boat-ship::before {
        content: '\\F133';
    }

    .vl-icon--bold::before {
        content: '\\F134';
    }

    .vl-icon--book::before {
        content: '\\F135';
    }

    .vl-icon--bookmark-alt-1::before {
        content: '\\F136';
    }

    .vl-icon--bookmark-alt-2::before {
        content: '\\F137';
    }

    .vl-icon--bookmark::before {
        content: '\\F138';
    }

    .vl-icon--breadcrumb-separator::before {
        content: '\\F139';
    }

    .vl-icon--briefcase::before {
        content: '\\F13A';
    }

    .vl-icon--building-2::before {
        content: '\\F13B';
    }

    .vl-icon--building-big::before {
        content: '\\F13C';
    }

    .vl-icon--building::before {
        content: '\\F13D';
    }

    .vl-icon--bullet::before {
        content: '\\F13E';
    }

    .vl-icon--burger-alt::before {
        content: '\\F13F';
    }

    .vl-icon--burger::before {
        content: '\\F140';
    }

    .vl-icon--burgerprofiel::before {
        content: '\\F141';
    }

    .vl-icon--bus::before {
        content: '\\F142';
    }

    .vl-icon--business-graph-bar::before {
        content: '\\F143';
    }

    .vl-icon--business-graph-pie::before {
        content: '\\F144';
    }

    .vl-icon--cabinet::before {
        content: '\\F145';
    }

    .vl-icon--cake::before {
        content: '\\F146';
    }

    .vl-icon--calculator::before {
        content: '\\F147';
    }

    .vl-icon--calendar-add::before {
        content: '\\F148';
    }

    .vl-icon--calendar-check::before {
        content: '\\F149';
    }

    .vl-icon--calendar-subtract::before {
        content: '\\F14A';
    }

    .vl-icon--calendar::before {
        content: '\\F14B';
    }

    .vl-icon--calendar_check::before {
        content: '\\F14C';
    }

    .vl-icon--calendar_date::before {
        content: '\\F14D';
    }

    .vl-icon--camera::before {
        content: '\\F14E';
    }

    .vl-icon--car-wheel::before {
        content: '\\F14F';
    }

    .vl-icon--car::before {
        content: '\\F150';
    }

    .vl-icon--chat-bubble-square-alert::before {
        content: '\\F151';
    }

    .vl-icon--chat-bubble-square-alt::before {
        content: '\\F152';
    }

    .vl-icon--chat-bubble-square::before {
        content: '\\F153';
    }

    .vl-icon--chat-help::before {
        content: '\\F154';
    }

    .vl-icon--chat::before {
        content: '\\F155';
    }

    .vl-icon--check-circle::before {
        content: '\\F156';
    }

    .vl-icon--check-filled::before {
        content: '\\F157';
    }

    .vl-icon--check-naked::before {
        content: '\\F158';
    }

    .vl-icon--check-shield::before {
        content: '\\F159';
    }

    .vl-icon--check-small::before {
        content: '\\F15A';
    }

    .vl-icon--check-thin::before {
        content: '\\F15B';
    }

    .vl-icon--check::before {
        content: '\\F15C';
    }

    .vl-icon--child::before {
        content: '\\F15D';
    }

    .vl-icon--clock::before {
        content: '\\F15E';
    }

    .vl-icon--close-filled::before {
        content: '\\F15F';
    }

    .vl-icon--close-light::before {
        content: '\\F160';
    }

    .vl-icon--close-naked::before {
        content: '\\F161';
    }

    .vl-icon--close::before {
        content: '\\F162';
    }

    .vl-icon--cloud-download::before {
        content: '\\F163';
    }

    .vl-icon--cloud-upload::before {
        content: '\\F164';
    }

    .vl-icon--cloud::before {
        content: '\\F165';
    }

    .vl-icon--code-branch::before {
        content: '\\F166';
    }

    .vl-icon--coffee-cup::before {
        content: '\\F167';
    }

    .vl-icon--cog::before {
        content: '\\F168';
    }

    .vl-icon--coin-stack::before {
        content: '\\F169';
    }

    .vl-icon--compass::before {
        content: '\\F16A';
    }

    .vl-icon--computer-screen::before {
        content: '\\F16B';
    }

    .vl-icon--confluence::before {
        content: '\\F16C';
    }

    .vl-icon--construction-crane::before {
        content: '\\F16D';
    }

    .vl-icon--construction-shack::before {
        content: '\\F16E';
    }

    .vl-icon--contactbook::before {
        content: '\\F16F';
    }

    .vl-icon--contacts::before {
        content: '\\F170';
    }

    .vl-icon--content-book-favorite-star::before {
        content: '\\F171';
    }

    .vl-icon--content-book::before {
        content: '\\F172';
    }

    .vl-icon--content-box::before {
        content: '\\F173';
    }

    .vl-icon--content-filter::before {
        content: '\\F174';
    }

    .vl-icon--content-layers-hide::before {
        content: '\\F175';
    }

    .vl-icon--content-layers-show::before {
        content: '\\F176';
    }

    .vl-icon--content-note::before {
        content: '\\F177';
    }

    .vl-icon--content-view-column::before {
        content: '\\F178';
    }

    .vl-icon--content-view-module::before {
        content: '\\F179';
    }

    .vl-icon--contract::before {
        content: '\\F17A';
    }

    .vl-icon--control-cross-over::before {
        content: '\\F17B';
    }

    .vl-icon--copy-paste::before {
        content: '\\F17C';
    }

    .vl-icon--copyright::before {
        content: '\\F17D';
    }

    .vl-icon--credit-card::before {
        content: '\\F17E';
    }

    .vl-icon--crop::before {
        content: '\\F17F';
    }

    .vl-icon--cross-thin::before {
        content: '\\F180';
    }

    .vl-icon--cross::before {
        content: '\\F181';
    }

    .vl-icon--cursor-arrow-big::before {
        content: '\\F182';
    }

    .vl-icon--cursor-arrow-small::before {
        content: '\\F183';
    }

    .vl-icon--cursor-finger-down::before {
        content: '\\F184';
    }

    .vl-icon--cursor-finger-left::before {
        content: '\\F185';
    }

    .vl-icon--cursor-finger-right::before {
        content: '\\F186';
    }

    .vl-icon--cursor-finger-up::before {
        content: '\\F187';
    }

    .vl-icon--cursor-hand::before {
        content: '\\F188';
    }

    .vl-icon--cursor-hold::before {
        content: '\\F189';
    }

    .vl-icon--dashboard::before {
        content: '\\F18A';
    }

    .vl-icon--data-download::before {
        content: '\\F18B';
    }

    .vl-icon--data-transfer::before {
        content: '\\F18C';
    }

    .vl-icon--data-upload::before {
        content: '\\F18D';
    }

    .vl-icon--demonstration::before {
        content: '\\F18E';
    }

    .vl-icon--diagram::before {
        content: '\\F18F';
    }

    .vl-icon--direction-sign::before {
        content: '\\F190';
    }

    .vl-icon--document-small::before {
        content: '\\F191';
    }

    .vl-icon--document::before {
        content: '\\F192';
    }

    .vl-icon--double-arrow::before {
        content: '\\F193';
    }

    .vl-icon--download-harddisk::before {
        content: '\\F194';
    }

    .vl-icon--drawer-down::before {
        content: '\\F195';
    }

    .vl-icon--drawer::before {
        content: '\\F196';
    }

    .vl-icon--drink-bottle::before {
        content: '\\F197';
    }

    .vl-icon--eco-throw-trash::before {
        content: '\\F198';
    }

    .vl-icon--edit::before {
        content: '\\F199';
    }

    .vl-icon--eloket::before {
        content: '\\F19A';
    }

    .vl-icon--email-read::before {
        content: '\\F19B';
    }

    .vl-icon--email::before {
        content: '\\F19C';
    }

    .vl-icon--enlarge::before {
        content: '\\F19D';
    }

    .vl-icon--envelope::before {
        content: '\\F19E';
    }

    .vl-icon--expand-horizontal-alt::before {
        content: '\\F19F';
    }

    .vl-icon--expand-horizontal::before {
        content: '\\F1A0';
    }

    .vl-icon--expand-vertical::before {
        content: '\\F1A1';
    }

    .vl-icon--expand::before {
        content: '\\F1A2';
    }

    .vl-icon--external::before {
        content: '\\F1A3';
    }

    .vl-icon--face-id::before {
        content: '\\F1A4';
    }

    .vl-icon--facebook::before {
        content: '\\F1A5';
    }

    .vl-icon--faq::before {
        content: '\\F1A6';
    }

    .vl-icon--fastback::before {
        content: '\\F1A7';
    }

    .vl-icon--fastforward::before {
        content: '\\F1A8';
    }

    .vl-icon--fax::before {
        content: '\\F1A9';
    }

    .vl-icon--field::before {
        content: '\\F1AA';
    }

    .vl-icon--file-audio::before {
        content: '\\F1AB';
    }

    .vl-icon--file-copy::before {
        content: '\\F1AC';
    }

    .vl-icon--file-download::before {
        content: '\\F1AD';
    }

    .vl-icon--file-edit::before {
        content: '\\F1AE';
    }

    .vl-icon--file-image::before {
        content: '\\F1AF';
    }

    .vl-icon--file-new::before {
        content: '\\F1B0';
    }

    .vl-icon--file-office-doc::before {
        content: '\\F1B1';
    }

    .vl-icon--file-office-pdf::before {
        content: '\\F1B2';
    }

    .vl-icon--file-office-ppt::before {
        content: '\\F1B3';
    }

    .vl-icon--file-office-xls::before {
        content: '\\F1B4';
    }

    .vl-icon--file-swap::before {
        content: '\\F1B5';
    }

    .vl-icon--file-tasks-check::before {
        content: '\\F1B6';
    }

    .vl-icon--file-upload::before {
        content: '\\F1B7';
    }

    .vl-icon--file-video::before {
        content: '\\F1B8';
    }

    .vl-icon--file-zipped-new::before {
        content: '\\F1B9';
    }

    .vl-icon--file-zipped-vice::before {
        content: '\\F1BA';
    }

    .vl-icon--file::before {
        content: '\\F1BB';
    }

    .vl-icon--files-coding::before {
        content: '\\F1BC';
    }

    .vl-icon--film::before {
        content: '\\F1BD';
    }

    .vl-icon--fingerprint::before {
        content: '\\F1BE';
    }

    .vl-icon--flickr::before {
        content: '\\F1BF';
    }

    .vl-icon--focus::before {
        content: '\\F1C0';
    }

    .vl-icon--folder::before {
        content: '\\F1C1';
    }

    .vl-icon--font::before {
        content: '\\F1C2';
    }

    .vl-icon--food-apple::before {
        content: '\\F1C3';
    }

    .vl-icon--food-grain::before {
        content: '\\F1C4';
    }

    .vl-icon--gender-female-male::before {
        content: '\\F1C5';
    }

    .vl-icon--gender-female::before {
        content: '\\F1C6';
    }

    .vl-icon--gender-male::before {
        content: '\\F1C7';
    }

    .vl-icon--gender-transgender::before {
        content: '\\F1C8';
    }

    .vl-icon--globe-alt::before {
        content: '\\F1C9';
    }

    .vl-icon--globe::before {
        content: '\\F1CA';
    }

    .vl-icon--google-play::before {
        content: '\\F1CB';
    }

    .vl-icon--googleplus::before {
        content: '\\F1CC';
    }

    .vl-icon--graduate::before {
        content: '\\F1CD';
    }

    .vl-icon--graduation-hat::before {
        content: '\\F1CE';
    }

    .vl-icon--hammer-anvil::before {
        content: '\\F1CF';
    }

    .vl-icon--hammer::before {
        content: '\\F1D0';
    }

    .vl-icon--hand-hint::before {
        content: '\\F1D1';
    }

    .vl-icon--harddisk::before {
        content: '\\F1D2';
    }

    .vl-icon--headphone::before {
        content: '\\F1D3';
    }

    .vl-icon--health-first-aid-kit::before {
        content: '\\F1D4';
    }

    .vl-icon--health-heart-pulse::before {
        content: '\\F1D5';
    }

    .vl-icon--health-hospital::before {
        content: '\\F1D6';
    }

    .vl-icon--hide::before {
        content: '\\F1D7';
    }

    .vl-icon--hierarchy::before {
        content: '\\F1D8';
    }

    .vl-icon--hotel-bath-shower::before {
        content: '\\F1D9';
    }

    .vl-icon--hotel-bed::before {
        content: '\\F1DA';
    }

    .vl-icon--hotel-fire-alarm::before {
        content: '\\F1DB';
    }

    .vl-icon--hotel-shower::before {
        content: '\\F1DC';
    }

    .vl-icon--hourglass::before {
        content: '\\F1DD';
    }

    .vl-icon--id-card::before {
        content: '\\F1DE';
    }

    .vl-icon--id::before {
        content: '\\F1DF';
    }

    .vl-icon--images-copy::before {
        content: '\\F1E0';
    }

    .vl-icon--images::before {
        content: '\\F1E1';
    }

    .vl-icon--inbox::before {
        content: '\\F1E2';
    }

    .vl-icon--indent-left::before {
        content: '\\F1E3';
    }

    .vl-icon--indent-right::before {
        content: '\\F1E4';
    }

    .vl-icon--info-circle::before {
        content: '\\F1E5';
    }

    .vl-icon--info-filled::before {
        content: '\\F1E6';
    }

    .vl-icon--info-naked::before {
        content: '\\F1E7';
    }

    .vl-icon--info::before {
        content: '\\F1E8';
    }

    .vl-icon--instagram::before {
        content: '\\F1E9';
    }

    .vl-icon--ironing::before {
        content: '\\F1EA';
    }

    .vl-icon--italic::before {
        content: '\\F1EB';
    }

    .vl-icon--jira::before {
        content: '\\F1EC';
    }

    .vl-icon--key::before {
        content: '\\F1ED';
    }

    .vl-icon--keyboard::before {
        content: '\\F1EE';
    }

    .vl-icon--laptop::before {
        content: '\\F1EF';
    }

    .vl-icon--leisure-ticket::before {
        content: '\\F1F0';
    }

    .vl-icon--lightbulb::before {
        content: '\\F1F1';
    }

    .vl-icon--link-broken::before {
        content: '\\F1F2';
    }

    .vl-icon--link::before {
        content: '\\F1F3';
    }

    .vl-icon--linkedin::before {
        content: '\\F1F4';
    }

    .vl-icon--list-add::before {
        content: '\\F1F5';
    }

    .vl-icon--list-bullets-alt::before {
        content: '\\F1F6';
    }

    .vl-icon--list-bullets::before {
        content: '\\F1F7';
    }

    .vl-icon--list-numbers::before {
        content: '\\F1F8';
    }

    .vl-icon--list::before {
        content: '\\F1F9';
    }

    .vl-icon--loader::before {
        content: '\\F1FA';
    }

    .vl-icon--location-direction-arrow::before {
        content: '\\F1FB';
    }

    .vl-icon--location-gps::before {
        content: '\\F1FC';
    }

    .vl-icon--location-map::before {
        content: '\\F1FD';
    }

    .vl-icon--location::before {
        content: '\\F1FE';
    }

    .vl-icon--lock-unlock::before {
        content: '\\F1FF';
    }

    .vl-icon--lock::before {
        content: '\\F200';
    }

    .vl-icon--login::before {
        content: '\\F201';
    }

    .vl-icon--logout::before {
        content: '\\F202';
    }

    .vl-icon--long-arrow::before {
        content: '\\F203';
    }

    .vl-icon--magic-wand::before {
        content: '\\F204';
    }

    .vl-icon--magnifier::before {
        content: '\\F205';
    }

    .vl-icon--mail::before {
        content: '\\F206';
    }

    .vl-icon--market::before {
        content: '\\F207';
    }

    .vl-icon--menu::before {
        content: '\\F208';
    }

    .vl-icon--messenger::before {
        content: '\\F209';
    }

    .vl-icon--microphone-off::before {
        content: '\\F20A';
    }

    .vl-icon--microphone::before {
        content: '\\F20B';
    }

    .vl-icon--milk-carton::before {
        content: '\\F20C';
    }

    .vl-icon--minus-circle::before {
        content: '\\F20D';
    }

    .vl-icon--minus::before {
        content: '\\F20E';
    }

    .vl-icon--mobile-phone::before {
        content: '\\F20F';
    }

    .vl-icon--money-note::before {
        content: '\\F210';
    }

    .vl-icon--move-down::before {
        content: '\\F211';
    }

    .vl-icon--move-left-right::before {
        content: '\\F212';
    }

    .vl-icon--move-up::before {
        content: '\\F213';
    }

    .vl-icon--moving-elevator::before {
        content: '\\F214';
    }

    .vl-icon--music-note::before {
        content: '\\F215';
    }

    .vl-icon--nature-leaf::before {
        content: '\\F216';
    }

    .vl-icon--nature-tree::before {
        content: '\\F217';
    }

    .vl-icon--nav-down-double::before {
        content: '\\F218';
    }

    .vl-icon--nav-down-light::before {
        content: '\\F219';
    }

    .vl-icon--nav-down::before {
        content: '\\F21A';
    }

    .vl-icon--nav-left-double::before {
        content: '\\F21B';
    }

    .vl-icon--nav-left-light::before {
        content: '\\F21C';
    }

    .vl-icon--nav-left::before {
        content: '\\F21D';
    }

    .vl-icon--nav-right-double::before {
        content: '\\F21E';
    }

    .vl-icon--nav-right-light::before {
        content: '\\F21F';
    }

    .vl-icon--nav-right::before {
        content: '\\F220';
    }

    .vl-icon--nav-show-more-horizontal::before {
        content: '\\F221';
    }

    .vl-icon--nav-show-more-vertical::before {
        content: '\\F222';
    }

    .vl-icon--nav-up-double::before {
        content: '\\F223';
    }

    .vl-icon--nav-up-light::before {
        content: '\\F224';
    }

    .vl-icon--nav-up::before {
        content: '\\F225';
    }

    .vl-icon--news::before {
        content: '\\F226';
    }

    .vl-icon--newsletter::before {
        content: '\\F227';
    }

    .vl-icon--newspaper::before {
        content: '\\F228';
    }

    .vl-icon--next::before {
        content: '\\F229';
    }

    .vl-icon--organization-network::before {
        content: '\\F22A';
    }

    .vl-icon--other-annoyances-alt::before {
        content: '\\F22B';
    }

    .vl-icon--other-annoyances::before {
        content: '\\F22C';
    }

    .vl-icon--paint-brush::before {
        content: '\\F22D';
    }

    .vl-icon--paint-palette::before {
        content: '\\F22E';
    }

    .vl-icon--paper::before {
        content: '\\F22F';
    }

    .vl-icon--paperclip::before {
        content: '\\F230';
    }

    .vl-icon--paperplane::before {
        content: '\\F231';
    }

    .vl-icon--paragraph::before {
        content: '\\F232';
    }

    .vl-icon--pause::before {
        content: '\\F233';
    }

    .vl-icon--pencil-ruler::before {
        content: '\\F234';
    }

    .vl-icon--pencil-write::before {
        content: '\\F235';
    }

    .vl-icon--pencil::before {
        content: '\\F236';
    }

    .vl-icon--pennants::before {
        content: '\\F237';
    }

    .vl-icon--phone-incoming::before {
        content: '\\F238';
    }

    .vl-icon--phone-off::before {
        content: '\\F239';
    }

    .vl-icon--phone-outgoing::before {
        content: '\\F23A';
    }

    .vl-icon--phone-record::before {
        content: '\\F23B';
    }

    .vl-icon--phone-signal-low::before {
        content: '\\F23C';
    }

    .vl-icon--phone-speaker::before {
        content: '\\F23D';
    }

    .vl-icon--phone::before {
        content: '\\F23E';
    }

    .vl-icon--pick-up::before {
        content: '\\F23F';
    }

    .vl-icon--pin-paper::before {
        content: '\\F240';
    }

    .vl-icon--pin::before {
        content: '\\F241';
    }

    .vl-icon--pinterest::before {
        content: '\\F242';
    }

    .vl-icon--places-factory::before {
        content: '\\F243';
    }

    .vl-icon--places-home::before {
        content: '\\F244';
    }

    .vl-icon--play::before {
        content: '\\F245';
    }

    .vl-icon--playstreet::before {
        content: '\\F246';
    }

    .vl-icon--plug::before {
        content: '\\F247';
    }

    .vl-icon--plus-circle-filled::before {
        content: '\\F248';
    }

    .vl-icon--plus-circle::before {
        content: '\\F249';
    }

    .vl-icon--plus-naked::before {
        content: '\\F24A';
    }

    .vl-icon--plus::before {
        content: '\\F24B';
    }

    .vl-icon--power-button::before {
        content: '\\F24C';
    }

    .vl-icon--printer-view::before {
        content: '\\F24D';
    }

    .vl-icon--printer::before {
        content: '\\F24E';
    }

    .vl-icon--profile-active::before {
        content: '\\F24F';
    }

    .vl-icon--programming-bug::before {
        content: '\\F250';
    }

    .vl-icon--programming-jigsaw::before {
        content: '\\F251';
    }

    .vl-icon--publication::before {
        content: '\\F252';
    }

    .vl-icon--question-mark-filled::before {
        content: '\\F253';
    }

    .vl-icon--question-mark-naked::before {
        content: '\\F254';
    }

    .vl-icon--question-mark-small::before {
        content: '\\F255';
    }

    .vl-icon--question-mark::before {
        content: '\\F256';
    }

    .vl-icon--question::before {
        content: '\\F257';
    }

    .vl-icon--recreation::before {
        content: '\\F258';
    }

    .vl-icon--reply-all::before {
        content: '\\F259';
    }

    .vl-icon--reply::before {
        content: '\\F25A';
    }

    .vl-icon--rewards-certified-badge::before {
        content: '\\F25B';
    }

    .vl-icon--rewards-gift::before {
        content: '\\F25C';
    }

    .vl-icon--road-block::before {
        content: '\\F25D';
    }

    .vl-icon--road::before {
        content: '\\F25E';
    }

    .vl-icon--romance-marriage-license::before {
        content: '\\F25F';
    }

    .vl-icon--ruler::before {
        content: '\\F260';
    }

    .vl-icon--safe::before {
        content: '\\F261';
    }

    .vl-icon--save::before {
        content: '\\F262';
    }

    .vl-icon--scaffold::before {
        content: '\\F263';
    }

    .vl-icon--scan::before {
        content: '\\F264';
    }

    .vl-icon--scissors::before {
        content: '\\F265';
    }

    .vl-icon--search::before {
        content: '\\F266';
    }

    .vl-icon--server::before {
        content: '\\F267';
    }

    .vl-icon--settings::before {
        content: '\\F268';
    }

    .vl-icon--share-megaphone::before {
        content: '\\F269';
    }

    .vl-icon--share-rss-feed::before {
        content: '\\F26A';
    }

    .vl-icon--share::before {
        content: '\\F26B';
    }

    .vl-icon--shipping-truck::before {
        content: '\\F26C';
    }

    .vl-icon--shopping-basket-add::before {
        content: '\\F26D';
    }

    .vl-icon--shopping-basket-subtract::before {
        content: '\\F26E';
    }

    .vl-icon--shopping-basket::before {
        content: '\\F26F';
    }

    .vl-icon--shopping-cart::before {
        content: '\\F270';
    }

    .vl-icon--shopping::before {
        content: '\\F271';
    }

    .vl-icon--shrink::before {
        content: '\\F272';
    }

    .vl-icon--sign-disable::before {
        content: '\\F273';
    }

    .vl-icon--sign-recycle::before {
        content: '\\F274';
    }

    .vl-icon--sitemap::before {
        content: '\\F275';
    }

    .vl-icon--skype::before {
        content: '\\F276';
    }

    .vl-icon--smiley-poker-face::before {
        content: '\\F277';
    }

    .vl-icon--smiley-smile::before {
        content: '\\F278';
    }

    .vl-icon--snapchat::before {
        content: '\\F279';
    }

    .vl-icon--snippet::before {
        content: '\\F27A';
    }

    .vl-icon--sort::before {
        content: '\\F27B';
    }

    .vl-icon--speaker-volume-decrease::before {
        content: '\\F27C';
    }

    .vl-icon--speaker-volume-high::before {
        content: '\\F27D';
    }

    .vl-icon--speaker-volume-increase::before {
        content: '\\F27E';
    }

    .vl-icon--speaker-volume-low::before {
        content: '\\F27F';
    }

    .vl-icon--speaker-volume-medium::before {
        content: '\\F280';
    }

    .vl-icon--speaker-volume-off::before {
        content: '\\F281';
    }

    .vl-icon--sports-competition::before {
        content: '\\F282';
    }

    .vl-icon--spotify::before {
        content: '\\F283';
    }

    .vl-icon--stop::before {
        content: '\\F284';
    }

    .vl-icon--subtract-filled::before {
        content: '\\F285';
    }

    .vl-icon--subtract-naked::before {
        content: '\\F286';
    }

    .vl-icon--subtract::before {
        content: '\\F287';
    }

    .vl-icon--subway::before {
        content: '\\F288';
    }

    .vl-icon--suitcase::before {
        content: '\\F289';
    }

    .vl-icon--switches::before {
        content: '\\F28A';
    }

    .vl-icon--symbol-wifi-check::before {
        content: '\\F28B';
    }

    .vl-icon--symbol-wifi-close::before {
        content: '\\F28C';
    }

    .vl-icon--symbol-wifi::before {
        content: '\\F28D';
    }

    .vl-icon--synchronize-timeout::before {
        content: '\\F28E';
    }

    .vl-icon--synchronize::before {
        content: '\\F28F';
    }

    .vl-icon--t-shirt::before {
        content: '\\F290';
    }

    .vl-icon--tablet::before {
        content: '\\F291';
    }

    .vl-icon--tag-add::before {
        content: '\\F292';
    }

    .vl-icon--tag-check::before {
        content: '\\F293';
    }

    .vl-icon--tag-close::before {
        content: '\\F294';
    }

    .vl-icon--tag-double::before {
        content: '\\F295';
    }

    .vl-icon--tag-edit::before {
        content: '\\F296';
    }

    .vl-icon--tag-subtract::before {
        content: '\\F297';
    }

    .vl-icon--tag-view::before {
        content: '\\F298';
    }

    .vl-icon--tag::before {
        content: '\\F299';
    }

    .vl-icon--taxi::before {
        content: '\\F29A';
    }

    .vl-icon--television::before {
        content: '\\F29B';
    }

    .vl-icon--terrace::before {
        content: '\\F29C';
    }

    .vl-icon--text-cursor::before {
        content: '\\F29D';
    }

    .vl-icon--text-eraser::before {
        content: '\\F29E';
    }

    .vl-icon--text-redo::before {
        content: '\\F29F';
    }

    .vl-icon--text-undo::before {
        content: '\\F2A0';
    }

    .vl-icon--timeline::before {
        content: '\\F2A1';
    }

    .vl-icon--tint::before {
        content: '\\F2A2';
    }

    .vl-icon--train::before {
        content: '\\F2A3';
    }

    .vl-icon--trash::before {
        content: '\\F2A4';
    }

    .vl-icon--trophy::before {
        content: '\\F2A5';
    }

    .vl-icon--twitter::before {
        content: '\\F2A6';
    }

    .vl-icon--underline::before {
        content: '\\F2A7';
    }

    .vl-icon--university::before {
        content: '\\F2A8';
    }

    .vl-icon--up-down-arrows::before {
        content: '\\F2A9';
    }

    .vl-icon--upload-harddisk::before {
        content: '\\F2AA';
    }

    .vl-icon--usb::before {
        content: '\\F2AB';
    }

    .vl-icon--user-alt::before {
        content: '\\F2AC';
    }

    .vl-icon--user-box::before {
        content: '\\F2AD';
    }

    .vl-icon--user-download::before {
        content: '\\F2AE';
    }

    .vl-icon--user-email::before {
        content: '\\F2AF';
    }

    .vl-icon--user-female::before {
        content: '\\F2B0';
    }

    .vl-icon--user-group::before {
        content: '\\F2B1';
    }

    .vl-icon--user-male::before {
        content: '\\F2B2';
    }

    .vl-icon--user-reception::before {
        content: '\\F2B3';
    }

    .vl-icon--user-redirect::before {
        content: '\\F2B4';
    }

    .vl-icon--user-remove::before {
        content: '\\F2B5';
    }

    .vl-icon--user-setting::before {
        content: '\\F2B6';
    }

    .vl-icon--user-signup::before {
        content: '\\F2B7';
    }

    .vl-icon--user::before {
        content: '\\F2B8';
    }

    .vl-icon--vaccum-cleaner::before {
        content: '\\F2B9';
    }

    .vl-icon--video-subtitle::before {
        content: '\\F2BA';
    }

    .vl-icon--view-add::before {
        content: '\\F2BB';
    }

    .vl-icon--view-hide::before {
        content: '\\F2BC';
    }

    .vl-icon--vlaanderen::before {
        content: '\\F2BD';
    }

    .vl-icon--vote-flag::before {
        content: '\\F2BE';
    }

    .vl-icon--vote-heart::before {
        content: '\\F2BF';
    }

    .vl-icon--vote-star-filled::before {
        content: '\\F2C0';
    }

    .vl-icon--vote-star::before {
        content: '\\F2C1';
    }

    .vl-icon--vote-thumbs-down::before {
        content: '\\F2C2';
    }

    .vl-icon--vote-thumbs-up::before {
        content: '\\F2C3';
    }

    .vl-icon--voucher-check::before {
        content: '\\F2C4';
    }

    .vl-icon--voucher-download::before {
        content: '\\F2C5';
    }

    .vl-icon--voucher-scissors::before {
        content: '\\F2C6';
    }

    .vl-icon--vouchers-list::before {
        content: '\\F2C7';
    }

    .vl-icon--wallet::before {
        content: '\\F2C8';
    }

    .vl-icon--warning::before {
        content: '\\F2C9';
    }

    .vl-icon--whatsapp::before {
        content: '\\F2CA';
    }

    .vl-icon--whiskey-bottle-glass::before {
        content: '\\F2CB';
    }

    .vl-icon--window-forward::before {
        content: '\\F2CC';
    }

    .vl-icon--wrench::before {
        content: '\\F2CD';
    }

    .vl-icon--www::before {
        content: '\\F2CE';
    }

    .vl-icon--x::before {
        content: '\\F2CF';
    }

    .vl-icon--youtube::before {
        content: '\\F2D0';
    }

    .vl-icon--zoom-in::before {
        content: '\\F2D1';
    }

    .vl-icon--zoom-out::before {
        content: '\\F2D2';
    }
`;var we=c`
    ${S(kl)}
    /* Icon styles - gebaseerd op DV _icon.scss */
    .vl-icon {
        font-family: var(--vl-icon-font);
        font-size: 1em;
        line-height: 1;
        display: inline;
        color: inherit;
        vertical-align: middle;

        &:before,
        &:after {
            display: inline-block;
            text-decoration: none;
            transition: transform 0.2s;
        }

        &.vl-icon--small {
            font-size: 0.8em;
        }

        &.vl-icon--large {
            font-size: 1.2em;
        }

        &.vl-icon--light {
            color: var(--vl-color--icon-subtle);
        }

        &.vl-icon--right-margin,
        &.vl-icon--before {
            margin-right: 0.5em;
        }

        &.vl-icon--left-margin,
        &.vl-icon--after {
            margin-left: 0.5em;
        }

        &.vl-icon--clickable {
            cursor: pointer;
            color: var(--vl-color--action);

            &:hover {
                color: var(--vl-color--action-hover);
            }

            &:focus {
                ${J()}
            }

            &:focus,
            &:active {
                color: var(--vl-color--action-active);
            }
        }
    }
`;var xn="0.2rem",Sl="0.1rem",St=`calc(${xn} - ${Sl})`,qt="waving-light",Pr=(n="button",e="")=>{let t=n==="a";return c`
        /* Importeer loading animation, moet op dit niveau geïmporteerd worden. */

        ${Do(qt,"var(--vl-color--action-disabled)")}
        ${Do(`${qt}-error`,"var(--vl-color--error)")}
        ${Do(`${qt}-ghost-disabled`,"var(--vl-color--grey-500)")}
        ${S(we)}
        ${S(`${n}${e}`)} {
            /* Reset styles - gebaseerd op DV mixin > _buttons.scss */
            border-radius: 0;
            appearance: none;
            -webkit-appearance: none; /* doesn't work without prefix on Safari iOS11 */
            border: 0;
            background-color: transparent;
            padding: 0;

            /* Button styles - gebaseerd op DV _button.scss */
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5em; /* waarde van vl-icon.css.ts */
            min-height: 3.5rem;
            font-family: inherit;
            font-size: var(--vl-font-size--small);
            font-weight: 500;
            padding: var(--vl-spacing--xxsmall) var(--vl-spacing--normal);
            background-color: var(--vl-color--action);
            border: ${S(xn)} solid var(--vl-color--action);
            border-radius: var(--vl-border--radius);
            color: var(--vl-color--white);
            max-width: 100%;

            &:visited {
                color: var(--vl-color--white);
            }

            @media screen and (max-width: ${767}px) {
                padding: var(--vl-spacing--xsmall);
                /* ${S(n==="a"?"min-height: 2rem":"")}; */
            }

            &:focus {
                ${J()};
            }

            &:hover {
                border-color: var(--vl-color--action-hover);
                background-color: var(--vl-color--action-hover);
                color: var(--vl-color--white);
            }

            &:active {
                border-color: var(--vl-color--action-active);
                background-color: var(--vl-color--action-active);
            }

            &.secondary {
                color: var(--vl-color--action);
                background-color: transparent;
                border: ${S(xn)} solid currentColor;
                transition: color 0.2s, border-color 0.2s;

                &:visited {
                    color: var(--vl-color--action);
                }

                &:focus {
                    color: var(--vl-color--action-active);
                }

                &:hover,
                &:active {
                    color: var(--vl-color--action-hover);
                }
            }

            &.tertiary,
            &.ghost {
                color: var(--vl-color--action);
                background-color: transparent;
                border: ${S(Sl)} var(--vl-color--action-tertiary-border) solid;
                transition: background-color 0.2s;
                padding: 0 calc(var(--vl-spacing--normal) + ${S(St)});

                &:visited {
                    color: var(--vl-color--action);
                }

                &:focus {
                    color: var(--vl-color--action-tertiary-hover);
                    border-color: var(--vl-color--action-tertiary-border);
                }

                &:hover,
                &:active {
                    color: var(--vl-color--action-tertiary-hover);
                    border-color: var(--vl-color--action-tertiary-border-hover);
                    border-width: ${S(xn)};
                    padding: 0 calc(var(--vl-spacing--normal));
                }

                @media screen and (max-width: ${767}px) {
                    padding: calc(
                        var(--vl-spacing--xsmall) + ${S(St)}
                    );

                    &:hover,
                    &:active {
                        padding: var(--vl-spacing--xsmall);
                    }
                }
            }

            &.ghost {
                /* .ghost bouwt voort op .tertiary, alleen initieel zonder border */
                border-color: transparent;
            }

            &.error {
                background-color: var(--vl-color--error);
                border-color: var(--vl-color--error);

                &:hover,
                &:active {
                    background-color: var(--vl-color--error-hover);
                    border-color: var(--vl-color--error-hover);
                }

                &.secondary {
                    color: var(--vl-color--error);
                    background-color: transparent;

                    &:visited {
                        color: var(--vl-color--error);
                    }

                    &:hover,
                    &:active {
                        color: var(--vl-color--error-hover);
                    }
                }

                &.tertiary,
                &.ghost,
                &.loading {
                    color: var(--vl-color--error);
                    border-color: var(--vl-color--error);
                    background-color: transparent;

                    &:visited {
                        color: var(--vl-color--error);
                    }

                    &::after {
                        animation-name: ${S(qt)}-error;
                        background-color: transparent;
                        box-shadow: 1rem 0 var(--vl-color--error), 2rem 0 var(--vl-color--error),
                            3rem 0 var(--vl-color--error);
                    }

                    &:hover,
                    &:active {
                        color: var(--vl-color--error-hover);
                        border-color: var(--vl-color--error-hover);
                    }
                }

                &.ghost {
                    border-color: transparent;
                }
            }

            &.block {
                display: flex;
                ${S(t?"":"width: 100%;")};
            }

            &.large {
                padding-top: var(--vl-spacing--small);
                padding-bottom: var(--vl-spacing--small);
                font-size: var(--vl-font-size);

                &.tertiary,
                &.ghost {
                    padding-top: calc(
                        var(--vl-spacing--small) + ${S(St)}
                    );
                    padding-bottom: calc(
                        var(--vl-spacing--small) + ${S(St)}
                    );

                    &:hover,
                    &:active {
                        padding-top: var(--vl-spacing--small);
                        padding-bottom: var(--vl-spacing--small);
                    }
                }
            }

            &.wide {
                padding-left: 6rem;
                padding-right: 6rem;

                &.tertiary,
                &.ghost {
                    padding-left: calc(6rem + ${S(St)});
                    padding-right: calc(6rem + ${S(St)});

                    &:hover,
                    &:active {
                        padding-left: 6rem;
                        padding-right: 6rem;
                    }
                }
            }

            &.narrow {
                padding-left: var(--vl-spacing--xsmall);
                padding-right: var(--vl-spacing--xsmall);

                &.tertiary,
                &.ghost {
                    padding-left: calc(
                        var(--vl-spacing--xsmall) + ${S(St)}
                    );
                    padding-right: calc(
                        var(--vl-spacing--xsmall) + ${S(St)}
                    );

                    &:hover,
                    &:active {
                        padding-left: var(--vl-spacing--xsmall);
                        padding-right: var(--vl-spacing--xsmall);
                    }
                }

                &.loading {
                    padding-right: 5rem;

                    &::after {
                        right: 1rem;
                    }
                }

                &.loading.empty-slot,
                &.loading.icon-only {
                    padding: 0;
                }
            }

            &.disabled {
                color: var(--vl-color--action-disabled);
                background-color: var(--vl-color--action-disabled-background);
                border-color: var(--vl-color--action-disabled-background);
                cursor: not-allowed;

                &:visited {
                    color: var(--vl-color--action-disabled);
                }

                &:focus,
                &:hover,
                &:active {
                    color: var(--vl-color--action-disabled);
                    background-color: var(--vl-color--action-disabled-background);
                    border-color: var(--vl-color--action-disabled-background);
                    outline: none;
                }

                &.ghost {
                    color: var(--vl-color--grey-500);
                    background-color: transparent;
                    border-color: transparent;

                    /* Expliciet per toestand: anders overschrijven .error.ghost:hover en .loading:hover deze kleur. */
                    &:visited,
                    &:focus,
                    &:hover,
                    &:active {
                        color: var(--vl-color--grey-500);
                    }

                    &.error {
                        &:focus,
                        &:hover {
                            background-color: transparent;
                            border-color: transparent;
                        }
                    }
                }
            }

            &.loading {
                color: var(--vl-color--action-disabled);
                background-color: var(--vl-color--action-disabled-background);
                border-color: var(--vl-color--action-disabled-background);
                padding-right: 8rem;
                position: relative;
                cursor: default;

                &:visited {
                    color: var(--vl-color--action-disabled);
                }

                &::after {
                    animation: ${S(qt)} infinite 1s linear;
                    content: '';
                    display: block;
                    position: absolute;
                    top: calc(50% - 0.2rem);
                    right: 2rem;
                    margin-right: 3.2rem;
                    width: 0.4rem;
                    height: 0.4rem;
                    background-color: var(--vl-color--action-disabled-background);
                    border-radius: 50%;
                    box-shadow: 1rem 0 var(--vl-color--background), 2rem 0 var(--vl-color--background),
                        3rem 0 var(--vl-color--background);
                }

                @media (prefers-reduced-motion: reduce) {
                    &::after {
                        animation-duration: 0s;
                        box-shadow: 1rem 0 var(--vl-color--action-disabled), 2rem 0 var(--vl-color--action-disabled),
                            3rem 0 var(--vl-color--action-disabled);
                    }
                }

                &:focus,
                &:hover,
                &:active {
                    color: var(--vl-color--action-disabled);
                }

                &.disabled {
                    cursor: not-allowed;
                    &::after {
                        animation-name: ${S(qt)};
                    }
                }

                &.ghost {
                    border-color: transparent;
                }

                &.tertiary,
                &.ghost {
                    padding-right: calc(8rem + ${S(St)});

                    &:hover,
                    &:active {
                        padding-right: 8rem;
                        border-color: var(--vl-color--action-disabled-background);

                        &::after {
                            right: 1.9rem;
                        }

                        &.narrow::after {
                            right: 0.9rem;
                        }
                    }
                }

                /* Laadbolletjes en rand volgen de lichtere tekstkleur van een disabled ghost button. */
                &.disabled.ghost {
                    &::after {
                        animation-name: ${S(qt)}-ghost-disabled;
                    }

                    &:hover,
                    &:active {
                        border-color: transparent;
                    }

                    @media (prefers-reduced-motion: reduce) {
                        &::after {
                            box-shadow:
                                1rem 0 var(--vl-color--grey-500),
                                2rem 0 var(--vl-color--grey-500),
                                3rem 0 var(--vl-color--grey-500);
                        }
                    }
                }
            }

            /* In map styles */

            &.button-in-map {
                &.tertiary,
                &.ghost {
                    background-color: var(--vl-color--map-background);
                }
            }

            /* Empty slot styles */
            &.empty-slot,
            &.icon-only {
                width: 3.5rem;
                padding: 0;

                &.secondary,
                &.tertiary,
                &.ghost {
                    padding: 0;
                    &:hover,
                    &:active {
                        padding: 0;
                    }
                }

                &.loading {
                    &::after {
                        right: 0.1rem;
                        background-color: transparent;
                    }
                    &.tertiary,
                    &.ghost {
                        &::after {
                            right: 0.2rem;
                        }
                        &:hover,
                        &:active {
                            &::after {
                                right: 0.1rem;
                            }
                        }
                    }
                    .vl-icon {
                        opacity: 0;
                    }
                }
            }

            &.input-group-left,
            &.input-group-right {
                width: max-content;
                min-width: 3.5rem;

                @media screen and (max-width: ${767}px) {
                    padding: var(--vl-spacing--xxsmall) var(--vl-spacing--xsmall);
                }

                &.tertiary:has(.vl-icon) {
                    border: solid 0.1rem rgb(134, 149, 168);
                }

                &.ghost:has(.vl-icon) {
                    border-color: transparent;
                }

                &.tertiary:hover,
                &.ghost:hover {
                    /* specifieke kleuren, anders dan de gewone tertiary:hover */
                    box-shadow: rgba(0, 85, 204, 0.65) 0px 0px 0px 0.1rem inset;
                    border-color: rgba(0, 85, 204, 0.65);
                    background: rgba(179, 207, 245, 0.3);
                }
            }

            &.input-group-left {
                border-radius: 0.3rem 0px 0px 0.3rem;
            }

            &.input-group-right {
                border-radius: 0px 0.3rem 0.3rem 0px;
            }

            ${S(t?c`
                          & {
                              line-height: normal;
                              text-decoration: none;
                              box-sizing: border-box;

                              &.empty-slot,
                              &.icon-only {
                                  width: 3.5rem;
                                  height: 3.5rem;
                              }
                          }
                      `:"")};
        }
    `};var me={type:"button",disabled:!1,error:!1,block:!1,large:!1,wide:!1,narrow:!1,secondary:!1,tertiary:!1,ghost:!1,loading:!1,icon:"",iconPlacement:"before",toggle:!1,controlled:!1,ctaLink:"",download:null,external:!1,inputGroup:!1,label:"",on:!1};var mc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ml="(Wordt geladen...)",vt=class extends j{constructor(){super(...arguments),this.disabled=me.disabled,this.on=me.on,this.type=me.type,this.error=me.error,this.block=me.block,this.large=me.large,this.wide=me.wide,this.narrow=me.narrow,this.secondary=me.secondary,this.tertiary=me.tertiary,this.ghost=me.ghost,this.loading=me.loading,this.icon=me.icon,this.iconPlacement=me.iconPlacement,this.toggle=me.toggle,this.controlled=me.controlled,this.ctaLink=me.ctaLink,this.download=me.download,this.external=me.external,this.inputGroup=me.inputGroup,this.label=me.label,this.slotIsEmpty=!0,this.isInputGroupPosition=e=>{switch(e){case"first":return this.parentElement?.firstElementChild===this;case"last":return this.parentElement?.lastElementChild===this;default:return!1}}}static get styles(){return[Pr(),Pr("a"),we,xt]}static get properties(){return{type:{type:String},error:{type:Boolean},block:{type:Boolean},large:{type:Boolean},wide:{type:Boolean},narrow:{type:Boolean},secondary:{type:Boolean},tertiary:{type:Boolean},ghost:{type:Boolean},loading:{type:Boolean},icon:{type:String},iconPlacement:{type:String,attribute:"icon-placement",reflect:!0},toggle:{type:Boolean},controlled:{type:Boolean},ctaLink:{type:String,attribute:"cta-link"},download:{type:String},external:{type:Boolean},inputGroup:{type:Boolean,attribute:"input-group"},label:{type:String},disabled:{type:Boolean,reflect:!0},slotIsEmpty:{type:Boolean,state:!0},ariaExpanded:{type:String,attribute:"aria-expanded",reflect:!0},ariaCurrent:{type:String,attribute:"aria-current",reflect:!0},on:{type:Boolean,reflect:!0,hasChanged:(e,t)=>t!==void 0}}}updated(e){super.updated(e),e.has("on")&&this.toggle&&this.dispatchEvent(new CustomEvent("vl-toggle",{detail:{on:this.on},bubbles:!0,composed:!0}))}render(){let e=this.closest("vl-map")!==null,t=this.tertiary||this.toggle&&!this.on,o={disabled:this.disabled,error:this.error,block:this.block,large:this.large,wide:this.wide,narrow:this.narrow,secondary:this.secondary,tertiary:t,ghost:this.ghost,loading:this.loading,"input-group-left":this.inputGroup&&this.isInputGroupPosition("first"),"input-group-right":this.inputGroup&&this.isInputGroupPosition("last"),"button-in-map":e,"empty-slot":this.slotIsEmpty};return this.ctaLink?this.renderCtaLink(o):this.renderButton(o)}handleSlotChange(){let e=this.shadowRoot?.querySelector("slot");this.slotIsEmpty=!!(e&&Dr(e)),this.slotIsEmpty&&!this.label&&console.warn("Wil je een `<vl-button></vl-button>` component zonder inhoud renderen, bv. een icon-only knop, dan is het invullen van het `label` attribuut verplicht (https://www.w3.org/TR/WCAG22/#name-role-value).")}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();return}this.toggle&&!this.controlled&&(this.on=!this.on),this.type==="submit"&&this.closest("form")?.requestSubmit(),this.type==="reset"&&this.closest("form")?.reset(),this.dispatchEvent(new CustomEvent("vl-click",{bubbles:!0,composed:!0}))}handleLinkClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();return}this.toggle&&!this.controlled&&(this.on=!this.on),this.dispatchEvent(new CustomEvent("vl-click",{bubbles:!0,composed:!0}))}get ariaLabel(){return this.label?this.loading?`${this.label} ${Ml}`:this.label:""}renderButton(e){let t=this.iconPlacement!==ho.AFTER;return m`
            <button
                part="button"
                class=${Z(e)}
                type=${this.type}
                ?disabled=${this.disabled}
                @click=${this.handleClick}
                aria-label=${B(this.ariaLabel||void 0)}
                aria-pressed=${B(this.toggle?this.on?"true":"false":void 0)}
                aria-disabled=${this.disabled||this.loading?"true":"false"}
                aria-busy=${this.loading?"true":"false"}
                aria-haspopup=${B(this.hasAttribute("aria-haspopup")?this.getAttribute("aria-haspopup"):void 0)}
                aria-expanded=${B(this.hasAttribute("aria-expanded")?this.getAttribute("aria-expanded"):void 0)}
                aria-current=${B(this.getAttribute("aria-current")??void 0)}
            >
                ${t?this.renderIcon():k}
                <slot @slotchange=${this.handleSlotChange}></slot>
                ${this.renderLoadingText()}
                ${t?k:this.renderIcon()}
            </button>
        `}renderCtaLink(e){let t=this.iconPlacement!==ho.AFTER;return m`
            <a
                part="link"
                href=${this.disabled?k:this.ctaLink}
                role=${this.disabled?"link":k}
                class=${Z(e)}
                target=${this.ctaLink&&this.external?"_blank":k}
                rel=${this.ctaLink&&this.external?"noopener noreferrer nofollow":k}
                download=${B(this.disabled?void 0:this.download??void 0)}
                @click=${this.handleLinkClick}
                aria-label=${B(this.ariaLabel||void 0)}
                aria-pressed=${B(this.toggle?this.on?"true":"false":void 0)}
                aria-disabled=${this.disabled||this.loading?"true":"false"}
                aria-busy=${this.loading?"true":"false"}
                aria-haspopup=${B(this.hasAttribute("aria-haspopup")?this.getAttribute("aria-haspopup"):void 0)}
                aria-current=${B(this.getAttribute("aria-current")??void 0)}
            >
                ${t?this.renderIcon():k}
                <slot @slotchange=${this.handleSlotChange}></slot>
                ${this.renderLoadingText()}
                ${t?k:this.renderIcon()}
                ${this.external?m`<span class="vl-icon vl-icon--external vl-icon--after" aria-hidden="true"></span>`:k}
            </a>
        `}renderIcon(){let e={"vl-icon":!0,[`vl-icon--${this.icon}`]:!0};return this.icon?m`<span class=${Z(e)} part="icon" aria-hidden="true"></span>`:k}renderLoadingText(){return this.loading&&!this.label?m`<span class="vl-visually-hidden">${Ml}</span>`:k}};vt.shadowRootOptions={...Ie.shadowRootOptions,delegatesFocus:!0};vt=mc([P("vl-button")],vt);var bc=c`
    .vl-input-addon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 3.5rem;
        line-height: 3.5rem;
        min-width: 3.5rem;
        border: 0.1rem solid var(--vl-color--border-alt);
        text-decoration: none;
        padding: 0 1rem;
        font-weight: 500;
        font-size: 1.6rem;
        color: var(--vl-color--text);
        background: #fff;
        margin: 0;
    }

    .vl-input-addon[type='button'] .vl-icon,
    .vl-input-addon[href] .vl-icon {
        color: #05c;
    }
    .vl-input-addon[type='button']:hover,
    .vl-input-addon[href]:hover {
        box-shadow: inset 0 0 0 0.1rem rgba(0, 85, 204, 0.65);
        border-color: rgba(0, 85, 204, 0.65);
        background: rgba(179, 207, 245, 0.3);
    }
    .vl-input-addon[type='button']:hover .vl-icon,
    .vl-input-addon[type='button']:focus .vl-icon,
    .vl-input-addon[href]:hover .vl-icon,
    .vl-input-addon[href]:focus .vl-icon {
        color: var(--vl-color--action-hover);
    }
    .vl-input-addon[type='button']:focus,
    .vl-input-addon[href]:focus {
        box-shadow: 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
        outline: transparent solid 0.2rem;
    }
    @supports (outline-offset: 2px) {
        .vl-input-addon[type='button']:focus,
        .vl-input-addon[href]:focus {
            box-shadow: none;
            outline: 3px solid rgba(0, 85, 204, 0.65);
            outline-offset: 2px;
        }
    }
    @supports (outline-offset: 2px) {
        .vl-input-addon[type='button']:focus,
        .vl-input-addon[href]:focus {
            box-shadow: none;
            outline: 3px solid rgba(0, 85, 204, 0.65);
            outline-offset: 2px;
        }
    }
    .vl-input-addon[type='button']:hover:focus,
    .vl-input-addon[href]:hover:focus {
        box-shadow: inset 0 0 0 0.1rem rgba(0, 85, 204, 0.65), 0 0 0 2px #fff, 0 0 0 5px rgba(0, 85, 204, 0.65);
    }
    .vl-input-addon--disabled[type='button'],
    .vl-input-addon--disabled[href] {
        background-color: #cbd2d9;
        cursor: not-allowed;
    }
    .vl-input-addon--disabled[type='button'] .vl-icon,
    .vl-input-addon--disabled[href] .vl-icon {
        color: #687483;
    }
    .vl-input-addon--disabled[type='button']:hover,
    .vl-input-addon--disabled[type='button']:active,
    .vl-input-addon--disabled[href]:hover,
    .vl-input-addon--disabled[href]:active {
        background-color: #cbd2d9;
        border-color: #cbd2d9;
    }
    .vl-input-addon--disabled[type='button']:hover .vl-icon,
    .vl-input-addon--disabled[type='button']:active .vl-icon,
    .vl-input-addon--disabled[href]:hover .vl-icon,
    .vl-input-addon--disabled[href]:active .vl-icon {
        color: #687483;
    }
    .vl-input-addon--disabled[type='button']:focus .vl-icon,
    .vl-input-addon--disabled[href]:focus .vl-icon {
        color: #687483;
    }
    .vl-input-addon .vl-icon {
        display: inline-flex;
        color: inherit;
    }
    .vl-input-addon .vl-icon::before,
    .vl-input-addon .vl-icon::after {
        font-size: 1.8rem;
    }

    .vl-input-addon--success {
        border-color: var(--vl-color--success);
    }
    .vl-input-addon--success .vl-vi {
        color: var(--vl-color--success) !important;
    }
    .vl-input-addon--error {
        border-color: var(--vl-color--error);
    }
    .vl-input-addon--error .vl-vi {
        color: var(--vl-color--error) !important;
    }
`;var wn=c`
    .vl-link__icon {
        position: relative;
        display: inline-block;
        vertical-align: middle;
        overflow: hidden;
        text-decoration: none;
        color: inherit;
        line-height: 1;
        flex-shrink: 0;
        margin-top: 0;

        &::before,
        &::after {
            display: inline-block;
        }
        &.vl-link__icon--before {
            padding-right: 0.4rem;
        }
        &.vl-link__icon--after {
            padding-left: 0.4rem;
        }
    }
`;var At=(n="a")=>c`
    ${S(n)} {
        /* Reset styles (gebaseerd op DV _reset.scss) */
        margin: 0;
        border: 0;
        padding: 0;

        /* Link styles (gebaseerd op DV _anchor.scss en _link.scss) */
        font-family: var(--vl-font);
        text-decoration: underline;
        display: inline-flex;
        align-items: center;
        word-break: break-word;
        color: var(--vl-color--action);
        cursor: pointer;

        &:hover {
            color: var(--vl-color--action-hover);
            text-decoration: none;
        }

        &:focus {
            ${J()};
        }

        &:focus,
        &:active {
            color: var(--vl-color--action-active);
        }

        &:visited {
            color: var(--vl-color--action-visited);
        }

        &.bold {
            font-weight: 500;
            text-decoration: none;

            &:hover,
            &:focus,
            &:active {
                text-decoration: underline;
            }
        }

        &.small {
            font-size: var(--vl-font-size--small);

            @media screen and (max-width: ${767}px) {
                font-size: calc(var(--vl-font-size--small) - 0.1rem);
            }
        }

        &.large {
            font-size: var(--vl-font-size--large);

            @media screen and (max-width: ${767}px) {
                font-size: calc(var(--vl-font-size--large) - 0.2rem);
            }
        }

        &.error {
            color: var(--vl-color--error);

            &:hover,
            &:focus,
            &:active,
            &:visited {
                color: var(--vl-color--error-hover);
            }
        }

        /* Icon styles */

        .vl-icon.vl-icon--external {
            color: var(--vl-color--icon-subtle);
        }

        &:hover,
        &:focus,
        &:active {
            .vl-icon.vl-icon--external {
                color: var(--vl-color--icon-subtle);
            }
        }

        /* Moet op deze manier gedefinieerd worden of de styles werken niet, visited doet raar. */

        &:visited .vl-icon {
            color: var(--vl-color--action-visited);
        }

        &:visited .vl-icon.vl-icon--external {
            color: var(--vl-color--icon-subtle);
        }

        &.error:visited .vl-icon {
            color: var(--vl-color--error-hover);
        }

        &.error:visited .vl-icon.vl-icon--external {
            color: var(--vl-color--icon-subtle);
        }

        /* bij externe links: visueel verbergen, maar wel voorlezen door screenreaders */
        .vl-link__new-window-hint {
            ${Fo()};
        }

        &.neutral {
            color: var(--vl-color--text);
        }

        &.neutral:hover,
        &.neutral:focus,
        &.neutral:active,
        &.neutral:visited {
            color: var(--vl-color--text);
        }
    }
`;var Cl=c`
    ${At("button")}
    button {
        border-radius: 0;
        appearance: none;
        -webkit-appearance: none;
        border: 0;
        background-color: transparent;
        padding: 0;
        text-decoration: underline;
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        font-weight: inherit;
        text-align: left;
        font-family: inherit;
        font-size: inherit;
        color: var(--vl-theme-action-color, #05c);
        position: relative;
        word-break: break-word;
        line-height: inherit;
    }
`;var Qe={href:"",label:"",bold:!1,small:!1,large:!1,error:!1,external:!1,download:null,icon:"",iconPlacement:"",buttonAsLink:!1,type:"button"};var Ll=c`
    :host {
        display: inline-flex;
    }
`;var gc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},xc=n=>"ariaControlsElements"in n,dt=class extends j{constructor(){super(...arguments),this.href=Qe.href,this.label=Qe.label,this.bold=Qe.bold,this.small=Qe.small,this.large=Qe.large,this.error=Qe.error,this.external=Qe.external,this.download=Qe.download,this.icon=Qe.icon,this.iconPlacement=Qe.iconPlacement,this.buttonAsLink=Qe.buttonAsLink,this.type=Qe.type,this.ariaControls=null}static get styles(){return[Ll,At(),wn,Cl,we]}static get properties(){return{href:{type:String},label:{type:String},bold:{type:Boolean},error:{type:Boolean},small:{type:Boolean},large:{type:Boolean},external:{type:Boolean},download:{type:String},icon:{type:String},iconPlacement:{type:String,attribute:"icon-placement"},buttonAsLink:{type:Boolean,attribute:"button-as-link"},type:{type:String},ariaCurrent:{type:String,attribute:"aria-current",reflect:!0},ariaExpanded:{type:String,attribute:"aria-expanded",reflect:!0},ariaControls:{type:String,attribute:"aria-controls",reflect:!0}}}render(){let e={bold:this.bold,error:this.error,small:this.small,large:this.large},t=this.external?"_blank":k,o=this.external?"noopener noreferrer nofollow":k;return this.buttonAsLink?m`
                  <button
                      class="vl-button-as-link ${Z(e)}"
                      type=${this.type}
                      part="button"
                      aria-label=${this.label||k}
                      aria-current=${this.ariaCurrent||k}
                      aria-expanded=${this.ariaExpanded||k}
                      aria-haspopup=${B(this.hasAttribute("aria-haspopup")?this.getAttribute("aria-haspopup"):void 0)}
                      @click=${this.handleClick}
                  >
                      ${this.renderContent()}
                  </button>
              `:m`
                  <a
                      class=${Z(e)}
                      href=${this.href}
                      target=${t}
                      rel=${o}
                      download=${B(this.download??void 0)}
                      part="link"
                      aria-label=${this.label||k}
                      aria-current=${this.ariaCurrent||k}
                      aria-expanded=${this.ariaExpanded||k}
                      aria-haspopup=${B(this.hasAttribute("aria-haspopup")?this.getAttribute("aria-haspopup"):void 0)}
                      @click=${this.handleClick}
                  >
                      ${this.renderContent()}
                  </a>
              `}updated(e){super.updated(e),this.syncAriaControlsElements()}syncAriaControlsElements(){let e=this.renderRoot.querySelector("a, button");if(!e||!xc(e))return;let t=this.getRootNode(),o=(this.ariaControls??"").split(/\s+/).filter(Boolean).map(r=>t.querySelector(`#${CSS.escape(r)}`)).filter(r=>r!==null);e.ariaControlsElements=o.length?o:null}handleClick(){this.dispatchEvent(new CustomEvent("vl-click",{bubbles:!0,composed:!0}))}renderContent(){let e=this.iconPlacement!==ho.AFTER,t=e?this.renderIcon():k,o=e?k:this.renderIcon();return this.external?m`${t}<span class="vl-link__content"
                      ><slot></slot>${o}${this.renderExternalIcon()}${this.renderNewWindowHint()}</span
                  >`:m`${t}<slot></slot>${o}`}renderIcon(){let e=this.buttonAsLink?"vl-link__icon--before":"vl-icon--right-margin",t=this.buttonAsLink?"vl-link__icon--after":"vl-icon--left-margin",o={"vl-icon":!0,[`vl-icon--${this.icon}`]:!0,"vl-link__icon":this.buttonAsLink,[e]:this.iconPlacement==="before",[t]:this.iconPlacement==="after"};return this.icon?m`<span class=${Z(o)} part="icon" aria-hidden="true"></span>`:k}renderExternalIcon(){return m`<span class="vl-icon vl-icon--external vl-icon--after" part="icon" aria-hidden="true"></span>`}renderNewWindowHint(){return!this.buttonAsLink&&!this.label?m`<span class="vl-link__new-window-hint"> (opent in een nieuw venster)</span>`:k}};dt.shadowRootOptions={...Ie.shadowRootOptions,delegatesFocus:!0};dt=gc([P("vl-link")],dt);var Tl=c`
    p {
        &.bold {
            font-weight: 500;
        }

        &.introduction {
            font-family: var(--vl-font);
            font-size: var(--vl-font-size--xlarge);
            color: var(--vl-color--text-subtle);
            line-height: 1.5;
        }

        @media screen and (max-width: ${1023}px) {
            &.introduction {
                font-size: var(--vl-font-size--large);
            }
        }

        @media screen and (max-width: ${767}px) {
            &.introduction {
                font-size: var(--vl-font-size);
            }
        }
    }
`;var Qr={bold:!1,introduction:!1};var wc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Oo=class extends j{constructor(){super(...arguments),this.bold=Qr.bold,this.introduction=Qr.introduction}static get styles(){return[Tl]}static get properties(){return{bold:{type:Boolean},introduction:{type:Boolean}}}render(){let e={bold:this.bold,introduction:this.introduction};return m`
            <p class=${Z(e)}>
                <slot></slot>
            </p>
        `}};Oo=wc([P("vl-paragraph")],Oo);var Il=(n,e,t)=>{for(let o of e)if(o[0]===n)return(0,o[1])();return t?.()};var mo=c`
    /* Reset styles (gebaseerd op DV _reset.scss) */
    margin: 0;
    border: 0;
    padding: 0;
    vertical-align: baseline;

    /* Title styles (gebaseerd op DV vl-ui-titles/src/scss/_titles.scss) */
    font-weight: 500;
`,El=c`
    ${mo};

    font-size: 4.4rem;
    margin-bottom: 6rem;
    line-height: 1.18;

    @media screen and (max-width: ${1023}px) {
        font-size: 4rem;
        margin-bottom: 4.5rem;
    }

    @media screen and (max-width: ${767}px) {
        font-size: 3rem;
        margin-bottom: 3rem;
    }
`,Al=c`
    ${mo};

    font-size: 3.2rem;
    margin-bottom: 2rem;
    line-height: 1.24;

    @media screen and (max-width: ${767}px) {
        font-size: 2.6rem;
        margin-bottom: 1.5rem;
    }
`,zl=c`
    ${mo};

    font-size: 2.6rem;
    margin-bottom: 2rem;
    line-height: 1.3;

    @media screen and (max-width: ${767}px) {
        font-size: 2.2rem;
        margin-bottom: 1.5rem;
    }
`,Fl=c`
    ${mo};

    font-size: 2.2rem;
    margin-bottom: 1.8rem;
    line-height: 1.36;

    @media screen and (max-width: ${767}px) {
        font-size: 2rem;
        margin-bottom: 1.4rem;
    }
`,Dl=c`
    ${mo};

    font-size: 2rem;
    margin-bottom: 1.6rem;
    line-height: 1.4;

    @media screen and (max-width: ${767}px) {
        font-size: 1.8rem;
        margin-bottom: 1.2rem;
    }
`,Nl=c`
    ${mo};

    font-size: 1.8rem;
    margin-bottom: 1.4rem;
    line-height: 1.44;

    @media screen and (max-width: ${767}px) {
        font-size: 1.8rem;
        margin-bottom: 1rem;
    }
`;var yc=[1,2,3,4,5,6],yn=[c`
        h1,
        .h1 {
            ${El}
        }

        h2,
        .h2 {
            ${Al}
        }

        h3,
        .h3 {
            ${zl}
        }

        h4,
        .h4 {
            ${Fl}
        }

        h5,
        .h5 {
            ${Dl}
        }

        h6,
        .h6 {
            ${Nl}
        }

        /* als anoniem flex item zou de tekst nooit smaller worden dan zijn langste woord */
        .vl-title__text {
            min-width: 0;
        }
    `,...yc.map(n=>c`
            h${n}, .h${n} {
                display: flex;
                align-items: center;
                overflow-wrap: break-word;
            }

            h${n}.alt, .h${n}.alt {
                text-transform: uppercase;
                font-weight: 500;
                border-bottom: 3px solid rgb(232, 235, 238);
                padding: 1.3rem 0 0.7rem;
                margin: 0 0 2rem;
            }

            h${n}.underline, .h${n}.underline {
                border-bottom: 1px solid #cbd2da;
                margin-bottom: 1.5rem;
            }

            h${n}.no-space-bottom, .h${n}.no-space-bottom {
                margin-bottom: 0;
            }

            @media screen and (max-width: ${767}px) {
                h${n}, .h${n} {
                    ${Zt()}
                    overflow-wrap: anywhere;
                }

                h${n}.underline, .h${n}.underline {
                    margin-bottom: 1rem;
                }
            }
        `)];var bo={type:"",underline:!1,alt:!1,noSpaceBottom:!1,appearance:""};var _c=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Xt=m`<span class="vl-title__text"><slot></slot></span>`,Jt=class extends j{constructor(){super(...arguments),this.type=bo.type,this.underline=bo.underline,this.noSpaceBottom=bo.noSpaceBottom,this.alt=bo.alt,this.appearance=bo.appearance}static get styles(){return[yn]}static get properties(){return{type:{type:String},underline:{type:Boolean},noSpaceBottom:{type:Boolean,attribute:"no-space-bottom"},alt:{type:Boolean},appearance:{type:String}}}render(){let e={underline:this.underline,"no-space-bottom":this.noSpaceBottom,alt:this.alt,[this.appearance||this.type||"h1"]:!0};return m`
            ${Il(this.type,[["h1",()=>m` <h1 class=${Z(e)} part="h1">${Xt}</h1>`],["h2",()=>m` <h2 class=${Z(e)} part="h2">${Xt}</h2>`],["h3",()=>m` <h3 class=${Z(e)} part="h3">${Xt}</h3>`],["h4",()=>m` <h4 class=${Z(e)} part="h4">${Xt}</h4>`],["h5",()=>m` <h5 class=${Z(e)} part="h5">${Xt}</h5>`],["h6",()=>m` <h6 class=${Z(e)} part="h6">${Xt}</h6>`]],()=>m` <h1 class=${Z(e)} part="h1">${Xt}</h1>`)}
        `}};Jt=_c([P("vl-title")],Jt);var Ee=n=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,e)}):customElements.define(n,e)};var kc={attribute:!0,type:String,converter:To,reflect:!1,hasChanged:cn},Sc=(n=kc,e,t)=>{let{kind:o,metadata:r}=t,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),o==="setter"&&((n=Object.create(n)).wrapped=!0),i.set(t.name,n),o==="accessor"){let{name:l}=t;return{set(s){let b=e.get.call(this);e.set.call(this,s),this.requestUpdate(l,b,n,!0,s)},init(s){return s!==void 0&&this.C(l,void 0,n,s),s}}}if(o==="setter"){let{name:l}=t;return function(s){let b=this[l];e.call(this,s),this.requestUpdate(l,b,n,!0,s)}}throw Error("Unsupported decorator location: "+o)};function F(n){return(e,t)=>typeof t=="object"?Sc(n,e,t):((o,r,i)=>{let l=r.hasOwnProperty(i);return r.constructor.createProperty(i,o),l?Object.getOwnPropertyDescriptor(r,i):void 0})(n,e,t)}function zt(n){return F({...n,state:!0,attribute:!1})}var Kt=(n,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(n,e,t),t);function Gl(n,e){return(t,o,r)=>{let i=l=>l.renderRoot?.querySelector(n)??null;if(e){let{get:l,set:s}=typeof o=="object"?t:r??(()=>{let b=Symbol();return{get(){return this[b]},set(M){this[b]=M}}})();return Kt(t,o,{get(){let b=l.call(this);return b===void 0&&(b=i(this),(b!==null||this.hasUpdated)&&s.call(this,b)),b}})}return Kt(t,o,{get(){return i(this)}})}}var Ft={ALERT:"alert",ALERT_DIALOG:"alertdialog",NO_ROLE:"no-role"},go=class n extends Event{constructor(){super(n.eventType,{bubbles:!0})}};go.eventType="vl-alert-closed";var Rl=c`
    :host {
        container-type: inline-size;
        ${Zt()}
    }

    @container (max-width: 767px) {
        .vl-alert__content {
            max-width: 90%;
        }
    }

    :host([multiline]) #message.vl-alert__message {
        p,
        slot {
            white-space: pre-line;
        }
    }

    :host([message]) #message.vl-alert__message {
        slot {
            display: none;
        }
    }

    #alert.vl-alert--banner {
        border-radius: 0;
        padding: 1rem 1.5rem;

        &.vl-alert--separator #title.vl-alert__title::after {
            content: ' - ';
        }

        /* de content is een kolom-flexbox, die inline children blokkeert: titel en boodschap lopen pas in elkaar
           over zodra de container zelf terug een block is */
        #content.vl-alert__content {
            display: block;
        }

        #title.vl-alert__title,
        #message.vl-alert__message {
            display: inline;

            p,
            ::slotted(*) {
                display: inline;
            }
        }
    }

    /* de sluitknop staat absoluut rechtsboven in de melding: zonder deze ruimte loopt de eerste tekstregel eronder
       door. Enkel met een sluitknop, zodat de overige varianten hun eigen binnenmarge houden. */
    :host([closable]) #alert.vl-alert {
        padding-right: 4rem;
    }
`;var Mc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Zo=class extends j{constructor(){super(...arguments),this.icon="",this.title="",this.titleLabel="",this.size="",this.message="",this.naked=!1,this.banner=!1,this.closable=!1,this.multiline=!1,this.alertRole=Ft.ALERT,this.handleSlotChange=()=>this.requestUpdate()}static get styles(){return[yt,cr,No,lr,Rl,we]}static get properties(){return{icon:{type:String,attribute:"icon"},title:{type:String,attribute:"title"},titleLabel:{type:String,attribute:"title-label"},closable:{type:Boolean,attribute:"closable"},type:{type:String,attribute:"type"},size:{type:String,attribute:"size"},naked:{type:Boolean,attribute:"naked"},banner:{type:Boolean,attribute:"banner"},message:{type:String,attribute:"message"},multiline:{type:Boolean,attribute:"multiline",reflect:!0},alertRole:{type:String,attribute:"alert-role"}}}render(){let e={"vl-alert":!0,[`vl-alert--${this.type}`]:!!this.type,"vl-alert--small":this.size==="small"||this.banner,"vl-alert--naked":this.naked,"vl-alert--banner":this.banner},t=this.naked?`vl-u-mark--${this.type}`:"",o=kt(this,"actions")?.length?"":"vl-u-visually-hidden",r=this.getEffectiveRole(),i=r===Ft.ALERT_DIALOG,l=!!(this.titleLabel||this.title)||!!kt(this,"title")?.length,s=!!this.message||this.hasDefaultSlotContent();e["vl-alert--separator"]=this.banner&&l&&s;let b=i&&l?"title":void 0,M=i&&s?"message":void 0;return m`
            <div
                id="alert"
                title=""
                class=${Z(e)}
                role=${B(r)}
                tabindex=${B(i?"-1":void 0)}
                aria-labelledby=${B(b)}
                aria-describedby=${B(M)}
            >
                ${this.icon&&m` <div class="vl-alert__icon">
                    <span class="vl-icon vl-icon--${this.icon}"></span>
                </div>`}
                <div id="content" class="vl-alert__content">
                    <p id="title" class="vl-alert__title">
                        <slot class=${t} @slotchange=${this.handleSlotChange} name="title"
                            >${this.titleLabel||this.title}</slot
                        >
                    </p>
                    <div id="message" class="vl-alert__message">
                        <p class=${t}>${this.message}</p>
                        <slot id="message-slot" @slotchange=${this.handleSlotChange}></slot>
                    </div>
                    <div id="actions" class="vl-alert__actions ${o}">
                        <slot id="actions-slot" @slotchange=${this.handleSlotChange} name="actions"></slot>
                    </div>
                </div>
                ${this.closable?m`
                          <button
                              id="close"
                              class="vl-alert__close"
                              type="button"
                              aria-controls="alert"
                              aria-expanded="true"
                              @click=${this.removeAlert}
                          >
                              <span class="vl-icon vl-icon--cross" aria-hidden="true"></span>
                              <span class="vl-u-visually-hidden">Melding sluiten</span>
                          </button>
                      `:""}
            </div>
        `}focus(e){let t=this.shadowRoot?.querySelector("#alert");if(t){t.focus(e);return}super.focus(e)}hasDefaultSlotContent(){return Array.from(this.childNodes).some(e=>e.nodeType===Node.TEXT_NODE?!!e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE&&!e.hasAttribute("slot"))}getEffectiveRole(){switch(this.alertRole){case Ft.NO_ROLE:return;case Ft.ALERT_DIALOG:return Ft.ALERT_DIALOG;default:return Ft.ALERT}}removeAlert(){this.remove(),this.dispatchEvent(new go)}};Zo=Mc([Ee("vl-alert")],Zo);var Cc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Lc=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Bo=class extends ht{constructor(){let e=`
          <header class="vl-content-header vl-content-header--large vl-content-header--show-mobile vl-content-header--has-context">
            <div class="vl-content-header__wrapper">
              <picture id="picture" class="vl-content-header__bg"></picture>
              <div class="vl-layout">
                <div class="vl-content-header__content">
                <div id="context" class="vl-content-header__context vl-content-header__context--has-link"></div>
                  <h2 id="title" class="vl-content-header__title vl-content-header__title--has-link"></h2>
                </div>
              </div>
            </div>
          </header>
        `,t=[yt.styleSheet,Qt.styleSheet,ir.styleSheet,vr.styleSheet];super(e,t)}connectedCallback(){super.connectedCallback(),this.__processSlotElements(),this._observer=this.__observeSlotElements(()=>this.__processSlotElements())}disconnectedCallback(){this._observer?.disconnect()}get pictureElement(){return this._shadow?.querySelector("#picture")}get pictureSlotElement(){return this.querySelector('img[slot="image"]')}get contextElement(){return this._shadow?.querySelector("#context")}get contextSlotElement(){return this.querySelector('a[slot="context-link"]')}get titleElement(){return this._shadow?.querySelector("#title")}get titleSlotElement(){return this.querySelector('a[slot="title-link"]')}__processSlotElements(){this.__processSlot(this.pictureElement,this.pictureSlotElement),this.__processSlot(this.contextElement,this.contextSlotElement).classList.add("vl-content-header__context__link"),this.__processSlot(this.titleElement,this.titleSlotElement).classList.add("vl-content-header__title__link")}__clearChildren(e){for(;e.hasChildNodes();)e.firstChild?.remove()}__processSlot(e,t){this.__clearChildren(e);let o=t.cloneNode(!0);return e.appendChild(o),o}__observeSlotElements(e){let t=this,o=new MutationObserver(e);return o.observe(t,{attributes:!0,childList:!0,characterData:!0,subtree:!0}),o}};Bo=Cc([P("vl-content-header"),Lc("design:paramtypes",[])],Bo);var Tc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},eo=class extends j{constructor(){super(...arguments),this.label="",this.value="",this.itemsSize=null,this.itemsMediumSize=null,this.itemsSmallSize=null,this.itemsExtraSmallSize=null}static get styles(){return[yt,Ro]}static get properties(){return{label:{type:String,attribute:"label",reflect:!0},value:{type:String,attribute:"value",reflect:!0},itemsSize:{type:Number,attribute:"items-size",reflect:!0},itemsMediumSize:{type:Number,attribute:"items-medium-size",reflect:!0},itemsSmallSize:{type:Number,attribute:"items-small-size",reflect:!0},itemsExtraSmallSize:{type:Number,attribute:"items-extra-small-size",reflect:!0}}}hasSlot(e){return[...Array.from(this.children)].find(t=>t.getAttribute("slot")===e)}render(){let e="vl-description-data__label",t="vl-description-data__value";return m`
            ${this.hasSlot("label")?m`<slot name="label" class=${e}></slot>`:m`<span class=${e}>${this.label}</span>`}
            ${this.hasSlot("value")?m`<slot name="value" class=${t}></slot>`:m`<span class=${t}>${this.value}</span>`}
        `}};eo=Tc([Ee("vl-description-data-item")],eo);var Ic=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Po=class extends j{constructor(){super(...arguments),this.size=0,this.mediumSize=0,this.smallSize=0,this.extraSmallSize=0,this.bordered=!1,this.entries=[],this.mutationObserver=null,this.ignoredChildrenWarningShown=!1}static get styles(){return[te,Ro,wt]}static get properties(){return{size:{type:Number,attribute:"items-size"},mediumSize:{type:Number,attribute:"items-medium-size"},smallSize:{type:Number,attribute:"items-small-size"},extraSmallSize:{type:Number,attribute:"items-extra-small-size"},bordered:{type:Boolean,attribute:"bordered"},entries:{state:!0}}}connectedCallback(){super.connectedCallback(),this.buildEntries(),this.observeLightDomChange()}disconnectedCallback(){super.disconnectedCallback(),this.disconnectMutationObserver()}render(){let e={"vl-description-data--bordered":this.bordered};return m`
            <div class="vl-description-data ${Z(e)}">
                <dl class="vl-grid">${this.entries.map(t=>this.renderEntry(t))}</dl>
            </div>
        `}renderEntry(e){return m`
            <div class="vl-column ${Z(this.buildColumnClasses(e.item))}">
                <dt class="vl-description-data__label">${e.label}</dt>
                <dd class="vl-description-data__value">${e.value}</dd>
            </div>
        `}get columnSize(){return this.size||12/this.entries.length}buildColumnClasses(e){let t=e.itemsSize??this.columnSize,o=e.itemsMediumSize??this.mediumSize,r=e.itemsSmallSize??this.smallSize,i=e.itemsExtraSmallSize??this.extraSmallSize;return{[`vl-column--${t}`]:!!t,[`vl-column--m-${o}`]:!!o,[`vl-column--s-${r}`]:!!r,[`vl-column--xs-${i}`]:!!i}}buildEntries(){let e=Array.from(this.children);this.entries=e.filter(t=>t instanceof eo).map(t=>({item:t,label:this.buildContent(t,"label"),value:this.buildContent(t,"value")})),this.warnAboutIgnoredChildren(e)}buildContent(e,t){let o=Array.from(e.children).filter(r=>r.getAttribute("slot")===t);return o.length?o.map(r=>{let i=r.cloneNode(!0);return i.removeAttribute("slot"),i}):e.getAttribute(t)??""}warnAboutIgnoredChildren(e){this.ignoredChildrenWarningShown||e.length===this.entries.length||(console.warn(`${this.localName} rendert enkel vl-description-data-item kinderen, andere elementen worden genegeerd`),this.ignoredChildrenWarningShown=!0)}observeLightDomChange(){this.disconnectMutationObserver(),this.mutationObserver=$o(this,()=>this.buildEntries(),{childList:!0,subtree:!0,characterData:!0,attributes:!0})}disconnectMutationObserver(){this.mutationObserver?.disconnect(),this.mutationObserver=null}};Po=Ic([Ee("vl-description-data")],Po);var jl=c`
    :host {
        display: inline-flex;
        vertical-align: middle;
    }
`;var Mt={icon:"",small:!1,large:!1,light:!1,rightMargin:!1,leftMargin:!1,clickable:!1,label:""};var Ec=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ve=class extends j{constructor(){super(...arguments),this.icon=Mt.icon,this.small=Mt.small,this.large=Mt.large,this.light=Mt.light,this.rightMargin=Mt.rightMargin,this.leftMargin=Mt.leftMargin,this.clickable=Mt.clickable,this.label=Mt.label}static get styles(){return[we,jl]}static get properties(){return{icon:{type:String},small:{type:Boolean},large:{type:Boolean},light:{type:Boolean},rightMargin:{type:Boolean,attribute:"right-margin"},leftMargin:{type:Boolean,attribute:"left-margin"},clickable:{type:Boolean},label:{type:String}}}connectedCallback(){super.connectedCallback(),this.clickable&&console.warn("Deprecated: `<vl-icon clickable>`: De `clickable` property is deprecated wegens niet WCAG-compliant. Gebruik in de plaats een `vl-button` of `vl-link` met een icon.")}render(){let e={"vl-icon":!0,[`vl-icon--${this.icon}`]:!0,"vl-icon--small":this.small,"vl-icon--large":this.large,"vl-icon--light":this.light,"vl-icon--right-margin":this.rightMargin,"vl-icon--left-margin":this.leftMargin,"vl-icon--clickable":this.clickable};return m`
            <span
                class=${Z(e)}
                tabindex=${B(this.clickable?"0":void 0)}
                role=${B(this.label?"img":void 0)}
                aria-label=${B(this.label?this.label:void 0)}
                aria-hidden=${B(this.label?void 0:"true")}
                part="icon"
            ></span>
        `}};Ve=Ec([P("vl-icon")],Ve);var $l=c`
    .flux-functional-header__content {
        display: flex;
        flex-flow: column;
    }

    .flux-functional-header__row {
        display: flex;
        flex-direction: row;
    }

    @media (max-width: 767px) {
        .flux-functional-header__row {
            flex-direction: column;
        }
        .flux-functional-header__top-right {
            padding: 0.5rem 1rem 0 1rem;
        }
        ::slotted([slot='heading']) {
            ${Zt()}
            overflow-wrap: anywhere;
        }
    }
    :host(.vl-functional-header--full-width) .vl-layout {
        max-width: 100%;
    }

    :host(.vl-functional-header--sticky) header.vl-functional-header {
        position: sticky;
        top: var(--vl-functional-header--sticky-offset-top, '43px');
        z-index: 10003;
    }

    a#title {
        text-decoration: none;
    }

    /* Een titel met link toont bij hover een onderlijning, zodat hij als link herkenbaar is. */
    a#title[href]:hover {
        text-decoration: underline;
    }

    .sub-header-hidden slot {
        display: none;
    }

    .sub-header-hidden {
        padding-bottom: 1.3rem;
    }

    .vl-functional-header h1 {
        font-size: 2rem;
    }

    /* De adopted stylesheets raken geen slotted content, dus de titelstijl staat hier nog eens voor een eigen kop
       in de heading-slot. Enkel het slot-element zelf is bereikbaar; geneste markup styleert de afnemer.
       Stijl van de pagina wint van ::slotted, zoals de reset van Flux voor een a (kleur, onderlijning, font: inherit).
       Enkel met !important wint de component, zodat een link in het slot eruitziet als de standaardtitel. */
    ::slotted([slot='heading']) {
        display: flex;
        align-items: center;
        margin: 0;
        font-size: 2rem !important;
        font-weight: 500 !important;
        line-height: 1.18 !important;
        color: var(--vl-color--text) !important;
        text-decoration: none !important;
    }

    /* Zoals de standaardtitel met link; !important en een hogere specificiteit winnen van de regel hierboven. */
    ::slotted(a[slot='heading'][href]:hover) {
        text-decoration: underline !important;
    }

    ::slotted([slot='heading']:focus) {
        ${J()};
    }

    /* Een skip link naar #title geeft het kopblok de focus wanneer er geen link of knop in de heading-slot staat. */
    .vl-functional-header__heading:focus {
        ${J()};
    }

    .vl-functional-header__sub-row {
        padding-left: 0;
    }
`;var Ac=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},zc=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)};It.getInstance().register();var Qo=class extends ht{constructor(){super(`
          <header class="vl-functional-header">
            <div class="vl-content-block">
              <div class="vl-functional-header__row flux-functional-header__row">
                <div class="flux-functional-header__content">
                    <div class="vl-functional-header__content">
                        <slot name="top-left"></slot>
                    </div>
                    <div class="vl-functional-header__content">
                        <div class="vl-functional-header__heading">
                            <slot name="heading">
                                <h1 class="vl-functional-header__title no-space-bottom">
                                    <a id="title" class="vl-link neutral" tabindex="-1">
                                        <slot name="title"></slot>
                                    </a>
                                </h1>
                            </slot>
                        </div>
                    </div>
                </div>
                <div class="flux-functional-header__top-right">
                    <slot name="top-right"></slot>
                </div>
                <div id="actions" class="vl-functional-header__actions">
                    <ul></ul>
                </div>
              </div>
              <div class="vl-functional-header__sub" id="sub-header">
                <slot name="sub-header">
                  <ul class="vl-functional-header__sub-row vl-functional-header__sub-actions">
                      <li id="back-link-container" class="vl-functional-header__sub__action">
                          <slot name="back-link">
                              <vl-link id="back-link" href="${document.referrer}">
                                  <span class="vl-icon vl-icon--arrow-left-fat vl-link__icon vl-link__icon--before"></span><slot id="back-link-text" name="back"><span>Terug</span></slot>
                              </vl-link>
                          </slot>
                      </li>
                      <li id="sub-title" class="vl-functional-header__sub__action">
                          <slot name="sub-title"></slot>
                      </li>
                  </ul>
                </slot>
              </div>
            </div>
          </header>
        `),this._backLinkEventListener=null,this._subTitleListElement=null,this.__moveTitleId=()=>{let e=!!this._headingSlotElement?.assignedElements().length,[t,o]=e?[this._headingElement,this._titleElement]:[this._titleElement,this._headingElement];o?.removeAttribute("id"),t?.setAttribute("id","title")},this.__focusHeadingLink=()=>{let e="a[href], button",[t]=this._headingSlotElement?.assignedElements()??[],o=t?.matches(e)?t:t?.querySelector(e);o instanceof HTMLElement&&o.focus({preventScroll:!0})}}static get _observedAttributes(){return["back","back-link","disable-back-link","hide-back-link","hide-sub-header","link","margin-bottom","sub-title","title","title-label","skip-to-content-id"]}static get _observedClassAttributes(){return["full-width","sticky"]}get _classPrefix(){return"vl-functional-header--"}get _headerElement(){return this._shadow?.querySelector("header")}get _titleElement(){return this._shadow?.querySelector(".vl-functional-header__title > a")}get _headingElement(){return this._shadow?.querySelector(".vl-functional-header__heading")}get _headingSlotElement(){return this._shadow?.querySelector('slot[name="heading"]')}get _subTitleElement(){return this._shadow?.querySelector("#sub-title")}get _backLinkContainer(){return this._shadow?.querySelector("#back-link-container")}get _backLinkElement(){return this._shadow?.querySelector("#back-link")}get _backLinkTextElement(){return this._backLinkElement?.querySelector("#back-link-text")}get _actionsElement(){return this._shadow?.querySelector("#actions")}get _subHeaderElement(){return this._shadow?.querySelector("#sub-header")}get _defaultSubHeaderElement(){return this._shadow?.querySelector("#default-sub-header")}get _actionsListElement(){return this._actionsElement?.querySelector("ul")}get _subHeaderListElement(){return this._subHeaderElement?.querySelector("ul")}get _subTitleListElements(){return this._subTitleListElement?.querySelectorAll("li")}set backLinkEventListener(e){this._backLinkEventListener&&this._backLinkElement?.removeEventListener("click",this._backLinkEventListener),this._backLinkEventListener=e,this._backLinkElement?.addEventListener("click",this._backLinkEventListener)}connectedCallback(){if(super.connectedCallback(),this._observer=this.__observeSlotElements(()=>this.__processSlotElements()),this.__processSlotElements(),this._headingSlotElement?.addEventListener("slotchange",this.__moveTitleId),this.__moveTitleId(),this._headingElement?.addEventListener("focus",this.__focusHeadingLink),this._backLinkElement&&(this.hasAttribute("disable-back-link")&&(this._backLinkElement.removeAttribute("href"),this._backLinkElement.setAttribute("button-as-link","")),this._backLinkElement.onclick=e=>this._handleClickBackLink(e)),this.shadowRoot&&(this.shadowRoot.adoptedStyleSheets=[te.styleSheet,...this.shadowRoot.adoptedStyleSheets,...De.map(e=>e.styleSheet),wt.styleSheet,Pt.styleSheet,Bt.styleSheet,...yn.map(e=>e.styleSheet),hr.styleSheet,$l.styleSheet,At(".vl-link").styleSheet,wn.styleSheet,we.styleSheet,xt.styleSheet]),this.hasAttribute("full-width")&&this.shadowRoot?.querySelector(".vl-content-block")?.classList.add("vl-content-block--full-width"),this.hasAttribute("skip-to-content-id")){let e=Zr(this.getAttribute("skip-to-content-id"));this._headingElement?.parentElement?.after(e)}else console.warn("vl-functional-header -",...Or);this.__warnWhenHeadingSlotOverridesTitle(),this._updateStickyOffsetTop()}disconnectedCallback(){this._observer?.disconnect(),this._headingSlotElement?.removeEventListener("slotchange",this.__moveTitleId),this._headingElement?.removeEventListener("focus",this.__focusHeadingLink),this._headerElement?.querySelector(".vl-skip-link")?.remove()}_getActionTemplate(e){return this._template(`
      <li class="vl-functional-header__action">
        <p>${e.outerHTML}</p>
      </li>
    `)}_getSubHeaderTemplate(e){return this._getSubHeaderTemplateWithValue(e.outerHTML)}_getSubHeaderTemplateWithValue(e){return this._template(`<li class="vl-functional-header__sub__action">${e}</li>`)}_titleChangedCallback(e,t){t!=null&&(this._titleElement.innerText=t,this.removeAttribute("title"))}_titleLabelChangedCallback(e,t){this._titleElement.innerText=t}_subTitleChangedCallback(e,t){this._subTitleElement.innerText=t}_linkChangedCallback(e,t){t?(this._titleElement.setAttribute("href",t),this._titleElement.removeAttribute("tabindex")):(this._titleElement.removeAttribute("href"),this._titleElement.setAttribute("tabindex","-1"))}_backChangedCallback(e,t){this._backLinkTextElement.innerText=t}_backLinkChangedCallback(e,t){this._backLinkElement.setAttribute("href",t||document.referrer)}_marginBottomChangedCallback(e,t){let o=Er[t],r=this._shadow?.querySelector(".vl-functional-header");r&&(o?r.style.marginBottom=o:r.style.removeProperty("margin-bottom"))}_hideBackLinkChangedCallback(e,t){t!=null&&this._backLinkContainer?.remove()}_hideSubHeaderChangedCallback(e,t){t!=null?this._subHeaderElement?.classList.add("sub-header-hidden"):this._subHeaderElement?.classList.remove("sub-header-hidden")}_stickyChangedCallback(){this._updateStickyOffsetTop()}_updateStickyOffsetTop(){let e=_t(document.documentElement,"vl-header")||_t(document.documentElement,"vl-header-next");this.style.setProperty("--vl-functional-header--sticky-offset-top",`${e?.height||0}px`),e?.addEventListener("ready",()=>{this.style.setProperty("--vl-functional-header--sticky-offset-top",`${e.height}px`)})}_handleClickBackLink(e){this.hasAttribute("disable-back-link")&&e.preventDefault(),this.dispatchEvent(new CustomEvent("vl-click-back",{bubbles:!0,composed:!0}))}__warnWhenHeadingSlotOverridesTitle(){if(!this.querySelector('[slot="heading"]'))return;let e=this._titleElement;(e?.textContent?.trim()||e?.getAttribute("href")||this.querySelector('[slot="title"]'))&&console.warn("vl-functional-header -","de heading-slot vervangt de volledige titel, dus title-label, link en de title-slot worden genegeerd.")}__processSlotElements(){this.__processSlotActions()}__processSlotSubHeader(){this._subHeaderListElement.innerHTML="";let e=this.querySelector('[slot="sub-header"]');e?([...e.children].map(t=>this._getSubHeaderTemplate(t)).forEach(t=>this._subHeaderListElement?.append(t)),this._defaultSubHeaderElement.hidden=!0):this._subHeaderElement.hidden=!0}__processSlotActions(){this._actionsListElement.innerHTML="";let e=this.querySelector('[slot="actions"]');e?[...e.children].map(t=>this._getActionTemplate(t)).forEach(t=>this._actionsListElement?.append(t)):this._actionsElement.hidden=!0}__observeSlotElements(e){let t=this,o=new MutationObserver(e);return o.observe(t,{attributes:!0,childList:!0,characterData:!0,subtree:!0}),o}get height(){return this.getBoundingClientRect().height}};xe([Ve,dt]);Qo=Ac([P("vl-functional-header"),zc("design:paramtypes",[])],Qo);var Fc=c`
    .vl-infotext {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        font-weight: 500;
        color: var(--vl-color--text-alt);
        max-width: 14rem;

        @media screen and (max-width: ${767}px) {
            .vl-infotext__text {
                font-size: 1.4rem;
            }
        }

        &.vl-infotext--badge {
            background-color: var(--vl-color--background-alt);
            border: 1px solid var(--vl-color--border-alt);
            border-radius: 50%;
            width: 14rem;
            height: 14rem;

            .vl-infotext__value {
                line-height: 1;
                margin-top: -1rem;
            }

            .vl-infotext__text {
                font-size: 1.3rem;
                font-weight: 400;
                padding: 1rem 1rem 0;
            }
        }
    }

    a.vl-infotext {
        color: var(--vl-color--action);
        text-decoration: none;

        &:hover,
        &:focus {
            color: var(--vl-color--action-hover);

            .vl-infotext__text {
                text-decoration: underline;
            }
        }

        .vl-infotext__external-icon {
            color: var(--vl-color--icon-subtle);
        }
    }
`,Ol=Fc;var Vo={badge:!1,href:"",linkLabel:"",external:!1};var Dc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Yo=class extends j{constructor(){super(...arguments),this.badge=Vo.badge,this.href=Vo.href,this.linkLabel=Vo.linkLabel,this.external=Vo.external,this.value="",this.customStyleSheet=new CSSStyleSheet,this.valueObserver=null,this.throttledAdjustValue=Fr(()=>this.adjustValue(),100),this.getCustomFontSize=(e=0)=>{let o=!this.badge&&window.innerWidth<=767?2.4:4.8,r=1.6,i=o-e/4;return!e||e<=4?`${o}rem`:i<r?`${r}rem`:`${i}rem`}}static get styles(){return[we,Ol]}static get properties(){return{badge:{type:Boolean},href:{type:String},linkLabel:{type:String,attribute:"link-label"},external:{type:Boolean},value:{type:String,state:!0}}}connectedCallback(){super.connectedCallback(),this.adjustValue(),this.valueObserver=new MutationObserver(()=>this.adjustValue()),this.getValueSlot()&&this.valueObserver.observe(this.getValueSlot(),{subtree:!0,childList:!0}),window.addEventListener("resize",this.throttledAdjustValue),this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,this.customStyleSheet]}disconnectedCallback(){super.disconnectedCallback(),this.valueObserver?.disconnect(),window.removeEventListener("resize",this.throttledAdjustValue)}render(){let e={"vl-infotext":!0,"vl-infotext--badge":this.badge};if(this.href){let t=this.external?"_blank":k,o=this.external?"noopener noreferrer nofollow":k;return m`<a
                class=${Z(e)}
                href=${this.href}
                target=${t}
                rel=${o}
                aria-label=${this.linkLabel||k}
            >
                ${this.renderContent()}
            </a>`}return m` <div class=${Z(e)}>${this.renderContent()}</div>`}renderExternalIcon(){return m`<span class="vl-icon vl-icon--external vl-icon--after vl-infotext__external-icon" aria-hidden="true"></span>`}renderContent(){return m`
            <div class="vl-infotext__value">${this.value}</div>
            <div class="vl-infotext__text">
                <slot name="text"></slot>
                ${this.external&&this.href?this.renderExternalIcon():k}
            </div>
            <slot name="value" hidden></slot>
        `}getValueSlot(){return this.querySelector('[slot="value"]')}adjustValue(){let e=this.getValueSlot(),t=this.getFormattedValue(e?.textContent),o=this.getCustomFontSize(t.length);this.value=t,this.customStyleSheet.replaceSync(`.vl-infotext__value { font-size: ${o}; }`)}getFormattedValue(e){return!e||isNaN(Number(e))?e||"":jr(Number(e))}};Yo=Dc([P("vl-infotext")],Yo);var{I:yx}=Ri;var _n=n=>n.strings===void 0;var Nc={},Zl=(n,e=Nc)=>n._$AH=e;var Ho=(n,e)=>{let t=n._$AN;if(t===void 0)return!1;for(let o of t)o._$AO?.(e,!1),Ho(o,e);return!0},kn=n=>{let e,t;do{if((e=n._$AM)===void 0)break;t=e._$AN,t.delete(n),n=e}while(t?.size===0)},Bl=n=>{for(let e;e=n._$AM;n=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(n))break;t.add(n),jc(e)}};function Gc(n){this._$AN!==void 0?(kn(this),this._$AM=n,Bl(this)):this._$AM=n}function Rc(n,e=!1,t=0){let o=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(e)if(Array.isArray(o))for(let i=t;i<o.length;i++)Ho(o[i],!1),kn(o[i]);else o!=null&&(Ho(o,!1),kn(o));else Ho(this,n)}var jc=n=>{n.type==ot.CHILD&&(n._$AP??=Rc,n._$AQ??=Gc)},Sn=class extends Et{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,o){super._$AT(e,t,o),Bl(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ho(this,e),kn(this))}setValue(e){if(_n(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}};var Pl=()=>new Yr,Yr=class{},Vr=new WeakMap,Ql=Wt(class extends Sn{render(n){return k}update(n,[e]){let t=e!==this.G;return t&&this.rt(void 0),(t||this.lt!==this.ct)&&(this.G=e,this.ht=n.options?.host,this.rt(this.ct=n.element)),k}rt(n){if(this.G!==void 0)if(this.isConnected||(n=void 0),typeof this.G=="function"){let e=this.ht??globalThis,t=Vr.get(e);t===void 0&&(t=new WeakMap,Vr.set(e,t)),t.get(this.G)!==void 0&&this.G.call(this.ht,void 0),t.set(this.G,n),n!==void 0&&this.G.call(this.ht,n)}else this.G.value=n}get lt(){return typeof this.G=="function"?Vr.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var Vl=c`
    :host {
        --vl-pill--border-color: var(--vl-color--border-alt);
        --vl-pill--text-color: var(--vl-color--text-alt);
        --vl-pill--background-color: #fff;
        --vl-pill--border-color-action: var(--vl-color--action);
        --vl-pill--text-color-action: var(--vl-color--action);
        --vl-pill--background-color-action: var(--vl-color--background-action-subtle);
    }
    .vl-pill {
        display: inline-flex;
        max-width: 100%;
        align-items: center;
        background-color: var(--vl-pill--background-color);
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--vl-pill--text-color);
        text-decoration: none;
        vertical-align: middle;
        border-radius: 0.3rem;
        border: 0.1rem solid var(--vl-pill--border-color);
        transition:
            color 0.2s,
            background-color 0.2s,
            box-shadow 0.2s;
        padding: 0 1.4rem;
        line-height: calc(2.4rem - 0.2rem);
        min-width: 0;

        * {
            box-sizing: border-box;
        }

        &.vl-pill--success {
            --vl-pill--border-color: var(--vl-color--border-success);
            --vl-pill--text-color: var(--vl-color--text-success);
            --vl-pill--background-color: var(--vl-color--background-success-subtle);
            --vl-pill--border-color-action: var(--vl-color--border-success);
            --vl-pill--text-color-action: var(--vl-color--text-success);
            --vl-pill--background-color-action: var(--vl-color--background-success-subtle);
        }

        &.vl-pill--warning {
            --vl-pill--border-color: var(--vl-color--border-warning);
            --vl-pill--text-color: var(--vl-color--text-warning);
            --vl-pill--background-color: var(--vl-color--background-warning-subtle);
            --vl-pill--border-color-action: var(--vl-color--border-warning);
            --vl-pill--text-color-action: var(--vl-color--text-warning);
            --vl-pill--background-color-action: var(--vl-color--background-warning-subtle);
        }

        &.vl-pill--error {
            --vl-pill--border-color: var(--vl-color--border-error);
            --vl-pill--text-color: var(--vl-color--text-error);
            --vl-pill--background-color: var(--vl-color--background-error-subtle);
            --vl-pill--border-color-action: var(--vl-color--border-error);
            --vl-pill--text-color-action: var(--vl-color--text-error);
            --vl-pill--background-color-action: var(--vl-color--background-error-subtle);
        }

        &.vl-pill--disabled {
            --vl-pill--border-color: var(--vl-color--border-disabled);
            --vl-pill--text-color: var(--vl-color--text-disabled);
            --vl-pill--background-color: var(--vl-color--background-disabled-subtle);
            --vl-pill--border-color-action: var(--vl-color--border-disabled);
            --vl-pill--text-color-action: var(--vl-color--text-disabled);
            --vl-pill--background-color-action: var(--vl-color--background-disabled-subtle);
            cursor: not-allowed;
        }

        &.vl-pill--closable {
            padding-right: 0;

            .vl-pill__close {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 1.3rem;
                color: var(--vl-pill--text-color);
                width: 2.4rem;
                height: 2.4rem;
                border: 0.1rem solid var(--vl-pill--border-color);
                text-decoration: none;
                margin-left: 1.4rem;
                padding: 0;
                border-radius: 0 0.3rem 0.3rem 0;
                transition:
                    color 0.2s,
                    background-color 0.2s,
                    box-shadow 0.2s;
                margin-top: -0.1rem;
                margin-right: -0.1rem;
                margin-bottom: -0.1rem;
                min-width: 2.4rem;
            }

            &:not(.vl-pill--disabled) .vl-pill__close {
                &:hover:not([disabled]) {
                    color: var(--vl-pill--text-color-action);
                    box-shadow: inset 0 0 0 0.1rem var(--vl-pill--border-color-action);
                    border: var(--vl-pill--border-color-action) 0.1rem solid;
                    background-color: var(--vl-pill--background-color-action);
                }

                &:focus:not([disabled]) {
                    ${J()};
                }
            }

            &.vl-pill--disabled .vl-pill__close,
            .vl-pill__close[disabled] {
                cursor: not-allowed;

                &:focus {
                    outline: none;
                }
            }
        }

        &.vl-pill--clickable {
            font-family: var(--vl-font);
            font-weight: 500;

            &:not(.vl-pill--disabled) {
                color: var(--vl-color--action);

                &:hover {
                    background-color: var(--vl-pill--background-color-action);
                    color: var(--vl-color--action);
                    border-color: var(--vl-pill--border-color-action);
                    box-shadow: inset 0 0 0 0.1rem var(--vl-pill--border-color-action);
                }

                &:focus {
                    ${J()};
                }
            }
        }

        &.vl-pill--checkable {
            position: relative;
            padding-left: 3.6rem;

            &:not(.vl-pill--disabled) {
                cursor: pointer;
                color: var(--vl-pill--text-color);

                &:hover {
                    color: var(--vl-pill--text-color-action);
                    box-shadow: inset 0 0 0 0.1rem var(--vl-pill--border-color-action);
                    border: var(--vl-pill--border-color-action) 0.1rem solid;
                    background-color: var(--vl-pill--background-color-action);
                }
            }

            .vl-pill--checkable__checkbox {
                position: absolute;
                overflow: hidden;
                clip: rect(0 0 0 0);
                width: 0.1rem;
                height: 0.1rem;
                padding: 0;
                margin: -0.1rem;

                &[disabled] + span {
                    background-color: var(--vl-pill--background-color);
                    color: var(--vl-pill--text-color);
                    cursor: not-allowed;
                    &::before {
                        color: var(--vl-pill--background-color);
                    }
                }
                &[disabled][checked] + span::before {
                    color: var(--vl-pill--text-color);
                }

                &:not([disabled]) + span {
                    transition: border 0.1s;
                }

                &:not([disabled]):focus + span,
                &:not([disabled]):active + span {
                    ${J()};
                }

                &:not([disabled]):hover + span {
                    border: 0.2rem solid var(--vl-pill--border-color-action);
                }

                &:not([disabled]):checked + span {
                    background: var(--vl-pill--border-color-action);
                }

                & + span {
                    position: absolute;
                    display: inline-block;
                    background: #fff;
                    width: 2.4rem;
                    height: 2.4rem;
                    cursor: pointer;
                    overflow: hidden;
                    white-space: nowrap;
                    border-top-left-radius: 0.3rem;
                    border-bottom-left-radius: 0.3rem;
                    transition:
                        background-color 0.2s,
                        box-shadow 0.2s;
                    margin: 0 1.4rem 0 0;
                    left: -0.1rem;
                    top: -0.1rem;
                    border: 0.1rem solid var(--vl-pill--border-color);

                    &::before {
                        position: absolute;
                        display: block;
                        font-size: 0.8rem;
                        color: #fff;
                        line-height: 1;
                        text-align: center;
                        transition:
                            all 0.3s cubic-bezier(1, 0.1, 0, 0.9) 0.1s,
                            background-color 0.2,
                            box-shadow 0.2s;
                        transform: translateZ(0) translate(-50%, -50%) scale(1);
                        top: 50%;
                        left: 50%;
                    }
                }
            }
        }
    }
`;var Uo={SUCCESS:"success",WARNING:"warning",ERROR:"error"};var $c=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Oc=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Wo=class extends j{constructor(){super(),this.disabled=!1,this.type="",this.closable=!1,this.checkable=!1,this.clickable=!1,this.disabled=!1,this.closable=!1,this.checkable=!1,this.clickable=!1,this.checked=!1,this.checkboxRef=Pl()}static get styles(){return[te,we,Vl,xt]}static get properties(){return{disabled:{type:Boolean,attribute:"disabled",reflect:!0},type:{type:String,attribute:"type",reflect:!0},closable:{type:Boolean,attribute:"closable",reflect:!0},checkable:{type:Boolean,attribute:"checkable",reflect:!0},checked:{type:Boolean||void 0,attribute:"checked",reflect:!0},clickable:{type:Boolean,attribute:"clickable",reflect:!0}}}get classes(){return{"vl-pill":!0,"vl-pill--disabled":this.disabled,"vl-pill--success":this.type===Uo.SUCCESS,"vl-pill--warning":this.type===Uo.WARNING,"vl-pill--error":this.type===Uo.ERROR}}updated(e){e.forEach((t,o)=>{o==="checked"&&this.checkboxRef.value&&(this.checkboxRef.value.checked=this.checked)})}render(){return this.closable?this.renderClosable():this.checkable?this.renderCheckable():this.clickable?this.renderClickable():this.renderDefault()}renderDefault(){return m`
            <span class="${Z(this.classes)}" aria-disabled=${B(this.disabled?"true":void 0)}>
                <slot></slot>
            </span>
        `}renderClosable(){let e={...this.classes,"vl-pill--closable":this.closable};return m`
            <div class="${Z(e)}" aria-disabled=${B(this.disabled?"true":void 0)}>
                <slot></slot>
                <button
                    class="vl-pill__close vl-icon vl-icon--cross"
                    type="button"
                    ?disabled=${this.disabled}
                    @click=${()=>this.dispatchEvent(new CustomEvent("close"))}
                >
                    <span class="vl-visually-hidden">Optie verwijderen</span>
                </button>
            </div>
        `}renderCheckable(){let e={...this.classes,"vl-pill--checkable":this.checkable};return m`
            <label
                class="${Z(e)}"
                for="checkbox"
                aria-disabled=${B(this.disabled?"true":void 0)}
            >
                <input
                    class="vl-pill--checkable__checkbox"
                    type="checkbox"
                    id="checkbox"
                    name="checkbox"
                    ?disabled=${this.disabled}
                    ?checked=${this.checked}
                    ${Ql(this.checkboxRef)}
                    value="checked"
                    @input=${t=>{this.checked=t.target.checked,this.dispatchEvent(new CustomEvent("check",{bubbles:!0,composed:!0,detail:{checked:this.checked}}))}}
                />
                <span class="vl-icon vl-icon--check" aria-hidden="true"></span>
                <slot></slot>
            </label>
        `}renderClickable(){let e={...this.classes,"vl-pill--clickable":this.clickable};return m`
            <button
                class="${Z(e)}"
                type="button"
                ?disabled=${this.disabled}
                @click=${()=>this.dispatchEvent(new CustomEvent("click",{bubbles:!0,composed:!0}))}
            >
                <slot></slot>
            </button>
        `}};Wo=$c([Ee("vl-pill"),Oc("design:paramtypes",[])],Wo);var Yl=n=>n.map(e=>e.cloneNode(!0)),Hl=n=>{let e=[],t=[],o=[];return n.forEach(r=>{switch(r.localName){case"label":case"vl-property":t.length&&o.length&&(e.push({labels:t,data:o}),t=[],o=[]),t.push(Yl([...r.childNodes]));break;case"data":case"vl-property-data":o.push(Yl([...r.childNodes]));break}}),t.length&&e.push({labels:t,data:o}),e},Ul=n=>n==null||n.length==0?[]:n[0]?.localName==="div"?n.map(e=>({class:e.className,items:Hl([...e.children])})):[{items:Hl(n)}];var Wl=`:host {
    /* Spacing */
    --vl-properties--row-gap: 2rem;
}
`;var ql=()=>c`
        font-size: 1.6rem;
    `,Xl=()=>c`
        font-size: 1.6rem;
        &:has(+ dt) {
            padding-bottom: var(--vl-properties--row-gap);
        }
    `,Jl=n=>c`
        dl:has(> dt),
        .column {
            grid-template-columns: [labels] ${n}% [data] auto;
        }

        .column--full-width {
            grid-template-columns: [labels] ${n/2}% [data] auto;
        }
    `,Kl=c`
    @media screen and (max-width: ${767}px) {
        dl {
            display: flex;
            flex-direction: column;
            row-gap: var(--vl-properties--row-gap);
        }

        dl:has(> dt),
        .column,
        .column--full-width {
            display: block;
        }

        .column > dd + dt,
        .column > dd + dt + dd,
        .column--full-width > dd + dt,
        .column--full-width > dd + dt + dd {
            margin-top: 0;
        }

        dt {
            ${ql()};
        }

        dd {
            ${Xl()};
        }
    }
`,ea=c`
    ${S(Wl)}

    :host {
        display: block;
    }

    dl {
        display: grid;
        word-break: break-word;
        grid-template-columns: 1fr 1fr;
        gap: var(--vl-properties--row-gap) 0;
        padding-bottom: 2rem;
    }
    :host([no-padding-bottom]) {
        dl {
            padding-bottom: 0;
        }
    }
    :host([value-bold]) {
        dd {
            font-weight: 500;
        }
    }

    dt,
    dd {
        font-size: 1.8rem;
        hyphens: auto;
        padding-right: 1rem;
    }

    dt {
        color: var(--vl-color--label);
        grid-column: 1;
    }

    dd {
        grid-column: 2;
    }

    /* Column layout */
    .column,
    .column--full-width {
        display: grid;
        grid-template-columns: auto 1fr;
        grid-auto-rows: auto;
        grid-auto-flow: row;

        & > dt {
            grid-column: 1;
        }
        & > dd {
            grid-column: 2;
        }
        & > dd + dt,
        & > dd + dt + dd {
            margin-top: var(--vl-properties--row-gap);
        }
    }

    .column--full-width {
        grid-column: 1 / -1;
    }

    /* Stacked layout */
    dl:has(.stacked),
    dl:has(.collapsed) {
        grid-template-columns: 100%;
    }

    .stacked dt,
    .collapsed dt {
        ${ql()};
    }

    .stacked dd,
    .collapsed dd {
        ${Xl()};
    }
`;var Mn={labelWidth:25,props:[],noPaddingBottom:!1,valueBold:!1};var Bc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Cn,xo=Cn=class extends j{constructor(){super(...arguments),this.attributeProps=Mn.props,this.aggregatedProps=Mn.props,this.labelWidth=Mn.labelWidth,this.labelWidthSheet=new CSSStyleSheet,this.noClone=!1,this.mutationObserverList=[]}static get styles(){return[te,De,ea]}static get properties(){return{props:{type:Array},aggregatedProps:{type:Array,state:!0},labelWidth:{type:Number,attribute:"label-width"},noClone:{type:Boolean,attribute:"no-clone"}}}set props(e){this.attributeProps=e,this.buildInternalProperties()}get props(){return this.attributeProps}connectedCallback(){super.connectedCallback(),this.buildInternalProperties(),this.observeLightPropertiesChange()}firstUpdated(e){super.firstUpdated(e),this.shadowRoot&&(this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,this.labelWidthSheet,Kl.styleSheet])}updated(e){super.updated(e),e.has("labelWidth")&&this.labelWidth&&this.labelWidthSheet.replace(Jl(this.labelWidth).toString()),e.has("noClone")&&this.noClone&&!Cn.noCloneDeprecationWarningShown&&(console.warn(`Het no-clone attribuut van ${this.localName} is niet meer nodig en deprecated, het wordt verwijderd in v3`),Cn.noCloneDeprecationWarningShown=!0)}disconnectedCallback(){super.disconnectedCallback(),this.disconnectMutationObservers()}render(){return m` <dl>${this.aggregatedProps.map(e=>this.renderColumn(e))}</dl> `}renderColumn(e){return e.class?m` <div class="${e.class}">${e.items.map(t=>this.renderItem(t))}</div>`:m` ${e.items.map(t=>this.renderItem(t))}`}renderItem(e){return m` ${this.renderLabels(e.labels)} ${this.renderData(e.data)} `}renderLabels(e){return e.map(t=>m` <dt>${t}</dt>`)}renderData(e){return e.map(t=>m` <dd>${t}</dd>`)}buildInternalProperties(){this.aggregatedProps=[...this.attributeProps,...Ul([...this.children])]}disconnectMutationObservers(){this.mutationObserverList.forEach(e=>e.disconnect()),this.mutationObserverList=[]}observeLightPropertiesChange(){this.disconnectMutationObservers(),this.mutationObserverList=[$o(this,()=>this.buildInternalProperties(),{childList:!0,subtree:!0,characterData:!0,attributes:!0})]}};xo.noCloneDeprecationWarningShown=!1;xo=Cn=Bc([P("vl-properties")],xo);var ta=c`
    /* Geen positioned element tussen de kaart en de link: het klikvlak (::before) moet de hele kaart beslaan. */
    .vl-spotlight__header,
    .vl-spotlight__title-wrapper,
    .vl-spotlight__title {
        position: static;
    }
    /* De bovenrand ligt boven het klikvlak; een klik erop moet de link bereiken. */
    .vl-spotlight::before {
        pointer-events: none;
    }
    .vl-spotlight__link {
        display: block;
        text-decoration: none;
    }
    /*
     * Bewust zonder z-index en zonder isolation: een shadow root is geen stacking context, dus een z-index lekt boven
     * sticky headers van de pagina, en isolation sluit een popover uit het content-slot op onder de volgende kaart.
     * De volgorde in de boom doet het werk: het klikvlak komt als ::before vóór de titeltekst en de content.
     */
    .vl-spotlight__link::before {
        content: '';
        position: absolute;
        inset: 0;
    }
    .vl-spotlight__link:focus {
        box-shadow: none;
        outline: none;
    }
    .vl-spotlight__link:focus::before {
        ${J()}
    }
    /* Positioned na het klikvlak en dus erboven, zodat de onderlijning enkel wegvalt bij hover op de titel zelf. */
    .vl-spotlight__link-text {
        display: block;
        position: relative;
        text-decoration: underline;
    }
    .vl-spotlight__link-text:hover {
        text-decoration: none;
    }
    .vl-spotlight__link .vl-spotlight__external-icon {
        color: var(--vl-color--icon-subtle);
    }
    /* Positioned na het klikvlak en dus erboven, zodat een link of knop in het content-slot bereikbaar blijft. */
    .vl-spotlight--has-link slot[name='content']::slotted(*) {
        position: relative;
    }
`;var Ln={XS:"xs",S:"s",L:"l"};var Pc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},qo=class extends j{constructor(){super(...arguments),this.link="",this.linkLabel="",this.external=!1,this.alt=!1,this.noBorder=!1,this.size="",this.imgSrc="",this.imgAlt="",this.hasTitle=!1,this.titleObserver=new MutationObserver(()=>this.__updateHasTitle())}static get styles(){return[te,...De,Cr,dr,mr,ta,we]}static get properties(){return{link:{type:String,attribute:"link"},linkLabel:{type:String,attribute:"link-label"},external:{type:Boolean,attribute:"external"},alt:{type:Boolean,attribute:"alt",reflect:!0},noBorder:{type:Boolean,attribute:"no-border",reflect:!0},size:{type:String,attribute:"size",reflect:!0},imgSrc:{type:String,attribute:"img-src"},imgAlt:{type:String,attribute:"img-alt"},hasTitle:{state:!0}}}connectedCallback(){super.connectedCallback(),this.titleObserver.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["slot"]}),this.__updateHasTitle()}disconnectedCallback(){super.disconnectedCallback(),this.titleObserver.disconnect()}willUpdate(e){super.willUpdate(e),this.__updateHasTitle()}updated(e){super.updated(e),e.has("imgSrc")&&this.imgSrc&&!this.imgAlt&&!this.hasAttribute("img-alt")&&console.warn('Een `<vl-spotlight>` met `img-src` heeft een `img-alt` attribuut nodig: beschrijf de afbeelding als ze informatie toevoegt, of zet `img-alt=""` als ze louter decoratief is (https://www.w3.org/TR/WCAG22/#non-text-content).'),["link","linkLabel","hasTitle"].some(o=>e.has(o))&&this.link&&!this.linkLabel&&!this.hasTitle&&console.warn("Een `<vl-spotlight>` met `link` heeft een titel (slot `title`) of een `link-label` attribuut nodig: zonder heeft de link geen naam voor schermlezers (https://www.w3.org/TR/WCAG22/#link-purpose-in-context).")}__updateHasTitle(){this.hasTitle=Array.from(this.children).some(e=>e.slot==="title"&&(e.childElementCount>0||(e.textContent||"").trim().length>0))}__getSlot(e){return m` <slot name="${e}"></slot>`}__processSlotTitle(){let e=this.__getSlot("title");return this.hasTitle?this._getTitleTemplateWithValue(e):this.link?this.__renderLink(e):k}__processSlotSubTitle(){return this._getSubTitleTemplateWithValue(this.__getSlot("subtitle"))}__processSlotContent(){return this._getContentTemplateWithValue(this.__getSlot("content"))}__processSlotText(){return this._getTextTemplateWithValue(this.__getSlot("text"))}_getTitleTemplateWithValue(e){let t=m`${e}${this.external?this.__renderExternalIcon():k}`;return m`<h3 class="vl-spotlight__title">${this.link?this.__renderLink(t):t}</h3>`}__renderLink(e){let t=this.external?"_blank":k,o=this.external?"noopener noreferrer nofollow":k;return m`<a
            class="vl-spotlight__link"
            href="${this.link}"
            target=${t}
            rel=${o}
            aria-label=${this.linkLabel||k}
        >
            <span class="vl-spotlight__link-text">${e}</span>
        </a>`}_getSubTitleTemplateWithValue(e){return m`<p class="vl-spotlight__subtitle">${e}</p>`}_getContentTemplateWithValue(e){return m` <div class="vl-spotlight__content">${e}</div>`}_getTextTemplateWithValue(e){return m`<p class="vl-spotlight__text">${e}</p>`}__fallbackIfEmpty(e,t){return e&&e.length>0?t:""}render(){let e={"vl-spotlight":!0,"vl-spotlight--alt":this.alt,"vl-spotlight--xs":this.size===Ln.XS,"vl-spotlight--s":this.size===Ln.S,"vl-spotlight--l":this.size===Ln.L,"vl-spotlight--no-border":this.noBorder,"vl-spotlight--has-link":!!this.link};return m`
            <article class="${Z(e)}" role="none">
                ${this.__processHeader()} ${this.imgSrc?k:this.__processSlotTitle()}
                ${this.__processSlotSubTitle()} ${this.__processSlotContent()} ${this.__processSlotText()}
            </article>
        `}__renderExternalIcon(){return m`<span class="vl-icon vl-icon--external vl-icon--after vl-spotlight__external-icon" aria-hidden="true"></span>`}__processHeader(){return this.imgSrc?m` <header role="none" class="vl-spotlight__header">
            <div class="vl-spotlight__image vl-spotlight__image--focus-center-center">
                <img class="vl-spotlight__image__img" src="${this.imgSrc}" alt="${this.imgAlt}" />
            </div>
            <div class="vl-spotlight__title-wrapper">${this.__processSlotTitle()}</div>
        </header>`:m``}};qo=Pc([Ee("vl-spotlight")],qo);var oa=c`
    :host {
        --vl-duration-step--font-size: 1.6rem;
        --vl-duration-step--padding-left: 7rem;
        --vl-duration-step--margin-block: 2.5rem;
        --vl-duration-step--indicator-left: 2.1rem;
        --vl-duration-step--indicator-top: 0;
        --vl-duration-step--line-top: 0.6rem;
    }

    .vl-duration-step {
        position: relative;
        font-size: var(--vl-duration-step--font-size);
        color: var(--vl-color--text-subtle);
        padding-left: var(--vl-duration-step--padding-left);
        margin-block: var(--vl-duration-step--margin-block);

        &::before,
        &::after {
            content: '';
            position: absolute;
            display: block;
            left: var(--vl-duration-step--indicator-left);
        }

        &::before {
            background: var(--vl-color--grey-400);
            width: 0.3rem;
            top: var(--vl-duration-step--indicator-top);
            bottom: calc(5rem + 0.65rem + 1.3rem + 0.5rem);
            margin-left: -0.1rem;
            z-index: 1;
        }

        &::after {
            width: 1.3rem;
            height: 1.3rem;
            border-radius: 50%;
            background-color: var(--vl-color--grey-1000);
            z-index: 2;
            outline: 3px solid var(--vl-color--white);
            top: var(--vl-duration-step--line-top);
            transform: translateX(-50%);
        }

        @media screen and (max-width: ${767}px) {
            --vl-duration-step--font-size: 1.4rem;
            --vl-duration-step--padding-left: 5rem;
            --vl-duration-step--margin-block: 2rem;
            --vl-duration-step--indicator-left: 1.75rem;
            --vl-duration-step--indicator-top: 0.4rem;
            --vl-duration-step--line-top: 0.3rem;
        }
    }

    :host([interactive]:not([selected])) .vl-duration-step::after {
        background-color: var(--vl-color--action);
    }
`;var Qc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Tn=class extends j{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static get styles(){return[te,De,oa]}static get properties(){return{selected:{type:Boolean,reflect:!0},interactive:{type:Boolean,reflect:!0}}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","listitem")}updated(e){super.updated(e),e.has("selected")&&(this.selected?this.setAttribute("aria-current","true"):this.removeAttribute("aria-current"))}render(){return m`
            <li role="presentation" part="duration-step" class="vl-duration-step">
                <slot></slot>
            </li>
        `}};Tn=Qc([Ee("vl-duration-step")],Tn);var wo=class{constructor(e,t={}){this.renderedOpen=null,this.renderedToggleable=null,this.handleBeforeMatch=()=>{this.show()},this.host=e,this.options=t,this.host.addController(this)}get isExpanded(){return this.isToggleable()?this.host.open&&!this.isDisabled():!0}get contentHidden(){if(!this.isExpanded)return this.isDisabled()?"":"until-found"}show(){this.setOpen(!0)}hide(){this.setOpen(!1)}toggle(){this.setOpen(!this.host.open)}hostUpdated(){let e=this.isExpanded,t=this.isToggleable(),o=this.renderedOpen===null||e===this.renderedOpen,r=t!==this.renderedToggleable;this.renderedOpen=e,this.renderedToggleable=t,!(o||r||!t)&&(this.options.onChange?.(e),this.options.dispatchEvents!==!1&&(this.dispatch("vl-toggle",{expanded:e}),this.dispatch(e?"vl-open":"vl-close")))}setOpen(e){!this.isToggleable()||this.isDisabled()||(this.host.open=e)}isToggleable(){return this.options.isToggleable?.()??!0}isDisabled(){return this.options.isDisabled?.()??!1}dispatch(e,t){this.host.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:t}))}};var na=c`
    :host(:not(:first-child)) {
        display: block;
        margin-top: 5rem;

        @media screen and (max-width: ${767}px) {
            margin-top: 2rem;
        }
    }
    :host(:last-child) .vl-step--timeline-simple::before {
        bottom: 0;
    }

    /* BEM Block */
    .vl-step {
        position: relative;
        margin-left: 7rem;

        @media screen and (max-width: ${767}px) {
            margin-left: 5rem;
        }
    }

    /* BEM Elements */
    .vl-step__content {
        p + p {
            margin-top: 1rem;
        }

        @media screen and (max-width: ${767}px) {
            font-size: 1.6rem;
        }
    }

    .vl-step__header {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-wrap: wrap;
        width: 100%;
        border: 0;
        padding: 0.4rem 0 1rem 0;
        text-align: left;
        text-decoration: none;
        font-size: 1.8rem;
        position: relative;
        z-index: 1;
        gap: var(--vl-spacing--xsmall);

        & ~ .vl-step__content-wrapper .vl-step__content {
            margin-top: 0.5rem;
        }

        @media screen and (max-width: ${767}px) {
            font-size: 1.6rem;
        }
    }

    .vl-step__title {
        font-size: 2.2rem;
        font-weight: 500;
        line-height: 1.36;
        margin-bottom: 0;
        padding-top: 0.4rem;

        @media screen and (max-width: ${767}px) {
            font-size: 2rem;
            margin-bottom: 0;
            padding-top: 0;
        }
    }

    .vl-step__title__annotation {
        font-size: 1.4rem;
        font-weight: 400;

        &::before {
            content: '-';
            margin: 0 0.5rem;
        }
    }

    .vl-step__subtitle {
        font-weight: 400;
        font-size: 1.8rem;
        color: var(--vl-color--text-subtle);

        @media screen and (max-width: ${767}px) {
            font-size: 1.6rem;
        }
    }

    .vl-step__icon {
        display: flex;
        place-items: center;
        place-content: center;
        position: absolute;
        font-size: 2rem;
        font-weight: 500;
        line-height: 4.2rem;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 50%;
        text-align: center;
        left: 0;
        transform: translateX(-7rem);

        /* --vl-theme-.. colors are deprecated, but leaving it in for backwards compatibility */
        background-color: var(--vl-theme-accent-color, var(--vl-color--primary));
        color: var(--vl-theme-accent-fg-color, var(--vl-color--icon-default));

        @media screen and (max-width: ${767}px) {
            font-size: 1.8rem;
            width: 3.5rem;
            height: 3.5rem;
            line-height: 3.5rem;
            left: 0;
            transform: translateX(-5rem);
        }
    }

    .vl-step__icon__sub {
        display: block;
        font-size: 1.4rem;
        font-weight: initial;
    }

    .vl-step__duration-list {
        margin-left: -6.9rem;

        @media screen and (max-width: ${767}px) {
            margin-left: -4.9rem;
        }
    }

    /* BEM Modifiers */
    .vl-step--accordion {
        .vl-step__header {
            flex-wrap: nowrap;

            &:hover .vl-step__title {
                text-decoration: underline;
            }

            &[aria-expanded='false'] {
                padding-bottom: 1rem;
            }
        }

        .vl-step__title {
            /* --vl-theme-.. colors are deprecated, but leaving it in for backwards compatibility */
            color: var(--vl-theme-action-color, var(--vl-color--action));
        }
        .vl-step__subtitle {
            pointer-events: none;
        }

        .vl-step__accordion-toggle {
            /* --vl-theme-.. colors are deprecated, but leaving it in for backwards compatibility */
            color: var(--vl-theme-action-color, var(--vl-color--action));
            font-size: 1.8rem;
            margin-top: 0.1rem;
            margin-left: 0.3rem;

            &::part(icon)::before {
                transition: transform 0.2s;
            }
        }

        &.js-vl-accordion--open {
            .vl-step__accordion-toggle::part(icon)::before {
                transform: rotate(180deg);
            }
        }
    }

    .vl-step--disabled {
        .vl-step__title {
            color: var(--vl-color--text-subtle);
        }

        .vl-step__accordion-toggle {
            color: var(--vl-color--icon-subtle);
        }

        .vl-step__icon {
            background-color: var(--vl-color--grey-800);
            color: var(--vl-color--white);
        }
    }

    .vl-step--success,
    .vl-step--warning,
    .vl-step--error {
        .vl-step__wrapper {
            padding: 1.5rem;
            margin-left: -1.5rem;

            @media screen and (max-width: ${767}px) {
                padding: 1rem;
                margin-left: -1rem;
            }
        }
        .vl-step__header {
            align-items: flex-start;
        }
    }

    .vl-step--success {
        .vl-step__icon {
            background-color: var(--vl-color--success-800);
            color: var(--vl-color--white);
        }
        .vl-step__wrapper {
            border: 1px solid var(--vl-color--border-success-subtle);
            background-color: var(--vl-color--background-success-subtle);
        }
        .vl-step__title,
        .vl-step__header {
            padding-top: 0;
        }
    }

    .vl-step--warning {
        .vl-step__icon {
            background-color: var(--vl-color--background-warning);
            color: var(--vl-color--text-default);
        }
        .vl-step__wrapper {
            border: 1px solid var(--vl-color--border-warning-subtle);
            background-color: var(--vl-color--background-warning-subtle);
        }
        .vl-step__title,
        .vl-step__header {
            padding-top: 0;
        }
    }

    .vl-step--error {
        .vl-step__icon {
            background-color: var(--vl-color--background-error);
            color: var(--vl-color--white);
        }
        .vl-step__wrapper {
            border: 1px solid var(--vl-color--border-error-subtle);
            background-color: var(--vl-color--background-error-subtle);
        }
        .vl-step__title,
        .vl-step__header {
            padding-top: 0;
        }
    }

    .vl-step--highlighted {
        .vl-step__icon {
            /* --vl-theme-.. colors are deprecated, but leaving it in for backwards compatibility */
            background-color: var(--vl-theme-action-color, var(--vl-color--action));
            color: var(--vl-color--white);
        }
    }

    .vl-step--has-line {
        &::before {
            position: absolute;
            display: block;
            background-color: var(--vl-color--border-default);
            content: '';
            width: 0.3rem;
            top: calc(4.2rem + 0.4rem);
            bottom: calc(-5rem + 0.4rem);
            left: -5rem;

            @media screen and (max-width: ${767}px) {
                top: 3.9rem;
                bottom: -2rem;
                left: -3.35rem;
            }
        }
    }

    .vl-step--last-step-no-line::before {
        display: none !important;
    }

    .vl-step--timeline {
        &::before {
            position: absolute;
            display: block;
            background-color: var(--vl-color--border-default);
            content: '';
            width: 0.3rem;
            top: 6rem;
            bottom: -4.6rem;
            left: -5rem;

            @media screen and (max-width: ${767}px) {
                top: 4.4rem;
                bottom: -1.6rem;
                left: -3.35rem;
            }
        }

        .vl-step__icon {
            display: block;
            font-size: 1.8rem;
            height: auto;
            line-height: 1.5rem;
            border-radius: 0;
            padding: 1.2rem 0;
            top: 0;

            @media screen and (max-width: ${767}px) {
                font-size: 1.5rem;
                padding: 0.5rem 0;
            }
        }
    }

    .vl-step--timeline-simple {
        padding-top: 0;

        &::before {
            position: absolute;
            display: block;
            background-color: var(--vl-color--border-default);
            content: '';
            width: 0.3rem;
            top: 2.2rem;
            bottom: -7.2rem;
            left: -5rem;

            @media screen and (max-width: ${767}px) {
                left: -3.35rem;
                bottom: -2.5rem;
            }
        }

        .vl-step__icon {
            background-color: var(--vl-color--grey-800);
            height: 2.2rem;
            width: 2.2rem;
            transform: translateX(-6rem);
            margin-top: 0.5rem;
            font-size: 0;
            border-radius: 50%;

            @media screen and (max-width: ${767}px) {
                transform: translateX(-4.3rem);
            }

            .vl-step__icon__text,
            .vl-step__icon__sub {
                display: none;
            }
        }

        .vl-step__header {
            padding-top: 0;
        }
        .vl-step__header__titles {
            margin-top: 0.1rem;
        }
        .vl-step__title {
            padding-top: 0;
        }
    }
`;var Vc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Xo=class extends j{constructor(){super(...arguments),this.type=null,this.toggleable=!1,this.defaultOpen=!1,this.headingLevel="3",this.iconAriaLabel="",this.timelineAriaLabel="",this.line=!1,this.timeline=!1,this.simpleTimeline=!1,this.lastStepNoLine=!1,this.open=!1,this.isTitleAnnotationSlotAssigned=!0,this.customCSSStyleSheet=new CSSStyleSheet,this.accordion=new wo(this,{isToggleable:()=>this.toggleable,dispatchEvents:!1,onChange:e=>this.handleToggle(e)}),this.heading=new Ut(this,"3")}static get styles(){return[te,De,na]}static get properties(){return{type:{type:String,reflect:!0},toggleable:{type:Boolean,reflect:!0},defaultOpen:{type:Boolean,attribute:"default-open",reflect:!0},headingLevel:jo,iconAriaLabel:{type:String,attribute:"icon-aria-label",reflect:!0},timelineAriaLabel:{type:String,attribute:"timeline-aria-label",reflect:!0},open:{type:Boolean,reflect:!0,attribute:!1},contentRenderer:{type:Function,attribute:!1},isTitleAnnotationSlotAssigned:{attribute:!1},line:{type:Boolean,attribute:"line",reflect:!0},timeline:{type:Boolean,attribute:"timeline",reflect:!0},simpleTimeline:{type:Boolean,attribute:"simple-timeline",reflect:!0},lastStepNoLine:{type:Boolean,attribute:"last-step-no-line",reflect:!0}}}connectedCallback(){super.connectedCallback(),this.shadowRoot&&(this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,this.customCSSStyleSheet])}updated(){let e=this.shadowRoot?.querySelector('slot[name="duration"]');if(e&&e.assignedNodes({flatten:!0}).length===0){let o=e.parentElement;o&&o.remove()}}render(){let e=this.type,t=this.toggleable?this.getAccordionStepHeaderTemplate():this.getStepHeaderTemplate(),o={"vl-step":!0,[`vl-step--${e}`]:!!e,"vl-step--accordion":this.toggleable,"js-vl-accordion":this.toggleable,"js-vl-accordion--open":this.toggleable&&this.accordion.isExpanded,"vl-step--has-line":this.line,"vl-step--timeline":this.timeline,"vl-step--timeline-simple":this.simpleTimeline,"vl-step--last-step-no-line":this.lastStepNoLine},r=this.contentRenderer?this.contentRenderer(this.open):m`<slot name="content"></slot>`;return m`
            <li role="listitem" class=${Z(o)}>
                <div class="vl-step__container">
                    <div
                        class="vl-step__icon"
                        aria-label=${B(this.iconAriaLabel?this.iconAriaLabel:this.timelineAriaLabel?this.timelineAriaLabel:void 0)}
                        role=${B(this.iconAriaLabel?"img":this.timelineAriaLabel?"text":void 0)}
                    >
                        <slot name="icon" aria-hidden="true"></slot>
                        <span class="vl-step__icon__sub" aria-hidden="true">
                            <slot name="sub-icon"></slot>
                        </span>
                    </div>
                    <div class="vl-step__wrapper">
                        ${t}
                        <div
                            id="content"
                            class="vl-step__content-wrapper"
                            hidden=${B(this.accordion.contentHidden)}
                            @beforematch=${this.accordion.handleBeforeMatch}
                        >
                            <div class="vl-step__content">${r}</div>
                            <ul class="vl-step__duration-list">
                                <slot name="duration"></slot>
                            </ul>
                        </div>
                    </div>
                </div>
            </li>
        `}setCustomStyles(e){this.customCSSStyleSheet.replaceSync(e)}firstUpdated(e){super.firstUpdated(e),this.toggleable&&this.defaultOpen&&this.accordion.show();let t=this.shadowRoot?.querySelector('slot[name="title-annotation"]');this.isTitleAnnotationSlotAssigned=t&&t.assignedNodes().length>0||!1}handleToggle(e){this.dispatchEvent(new CustomEvent("vl-on-toggle",{detail:{open:e}}))}getStepHeaderTemplate(){let e=this.getStepHeaderTitleTemplate();return m` <div class="vl-step__header">${e}</div>`}getAccordionStepHeaderTemplate(){let e=this.getStepHeaderTitleTemplate();return m`
            <button
                class="vl-step__header js-vl-accordion__toggle"
                aria-expanded="${this.accordion.isExpanded}"
                aria-controls="content"
                @click=${()=>this.accordion.toggle()}
            >
                ${e}
                <div class="vl-step__header__info" aria-hidden="true">
                    <vl-icon class="vl-step__accordion-toggle" icon="nav-down"></vl-icon>
                </div>
            </button>
        `}getStepHeaderTitleTemplate(){let e=m`
            <slot name="title"></slot>
            ${this.isTitleAnnotationSlotAssigned?m`
                      <span class="vl-step__title__annotation">
                          <slot name="title-annotation"></slot>
                      </span>
                  `:""}
        `,t=this.heading.tag,o=gn`<${t} class="vl-step__title">${e}</${t}>`;return m`
            <div class="vl-step__header__titles">
                ${o}
                <p class="vl-step__subtitle">
                    <slot name="subtitle"></slot>
                </p>
            </div>
        `}};xe([Ve]);Xo=Vc([Ee("vl-step")],Xo);var ra=c`
    .vl-steps {
        margin-bottom: 3rem;
    }

    @media screen and (max-width: ${767}px) {
        .vl-steps {
            margin-bottom: 1.5rem;
        }
    }
`;var Yc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Jo=class extends j{constructor(){super(...arguments),this.line=!1,this.timeline=!1,this.simpleTimeline=!1,this.lastStepNoLine=!1,this.observer=null}static get styles(){return[te,De,ra]}static get properties(){return{line:{type:Boolean,attribute:"line",reflect:!0},timeline:{type:Boolean,attribute:"timeline",reflect:!0},simpleTimeline:{type:Boolean,attribute:"simple-timeline",reflect:!0},lastStepNoLine:{type:Boolean,attribute:"last-step-no-line",reflect:!0}}}connectedCallback(){super.connectedCallback(),this.observer=new MutationObserver(()=>{this.setStepStyles()}),this.observer.observe(this,{childList:!0})}updated(e){super.updated(e),this.setStepStyles()}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}render(){let e={"vl-steps":!0,"vl-steps--has-line":this.line,"vl-steps--timeline":this.timeline,"vl-steps--timeline-simple":this.simpleTimeline,"vl-steps--last-step-no-line":this.lastStepNoLine};return m`
            <div class=${Z(e)}>
                <ol role="list" class="vl-steps__list">
                    <slot></slot>
                </ol>
            </div>
        `}setStepStyles(){[...Array.from(this.children)].forEach((t,o,r)=>{if(t instanceof Xo){let i=o===r.length-1;t.lastStepNoLine=i&&this.lastStepNoLine,t.line=this.line,t.timeline=this.timeline,t.simpleTimeline=this.simpleTimeline}})}};xe([Xo,Tn]);Jo=Yc([Ee("vl-steps")],Jo);var Hr=c`
    vl-table {
        display: block;
        max-width: 100%;
        overflow-x: auto;

        &:focus-visible {
            ${J()};
        }
    }

    .vl-table {
        width: 100%;
        max-width: 100%;
        border-collapse: collapse;

        caption {
            color: #687483;
            caption-side: bottom;
            text-align: left;
            margin: 15px 0 5px 0;
            font-size: 1.8rem;
            font-weight: 500;
        }

        tbody tr.vl-table__element--disabled,
        tbody tr.vl-table--disabled,
        tbody td.vl-table__element--disabled,
        tbody td.vl-table--disabled {
            background: #cbd2d9;
            color: var(--vl-theme-fg-color-70);
        }

        thead tr {
            border-bottom: 0.2rem #cbd2da solid;
        }

        tfoot tr {
            border-top: 0.2rem #cbd2da solid;
        }

        tfoot td {
            font-weight: 500;
            white-space: nowrap;
        }

        tfoot td:first-child {
            padding-left: 0;
        }

        tfoot td:last-child {
            padding-right: 0;
        }

        tbody tr {
            border-bottom: 0.1rem #cbd2da solid;

            &[table-selectable] {
                cursor: pointer;
                transition: background 0.2s ease-in-out;

                &:hover {
                    background: #f3f5f6;
                }
            }

            &.vl-table__grouped-row:not(.vl-table__grouped-row--last) {
                border-bottom: 0;
            }

            th:first-child {
                border-right: 0.2rem #cbd2da solid;
            }
        }

        tbody tr,
        tbody td {
            &.vl-table__element--error,
            &.vl-table--error {
                background: #fbebec;
                border-bottom: 1px solid #d2373c;
            }

            &.vl-table__element--warning,
            &.vl-table--warning {
                background: #fff6e7;
                border-bottom: 1px solid #ffa10a;
            }

            &.vl-table__element--success,
            &.vl-table--success {
                background: #e6f5ed;
                border-bottom: 1px solid #009e47;
            }
        }

        td,
        th {
            font-size: 1.6rem;
            line-height: 1.3;
            text-align: left;
            vertical-align: top;
            padding: 1.2rem 1rem;

            &:first-child {
                border-left: 0;
            }

            &.vl-table__icon-container {
                background-color: #f3f5f6;
                color: #333332;

                &.vl-vi {
                    color: #4d4d4b;
                    font-size: 3rem;
                }
            }

            @media screen and (max-width: ${767}px) {
                font-size: 1.4rem;
                padding: 1rem;
            }
        }

        th {
            font-weight: 500;
            white-space: nowrap;

            & > * {
                white-space: normal;
            }
        }

        &.vl-table__grouped-row td {
            padding: 0.3rem 1rem 0.3rem 0;
        }

        &.vl-table__grouped-row--first td {
            padding-top: 1.2rem;

            @media screen and (max-width: ${767}px) {
                padding-top: 1rem;
            }
        }

        &.vl-table__grouped-row--last td {
            padding-bottom: 1.2rem;

            @media screen and (max-width: ${767}px) {
                padding-bottom: 1rem;
            }
        }

        &.vl-pill {
            vertical-align: middle;

            @media screen and (max-width: ${767}px) {
                font-size: 1.4rem;
                height: 2rem;
                line-height: 2rem;
                padding: 0 0.5rem;
            }
        }
    }

    .vl-table--flux-zebra {
        tbody tr:not(.vl-table__element--warning):not(.vl-table__element--error):not(.vl-table__element--success).odd {
            background-color: #f3f5f6;
            &:hover {
                background-color: #edf0f2;
            }
        }
    }

    .vl-vi .vl-table td.vl-table__icon-container,
    .vl-vi .vl-table th.vl-table__icon-container {
        text-align: center;
    }

    .vl-table__header-title--sortable {
        text-decoration: none;

        &.vl-table__header-title__sort-icon {
            opacity: 0;
        }
    }

    .vl-table__header-title--sortable:hover,
    .vl-table__header-title--sortable:focus {
        text-decoration: underline;

        &.vl-table__header-title__sort-icon {
            opacity: 0.5;
        }
    }

    .vl-table__header-title--sortable-active .vl-table__header-title__sort-icon {
        opacity: 1;
    }

    .vl-table__body-title {
        max-width: 30rem;
    }

    .vl-table--alt {
        tr {
            th:first-child {
                border-right: 0.1rem #cbd2da solid;
            }

            th:not(:first-child) {
                padding: 0 1.2rem 1.2rem;
            }

            td:not(:first-child) {
                padding: 1.2rem;
            }
        }
    }

    .vl-table--double-spacing tr td,
    .vl-table--double-spacing tr th {
        padding: 1.2rem 3rem;
    }

    .vl-table--no-header tbody tr:first-child {
        border-top: 3px #cbd2da solid;
    }

    .vl-u-table-overflow {
        width: 100%;
        overflow-x: auto;

        &.vl-table {
            overflow: auto;
        }
    }

    .no-js [table-check-all] + span {
        display: none !important;
    }

    .vl-table--hover tbody tr {
        transition: background 0.2s ease-in-out;

        &:hover {
            background: #f3f5f6;
        }
    }

    .vl-table--matrix tr th:first-child {
        border-right: 0.2rem #cbd2da solid;
    }

    .vl-table--grid td,
    .vl-table--grid th {
        padding: 1.2rem;

        &:not(:first-child) {
            border-left: 0.1rem solid #cbd2da;
        }
    }

    .vl-table--zebra
        tbody
        tr:not(.vl-table__element--warning):not(.vl-table__element--error):not(.vl-table__element--success):nth-child(
            odd
        ) {
        background-color: #f3f5f6;

        &:hover {
            background-color: #edf0f2;
        }
    }

    .vl-table__actions--top {
        margin: 0 0 2rem;
    }

    .vl-table__actions--bottom {
        margin: 2rem 0 0;

        &.vl-table__actions__list {
            @media screen and (max-width: ${500}px) {
                margin: 0 0 1rem;
            }
        }
    }

    .vl-table__actions__list .vl-table__action:not(:last-child) {
        margin-right: 0.6rem;
    }

    .vl-table__action {
        display: inline-block;
        vertical-align: middle;
        margin-bottom: 0.6rem;
    }

    .vl-table__action__toggle {
        display: flex;
        align-items: center;
        background: none;
        font-family: 'Flanders Art Sans', sans-serif;
        font-size: 1.6rem;
        font-weight: 400;
        line-height: 1;
        color: #333332;
        border: 0.1rem #cbd2da solid;
        text-decoration: none;
        text-align: left;
        cursor: pointer;
        padding: 0.9rem 1.5rem 0.8rem;

        @media screen and (max-width: ${767}px) {
            font-size: 1.5rem;
        }
    }

    [disable='true'] .vl-table__action__toggle {
        color: #687483;
        cursor: default;
    }

    .vl-table__action__toggle__icon {
        font-size: 1.2rem;

        &:first-child {
            margin-right: 0.5rem;
        }

        &:last-child {
            margin-left: 0.5rem;
        }
    }

    @media screen and (max-width: ${500}px) {
        .vl-table__action__toggle--contract-xs span {
            display: none;
        }

        .vl-table__action__toggle--contract-xs .vl-vi::before {
            margin: 0;
        }
    }

    @media screen and (max-width: ${500}px) {
        .vl-table--collapsed-xs {
            position: relative;

            table,
            thead,
            tbody,
            th,
            td,
            tr {
                display: block;
            }

            thead tr {
                position: absolute;
                top: -9999px;
                left: -9999px;
            }

            td {
                border-bottom: 1px solid #cbd2da;
                position: relative;
                padding-left: 40%;
                white-space: normal;
                text-align: left;
            }

            td::before,
            th::before {
                content: attr(data-title);
                position: absolute;
                top: 10px;
                left: 10px;
                width: 35%;
                padding-right: 10px;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
                text-align: left;
                font-weight: 500;
            }
        }
    }

    @media screen and (max-width: ${767}px) {
        .vl-table--collapsed-s {
            position: relative;

            table,
            thead,
            tbody,
            th,
            td,
            tr {
                display: block;
            }

            thead tr {
                position: absolute;
                top: -9999px;
                left: -9999px;
            }

            td {
                border-bottom: 1px solid #cbd2da;
                position: relative;
                padding-left: 40%;
                white-space: normal;
                text-align: left;
            }

            td::before,
            th::before {
                content: attr(data-title);
                position: absolute;
                top: 10px;
                left: 10px;
                width: 35%;
                padding-right: 10px;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
                text-align: left;
                font-weight: 500;
            }
        }
    }

    @media screen and (max-width: ${1023}px) {
        .vl-table--collapsed-m {
            position: relative;

            table,
            thead,
            tbody,
            th,
            td,
            tr {
                display: block;
            }

            thead tr {
                position: absolute;
                top: -9999px;
                left: -9999px;
            }

            td {
                border-bottom: 1px solid #cbd2da;
                position: relative;
                padding-left: 40%;
                white-space: normal;
                text-align: left;
            }

            td::before,
            th::before {
                content: attr(data-title);
                position: absolute;
                top: 10px;
                left: 10px;
                width: 35%;
                padding-right: 10px;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
                text-align: left;
                font-weight: 500;
            }
        }
    }

    .vl-table--sticky {
        table-layout: auto;

        .vl-table__cell--sticky {
            position: sticky;
            left: 0;
            background-color: inherit;
            border: 0;
            z-index: 1;
        }

        thead .vl-table__cell--sticky {
            top: 0;
            z-index: 2;

            &::before {
                display: block;
                position: absolute;
                bottom: -3px;
                left: 0;
                right: 0;
                height: 3px;
                background-color: #cbd2da;
                content: '';
            }
        }

        tbody .vl-table__cell--sticky::before {
            display: block;
            position: absolute;
            bottom: 0;
            top: 0;
            right: -1px;
            width: 1px;
            background-color: #cbd2da;
            content: '';
        }

        th,
        td {
            min-width: 200px;
        }

        tr {
            background-color: #fff;
        }
    }

    .vl-table__sticky-wrapper {
        width: 100%;
        max-height: 75vh;
        overflow-x: auto;
        overflow-y: auto;
    }

    .vl-u-table-overflow {
        background: linear-gradient(to right, white, white, rgba(255, 255, 255, 0) 30px),
            radial-gradient(farthest-side at 0 50%, rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0)),
            linear-gradient(to left, white, white, rgba(255, 255, 255, 0) 30px),
            radial-gradient(farthest-side at 100% 50%, rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0)) 100%;
        background-color: white;
        background-repeat: no-repeat;
        background-attachment: local, scroll, local, scroll;
        background-size: 100% 100%, 15px 100%, 100% 100%, 15px 100%;
    }

    .vl-table__navigation {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: flex-end;
    }
`;var Hc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Uc=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Ur;xe([vt]);var yo=Ur=class extends Ie{constructor(){super(),this.generatedTabindex=!1,this.onBlur=()=>this.processTabindex(),this.hasWarnedMissingName=!1,this.table?.classList.add("vl-table")}static get properties(){return{hover:{type:Boolean,reflect:!0},matrix:{type:Boolean,reflect:!0},grid:{type:Boolean,reflect:!0},zebra:{type:Boolean,reflect:!0},fluxZebra:{type:Boolean,reflect:!0,attribute:"flux-zebra"},collapsedM:{type:Boolean,reflect:!0,attribute:"collapsed-m"},collapsedS:{type:Boolean,reflect:!0,attribute:"collapsed-s"},collapsedXs:{type:Boolean,reflect:!0,attribute:"collapsed-xs"}}}get table(){return this.querySelector("table")}get caption(){return this.querySelector("caption")}get headHeaderElements(){return Array.from(this.querySelectorAll("thead tr th"))}get bodyHeaderElements(){return Array.from(this.querySelectorAll("tbody tr th"))}get bodyRowElements(){return Array.from(this.querySelectorAll("tbody tr"))}connectedCallback(){super.connectedCallback(),this.processScopeAttributes(),this.processRowElements(),this.hasAttribute("role")||this.setAttribute("role","group"),this.resizeObserver=new ResizeObserver(()=>this.processTabindex()),this.observeSize(),this.addEventListener("blur",this.onBlur),this.observer=this.observeHeaderElements(()=>{this.processScopeAttributes(),this.processAccessibleName(),this.observeSize()})}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect(),this.resizeObserver?.disconnect(),this.removeEventListener("blur",this.onBlur)}updated(e){if(super.updated(e),!this.table)return;Object.entries({hover:"vl-table--hover",matrix:"vl-table--matrix",grid:"vl-table--grid",zebra:"vl-table--zebra",fluxZebra:"vl-table--flux-zebra",collapsedM:"vl-table--collapsed-m",collapsedS:"vl-table--collapsed-s",collapsedXs:"vl-table--collapsed-xs"}).forEach(([o,r])=>{this[o]?this.table.classList.add(r):this.table.classList.remove(r)}),this.processEvenOdd()}collapseDetails(e){this.showDetails(e,!1)}expandDetails(e){this.showDetails(e,!0)}toggleDetails(e){let t=this.detailsTableRowElements(e),o=t?t[0].style.display!=="none":!1;t?.forEach(r=>r.style.display=o?"none":"table-row"),this.showDetails(e,!o)}createRenderRoot(){return this}firstUpdated(e){super.firstUpdated(e);let t=this.shadowRoot||this.getRootNode();t instanceof ShadowRoot?t.adoptedStyleSheets=[...t.adoptedStyleSheets,Hr.styleSheet]:document.adoptedStyleSheets=[...document.adoptedStyleSheets,Hr.styleSheet],this.caption?.classList.add("vl-table__caption"),this.processAccessibleName()}processAccessibleName(){if(this.generatedLabelledby&&this.getAttribute("aria-labelledby")===this.generatedLabelledby&&this.removeAttribute("aria-labelledby"),this.fallbackLabel&&this.getAttribute("aria-label")===this.fallbackLabel&&this.removeAttribute("aria-label"),this.generatedLabelledby=void 0,this.fallbackLabel=void 0,this.hasAttribute("aria-label")||this.hasAttribute("aria-labelledby"))return;let e=this.caption?.textContent?.trim()?this.caption:null;if(e){e.id||(e.id=`vl-table-caption-${++Ur.captionIdCounter}`),this.generatedLabelledby=e.id,this.setAttribute("aria-labelledby",e.id);return}this.fallbackLabel="Naamloze tabel",this.setAttribute("aria-label",this.fallbackLabel),this.hasWarnedMissingName||(this.hasWarnedMissingName=!0,console.warn("vl-table: geef de tabel een toegankelijke naam via een <caption> of een aria-label op <vl-table>."))}observeSize(){this.resizeObserver?.disconnect(),this.resizeObserver?.observe(this),this.table&&this.resizeObserver?.observe(this.table)}processTabindex(){let e=this.generatedTabindex&&this.getAttribute("tabindex")==="0";if(this.hasAttribute("tabindex")&&!e){this.generatedTabindex=!1;return}this.scrollWidth>this.clientWidth||this.scrollHeight>this.clientHeight?(this.generatedTabindex=!0,this.setAttribute("tabindex","0")):this.matches(":focus")||(this.generatedTabindex=!1,this.removeAttribute("tabindex"))}detailsToggleButtonElement(e){return this.querySelector(`tbody tr td vl-button[id="details-toggle-${e}"]`)}detailsTableRowElements(e){return this.table?.querySelectorAll(`tbody tr[data-details-id="${e}"]`)}processScopeAttributes(){this.headHeaderElements.filter(e=>!e.hasAttribute("scope")).forEach(e=>e.setAttribute("scope","col")),this.bodyHeaderElements.filter(e=>!e.hasAttribute("scope")).forEach(e=>e.setAttribute("scope","row"))}expandCollapseTemplate(e){let t=document.createElement("vl-button");return t.id=`details-toggle-${e}`,t.setAttribute("type","button"),t.setAttribute("narrow",""),t.setAttribute("secondary",""),t.setAttribute("icon","arrow-down-fat"),t.setAttribute("aria-expanded","false"),t.setAttribute("label","Klap deze rij open"),t.addEventListener("vl-click",o=>{o.preventDefault(),this.toggleDetails(e)}),t}showDetails(e,t){let o=this.detailsTableRowElements(e),r=this.detailsToggleButtonElement(e);t?(o?.forEach(i=>i.style.removeProperty("display")),r?.setAttribute("aria-expanded","true"),r?.setAttribute("icon","arrow-up-fat")):(o?.forEach(i=>i.style.display="none"),r?.setAttribute("aria-expanded","false"),r?.setAttribute("icon","arrow-down-fat"))}processRowElements(){let e=this.bodyRowElements;e.forEach((t,o)=>{if(!this.isDataRow(t)){let r=t.getAttribute("data-details-id");t.style.display="none";let i=e[o-1];if(i.querySelectorAll("td[data-with-expand-details]").length===0&&r&&this.isDataRow(i)){let s=document.createElement("td"),b=this.expandCollapseTemplate(r);s.appendChild(b),i.appendChild(s)}if(t?.querySelectorAll("td")?.length===1){let s=i.querySelectorAll("td").length,b=t.querySelector("td");b&&(b.colSpan=s)}}})}processEvenOdd(){let e=this.bodyRowElements,t=0;e.forEach(o=>{this.isDataRow(o)&&t++,o.classList.add(t%2===0?"even":"odd")})}observeHeaderElements(e){let t=new MutationObserver(e);return t.observe(this,{childList:!0}),t}isDataRow(e){return!e.hasAttribute("data-details-id")}};yo.captionIdCounter=0;yo=Ur=Hc([P("vl-table"),Uc("design:paramtypes",[])],yo);var ia=c`
    .vl-typography {
        display: inline;
    }
`;var Wc=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},qc=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Wr,Ko=Wr=class extends ht{constructor(){let e=`
            <div id="content" class="vl-typography"></div>
        `,t=[yt.styleSheet,Qt.styleSheet,Go.styleSheet,Tr.styleSheet,ar.styleSheet,ia.styleSheet,Lr.styleSheet];super(e,t),this.onAnchorClick=o=>Rr(o,{updateHash:this.hasAttribute("update-url-hash")})}static get _observedAttributes(){return["parameters"]}static replaceTemplateParameters(e,t){return Object.keys(t).forEach(o=>e=e.replaceAll("${parameter."+o+"}",t[o])),e=e.replace(/\${parameter.\w+}/g,""),e}connectedCallback(){super.connectedCallback(),this._observer||(this._observer=this.__observeSlotElements(()=>this.__processSlotElements())),this.__processSlotElements(),this._shadow?.addEventListener("click",this.onAnchorClick),Gr()}disconnectedCallback(){this._observer?.disconnect(),this._observer=void 0,this._shadow?.removeEventListener("click",this.onAnchorClick)}_parametersChangedCallback(){this.__processSlotElements()}__processSlotElements(){this.__clearChildren();let e=this.getAttribute("parameters")?JSON.parse(this.getAttribute("parameters")):{},t=Wr.replaceTemplateParameters(this.innerHTML,e);this._element.insertAdjacentHTML("afterbegin",t)}__clearChildren(){for(;this._element.hasChildNodes();)this._element.firstChild.remove()}__observeSlotElements(e){let t=this,o=new MutationObserver(e);return o.observe(t,{attributes:!0,childList:!0,characterData:!0,subtree:!0}),o}};Ko=Wr=Wc([P("vl-typography"),qc("design:paramtypes",[])],Ko);var qr={SMALL:"small",MEDIUM:"medium",LARGE:"large"},en={DEFAULT:"default",ALT:"alt",WARNING:"warning",ERROR:"error",SUCCESS:"success"};var In=class{constructor(e){this.host=e,this.observer=new MutationObserver(t=>{t.some(o=>this.affectsSlots(o))&&this.host.requestUpdate()}),this.host.addController(this)}hostConnected(){this.observer.observe(this.host,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["slot"]})}hostDisconnected(){this.observer.disconnect()}affectsSlots(e){return e.type==="childList"?e.target===this.host:e.target.parentNode===this.host}};var la=c`
    :host {
        display: block;
    }

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    .info-tile {
        display: block;
        position: relative;
        padding: 1.7rem;
        border: 1px solid var(--vl-color--border-default);
    }

    .info-tile--m {
        padding: 2.5rem;
    }

    .info-tile--l {
        padding: 4.5rem;
    }

    .info-tile--full-height {
        height: 100%;
    }

    .info-tile--alt {
        border-color: var(--vl-color--border-default);
        background-color: var(--vl-color--background-subtle);

        .info-tile__icon--badge {
            background-color: var(--vl-color--white);
        }
    }

    .info-tile--error {
        border-color: var(--vl-color--error-border);
        background-color: var(--vl-color--error-bg);

        .info-tile__icon--badge {
            background-color: var(--vl-color--error);
            border-color: var(--vl-color--error);
            color: var(--vl-color--white);
        }
    }

    .info-tile--success {
        border-color: var(--vl-color--success-border);
        background-color: var(--vl-color--success-bg);

        .info-tile__icon--badge {
            background-color: var(--vl-color--success);
            border-color: var(--vl-color--success);
            color: var(--vl-color--white);
        }
    }

    .info-tile--warning {
        border-color: var(--vl-color--warning-border);
        background-color: var(--vl-color--warning-bg);

        .info-tile__icon--badge {
            background-color: var(--vl-color--warning);
            border-color: var(--vl-color--warning);
        }
    }

    :host([highlight]) .info-tile {
        box-shadow: inset 0 0.5rem 0 0 var(--vl-color--primary);
    }

    :host([highlight-left]) .info-tile {
        box-shadow: inset 0.5rem 0 0 0 var(--vl-color--primary);
    }

    .info-tile__header {
        display: flex;
        flex: 1;
        flex-direction: row;
        justify-content: flex-start;
    }

    .info-tile__badge {
        flex-shrink: 0;
        margin-right: 1.4rem;
    }

    .info-tile__header-wrapper {
        display: flex;
        flex: 1 1 auto;
        justify-content: space-between;
    }

    .info-tile__title {
        font-size: var(--vl-font-size);
        font-weight: 500;
        line-height: 1.25;
    }

    slot[name='title-label'] {
        display: inline-block;
        margin-left: var(--vl-spacing--medium);
    }

    .info-tile__subtitle {
        margin-top: 0.3rem;
        font-size: var(--vl-font-size--xsmall);
        line-height: 1.3;
        color: var(--vl-color--text-subtle);
    }

    .info-tile__content {
        flex: 1;
        font-size: var(--vl-font-size--small);
        color: var(--vl-color--text-default);
    }

    .info-tile__header + .info-tile__content {
        margin-top: var(--vl-spacing--xsmall);
    }

    .info-tile__footer {
        margin-top: var(--vl-spacing--small);
    }

    .info-tile__icon {
        display: flex;
        flex-wrap: wrap;
        place-content: center;
        width: 4.5rem;
        height: 4.5rem;
        font-size: var(--vl-font-size--large);

        &.info-tile__icon--badge {
            border: 1px solid var(--vl-info-tile-icon-border-color);
            border-radius: 50%;
            background-color: var(--vl-info-tile-icon-background-color);
            color: var(--vl-info-tile-icon-color);
        }
    }

    .info-tile--center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--vl-spacing--small);
        text-align: center;

        .info-tile__header {
            display: block;
        }

        .info-tile__header-wrapper {
            width: 100%;
        }

        .info-tile__badge {
            display: flex;
            flex-wrap: wrap;
            place-content: center;
            margin-right: 0;
            margin-bottom: 1.4rem;
        }

        & > * {
            margin-top: 0;
            margin-bottom: 0;
        }
    }

    .info-tile__clickable {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: none;
        background-color: transparent;
        cursor: pointer;

        &:focus-visible {
            ${J()};
        }
    }

    :host([clickable]) .info-tile__actions {
        z-index: var(--vl-z-layer--info-tile-menu);
    }

    .info-tile--toggleable {
        .info-tile__title-wrapper {
            flex: 1;
        }

        .info-tile__title {
            display: flex;
            align-items: center;
        }

        .info-tile__subtitle {
            margin-left: 2.2rem;
        }

        .info-tile__content {
            margin: 0;
        }

        &.info-tile--open .info-tile__content {
            margin-top: var(--vl-spacing--xsmall);
        }

        &.info-tile--open:not(.info-tile--center) .info-tile__content {
            margin-left: var(--vl-spacing--normal);
        }
    }

    .info-tile__trigger {
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
        flex: 0 1 auto;
        padding: 0;
        border: 0;
        border-radius: 0;
        background-color: transparent;
        appearance: none;
        font-family: inherit;
        font-size: inherit;
        font-weight: 500;
        line-height: inherit;
        text-align: left;
        text-decoration: none;
        word-break: break-word;
        color: var(--vl-color--action);
        cursor: pointer;

        &:hover,
        &:focus {
            text-decoration: underline;
        }

        &:hover {
            color: var(--vl-color--action-hover);
        }

        &:focus,
        &:active {
            color: var(--vl-color--action-active);
        }

        &:focus-visible {
            ${J()};
        }

        &:only-child {
            flex-grow: 1;
        }
    }

    .info-tile__toggle-icon {
        flex-shrink: 0;
        padding-right: 0.4rem;
        line-height: 1;
        color: inherit;

        &::part(icon)::before {
            transform: rotate(90deg);
            transition: transform 0.2s;
        }
    }

    .info-tile--open .info-tile__toggle-icon::part(icon)::before {
        transform: rotate(-90deg);
    }

    @media screen and (max-width: ${767}px) {
        .info-tile {
            padding: var(--vl-spacing--xsmall);
        }

        .info-tile--m,
        .info-tile--l {
            padding: var(--vl-spacing--normal);
        }

        .info-tile__title {
            font-size: 1.5rem;
        }

        .info-tile__content {
            font-size: 1.5rem;
        }

        .info-tile--toggleable .info-tile__subtitle {
            margin-left: var(--vl-spacing--normal);
        }

        .info-tile__toggle-icon {
            font-size: var(--vl-font-size--small);
        }
    }
`;var $e={open:!1,toggleable:!1,clickable:!1,clickableLabel:"",center:!1,fullHeight:!1,size:"",icon:"",iconAsBadge:!1,type:"",headingLevel:"",highlight:!1,highlightLeft:!1};var Oe=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ye=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},aa={[qr.MEDIUM]:"info-tile--m",[qr.LARGE]:"info-tile--l"},sa={[en.ERROR]:"info-tile--error",[en.WARNING]:"info-tile--warning",[en.SUCCESS]:"info-tile--success",[en.ALT]:"info-tile--alt"},Xc=["badge","trigger","subtitle","title-label","actions"],Ce=class extends j{constructor(){super(...arguments),this.open=$e.open,this.toggleable=$e.toggleable,this.clickable=$e.clickable,this.clickableLabel=$e.clickableLabel,this.center=$e.center,this.fullHeight=$e.fullHeight,this.size=$e.size,this.icon=$e.icon,this.iconAsBadge=$e.iconAsBadge,this.type=$e.type,this.headingLevel=$e.headingLevel,this.highlight=$e.highlight,this.highlightLeft=$e.highlightLeft,this.accordion=new wo(this,{isToggleable:()=>this.toggleable}),this.slots=new In(this),this.heading=new Ut(this,"3")}static get styles(){return[te,la]}show(){this.accordion.show()}hide(){this.accordion.hide()}toggle(){this.accordion.toggle()}willUpdate(e){super.willUpdate(e),(e.has("clickable")||e.has("clickableLabel"))&&this.clickable&&(this.clickableLabel||console.warn("vl-info-tile-next: clickable-label is vereist."))}firstUpdated(e){super.firstUpdated(e),this.toggleable&&!this.hasSlot("trigger")&&console.warn("vl-info-tile-next: een toggleable info tile zonder trigger slot krijgt geen toggle-knop. Geef de titel mee via de trigger slot.")}render(){let e=this.accordion.isExpanded,t={"info-tile":!0,[aa[this.size]??""]:!!aa[this.size],[sa[this.type]??""]:!!sa[this.type],"info-tile--center":this.center,"info-tile--full-height":this.fullHeight,"info-tile--toggleable":this.toggleable,"info-tile--open":this.toggleable&&e};return m`
            <div part=${this.toggleable&&e?"base expanded":"base"} class=${Z(t)}>
                ${this.clickable?m`<button
                          class="info-tile__clickable"
                          aria-label=${B(this.clickableLabel||void 0)}
                          @click=${this.handleClick}
                      ></button>`:k}
                ${this.renderHeader(e)}
                <div
                    id="content"
                    part="content"
                    class="info-tile__content"
                    hidden=${B(this.accordion.contentHidden)}
                    @beforematch=${this.accordion.handleBeforeMatch}
                >
                    <slot name="content"></slot>
                </div>
                ${this.hasSlot("footer")?m`<div part="footer" class="info-tile__footer">
                          <slot name="footer"></slot>
                      </div>`:k}
            </div>
        `}handleClick(){this.dispatchEvent(new CustomEvent("vl-click-info-tile",{bubbles:!0,composed:!0}))}renderHeader(e){return!this.icon&&!Xc.some(t=>this.hasSlot(t))?k:m`
            <div part="header" class="info-tile__header">
                <div class="info-tile__badge" ?hidden=${!this.icon&&!this.hasSlot("badge")}>
                    <slot name="badge"></slot>
                    ${this.renderIcon()}
                </div>
                <div class="info-tile__header-wrapper">
                    <div class="info-tile__title-wrapper">
                        ${this.renderTitle(e)}
                        ${this.hasSlot("subtitle")?m`<p part="subtitle" class="info-tile__subtitle">
                                  <slot name="subtitle"></slot>
                              </p>`:k}
                    </div>
                    <div part="actions" class="info-tile__actions">
                        <slot name="actions"></slot>
                    </div>
                </div>
            </div>
        `}renderIcon(){return this.icon?m`
            <div part="icon" class=${Z({"info-tile__icon":!0,"info-tile__icon--badge":this.iconAsBadge})}>
                <vl-icon icon=${this.icon} aria-hidden="true"></vl-icon>
            </div>
        `:k}renderTrigger(e){return m`
            <button
                id="trigger"
                part="trigger"
                class="info-tile__trigger"
                aria-expanded=${String(e)}
                aria-controls="content"
                @click=${()=>this.toggle()}
            >
                <vl-icon class="info-tile__toggle-icon" icon="arrow-right-fat" aria-hidden="true"></vl-icon>
                <slot name="trigger"></slot>
            </button>
        `}renderTitle(e){if(!this.hasSlot("trigger"))return k;let t=m`${this.toggleable?this.renderTrigger(e):m`<slot name="trigger"></slot>`}${this.hasSlot("title-label")?m`<slot name="title-label"></slot>`:k}`,o=this.heading.tag;return gn`<${o} class="info-tile__title">${t}</${o}>`}hasSlot(e){return kt(this,e).length>0}};xe([Ve]);Oe([F({type:Boolean,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"open",void 0);Oe([F({type:Boolean,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"toggleable",void 0);Oe([F({type:Boolean,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"clickable",void 0);Oe([F({type:String,reflect:!0,attribute:"clickable-label"}),Ye("design:type",Object)],Ce.prototype,"clickableLabel",void 0);Oe([F({type:Boolean,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"center",void 0);Oe([F({type:Boolean,reflect:!0,attribute:"full-height"}),Ye("design:type",Object)],Ce.prototype,"fullHeight",void 0);Oe([F({type:String,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"size",void 0);Oe([F({type:String,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"icon",void 0);Oe([F({type:Boolean,reflect:!0,attribute:"icon-as-badge"}),Ye("design:type",Object)],Ce.prototype,"iconAsBadge",void 0);Oe([F({type:String,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"type",void 0);Oe([F(jo),Ye("design:type",Object)],Ce.prototype,"headingLevel",void 0);Oe([F({type:Boolean,reflect:!0}),Ye("design:type",Object)],Ce.prototype,"highlight",void 0);Oe([F({type:Boolean,reflect:!0,attribute:"highlight-left"}),Ye("design:type",Object)],Ce.prototype,"highlightLeft",void 0);Ce=Oe([P("vl-info-tile-next")],Ce);var Xr=c`
    color: var(--vl-color--text);
    position: relative;
    font-weight: 500;
`,Jr=c`
    content: '';
    height: 90%;
    display: block;
    position: absolute;
    left: -12px;
    top: 1px;
    bottom: 0;
    width: 3px;
    background-color: var(--vl-color--action-400);
`,fa=c`
    flex-shrink: 0;
    width: 2.4rem;
    height: 2.4rem;
    margin: 0;

    &::part(button) {
        padding: 0;
        min-height: unset;
        width: 2.4rem;
        height: 2.4rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.3rem;

        .vl-icon {
            transition: transform 0.1s ease-in-out;
        }
    }

    &.showing-children::part(button) .vl-icon {
        transform: rotate(90deg);
    }
`,va=c`
    display: flex;
    align-items: center;
    gap: 0;
    margin: 13px 0;

    vl-link {
        flex: 1;
        display: block;
        width: auto;
        margin: 0;
        padding-right: var(--vl-spacing--xxsmall);
    }

    a {
        flex: 1;
        display: block;
        width: auto;
        margin: 0;
        padding-right: var(--vl-spacing--xxsmall);
    }
`,da=c`
    vl-side-navigation-next {
        a.active {
            ${Xr}

            &::before {
                ${Jr}
            }
        }

        vl-link.active {
            position: relative;
            display: inline-block;

            &::before {
                ${Jr}
            }
        }

        vl-link.active::part(link) {
            ${Xr}
        }

        &[multi-active] a.active::before,
        &[multi-active] vl-link.active::before {
            display: none;
        }

        /* Match auto-generated nav link text-decoration and font-weight for custom TOC */
        a {
            text-decoration: none;
            font-weight: 500;

            &:hover {
                text-decoration: underline;
            }

            &:focus {
                text-decoration: underline;
                ${J()}
            }
        }

        vl-link::part(link) {
            text-decoration: none;
            font-weight: 500;

            &:hover {
                text-decoration: underline;
            }

            &:focus {
                text-decoration: underline;
                ${J()}
            }
        }

        /* Custom TOC styles for slotted content */
        ul {
            list-style: none;
            padding: 0;
            margin: 0;

            ul {
                display: block;
                padding: 0 0 0.15rem var(--vl-spacing--normal);

                &[hidden] {
                    display: none;
                }
            }
        }

        li {
            margin: 0;
            padding: 0;
        }

        .nav-item-wrapper {
            ${va}

            vl-button.toggle-button {
                ${fa}
            }
        }

        /* ensure nested lists don't have the wrapper margin */
        li ul .nav-item-wrapper {
            margin: 0;
        }
    }

    vl-side-navigation-next[child-spacing="medium"] {
        ul ul {
            padding-bottom: 0;
        }

        li ul li {
            margin: var(--vl-side-navigation--child-spacing-margin) 0;

            /* reset: li provides the spacing, not the nested .nav-item-wrapper */
            .nav-item-wrapper {
                margin: 0;
            }
        }
    }

    /* ---- Sections-mode (vl-side-navigation-section-next) ---- */

    vl-side-navigation-next vl-side-navigation-section-next {
        display: block;

        /* Verticale ruimte tussen secties; eerste sectie heeft geen top-margin. */
        & + vl-side-navigation-section-next {
            margin-top: var(--vl-spacing--medium);
        }
    }

    /* Auto-sectie container is een lichte wrapper; geen extra layout/margin nodig. */
    vl-side-navigation-next .vl-side-navigation-section-next__list {
        display: block;
    }

    vl-side-navigation-next .vl-side-navigation-section-next__title {
        display: block;
        margin-bottom: var(--vl-spacing--normal);
        font-size: var(--vl-font-size--small);
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--vl-color--text-subtle);
        font-weight: 500;
    }

    /* Native button styling voor gegenereerde auto-sectie toggle (matcht shadow-nav). */
    vl-side-navigation-next vl-side-navigation-section-next button.toggle-button {
        flex-shrink: 0;
        width: 2.4rem;
        height: 2.4rem;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0;
        border-radius: 0.3rem;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--vl-color--action-400);
        font-family: inherit;

        &:hover {
            background-color: transparent;
            color: var(--vl-color--text);
            text-decoration: none;
        }

        &:focus {
            ${J()}
            background-color: transparent;
        }

        vl-icon {
            transition: transform 0.1s ease-in-out;

            &.showing-children {
                transform: rotate(90deg);
            }
        }
    }
`,ca=c`
    :host {
        position: static;
        display: contents;
    }

    table-of-contents {
        position: fixed;
        top: initial;
        left: 0;
        bottom: 0;
        min-height: 10rem;
        max-height: calc(100vh - 15rem);
        background: #fff;
        box-shadow: 0 0 2.1rem rgba(0, 0, 0, 0.3);
        width: -webkit-fill-available;
        margin: var(--vl-spacing--small);
        padding: var(--vl-spacing--small) var(--vl-spacing--medium);
    }

    nav {
        font-size: 1.6rem;
    }

    #close-button {
        display: block;
        position: absolute;
        top: 0;
        right: 50%;
        transform: translate(50%, -50%);

        &::part(button) {
            border-radius: 5rem;
        }
    }

    #show-toc-button:not([hidden]) {
        display: block;
        position: fixed;
        bottom: var(--vl-spacing--large);
        right: 0;

        &::part(button) {
            padding: var(--vl-spacing--xsmall) 0 var(--vl-spacing--xsmall) var(--vl-spacing--xsmall);
            border-radius: 5rem 0 0 5rem;
        }
    }

    [hidden] {
        display: none;
    }
`,pa=c`
    :host {
        display: block;
        align-self: start;
        position: sticky;
        top: var(--vl-side-navigation-top, 50px);
        z-index: 1000;
    }

    :host {
        @media screen and (max-width: ${767}px) {
            ${ca}
        }
    }

    :host([compact]) {
        ${ca} @media screen and (width > ${767}px) {
            table-of-contents {
                min-width: 320px;
                width: fit-content;
                max-width: 90vw;
                left: unset;
                right: 0;
                overflow-y: unset;
            }
        }
    }

    table-of-contents {
        height: fit-content;
        max-height: 90vh;
        padding: 0 var(--vl-spacing--small);
        font-family: 'Flanders Art Sans', sans-serif;
        background-color: var(--vl-color--white);
    }

    @media screen and (width > ${767}px) {
        table-of-contents {
            overflow-y: auto;
        }
    }

    .navigation-title {
        margin-bottom: var(--vl-spacing--normal);
        font-size: var(--vl-font-size--small);
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--vl-color--text-subtle);
        font-weight: 500;
    }

    nav {
        position: relative;
        background-color: var(--vl-color--white);
        padding: var(--vl-spacing--small);
        overflow-y: auto;
        font-size: var(--vl-font-size--small);

        a,
        button {
            display: block;
            font-weight: 500;
            margin: 13px 0;
            text-decoration: none;
            position: relative;
            padding: 0;
            background: none;
            border: none;
            cursor: pointer;
            font-family: inherit;
            font-size: inherit;
            text-align: left;
            width: 100%;

            &:hover {
                text-decoration: underline;
                background-color: transparent;
            }

            &:focus {
                text-decoration: underline;
                background-color: transparent;
                ${J()}
            }

            &.active {
                ${Xr}
                background-color: transparent;
                border-left: none;

                &::before {
                    ${Jr}
                }
            }
        }

        ul {
            list-style: none;
            padding: 0;
            margin: 0;

            ul {
                display: block;
                padding: 0 0 0.15rem var(--vl-spacing--normal);

                &[hidden] {
                    display: none;
                }

                a,
                button {
                    margin: 0;
                }
            }
        }

        li {
            margin: 0;
            padding: 0;

            .nav-item-wrapper {
                display: flex;
                align-items: center;
                gap: 0;
                margin: 13px 0;

                a {
                    flex: 1;
                    display: block;
                    width: auto;
                    margin: 0 var(--vl-spacing--xxsmall) 0 0;
                    padding-right: var(--vl-spacing--xxsmall);
                }

                button.toggle-button {
                    flex-shrink: 0;
                    width: 2.4rem;
                    height: 2.4rem;
                    padding: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0;
                    border-radius: 0.3rem;
                    color: var(--vl-color--action-400);

                    &:hover {
                        background-color: transparent;
                        color: var(--vl-color--text);
                        text-decoration: none;
                    }

                    &:focus {
                        ${J()}
                        background-color: transparent;
                    }

                    vl-icon {
                        transition: transform 0.1s ease-in-out;

                        &.showing-children {
                            transform: rotate(90deg);
                        }
                    }
                }
            }

            /* ensure nested lists don't have the wrapper margin */

            ul li .nav-item-wrapper {
                margin: 0;
            }
        }

        @media screen and (max-width: ${767}px) {
            max-height: 60vh;
        }
    }

    /* The continuous active-indicator line, positioned by the component over the run of active items.
       Hidden until the component measures the active range and sets top/height. */
    nav .active-indicator-line {
        position: absolute;
        left: calc(var(--vl-spacing--small) - 12px);
        width: 3px;
        background-color: var(--vl-color--action-400);
        pointer-events: none;
        display: none;
    }

    nav .active-indicator-line-extras {
        display: contents;
    }

    /* Multi-active replaces the stepped per-item bars with the far-left line. */
    :host([multi-active]) nav a.active::before,
    :host([multi-active]) nav button.active::before {
        display: none;
    }

    :host([child-spacing="medium"]) nav {
        ul ul {
            padding-bottom: 0;

            a,
            button {
                margin: var(--vl-side-navigation--child-spacing-margin) 0;
            }
        }

        li ul li .nav-item-wrapper {
            margin: var(--vl-side-navigation--child-spacing-margin) 0;

            /* reset: wrapper provides the spacing, not the individual a/button */
            a,
            button {
                margin: 0;
            }
        }
    }

    #close-button,
    #show-toc-button {
        display: none;
    }

    @media screen and (width > ${767}px) {
        :host {
            order: 1;

            /* Firefox standard properties */
            scrollbar-width: thin;
            scrollbar-color: var(--vl-color--grey-200) transparent;

            /* Webkit browsers (Chrome, Safari, Edge) */

            &::-webkit-scrollbar {
                width: 16px;
                height: 20px;

                &-thumb {
                    height: 8px;
                    border: 6px solid rgba(0, 0, 0, 0);
                    border-radius: 7px;
                    background-clip: padding-box;
                    background-color: var(--vl-color--grey-200);
                }

                &-button {
                    display: none;
                    width: 0;
                    height: 0;
                }

                &-corner {
                    background-color: transparent;
                }
            }
        }
    }
`;var En=(n,{selector:e="vl-title, h1, h2, h3, h4, h5, h6",minLevel:t=1,maxLevel:o=6,maxDepth:r,excludeSelectors:i})=>{if(!n)return{elements:[],headings:[]};let l=Math.max(1,Math.min(6,Number(t)||1)),s=Math.max(1,Math.min(6,Number(o)||6)),T=Yt(n,e,r,0,i).filter(Y=>{if(!(Y instanceof HTMLElement))return!1;let re=Y.getRootNode();return!(re instanceof ShadowRoot&&re.host&&re.host.tagName.toLowerCase()==="vl-title")}).map(Y=>({element:Y,level:ef(Y)})).filter(({level:Y})=>Y!==null&&Y>=l&&Y<=s),G=new Map;T.forEach(({element:Y,level:re})=>{let he=Jc(Y),ae=Y.getAttribute("id")?.trim()??"";ae&&(G.has(ae)||G.set(ae,{element:Y,level:re,text:he,id:ae}))});let q=Array.from(G.values());return Kc(q),{elements:q.map(({element:Y})=>Y),headings:q}},Jc=n=>ei(n),Kr=n=>(n??"").replace(/\s+/g," ").trim(),ei=(n,e=new Set)=>{if(e.has(n))return"";if(e.add(n),n.nodeType===Node.TEXT_NODE)return Kr(n.textContent);if(!(n instanceof Element||n instanceof ShadowRoot))return"";let t=[];if(n instanceof Element&&n.shadowRoot){let r=ei(n.shadowRoot,e);return Kr(r)}return(n instanceof HTMLSlotElement?n.assignedNodes({flatten:!0}):Array.from(n.childNodes)).forEach(r=>{let i=ei(r,e);i&&t.push(i)}),Kr(t.join(" "))};function Kc(n){n.sort((e,t)=>{let o=e.element.compareDocumentPosition(t.element);if(o&Node.DOCUMENT_POSITION_DISCONNECTED){let r=e.element.getBoundingClientRect(),i=t.element.getBoundingClientRect();return r.top-i.top}return o&Node.DOCUMENT_POSITION_FOLLOWING?-1:o&Node.DOCUMENT_POSITION_PRECEDING?1:0})}var ef=n=>{let e=n.tagName.toLowerCase(),t=e.match(/^h([1-6])$/);if(t)return parseInt(t[1],10);if(e==="vl-title"){let r=n.getAttribute("type"),i=n.type,s=(r||i||"h1").toLowerCase().match(/^h([1-6])$/);if(s)return parseInt(s[1],10)}let o=n.getAttribute("aria-level");if(o){let r=parseInt(o,10);if(!Number.isNaN(r))return r}return null},ha=(n,e)=>{let t=n.querySelectorAll("slot");for(let o of Array.from(t))if(o instanceof HTMLSlotElement){let r=o.assignedElements({flatten:!0});for(let i of r){if("querySelector"in i){let l=i.querySelector(e);if(l)return l}if(i.matches&&i.matches(e))return i}}return null},An=(n,e,t)=>{if(n&&e){let o=n.querySelector?.(e);if(o)return o;if(n!==document){let r=ha(n,e);if(r)return r}return console.warn(`[vl-side-navigation-next] selector "${e}" not found within headingRoot. Using headingRoot as-is. Headings will be scanned from the entire headingRoot scope.`),n}if(n)return n;if(e){let o=t.querySelector(e);return o||(console.warn(`[vl-side-navigation-next] selector "${e}" not found in fallbackRoot. Using fallbackRoot as-is.`),t)}return t},ua=n=>{let e=[];return n.forEach(t=>{[...t.querySelectorAll('a[href^="#"], vl-link[href^="#"]')].forEach(r=>{let i=r.getAttribute("href");if(i){let l=i.substring(1);l&&!e.includes(l)&&e.push(l)}})}),e},tn=(n,e,t)=>{let o=`#${CSS.escape(n)}`,r=e.querySelector(o);if(r)return r;if(e instanceof Element||e instanceof ShadowRoot){let l=ha(e,o);if(l instanceof HTMLElement)return l}let i=Yt(document,o,t);return i.length>0&&i[0]instanceof HTMLElement?i[0]:null};function ti(n,e,t){let o=ua(n);return o.length===0?[]:o.map(r=>tn(r,e,t)).filter(r=>r!==null)}function ma(n,e="smooth",t=document,o){let i=n.currentTarget.getAttribute("href");if(!i||!i.startsWith("#"))return;let l=i.substring(1);if(!l)return;let s=tn(l,t,o);s&&(n.preventDefault(),history.pushState(null,"",i),Vt(s,{behavior:e}))}function oi(n,e="smooth",t=document,o,r){let i=r?{signal:r}:void 0;n.forEach(l=>{l.querySelectorAll('a[href^="#"], vl-link[href^="#"]').forEach(b=>{if(b.tagName.toLowerCase()==="vl-link"){let M=b.shadowRoot?.querySelector("a");M&&M.addEventListener("click",T=>ma(T,e,t,o),i)}else b.addEventListener("click",M=>ma(M,e,t,o),i)})})}function ni(n){n.forEach(e=>{e.querySelectorAll("li > ul").forEach(r=>{r.setAttribute("hidden","")}),e.querySelectorAll(".toggle-button").forEach(r=>{r.setAttribute("aria-expanded","false"),r.setAttribute("aria-label","Uitklappen"),r.classList.remove("showing-children")})})}function ri(n,e){n.forEach(t=>{t.querySelectorAll('a[href^="#"], vl-link[href^="#"]').forEach(r=>{let i=r.getAttribute("href");if(i){let l=i.substring(1);e.has(l)?(r.classList.add("active"),r.setAttribute("aria-current","location")):(r.classList.remove("active"),r.removeAttribute("aria-current"))}})})}function tf(n,e){for(let t of n){let o=t.querySelectorAll('a[href^="#"], vl-link[href^="#"]');for(let r of Array.from(o)){let i=r.getAttribute("href");if(i&&i.substring(1)===e)return r}}return null}function of(n){let e=new Set,t=n.closest("li");for(;t;){let o=t.parentElement;if(o&&o.tagName==="UL")e.add(o),t=o.parentElement?.closest("li")??null;else break}return e}function ii(n,e){let t=new Set;for(let o of e){let r=tf(n,o);if(!r)continue;for(let s of of(r))t.add(s);let l=r.closest("li")?.querySelector(":scope > ul");l&&t.add(l)}for(let o of n)o.querySelectorAll("li > ul").forEach(i=>{let l=t.has(i),s=typeof document<"u"&&document.activeElement?i.contains(document.activeElement):!1,b=l||s;b?i.removeAttribute("hidden"):i.setAttribute("hidden","");let T=i.parentElement?.querySelector(":scope > .nav-item-wrapper > .toggle-button");T&&(T.setAttribute("aria-expanded",String(b)),T.setAttribute("aria-label",b?"Inklappen":"Uitklappen"),b?T.classList.add("showing-children"):T.classList.remove("showing-children"))})}var zn=(n,e={scroll:{},state:{},callbacks:{}})=>{let t="headings"in n?to(n.headings):n;return t.length>0?ba(t,e):m``},to=n=>{let e=[],t=[];return n.forEach(o=>{let r={item:o,children:[]};for(;t.length>0&&o.level<=t[t.length-1].item.level;)t.pop();t.length===0?e.push(r):t[t.length-1].children.push(r),t.push(r)}),e},ba=(n,e,t,o)=>n.length?m`
        <ul id=${t??k} ?hidden=${o??!1}>
            ${n.map(r=>nf(r,e))}
        </ul>
    `:m``,nf=(n,e)=>{let{activeHeadingIds:t,expandedHeadingIds:o}=e.state,{onActiveHeadingChange:r}=e.callbacks,{scrollRoot:i,scrollBehavior:l}=e.scroll,s=t?.has(n.item.id)??!1,b=n.children.length>0,M=b&&Fn(n.children,t),T=o?.has(n.item.id)??!1,G=o?.has(`-${n.item.id}`)??!1,q=T||(s||M)&&!G,Y=n.item.text||n.item.id,re=_e=>{_e.preventDefault();let Be=n.item.element??tn(n.item.id,i??document,e.scroll.maxDepth);Be&&Vt(Be,{behavior:l??"smooth"})},he=_e=>{_e.preventDefault(),_e.stopPropagation(),r?.(n.item.id,!0)},ae=m`<a
        href=${`#${n.item.id}`}
        class=${s?"active":""}
        aria-current=${s?"location":k}
        @click=${re}
    >
        ${Y}
    </a>`,Ze=b?`toc-section-${n.item.id}`:void 0,Le=b?m`<button
              type="button"
              class="toggle-button"
              aria-expanded=${q?"true":"false"}
              aria-controls=${Ze||k}
              aria-label=${q?"Inklappen":"Uitklappen"}
              @click=${he}
          >
              <vl-icon
                  icon="arrow-right-fat"
                  class=${q?"showing-children":""}
              ></vl-icon>
          </button>`:k;return m`
        <li>
            <div class="nav-item-wrapper">${ae}${Le}</div>
            ${b?ba(n.children,e,Ze,!q):k}
        </li>
    `},Fn=(n,e)=>{if(!e||e.size===0)return!1;for(let t of n)if(e.has(t.item.id)||t.children.length>0&&Fn(t.children,e))return!0;return!1},li=(n,e,t,o)=>{let r=new Set(n),i=r.has(e),l=r.has(`-${e}`),s=si(t,e),b=o.has(e),M=s?Fn(s.children,o):!1,T=b||M;return i?(r.delete(e),T&&r.add(`-${e}`)):l?(r.delete(`-${e}`),r.add(e)):T?r.add(`-${e}`):r.add(e),r},ai=(n,e,t)=>{let o=Array.from(n).filter(r=>{if(!r.startsWith("-"))return!0;let i=r.substring(1),l=si(e,i),s=t.has(i),b=l?Fn(l.children,t):!1;return s||b});return o.length===n.size?n:new Set(o)},si=(n,e)=>{for(let t of n){if(t.item.id===e)return t;if(t.children.length>0){let o=si(t.children,e);if(o)return o}}return null};var Dt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},oo=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Xe=class extends j{constructor(){super(...arguments),this.type="custom"}createRenderRoot(){return this}};Dt([F({type:String,reflect:!0}),oo("design:type",String)],Xe.prototype,"type",void 0);Dt([F({type:String,attribute:"section-title"}),oo("design:type",String)],Xe.prototype,"sectionTitle",void 0);Dt([F({type:Number,attribute:"min-level"}),oo("design:type",Number)],Xe.prototype,"minLevel",void 0);Dt([F({type:Number,attribute:"max-level"}),oo("design:type",Number)],Xe.prototype,"maxLevel",void 0);Dt([F({type:String,attribute:"heading-root-selector"}),oo("design:type",String)],Xe.prototype,"headingRootSelector",void 0);Dt([F({type:Number,attribute:"max-depth"}),oo("design:type",Number)],Xe.prototype,"maxDepth",void 0);Dt([F({type:String,attribute:"exclude-selectors"}),oo("design:type",String)],Xe.prototype,"excludeSelectors",void 0);Xe=Dt([P("vl-side-navigation-section-next")],Xe);function ci(n){return n.length===0?"auto":n.some(no)?"sections":"custom"}function no(n){return n.tagName.toLowerCase()==="vl-side-navigation-section-next"}var ga=0,xa="vl-side-navigation-section-next__title";function fi(n){return n.querySelector(`:scope > .${xa}`)}function vi(n){let e=n.sectionTitle?.trim(),t=fi(n);return e?(t||(t=document.createElement("span"),t.classList.add(xa),n.prepend(t)),t.textContent!==e&&(t.textContent=e),t):(t?.remove(),null)}function wa(n,e="vl-side-nav-section-title"){let t=n.getAttribute("id");return t||(ga+=1,t=`${e}-${ga}`,n.setAttribute("id",t)),t}function ya(n){let e=vi(n);if(!e)return;let t=n.querySelector("ul");t&&t.setAttribute("aria-labelledby",wa(e))}function di(n,e){let t=n.headingRootSelector||e.headingRootSelector;return{rootElement:An(e.headingRoot,t,e.fallbackRoot),minLevel:n.minLevel??e.minLevel,maxLevel:n.maxLevel??e.maxLevel,maxDepth:n.maxDepth??e.maxDepth,excludeSelectors:n.excludeSelectors??e.excludeSelectors}}function pi(n){let e=n.querySelector(":scope > .vl-side-navigation-section-next__list");if(e)return e;e=document.createElement("div"),e.classList.add("vl-side-navigation-section-next__list");let t=fi(n);return t&&t.parentElement===n?t.after(e):n.appendChild(e),e}function _a(n,e){let t=di(n,e);return En(t.rootElement,{minLevel:t.minLevel,maxLevel:t.maxLevel,maxDepth:t.maxDepth,excludeSelectors:t.excludeSelectors})}function hi(n,e,t){let o=pi(n),r=to(e),i=zn(r,t);mn(i,o);let l=fi(n),s=o.querySelector(":scope > ul");l&&s&&s.setAttribute("aria-labelledby",wa(l))}function ka(n){if(n.length<2)return;let e=new Map;for(let t of n)for(let o of t.result.headings){let r=e.get(o.id);if(r&&r!==t.section){console.warn(`[vl-side-navigation-next] heading id "${o.id}" wordt geobserveerd door meerdere auto-secties. Stel per auto-sectie een eigen heading-root-selector in om overlap te vermijden.`);return}e.set(o.id,t.section)}}var ye=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},ke=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},ro;xe([vt,Ve,dt,Jt,Xe]);var ne=ro=class extends j{constructor(){super(...arguments),this.compact=!1,this.childSpacing="small",this.headingElements=[],this.minLevel=2,this.maxLevel=3,this.isTableOfContentsHidden=!1,this.navigationTitle="Op deze pagina",this.multiActive=!1,this.activeHeadingId="",this.activeHeadingIds=new Set,this.tocTemplate=m``,this.hasCustomToc=!1,this.expandedHeadingIds=new Set,this.isMobileView=!1,this.mode="auto",this.autoSectionScans=[],this.headingObserverMap=new Map,this.isTableOfContentsInitialized=!1,this.mediaQueryHandler=e=>this.handleMediaQueryChange(e),this.previousTocEffectivelyHidden=!1,this.closeSideNavigation=()=>{this.isTableOfContentsHidden=!0,this.updateComplete.then(()=>{this.shadowRoot?.querySelector("#show-toc-button")?.shadowRoot?.querySelector("button")?.focus()})},this.showSideNavigation=()=>{this.isTableOfContentsHidden=!1,this.updateComplete.then(()=>{this.shadowRoot?.querySelector("#side-navigation-toc")?.focus()})}}static get styles(){return[te,pa,At()]}firstUpdated(){this.setupMediaQueryListener(),this.setupNavResizeObserver();let t=this.shadowRoot?.querySelector("slot")?.assignedElements()??[];this.mode=ci(t),this.mode==="sections"?(this.initializeSections(t),t.some(r=>no(r)&&r.type==="auto")&&(this.sectionsRescanRafHandle=requestAnimationFrame(()=>{if(this.sectionsRescanRafHandle=void 0,this.mode!=="sections")return;let r=this.shadowRoot?.querySelector("slot");this.refreshSections(r?.assignedElements()??[])}))):this.mode==="custom"?this.initializeCustomToc(t):this.closest?.("vl-side-navigation-layout-next")?(this.buildTableOfContents(),this.setupIntersectionObserver()):requestAnimationFrame(()=>{this.isTableOfContentsInitialized||(this.buildTableOfContents(),this.setupIntersectionObserver())})}updated(e){if(this.mode==="sections"&&(e.has("headingRoot")||e.has("minLevel")||e.has("maxLevel")||e.has("headingRootSelector")||e.has("maxDepth")||e.has("excludeSelectors"))){let r=this.shadowRoot?.querySelector("slot")?.assignedElements()??[];this.refreshSections(r);return}if(e.has("headingRoot")&&this.hasCustomToc){let r=this.shadowRoot?.querySelector("slot")?.assignedElements()??[];r.length>0&&this.headingRoot&&this.extractHeadingIdsFromManualToc(r);return}if(e.has("headingRoot")&&!this.isTableOfContentsInitialized){let o=this.shadowRoot?.querySelector("slot");if(o){let r=o.assignedElements();r.length>0&&this.headingRoot?this.extractHeadingIdsFromManualToc(r):this.refreshTableOfContents()}else this.refreshTableOfContents()}(e.has("minLevel")||e.has("maxLevel")||e.has("headingRootSelector")||e.has("excludeSelectors"))&&this.isTableOfContentsInitialized&&this.refreshTableOfContents(),(e.has("activeHeadingIds")||e.has("expandedHeadingIds")||e.has("multiActive")||e.has("isMobileView")||e.has("isTableOfContentsHidden")||e.has("tocTemplate"))&&this.updateComplete.then(()=>this.updateActiveIndicatorLine());let t=this.isTocEffectivelyHidden;if(t&&!this.previousTocEffectivelyHidden&&this.updateComplete.then(()=>this.handleTocVisibilityFocusRecovery()),this.previousTocEffectivelyHidden=t,(e.has("expandedHeadingIds")||e.has("activeHeadingId")||e.has("activeHeadingIds"))&&this.isFocusInsideNav()){let o=this.getDeepActiveElement();if(o&&(o.offsetParent===null||o.hasAttribute("hidden")||o.getAttribute("aria-hidden")==="true")){let i=o;this.updateComplete.then(()=>this.moveFocusToLogicalNeighbor(i))}}}connectedCallback(){super.connectedCallback(),this.isTableOfContentsInitialized&&!this.intersectionObserver&&this.setupIntersectionObserver(),this.setupMediaQueryListener(),this.updateComplete.then(()=>{this.setupFocusRecoveryObserver(),this.setupNavResizeObserver()})}disconnectedCallback(){super.disconnectedCallback(),this.sectionsRescanRafHandle!==void 0&&(cancelAnimationFrame(this.sectionsRescanRafHandle),this.sectionsRescanRafHandle=void 0),this.cleanupIntersectionObserver(),this.cleanupMediaQueryListener(),this.cleanupFocusRecoveryObserver(),this.cleanupCustomTocLinkHandlers(),this.cleanupNavResizeObserver()}setupNavResizeObserver(){if(this.navResizeObserver||typeof ResizeObserver>"u")return;let e=this.shadowRoot?.querySelector("nav");e&&(this.navResizeObserver=new ResizeObserver(()=>this.updateActiveIndicatorLine()),this.navResizeObserver.observe(e))}cleanupNavResizeObserver(){this.navResizeObserver?.disconnect(),this.navResizeObserver=void 0}setupMediaQueryListener(){this.mediaQueryList||(this.mediaQueryList=window.matchMedia(`(min-width: ${768}px)`),this.isMobileView=!this.mediaQueryList.matches,this.mediaQueryList.addEventListener("change",this.mediaQueryHandler))}cleanupMediaQueryListener(){this.mediaQueryList&&(this.mediaQueryList.removeEventListener("change",this.mediaQueryHandler),this.mediaQueryList=void 0)}cleanupCustomTocLinkHandlers(){this.customTocAbortController?.abort(),this.customTocAbortController=void 0}handleTocVisibilityFocusRecovery(){if(!this.isTocEffectivelyHidden||!this.isFocusInsideNav())return;this.shadowRoot?.querySelector("#show-toc-button")?.shadowRoot?.querySelector("button")?.focus()}getFocusableElementsInNav(){let e=this.shadowRoot?.querySelector("nav");if(!e)return[];let t=[],o=e.querySelector("slot");if(o&&o instanceof HTMLSlotElement){let i=o.assignedElements({flatten:!0});for(let l of i)this.collectFocusablesInTreeOrder(l,t)}return e.querySelectorAll("a[href], button").forEach(i=>{i instanceof HTMLElement&&t.push(i)}),t}collectFocusablesInTreeOrder(e,t){e instanceof HTMLElement&&(e.matches?.("a[href]")||e.matches?.("button"))&&t.push(e);let o=[];e instanceof HTMLSlotElement?o.push(...e.assignedElements({flatten:!0})):e.shadowRoot&&o.push(...Array.from(e.shadowRoot.children)),o.push(...Array.from(e.children));for(let r of o)this.collectFocusablesInTreeOrder(r,t)}getDeepActiveElement(){if(typeof document>"u")return null;let e=document.activeElement;for(;e&&e.shadowRoot&&e.shadowRoot.activeElement;)e=e.shadowRoot.activeElement;return e}isFocusInsideNav(){let e=this.shadowRoot?.querySelector("nav");if(!e)return!1;let t=this.getDeepActiveElement();if(!t)return!1;if(e.contains(t))return!0;let o=e.querySelector("slot");return(o instanceof HTMLSlotElement?o.assignedElements({flatten:!0}):[]).some(i=>i===t||i.contains(t))}moveFocusToLogicalNeighbor(e){let t=this.getFocusableElementsInNav(),o=t.filter(i=>i.offsetParent!==null&&!i.hasAttribute("hidden")&&i.getAttribute("aria-hidden")!=="true");if(o.length===0){this.shadowRoot?.querySelector("#show-toc-button")?.shadowRoot?.querySelector("button")?.focus();return}let r=i=>{i.tagName.toLowerCase()==="vl-link"?i.shadowRoot?.querySelector("a")?.focus():i.focus()};if(this.activeHeadingId){let i=o.find(l=>(l.getAttribute("href")||l.closest("vl-link")?.getAttribute("href"))===`#${this.activeHeadingId}`);if(i){r(i);return}}if(e){let i=t.indexOf(e);if(i!==-1){let l=t.slice(0,i).reverse().find(b=>o.includes(b));if(l){r(l);return}let s=t.slice(i+1).find(b=>o.includes(b));if(s){r(s);return}}}r(o[0])}setupFocusRecoveryObserver(){if(this.focusRecoveryMutationObserver)return;let e=()=>{if(this.isFocusInsideNav()){let o=this.getDeepActiveElement();this.lastFocusedNavElement=o?new WeakRef(o):void 0}};this.shadowRoot?.addEventListener("focusin",e),this.addEventListener("focusin",e),this.focusRecoveryMutationObserver=new MutationObserver(o=>{if(typeof document>"u"||this.getDeepActiveElement()!==document.body)return;let i=this.lastFocusedNavElement?.deref();if(!i)return;o.some(s=>Array.from(s.removedNodes).some(b=>b===i||b.contains(i)))&&(this.lastFocusedNavElement=void 0,this.moveFocusToLogicalNeighbor(i))});let t=this.shadowRoot?.querySelector("nav");t&&this.focusRecoveryMutationObserver.observe(t,{childList:!0,subtree:!0}),this.focusRecoveryMutationObserver.observe(this,{childList:!0,subtree:!0})}cleanupFocusRecoveryObserver(){this.focusRecoveryMutationObserver&&(this.focusRecoveryMutationObserver.disconnect(),this.focusRecoveryMutationObserver=void 0)}handleMediaQueryChange(e){this.isMobileView=!e.matches,e.matches&&this.isTableOfContentsHidden&&!this.compact&&(this.isTableOfContentsHidden=!1)}get isTocEffectivelyHidden(){return(this.compact||this.isMobileView)&&this.isTableOfContentsHidden}get effectiveScrollBehavior(){return typeof window>"u"?"smooth":window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}setupIntersectionObserver(){this.cleanupIntersectionObserver();let e={root:null,rootMargin:this.multiActive?"0px":"0px 0px -70% 0px",threshold:0};this.intersectionObserver=new IntersectionObserver(t=>this.handleIntersection(t),e),this.headingElements.forEach(t=>{let o=t.getAttribute("id");o&&(this.headingObserverMap.set(o,t),this.intersectionObserver?.observe(t))})}handleIntersection(e){if(this.multiActive){this.updateActiveSections();return}let t=e.filter(o=>o.isIntersecting);if(t.length>0){let r=t.reduce((i,l)=>l.boundingClientRect.top<i.boundingClientRect.top?l:i).target.getAttribute("id");r&&r!==this.activeHeadingId&&(this.activeHeadingId=r,this.activeHeadingIds=new Set([r]),this.updateActiveLinks())}}updateActiveSections(){if(typeof window>"u")return;let e=window.innerHeight||document.documentElement.clientHeight,t=this.headingElements.map(r=>({id:r.getAttribute("id")??"",top:r.getBoundingClientRect().top})).filter(r=>r.id).sort((r,i)=>r.top-i.top),o=new Set;t.forEach((r,i)=>{let l=r.top,s=i+1<t.length?t[i+1].top:1/0;l<e&&s>0&&o.add(r.id)}),!this.areSameIds(o,this.activeHeadingIds)&&(this.activeHeadingId=t.find(r=>o.has(r.id))?.id??"",this.activeHeadingIds=o,this.updateActiveLinks())}areSameIds(e,t){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}updateActiveLinks(){this.mode==="sections"?this.updateSectionsActiveStates():this.hasCustomToc?this.updateManualTocActiveStates():this.updateTableOfContents();let e=this.headingElements.map(t=>t.getAttribute("id")).filter(t=>!!t&&this.activeHeadingIds.has(t));this.dispatchEvent(new CustomEvent("active-heading-changed",{detail:{activeHeadingId:this.activeHeadingId,activeHeadingIds:e},bubbles:!0}))}updateActiveIndicatorLine(){let e=this.shadowRoot?.querySelector("nav"),t=e?.querySelector(".active-indicator-line"),o=e?.querySelector(".active-indicator-line-extras");if(!e||!t||!o)return;if(o.replaceChildren(),!this.multiActive||this.activeHeadingIds.size===0||this.isTocEffectivelyHidden){t.style.display="none";return}let r=e.getBoundingClientRect(),i=this.getActiveLinkRuns().map(l=>{let s=l.map(T=>T.getBoundingClientRect()).filter(T=>T.height>0);if(s.length===0)return null;let b=Math.min(...s.map(T=>T.top)),M=Math.max(...s.map(T=>T.bottom));return{top:b-r.top+e.scrollTop,height:M-b}}).filter(l=>l!==null);if(i.length===0){t.style.display="none";return}this.positionIndicatorSegment(t,i[0]);for(let l of i.slice(1)){let s=document.createElement("div");s.className="active-indicator-line",s.setAttribute("aria-hidden","true"),this.positionIndicatorSegment(s,l),o.appendChild(s)}}positionIndicatorSegment(e,t){e.style.top=`${t.top}px`,e.style.height=`${t.height}px`,e.style.display="block"}getActiveLinkRuns(){return this.getNavSectionRoots().map(e=>Array.from(e.querySelectorAll("a.active, vl-link.active"))).filter(e=>e.length>0)}getNavSectionRoots(){if(this.hasCustomToc)return this.shadowRoot?.querySelector("slot")?.assignedElements()??[];let e=this.shadowRoot?.querySelector("nav");return e?[e]:[]}cleanupIntersectionObserver(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=void 0),this.headingObserverMap.clear()}updateObservedElements(e){this.headingElements=e,this.setupIntersectionObserver()}render(){let e=this.compact||this.isMobileView;return m`
            <table-of-contents
                id="side-navigation-toc"
                part="toc"
                role=${e?"dialog":"region"}
                aria-modal=${e?"true":k}
                aria-labelledby="side-navigation-title"
                ?hidden=${this.isTocEffectivelyHidden}
                tabindex="-1"
            >
                <span id="side-navigation-title" class="navigation-title">${this.navigationTitle}</span>
                <vl-button
                    icon="cross"
                    id="close-button"
                    label="sluit inhoudstafel navigatie"
                    aria-controls="side-navigation-toc"
                    @vl-click=${this.closeSideNavigation}
                ></vl-button>
                <nav aria-label="inhoudstafel navigatie">
                    <div class="active-indicator-line" aria-hidden="true"></div>
                    <div class="active-indicator-line-extras" aria-hidden="true"></div>
                    <slot @slotchange=${this.handleTocSlotChange}></slot>
                    ${this.hasCustomToc?k:this.tocTemplate||k}
                </nav>
            </table-of-contents>
            <vl-button
                ?hidden=${!this.isTocEffectivelyHidden}
                icon="drawer-down"
                id="show-toc-button"
                label="toon inhoudstafel navigatie"
                aria-controls="side-navigation-toc"
                aria-expanded=${this.isTocEffectivelyHidden?"false":"true"}
                @vl-click=${this.showSideNavigation}
            ></vl-button>
        `}handleTocSlotChange(e){this.sectionsRescanRafHandle!==void 0&&(cancelAnimationFrame(this.sectionsRescanRafHandle),this.sectionsRescanRafHandle=void 0);let o=e.target.assignedElements(),r=this.mode;this.mode=ci(o),this.mode==="sections"?this.initializeSections(o):(r==="sections"&&this.cleanupSectionsState(),this.mode==="custom"?this.initializeCustomToc(o):(this.hasCustomToc=!1,this.refreshTableOfContents()))}initializeCustomToc(e){this.hasCustomToc=!0,this.extractHeadingIdsFromManualToc(e),this.adoptLightDomStyles(),ni(e);let t=this.headingRoot??this.getRootNode();this.cleanupCustomTocLinkHandlers(),this.customTocAbortController=new AbortController,oi(e,this.effectiveScrollBehavior,t,this.maxDepth,this.customTocAbortController.signal),this.setupIntersectionObserver()}adoptLightDomStyles(){ro.lightDomStyleSheet||(ro.lightDomStyleSheet=new CSSStyleSheet,ro.lightDomStyleSheet.replaceSync(da.toString())),document.adoptedStyleSheets.includes(ro.lightDomStyleSheet)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,ro.lightDomStyleSheet])}extractHeadingIdsFromManualToc(e){let t=this.headingRoot??this.getRootNode(),o=ti(e,t,this.maxDepth);o.length>0&&(this.headingElements=o,this.setupIntersectionObserver())}updateManualTocActiveStates(){let e=this.shadowRoot?.querySelector("slot");if(!e)return;let t=e.assignedElements();ri(t,this.activeHeadingIds),ii(t,this.activeHeadingIds)}initializeSections(e){this.hasCustomToc=!0,this.adoptLightDomStyles(),this.refreshSections(e)}refreshSections(e){this.autoSectionScans=[];let t=e.filter(r=>!no(r)||r.type!=="auto");ni(t);let o=this.headingRoot??this.getRootNode();this.cleanupCustomTocLinkHandlers(),this.customTocAbortController=new AbortController,oi(t,this.effectiveScrollBehavior,o,this.maxDepth,this.customTocAbortController.signal);for(let r of e)no(r)&&(vi(r),r.type==="auto"&&this.scanAndRenderAutoSection(r),ya(r));ka(this.autoSectionScans),this.headingElements=this.collectAllSectionHeadingElements(e),this.setupIntersectionObserver()}scanAndRenderAutoSection(e){let t=this.getParentScanConfig(),o=_a(e,t),r=this.buildSectionRenderConfig(e,t);hi(e,o.headings,r),this.autoSectionScans.push({section:e,result:o})}buildSectionRenderConfig(e,t){let o=di(e,t);return{scroll:{scrollRoot:o.rootElement,scrollBehavior:this.effectiveScrollBehavior,maxDepth:o.maxDepth},state:{activeHeadingIds:this.activeHeadingIds,expandedHeadingIds:this.expandedHeadingIds},callbacks:{onActiveHeadingChange:(r,i)=>this.handleAutoSectionToggle(r,i)}}}handleAutoSectionToggle(e,t){if(!t)return;let o=this.autoSectionScans.flatMap(i=>i.result.headings),r=to(o);this.expandedHeadingIds=li(this.expandedHeadingIds,e,r,this.activeHeadingIds),this.rerenderAutoSections()}updateSectionsActiveStates(){let e=this.shadowRoot?.querySelector("slot");if(!e)return;let t=e.assignedElements().filter(o=>!no(o)||o.type!=="auto");ri(t,this.activeHeadingIds),ii(t,this.activeHeadingIds),this.rerenderAutoSections()}rerenderAutoSections(){let e=to(this.autoSectionScans.flatMap(o=>o.result.headings));this.expandedHeadingIds=ai(this.expandedHeadingIds,e,this.activeHeadingIds);let t=this.getParentScanConfig();for(let o of this.autoSectionScans){let r=this.buildSectionRenderConfig(o.section,t);hi(o.section,o.result.headings,r)}}collectAllSectionHeadingElements(e){let t=new Set,o=[];for(let s of this.autoSectionScans)for(let b of s.result.elements)t.has(b)||(t.add(b),o.push(b));let r=this.headingRoot??this.getRootNode(),i=e.filter(s=>!no(s)||s.type!=="auto"),l=ti(i,r,this.maxDepth);for(let s of l)t.has(s)||(t.add(s),o.push(s));return o}getParentScanConfig(){return{minLevel:this.minLevel,maxLevel:this.maxLevel,headingRoot:this.headingRoot,headingRootSelector:this.headingRootSelector,maxDepth:this.maxDepth,excludeSelectors:this.excludeSelectors,fallbackRoot:this.getRootNode()}}cleanupSectionsState(){for(let e of this.autoSectionScans)pi(e.section).replaceChildren();this.autoSectionScans=[]}get tableOfContents(){return this.shadowRoot?.querySelector("table-of-contents")}buildTableOfContents(){let e=An(this.headingRoot,this.headingRootSelector,this.getRootNode());this.tableOfContentsStructure=En(e,{minLevel:this.minLevel,maxLevel:this.maxLevel,maxDepth:this.maxDepth,excludeSelectors:this.excludeSelectors}),this.headingElements=this.tableOfContentsStructure.elements,this.updateObservedElements(this.headingElements),this.updateTableOfContents(),this.isTableOfContentsInitialized=!0}updateTableOfContents(){if(!this.tableOfContentsStructure)return;let e=this.headingRoot??this.getRootNode(),t=to(this.tableOfContentsStructure.headings);this.expandedHeadingIds=ai(this.expandedHeadingIds,t,this.activeHeadingIds),this.tocTemplate=zn(t,{scroll:{scrollRoot:e,scrollBehavior:this.effectiveScrollBehavior,maxDepth:this.maxDepth},state:{activeHeadingIds:this.activeHeadingIds,expandedHeadingIds:this.expandedHeadingIds},callbacks:{onActiveHeadingChange:(o,r)=>{r&&this.tableOfContentsStructure&&(this.expandedHeadingIds=li(this.expandedHeadingIds,o,t,this.activeHeadingIds),this.updateTableOfContents())}}})}refreshTableOfContents(){this.tableOfContentsStructure=void 0,this.isTableOfContentsInitialized=!1,this.buildTableOfContents()}};ye([F({type:Boolean,reflect:!0}),ke("design:type",Object)],ne.prototype,"compact",void 0);ye([F({type:String,reflect:!0,attribute:"child-spacing"}),ke("design:type",Object)],ne.prototype,"childSpacing",void 0);ye([F({type:Array}),ke("design:type",Array)],ne.prototype,"headingElements",void 0);ye([F({attribute:!1}),ke("design:type",Object)],ne.prototype,"headingRoot",void 0);ye([F({type:String,attribute:"heading-root-selector"}),ke("design:type",String)],ne.prototype,"headingRootSelector",void 0);ye([F({type:Number,attribute:"min-level"}),ke("design:type",Object)],ne.prototype,"minLevel",void 0);ye([F({type:Number,attribute:"max-level"}),ke("design:type",Object)],ne.prototype,"maxLevel",void 0);ye([F({type:Boolean,attribute:"closed",reflect:!0}),ke("design:type",Object)],ne.prototype,"isTableOfContentsHidden",void 0);ye([F({type:Number,attribute:"max-depth"}),ke("design:type",Number)],ne.prototype,"maxDepth",void 0);ye([F({type:String,attribute:"exclude-selectors"}),ke("design:type",String)],ne.prototype,"excludeSelectors",void 0);ye([F({type:String,attribute:"navigation-title"}),ke("design:type",Object)],ne.prototype,"navigationTitle",void 0);ye([F({type:Boolean,reflect:!0,attribute:"multi-active"}),ke("design:type",Object)],ne.prototype,"multiActive",void 0);ye([zt(),ke("design:type",String)],ne.prototype,"activeHeadingId",void 0);ye([zt(),ke("design:type",Set)],ne.prototype,"activeHeadingIds",void 0);ye([zt(),ke("design:type",Object)],ne.prototype,"tocTemplate",void 0);ye([zt(),ke("design:type",Object)],ne.prototype,"hasCustomToc",void 0);ye([zt(),ke("design:type",Set)],ne.prototype,"expandedHeadingIds",void 0);ye([zt(),ke("design:type",Object)],ne.prototype,"isMobileView",void 0);ye([zt(),ke("design:type",String)],ne.prototype,"mode",void 0);ne=ro=ye([P("vl-side-navigation-next")],ne);var nt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},pt=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)};xe([ne]);var Ne=class extends j{constructor(){super(...arguments),this.compact=!1,this.contentBlock=!1,this.childSpacing="small",this.multiActive=!1}static get styles(){return[wt,Pt,Bt,c`
                @media screen and (width > ${767}px) {
                    navigation-part {
                        order: 1;
                    }
                }
                :host([compact]) {
                    navigation-part {
                        order: 0;
                    }
                }
            `]}render(){let e=m`
            <navigation-part class="${Z(this.getNavigationClasses())}">
                <slot name="navigation" @slotchange=${this.handleNavigationSlotChange}></slot>
            </navigation-part>
        `,t=m`
            <content-part class="${Z(this.getContentClasses())}">
                <slot name="content" @slotchange=${this.handleContentSlotChange}></slot>
            </content-part>
        `;return m`
            <layout-container class="${Z(this.getLayoutContainerClasses())}">
                ${m`${e}${t}`}
            </layout-container>
        `}firstUpdated(){this.initializeNavigation(),requestAnimationFrame(()=>{this.refreshNavigationTableOfContents()})}updated(e){(e.has("compact")||e.has("headingRootSelector")||e.has("maxDepth")||e.has("maxLevel")||e.has("minLevel")||e.has("navigationTitle")||e.has("excludeSelectors")||e.has("childSpacing")||e.has("multiActive"))&&this.updateNavigationComponents()}handleNavigationSlotChange(){this.updateNavigationComponents()}handleContentSlotChange(){this.updateNavigationComponents(),requestAnimationFrame(()=>{this.refreshNavigationTableOfContents()})}initializeNavigation(){let e=this.shadowRoot?.querySelector('slot[name="navigation"]');if(!e)return;if(e.assignedElements().length===0){let o=document.createElement("vl-side-navigation-next");o.setAttribute("slot","navigation"),this.compact&&o.setAttribute("compact","");let r=this.shadowRoot?.querySelector("content-part");r&&o instanceof ne&&(o.headingRoot=r),this.headingRootSelector&&o.setAttribute("heading-root-selector",this.headingRootSelector),this.maxDepth!==void 0&&o.setAttribute("max-depth",String(this.maxDepth)),this.minLevel!==void 0&&o.setAttribute("min-level",String(this.minLevel)),this.maxLevel!==void 0&&o.setAttribute("max-level",String(this.maxLevel)),this.navigationTitle!==void 0&&this.navigationTitle!==""&&o.setAttribute("navigation-title",this.navigationTitle),this.excludeSelectors!==void 0&&this.excludeSelectors!==""&&o.setAttribute("exclude-selectors",this.excludeSelectors),o.setAttribute("child-spacing",this.childSpacing),this.multiActive&&o.setAttribute("multi-active",""),this.appendChild(o)}else this.updateNavigationComponents()}updateNavigationComponents(){let e=this.shadowRoot?.querySelector("content-part");kt(this,"navigation").forEach(t=>{t instanceof ne&&(this.compact?t.setAttribute("compact",""):t.removeAttribute("compact"),e&&(t.headingRoot=e),this.headingRootSelector?t.setAttribute("heading-root-selector",this.headingRootSelector):t.removeAttribute("heading-root-selector"),this.maxDepth!==void 0?t.setAttribute("max-depth",String(this.maxDepth)):t.removeAttribute("max-depth"),this.minLevel!==void 0?t.setAttribute("min-level",String(this.minLevel)):t.removeAttribute("min-level"),this.maxLevel!==void 0?t.setAttribute("max-level",String(this.maxLevel)):t.removeAttribute("max-level"),this.navigationTitle!==void 0&&this.navigationTitle!==""?t.setAttribute("navigation-title",this.navigationTitle):t.removeAttribute("navigation-title"),this.excludeSelectors!==void 0&&this.excludeSelectors!==""?t.setAttribute("exclude-selectors",this.excludeSelectors):t.removeAttribute("exclude-selectors"),t.setAttribute("child-spacing",this.childSpacing),this.multiActive?t.setAttribute("multi-active",""):t.removeAttribute("multi-active"))})}refreshNavigationTableOfContents(){kt(this,"navigation").forEach(e=>{e instanceof ne&&e.refreshTableOfContents()})}getNavigationClasses(){return{"vl-column":!0,"vl-column--3":!this.compact,"vl-column--12":this.compact,"vl-column--start-10":!this.compact,"vl-column--m-3":!this.compact,"vl-column--s-12":!0,"vl-column--s-start-1":!this.compact}}getContentClasses(){return{"vl-column":!0,"vl-column--8":!this.compact,"vl-column--12":this.compact,"vl-column--m-9":!this.compact,"vl-column--s-12":!0}}getLayoutContainerClasses(){return{"vl-grid":!0,"vl-content-block":this.contentBlock}}};nt([F({type:Boolean,attribute:"compact"}),pt("design:type",Object)],Ne.prototype,"compact",void 0);nt([F({type:String,attribute:"heading-root-selector"}),pt("design:type",String)],Ne.prototype,"headingRootSelector",void 0);nt([F({type:Boolean,attribute:"content-block"}),pt("design:type",Object)],Ne.prototype,"contentBlock",void 0);nt([F({type:Number,attribute:"min-level"}),pt("design:type",Number)],Ne.prototype,"minLevel",void 0);nt([F({type:Number,attribute:"max-level"}),pt("design:type",Number)],Ne.prototype,"maxLevel",void 0);nt([F({type:Number,attribute:"max-depth"}),pt("design:type",Number)],Ne.prototype,"maxDepth",void 0);nt([F({type:String,attribute:"navigation-title"}),pt("design:type",String)],Ne.prototype,"navigationTitle",void 0);nt([F({type:String,attribute:"exclude-selectors"}),pt("design:type",String)],Ne.prototype,"excludeSelectors",void 0);nt([F({type:String,attribute:"child-spacing"}),pt("design:type",Object)],Ne.prototype,"childSpacing",void 0);nt([F({type:Boolean,attribute:"multi-active"}),pt("design:type",Object)],Ne.prototype,"multiActive",void 0);Ne=nt([P("vl-side-navigation-layout-next")],Ne);function io(n,e,t){return n?e(n):t?.(n)}var Dn=(n=!1)=>c`
    :host {
        --vl-tab--padding-inline: 1.3rem;
    }

    ${n?c`
            :host > a, 
            :host > a:visited
    `:c`
              :host,
              :host(:visited)
    `} {
        color: var(--vl-color--text-action);
        cursor: pointer;
        display: block;
        font-size: var(--vl-font-size--small);
        font-weight: 500;
        padding: 1.1rem var(--vl-tab--padding-inline) 1.2rem;
        position: relative;
        text-decoration: none;

        &::after {
            background-color: transparent;
            bottom: -1px;
            content: '';
            display: block;
            height: 0.3rem;
            left: var(--vl-tab--padding-inline);
            position: absolute;
            width: calc(100% - 2 * var(--vl-tab--padding-inline));
            transition: background-color 0.2s ease-out;
        }
    }

    ${n?c`
        :host([selected]) > a,
        :host(:hover) > a,
        :host(:focus) > a,
        :host(:active) > a
    `:c`
        :host([selected]),
        :host(:hover),
        :host(:focus),
        :host(:active)
    `} {
        &::after {
            background-color: var(--vl-color--text-default);
        }
    }

    ${n?c`
        :host([selected]) > a
    `:c`
              :host([selected])
          `} {
        color: var(--vl-color--text-default);
    }

    ${n?c`
        :host(:hover) > a
    `:c`
            :host(:hover)
    `} {
        color: var(--vl-color--hover-text-action);
    }

    ${n?c`
        :host(:focus) > a
    `:c`
              :host(:focus)
    `} {
        ${J()};
    }

    ${n?c`
              :host:has(a) {
                  padding: 0;
                  &::after {
                      display: none;
                  }
              }

              :host(:focus):has(a) {
                  outline: none;
              }
          `:c``}
`;var on=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Nn=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)};xe([Ve]);var He=class extends j{constructor(){super(...arguments),this.href="",this.external=!1,this.selected=!1,this.onClick=()=>{this.dispatchEvent(new CustomEvent("vl-tab-link-click",{detail:{tab:this},bubbles:!0,composed:!0}))}}static get styles(){return[Dn(!0)]}select(){this.selected=!0,this.updateComplete.then(()=>this.anchor?.click())}connectedCallback(){super.connectedCallback(),this.hasAttribute("href")||console.warn('vl-tab-link-next: Attribuut "href" is verplicht')}render(){return m`<a
            href="${this.href}"
            target="${B(this.external?"_blank":void 0)}"
            rel="${B(this.external?"nofollow noopener noreferrer":void 0)}"
            aria-current="${B(this.selected?"page":void 0)}"
            @click=${this.onClick}
            ><slot></slot>${io(!!this.external,()=>m` <vl-icon icon="external" label="(opent in een nieuw venster)"></vl-icon> `)}</a
        >`}};on([F({type:String,reflect:!0,attribute:"href"}),Nn("design:type",Object)],He.prototype,"href",void 0);on([F({type:Boolean,reflect:!0,attribute:"external"}),Nn("design:type",Object)],He.prototype,"external",void 0);on([F({type:Boolean,reflect:!0,attribute:"selected"}),Nn("design:type",Object)],He.prototype,"selected",void 0);on([Gl("a"),Nn("design:type",HTMLAnchorElement)],He.prototype,"anchor",void 0);He=on([P("vl-tab-link-next")],He);var Sa=c`
    :host {
        display: block;
        margin-top: var(--vl-spacing--medium);
    }

    :host([hidden]) {
        display: none;
    }

    :host(:focus-visible) {
        ${J()};
    }
`;var Ma=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},rf=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},Nt=class extends j{constructor(){super(...arguments),this.hidden=!0}static get styles(){return[Sa]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tabpanel"),this.syncTabIndex(),this.hasAttribute("id")||console.warn('vl-tab-panel-next: Attribuut "id" is verplicht')}updated(e){super.updated(e),e.has("hidden")&&this.syncTabIndex()}syncTabIndex(){this.hidden?this.removeAttribute("tabindex"):this.setAttribute("tabindex","0")}render(){return m`<slot></slot>`}};Ma([F({type:Boolean,reflect:!0}),rf("design:type",Object)],Nt.prototype,"hidden",void 0);Nt=Ma([P("vl-tab-panel-next")],Nt);var ui=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ca=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)},rt=class extends j{constructor(){super(...arguments),this.panel="",this.selected=!1,this.dispatchClick=()=>{this.dispatchEvent(new CustomEvent("vl-tab-click",{detail:{tab:this},bubbles:!0,composed:!0}))},this.onKeyDown=e=>{e.key.toLowerCase()==="enter"&&this.dispatchClick()},this.onKeyUp=e=>{e.key.toLowerCase()===" "&&this.dispatchClick()}}static get styles(){return[Dn()]}select(){this.selected=!0,this.setAttribute("aria-selected","true"),this.setAttribute("tabindex","0"),this.dispatchClick()}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tab"),this.setAttribute("tabindex",this.selected?"0":"-1"),this.setAttribute("aria-controls",this.panel),this.setAttribute("aria-selected",this.selected?"true":"false"),this.hasAttribute("panel")||console.warn('vl-tab-next: Attribuut "panel" is verplicht'),this.hasAttribute("id")||console.warn('vl-tab-next: Attribuut "id" is verplicht'),this.addEventListener("click",this.dispatchClick),this.addEventListener("keydown",this.onKeyDown),this.addEventListener("keyup",this.onKeyUp)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.dispatchClick),this.removeEventListener("keydown",this.onKeyDown),this.removeEventListener("keyup",this.onKeyUp)}attributeChangedCallback(e,t,o){switch(super.attributeChangedCallback(e,t,o),e){case"selected":if(t===o)return;let r=o==="true"||o==="";this.setAttribute("aria-selected",r?"true":"false"),this.setAttribute("tabindex",r?"0":"-1");break;default:break}}render(){return m`<slot></slot>`}};ui([F({type:String,reflect:!0,attribute:"panel"}),Ca("design:type",Object)],rt.prototype,"panel",void 0);ui([F({type:Boolean,reflect:!0,attribute:"selected"}),Ca("design:type",Object)],rt.prototype,"selected",void 0);rt=ui([P("vl-tab-next")],rt);var La=Wt(class extends Et{constructor(n){if(super(n),n.type!==ot.PROPERTY&&n.type!==ot.ATTRIBUTE&&n.type!==ot.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!_n(n))throw Error("`live` bindings can only contain a single expression")}render(n){return n}update(n,[e]){if(e===je||e===k)return e;let t=n.element,o=n.name;if(n.type===ot.PROPERTY){if(e===t[o])return je}else if(n.type===ot.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(o))return je}else if(n.type===ot.ATTRIBUTE&&t.getAttribute(o)===e+"")return je;return Zl(n),e}});var Je={id:"",name:"",label:"",required:!1,disabled:!1,error:!1,success:!1,blurValidation:!1,describedby:""};var oe=function(n,e,t,o){if(t==="a"&&!o)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!o:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?o:t==="a"?o.call(n):o?o.value:e.get(n)},Se=function(n,e,t,o,r){if(o==="m")throw new TypeError("Private method is not writable");if(o==="a"&&!r)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot write private member to an object whose class did not declare it");return o==="a"?r.call(n,t):r?r.value=t:e.set(n,t),t};function Ta(n){var e,t,o,r,i,l,s,b,M,T,G,q,Y,re,he,ae,Ze,Le,_e;class Be extends n{constructor(...Q){var H,se,ve;super(...Q),e.add(this),this.internals=this.attachInternals(),t.set(this,!1),o.set(this,!1),r.set(this,!1),i.set(this,void 0),l.set(this,void 0),s.set(this,!0),M.set(this,""),T.set(this,()=>{Se(this,r,!0,"f"),Se(this,t,!0,"f"),oe(this,e,"m",ae).call(this)}),G.set(this,()=>{Se(this,t,!1,"f"),oe(this,e,"m",Ze).call(this,this.shouldFormValueUpdate()?oe(this,M,"f"):""),!this.validity.valid&&oe(this,r,"f")&&Se(this,o,!0,"f");let Me=oe(this,e,"m",ae).call(this);this.validationMessageCallback&&this.validationMessageCallback(Me?this.internals.validationMessage:"")}),q.set(this,()=>{var Me;oe(this,s,"f")&&this.validationTarget&&(this.internals.setValidity(this.validity,this.validationMessage,this.validationTarget),Se(this,s,!1,"f")),Se(this,r,!0,"f"),Se(this,o,!0,"f"),oe(this,e,"m",ae).call(this),(Me=this===null||this===void 0?void 0:this.validationMessageCallback)===null||Me===void 0||Me.call(this,this.showError?this.internals.validationMessage:"")}),Y.set(this,void 0),re.set(this,!1),he.set(this,Promise.resolve()),(H=this.addEventListener)===null||H===void 0||H.call(this,"focus",oe(this,T,"f")),(se=this.addEventListener)===null||se===void 0||se.call(this,"blur",oe(this,G,"f")),(ve=this.addEventListener)===null||ve===void 0||ve.call(this,"invalid",oe(this,q,"f")),this.setValue(null)}static get formAssociated(){return!0}static get validators(){return this.formControlValidators||[]}static get observedAttributes(){let Q=this.validators.map(ve=>ve.attribute).flat(),H=super.observedAttributes||[];return[...new Set([...H,...Q])]}static getValidator(Q){return this.validators.find(H=>H.attribute===Q)||null}static getValidators(Q){return this.validators.filter(H=>{var se;if(H.attribute===Q||!((se=H.attribute)===null||se===void 0)&&se.includes(Q))return!0})}get form(){return this.internals.form}get showError(){return oe(this,e,"m",ae).call(this)}checkValidity(){return this.internals.checkValidity()}get validity(){return this.internals.validity}get validationMessage(){return this.internals.validationMessage}attributeChangedCallback(Q,H,se){var ve;(ve=super.attributeChangedCallback)===null||ve===void 0||ve.call(this,Q,H,se);let Pe=this.constructor.getValidators(Q);Pe?.length&&this.validationTarget&&this.setValue(oe(this,M,"f"))}setValue(Q){var H;Se(this,o,!1,"f"),(H=this.validationMessageCallback)===null||H===void 0||H.call(this,""),Se(this,M,Q,"f");let ve=this.shouldFormValueUpdate()?Q:null;this.internals.setFormValue(ve),oe(this,e,"m",Ze).call(this,ve),this.valueChangedCallback&&this.valueChangedCallback(ve),oe(this,e,"m",ae).call(this)}shouldFormValueUpdate(){return!0}get validationComplete(){return new Promise(Q=>Q(oe(this,he,"f")))}formResetCallback(){var Q,H;Se(this,r,!1,"f"),Se(this,o,!1,"f"),oe(this,e,"m",ae).call(this),(Q=this.resetFormControl)===null||Q===void 0||Q.call(this),(H=this.validationMessageCallback)===null||H===void 0||H.call(this,oe(this,e,"m",ae).call(this)?this.validationMessage:"")}}return t=new WeakMap,o=new WeakMap,r=new WeakMap,i=new WeakMap,l=new WeakMap,s=new WeakMap,M=new WeakMap,T=new WeakMap,G=new WeakMap,q=new WeakMap,Y=new WeakMap,re=new WeakMap,he=new WeakMap,e=new WeakSet,b=function(){let Q=this.getRootNode(),H=`${this.localName}[name="${this.getAttribute("name")}"]`;return Q.querySelectorAll(H)},ae=function(){if(this.hasAttribute("disabled"))return!1;let Q=oe(this,o,"f")||oe(this,r,"f")&&!this.validity.valid&&!oe(this,t,"f");return Q&&this.internals.states?this.internals.states.add("--show-error"):this.internals.states&&this.internals.states.delete("--show-error"),Q},Ze=function(Q){let H=this.constructor,se={},ve=H.validators,Me=[],Pe=ve.some(ce=>ce.isValid instanceof Promise);oe(this,re,"f")||(Se(this,he,new Promise(ce=>{Se(this,Y,ce,"f")}),"f"),Se(this,re,!0,"f")),oe(this,i,"f")&&(oe(this,i,"f").abort(),Se(this,l,oe(this,i,"f"),"f"));let Te=new AbortController;Se(this,i,Te,"f");let Ue,lt=!1;ve.length&&(ve.forEach(ce=>{let Ke=ce.key||"customError",Ae=ce.isValid(this,Q,Te.signal);Ae instanceof Promise?(Me.push(Ae),Ae.then(ze=>{ze!=null&&(se[Ke]=!ze,Ue=oe(this,e,"m",_e).call(this,ce,Q),oe(this,e,"m",Le).call(this,se,Ue))})):(se[Ke]=!Ae,this.validity[Ke]!==!Ae&&(lt=!0),!Ae&&!Ue&&(Ue=oe(this,e,"m",_e).call(this,ce,Q)))}),Promise.allSettled(Me).then(()=>{var ce;Te?.signal.aborted||(Se(this,re,!1,"f"),(ce=oe(this,Y,"f"))===null||ce===void 0||ce.call(this))}),(lt||!Pe)&&oe(this,e,"m",Le).call(this,se,Ue))},Le=function(Q,H){if(this.validationTarget)this.internals.setValidity(Q,H,this.validationTarget),Se(this,s,!1,"f");else{if(this.internals.setValidity(Q,H),this.internals.validity.valid)return;Se(this,s,!0,"f")}},_e=function(Q,H){if(this.validityCallback){let se=this.validityCallback(Q.key||"customError");if(se)return se}return Q.message instanceof Function?Q.message(this,H):Q.message},Be}var Ia={attribute:"required",key:"valueMissing",message:"Please fill out this field",isValid(n,e){let t=!0;return(n.hasAttribute("required")||n.required)&&!e&&(t=!1),t}},Ea={attribute:"error",message(n){return n.error},isValid(n){return!n.error}};var lf=globalThis.SubmitEvent=typeof globalThis.SubmitEvent<"u"?SubmitEvent:Event,Aa=n=>{if(!(!n.noValidate&&!n.reportValidity())){let e=new lf("submit",{bubbles:!0,cancelable:!0});n.dispatchEvent(e),e.defaultPrevented||n.submit()}};var za=`:host {
    /* Font sizing (62.5% = 10px base for rem calculations) */
    font-size: 62.5%;

    /* Margin */
    --vl-form-message--margin-top: 0.2rem;
    --vl-form-message--margin-bottom: 0.5rem;
}
`;var Fa=c`
    ${S(za)}

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    /* ===================================================================
       Form Message Base Styles (Error, Success & Annotation)
       =================================================================== */

    .vl-form__error,
    .vl-form__success,
    .vl-form__annotation {
        font-size: 1.4rem;
        margin-top: var(--vl-form-message--margin-top);
        margin-bottom: var(--vl-form-message--margin-bottom);
    }

    .vl-form__error,
    .vl-form__success {
        font-weight: 500;
    }

    .vl-form__annotation {
        font-weight: 400;
    }

    @media screen and (max-width: 767px) {
        .vl-form__error,
        .vl-form__success,
        .vl-form__annotation {
            font-size: var(--vl-font-size--small);
        }
    }

    .vl-form__error--block,
    .vl-form__success--block {
        display: block;
    }

    /* Icon styles */

    .vl-form__error .vl-vi,
    .vl-form__success .vl-vi {
        margin-left: 0.5rem;
        font-size: 0.8rem;
    }

    /* ===================================================================
       Form Message Error State
       =================================================================== */

    .vl-form__error {
        color: var(--vl-color--error);
    }

    /* ===================================================================
       Form Message Success State
       =================================================================== */

    .vl-form__success {
        color: var(--vl-color--success);
    }

    /* ===================================================================
       Form Message Annotation State
       =================================================================== */

    .vl-form__annotation {
        color: var(--vl-color--text-subtle);
    }

    /* ===================================================================
       Form Message Pre-line Variant
       =================================================================== */

    .vl-pre-line {
        white-space: pre-line;
    }
`;var _o={show:!1,preLine:!1,for:null,state:null,variant:"error"};var sf=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},ko="vl-form-message",Da=class extends j{constructor(){super(...arguments),this.show=_o.show,this.preLine=_o.preLine,this.for=_o.for,this.state=_o.state,this.variant=_o.variant,this.validationMessage=""}static get styles(){return[te,Fa]}static get properties(){return{show:{type:Boolean,reflect:!0},preLine:{type:Boolean,attribute:"pre-line"},for:{type:String},state:{type:String},variant:{type:String},validationMessage:{type:String,attribute:"validation-message"}}}render(){let e=this.variant==="success"||this.state==="valid",t=this.variant==="annotation",o={"vl-form__success":e,"vl-form__annotation":t,"vl-form__error":!e&&!t,"vl-pre-line":this.preLine};return m`
            <div role="status" aria-live="polite" aria-atomic="true">
                <p class=${Z(o)} part="text" ?hidden=${!this.show&&!t}>
                    <slot>${this.validationMessage}</slot>
                </p>
            </div>
        `}};Da=sf([P(ko)],Da);var d_=es(Ga()),mi="vl-form-control-description",Ra="vl-form-control-validation-message",Ct=class extends Ta(j){constructor(){super(...arguments),this.id=Je.id,this.name=Je.name,this.label=Je.label,this.required=Je.required,this.disabled=Je.disabled,this.error=Je.error,this.success=Je.success,this.blurValidation=Je.blurValidation,this.describedby=Je.describedby,this.isInvalid=!1,this.description="",this.validationDescription="",this.erroredOnce=!1,this.hasBeenValidated=!1,this.validatedForm=null,this.formMessageRefreshScheduled=!1,this.submitFormOnEnter=!0,this.onFormValidated=()=>{this.hasBeenValidated=!0,this.validity.valid&&this.showSuccessMessage()}}static get properties(){return{id:{type:String},name:{type:String},label:{type:String},required:{type:Boolean},disabled:{type:Boolean},error:{type:Boolean},success:{type:Boolean},blurValidation:{type:Boolean,attribute:"blur-validation"},describedby:{type:String},isInvalid:{type:Boolean,state:!0},description:{type:String,state:!0},validationDescription:{type:String,state:!0}}}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.onKeydown),this.addEventListener("invalid",this.onInvalid),this.addEventListener("vl-input",this.onUserMutation),this.addEventListener("focusout",this.onFocusOut),this.addEventListener("vl-valid",this.onValid),this.hasUpdated&&this.syncDescriber()}disconnectedCallback(){this.describerObserver?.disconnect(),super.disconnectedCallback(),this.removeEventListener("keydown",this.onKeydown),this.removeEventListener("invalid",this.onInvalid),this.removeEventListener("vl-input",this.onUserMutation),this.removeEventListener("focusout",this.onFocusOut),this.removeEventListener("vl-valid",this.onValid),this.unbindFormValidationListeners()}formAssociatedCallback(e){this.validatedForm!==e&&(this.unbindFormValidationListeners(),this.validatedForm=e,this.validatedForm?.addEventListener("submit",this.onFormValidated))}unbindFormValidationListeners(){this.validatedForm?.removeEventListener("submit",this.onFormValidated),this.validatedForm=null}willUpdate(e){super.willUpdate(e),e.has("describedby")&&this.syncDescriber()}updated(e){if(super.updated(e),this.retainsValidationState){this.isInvalid&&!e.has("isInvalid")&&this.runValidation();return}e.has("isInvalid")||(this.isInvalid=!1,this.scheduleFormMessageRefresh())}get describedByIds(){return this.description?this.validationDescription?`${mi} ${Ra}`:mi:k}renderDescription(){if(!this.description)return k;let e=this.validationDescription?m`<span id=${Ra} hidden>${this.validationDescription}</span>`:k;return m`
            <span id=${mi} hidden>${this.description}</span>
            ${e}
        `}get blurValidationEnabled(){return this.blurValidation||!!this.form?.hasAttribute("blur-validation")||!!this.form?.hasAttribute("data-blur-validation")}get retainsValidationState(){return this.blurValidationEnabled}revalidate(){this.hasBeenValidated&&this.runValidation()}resetFormControl(){clearTimeout(this.blurValidationTimeout),this.isInvalid=!1,this.erroredOnce=!1,this.hasBeenValidated=!1,this.hideFormMessages(),this.dispatchEvent(new Event("vl-reset",{bubbles:!0,composed:!0}))}dispatchEventIfValid(e){this.validity.valid&&this.dispatchEvent(new CustomEvent("vl-valid",{composed:!0,bubbles:!0,detail:e}))}onKeydown(e){e.key==="Enter"&&this.form&&this.submitFormOnEnter&&Aa(this.form)}onInvalid(e){e.preventDefault(),this.isInvalid=!0,this.hasBeenValidated=!0,this.blurValidationEnabled&&(this.erroredOnce=!0),this.focusFirstInvalidInput(),this.showFormMessage()}onValid(e){e.target===this&&this.hasBeenValidated&&this.validity.valid&&(this.isInvalid=!1,this.showSuccessMessage())}onUserMutation(){this.blurValidationEnabled&&this.erroredOnce&&this.runValidation()}onFocusOut(){this.blurValidationEnabled&&(clearTimeout(this.blurValidationTimeout),this.blurValidationTimeout=setTimeout(()=>{this.isConnected&&document.activeElement!==this&&this.runValidation()},0))}runValidation(){this.validity.valid?(this.isInvalid=!1,this.hasBeenValidated?this.showSuccessMessage():this.hideFormMessages()):(this.isInvalid=!0,this.erroredOnce=!0,this.hasBeenValidated=!0,this.showFormMessage())}focusFirstInvalidInput(){let e=this.form?.querySelector(":invalid");this===e&&(e?.focus(),e?.scrollIntoView({behavior:"smooth",block:"center"}))}showFormMessage(){this.clearFormMessages();let e="";for(let o in this.validity)if(this.validity[o]){e=o;break}let t=this.form?.querySelector(`${ko}[for="${this.id}"][state="${e}"]`);t||(t=this.form?.querySelector(`${ko}[for="${this.id}"]:not([state]):not([variant="success"]):not([variant="annotation"])`)),this.formMessageText=t?.textContent,this.formMessageText?this.validationTarget?.setAttribute("aria-description",this.formMessageText):this.validationTarget?.removeAttribute("aria-description"),this.syncValidationDescription(),t?.setAttribute("validation-message",this.validationMessage),t?.setAttribute("show","")}scheduleFormMessageRefresh(){this.formMessageRefreshScheduled||(this.formMessageRefreshScheduled=!0,queueMicrotask(()=>this.refreshFormMessage()))}refreshFormMessage(){this.formMessageRefreshScheduled=!1,this.hasBeenValidated&&this.validity.valid?this.showSuccessMessage():this.hideFormMessages()}showSuccessMessage(){this.clearFormMessages();let e=this.form?.querySelector(`${ko}[for="${this.id}"][state="valid"]`);if(!e){this.syncValidationDescription();return}this.formMessageText=e.textContent,this.formMessageText&&this.validationTarget?.setAttribute("aria-description",this.formMessageText),this.syncValidationDescription(),e.setAttribute("show","")}hideFormMessages(){this.clearFormMessages(),this.syncValidationDescription()}clearFormMessages(){let e=this.form?.querySelectorAll(`${ko}[for="${this.id}"]:not([variant="annotation"])`);this.formMessageText=null,this.validationTarget?.removeAttribute("aria-description"),e?.forEach(t=>{t.removeAttribute("show")})}syncDescriber(){this.describerObserver?.disconnect();let e=this.findDescriber();this.setDescription(e?.textContent?.trim()??""),e&&(this.describerObserver=new MutationObserver(()=>{this.setDescription(e.textContent?.trim()??"")}),this.describerObserver.observe(e,{characterData:!0,childList:!0,subtree:!0}))}findDescriber(){if(!this.describedby)return null;let e=`#${CSS.escape(this.describedby)}`;return this.getRootNode().querySelector(e)??_t(this.parentElement,e)}setDescription(e){this.description=e,this.syncValidationDescription()}syncValidationDescription(){this.validationDescription=this.description&&this.formMessageText?this.formMessageText:""}};Ct.formControlValidators=[Ia,Ea];Ct.shadowRootOptions={...Ie.shadowRootOptions,delegatesFocus:!0};var cf=n=>n.getAttribute("name")||null,lo=n=>Array.from(n.children).filter(e=>"value"in e&&!!e.getAttribute("name")),Gn=n=>n.value??"",ff=n=>n.getAttribute("label")||n.getAttribute("name")||"",vf=n=>n.length>1?`${n.slice(0,-1).join(", ")} en ${n[n.length-1]}`:n[0],ja=n=>{let e={};for(let t of lo(n)){let o=cf(t);o&&(e[o]=Gn(t))}return e},$a={attribute:"required",key:"valueMissing",message(n){let e=lo(n).filter(t=>Gn(t)==="").map(ff).filter(t=>t!=="");return e.length>0?`Gelieve ${vf(e)} in te vullen.`:"Alle velden zijn verplicht."},isValid(n){if(!(n.hasAttribute("required")||n.required))return!0;let t=lo(n);return t.length>0&&t.every(o=>Gn(o)!=="")}},Oa={attribute:"error",key:"customError",message(n){if(n.error)return"Dit veld bevat een fout.";if(!n.customValidator)return"Ongeldige invoer.";let e=n.customValidator(n.fieldValues);return typeof e=="string"&&e.length>0?e:"Ongeldige invoer."},isValid(n){if(n.error)return!1;if(!n.customValidator)return!0;let e=lo(n);if(e.length===0||e.some(o=>Gn(o)===""))return!0;let t=n.customValidator(n.fieldValues);return t==null||t===""}};var Rn=class extends Ct{constructor(){super(...arguments),this.submitFormOnEnter=!1,this.onSlotChange=()=>{this.propagateState(),this.syncFields()},this.onChildEvent=e=>{e.target!==this&&this.syncFields()},this.onChildReset=e=>{e.target!==this&&queueMicrotask(()=>{this.isConnected&&this.syncFields()})}}static get properties(){return{customValidator:{attribute:!1}}}get propagatedAttributes(){return["disabled","success"]}get fieldValues(){return ja(this)}get validationTarget(){let e=lo(this),o=(this.validity?.valueMissing?e.find(r=>!r.value):void 0)??e[0];return o?.validationTarget??o}connectedCallback(){super.connectedCallback(),this.addEventListener("vl-change",this.onChildEvent),this.addEventListener("vl-reset",this.onChildReset)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("vl-change",this.onChildEvent),this.removeEventListener("vl-reset",this.onChildReset)}updated(e){super.updated(e),e.has("customValidator")&&this.syncFields(),this.propagatedAttributes.forEach(t=>{e.has(t)&&this.propagateAttribute(t,this[t],e.get(t)===!0)})}firstUpdated(){this.syncFields()}syncFields(){let e=this.fieldValues;this.setValue(null);let t=JSON.stringify(e);this.lastDetailJson!==void 0&&this.lastDetailJson!==t&&(this.dispatchEvent(new CustomEvent("vl-change",{composed:!0,bubbles:!0,detail:e})),this.dispatchEventIfValid(e)),this.lastDetailJson=t,this.requestUpdate()}propagateState(){this.propagatedAttributes.forEach(e=>{this[e]&&this.propagateAttribute(e,!0)})}propagateAttribute(e,t,o=!0){!t&&!o||lo(this).forEach(r=>t?r.setAttribute(e,""):r.removeAttribute(e))}};Rn.formControlValidators=[$a,Oa];var Za=`:host {
    /* Font sizing (62.5% = 10px base for rem calculations) */
    font-size: 62.5%;

    /* Dimensions */
    --vl-select--height: 3.5rem;
    --vl-select--padding: 0 4rem 0 1.5rem;

    /* Clear button */
    --vl-select--button-color: #0055cc;
    --vl-select--button-hover-bg: #e6eefa;
    --vl-select--button-hover-color: #003bb0;
    --vl-select--button-hover-border: #0055cc;

    /* Nav-down icon */
    --vl-select--nav-icon-color: #6e7985;
}
`;var Ba=c`
    ${S(Za)}

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    /* ===================================================================
       Select Container
       =================================================================== */

    .vl-select__container {
        position: relative;
        display: inline-block;
    }

    .vl-select__container.vl-select__container--block {
        display: block;
    }

    /* ===================================================================
       Select Base Styles
       =================================================================== */

    .vl-select {
        background-color: var(--vl-color--white);
        appearance: none;
        -webkit-appearance: none;
        display: inline-block;
        position: relative;
        padding: var(--vl-select--padding);
        max-width: 100%;
        height: var(--vl-select--height);
        line-height: calc(var(--vl-select--height) - 0.2rem);
        border: 1px solid var(--vl-color--border-alt);
        border-radius: var(--vl-border--radius);
        text-decoration: none;
        color: var(--vl-color--text);
        font-family: var(--vl-font);
        font-size: var(--vl-font-size--small);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    @media screen and (max-width: 767px) {
        .vl-select {
            height: var(--vl-select--height);
            line-height: var(--vl-select--height);
            font-size: var(--vl-font-size--small);
        }
    }

    @media all and (min-width: 0\0) and (min-resolution: 0.001dpcm) {
        .vl-select {
            padding-right: 0;
            background-image: none;
        }
    }

    /* ===================================================================
       Select States (Hover, Focus)
       =================================================================== */

    /* Hover state */

    .vl-select:hover:not([disabled]) {
        border: 0.2rem solid var(--vl-color--focus);
        padding: 0 3.9rem 0 1.4rem;
        line-height: 3.2rem;
    }

    .vl-select:hover:not([disabled]).vl-select--error {
        border-color: var(--vl-color--error);
    }

    .vl-select:hover:not([disabled]).vl-select--success {
        border-color: var(--vl-color--success);
    }

    /* Focus state */

    .vl-select:focus {
        box-shadow: var(--vl-focus--shadow);
        outline: transparent solid 0.2rem;
    }

    @supports (outline-offset: 2px) {
        .vl-select:focus {
            box-shadow: none;
            outline: var(--vl-focus--outline);
            outline-offset: var(--vl-focus--outline-offset);
        }
    }

    /* Placeholder color */

    .vl-select:has(option.vl-select__placeholder[selected]) {
        color: var(--vl-color--text-alt) !important;
    }

    /* ===================================================================
       Select With Clear Button — Padding Adjustments
       =================================================================== */

    .vl-select:not(.vl-select--disabled) {
        &:has(~ .vl-select__button) {
            padding-right: 6rem;

            &:hover {
                padding-right: 5.9rem;

                &:focus {
                    padding-right: 6rem;
                }
            }
        }

        &:focus:hover {
            border-width: 0.1rem;
            padding-right: 4rem;
            padding-left: 1.5rem;
        }
    }

    /* ===================================================================
       Select Validation States (Error, Success)
       =================================================================== */

    /* Error state */

    .vl-select--error {
        border-color: var(--vl-color--error);
        background-color: var(--vl-color--error-background);
    }

    /* Success state */

    .vl-select--success {
        border-color: var(--vl-color--success);
        background-color: var(--vl-color--success-bg);
    }

    /* ===================================================================
       Select Disabled State
       =================================================================== */

    .vl-select[disabled],
    .vl-select--disabled {
        border-color: var(--vl-color--border-alt);
        background-color: var(--vl-color--border-alt--background);
        color: var(--vl-color--text-alt);
    }

    .vl-select.vl-select--disabled ~ .vl-select__button {
        display: none;
    }

    /* ===================================================================
       Select Block Variant
       =================================================================== */

    .vl-select--block {
        display: block;
        width: 100%;
    }

    /* ===================================================================
       Clear Button
       =================================================================== */

    .vl-select ~ .vl-select__button {
        color: var(--vl-select--button-color);
        position: absolute;
        width: 2.4rem;
        height: 2.4rem;
        top: 0.6rem;
        right: 3.6rem;
        font-size: 1.4rem;
        border-radius: var(--vl-border--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;

        span.vl-icon:before {
            margin-top: -0.2rem;
        }

        &:hover,
        &:focus {
            border: var(--vl-select--button-hover-border) 0.1rem solid;
            background-color: var(--vl-select--button-hover-bg);
            color: var(--vl-select--button-hover-color);
            outline: none;
        }
    }

    /* ===================================================================
       Nav-Down Icon
       =================================================================== */

    .vl-icon.vl-icon--nav-down:before {
        color: var(--vl-select--nav-icon-color);
        position: absolute;
        right: 1.3rem;
        font-size: 1.3rem;
        top: 1.1rem;
        pointer-events: none;
    }

    /* ===================================================================
       Slot Container (Hidden)
       =================================================================== */

    .slot-container {
        display: none;
    }
`;var ao={...Je,options:[],initialOptions:[],block:!1,placeholder:"",autocomplete:"",notDeletable:!1};var pf=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},nn=class extends Ct{constructor(){super(...arguments),this.options=ao.options,this.initialOptions=ao.initialOptions,this.value="",this.block=ao.block,this.placeholder=ao.placeholder,this.autocomplete=ao.autocomplete,this.notDeletable=ao.notDeletable,this.DEFAULT_GROUP_LABEL="Overig",this.dispatchInput=!1,this.parsedOptions=[]}static get styles(){return[te,we,Ba]}static get properties(){return{options:{type:Array,attribute:!1},initialOptions:{type:Array,attribute:"initial-options"},block:{type:Boolean},placeholder:{type:String},autocomplete:{type:String},notDeletable:{type:Boolean,attribute:"not-deletable"},value:{type:String}}}get validationTarget(){return this.shadowRoot?.querySelector("select")}connectedCallback(){super.connectedCallback(),this.parseSlottedOptions();let e=this.getSelectedOption();this.value=e?.value||"",this.initialOptions=structuredClone(this.getAllOptions()),this.setupSlotObserver()}disconnectedCallback(){super.disconnectedCallback(),this.slotObserver?.disconnect()}updated(e){if(super.updated(e),e.has("options")){let t=this.getSelectedOption();this.value=t?.value||""}if(e.has("value")){let t={value:this.value};this.setValue(this.value),this.dispatchEvent(new CustomEvent("vl-change",{composed:!0,bubbles:!0,detail:t})),this.dispatchInput&&(this.dispatchEvent(new CustomEvent("vl-input",{bubbles:!0,composed:!0,detail:t})),this.dispatchInput=!1),this.dispatchEventIfValid(t)}}render(){let e={"vl-select__container":!0,"vl-select__container--block":this.block},t={"vl-select":!0,"vl-select--disabled":this.disabled,"vl-select--error":this.isInvalid||this.error,"vl-select--success":this.success,"vl-select--block":this.block},o=!!this.value,r=this.getAllOptions().some(i=>i.group);return m`
            <div class=${Z(e)}>
                <select
                    id=${this.id||k}
                    name=${this.name||k}
                    class=${Z(t)}
                    aria-label=${this.label||k}
                    aria-describedby=${this.describedByIds}
                    aria-invalid=${this.isInvalid||k}
                    ?required=${this.required}
                    ?disabled=${this.disabled}
                    ?aria-disabled=${this.disabled}
                    ?error=${this.error}
                    .value=${La(this.value)}
                    autocomplete=${this.autocomplete||k}
                    @change=${this.onChange}
                    @input=${this.onSelect}
                >
                    ${this.placeholder?this.renderPlaceholder(o):k}
                    ${r?this.renderGroupedOptions():this.renderSelectOptions(this.getAllOptions())}
                </select>
                ${o&&!this.notDeletable?this.renderClearButton():k}
                <span class="vl-icon vl-icon--nav-down" aria-hidden="true"></span>
            </div>
            <div class="slot-container">
                <slot @slotchange=${this.onSlotChange}></slot>
            </div>
            ${this.renderDescription()}
        `}renderPlaceholder(e){return m` <option class="vl-select__placeholder" value="" ?selected=${!e} disabled>
            ${this.placeholder}
        </option>`}renderClearButton(){return m`
            <button
                type="button"
                class="vl-select__button"
                aria-label=${`Verwijder ${this.label} keuze ${this.getSelectedOption()?.label||this.value||""}`}
                @click=${this.clearValue}
            >
                <span class="vl-icon vl-icon--close" aria-hidden="true"></span>
            </button>
        `}renderGroupedOptions(){let e=this.getGroupedOptions();return Object.entries(e).map(([t,o])=>m` <optgroup label=${t}>${this.renderSelectOptions(o)}</optgroup>`)}renderSelectOptions(e){return e.map(t=>m` <option
                value=${t.value}
                ?selected=${this.value===t.value}
                ?disabled=${t.disabled}
            >
                ${t.label||t.value}
            </option>`)}resetFormControl(){super.resetFormControl(),this.options.length>0?this.options=structuredClone(this.initialOptions):this.parseSlottedOptions();let e=this.getSelectedOption();this.value=e?.value||""}onChange(e){this.value=e?.target?.value}onSelect(){this.dispatchInput=!0}clearValue(){this.dispatchInput=!0,this.value=""}onSlotChange(){this.parseSlottedOptions(),this.syncValueWithOptions(),this.requestUpdate()}syncValueWithOptions(){this.getAllOptions().length>0&&(this.value=this.getSelectedOption()?.value||"")}getSelectedOption(){return[...this.getAllOptions()].reverse().find(e=>e.selected)}getGroupedOptions(){return this.getAllOptions().reduce((t,o)=>{let r=o.group||this.DEFAULT_GROUP_LABEL;return t[r]?t[r].push(o):t[r]=[o],t},{})}setupSlotObserver(){this.slotObserver=new MutationObserver(e=>{e.some(o=>o.type==="childList"||o.target!==this)&&(this.parseSlottedOptions(),this.syncValueWithOptions(),this.requestUpdate())}),this.slotObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value","label","selected","disabled"]})}parseSlottedOptions(){let e=Array.from(this.children);this.parsedOptions=e.reduce((t,o)=>{if(o.tagName.toLowerCase()==="option")t.push(this.parseOptionElement(o));else if(o.tagName.toLowerCase()==="optgroup"){let r=o.label||this.DEFAULT_GROUP_LABEL,l=Array.from(o.querySelectorAll("option")).map(s=>{let b=this.parseOptionElement(s);return b.group=r,b});t.push(...l)}return t},[])}parseOptionElement(e){return{value:e.value||e.textContent?.trim()||"",label:e.textContent?.trim()||e.value||"",selected:e.selected,disabled:e.disabled}}getAllOptions(){return this.options.length>0?this.options:this.parsedOptions}};nn=pf([P("vl-select")],nn);var Pa=c`
    :host {
        display: block;
    }

    .vl-tabs {
        border-bottom: 1px solid var(--vl-color--border-default);
    }

    .vl-tabs--no-border {
        border: 0;
    }

    .vl-tabs nav {
        display: flex;
        flex-wrap: wrap;
    }

    /* Horizontal navigation */
    .vl-tabs ul {
        display: flex;
        flex-wrap: wrap;
        list-style: none;
    }

    /* Mobile version */
    .vl-tabs--mobile {
        border: 0;
        position: relative;

        .vl-tabs__mobile-toggle {
            flex-shrink: 0;

            &::part(button) {
                justify-content: space-between;
            }
        }

        .vl-tabs__mobile-selected {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .vl-tabs__mobile-dropdown {
            display: flex;
            flex-direction: column;
            gap: 0;
            border: 1px solid var(--vl-color--border-default);
            border-radius: var(--vl-border-radius);
            position: absolute;
            top: 4.3rem;
            left: 0;
            right: 0;
            background: var(--vl-color--background-default);
            z-index: 1;
            max-height: calc(100vh - 6rem);
            overflow-y: auto;
        }

        .vl-tabs__mobile-option {
            padding: 0.75rem 1rem;
            cursor: pointer;

            &[aria-selected='true'] {
                font-weight: 500;
            }

            &:hover {
                background-color: var(--vl-color--background-subtle);
            }

            &:focus {
                ${J()};
                outline-offset: -2px;
            }
        }
    }

    [hidden] {
        display: none !important;
    }
`;var so=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},So=function(n,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(n,e)};xe([rt,He,Nt,nn]);var it=class extends j{constructor(){super(...arguments),this.horizontalNavigation=!1,this.label="",this.noBorder=!1,this.mobile=window.matchMedia(`(max-width: ${767}px)`).matches,this.mobileDropdownOpen=!1,this.mobileDropdownFocusedIndex=-1,this.showPanel=e=>{this.querySelectorAll("vl-tab-panel-next").forEach(o=>o.setAttribute("hidden",""));let t=this.querySelector(`vl-tab-panel-next[id="${CSS.escape(e)}"]`);if(!t){console.warn(`
                vl-tabs-next: Er werd geen panel gevonden met ID: "${e}".
                Voeg een <vl-tab-panel-next> element toe en koppel het met een <vl-tab-next> adhv het panel ID.
                Indien je niet met panels wenst te werken, gebruik dan het "horizontal-navigation"-attribuut en
                <vl-tab-link-next> elementen.`);return}t.removeAttribute("hidden")},this.selectTab=(e,t=!1,o=!0)=>{if(this.allTabs.forEach(r=>{r!==e&&r.selected&&(r.selected=!1)}),e.selected||(e.selected=!0),e instanceof rt&&this.showPanel(e.panel),t&&e.focus(),this.mobile){this.requestUpdate();let r=this.allTabs.indexOf(e);if(this.mobileOptions.findIndex(l=>l.value===String(r))!==-1&&(this.mobileDropdownFocusedIndex=r),o&&this.horizontalNavigation){let l=e.href;l&&(e.external?window.open(l,"_blank","noopener"):window.location.href=l)}}},this.onKeyDown=e=>{let t=this.allTabs.findIndex(r=>r===e.target);if(t===-1)return;switch(e.key.toLowerCase()){case"arrowleft":this.previousTab(t);break;case"arrowright":this.nextTab(t);break;case"home":this.firstTab();break;case"end":this.lastTab();break;default:break}},this.onTabClicked=e=>{let{tab:t}=e.detail;this.requestSelectTab(t,!0)},this.onTabLinkClicked=e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=this.findClickedTabLink(e);t&&!this.requestSelectTab(t,!1,!1)&&e.preventDefault()},this.handleMobileMediaQueryChange=e=>{this.setMobileState(e.matches)},this.onMobileToggle=()=>{this.mobileDropdownOpen=!this.mobileDropdownOpen,this.mobileDropdownOpen?(this.mobileDropdownFocusedIndex=0,requestAnimationFrame(()=>{this.focusMobileOption(this.mobileDropdownFocusedIndex)})):this.mobileToggleButton?.focus()},this.onMobileListboxKeyDown=e=>{if(!this.mobileDropdownOpen)return;let t=e.key.toLowerCase(),o=this.mobileOptions.length;switch(t){case"arrowdown":e.preventDefault(),this.mobileDropdownFocusedIndex=this.mobileDropdownFocusedIndex===o-1?0:this.mobileDropdownFocusedIndex+1,this.focusMobileOption(this.mobileDropdownFocusedIndex);break;case"arrowup":e.preventDefault(),this.mobileDropdownFocusedIndex=this.mobileDropdownFocusedIndex===0?o-1:this.mobileDropdownFocusedIndex-1,this.focusMobileOption(this.mobileDropdownFocusedIndex);break;case"home":e.preventDefault(),this.mobileDropdownFocusedIndex=0,this.focusMobileOption(this.mobileDropdownFocusedIndex);break;case"end":e.preventDefault(),this.mobileDropdownFocusedIndex=o-1,this.focusMobileOption(this.mobileDropdownFocusedIndex);break;case"enter":case" ":e.preventDefault(),this.mobileDropdownFocusedIndex>=0&&(this.requestSelectTab(this.allTabs[this.mobileDropdownFocusedIndex],!1,!0),this.onMobileToggle(),this.mobileToggleButton?.focus());break;case"escape":e.preventDefault(),this.onMobileToggle(),this.mobileToggleButton?.focus();break;default:break}}}static get styles(){return[te,Pa]}get mobileOptions(){return this.allTabs.map((e,t)=>({label:e.textContent||"",value:String(t),selected:t===this.selectedTabIndex}))||[]}get mobileToggleButton(){return this.shadowRoot?.querySelector(".vl-tabs__mobile-toggle")?.shadowRoot?.querySelector("button")||null}get allTabs(){let e=this.shadowRoot?.querySelector("nav slot");return e?e.assignedElements().filter(t=>t instanceof rt||t instanceof He):[]}get selectedTab(){return this.allTabs.find(e=>e.selected===!0)}get selectedTabIndex(){return this.selectedTab?this.allTabs.indexOf(this.selectedTab):-1}requestSelectTab(e,t=!1,o=!0){return t&&e.focus(),!e.selected&&!this.dispatchTabChange(e)?!1:(this.selectTab(e,t,o),!0)}dispatchTabChange(e){return this.dispatchEvent(new CustomEvent("vl-tab-change",{detail:{tab:e,previousTab:this.selectedTab},bubbles:!0,composed:!0,cancelable:!0}))}previousTab(e){let t=e===0?this.allTabs.length-1:e-1;this.requestSelectTab(this.allTabs[t],!0)}nextTab(e){let t=e===this.allTabs.length-1?0:e+1;this.requestSelectTab(this.allTabs[t],!0)}firstTab(){this.requestSelectTab(this.allTabs[0],!0)}lastTab(){this.requestSelectTab(this.allTabs[this.allTabs.length-1],!0)}findClickedTabLink(e){let t=e.composedPath();return this.allTabs.find(o=>o instanceof He&&t.some(r=>r instanceof HTMLAnchorElement&&r.getRootNode()===o.shadowRoot))}firstUpdated(){this.ensureSelectedTab(),this.mobileMediaQuery=window.matchMedia(`(max-width: ${767}px)`),this.setMobileState(this.mobileMediaQuery.matches),this.mobileMediaQuery.addEventListener("change",this.handleMobileMediaQueryChange)}updated(){this.ensureSelectedTab()}setMobileState(e){this.mobile=e,this.mobile?this.allTabs.forEach(t=>{t instanceof He&&t.removeAttribute("role")}):(this.mobileDropdownFocusedIndex=-1,this.mobileDropdownOpen=!1,this.allTabs.forEach(t=>{t instanceof He&&t.setAttribute("role","listitem")}))}ensureSelectedTab(){if(this.allTabs.length===0)return;if(!this.allTabs.find(t=>t.selected===!0)){this.selectTab(this.allTabs[0],!1,!1);return}}connectedCallback(){super.connectedCallback(),this.addEventListener("vl-tab-click",this.onTabClicked),this.addEventListener("click",this.onTabLinkClicked),this.horizontalNavigation||this.addEventListener("keydown",this.onKeyDown),this.addEventListener("keydown",this.onMobileListboxKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("vl-tab-click",this.onTabClicked),this.removeEventListener("click",this.onTabLinkClicked),this.removeEventListener("keydown",this.onKeyDown),this.removeEventListener("keydown",this.onMobileListboxKeyDown),this.mobileMediaQuery&&(this.mobileMediaQuery.removeEventListener("change",this.handleMobileMediaQueryChange),this.mobileMediaQuery=void 0)}render(){return m` ${this.mobile?this.renderMobile():this.renderDesktop()} `}renderDesktop(){return m`<div class="vl-tabs ${this.noBorder?"vl-tabs--no-border":""}">
                <nav
                    id="tabs-nav"
                    aria-label="${B(this.label?this.label:void 0)}"
                    role="${B(this.horizontalNavigation?void 0:"tablist")}"
                >
                    ${io(!this.horizontalNavigation,()=>m` <slot></slot> `)}
                    ${io(this.horizontalNavigation,()=>m`<ul>
                                <slot></slot>
                            </ul>`)}
                </nav>
            </div>
            ${io(!this.horizontalNavigation,()=>m` <slot name="panel"></slot> `)} `}focusMobileOption(e){this.shadowRoot?.querySelector(`#tab-option-${e}`)?.focus()}renderMobile(){let e=this.selectedTab?.textContent||"";return m`
            <div class="vl-tabs vl-tabs--mobile ${this.noBorder?"vl-tabs--no-border":""}">
                <vl-button
                    icon="arrow-down-fat"
                    icon-placement="after"
                    tertiary
                    block
                    aria-expanded="${this.mobileDropdownOpen?"true":"false"}"
                    aria-controls="tabs-dropdown"
                    aria-haspopup="listbox"
                    class="vl-tabs__mobile-toggle"
                    @click="${this.onMobileToggle}"
                    >${e}</vl-button
                >

                <div
                    id="tabs-dropdown"
                    role="listbox"
                    aria-label="${B(this.label||void 0)}"
                    aria-multiselectable="false"
                    class="vl-tabs__mobile-dropdown"
                    ?hidden="${!this.mobileDropdownOpen}"
                >
                    ${this.mobileOptions.map((t,o)=>m`
                            <div
                                id="tab-option-${o}"
                                tabindex="0"
                                role="option"
                                aria-selected="${t.selected?"true":"false"}"
                                class="vl-tabs__mobile-option"
                                @click="${()=>{this.requestSelectTab(this.allTabs[Number(t.value)]),this.mobileDropdownFocusedIndex=-1,this.onMobileToggle()}}"
                            >
                                ${t.label}
                            </div>
                        `)}
                </div>

                <nav hidden>
                    <slot></slot>
                </nav>
                ${io(!this.horizontalNavigation,()=>m` <slot name="panel"></slot> `)}
            </div>
        `}};so([F({type:Boolean,reflect:!0,attribute:"horizontal-navigation"}),So("design:type",Object)],it.prototype,"horizontalNavigation",void 0);so([F({type:String,reflect:!0,attribute:"label"}),So("design:type",Object)],it.prototype,"label",void 0);so([F({type:Boolean,reflect:!0,attribute:"no-border"}),So("design:type",Object)],it.prototype,"noBorder",void 0);so([F({type:Boolean}),So("design:type",Object)],it.prototype,"mobile",void 0);so([F({type:Boolean}),So("design:type",Object)],it.prototype,"mobileDropdownOpen",void 0);so([F({type:Number}),So("design:type",Object)],it.prototype,"mobileDropdownFocusedIndex",void 0);it=so([P("vl-tabs-next")],it);var Qa=c`
    :host {
        display: block;
    }

    :host([v-center]),
    :host([v-stretch]) {
        display: flex;
        flex-direction: column;
    }

    :host([v-center]) .vl-page {
        margin-block: auto;
    }

    :host([v-stretch]) .vl-page {
        display: flex;
        flex: 1;
        flex-direction: column;
    }

    :host([v-stretch]) .vl-main-content {
        display: flex;
        flex: 1;
        flex-wrap: wrap;
    }

    :host([v-stretch]) ::slotted([slot='main']) {
        flex: 1 1 100%;
        min-width: 0;
    }
`;var bi={vCenter:!1,vStretch:!1};var hf=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var s=n.length-1;s>=0;s--)(l=n[s])&&(i=(r<3?l(i):r>3?l(e,t,i):l(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},rn=class extends j{constructor(){super(...arguments),this.vCenter=bi.vCenter,this.vStretch=bi.vStretch}static get styles(){return[Qa]}static get properties(){return{vCenter:{type:Boolean,attribute:"v-center",reflect:!0},vStretch:{type:Boolean,attribute:"v-stretch",reflect:!0}}}render(){return m`
            <slot name="header"></slot>
            <div class="vl-page">
                <main class="vl-main-content">
                    <slot name="main"></slot>
                </main>
            </div>
            <slot name="footer"></slot>
        `}};rn=hf([P("vl-page")],rn);xe([rn,Qo,Ne,Jt,Oo,dt,vt,Ko,Zo,Bo,Ce,yo,Jo,Yo,qo,Wo,Po,eo,xo,it,rt,Nt]);
