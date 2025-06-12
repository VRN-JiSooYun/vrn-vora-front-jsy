var e=function(exports){function t(e){"@babel/helpers - typeof";return t=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},t(e)}function n(e,n){if(t(e)!=`object`||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var i=r.call(e,n||`default`);if(t(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(e)}function r(e){var r=n(e,`string`);return t(r)==`symbol`?r:r+``}function i(e,t,n){return(t=r(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function a(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)}function o(e,t,n){a(e,t),t.set(e,n)}function s(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function c(e,t){return e.get(s(e,t))}return exports.classPrivateFieldGet2=c,exports.classPrivateFieldInitSpec=o,exports.defineProperty=i,exports}({}),t,n,r,i,a;(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e){if(t.type!==`childList`)continue;for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();
/**
* @vue/shared v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
function o(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}const s={},c=[],l=()=>{},u=()=>!1,d=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),f=e=>e.startsWith(`onUpdate:`),p=Object.assign,m=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},h=Object.prototype.hasOwnProperty,g=(e,t)=>h.call(e,t),_=Array.isArray,v=e=>ne(e)===`[object Map]`,y=e=>ne(e)===`[object Set]`,b=e=>typeof e==`function`,x=e=>typeof e==`string`,S=e=>typeof e==`symbol`,C=e=>typeof e==`object`&&!!e,ee=e=>(C(e)||b(e))&&b(e.then)&&b(e.catch),te=Object.prototype.toString,ne=e=>te.call(e),re=e=>ne(e).slice(8,-1),ie=e=>ne(e)===`[object Object]`,ae=e=>x(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,oe=o(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),se=e=>{let t=Object.create(null);return n=>{let r=t[n];return r||(t[n]=e(n))}},ce=/-(\w)/g,le=se(e=>e.replace(ce,(e,t)=>t?t.toUpperCase():``)),ue=/\B([A-Z])/g,de=se(e=>e.replace(ue,`-$1`).toLowerCase()),fe=se(e=>e.charAt(0).toUpperCase()+e.slice(1)),pe=se(e=>{let t=e?`on${fe(e)}`:``;return t}),me=(e,t)=>!Object.is(e,t),he=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ge=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},_e=e=>{let t=parseFloat(e);return isNaN(t)?e:t};let ve;const ye=()=>ve||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function be(e){if(_(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=x(r)?we(r):be(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(x(e)||C(e))return e}const xe=/;(?![^(]*\))/g,Se=/:([^]+)/,Ce=/\/\*[^]*?\*\//g;function we(e){let t={};return e.replace(Ce,``).split(xe).forEach(e=>{if(e){let n=e.split(Se);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function Te(e){let t=``;if(x(e))t=e;else if(_(e))for(let n=0;n<e.length;n++){let r=Te(e[n]);r&&(t+=r+` `)}else if(C(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}const Ee=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,De=o(Ee),Oe=o(Ee+`,async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected`);function ke(e){return!!e||e===``}const Ae=e=>!!(e&&e.__v_isRef===!0),je=e=>x(e)?e:e==null?``:_(e)||C(e)&&(e.toString===te||!b(e.toString))?Ae(e)?je(e.value):JSON.stringify(e,Me,2):String(e),Me=(e,t)=>Ae(t)?Me(e,t.value):v(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Ne(t,r)+` =>`]=n,e),{})}:y(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Ne(e))}:S(t)?Ne(t):C(t)&&!_(t)&&!ie(t)?String(t):t,Ne=(e,t=``)=>{var n;return S(e)?`Symbol(${(n=e.description)??t})`:e};function Pe(e,...t){console.warn(`[Vue warn] ${e}`,...t)}let Fe;var Ie=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Fe,!e&&Fe&&(this.index=(Fe.scopes||=[]).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){let t=Fe;try{return Fe=this,e()}finally{Fe=t}}}on(){++this._on===1&&(this.prevScope=Fe,Fe=this)}off(){this._on>0&&--this._on===0&&(Fe=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Le(e){return new Ie(e)}function Re(){return Fe}function ze(e,t=!1){Fe&&Fe.cleanups.push(e)}let w;const Be=new WeakSet;var Ve=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Fe&&Fe.active&&Fe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Be.has(this)&&(Be.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ge(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,it(this),Je(this);let e=w,t=et;w=this,et=!0;try{return this.fn()}finally{Ye(this),w=e,et=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Qe(e);this.deps=this.depsTail=void 0,it(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Be.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Xe(this)&&this.run()}get dirty(){return Xe(this)}};let He=0,Ue,We;function Ge(e,t=!1){if(e.flags|=8,t){e.next=We,We=e;return}e.next=Ue,Ue=e}function Ke(){He++}function qe(){if(--He>0)return;if(We){let e=We;for(We=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ue;){let t=Ue;for(Ue=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Je(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ye(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Qe(r),$e(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Xe(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ze(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ze(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===at)||(e.globalVersion=at,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Xe(e))))return;e.flags|=2;let t=e.dep,n=w,r=et;w=e,et=!0;try{Je(e);let n=e.fn(e._value);(t.version===0||me(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{w=n,et=r,Ye(e),e.flags&=-3}}function Qe(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Qe(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function $e(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let et=!0;const tt=[];function nt(){tt.push(et),et=!1}function rt(){let e=tt.pop();et=e===void 0?!0:e}function it(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=w;w=void 0;try{t()}finally{w=e}}}let at=0;var ot=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},st=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!w||!et||w===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==w)t=this.activeLink=new ot(w,this),w.deps?(t.prevDep=w.depsTail,w.depsTail.nextDep=t,w.depsTail=t):w.deps=w.depsTail=t,ct(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=w.depsTail,t.nextDep=void 0,w.depsTail.nextDep=t,w.depsTail=t,w.deps===t&&(w.deps=e)}return t}trigger(e){this.version++,at++,this.notify(e)}notify(e){Ke();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{qe()}}};function ct(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)ct(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const lt=new WeakMap,ut=Symbol(``),dt=Symbol(``),ft=Symbol(``);function pt(e,t,n){if(et&&w){let t=lt.get(e);t||lt.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new st),r.map=t,r.key=n),r.track()}}function mt(e,t,n,r,i,a){let o=lt.get(e);if(!o){at++;return}let s=e=>{e&&e.trigger()};if(Ke(),t===`clear`)o.forEach(s);else{let i=_(e),a=i&&ae(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===ft||!S(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(ft)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(ut)),v(e)&&s(o.get(dt)));break;case`delete`:i||(s(o.get(ut)),v(e)&&s(o.get(dt)));break;case`set`:v(e)&&s(o.get(ut));break}}qe()}function ht(e,t){let n=lt.get(e);return n&&n.get(t)}function gt(e){let t=T(e);return t===e?t:(pt(t,`iterate`,ft),tn(e)?t:t.map(an))}function _t(e){return pt(e=T(e),`iterate`,ft),e}const vt={__proto__:null,[Symbol.iterator](){return yt(this,Symbol.iterator,an)},concat(...e){return gt(this).concat(...e.map(e=>_(e)?gt(e):e))},entries(){return yt(this,`entries`,e=>(e[1]=an(e[1]),e))},every(e,t){return xt(this,`every`,e,t,void 0,arguments)},filter(e,t){return xt(this,`filter`,e,t,e=>e.map(an),arguments)},find(e,t){return xt(this,`find`,e,t,an,arguments)},findIndex(e,t){return xt(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return xt(this,`findLast`,e,t,an,arguments)},findLastIndex(e,t){return xt(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return xt(this,`forEach`,e,t,void 0,arguments)},includes(...e){return Ct(this,`includes`,e)},indexOf(...e){return Ct(this,`indexOf`,e)},join(e){return gt(this).join(e)},lastIndexOf(...e){return Ct(this,`lastIndexOf`,e)},map(e,t){return xt(this,`map`,e,t,void 0,arguments)},pop(){return wt(this,`pop`)},push(...e){return wt(this,`push`,e)},reduce(e,...t){return St(this,`reduce`,e,t)},reduceRight(e,...t){return St(this,`reduceRight`,e,t)},shift(){return wt(this,`shift`)},some(e,t){return xt(this,`some`,e,t,void 0,arguments)},splice(...e){return wt(this,`splice`,e)},toReversed(){return gt(this).toReversed()},toSorted(e){return gt(this).toSorted(e)},toSpliced(...e){return gt(this).toSpliced(...e)},unshift(...e){return wt(this,`unshift`,e)},values(){return yt(this,`values`,an)}};function yt(e,t,n){let r=_t(e),i=r[t]();return r!==e&&!tn(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.value&&=n(e.value),e}),i}const bt=Array.prototype;function xt(e,t,n,r,i,a){let o=_t(e),s=o!==e&&!tn(e),c=o[t];if(c!==bt[t]){let t=c.apply(e,a);return s?an(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,an(t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function St(e,t,n,r){let i=_t(e),a=n;return i!==e&&(tn(e)?n.length>3&&(a=function(t,r,i){return n.call(this,t,r,i,e)}):a=function(t,r,i){return n.call(this,t,an(r),i,e)}),i[t](a,...r)}function Ct(e,t,n){let r=T(e);pt(r,`iterate`,ft);let i=r[t](...n);return(i===-1||i===!1)&&nn(n[0])?(n[0]=T(n[0]),r[t](...n)):i}function wt(e,t,n=[]){nt(),Ke();let r=T(e)[t].apply(e,n);return qe(),rt(),r}const Tt=o(`__proto__,__v_isRef,__isVue`),Et=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(S));function Dt(e){S(e)||(e=String(e));let t=T(this);return pt(t,`has`,e),t.hasOwnProperty(e)}var Ot=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Kt:Gt:i?Wt:Ut).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=_(e);if(!r){let e;if(a&&(e=vt[t]))return e;if(t===`hasOwnProperty`)return Dt}let o=Reflect.get(e,t,E(e)?e:n);return(S(t)?Et.has(t):Tt(t))||(r||pt(e,`get`,t),i)?o:E(o)?a&&ae(t)?o:o.value:C(o)?r?Zt(o):Yt(o):o}},kt=class extends Ot{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t];if(!this._isShallow){let t=en(i);if(!tn(n)&&!en(n)&&(i=T(i),n=T(n)),!_(e)&&E(i)&&!E(n))return t?!1:(i.value=n,!0)}let a=_(e)&&ae(t)?Number(t)<e.length:g(e,t),o=Reflect.set(e,t,n,E(e)?e:r);return e===T(r)&&(a?me(n,i)&&mt(e,`set`,t,n,i):mt(e,`add`,t,n)),o}deleteProperty(e,t){let n=g(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&mt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!S(t)||!Et.has(t))&&pt(e,`has`,t),n}ownKeys(e){return pt(e,`iterate`,_(e)?`length`:ut),Reflect.ownKeys(e)}},At=class extends Ot{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}};const jt=new kt,Mt=new At,Nt=new kt(!0),Pt=e=>e,Ft=e=>Reflect.getPrototypeOf(e);function It(e,t,n){return function(...r){let i=this.__v_raw,a=T(i),o=v(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?Pt:t?on:an;return!t&&pt(a,`iterate`,c?dt:ut),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}},[Symbol.iterator](){return this}}}}function Lt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Rt(e,t){let n={get(n){let r=this.__v_raw,i=T(r),a=T(n);e||(me(n,a)&&pt(i,`get`,n),pt(i,`get`,a));let{has:o}=Ft(i),s=t?Pt:e?on:an;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&pt(T(t),`iterate`,ut),Reflect.get(t,`size`,t)},has(t){let n=this.__v_raw,r=T(n),i=T(t);return e||(me(t,i)&&pt(r,`has`,t),pt(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=T(a),s=t?Pt:e?on:an;return!e&&pt(o,`iterate`,ut),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};p(n,e?{add:Lt(`add`),set:Lt(`set`),delete:Lt(`delete`),clear:Lt(`clear`)}:{add(e){!t&&!tn(e)&&!en(e)&&(e=T(e));let n=T(this),r=Ft(n),i=r.has.call(n,e);return i||(n.add(e),mt(n,`add`,e,e)),this},set(e,n){!t&&!tn(n)&&!en(n)&&(n=T(n));let r=T(this),{has:i,get:a}=Ft(r),o=i.call(r,e);o||(e=T(e),o=i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?me(n,s)&&mt(r,`set`,e,n,s):mt(r,`add`,e,n),this},delete(e){let t=T(this),{has:n,get:r}=Ft(t),i=n.call(t,e);i||(e=T(e),i=n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&mt(t,`delete`,e,void 0,a),o},clear(){let e=T(this),t=e.size!==0,n,r=e.clear();return t&&mt(e,`clear`,void 0,void 0,n),r}});let r=[`keys`,`values`,`entries`,Symbol.iterator];return r.forEach(r=>{n[r]=It(r,e,t)}),n}function zt(e,t){let n=Rt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(g(n,r)&&r in t?n:t,r,i)}const Bt={get:zt(!1,!1)},Vt={get:zt(!1,!0)},Ht={get:zt(!0,!1)},Ut=new WeakMap,Wt=new WeakMap,Gt=new WeakMap,Kt=new WeakMap;function qt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Jt(e){return e.__v_skip||!Object.isExtensible(e)?0:qt(re(e))}function Yt(e){return en(e)?e:Qt(e,!1,jt,Bt,Ut)}function Xt(e){return Qt(e,!1,Nt,Vt,Wt)}function Zt(e){return Qt(e,!0,Mt,Ht,Gt)}function Qt(e,t,n,r,i){if(!C(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let a=Jt(e);if(a===0)return e;let o=i.get(e);if(o)return o;let s=new Proxy(e,a===2?r:n);return i.set(e,s),s}function $t(e){return en(e)?$t(e.__v_raw):!!(e&&e.__v_isReactive)}function en(e){return!!(e&&e.__v_isReadonly)}function tn(e){return!!(e&&e.__v_isShallow)}function nn(e){return e?!!e.__v_raw:!1}function T(e){let t=e&&e.__v_raw;return t?T(t):e}function rn(e){return!g(e,`__v_skip`)&&Object.isExtensible(e)&&ge(e,`__v_skip`,!0),e}const an=e=>C(e)?Yt(e):e,on=e=>C(e)?Zt(e):e;function E(e){return e?e.__v_isRef===!0:!1}function sn(e){return ln(e,!1)}function cn(e){return ln(e,!0)}function ln(e,t){return E(e)?e:new un(e,t)}var un=class{constructor(e,t){this.dep=new st,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:T(e),this._value=t?e:an(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||tn(e)||en(e);e=n?e:T(e),me(e,t)&&(this._rawValue=e,this._value=n?e:an(e),this.dep.trigger())}};function D(e){return E(e)?e.value:e}function O(e){return b(e)?e():D(e)}const dn={get:(e,t,n)=>t===`__v_raw`?e:D(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return E(i)&&!E(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function fn(e){return $t(e)?e:new Proxy(e,dn)}var pn=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new st,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function mn(e){return new pn(e)}function hn(e){let t=_(e)?Array(e.length):{};for(let n in e)t[n]=_n(e,n);return t}var gn=class{constructor(e,t,n){this._object=e,this._key=t,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0}get value(){let e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return ht(T(this._object),this._key)}};function _n(e,t,n){let r=e[t];return E(r)?r:new gn(e,t,n)}var vn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new st(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=at-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&w!==this)return Ge(this,!0),!0}get value(){let e=this.dep.track();return Ze(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function yn(e,t,n=!1){let r,i;b(e)?r=e:(r=e.get,i=e.set);let a=new vn(r,i,n);return a}const bn={},xn=new WeakMap;let Sn;function Cn(e,t=!1,n=Sn){if(n){let t=xn.get(n);t||xn.set(n,t=[]),t.push(e)}}function wn(e,t,n=s){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:c,call:u}=n,d=e=>{(n.onWarn||Pe)(`Invalid watch source: `,e,`A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`)},f=e=>i?e:tn(e)||i===!1||i===0?Tn(e,1):Tn(e),p,h,g,v,y=!1,x=!1;if(E(e)?(h=()=>e.value,y=tn(e)):$t(e)?(h=()=>f(e),y=!0):_(e)?(x=!0,y=e.some(e=>$t(e)||tn(e)),h=()=>e.map(e=>{if(E(e))return e.value;if($t(e))return f(e);if(b(e))return u?u(e,2):e()})):h=b(e)?t?u?()=>u(e,2):e:()=>{if(g){nt();try{g()}finally{rt()}}let t=Sn;Sn=p;try{return u?u(e,3,[v]):e(v)}finally{Sn=t}}:l,t&&i){let e=h,t=i===!0?1/0:i;h=()=>Tn(e(),t)}let S=Re(),C=()=>{p.stop(),S&&S.active&&m(S.effects,p)};if(a&&t){let e=t;t=(...t)=>{e(...t),C()}}let ee=x?Array(e.length).fill(bn):bn,te=e=>{if(!(!(p.flags&1)||!p.dirty&&!e))if(t){let e=p.run();if(i||y||(x?e.some((e,t)=>me(e,ee[t])):me(e,ee))){g&&g();let n=Sn;Sn=p;try{let n=[e,ee===bn?void 0:x&&ee[0]===bn?[]:ee,v];ee=e,u?u(t,3,n):t(...n)}finally{Sn=n}}}else p.run()};return c&&c(te),p=new Ve(h),p.scheduler=o?()=>o(te,!1):te,v=e=>Cn(e,!1,p),g=p.onStop=()=>{let e=xn.get(p);if(e){if(u)u(e,4);else for(let t of e)t();xn.delete(p)}},t?r?te(!0):ee=p.run():o?o(te.bind(null,!0),!0):p.run(),C.pause=p.pause.bind(p),C.resume=p.resume.bind(p),C.stop=C,C}function Tn(e,t=1/0,n){if(t<=0||!C(e)||e.__v_skip||(n||=new Set,n.has(e)))return e;if(n.add(e),t--,E(e))Tn(e.value,t,n);else if(_(e))for(let r=0;r<e.length;r++)Tn(e[r],t,n);else if(y(e)||v(e))e.forEach(e=>{Tn(e,t,n)});else if(ie(e)){for(let r in e)Tn(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&Tn(e[r],t,n)}return e}function En(e,t,n,r){try{return r?e(...r):e()}catch(e){On(e,t,n)}}function Dn(e,t,n,r){if(b(e)){let i=En(e,t,n,r);return i&&ee(i)&&i.catch(e=>{On(e,t,n)}),i}if(_(e)){let i=[];for(let a=0;a<e.length;a++)i.push(Dn(e[a],t,n,r));return i}}function On(e,t,n,r=!0){let i=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||s;if(t){let r=t.parent,i=t.proxy,o=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,o)===!1)return}r=r.parent}if(a){nt(),En(a,null,10,[e,i,o]),rt();return}}kn(e,n,i,r,o)}function kn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}const An=[];let jn=-1;const Mn=[];let Nn=null,Pn=0;const Fn=Promise.resolve();let In=null;function Ln(e){let t=In||Fn;return e?t.then(this?e.bind(this):e):t}function Rn(e){let t=jn+1,n=An.length;for(;t<n;){let r=t+n>>>1,i=An[r],a=Wn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function zn(e){if(!(e.flags&1)){let t=Wn(e),n=An[An.length-1];!n||!(e.flags&2)&&t>=Wn(n)?An.push(e):An.splice(Rn(t),0,e),e.flags|=1,Bn()}}function Bn(){In||=Fn.then(Gn)}function Vn(e){_(e)?Mn.push(...e):Nn&&e.id===-1?Nn.splice(Pn+1,0,e):e.flags&1||(Mn.push(e),e.flags|=1),Bn()}function Hn(e,t,n=jn+1){for(;n<An.length;n++){let t=An[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;An.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function Un(e){if(Mn.length){let e=[...new Set(Mn)].sort((e,t)=>Wn(e)-Wn(t));if(Mn.length=0,Nn){Nn.push(...e);return}for(Nn=e,Pn=0;Pn<Nn.length;Pn++){let e=Nn[Pn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Nn=null,Pn=0}}const Wn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Gn(e){let t=l;try{for(jn=0;jn<An.length;jn++){let e=An[jn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),En(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;jn<An.length;jn++){let e=An[jn];e&&(e.flags&=-2)}jn=-1,An.length=0,Un(e),In=null,(An.length||Mn.length)&&Gn(e)}}let Kn=null,qn=null;function Jn(e){let t=Kn;return Kn=e,qn=e&&e.type.__scopeId||null,t}function Yn(e,t=Kn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&ca(-1);let i=Jn(t),a;try{a=e(...n)}finally{Jn(i),r._d&&ca(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Xn(e,t){if(Kn===null)return e;let n=Wa(Kn),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,c=s]=t[e];i&&(b(i)&&(i={mounted:i,updated:i}),i.deep&&Tn(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:c}))}return e}function Zn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(nt(),Dn(c,n,8,[e.el,s,e,t]),rt())}}const Qn=Symbol(`_vte`),$n=e=>e.__isTeleport,er=Symbol(`_leaveCb`),tr=Symbol(`_enterCb`);function nr(e,t){e.shapeFlag&6&&e.component?(e.transition=t,nr(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}
/*! #__NO_SIDE_EFFECTS__ */
function rr(e,t){return b(e)?(()=>p({name:e.name},t,{setup:e}))():e}function ir(e){e.ids=[e.ids[0]+ e.ids[2]+++`-`,0,0]}function ar(e){let t=ka(),n=cn(null);if(t){let r=t.refs===s?t.refs={}:t.refs,i;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:e=>n.value=e})}let r=n;return r}function or(e,t,n,r,i=!1){if(_(e)){e.forEach((e,a)=>or(e,t&&(_(t)?t[a]:t),n,r,i));return}if(lr(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&or(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?Wa(r.component):r.el,o=i?null:a,{i:c,r:l}=e,u=t&&t.r,d=c.refs===s?c.refs={}:c.refs,f=c.setupState,p=T(f),h=f===s?()=>!1:e=>g(p,e);if(u!=null&&u!==l&&(x(u)?(d[u]=null,h(u)&&(f[u]=null)):E(u)&&(u.value=null)),b(l))En(l,c,12,[o,d]);else{let t=x(l),r=E(l);if(t||r){let s=()=>{if(e.f){let n=t?h(l)?f[l]:d[l]:l.value;i?_(n)&&m(n,a):_(n)?n.includes(a)||n.push(a):t?(d[l]=[a],h(l)&&(f[l]=d[l])):(l.value=[a],e.k&&(d[e.k]=l.value))}else t?(d[l]=o,h(l)&&(f[l]=o)):r&&(l.value=o,e.k&&(d[e.k]=o))};o?(s.id=-1,wi(s,n)):s()}}}const sr=ye().requestIdleCallback||(e=>setTimeout(e,1)),cr=ye().cancelIdleCallback||(e=>clearTimeout(e)),lr=e=>!!e.type.__asyncLoader,ur=e=>e.type.__isKeepAlive;function dr(e,t){pr(e,`a`,t)}function fr(e,t){pr(e,`da`,t)}function pr(e,t,n=Oa){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(hr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)ur(e.parent.vnode)&&mr(r,t,n,e),e=e.parent}}function mr(e,t,n,r){let i=hr(t,e,r,!0);Sr(()=>{m(r[t],i)},n)}function hr(e,t,n=Oa,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{nt();let i=Ma(n),a=Dn(t,n,e,r);return i(),rt(),a};return r?i.unshift(a):i.push(a),a}}const gr=e=>(t,n=Oa)=>{(!Fa||e===`sp`)&&hr(e,(...e)=>t(...e),n)},_r=gr(`bm`),vr=gr(`m`),yr=gr(`bu`),br=gr(`u`),xr=gr(`bum`),Sr=gr(`um`),Cr=gr(`sp`),wr=gr(`rtg`),Tr=gr(`rtc`);function Er(e,t=Oa){hr(`ec`,e,t)}const Dr=Symbol.for(`v-ndc`);function Or(e,t,n,r){let i,a=n&&n[r],o=_(e);if(o||x(e)){let n=o&&$t(e),r=!1,s=!1;n&&(r=!tn(e),s=en(e),e=_t(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?on(an(e[n])):an(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(C(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}function kr(e,t,n={},r,i){if(Kn.ce||Kn.parent&&lr(Kn.parent)&&Kn.parent.ce)return t!==`default`&&(n.name=t),k(),ua(ea,null,[M(`slot`,n,r&&r())],64);let a=e[t];a&&a._c&&(a._d=!1),k();let o=a&&Ar(a(n)),s=n.key||o&&o.key,c=ua(ea,{key:(s&&!S(s)?s:`_${t}`)+(!o&&r?`_fb`:``)},o||(r?r():[]),o&&e._===1?64:-2);return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),a&&a._c&&(a._d=!0),c}function Ar(e){return e.some(e=>da(e)?!(e.type===na||e.type===ea&&!Ar(e.children)):!0)?e:null}const jr=e=>e?Pa(e)?Wa(e):jr(e.parent):null,Mr=p(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>jr(e.parent),$root:e=>jr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Hr(e),$forceUpdate:e=>e.f||=()=>{zn(e.update)},$nextTick:e=>e.n||=Ln.bind(e.proxy),$watch:e=>zi.bind(e)}),Nr=(e,t)=>e!==s&&!e.__isScriptSetup&&g(e,t),Pr={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:c,appContext:l}=e,u;if(t[0]!==`$`){let c=o[t];if(c!==void 0)switch(c){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(Nr(r,t))return o[t]=1,r[t];else if(i!==s&&g(i,t))return o[t]=2,i[t];else if((u=e.propsOptions[0])&&g(u,t))return o[t]=3,a[t];else if(n!==s&&g(n,t))return o[t]=4,n[t];else Lr&&(o[t]=0)}let d=Mr[t],f,p;if(d)return t===`$attrs`&&pt(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[t]))return f;if(n!==s&&g(n,t))return o[t]=4,n[t];if(p=l.config.globalProperties,g(p,t))return p[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return Nr(i,t)?(i[t]=n,!0):r!==s&&g(r,t)?(r[t]=n,!0):g(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,propsOptions:a}},o){let c;return!!n[o]||e!==s&&g(e,o)||Nr(t,o)||(c=a[0])&&g(c,o)||g(r,o)||g(Mr,o)||g(i.config.globalProperties,o)},defineProperty(e,t,n){return n.get==null?g(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Fr(e){return _(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function Ir(e,t){return!e||!t?e||t:_(e)&&_(t)?e.concat(t):p({},Fr(e),Fr(t))}let Lr=!0;function Rr(e){let t=Hr(e),n=e.proxy,r=e.ctx;Lr=!1,t.beforeCreate&&Br(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:u,created:d,beforeMount:f,mounted:p,beforeUpdate:m,updated:h,activated:g,deactivated:v,beforeDestroy:y,beforeUnmount:x,destroyed:S,unmounted:ee,render:te,renderTracked:ne,renderTriggered:re,errorCaptured:ie,serverPrefetch:ae,expose:oe,inheritAttrs:se,components:ce,directives:le,filters:ue}=t,de=null;if(u&&zr(u,r,de),o)for(let e in o){let t=o[e];b(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);C(t)&&(e.data=Yt(t))}if(Lr=!0,a)for(let e in a){let t=a[e],i=b(t)?t.bind(n,n):b(t.get)?t.get.bind(n,n):l,o=!b(t)&&b(t.set)?t.set.bind(n):l,s=N({get:i,set:o});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>s.value,set:e=>s.value=e})}if(s)for(let e in s)Vr(s[e],r,n,e);if(c){let e=b(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{ni(t,e[t])})}d&&Br(d,e,`c`);function fe(e,t){_(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(fe(_r,f),fe(vr,p),fe(yr,m),fe(br,h),fe(dr,g),fe(fr,v),fe(Er,ie),fe(Tr,ne),fe(wr,re),fe(xr,x),fe(Sr,ee),fe(Cr,ae),_(oe))if(oe.length){let t=e.exposed||={};oe.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t})})}else e.exposed||={};te&&e.render===l&&(e.render=te),se!=null&&(e.inheritAttrs=se),ce&&(e.components=ce),le&&(e.directives=le),ae&&ir(e)}function zr(e,t,n=l){for(let n in _(e)&&(e=qr(e)),e){let r=e[n],i;i=C(r)?`default`in r?ri(r.from||n,r.default,!0):ri(r.from||n):ri(r),E(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Br(e,t,n){Dn(_(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Vr(e,t,n,r){let i=r.includes(`.`)?Bi(n,r):()=>n[r];if(x(e)){let n=t[e];b(n)&&Li(i,n)}else if(b(e))Li(i,e.bind(n));else if(C(e))if(_(e))e.forEach(e=>Vr(e,t,n,r));else{let r=b(e.handler)?e.handler.bind(n):t[e.handler];b(r)&&Li(i,r,e)}}function Hr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Ur(c,e,o,!0)),Ur(c,t,o)),C(t)&&a.set(t,c),c}function Ur(e,t,n,r=!1){let{mixins:i,extends:a}=t;for(let o in a&&Ur(e,a,n,!0),i&&i.forEach(t=>Ur(e,t,n,!0)),t)if(!(r&&o===`expose`)){let r=Wr[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const Wr={data:Gr,props:Xr,emits:Xr,methods:Yr,computed:Yr,beforeCreate:Jr,created:Jr,beforeMount:Jr,mounted:Jr,beforeUpdate:Jr,updated:Jr,beforeDestroy:Jr,beforeUnmount:Jr,destroyed:Jr,unmounted:Jr,activated:Jr,deactivated:Jr,errorCaptured:Jr,serverPrefetch:Jr,components:Yr,directives:Yr,watch:Zr,provide:Gr,inject:Kr};function Gr(e,t){return t?e?function(){return p(b(e)?e.call(this,this):e,b(t)?t.call(this,this):t)}:t:e}function Kr(e,t){return Yr(qr(e),qr(t))}function qr(e){if(_(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Jr(e,t){return e?[...new Set([].concat(e,t))]:t}function Yr(e,t){return e?p(Object.create(null),e,t):t}function Xr(e,t){return e?_(e)&&_(t)?[...new Set([...e,...t])]:p(Object.create(null),Fr(e),Fr(t??{})):t}function Zr(e,t){if(!e)return t;if(!t)return e;let n=p(Object.create(null),e);for(let r in t)n[r]=Jr(e[r],t[r]);return n}function Qr(){return{app:null,config:{isNativeTag:u,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let $r=0;function ei(e,t){return function(n,r=null){b(n)||(n=p({},n)),r!=null&&!C(r)&&(r=null);let i=Qr(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:$r++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:qa,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&b(e.install)?(a.add(e),e.install(c,...t)):b(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||M(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Wa(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(Dn(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=ti;ti=c;try{return e()}finally{ti=t}}};return c}}let ti=null;function ni(e,t){if(Oa){let n=Oa.provides,r=Oa.parent&&Oa.parent.provides;r===n&&(n=Oa.provides=Object.create(r)),n[e]=t}}function ri(e,t,n=!1){let r=Oa||Kn;if(r||ti){let i=ti?ti._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&b(t)?t.call(r&&r.proxy):t}}function ii(){return!!(Oa||Kn||ti)}const ai={},oi=()=>Object.create(ai),si=e=>Object.getPrototypeOf(e)===ai;function ci(e,t,n,r=!1){let i={},a=oi();for(let n in e.propsDefaults=Object.create(null),ui(e,t,i,a),e.propsOptions[0])n in i||(i[n]=void 0);n?e.props=r?i:Xt(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function li(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=T(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Gi(e.emitsOptions,o))continue;let u=t[o];if(c)if(g(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=le(o);i[t]=di(c,s,t,u,e,!1)}else u!==a[o]&&(a[o]=u,l=!0)}}}else{ui(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!g(t,a)&&((r=de(a))===a||!g(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=di(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!g(t,e))&&(delete a[e],l=!0)}l&&mt(e.attrs,`set`,``)}function ui(e,t,n,r){let[i,a]=e.propsOptions,o=!1,c;if(t)for(let s in t){if(oe(s))continue;let l=t[s],u;i&&g(i,u=le(s))?!a||!a.includes(u)?n[u]=l:(c||={})[u]=l:Gi(e.emitsOptions,s)||(!(s in r)||l!==r[s])&&(r[s]=l,o=!0)}if(a){let t=T(n),r=c||s;for(let o=0;o<a.length;o++){let s=a[o];n[s]=di(i,t,s,r[s],e,!g(r,s))}}return o}function di(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=g(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&b(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Ma(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===de(n))&&(r=!0))}return r}const fi=new WeakMap;function pi(e,t,n=!1){let r=n?fi:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},l=[],u=!1;if(!b(e)){let r=e=>{u=!0;let[n,r]=pi(e,t,!0);p(o,n),r&&l.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!u)return C(e)&&r.set(e,c),c;if(_(a))for(let e=0;e<a.length;e++){let t=le(a[e]);mi(t)&&(o[t]=s)}else if(a)for(let e in a){let t=le(e);if(mi(t)){let n=a[e],r=o[t]=_(n)||b(n)?{type:n}:p({},n),i=r.type,s=!1,c=!0;if(_(i))for(let e=0;e<i.length;++e){let t=i[e],n=b(t)&&t.name;if(n===`Boolean`){s=!0;break}else n===`String`&&(c=!1)}else s=b(i)&&i.name===`Boolean`;r[0]=s,r[1]=c,(s||g(r,`default`))&&l.push(t)}}let d=[o,l];return C(e)&&r.set(e,d),d}function mi(e){return e[0]!==`$`&&!oe(e)}const hi=e=>e[0]===`_`||e===`$stable`,gi=e=>_(e)?e.map(ba):[ba(e)],_i=(e,t,n)=>{if(t._n)return t;let r=Yn((...e)=>gi(t(...e)),n);return r._c=!1,r},vi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(hi(n))continue;let i=e[n];if(b(i))t[n]=_i(n,i,r);else if(i!=null){let e=gi(i);t[n]=()=>e}}},yi=(e,t)=>{let n=gi(t);e.slots.default=()=>n},bi=(e,t,n)=>{for(let r in t)(n||!hi(r))&&(e[r]=t[r])},xi=(e,t,n)=>{let r=e.slots=oi();if(e.vnode.shapeFlag&32){let e=t._;e?(bi(r,t,n),n&&ge(r,`_`,e,!0)):vi(t,r)}else t&&yi(e,t)},Si=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=s;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:bi(i,t,n):(a=!t.$stable,vi(t,i)),o=t}else t&&(yi(e,t),o={default:1});if(a)for(let e in i)!hi(e)&&o[e]==null&&delete i[e]};function Ci(){let e=[]}const wi=$i;function Ti(e){return Ei(e)}function Ei(e,t){Ci();let n=ye();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=l,insertStaticContent:v}=e,y=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!fa(e,t)&&(r=De(e),Se(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case ta:b(e,t,n,r);break;case na:x(e,t,n,r);break;case ra:e??S(t,n,r,o);break;case ea:ue(e,t,n,r,i,a,o,s,c);break;default:d&1?ne(e,t,n,r,i,a,o,s,c):d&6?de(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,Ae)}u!=null&&i&&or(u,e&&e.ref,a,t||e,!t)},b=(e,t,n,i)=>{if(e==null)r(t.el=u(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},x=(e,t,n,i)=>{e==null?r(t.el=d(t.children||``),n,i):t.el=e.el},S=(e,t,n,r)=>{[e.el,e.anchor]=v(e.children,t,n,r,e.el,e.anchor)},C=(e,t,n,r)=>{if(t.children!==e.children){let i=h(e.anchor);te(e),[t.el,t.anchor]=v(t.children,n,i,r)}else t.el=e.el,t.anchor=e.anchor},ee=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=h(e),r(e,n,i),e=a;r(t,n,i)},te=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),i(e),e=n;i(t)},ne=(e,t,n,r,i,a,o,s,c)=>{t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null?re(t,n,r,i,a,o,s,c):se(e,t,i,a,o,s,c)},re=(e,t,n,i,s,c,l,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=o(e.type,c,m&&m.is,m),h&8?p(d,e.children):h&16&&ae(e.children,d,null,i,s,Di(e,c),l,u),_&&Zn(e,null,i,`created`),ie(d,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!oe(e)&&a(d,e,null,m[e],c,i);`value`in m&&a(d,`value`,null,m.value,c),(f=m.onVnodeBeforeMount)&&wa(f,i,e)}_&&Zn(e,null,i,`beforeMount`);let v=ki(s,g);v&&g.beforeEnter(d),r(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&wi(()=>{f&&wa(f,i,e),v&&g.enter(d),_&&Zn(e,null,i,`mounted`)},s)},ie=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Qi(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ie(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},ae=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?xa(e[l]):ba(e[l]);y(null,c,t,n,r,i,a,o,s)}},se=(e,t,n,r,i,o,c)=>{let l=t.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=t;u|=e.patchFlag&16;let m=e.props||s,h=t.props||s,g;if(n&&Oi(n,!1),(g=h.onVnodeBeforeUpdate)&&wa(g,n,t,e),f&&Zn(t,e,n,`beforeUpdate`),n&&Oi(n,!0),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ce(e.dynamicChildren,d,l,n,r,Di(t,i),o):c||_e(e,t,l,null,n,r,Di(t,i),o,!1),u>0){if(u&16)le(l,m,h,n,i);else if(u&2&&m.class!==h.class&&a(l,`class`,null,h.class,i),u&4&&a(l,`style`,m.style,h.style,i),u&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=m[r],s=h[r];(s!==o||r===`value`)&&a(l,r,o,s,i,n)}}u&1&&e.children!==t.children&&p(l,t.children)}else !c&&d==null&&le(l,m,h,n,i);((g=h.onVnodeUpdated)||f)&&wi(()=>{g&&wa(g,n,t,e),f&&Zn(t,e,n,`updated`)},r)},ce=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el&&(c.type===ea||!fa(c,l)||c.shapeFlag&198)?m(c.el):n;y(c,l,u,null,r,i,a,o,!0)}},le=(e,t,n,r,i)=>{if(t!==n){if(t!==s)for(let o in t)!oe(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(oe(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},ue=(e,t,n,i,a,o,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(r(d,n,i),r(f,n,i),ae(t.children||[],n,f,a,o,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren?(ce(e.dynamicChildren,m,n,a,o,s,c),(t.key!=null||a&&t===a.subTree)&&Ai(e,t,!0)):_e(e,t,n,f,a,o,s,c,l)},de=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):fe(t,n,r,i,a,o,c):pe(e,t,c)},fe=(e,t,n,r,i,a,o)=>{let s=e.component=Da(e,r,i);if(ur(e)&&(s.ctx.renderer=Ae),Ia(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,me,o),!e.el){let e=s.subTree=M(na);x(null,e,t,n)}}else me(s,e,t,n,i,a,o)},pe=(e,t,n)=>{let r=t.component=e.component;if(Yi(e,t,n))if(r.asyncDep&&!r.asyncResolved){ge(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},me=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:c,vnode:l}=e;{let n=Mi(e);if(n){t&&(t.el=l.el,ge(e,t,o)),n.asyncDep.then(()=>{e.isUnmounted||s()});return}}let u=t,d;Oi(e,!1),t?(t.el=l.el,ge(e,t,o)):t=l,n&&he(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&wa(d,c,t,l),Oi(e,!0);let f=Ki(e),p=e.subTree;e.subTree=f,y(p,f,m(p.el),De(p),e,i,a),t.el=f.el,u===null&&Zi(e,f.el),r&&wi(r,i),(d=t.props&&t.props.onVnodeUpdated)&&wi(()=>wa(d,c,t,l),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=lr(t);if(Oi(e,!1),l&&he(l),!m&&(o=c&&c.onVnodeBeforeMount)&&wa(o,d,t),Oi(e,!0),s&&Me){let t=()=>{e.subTree=Ki(e),Me(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._injectChildStyle(p);let o=e.subTree=Ki(e);y(null,o,n,r,e,i,a),t.el=o.el}if(u&&wi(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;wi(()=>wa(o,d,e),i)}(t.shapeFlag&256||d&&lr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&wi(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Ve(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>zn(u),Oi(e,!0),l()},ge=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,li(e,t.props,r,n),Si(e,t.children,n),nt(),Hn(e),rt()},_e=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){be(l,d,n,r,i,a,o,s,c);return}else if(f&256){ve(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&Ee(l,i,a),d!==l&&p(n,d)):u&16?m&16?be(l,d,n,r,i,a,o,s,c):Ee(l,i,a,!0):(u&8&&p(n,``),m&16&&ae(d,n,r,i,a,o,s,c))},ve=(e,t,n,r,i,a,o,s,l)=>{e||=c,t||=c;let u=e.length,d=t.length,f=Math.min(u,d),p;for(p=0;p<f;p++){let r=t[p]=l?xa(t[p]):ba(t[p]);y(e[p],r,n,null,i,a,o,s,l)}u>d?Ee(e,i,a,!0,!1,f):ae(t,n,r,i,a,o,s,l,f)},be=(e,t,n,r,i,a,o,s,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let r=e[u],c=t[u]=l?xa(t[u]):ba(t[u]);if(fa(r,c))y(r,c,n,null,i,a,o,s,l);else break;u++}for(;u<=f&&u<=p;){let r=e[f],c=t[p]=l?xa(t[p]):ba(t[p]);if(fa(r,c))y(r,c,n,null,i,a,o,s,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,c=e<d?t[e].el:r;for(;u<=p;)y(null,t[u]=l?xa(t[u]):ba(t[u]),n,c,i,a,o,s,l),u++}}else if(u>p)for(;u<=f;)Se(e[u],i,a,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?xa(t[u]):ba(t[u]);e.key!=null&&g.set(e.key,u)}let _,v=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let r=e[u];if(v>=b){Se(r,i,a,!0);continue}let c;if(r.key!=null)c=g.get(r.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&fa(r,t[_])){c=_;break}c===void 0?Se(r,i,a,!0):(C[c-h]=u+1,c>=S?S=c:x=!0,y(r,t[c],n,null,i,a,o,s,l),v++)}let ee=x?ji(C):c;for(_=ee.length-1,u=b-1;u>=0;u--){let e=h+u,c=t[e],f=e+1<d?t[e+1].el:r;C[u]===0?y(null,c,n,f,i,a,o,s,l):x&&(_<0||u!==ee[_]?xe(c,n,f,2):_--)}}},xe=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){xe(e.component.subTree,t,n,a);return}if(d&128){e.suspense.move(t,n,a);return}if(d&64){c.move(e,t,n,Ae);return}if(c===ea){r(s,t,n);for(let e=0;e<u.length;e++)xe(u[e],t,n,a);r(e.anchor,t,n);return}if(c===ra){ee(e,t,n);return}let f=a!==2&&d&1&&l;if(f)if(a===0)l.beforeEnter(s),r(s,t,n),wi(()=>l.enter(s),o);else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}else r(s,t,n)},Se=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p}=e;if(d===-2&&(i=!1),s!=null&&(nt(),or(s,null,n,e,!0),rt()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let m=u&1&&f,h=!lr(e),g;if(h&&(g=o&&o.onVnodeBeforeUnmount)&&wa(g,t,e),u&6)Te(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}m&&Zn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,Ae,r):l&&!l.hasOnce&&(a!==ea||d>0&&d&64)?Ee(l,t,n,!1,!0):(a===ea&&d&384||!i&&u&16)&&Ee(c,t,n),r&&Ce(e)}(h&&(g=o&&o.onVnodeUnmounted)||m)&&wi(()=>{g&&wa(g,t,e),m&&Zn(e,null,t,`unmounted`)},n)},Ce=e=>{let{type:t,el:n,anchor:r,transition:a}=e;if(t===ea){we(n,r);return}if(t===ra){te(e);return}let o=()=>{i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(e.shapeFlag&1&&a&&!a.persisted){let{leave:t,delayLeave:r}=a,i=()=>t(n,o);r?r(e.el,o,i):i()}else o()},we=(e,t)=>{let n;for(;e!==t;)n=h(e),i(e),e=n;i(t)},Te=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l,parent:u,slots:{__:d}}=e;Ni(c),Ni(l),r&&he(r),u&&_(d)&&d.forEach(e=>{u.renderCache[e]=void 0}),i.stop(),a&&(a.flags|=8,Se(o,e,t,n)),s&&wi(s,t),wi(()=>{e.isUnmounted=!0},t),t&&t.pendingBranch&&!t.isUnmounted&&e.asyncDep&&!e.asyncResolved&&e.suspenseId===t.pendingId&&(t.deps--,t.deps===0&&t.resolve())},Ee=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)Se(e[o],t,n,r,i)},De=e=>{if(e.shapeFlag&6)return De(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Qn];return n?h(n):t},Oe=!1,ke=(e,t,n)=>{e==null?t._vnode&&Se(t._vnode,null,null,!0):y(t._vnode||null,e,t,null,null,null,n),t._vnode=e,Oe||(Oe=!0,Hn(),Un(),Oe=!1)},Ae={p:y,um:Se,m:xe,r:Ce,mt:fe,mc:ae,pc:_e,pbc:ce,n:De,o:e},je,Me;return t&&([je,Me]=t(Ae)),{render:ke,hydrate:je,createApp:ei(ke,je)}}function Di({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Oi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ki(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ai(e,t,n=!1){let r=e.children,i=t.children;if(_(r)&&_(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=xa(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Ai(t,a)),a.type===ta&&(a.el=t.el),a.type===na&&!a.el&&(a.el=t.el)}}function ji(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=t[o];return n}function Mi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Mi(t)}function Ni(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}const Pi=Symbol.for(`v-scx`),Fi=()=>{{let e=ri(Pi);return e}};function Ii(e,t){return Ri(e,null,{flush:`sync`})}function Li(e,t,n){return Ri(e,t,n)}function Ri(e,t,n=s){let{immediate:r,deep:i,flush:a,once:o}=n,c=p({},n),u=t&&r||!t&&a!==`post`,d;if(Fa){if(a===`sync`){let e=Fi();d=e.__watcherHandles||=[]}else if(!u){let e=()=>{};return e.stop=l,e.resume=l,e.pause=l,e}}let f=Oa;c.call=(e,t,n)=>Dn(e,f,t,n);let m=!1;a===`post`?c.scheduler=e=>{wi(e,f&&f.suspense)}:a!==`sync`&&(m=!0,c.scheduler=(e,t)=>{t?e():zn(e)}),c.augmentJob=e=>{t&&(e.flags|=4),m&&(e.flags|=2,f&&(e.id=f.uid,e.i=f))};let h=wn(e,t,c);return Fa&&(d?d.push(h):u&&h()),h}function zi(e,t,n){let r=this.proxy,i=x(e)?e.includes(`.`)?Bi(r,e):()=>r[e]:e.bind(r,r),a;b(t)?a=t:(a=t.handler,n=t);let o=Ma(this),s=Ri(i,a.bind(r),n);return o(),s}function Bi(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}function Vi(e,t,n=s){let r=ka(),i=le(t),a=de(t),o=Hi(e,i),c=mn((o,c)=>{let l,u=s,d;return Ii(()=>{let t=e[i];me(l,t)&&(l=t,c())}),{get(){return o(),n.get?n.get(l):l},set(e){let o=n.set?n.set(e):e;if(!me(o,l)&&!(u!==s&&me(e,u)))return;let f=r.vnode.props;f&&(t in f||i in f||a in f)&&(`onUpdate:${t}`in f||`onUpdate:${i}`in f||`onUpdate:${a}`in f)||(l=e,c()),r.emit(`update:${t}`,o),me(e,o)&&me(e,u)&&!me(o,d)&&c(),u=e,d=o}}});return c[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||s:c,done:!1}:{done:!0}}}},c}const Hi=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${le(t)}Modifiers`]||e[`${de(t)}Modifiers`];function Ui(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||s,i=n,a=t.startsWith(`update:`),o=a&&Hi(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>x(e)?e.trim():e)),o.number&&(i=n.map(_e)));let c,l=r[c=pe(t)]||r[c=pe(le(t))];!l&&a&&(l=r[c=pe(de(t))]),l&&Dn(l,e,6,i);let u=r[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,Dn(u,e,6,i)}}function Wi(e,t,n=!1){let r=t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!b(e)){let r=e=>{let n=Wi(e,t,!0);n&&(s=!0,p(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(C(e)&&r.set(e,null),null):(_(a)?a.forEach(e=>o[e]=null):p(o,a),C(e)&&r.set(e,o),o)}function Gi(e,t){return!e||!d(t)?!1:(t=t.slice(2).replace(/Once$/,``),g(e,t[0].toLowerCase()+t.slice(1))||g(e,de(t))||g(e,t))}function Ki(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Jn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=ba(l.call(t,e,u,d,m,p,h)),y=s}else{let e=t;v=ba(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),y=t.props?s:qi(s)}}catch(t){ia.length=0,On(t,e,1),v=M(na)}let b=v,x;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(f)&&(y=Ji(y,a)),b=_a(b,y,!1,!0))}return n.dirs&&(b=_a(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&nr(b,n.transition),v=b,Jn(_),v}const qi=e=>{let t;for(let n in e)(n===`class`||n===`style`||d(n))&&((t||={})[n]=e[n]);return t},Ji=(e,t)=>{let n={};for(let r in e)(!f(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Yi(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Xi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(o[n]!==r[n]&&!Gi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?Xi(r,o,l):!0:!!o;return!1}function Xi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(t[a]!==e[a]&&!Gi(n,a))return!0}return!1}function Zi({vnode:e,parent:t},n){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}const Qi=e=>e.__isSuspense;function $i(e,t){t&&t.pendingBranch?_(e)?t.effects.push(...e):t.effects.push(e):Vn(e)}const ea=Symbol.for(`v-fgt`),ta=Symbol.for(`v-txt`),na=Symbol.for(`v-cmt`),ra=Symbol.for(`v-stc`),ia=[];let aa=null;function k(e=!1){ia.push(aa=e?null:[])}function oa(){ia.pop(),aa=ia[ia.length-1]||null}let sa=1;function ca(e,t=!1){sa+=e,e<0&&aa&&t&&(aa.hasOnce=!0)}function la(e){return e.dynamicChildren=sa>0?aa||c:null,oa(),sa>0&&aa&&aa.push(e),e}function A(e,t,n,r,i,a){return la(j(e,t,n,r,i,a,!0))}function ua(e,t,n,r,i){return la(M(e,t,n,r,i,!0))}function da(e){return e?e.__v_isVNode===!0:!1}function fa(e,t){return e.type===t.type&&e.key===t.key}const pa=({key:e})=>e??null,ma=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:x(e)||E(e)||b(e)?{i:Kn,r:e,k:t,f:!!n}:e);function j(e,t=null,n=null,r=0,i=null,a=e===ea?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&pa(t),ref:t&&ma(t),scopeId:qn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Kn};return s?(Sa(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=x(n)?8:16),sa>0&&!o&&aa&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&aa.push(c),c}const M=ha;function ha(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Dr)&&(e=na),da(e)){let r=_a(e,t,!0);return n&&Sa(r,n),sa>0&&!a&&aa&&(r.shapeFlag&6?aa[aa.indexOf(e)]=r:aa.push(r)),r.patchFlag=-2,r}if(Ga(e)&&(e=e.__vccOpts),t){t=ga(t);let{class:e,style:n}=t;e&&!x(e)&&(t.class=Te(e)),C(n)&&(nn(n)&&!_(n)&&(n=p({},n)),t.style=be(n))}let o=x(e)?1:Qi(e)?128:$n(e)?64:C(e)?4:b(e)?2:0;return j(e,t,n,r,i,o,a,!0)}function ga(e){return e?nn(e)||si(e)?p({},e):e:null}function _a(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?Ca(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&pa(l),ref:t&&t.ref?n&&a?_(a)?a.concat(ma(t)):[a,ma(t)]:ma(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ea?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&_a(e.ssContent),ssFallback:e.ssFallback&&_a(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&nr(u,c.clone(u)),u}function va(e=` `,t=0){return M(ta,null,e,t)}function ya(e=``,t=!1){return t?(k(),ua(na,null,e)):M(na,null,e)}function ba(e){return e==null||typeof e==`boolean`?M(na):_(e)?M(ea,null,e.slice()):da(e)?xa(e):M(ta,null,String(e))}function xa(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:_a(e)}function Sa(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(_(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),Sa(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!si(t)?t._ctx=Kn:r===3&&Kn&&(Kn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else b(t)?(t={default:t,_ctx:Kn},n=32):(t=String(t),r&64?(n=16,t=[va(t)]):n=8);e.children=t,e.shapeFlag|=n}function Ca(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=Te([t.class,r.class]));else if(e===`style`)t.style=be([t.style,r.style]);else if(d(e)){let n=t[e],i=r[e];i&&n!==i&&!(_(n)&&n.includes(i))&&(t[e]=n?[].concat(n,i):i)}else e!==``&&(t[e]=r[e])}return t}function wa(e,t,n,r=null){Dn(e,t,7,[n,r])}const Ta=Qr();let Ea=0;function Da(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||Ta,a={uid:Ea++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ie(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:pi(r,i),emitsOptions:Wi(r,i),emit:null,emitted:null,propsDefaults:s,inheritAttrs:r.inheritAttrs,ctx:s,data:s,props:s,attrs:s,slots:s,refs:s,setupState:s,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Ui.bind(null,a),e.ce&&e.ce(a),a}let Oa=null;const ka=()=>Oa||Kn;let Aa,ja;{let e=ye(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Aa=t(`__VUE_INSTANCE_SETTERS__`,e=>Oa=e),ja=t(`__VUE_SSR_SETTERS__`,e=>Fa=e)}const Ma=e=>{let t=Oa;return Aa(e),e.scope.on(),()=>{e.scope.off(),Aa(t)}},Na=()=>{Oa&&Oa.scope.off(),Aa(null)};function Pa(e){return e.vnode.shapeFlag&4}let Fa=!1;function Ia(e,t=!1,n=!1){t&&ja(t);let{props:r,children:i}=e.vnode,a=Pa(e);ci(e,r,a,t),xi(e,i,n||t);let o=a?La(e,t):void 0;return t&&ja(!1),o}function La(e,t){var n;let r=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Pr);let{setup:i}=r;if(i){nt();let n=e.setupContext=i.length>1?Ua(e):null,r=Ma(e),a=En(i,e,0,[e.props,n]),o=ee(a);if(rt(),r(),(o||e.sp)&&!lr(e)&&ir(e),o){if(a.then(Na,Na),t)return a.then(n=>{Ra(e,n,t)}).catch(t=>{On(t,e,0)});e.asyncDep=a}else Ra(e,a,t)}else Va(e,t)}function Ra(e,t,n){b(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:C(t)&&(e.setupState=fn(t)),Va(e,n)}let za,Ba;function Va(e,t,n){let r=e.type;if(!e.render){if(!t&&za&&!r.render){let t=r.template||Hr(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r,s=p(p({isCustomElement:n,delimiters:a},i),o);r.render=za(t,s)}}e.render=r.render||l,Ba&&Ba(e)}{let t=Ma(e);nt();try{Rr(e)}finally{rt(),t()}}}const Ha={get(e,t){return pt(e,`get`,``),e[t]}};function Ua(e){let t=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Ha),slots:e.slots,emit:e.emit,expose:t}}function Wa(e){return e.exposed?e.exposeProxy||=new Proxy(fn(rn(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Mr)return Mr[n](e)},has(e,t){return t in e||t in Mr}}):e.proxy}function Ga(e){return b(e)&&`__vccOpts`in e}const N=(e,t)=>{let n=yn(e,t,Fa);return n};function Ka(e,t,n){let r=arguments.length;return r===2?C(t)&&!_(t)?da(t)?M(e,null,[t]):M(e,t):M(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&da(n)&&(n=[n]),M(e,t,n))}const qa=`3.5.16`;let Ja;const Ya=typeof window<`u`&&window.trustedTypes;if(Ya)try{Ja=Ya.createPolicy(`vue`,{createHTML:e=>e})}catch{}const Xa=Ja?e=>Ja.createHTML(e):e=>e,Za=`http://www.w3.org/2000/svg`,Qa=`http://www.w3.org/1998/Math/MathML`,$a=typeof document<`u`?document:null,eo=$a&&$a.createElement(`template`),to={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?$a.createElementNS(Za,e):t===`mathml`?$a.createElementNS(Qa,e):n?$a.createElement(e,{is:n}):$a.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>$a.createTextNode(e),createComment:e=>$a.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>$a.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{eo.innerHTML=Xa(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=eo.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},no=Symbol(`_vtc`);function ro(e,t,n){let r=e[no];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}const io=Symbol(`_vod`),ao=Symbol(`_vsh`),oo={beforeMount(e,{value:t},{transition:n}){e[io]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):so(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),so(e,!0),r.enter(e)):r.leave(e,()=>{so(e,!1)}):so(e,t))},beforeUnmount(e,{value:t}){so(e,t)}};function so(e,t){e.style.display=t?e[io]:`none`,e[ao]=!t}const co=Symbol(``),lo=/(^|;)\s*display\s*:/;function uo(e,t,n){let r=e.style,i=x(n),a=!1;if(n&&!i){if(t)if(x(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??po(r,t,``)}else for(let e in t)n[e]??po(r,e,``);for(let e in n)e===`display`&&(a=!0),po(r,e,n[e])}else if(i){if(t!==n){let e=r[co];e&&(n+=`;`+e),r.cssText=n,a=lo.test(n)}}else t&&e.removeAttribute(`style`);io in e&&(e[io]=a?r.display:``,e[ao]&&(r.display=`none`))}const fo=/\s*!important$/;function po(e,t,n){if(_(n))n.forEach(n=>po(e,t,n));else if(n??=``,t.startsWith(`--`))e.setProperty(t,n);else{let r=go(e,t);fo.test(n)?e.setProperty(de(r),n.replace(fo,``),`important`):e[r]=n}}const mo=[`Webkit`,`Moz`,`ms`],ho={};function go(e,t){let n=ho[t];if(n)return n;let r=le(t);if(r!==`filter`&&r in e)return ho[t]=r;r=fe(r);for(let n=0;n<mo.length;n++){let i=mo[n]+r;if(i in e)return ho[t]=i}return t}const _o=`http://www.w3.org/1999/xlink`;function vo(e,t,n,r,i,a=De(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(_o,t.slice(6,t.length)):e.setAttributeNS(_o,t,n):n==null||a&&!ke(n)?e.removeAttribute(t):e.setAttribute(t,a?``:S(n)?String(n):n)}function yo(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Xa(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ke(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function bo(e,t,n,r){e.addEventListener(t,n,r)}function xo(e,t,n,r){e.removeEventListener(t,n,r)}const So=Symbol(`_vei`);function Co(e,t,n,r,i=null){let a=e[So]||(e[So]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=To(t);if(r){let o=a[t]=ko(r,i);bo(e,n,o,s)}else o&&(xo(e,n,o,s),a[t]=void 0)}}const wo=/(?:Once|Passive|Capture)$/;function To(e){let t;if(wo.test(e)){t={};let n;for(;n=e.match(wo);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}let n=e[2]===`:`?e.slice(3):de(e.slice(2));return[n,t]}let Eo=0;const Do=Promise.resolve(),Oo=()=>Eo||(Do.then(()=>Eo=0),Eo=Date.now());function ko(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;Dn(Ao(e,n.value),t,5,[e])};return n.value=e,n.attached=Oo(),n}function Ao(e,t){if(_(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(e=>t=>!t._stopped&&e&&e(t))}else return t}const jo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Mo=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?ro(e,r,o):t===`style`?uo(e,n,r):d(t)?f(t)||Co(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):No(e,t,r,o))?(yo(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&vo(e,t,r,o,a,t!==`value`)):e._isVueCE&&(/[A-Z]/.test(t)||!x(r))?yo(e,le(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),vo(e,t,r,o))};function No(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&jo(t)&&b(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return jo(t)&&x(n)?!1:t in e}const Po=Symbol(`_moveCb`),Fo=Symbol(`_enterCb`),Io=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return _(t)?e=>he(t,e):t};function Lo(e){e.target.composing=!0}function Ro(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}const zo=Symbol(`_assign`),Bo={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e[zo]=Io(i);let a=r||i.props&&i.props.type===`number`;bo(e,t?`change`:`input`,t=>{if(t.target.composing)return;let r=e.value;n&&(r=r.trim()),a&&(r=_e(r)),e[zo](r)}),n&&bo(e,`change`,()=>{e.value=e.value.trim()}),t||(bo(e,`compositionstart`,Lo),bo(e,`compositionend`,Ro),bo(e,`change`,Ro))},mounted(e,{value:t}){e.value=t??``},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[zo]=Io(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?_e(e.value):e.value,c=t??``;s!==c&&(document.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c))}},Vo=[`ctrl`,`shift`,`alt`,`meta`],Ho={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Vo.some(n=>e[`${n}Key`]&&!t.includes(n))},Uo=(e,t)=>{let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=(n,...r)=>{for(let e=0;e<t.length;e++){let r=Ho[t[e]];if(r&&r(n,t))return}return e(n,...r)})},Wo={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},Go=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=n=>{if(!(`key`in n))return;let r=de(n.key);if(t.some(e=>e===r||Wo[e]===r))return e(n)})},Ko=p({patchProp:Mo},to);let qo;function Jo(){return qo||=Ti(Ko)}const Yo=(...e)=>{let t=Jo().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Zo(e);if(!r)return;let i=t._component;!b(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Xo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t};function Xo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Zo(e){if(x(e)){let t=document.querySelector(e);return t}return e}const Qo=typeof document<`u`;function $o(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function es(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&$o(e.default)}const P=Object.assign;function ts(e,t){let n={};for(let r in t){let i=t[r];n[r]=rs(i)?i.map(e):e(i)}return n}const ns=()=>{},rs=Array.isArray,os=/#/g,ss=/&/g,cs=/\//g,ls=/=/g,us=/\?/g,ds=/\+/g,fs=/%5B/g,ps=/%5D/g,ms=/%5E/g,hs=/%60/g,gs=/%7B/g,_s=/%7C/g,vs=/%7D/g,ys=/%20/g;function bs(e){return encodeURI(``+e).replace(_s,`|`).replace(fs,`[`).replace(ps,`]`)}function xs(e){return bs(e).replace(gs,`{`).replace(vs,`}`).replace(ms,`^`)}function Ss(e){return bs(e).replace(ds,`%2B`).replace(ys,`+`).replace(os,`%23`).replace(ss,`%26`).replace(hs,"`").replace(gs,`{`).replace(vs,`}`).replace(ms,`^`)}function Cs(e){return Ss(e).replace(ls,`%3D`)}function ws(e){return bs(e).replace(os,`%23`).replace(us,`%3F`)}function Ts(e){return e==null?``:ws(e).replace(cs,`%2F`)}function Es(e){try{return decodeURIComponent(``+e)}catch{}return``+e}const Ds=/\/$/,Os=e=>e.replace(Ds,``);function ks(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return s<c&&s>=0&&(c=-1),c>-1&&(r=t.slice(0,c),a=t.slice(c+1,s>-1?s:t.length),i=e(a)),s>-1&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=Ls(r??t,n),{fullPath:r+(a&&`?`)+a+o,path:r,query:i,hash:Es(o)}}function As(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function js(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function Ms(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&Ns(t.matched[r],n.matched[i])&&Ps(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Ns(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Ps(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(!Fs(e[n],t[n]))return!1;return!0}function Fs(e,t){return rs(e)?Is(e,t):rs(t)?Is(t,e):e===t}function Is(e,t){return rs(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function Ls(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}const Rs={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};var zs;(function(e){e.pop=`pop`,e.push=`push`})(zs||={});var Bs;(function(e){e.back=`back`,e.forward=`forward`,e.unknown=``})(Bs||={});function Vs(e){if(!e)if(Qo){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),Os(e)}const Hs=/^[^#]+#/;function Us(e,t){return e.replace(Hs,`#`)+t}function Ws(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const Gs=()=>({left:window.scrollX,top:window.scrollY});function Ks(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Ws(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function qs(e,t){let n=history.state?history.state.position-t:-1;return n+e}const Js=new Map;function Ys(e,t){Js.set(e,t)}function Xs(e){let t=Js.get(e);return Js.delete(e),t}let Zs=()=>location.protocol+`//`+location.host;function Qs(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),js(n,``)}let o=js(n,e);return o+r+i}function $s(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Qs(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:zs.pop,direction:u?u>0?Bs.forward:Bs.back:Bs.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){let{history:e}=window;e.state&&e.replaceState(P({},e.state,{scroll:Gs()}),``)}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`beforeunload`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`beforeunload`,u,{passive:!0}),{pauseListeners:c,listen:l,destroy:d}}function ec(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?Gs():null}}function tc(e){let{history:t,location:n}=window,r={value:Qs(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:Zs()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){let o=P({},t.state,ec(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),r.value=e}function s(e,n){let o=P({},i.value,t.state,{forward:e,scroll:Gs()});a(o.current,o,!0);let s=P({},ec(r.value,e,null),{position:o.position+1},n);a(e,s,!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function nc(e){e=Vs(e);let t=tc(e),n=$s(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=P({location:``,base:e,go:r,createHref:Us.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:!0,get:()=>t.state.value}),i}function rc(e){return typeof e==`string`||e&&typeof e==`object`}function ic(e){return typeof e==`string`||typeof e==`symbol`}const ac=Symbol(``);var oc;(function(e){e[e.aborted=4]=`aborted`,e[e.cancelled=8]=`cancelled`,e[e.duplicated=16]=`duplicated`})(oc||={});function sc(e,t){return P(Error(),{type:e,[ac]:!0},t)}function cc(e,t){return e instanceof Error&&ac in e&&(t==null||!!(e.type&t))}const lc=`[^/]+?`,uc={sensitive:!1,strict:!1,start:!0,end:!0},dc=/[.+*?^${}()[\]/\\]/g;function fc(e,t){let n=P({},uc,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=40+(n.sensitive?.25:0);if(o.type===0)r||(i+=`/`),i+=o.value.replace(dc,`\\$&`),s+=40;else if(o.type===1){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||lc;if(u!==lc){s+=10;try{RegExp(`(${u})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=20,c&&(s+=-8),n&&(s+=-20),u===`.*`&&(s+=-50)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(rs(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=rs(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function pc(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function mc(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=pc(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(hc(r))return 1;if(hc(i))return-1}return i.length-r.length}function hc(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const gc={type:0,value:``},_c=/[a-zA-Z0-9_]/;function vc(e){if(!e)return[[]];if(e===`/`)return[[gc]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&(n===0?a.push({type:0,value:l}):n===1||n===2||n===3?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),l=``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==2){r=n,n=4;continue}switch(n){case 0:c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:_c.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}function yc(e,t,n){let r=fc(vc(e.path),n),i=P(r,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function bc(e,t){let n=[],r=new Map;t=Ec({strict:!1,end:!0,sensitive:!1},t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=Sc(e);s.aliasOf=r&&r.record;let l=Ec(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(Sc(P({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=yc(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!wc(d)&&o(e.name)),kc(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:ns}function o(e){if(ic(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=Dc(e,n);n.splice(t,0,e),e.record.name&&!wc(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw sc(1,{location:e});s=i.record.name,a=P(xc(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&xc(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw sc(1,{location:e,currentLocation:t});s=i.record.name,a=P({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:Tc(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function xc(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function Sc(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Cc(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function Cc(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function wc(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Tc(e){return e.reduce((e,t)=>P(e,t.meta),{})}function Ec(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}function Dc(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1,a=mc(e,t[i]);a<0?r=i:n=i+1}let i=Oc(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Oc(e){let t=e;for(;t=t.parent;)if(kc(t)&&mc(e,t)===0)return t}function kc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Ac(e){let t={};if(e===``||e===`?`)return t;let n=e[0]===`?`,r=(n?e.slice(1):e).split(`&`);for(let e=0;e<r.length;++e){let n=r[e].replace(ds,` `),i=n.indexOf(`=`),a=Es(i<0?n:n.slice(0,i)),o=i<0?null:Es(n.slice(i+1));if(a in t){let e=t[a];rs(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function jc(e){let t=``;for(let n in e){let r=e[n];if(n=Cs(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}let i=rs(r)?r.map(e=>e&&Ss(e)):[r&&Ss(r)];i.forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Mc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=rs(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}const Nc=Symbol(``),Pc=Symbol(``),Fc=Symbol(``),Ic=Symbol(``),Lc=Symbol(``);function Rc(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function zc(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(sc(4,{from:n,to:t})):e instanceof Error?c(e):rc(e)?c(sc(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function Bc(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t!==`beforeRouteEnter`&&!o.instances[e])continue;if($o(s)){let c=s.__vccOpts||s,l=c[t];l&&a.push(zc(l,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=es(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=s.__vccOpts||s,l=c[t];return l&&zc(l,n,r,o,e,i)()}))}}return a}function Vc(e){let t=ri(Fc),n=ri(Ic),r=!1,i=null,a=N(()=>{let n=D(e.to);return t.resolve(n)}),o=N(()=>{let{matched:e}=a.value,{length:t}=e,r=e[t-1],i=n.matched;if(!r||!i.length)return-1;let o=i.findIndex(Ns.bind(null,r));if(o>-1)return o;let s=qc(e[t-2]);return t>1&&qc(r)===s&&i[i.length-1].path!==s?i.findIndex(Ns.bind(null,e[t-2])):o}),s=N(()=>o.value>-1&&Kc(n.params,a.value.params)),c=N(()=>o.value>-1&&o.value===n.matched.length-1&&Ps(n.params,a.value.params));function l(n={}){if(Gc(n)){let n=t[D(e.replace)?`replace`:`push`](D(e.to)).catch(ns);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:a,href:N(()=>a.value.href),isActive:s,isExactActive:c,navigate:l}}function Hc(e){return e.length===1?e[0]:e}const Uc=rr({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Vc,setup(e,{slots:t}){let n=Yt(Vc(e)),{options:r}=ri(Fc),i=N(()=>({[Jc(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[Jc(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&Hc(t.default(n));return e.custom?r:Ka(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),Wc=Uc;function Gc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Kc(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!rs(i)||i.length!==r.length||r.some((e,t)=>e!==i[t]))return!1}return!0}function qc(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}const Jc=(e,t,n)=>e??t??n,Yc=rr({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=ri(Lc),i=N(()=>e.route||r.value),a=ri(Pc,0),o=N(()=>{let e=D(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=N(()=>i.value.matched[o.value]);ni(Pc,N(()=>o.value+1)),ni(Nc,s),ni(Lc,i);let c=sn();return Li(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!Ns(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return Xc(n.default,{Component:l,route:r});let u=o.props[a],d=u?u===!0?r.params:typeof u==`function`?u(r):u:null,f=e=>{e.component.isUnmounted&&(o.instances[a]=null)},p=Ka(l,P({},d,t,{onVnodeUnmounted:f,ref:c}));return Xc(n.default,{Component:p,route:r})||p}}});function Xc(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}const Zc=Yc;function Qc(e){let t=bc(e.routes,e),n=e.parseQuery||Ac,r=e.stringifyQuery||jc,i=e.history,a=Rc(),o=Rc(),s=Rc(),c=cn(Rs),l=Rs;Qo&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=ts.bind(null,e=>``+e),d=ts.bind(null,Ts),f=ts.bind(null,Es);function p(e,n){let r,i;return ic(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=P({},a||c.value),typeof e==`string`){let r=ks(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return P(r,o,{params:f(o.params),hash:Es(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=P({},e,{path:ks(n,e.path,a.path).path});else{let t=P({},e.params);for(let e in t)t[e]??delete t[e];o=P({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=As(r,P({},e,{hash:xs(l),path:s.path})),m=i.createHref(p);return P({fullPath:p,hash:l,query:r===jc?Mc(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?ks(n,e,c.value.path):P({},e)}function y(e,t){if(l!==e)return sc(8,{from:t,to:e})}function b(e){return C(e)}function x(e){return b(P(v(e),{replace:!0}))}function S(e){let t=e.matched[e.matched.length-1];if(t&&t.redirect){let{redirect:n}=t,r=typeof n==`function`?n(e):n;return typeof r==`string`&&(r=r.includes(`?`)||r.includes(`#`)?r=v(r):{path:r},r.params={}),P({query:e.query,hash:e.hash,params:r.path==null?e.params:{}},r)}}function C(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=S(n);if(u)return C(P(v(u),{state:typeof u==`object`?P({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&Ms(r,i,n)&&(f=sc(16,{to:d,from:i}),pe(i,i,!0,!1)),(f?Promise.resolve(f):ne(d,i)).catch(e=>cc(e)?cc(e,2)?e:fe(e):ue(e,d,i)).then(e=>{if(e){if(cc(e,2))return C(P({replace:s},v(e.to),{state:typeof e.to==`object`?P({},a,e.to.state):a,force:o}),t||d)}else e=ie(d,i,!0,s,a);return re(d,i,e),e})}function ee(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function te(e){let t=ge.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function ne(e,t){let n,[r,i,s]=$c(e,t);n=Bc(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(zc(r,e,t))});let c=ee.bind(null,e,t);return n.push(c),ve(n).then(()=>{n=[];for(let r of a.list())n.push(zc(r,e,t));return n.push(c),ve(n)}).then(()=>{n=Bc(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(zc(r,e,t))});return n.push(c),ve(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter)if(rs(r.beforeEnter))for(let i of r.beforeEnter)n.push(zc(i,e,t));else n.push(zc(r.beforeEnter,e,t));return n.push(c),ve(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Bc(s,`beforeRouteEnter`,e,t,te),n.push(c),ve(n))).then(()=>{n=[];for(let r of o.list())n.push(zc(r,e,t));return n.push(c),ve(n)}).catch(e=>cc(e,8)?e:Promise.reject(e))}function re(e,t,n){s.list().forEach(r=>te(()=>r(e,t,n)))}function ie(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===Rs,l=Qo?history.state:{};n&&(r||s?i.replace(e.fullPath,P({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,pe(e,t,n,s),fe()}let ae;function oe(){ae||=i.listen((e,t,n)=>{if(!_e.listening)return;let r=_(e),a=S(r);if(a){C(P(a,{replace:!0,force:!0}),r).catch(ns);return}l=r;let o=c.value;Qo&&Ys(qs(o.fullPath,n.delta),Gs()),ne(r,o).catch(e=>cc(e,12)?e:cc(e,2)?(C(P(v(e.to),{force:!0}),r).then(e=>{cc(e,20)&&!n.delta&&n.type===zs.pop&&i.go(-1,!1)}).catch(ns),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ue(e,r,o))).then(e=>{e||=ie(r,o,!1),e&&(n.delta&&!cc(e,8)?i.go(-n.delta,!1):n.type===zs.pop&&cc(e,20)&&i.go(-1,!1)),re(r,o,e)}).catch(ns)})}let se=Rc(),ce=Rc(),le;function ue(e,t,n){fe(e);let r=ce.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function de(){return le&&c.value!==Rs?Promise.resolve():new Promise((e,t)=>{se.add([e,t])})}function fe(e){return le||(le=!e,oe(),se.list().forEach(([t,n])=>e?n(e):t()),se.reset()),e}function pe(t,n,r,i){let{scrollBehavior:a}=e;if(!Qo||!a)return Promise.resolve();let o=!r&&Xs(qs(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return Ln().then(()=>a(t,n,o)).then(e=>e&&Ks(e)).catch(e=>ue(e,t,n))}let me=e=>i.go(e),he,ge=new Set,_e={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:x,go:me,back:()=>me(-1),forward:()=>me(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:ce.add,isReady:de,install(e){let t=this;e.component(`RouterLink`,Wc),e.component(`RouterView`,Zc),e.config.globalProperties.$router=t,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:!0,get:()=>D(c)}),Qo&&!he&&c.value===Rs&&(he=!0,b(i.location).catch(e=>{}));let n={};for(let e in Rs)Object.defineProperty(n,e,{get:()=>c.value[e],enumerable:!0});e.provide(Fc,t),e.provide(Ic,Xt(n)),e.provide(Lc,c);let r=e.unmount;ge.add(e),e.unmount=function(){ge.delete(e),ge.size<1&&(l=Rs,ae&&ae(),ae=null,c.value=Rs,he=!1,le=!1),r()}}};function ve(e){return e.reduce((e,t)=>e.then(()=>te(t)),Promise.resolve())}return _e}function $c(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>Ns(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>Ns(e,s))||i.push(s))}return[n,r,i]}function el(e){return ri(Ic)}var tl=rr({__name:`HomeView`,setup(e){let t=el();return(e,n)=>(k(),A(`main`,null,je(D(t).name)+`:`+je(D(t).path),1))}}),nl=tl,rl=rr({__name:`AboutView`,setup(e){let t=el();return(e,n)=>(k(),A(`main`,null,je(D(t).path),1))}}),il=rl;const al=Qc({history:nc(`/vde`),routes:[{path:`/`,name:`home`,component:nl},{path:`/about`,name:`about`,component:il}]});var ol=al;let sl;const cl=e=>sl=e,ll=()=>ii()&&ri(ul)||sl,ul=Symbol();function dl(e){return e&&typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`&&typeof e.toJSON!=`function`}var fl;(function(e){e.direct=`direct`,e.patchObject=`patch object`,e.patchFunction=`patch function`})(fl||={});const pl=typeof window<`u`,ml=(()=>typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:typeof globalThis==`object`?globalThis:{HTMLElement:null})();function hl(e,{autoBom:t=!1}={}){return t&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function gl(e,t,n){let r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){xl(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function _l(e){let t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function vl(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{let t=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});e.dispatchEvent(t)}}const yl=typeof navigator==`object`?navigator:{userAgent:``},bl=(()=>/Macintosh/.test(yl.userAgent)&&/AppleWebKit/.test(yl.userAgent)&&!/Safari/.test(yl.userAgent))(),xl=pl?typeof HTMLAnchorElement<`u`&&`download`in HTMLAnchorElement.prototype&&!bl?Sl:`msSaveOrOpenBlob`in yl?Cl:wl:()=>{};function Sl(e,t=`download`,n){let r=document.createElement(`a`);r.download=t,r.rel=`noopener`,typeof e==`string`?(r.href=e,r.origin===location.origin?vl(r):_l(r.href)?gl(e,t,n):(r.target=`_blank`,vl(r))):(r.href=URL.createObjectURL(e),setTimeout(function(){URL.revokeObjectURL(r.href)},4e4),setTimeout(function(){vl(r)},0))}function Cl(e,t=`download`,n){if(typeof e==`string`)if(_l(e))gl(e,t,n);else{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,setTimeout(function(){vl(t)})}else navigator.msSaveOrOpenBlob(hl(e,n),t)}function wl(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return gl(e,t,n);let i=e.type===`application/octet-stream`,a=/constructor/i.test(String(ml.HTMLElement))||`safari`in ml,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||bl)&&typeof FileReader<`u`){let t=new FileReader;t.onloadend=function(){let e=t.result;if(typeof e!=`string`)throw r=null,Error(`Wrong reader.result type`);e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location.assign(e),r=null},t.readAsDataURL(e)}else{let t=URL.createObjectURL(e);r?r.location.assign(t):location.href=t,r=null,setTimeout(function(){URL.revokeObjectURL(t)},4e4)}}const{assign:Tl}=Object;function El(){let e=Le(!0),t=e.run(()=>sn({})),n=[],r=[],i=rn({install(e){cl(i),i._a=e,e.provide(ul,i),e.config.globalProperties.$pinia=i,r.forEach(e=>n.push(e)),r=[]},use(e){return this._a?n.push(e):r.push(e),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return i}const Dl=()=>{};function Ol(e,t,n,r=Dl){e.push(t);let i=()=>{let n=e.indexOf(t);n>-1&&(e.splice(n,1),r())};return!n&&Re()&&ze(i),i}function kl(e,...t){e.slice().forEach(e=>{e(...t)})}const Al=e=>e(),jl=Symbol(),Ml=Symbol();function Nl(e,t){for(let n in e instanceof Map&&t instanceof Map?t.forEach((t,n)=>e.set(n,t)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e),t){if(!t.hasOwnProperty(n))continue;let r=t[n],i=e[n];dl(i)&&dl(r)&&e.hasOwnProperty(n)&&!E(r)&&!$t(r)?e[n]=Nl(i,r):e[n]=r}return e}const Pl=Symbol();function Fl(e){return Object.defineProperty(e,Pl,{})}function Il(e){return!dl(e)||!Object.prototype.hasOwnProperty.call(e,Pl)}const{assign:Ll}=Object;function Rl(e){return!!(E(e)&&e.effect)}function zl(e,t,n,r){let{state:i,actions:a,getters:o}=t,s=n.state.value[e],c;function l(){s||(n.state.value[e]=i?i():{});let t=hn(n.state.value[e]);return Ll(t,a,Object.keys(o||{}).reduce((t,r)=>(t[r]=rn(N(()=>{cl(n);let t=n._s.get(e);return o[r].call(t,t)})),t),{}))}return c=Bl(e,l,t,n,r,!0),c}function Bl(e,t,n={},r,i,a){let o,s=Ll({actions:{}},n),c={deep:!0},l,u,d=[],f=[],p,m=r.state.value[e];!a&&!m&&(r.state.value[e]={});let h=sn({}),g;function _(t){let n;l=u=!1,typeof t==`function`?(t(r.state.value[e]),n={type:fl.patchFunction,storeId:e,events:p}):(Nl(r.state.value[e],t),n={type:fl.patchObject,payload:t,storeId:e,events:p});let i=g=Symbol();Ln().then(()=>{g===i&&(l=!0)}),u=!0,kl(d,n,r.state.value[e])}let v=a?function(){let{state:e}=n,t=e?e():{};this.$patch(e=>{Ll(e,t)})}:Dl;function y(){o.stop(),d=[],f=[],r._s.delete(e)}let b=(t,n=``)=>{if(jl in t)return t[Ml]=n,t;let i=function(){cl(r);let n=Array.from(arguments),a=[],o=[];function s(e){a.push(e)}function c(e){o.push(e)}kl(f,{args:n,name:i[Ml],store:C,after:s,onError:c});let l;try{l=t.apply(this&&this.$id===e?this:C,n)}catch(e){throw kl(o,e),e}return l instanceof Promise?l.then(e=>(kl(a,e),e)).catch(e=>(kl(o,e),Promise.reject(e))):(kl(a,l),l)};return i[jl]=!0,i[Ml]=n,i},x=rn({actions:{},getters:{},state:[],hotState:h}),S={_p:r,$id:e,$onAction:Ol.bind(null,f),$patch:_,$reset:v,$subscribe(t,n={}){let i=Ol(d,t,n.detached,()=>a()),a=o.run(()=>Li(()=>r.state.value[e],r=>{(n.flush===`sync`?u:l)&&t({storeId:e,type:fl.direct,events:p},r)},Ll({},c,n)));return i},$dispose:y},C=Yt(S);r._s.set(e,C);let ee=r._a&&r._a.runWithContext||Al,te=ee(()=>r._e.run(()=>(o=Le()).run(()=>t({action:b}))));for(let t in te){let n=te[t];if(E(n)&&!Rl(n)||$t(n))a||(m&&Il(n)&&(E(n)?n.value=m[t]:Nl(n,m[t])),r.state.value[e][t]=n);else if(typeof n==`function`){let e=b(n,t);te[t]=e,s.actions[t]=n}}return Ll(C,te),Ll(T(C),te),Object.defineProperty(C,`$state`,{get:()=>r.state.value[e],set:e=>{_(t=>{Ll(t,e)})}}),r._p.forEach(e=>{Ll(C,o.run(()=>e({store:C,app:r._a,pinia:r,options:s})))}),m&&a&&n.hydrate&&n.hydrate(C.$state,m),l=!0,u=!0,C}
/*! #__NO_SIDE_EFFECTS__ */
function Vl(e,t,n){let r,i=typeof t==`function`;r=i?n:t;function a(n,a){let o=ii();n||=o?ri(ul,null):null,n&&cl(n),n=sl,n._s.has(e)||(i?Bl(e,t,r,n):zl(e,r,n));let s=n._s.get(e);return s}return a.$id=e,a}var Hl={staleTime:1e3*5,gcTime:1e3*60*5,refetchOnWindowFocus:!0,refetchOnReconnect:!0,refetchOnMount:!0,enabled:!0},Ul=Symbol(),Wl=()=>ri(Ul,Hl);function Gl(e){return e&&JSON.stringify(e,(e,t)=>!t||typeof t!=`object`||Array.isArray(t)?t:Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}))}function Kl(e,t){return e===t?!0:typeof e==typeof t&&e&&t&&typeof e==`object`&&typeof t==`object`?Object.keys(e).every(n=>Kl(e[n],t[n])):!1}var ql=Symbol(`Pinia Colada data tag`),Jl=Symbol(`Pinia Colada error tag`),Yl=Symbol(`Pinia Colada data initial tag`);function*Xl(e,t){for(let n of e.values())(!t||n.key&&Kl(t,n.key))&&(yield n)}function Zl(e,t,n,r){e.addEventListener(t,n,r),Re()&&ze(()=>{e.removeEventListener(t,n)})}var Ql=typeof window<`u`;function $l(e,...t){return typeof e==`function`?e(...t):e}var eu=()=>{},tu;function nu(e){return e?.placeholderData!=null&&e.state.value.status===`pending`}var ru={},iu=`_pc_query`,au=Vl(iu,({action:e})=>{let t=new Map,n,r=Fl(mn((e,r)=>(n=r)&&{get:()=>(e(),t),set:eu})),i=Re(),a=ll()._a,o=Wl(),s=e((e,t=null,n,r=null,a=0)=>i.run(()=>{let i=cn({data:n,error:r,status:r?`error`:n===void 0?`pending`:`success`}),o=cn(`idle`);return rn({key:e,keyHash:Gl(e),state:i,placeholderData:null,when:n===void 0?0:Date.now()-a,asyncStatus:o,pending:null,deps:rn(new Set),gcTimeout:void 0,ext:ru,options:t,get stale(){return!this.options||!this.when||Date.now()>=this.when+this.options.staleTime},get active(){return this.deps.size>0}})})),c=new WeakMap,l=e(e=>{let t=c.get(e);return t?(t[2].resume(),t[3].value=!1,t[0]=t[0].map(e=>e.options?h(e.options,e):e)):(tu=t=i.run(()=>[[],null,Le(),cn(!1)]),t[1]=a.runWithContext(()=>t[2].run(e)),tu=null,c.set(e,t)),t});function u(e,t){t&&(e.deps.add(t),clearTimeout(e.gcTimeout),e.gcTimeout=void 0,n())}function d(e,t){!t||!e.deps.has(t)||(e.deps.delete(t),n(),f(e))}function f(e){e.deps.size>0||!e.options||(clearTimeout(e.gcTimeout),Number.isFinite(e.options.gcTime)&&(e.gcTimeout=setTimeout(()=>{re(e)},e.options.gcTime)))}let p=e((e,t=!0)=>Promise.all(m(e).map(e=>{var n;return _(e),(t===`all`||e.active&&t)&&O((n=e.options)?.enabled)&&y(e)}))),m=e((e={})=>(e.exact?e.key?[r.value.get(Gl(e.key))].filter(e=>!!e):[]:[...Xl(r.value,e.key)]).filter(t=>(e.stale==null||t.stale===e.stale)&&(e.active==null||t.active===e.active)&&(!e.status||t.state.value.status===e.status)&&(!e.predicate||e.predicate(t)))),h=e((e,r)=>{let i={...o,...e},a=O(i.key),c=Gl(a);if(r&&c===r.keyHash)return r;let l=t.get(c);if(!l){var u;t.set(c,l=s(a,i,(u=i.initialData)?.call(i))),i.placeholderData&&l.state.value.status===`pending`&&(l.placeholderData=$l(i.placeholderData,nu(r)?r.placeholderData:r?.state.value.data)),n()}return l.options=i,l.ext===ru&&(l.ext={},g(l)),tu?.[0].push(l),l}),g=e(e=>{}),_=e(e=>{e.when=0,b(e)}),v=e(async(e,t=e.options)=>{var n;return e.state.value.error||e.stale?(n=e.pending)?.refreshCall??y(e,t):e.state.value}),y=e(async(e,t=e.options)=>{var n;e.asyncStatus.value=`loading`;let r=new AbortController,{signal:i}=r;(n=e.pending)?.abortController.abort();let a=e.pending={abortController:r,refreshCall:(async()=>t.query({signal:i}))().then(t=>(a===e.pending&&S(e,{data:t,error:null,status:`success`}),e.state.value)).catch(t=>{throw a===e.pending&&t&&t.name!==`AbortError`&&S(e,{status:`error`,data:e.state.value.data,error:t}),t}).finally(()=>{e.asyncStatus.value=`idle`,a===e.pending&&(e.pending=null,e.state.value.status!==`pending`&&(e.placeholderData=null),e.when=Date.now())}),when:Date.now()};return a.refreshCall}),b=e((e,t)=>{var n;(n=e.pending)?.abortController.abort(t),e.asyncStatus.value=`idle`,e.pending=null}),x=e((e,t)=>{m(e).forEach(e=>b(e,t))}),S=e((e,t)=>{e.state.value=t,e.when=Date.now()});function C(e){return r.value.get(Gl(e))}let ee=e((e,r)=>{let i=Gl(e),a=t.get(i);a||t.set(i,a=s(e)),S(a,{error:null,status:`success`,data:$l(r,a.state.value.data)}),f(a),n()});function te(e,t){for(let n of m(e))S(n,{error:null,status:`success`,data:t(n.state.value.data)}),f(n);n()}function ne(e){var t;return(t=r.value.get(Gl(e)))?.state.value.data}let re=e(e=>{t.delete(e.keyHash),n()});return{caches:r,ensureDefinedQuery:l,_s:rn(i),setQueryData:ee,setQueriesData:te,getQueryData:ne,invalidateQueries:p,cancelQueries:x,invalidate:_,fetch:y,refresh:v,ensure:h,extend:g,track:u,untrack:d,cancel:b,create:s,remove:re,get:C,setEntryState:S,getEntries:m}});function ou(...[e,t]){if(t!=null)return ou(()=>e(O(t)));let n=au(),r=Wl(),i=ka(),a=tu?.[2],o=su||Re(),s=tu?.[3],c=N(()=>({...r,...O(e)})),l=()=>O(c.value.enabled),u,d=N(()=>s?.value?u:u=n.ensure(c.value,u));u=d.value;let f=()=>d.value.state.value,p=e=>n.refresh(d.value,c.value).catch(e||f),m=e=>n.fetch(d.value,c.value).catch(e||f),h=N(()=>nu(d.value)),g=N(()=>h.value?{status:`success`,data:d.value.placeholderData,error:null}:d.value.state.value),_={};for(let e in u.ext)_[e]=N({get:()=>O(d.value.ext[e]),set(t){let n=d.value.ext[e];E(n)?n.value=t:d.value.ext[e]=t}});let v={..._,state:g,status:N(()=>g.value.status),data:N(()=>g.value.data),error:N(()=>d.value.state.value.error),asyncStatus:N(()=>d.value.asyncStatus.value),isPlaceholderData:h,isPending:N(()=>g.value.status===`pending`),isLoading:N(()=>d.value.asyncStatus.value===`loading`),refresh:p,refetch:m};i&&Cr(async()=>{O(l)&&await p(!0)});let y=!1;return i?(vr(()=>{y=!0,n.track(u,i)}),Sr(()=>{n.untrack(u,i)})):(y=!0,o!==a&&(n.track(u,o),ze(()=>{n.untrack(u,o)}))),Li(d,(e,t)=>{y&&(t&&(n.untrack(t,i),n.untrack(t,o)),n.track(e,i),o!==a&&n.track(e,o),O(l)&&p())},{immediate:!0}),typeof l!=`boolean`&&Li(l,e=>{e&&p()}),i&&vr(()=>{if(l()){let e=O(c.value.refetchOnMount);e===`always`?m():(e||v.status.value===`pending`)&&p()}}),Ql&&(Zl(document,`visibilitychange`,()=>{let e=O(c.value.refetchOnWindowFocus);document.visibilityState===`visible`&&O(l)&&(e===`always`?m():e&&p())}),Zl(window,`online`,()=>{if(O(l)){let e=O(c.value.refetchOnReconnect);e===`always`?m():e&&p()}})),v}var su;function cu(e){let t=typeof e==`function`?e:()=>ou(e),n,r=0;return()=>{let e=au(),i=su,a=ka()||(su=Re()),[o,s,c,l]=e.ensureDefinedQuery(t);return n&&o.forEach(t=>{var n;(n=t.options)?.refetchOnMount&&O(t.options.enabled)&&(O(t.options.refetchOnMount)===`always`?e.fetch(t):e.refresh(t))}),n=!0,a&&(r++,o.forEach(t=>{e.track(t,a)}),ze(()=>{o.forEach(t=>{e.untrack(t,a)}),--r<1&&(c.pause(),l.value=!0)})),su=i,s}}var lu={gcTime:1e3*60},uu=Symbol(),du=(e,t={})=>{let{pinia:n=e.config.globalProperties.$pinia,plugins:r,queryOptions:i,mutationOptions:a={}}=t;e.provide(Ul,{...Hl,...i}),e.provide(uu,{...lu,...a});let o=au(n);r?.forEach(e=>e({scope:o._s,queryCache:o,pinia:n}))};const fu=globalThis,pu=fu.ShadowRoot&&(fu.ShadyCSS===void 0||fu.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,mu=Symbol(),hu=new WeakMap;let gu=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==mu)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(pu&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=hu.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&hu.set(t,e))}return e}toString(){return this.cssText}};const _u=e=>new gu(typeof e==`string`?e:e+``,void 0,mu),F=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]);return new gu(n,e,mu)},vu=pu?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return _u(t)})(e):e,{is:yu,defineProperty:bu,getOwnPropertyDescriptor:xu,getOwnPropertyNames:Su,getOwnPropertySymbols:Cu,getPrototypeOf:wu}=Object,Tu=globalThis,Eu=Tu.trustedTypes,Du=Eu?Eu.emptyScript:``,Ou=Tu.reactiveElementPolyfillSupport,ku=(e,t)=>e,Au={toAttribute(e,t){switch(t){case Boolean:e=e?Du:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ju=(e,t)=>!yu(e,t),Mu={attribute:!0,type:String,converter:Au,reflect:!1,useDefault:!1,hasChanged:ju};(t=Symbol).metadata??(t.metadata=Symbol(`metadata`)),Tu.litPropertyMetadata??=new WeakMap;let Nu=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Mu){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&bu(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=xu(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Mu}static _$Ei(){if(this.hasOwnProperty(ku(`elementProperties`)))return;let e=wu(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ku(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ku(`properties`))){let e=this.properties,t=[...Su(e),...Cu(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(vu(e))}else e!==void 0&&t.push(vu(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)?.forEach(e=>e(this))}addController(e){var t;(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&(t=e.hostConnected)?.call(e)}removeController(e){var t;(t=this._$EO)?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(pu)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=fu.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}})(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),(e=this._$EO)?.forEach(e=>{var t;return(t=e.hostConnected)?.call(e)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)?.forEach(e=>{var t;return(t=e.hostDisconnected)?.call(e)})}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){var i;let a=((i=n.converter)?.toAttribute===void 0?Au:n.converter).toAttribute(t,n.type);this._$Em=e,a==null?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){var i,a;let e=n.getPropertyOptions(r),o=typeof e.converter==`function`?{fromAttribute:e.converter}:(i=e.converter)?.fromAttribute===void 0?Au:e.converter;this._$Em=r,this[r]=o.fromAttribute(t,e.type)??(a=this._$Ej)?.get(r)??null,this._$Em=null}}requestUpdate(e,t,n){if(e!==void 0){var r;let i=this.constructor,a=this[e];if(n??=i.getPropertyOptions(e),!((n.hasChanged??ju)(a,t)||n.useDefault&&n.reflect&&a===(r=this._$Ej)?.get(e)&&!this.hasAttribute(i._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{var n;e=this.shouldUpdate(t),e?(this.willUpdate(t),(n=this._$EO)?.forEach(e=>{var t;return(t=e.hostUpdate)?.call(e)}),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)?.forEach(e=>{var t;return(t=e.hostUpdated)?.call(e)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Nu.elementStyles=[],Nu.shadowRootOptions={mode:`open`},Nu[ku(`elementProperties`)]=new Map,Nu[ku(`finalized`)]=new Map,Ou?.({ReactiveElement:Nu}),(Tu.reactiveElementVersions??=[]).push(`2.1.0`);const Pu=globalThis,Fu=Pu.trustedTypes,Iu=Fu?Fu.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Lu=`$lit$`,Ru=`lit$${Math.random().toFixed(9).slice(2)}$`,zu=`?`+Ru,Bu=`<${zu}>`,Vu=document,Hu=()=>Vu.createComment(``),Uu=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Wu=Array.isArray,Gu=`[ 	
\f\r]`,Ku=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qu=/-->/g,Ju=/>/g,Yu=RegExp(`>|${Gu}(?:([^\\s"'>=/]+)(${Gu}*=${Gu}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Xu=/'/g,Zu=/"/g,Qu=/^(?:script|style|textarea|title)$/i,I=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),$u=Symbol.for(`lit-noChange`),L=Symbol.for(`lit-nothing`),ed=new WeakMap,td=Vu.createTreeWalker(Vu,129);function nd(e,t){if(!Wu(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Iu===void 0?t:Iu.createHTML(t)}const rd=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ku;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ku?c[1]===`!--`?o=qu:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Yu):(Qu.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Yu):o=Ju:o===Yu?c[0]===`>`?(o=i??Ku,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Yu:c[3]===`"`?Zu:Xu):o===Zu||o===Xu?o=Yu:o===qu||o===Ju?o=Ku:(o=Yu,i=void 0);let d=o===Yu&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ku?n+Bu:l>=0?(r.push(s),n.slice(0,l)+Lu+n.slice(l)+Ru+d):n+Ru+(l===-2?t:d)}return[nd(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]};var id=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=rd(t,n);if(this.el=e.createElement(l,r),td.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=td.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Lu)){let t=u[o++],n=i.getAttribute(e).split(Ru),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?cd:r[1]===`?`?ld:r[1]===`@`?ud:sd}),i.removeAttribute(e)}else e.startsWith(Ru)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Qu.test(i.tagName)){let e=i.textContent.split(Ru),t=e.length-1;if(t>0){i.textContent=Fu?Fu.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Hu()),td.nextNode(),c.push({type:2,index:++a});i.append(e[t],Hu())}}}else if(i.nodeType===8)if(i.data===zu)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Ru,e+1))!==-1;)c.push({type:7,index:a}),e+=Ru.length-1}a++}}static createElement(e,t){let n=Vu.createElement(`template`);return n.innerHTML=e,n}};function ad(e,t,n=e,r){var i,a;if(t===$u)return t;let o=r===void 0?n._$Cl:(i=n._$Co)?.[r],s=Uu(t)?void 0:t._$litDirective$;return o?.constructor!==s&&(o==null||(a=o._$AO)==null||a.call(o,!1),s===void 0?o=void 0:(o=new s(e),o._$AT(e,n,r)),r===void 0?n._$Cl=o:(n._$Co??=[])[r]=o),o!==void 0&&(t=ad(e,o._$AS(e,t.values),o,r)),t}var od=class e{get _$AU(){var e;return(e=this._$AM)?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=L,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ad(this,e,t),Uu(e)?e===L||e==null||e===``?(this._$AH!==L&&this._$AR(),this._$AH=L):e!==this._$AH&&e!==$u&&this._(e):e._$litType$===void 0?e.nodeType===void 0?(e=>Wu(e)||typeof e?.[Symbol.iterator]==`function`)(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==L&&Uu(this._$AH)?this._$AA.nextSibling.data=e:this.T(Vu.createTextNode(e)),this._$AH=e}$(t){var n;let{values:r,_$litType$:i}=t,a=typeof i==`number`?this._$AC(t):(i.el===void 0&&(i.el=id.createElement(nd(i.h,i.h[0]),this.options)),i);if((n=this._$AH)?._$AD===a)this._$AH.p(r);else{let t=new class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:r}=this._$AD,i=((t?.creationScope??Vu).importNode(n,!0));td.currentNode=i;let a=(td.nextNode()),o=0,s=0,c=r[0];for(;c!==void 0;){if(o===c.index){let n;c.type===2?n=new e(a,a.nextSibling,this,t):c.type===1?n=new c.ctor(a,c.name,c.strings,this,t):c.type===6&&(n=new dd(a,this,t)),this._$AV.push(n),c=r[++s]}o!==c?.index&&(a=td.nextNode(),o++)}return td.currentNode=Vu,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}}(a,this),n=t.u(this.options);t.p(r),this.T(n),this._$AH=t}}_$AC(e){let t=ed.get(e.strings);return t===void 0&&ed.set(e.strings,t=new id(e)),t}k(t){Wu(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Hu()),this.O(Hu()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)?.call(this,!1,!0,t);e&&e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)?.call(this,e))}},sd=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=L,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=L}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ad(this,e,t,0),a=!Uu(e)||e!==this._$AH&&e!==$u,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ad(this,r[n+o],t,o),s===$u&&(s=this._$AH[o]),a||=!Uu(s)||s!==this._$AH[o],s===L?e=L:e!==L&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===L?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},cd=class extends sd{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===L?void 0:e}},ld=class extends sd{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==L)}},ud=class extends sd{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ad(this,e,t,0)??L)===$u)return;let n=this._$AH,r=e===L&&n!==L||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==L&&(n===L||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH==`function`?this._$AH.call((t=this.options)?.host??this.element,e):this._$AH.handleEvent(e)}},dd=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ad(this,e)}};const fd={I:od},pd=Pu.litHtmlPolyfillSupport;pd?.(id,od),(Pu.litHtmlVersions??=[]).push(`3.3.0`);const md=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new od(t.insertBefore(Hu(),e),e,void 0,n??{})}return i._$AI(e),i},hd=globalThis;let gd=class extends Nu{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=md(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)?.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)?.setConnected(!1)}render(){return $u}};gd._$litElement$=!0,gd.finalized=!0,(n=hd.litElementHydrateSupport)?.call(hd,{LitElement:gd});const _d=hd.litElementPolyfillSupport;_d?.({LitElement:gd}),(hd.litElementVersions??=[]).push(`4.2.0`);const vd={attribute:!0,type:String,converter:Au,reflect:!1,hasChanged:ju},yd=(e=vd,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e)}}throw Error(`Unsupported decorator location: `+r)};function R(e){return(t,n)=>typeof n==`object`?yd(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function z(e){return R({...e,state:!0,attribute:!1})}const bd=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,n);function xd(e,t){return(n,r,i)=>{let a=t=>{var n;return(n=t.renderRoot)?.querySelector(e)??null};if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return bd(0,0,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return bd(0,0,{get(){return a(this)}})}}let Sd;function Cd(e){return(t,n)=>{let{slot:r,selector:i}=e??{},a=`slot`+(r?`[name=${r}]`:`:not([name])`);return bd(0,0,{get(){var t;let n=(t=this.renderRoot)?.querySelector(a),r=n?.assignedElements(e)??[];return i===void 0?r:r.filter(e=>e.matches(i))}})}}const wd=`1.16.1`,Td=`__vscodeElements_disableRegistryWarning__`;var B=class extends gd{get version(){return wd}};const V=e=>t=>{if(!customElements.get(e))return void customElements.define(e,t);if(Td in window)return;let n=document.createElement(e),r=n?.version,i=``;r?r===wd?i+=`is already registered by the same version of VSCode Elements. `:(i+=`is already registered by a different version of VSCode Elements. `,i+=`This version is "${wd}", while the other one is "${r}".`):(console.warn(e,`is already registered by an unknown custom element handler class.`),i+=`is already registered by an unknown custom element handler class.`),console.warn(`[VSCode Elements] ${e} ${i}\nTo suppress this warning, set window.${Td} to true`)};var H=F`
  :host([hidden]) {
    display: none;
  }

  :host([disabled]),
  :host(:disabled) {
    cursor: not-allowed;
    opacity: 0.4;
    pointer-events: none;
  }
`;function Ed(){return navigator.userAgent.indexOf(`Linux`)>-1?`system-ui, "Ubuntu", "Droid Sans", sans-serif`:navigator.userAgent.indexOf(`Mac`)>-1?`-apple-system, BlinkMacSystemFont, sans-serif`:navigator.userAgent.indexOf(`Windows`)>-1?`"Segoe WPC", "Segoe UI", sans-serif`:`sans-serif`}const Dd=[H,F`
    :host {
      background-color: var(--vscode-badge-background, #616161);
      border: 1px solid var(--vscode-contrastBorder, transparent);
      border-radius: 2px;
      box-sizing: border-box;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: inline-block;
      font-family: var(--vscode-font-family, ${_u(Ed())});
      font-size: 11px;
      font-weight: 400;
      line-height: 14px;
      min-width: 18px;
      padding: 2px 3px;
      text-align: center;
      white-space: nowrap;
    }

    :host([variant='counter']) {
      border-radius: 11px;
      line-height: 11px;
      min-height: 18px;
      min-width: 18px;
      padding: 3px 6px;
    }

    :host([variant='activity-bar-counter']) {
      background-color: var(--vscode-activityBarBadge-background, #0078d4);
      border-radius: 20px;
      color: var(--vscode-activityBarBadge-foreground, #ffffff);
      font-size: 9px;
      font-weight: 600;
      line-height: 16px;
      padding: 0 4px;
    }

    :host([variant='tab-header-counter']) {
      background-color: var(--vscode-activityBarBadge-background, #0078d4);
      border-radius: 10px;
      color: var(--vscode-activityBarBadge-foreground, #ffffff);
      line-height: 10px;
      min-height: 16px;
      min-width: 16px;
      padding: 3px 5px;
    }
  `];var Od=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let kd=class extends B{constructor(){super(...arguments),this.variant=`default`}render(){return I` <slot></slot> `}};kd.styles=Dd,Od([R({reflect:!0})],kd.prototype,`variant`,void 0),kd=Od([V(`vscode-badge`)],kd);const Ad=1,jd=2,Md=3,Nd=e=>(...t)=>({_$litDirective$:e,values:t});var Pd=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const U=Nd(class extends Pd{constructor(e){var t;if(super(e),e.type!==Ad||e.name!==`class`||(t=e.strings)?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){var n;for(let r in this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``))),t)t[r]&&!(n=this.nt)?.has(r)&&this.st.add(r);return this.render(t)}let r=e.element.classList;for(let e of this.st)e in t||(r.remove(e),this.st.delete(e));for(let e in t){var i;let n=!!t[e];n===this.st.has(e)||(i=this.nt)?.has(e)||(n?(r.add(e),this.st.add(e)):(r.remove(e),this.st.delete(e)))}return $u}}),W=e=>e??L,Fd=Nd(class extends Pd{constructor(e){if(super(e),this._prevProperties={},e.type!==Md||e.name!==`style`)throw Error("The `stylePropertyMap` directive must be used in the `style` property")}update(e,[t]){return Object.entries(t).forEach(([t,n])=>{this._prevProperties[t]!==n&&(t.startsWith(`--`)?e.element.style.setProperty(t,n):e.element.style[t]=n,this._prevProperties[t]=n)}),$u}render(e){return $u}}),Id=[H,F`
    :host {
      color: var(--vscode-icon-foreground, #cccccc);
      display: inline-block;
    }

    .codicon[class*='codicon-'] {
      display: block;
    }

    .icon,
    .button {
      background-color: transparent;
      display: block;
      padding: 0;
    }

    .button {
      border-color: transparent;
      border-style: solid;
      border-width: 1px;
      border-radius: 5px;
      color: currentColor;
      cursor: pointer;
      padding: 2px;
    }

    .button:hover {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
    }

    .button:active {
      background-color: var(
        --vscode-toolbar-activeBackground,
        rgba(99, 102, 103, 0.31)
      );
    }

    .button:focus {
      outline: none;
    }

    .button:focus-visible {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    @keyframes icon-spin {
      100% {
        transform: rotate(360deg);
      }
    }

    .spin {
      animation-name: icon-spin;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }
  `];var Ld,Rd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let zd=Ld=class extends B{constructor(){super(...arguments),this.label=``,this.name=``,this.size=16,this.spin=!1,this.spinDuration=1.5,this.actionIcon=!1,this._onButtonClick=e=>{this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:e}}))}}connectedCallback(){super.connectedCallback();let{href:e,nonce:t}=this._getStylesheetConfig();Ld.stylesheetHref=e,Ld.nonce=t}_getStylesheetConfig(){let e=document.getElementById(`vscode-codicon-stylesheet`),t=e?.getAttribute(`href`)||void 0,n=e?.nonce||void 0;if(!e){let e="[VSCode Elements] To use the Icon component, the codicons.css file must be included in the page with the id `vscode-codicon-stylesheet`! ";e+=`See https://vscode-elements.github.io/components/icon/ for more details.`,console.warn(e)}return{nonce:n,href:t}}render(){let{stylesheetHref:e,nonce:t}=Ld,n=I`<span
      class=${U({codicon:!0,[`codicon-`+this.name]:!0,spin:this.spin})}
      .style=${Fd({animationDuration:String(this.spinDuration)+`s`,fontSize:this.size+`px`,height:this.size+`px`,width:this.size+`px`})}
    ></span>`,r=this.actionIcon?I` <button
          class="button"
          @click=${this._onButtonClick}
          aria-label=${this.label}
        >
          ${n}
        </button>`:I` <span class="icon" aria-hidden="true" role="presentation"
          >${n}</span
        >`;return I`
      <link
        rel="stylesheet"
        href=${W(e)}
        nonce=${W(t)}
      >
      ${r}
    `}};zd.styles=Id,zd.stylesheetHref=``,zd.nonce=``,Rd([R()],zd.prototype,`label`,void 0),Rd([R({type:String})],zd.prototype,`name`,void 0),Rd([R({type:Number})],zd.prototype,`size`,void 0),Rd([R({type:Boolean,reflect:!0})],zd.prototype,`spin`,void 0),Rd([R({type:Number,attribute:`spin-duration`})],zd.prototype,`spinDuration`,void 0),Rd([R({type:Boolean,reflect:!0,attribute:`action-icon`})],zd.prototype,`actionIcon`,void 0),zd=Ld=Rd([V(`vscode-icon`)],zd);const Bd=[H,F`
    :host {
      background-color: var(--vscode-button-background, #0078d4);
      border-color: var(--vscode-button-border, transparent);
      border-style: solid;
      border-radius: 2px;
      border-width: 1px;
      color: var(--vscode-button-foreground, #ffffff);
      cursor: pointer;
      display: inline-flex;
      font-family: var(--vscode-font-family, ${_u(Ed())});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 22px;
      overflow: hidden;
      padding: 0;
      user-select: none;
      white-space: nowrap;
    }

    :host([secondary]) {
      color: var(--vscode-button-secondaryForeground, #cccccc);
      background-color: var(--vscode-button-secondaryBackground, #313131);
      border-color: var(
        --vscode-button-border,
        var(--vscode-button-secondaryBackground, rgba(255, 255, 255, 0.07))
      );
    }

    :host([disabled]) {
      cursor: default;
      opacity: 0.4;
      pointer-events: none;
    }

    :host(:hover) {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }

    :host([disabled]:hover) {
      background-color: var(--vscode-button-background, #0078d4);
    }

    :host([secondary]:hover) {
      background-color: var(--vscode-button-secondaryHoverBackground, #3c3c3c);
    }

    :host([secondary][disabled]:hover) {
      background-color: var(--vscode-button-secondaryBackground, #313131);
    }

    :host(:focus),
    :host(:active) {
      outline: none;
    }

    :host(:focus) {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: 2px;
    }

    :host([disabled]:focus) {
      background-color: var(--vscode-button-background, #0078d4);
      outline: 0;
    }

    :host([secondary]:focus) {
      background-color: var(--vscode-button-secondaryHoverBackground, #3c3c3c);
    }

    :host([secondary][disabled]:focus) {
      background-color: var(--vscode-button-secondaryBackground, #313131);
    }

    ::slotted(*) {
      display: inline-block;
      margin-left: 4px;
      margin-right: 4px;
    }

    ::slotted(*:first-child) {
      margin-left: 0;
    }

    ::slotted(*:last-child) {
      margin-right: 0;
    }

    ::slotted(vscode-icon) {
      color: inherit;
    }

    .wrapper {
      align-items: center;
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      position: relative;
      width: 100%;
      height: 100%;
      padding: 1px 13px;
    }

    :host(:empty) .wrapper,
    :host([icon-only]) .wrapper {
      min-height: 24px;
      min-width: 16px;
      padding: 1px 5px;
    }

    slot {
      align-items: center;
      display: flex;
      height: 100%;
    }

    .icon,
    .icon-after {
      color: inherit;
      display: block;
    }

    :host(:not(:empty)) .icon {
      margin-right: 3px;
    }

    :host(:not(:empty)) .icon-after,
    :host([icon]) .icon-after {
      margin-left: 3px;
    }

    .divider {
      display: var(--divider-display, none);
      background-color: transparent;
      padding: 4px 0;
      box-sizing: border-box;
    }

    :host(:hover) .divider,
    :host(:focus) .divider {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }

    :host([secondary]) .divider {
      background-color: var(--vscode-button-secondaryBackground, #313131);
    }

    :host([secondary]:hover) .divider,
    :host([secondary]:focus) .divider {
      background-color: var(--vscode-button-secondaryHoverBackground, #3c3c3c);
    }

    .divider > div {
      background-color: var(
        --vscode-button-separator,
        rgba(255, 255, 255, 0.4)
      );
      height: 100%;
      width: 1px;
      margin: 0;
    }

    :host([secondary]) .divider > div {
      background-color: var(--vscode-button-secondaryForeground, #cccccc);
      opacity: 0.4;
    }
  `];var Vd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Hd=class extends B{get form(){return this._internals.form}constructor(){super(),this.autofocus=!1,this.tabIndex=0,this.secondary=!1,this.role=`button`,this.disabled=!1,this.icon=``,this.iconSpin=!1,this.iconAfter=``,this.iconAfterSpin=!1,this.focused=!1,this.name=void 0,this.iconOnly=!1,this.type=`button`,this.value=``,this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1},this.addEventListener(`keydown`,this._handleKeyDown.bind(this)),this.addEventListener(`click`,this._handleClick.bind(this)),this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.autofocus&&(this.tabIndex<0&&(this.tabIndex=0),this.updateComplete.then(()=>{this.focus(),this.requestUpdate()})),this.addEventListener(`focus`,this._handleFocus),this.addEventListener(`blur`,this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focus`,this._handleFocus),this.removeEventListener(`blur`,this._handleBlur)}update(e){super.update(e),e.has(`value`)&&this._internals.setFormValue(this.value),e.has(`disabled`)&&(this.disabled?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):this.tabIndex=this._prevTabindex)}_executeAction(){this.type===`submit`&&this._internals.form&&this._internals.form.requestSubmit(),this.type===`reset`&&this._internals.form&&this._internals.form.reset()}_handleKeyDown(e){if((e.key===`Enter`||e.key===` `)&&!this.hasAttribute(`disabled`)){this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:new MouseEvent(`click`)}}));let e=new MouseEvent(`click`,{bubbles:!0,cancelable:!0});e.synthetic=!0,this.dispatchEvent(e),this._executeAction()}}_handleClick(e){e.synthetic||this.hasAttribute(`disabled`)||(this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:e}})),this._executeAction())}render(){let e=this.icon!==``,t=this.iconAfter!==``,n={wrapper:!0,"has-icon-before":e,"has-icon-after":t,"icon-only":this.iconOnly},r=e?I`<vscode-icon
          name=${this.icon}
          ?spin=${this.iconSpin}
          spin-duration=${W(this.iconSpinDuration)}
          class="icon"
        ></vscode-icon>`:L,i=t?I`<vscode-icon
          name=${this.iconAfter}
          ?spin=${this.iconAfterSpin}
          spin-duration=${W(this.iconAfterSpinDuration)}
          class="icon-after"
        ></vscode-icon>`:L;return I`
      <span class=${U(n)}>
        ${r}
        <slot></slot>
        ${i}
      </span>
      <div class="divider"><div></div></div>
    `}};Hd.styles=Bd,Hd.formAssociated=!0,Vd([R({type:Boolean,reflect:!0})],Hd.prototype,`autofocus`,void 0),Vd([R({type:Number,reflect:!0})],Hd.prototype,`tabIndex`,void 0),Vd([R({type:Boolean,reflect:!0})],Hd.prototype,`secondary`,void 0),Vd([R({reflect:!0})],Hd.prototype,`role`,void 0),Vd([R({type:Boolean,reflect:!0})],Hd.prototype,`disabled`,void 0),Vd([R()],Hd.prototype,`icon`,void 0),Vd([R({type:Boolean,reflect:!0,attribute:`icon-spin`})],Hd.prototype,`iconSpin`,void 0),Vd([R({type:Number,reflect:!0,attribute:`icon-spin-duration`})],Hd.prototype,`iconSpinDuration`,void 0),Vd([R({attribute:`icon-after`})],Hd.prototype,`iconAfter`,void 0),Vd([R({type:Boolean,reflect:!0,attribute:`icon-after-spin`})],Hd.prototype,`iconAfterSpin`,void 0),Vd([R({type:Number,reflect:!0,attribute:`icon-after-spin-duration`})],Hd.prototype,`iconAfterSpinDuration`,void 0),Vd([R({type:Boolean,reflect:!0})],Hd.prototype,`focused`,void 0),Vd([R({type:String,reflect:!0})],Hd.prototype,`name`,void 0),Vd([R({type:Boolean,reflect:!0,attribute:`icon-only`})],Hd.prototype,`iconOnly`,void 0),Vd([R({reflect:!0})],Hd.prototype,`type`,void 0),Vd([R()],Hd.prototype,`value`,void 0),Hd=Vd([V(`vscode-button`)],Hd);const Ud=[H,F`
    :host {
      display: inline-flex;
      align-items: stretch;
      padding: 0;
      border: none;
    }

    ::slotted(vscode-button:not(:first-child)) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
      border-left-width: 0;
    }

    ::slotted(vscode-button:not(:last-child)) {
      --divider-display: block;

      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      border-right-width: 0;
    }

    ::slotted(vscode-button:focus) {
      z-index: 1;
    }
  `];var Wd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Gd=class extends B{render(){return I` <slot></slot> `}};Gd.styles=Ud,Gd=Wd([(e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})})(`vscode-button-group`)],Gd);var Kd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o},qd=class extends B{constructor(){super(),this.focused=!1,this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1}}connectedCallback(){super.connectedCallback(),this.addEventListener(`focus`,this._handleFocus),this.addEventListener(`blur`,this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focus`,this._handleFocus),this.removeEventListener(`blur`,this._handleBlur)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`disabled`&&this.hasAttribute(`disabled`)?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):e!==`disabled`||this.hasAttribute(`disabled`)||(this.tabIndex=this._prevTabindex)}};Kd([R({type:Boolean,reflect:!0})],qd.prototype,`focused`,void 0);var Jd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const Yd=e=>{class t extends e{constructor(){super(...arguments),this._label=``,this._slottedText=``}set label(e){this._label=e,this._slottedText===``&&this.setAttribute(`aria-label`,e)}get label(){return this._label}_handleSlotChange(){this._slottedText=this.textContent?this.textContent.trim():``,this._slottedText!==``&&this.setAttribute(`aria-label`,this._slottedText)}_renderLabelAttribute(){return this._slottedText===``?I`<span class="label-attr">${this._label}</span>`:I`${L}`}}return Jd([R()],t.prototype,`label`,null),t};var Xd=[F`
    :host {
      color: var(--vscode-foreground, #cccccc);
      display: inline-block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
    }

    :host(:focus) {
      outline: none;
    }

    :host([disabled]) {
      opacity: 0.4;
    }

    .wrapper {
      cursor: pointer;
      display: block;
      font-size: var(--vscode-font-size, 13px);
      margin-bottom: 4px;
      margin-top: 4px;
      min-height: 18px;
      position: relative;
      user-select: none;
    }

    :host([disabled]) .wrapper {
      cursor: default;
    }

    input {
      position: absolute;
      height: 1px;
      left: 9px;
      margin: 0;
      top: 17px;
      width: 1px;
      overflow: hidden;
      clip: rect(1px, 1px, 1px, 1px);
      white-space: nowrap;
    }

    .icon {
      align-items: center;
      background-color: var(--vscode-settings-checkboxBackground, #313131);
      background-size: 16px;
      border: 1px solid var(--vscode-settings-checkboxBorder, #3c3c3c);
      box-sizing: border-box;
      color: var(--vscode-settings-checkboxForeground, #cccccc);
      display: flex;
      height: 18px;
      justify-content: center;
      left: 0;
      margin-left: 0;
      margin-right: 9px;
      padding: 0;
      pointer-events: none;
      position: absolute;
      top: 0;
      width: 18px;
    }

    .icon.before-empty-label {
      margin-right: 0;
    }

    .label {
      cursor: pointer;
      display: block;
      min-height: 18px;
      min-width: 18px;
    }

    .label-inner {
      display: block;
      opacity: 0.9;
      padding-left: 27px;
    }

    .label-inner.empty {
      padding-left: 0;
    }

    :host([disabled]) .label {
      cursor: default;
    }
  `];const Zd=[H,Xd,F`
    :host(:invalid) .icon,
    :host([invalid]) .icon {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .icon {
      border-radius: 3px;
    }

    .indeterminate-icon {
      background-color: currentColor;
      position: absolute;
      height: 1px;
      width: 12px;
    }

    :host(:focus):host(:not([disabled])) .icon {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }
  `];var Qd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let $d=class extends Yd(qd){set checked(e){this._checked=e,this._manageRequired(),this.requestUpdate()}get checked(){return this._checked}set required(e){this._required=e,this._manageRequired(),this.requestUpdate()}get required(){return this._required}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.autofocus=!1,this._checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name=void 0,this.value=``,this.disabled=!1,this.indeterminate=!1,this._required=!1,this.type=`checkbox`,this._handleClick=e=>{e.preventDefault(),this.disabled||this._toggleState()},this._handleKeyDown=e=>{var t;this.disabled||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),e.key===` `&&this._toggleState(),e.key===`Enter`&&(t=this._internals.form)?.requestSubmit())},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleKeyDown),this.updateComplete.then(()=>{this._manageRequired(),this._setActualFormValue()})}disconnectedCallback(){this.removeEventListener(`keydown`,this._handleKeyDown)}update(e){super.update(e),e.has(`checked`)&&(this.ariaChecked=this.checked?`true`:`false`)}formResetCallback(){this.checked=this.defaultChecked}formStateRestoreCallback(e,t){e&&(this.checked=!0)}_setActualFormValue(){let e=``;e=this.checked?this.value?this.value:`on`:null,this._internals.setFormValue(e)}_toggleState(){this.checked=!this.checked,this.indeterminate=!1,this._setActualFormValue(),this._manageRequired(),this.dispatchEvent(new Event(`change`,{bubbles:!0})),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_manageRequired(){!this.checked&&this.required?this._internals.setValidity({valueMissing:!0},`Please check this box if you want to proceed.`,this._inputEl??void 0):this._internals.setValidity({})}render(){let e=U({icon:!0,checked:this.checked,indeterminate:this.indeterminate}),t=U({"label-inner":!0}),n=I`<svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      class="check-icon"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M14.431 3.323l-8.47 10-.79-.036-3.35-4.77.818-.574 2.978 4.24 8.051-9.506.764.646z"
      />
    </svg>`,r=this.checked&&!this.indeterminate?n:L,i=this.indeterminate?I`<span class="indeterminate-icon"></span>`:L;return I`
      <div class="wrapper">
        <input
          ?autofocus=${this.autofocus}
          id="input"
          class="checkbox"
          type="checkbox"
          ?checked=${this.checked}
          value=${this.value}
        >
        <div class=${e}>${i}${r}</div>
        <label for="input" class="label" @click=${this._handleClick}>
          <span class=${t}>
            ${this._renderLabelAttribute()}
            <slot @slotchange=${this._handleSlotChange}></slot>
          </span>
        </label>
      </div>
    `}};$d.styles=Zd,$d.formAssociated=!0,$d.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},Qd([R({type:Boolean,reflect:!0})],$d.prototype,`autofocus`,void 0),Qd([R({type:Boolean,reflect:!0})],$d.prototype,`checked`,null),Qd([R({type:Boolean,reflect:!0,attribute:`default-checked`})],$d.prototype,`defaultChecked`,void 0),Qd([R({type:Boolean,reflect:!0})],$d.prototype,`invalid`,void 0),Qd([R({reflect:!0})],$d.prototype,`name`,void 0),Qd([R()],$d.prototype,`value`,void 0),Qd([R({type:Boolean,reflect:!0})],$d.prototype,`disabled`,void 0),Qd([R({type:Boolean,reflect:!0})],$d.prototype,`indeterminate`,void 0),Qd([R({type:Boolean,reflect:!0})],$d.prototype,`required`,null),Qd([R()],$d.prototype,`type`,void 0),Qd([xd(`#input`)],$d.prototype,`_inputEl`,void 0),$d=Qd([V(`vscode-checkbox`)],$d);const ef=[H,F`
    :host {
      display: block;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper {
      display: block;
    }

    ::slotted(vscode-checkbox) {
      margin-right: 20px;
    }

    ::slotted(vscode-checkbox:last-child) {
      margin-right: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-checkbox) {
      display: block;
      margin-bottom: 15px;
    }

    :host([variant='vertical']) ::slotted(vscode-checkbox:last-child) {
      margin-bottom: 0;
    }
  `];var tf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let nf=class extends B{constructor(){super(...arguments),this.role=`group`,this.variant=`horizontal`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};nf.styles=ef,tf([R({reflect:!0})],nf.prototype,`role`,void 0),tf([R({reflect:!0})],nf.prototype,`variant`,void 0),nf=tf([V(`vscode-checkbox-group`)],nf);const rf=[H,F`
    .collapsible {
      background-color: var(--vscode-sideBar-background, #181818);
    }

    .collapsible-header {
      align-items: center;
      background-color: var(--vscode-sideBarSectionHeader-background, #181818);
      cursor: pointer;
      display: flex;
      height: 22px;
      line-height: 22px;
      user-select: none;
    }

    .collapsible-header:focus {
      opacity: 1;
      outline-offset: -1px;
      outline-style: solid;
      outline-width: 1px;
      outline-color: var(--vscode-focusBorder, #0078d4);
    }

    .title {
      color: var(--vscode-sideBarTitle-foreground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: 11px;
      font-weight: 700;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .title .description {
      font-weight: 400;
      margin-left: 10px;
      text-transform: none;
      opacity: 0.6;
    }

    .header-icon {
      color: var(--vscode-icon-foreground, #cccccc);
      display: block;
      flex-shrink: 0;
      margin: 0 3px;
    }

    .collapsible.open .header-icon {
      transform: rotate(90deg);
    }

    .header-slots {
      align-items: center;
      display: flex;
      height: 22px;
      margin-left: auto;
      margin-right: 4px;
    }

    .actions {
      display: none;
    }

    .collapsible.open .actions {
      display: block;
    }

    .header-slots slot {
      display: flex;
      max-height: 22px;
      overflow: hidden;
    }

    .header-slots slot::slotted(div) {
      align-items: center;
      display: flex;
    }

    .collapsible-body {
      display: none;
      overflow: hidden;
    }

    .collapsible.open .collapsible-body {
      display: block;
    }
  `];var af=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let sf=class extends B{constructor(){super(...arguments),this.title=``,this.description=``,this.open=!1}_emitToggleEvent(){this.dispatchEvent(new CustomEvent(`vsc-collapsible-toggle`,{detail:{open:this.open}}))}_onHeaderClick(){this.open=!this.open,this._emitToggleEvent()}_onHeaderKeyDown(e){e.key===`Enter`&&(this.open=!this.open,this._emitToggleEvent())}render(){let e=U({collapsible:!0,open:this.open}),t=I`<svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      class="header-icon"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M10.072 8.024L5.715 3.667l.618-.62L11 7.716v.618L6.333 13l-.618-.619 4.357-4.357z"
      />
    </svg>`,n=this.description?I`<span class="description">${this.description}</span>`:L;return I`
      <div class=${e}>
        <div
          class="collapsible-header"
          tabindex="0"
          title=${this.title}
          @click=${this._onHeaderClick}
          @keydown=${this._onHeaderKeyDown}
        >
          ${t}
          <h3 class="title">${this.title}${n}</h3>
          <div class="header-slots">
            <div class="actions"><slot name="actions"></slot></div>
            <div class="decorations"><slot name="decorations"></slot></div>
          </div>
        </div>
        <div class="collapsible-body" part="body">
          <slot></slot>
        </div>
      </div>
    `}};sf.styles=rf,af([R({type:String})],sf.prototype,`title`,void 0),af([R()],sf.prototype,`description`,void 0),af([R({type:Boolean,reflect:!0})],sf.prototype,`open`,void 0),sf=af([V(`vscode-collapsible`)],sf);const cf=[H,F`
    :host {
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.4em;
      outline: none;
      position: relative;
    }

    .context-menu-item {
      background-color: var(--vscode-menu-background, #1f1f1f);
      color: var(--vscode-menu-foreground, #cccccc);
      display: flex;
      user-select: none;
      white-space: nowrap;
    }

    .ruler {
      border-bottom: 1px solid var(--vscode-menu-separatorBackground, #454545);
      display: block;
      margin: 0 0 4px;
      padding-top: 4px;
      width: 100%;
    }

    .context-menu-item a {
      align-items: center;
      border-color: transparent;
      border-radius: 3px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-menu-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      flex: 1 1 auto;
      height: 2em;
      margin-left: 4px;
      margin-right: 4px;
      outline: none;
      position: relative;
      text-decoration: inherit;
    }

    :host([selected]) .context-menu-item a {
      background-color: var(--vscode-menu-selectionBackground, #0078d4);
      border-color: var(--vscode-menu-selectionBorder, transparent);
      color: var(--vscode-menu-selectionForeground, #ffffff);
    }

    .label {
      background: none;
      display: flex;
      flex: 1 1 auto;
      font-size: 12px;
      line-height: 1;
      padding: 0 22px;
      text-decoration: none;
    }

    .keybinding {
      display: block;
      flex: 2 1 auto;
      line-height: 1;
      padding: 0 22px;
      text-align: right;
    }
  `];var lf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let uf=class extends B{constructor(){super(...arguments),this.label=``,this.keybinding=``,this.value=``,this.separator=!1,this.tabindex=0}onItemClick(){this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{label:this.label,keybinding:this.keybinding,value:this.value||this.label,separator:this.separator,tabindex:this.tabindex},bubbles:!0,composed:!0}))}render(){return I`
      ${this.separator?I`
            <div class="context-menu-item separator">
              <span class="ruler"></span>
            </div>
          `:I`
            <div class="context-menu-item">
              <a @click=${this.onItemClick}>
                ${this.label?I`<span class="label">${this.label}</span>`:L}
                ${this.keybinding?I`<span class="keybinding">${this.keybinding}</span>`:L}
              </a>
            </div>
          `}
    `}};uf.styles=cf,lf([R({type:String})],uf.prototype,`label`,void 0),lf([R({type:String})],uf.prototype,`keybinding`,void 0),lf([R({type:String})],uf.prototype,`value`,void 0),lf([R({type:Boolean,reflect:!0})],uf.prototype,`separator`,void 0),lf([R({type:Number})],uf.prototype,`tabindex`,void 0),uf=lf([V(`vscode-context-menu-item`)],uf);const df=[H,F`
    :host {
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.4em;
      position: relative;
    }

    .context-menu {
      background-color: var(--vscode-menu-background, #1f1f1f);
      border-color: var(--vscode-menu-border, #454545);
      border-radius: 5px;
      border-style: solid;
      border-width: 1px;
      box-shadow: 0 2px 8px var(--vscode-widget-shadow, rgba(0, 0, 0, 0.36));
      color: var(--vscode-menu-foreground, #cccccc);
      padding: 4px 0;
      white-space: nowrap;
    }

    .context-menu:focus {
      outline: 0;
    }
  `];var ff=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let pf=class extends B{set data(e){this._data=e;let t=[];e.forEach((e,n)=>{e.separator||t.push(n)}),this._clickableItemIndexes=t}get data(){return this._data}set show(e){this._show=e,this._selectedClickableItemIndex=-1,e&&this.updateComplete.then(()=>{this._wrapperEl&&this._wrapperEl.focus(),requestAnimationFrame(()=>{document.addEventListener(`click`,this._onClickOutsideBound,{once:!0})})})}get show(){return this._show}constructor(){super(),this.preventClose=!1,this.tabIndex=0,this._selectedClickableItemIndex=-1,this._show=!1,this._data=[],this._clickableItemIndexes=[],this._onClickOutsideBound=this._onClickOutside.bind(this),this.addEventListener(`keydown`,this._onKeyDown)}_onClickOutside(e){e.composedPath().includes(this)||(this.show=!1)}_onKeyDown(e){let{key:t}=e;switch(t!==`ArrowUp`&&t!==`ArrowDown`&&t!==`Escape`&&t!==`Enter`||e.preventDefault(),t){case`ArrowUp`:this._handleArrowUp();break;case`ArrowDown`:this._handleArrowDown();break;case`Escape`:this._handleEscape();break;case`Enter`:this._handleEnter()}}_handleArrowUp(){this._selectedClickableItemIndex===0?this._selectedClickableItemIndex=this._clickableItemIndexes.length-1:--this._selectedClickableItemIndex}_handleArrowDown(){this._selectedClickableItemIndex+1<this._clickableItemIndexes.length?this._selectedClickableItemIndex+=1:this._selectedClickableItemIndex=0}_handleEscape(){this.show=!1,document.removeEventListener(`click`,this._onClickOutsideBound)}_dispatchSelectEvent(e){let{keybinding:t,label:n,value:r,separator:i,tabindex:a}=e;this.dispatchEvent(new CustomEvent(`vsc-context-menu-select`,{detail:{keybinding:t,label:n,separator:i,tabindex:a,value:r}}))}_dispatchLegacySelectEvent(e){let{keybinding:t,label:n,value:r,separator:i,tabindex:a}=e,o={keybinding:t,label:n,value:r,separator:i,tabindex:a};this.dispatchEvent(new CustomEvent(`vsc-select`,{detail:o,bubbles:!0,composed:!0}))}_handleEnter(){if(this._selectedClickableItemIndex===-1)return;let e=this._clickableItemIndexes[this._selectedClickableItemIndex],t=this._wrapperEl.querySelectorAll(`vscode-context-menu-item`)[e];this._dispatchLegacySelectEvent(t),this._dispatchSelectEvent(t),this.preventClose||(this.show=!1,document.removeEventListener(`click`,this._onClickOutsideBound))}_onItemClick(e){let t=e.currentTarget;this._dispatchLegacySelectEvent(t),this._dispatchSelectEvent(t),this.preventClose||(this.show=!1)}_onItemMouseOver(e){let t=e.target,n=t.dataset.index?+t.dataset.index:-1,r=this._clickableItemIndexes.findIndex(e=>e===n);r!==-1&&(this._selectedClickableItemIndex=r)}_onItemMouseOut(){this._selectedClickableItemIndex=-1}render(){if(!this._show)return I`${L}`;let e=this._clickableItemIndexes[this._selectedClickableItemIndex];return I`
      <div class="context-menu" tabindex="0">
        ${this.data?this.data.map(({label:t=``,keybinding:n=``,value:r=``,separator:i=!1,tabindex:a=0},o)=>I`
                <vscode-context-menu-item
                  label=${t}
                  keybinding=${n}
                  value=${r}
                  ?separator=${i}
                  ?selected=${o===e}
                  tabindex=${a}
                  @vsc-click=${this._onItemClick}
                  @mouseover=${this._onItemMouseOver}
                  @mouseout=${this._onItemMouseOut}
                  data-index=${o}
                ></vscode-context-menu-item>
              `):I`<slot></slot>`}
      </div>
    `}};pf.styles=df,ff([R({type:Array,attribute:!1})],pf.prototype,`data`,null),ff([R({type:Boolean,reflect:!0,attribute:`prevent-close`})],pf.prototype,`preventClose`,void 0),ff([R({type:Boolean,reflect:!0})],pf.prototype,`show`,null),ff([R({type:Number,reflect:!0})],pf.prototype,`tabIndex`,void 0),ff([z()],pf.prototype,`_selectedClickableItemIndex`,void 0),ff([z()],pf.prototype,`_show`,void 0),ff([xd(`.context-menu`)],pf.prototype,`_wrapperEl`,void 0),pf=ff([V(`vscode-context-menu`)],pf);const mf=[H,F`
    :host {
      background-color: var(--vscode-foreground, #cccccc);
      display: block;
      height: 1px;
      margin-bottom: 10px;
      margin-top: 10px;
      opacity: 0.4;
    }
  `];var hf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let gf=class extends B{constructor(){super(...arguments),this.role=`separator`}render(){return I``}};gf.styles=mf,hf([R({reflect:!0})],gf.prototype,`role`,void 0),gf=hf([V(`vscode-divider`)],gf);const _f=[H,F`
    :host {
      display: block;
      max-width: 727px;
    }
  `];var vf,yf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};(function(e){e.HORIZONTAL=`horizontal`,e.VERTICAL=`vertical`})(vf||={});const bf=e=>e.tagName.toLocaleLowerCase()===`vscode-checkbox`,xf=e=>e.tagName.toLocaleLowerCase()===`vscode-radio`;let Sf=class extends B{constructor(){super(...arguments),this.breakpoint=490,this._responsive=!1,this._firstUpdateComplete=!1,this._resizeObserverCallbackBound=this._resizeObserverCallback.bind(this)}set responsive(e){this._responsive=e,this._firstUpdateComplete&&(e?this._activateResponsiveLayout():this._deactivateResizeObserver())}get responsive(){return this._responsive}get data(){return this._collectFormData()}_collectFormData(){let e=[`vscode-textfield`,`vscode-textarea`,`vscode-single-select`,`vscode-multi-select`,`vscode-checkbox`,`vscode-radio`].join(`,`),t=this.querySelectorAll(e),n={};return t.forEach(e=>{if(!e.hasAttribute(`name`))return;let t=e.getAttribute(`name`);t&&(bf(e)&&e.checked?n[t]=Array.isArray(n[t])?[...n[t],e.value]:[e.value]:e.tagName.toLocaleLowerCase()===`vscode-multi-select`?n[t]=e.value:bf(e)&&!e.checked?n[t]=Array.isArray(n[t])?n[t]:[]:xf(e)&&e.checked||(e=>[`vscode-textfield`,`vscode-textarea`].includes(e.tagName.toLocaleLowerCase()))(e)||(e=>e.tagName.toLocaleLowerCase()===`vscode-single-select`)(e)?n[t]=e.value:xf(e)&&!e.checked&&(n[t]=n[t]?n[t]:``))}),n}_toggleCompactLayout(e){this._assignedFormGroups.forEach(t=>{t.dataset.originalVariant||(t.dataset.originalVariant=t.variant);let n=t.dataset.originalVariant;e===vf.VERTICAL&&n===`horizontal`?t.variant=`vertical`:t.variant=n,t.querySelectorAll(`vscode-checkbox-group, vscode-radio-group`).forEach(t=>{t.dataset.originalVariant||(t.dataset.originalVariant=t.variant);let n=t.dataset.originalVariant;e===vf.HORIZONTAL&&n===vf.HORIZONTAL?t.variant=`horizontal`:t.variant=`vertical`})})}_resizeObserverCallback(e){let t=0;for(let n of e)t=n.contentRect.width;let n=t<this.breakpoint?vf.VERTICAL:vf.HORIZONTAL;n!==this._currentFormGroupLayout&&(this._toggleCompactLayout(n),this._currentFormGroupLayout=n)}_activateResponsiveLayout(){this._resizeObserver=new ResizeObserver(this._resizeObserverCallbackBound),this._resizeObserver.observe(this._wrapperElement)}_deactivateResizeObserver(){var e;(e=this._resizeObserver)?.disconnect(),this._resizeObserver=null}firstUpdated(){this._firstUpdateComplete=!0,this._responsive&&this._activateResponsiveLayout()}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};Sf.styles=_f,yf([R({type:Boolean,reflect:!0})],Sf.prototype,`responsive`,null),yf([R({type:Number})],Sf.prototype,`breakpoint`,void 0),yf([R({type:Object})],Sf.prototype,`data`,null),yf([xd(`.wrapper`)],Sf.prototype,`_wrapperElement`,void 0),yf([Cd({selector:`vscode-form-group`})],Sf.prototype,`_assignedFormGroups`,void 0),Sf=yf([V(`vscode-form-container`)],Sf);const Cf=[H,F`
    :host {
      --label-right-margin: 14px;
      --label-width: 150px;

      display: block;
      margin: 15px 0;
    }

    :host([variant='settings-group']) {
      margin: 0;
      padding: 12px 14px 18px;
      max-width: 727px;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper,
    :host([variant='settings-group']) .wrapper {
      display: block;
    }

    :host([variant='horizontal']) ::slotted(vscode-checkbox-group),
    :host([variant='horizontal']) ::slotted(vscode-radio-group) {
      width: calc(100% - calc(var(--label-width) + var(--label-right-margin)));
    }

    :host([variant='horizontal']) ::slotted(vscode-label) {
      margin-right: var(--label-right-margin);
      text-align: right;
      width: var(--label-width);
    }

    :host([variant='settings-group']) ::slotted(vscode-label) {
      height: 18px;
      line-height: 18px;
      margin-bottom: 4px;
      margin-right: 0;
      padding: 0;
    }

    ::slotted(vscode-form-helper) {
      margin-left: calc(var(--label-width) + var(--label-right-margin));
    }

    :host([variant='vertical']) ::slotted(vscode-form-helper),
    :host([variant='settings-group']) ::slotted(vscode-form-helper) {
      display: block;
      margin-left: 0;
    }

    :host([variant='settings-group']) ::slotted(vscode-form-helper) {
      margin-bottom: 0;
      margin-top: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-label),
    :host([variant='settings-group']) ::slotted(vscode-label) {
      display: block;
      margin-left: 0;
      text-align: left;
    }

    :host([variant='settings-group']) ::slotted(vscode-inputbox),
    :host([variant='settings-group']) ::slotted(vscode-textfield),
    :host([variant='settings-group']) ::slotted(vscode-textarea),
    :host([variant='settings-group']) ::slotted(vscode-single-select),
    :host([variant='settings-group']) ::slotted(vscode-multi-select) {
      margin-top: 9px;
    }

    ::slotted(vscode-button:first-child) {
      margin-left: calc(var(--label-width) + var(--label-right-margin));
    }

    :host([variant='vertical']) ::slotted(vscode-button) {
      margin-left: 0;
    }

    ::slotted(vscode-button) {
      margin-right: 4px;
    }
  `];var wf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Tf=class extends B{constructor(){super(...arguments),this.variant=`horizontal`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};Tf.styles=Cf,wf([R({reflect:!0})],Tf.prototype,`variant`,void 0),Tf=wf([V(`vscode-form-group`)],Tf);const Ef=[H,F`
    :host {
      display: block;
      line-height: 1.4em;
      margin-bottom: 4px;
      margin-top: 4px;
      max-width: 720px;
      opacity: 0.9;
    }

    :host([vertical]) {
      margin-left: 0;
    }
  `];var Df=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const Of=new CSSStyleSheet;Of.replaceSync(`
  vscode-form-helper * {
    margin: 0;
  }

  vscode-form-helper *:not(:last-child) {
    margin-bottom: 8px;
  }
`);let kf=class extends B{constructor(){super(),this._injectLightDOMStyles()}_injectLightDOMStyles(){let e=document.adoptedStyleSheets.find(e=>e===Of);e||document.adoptedStyleSheets.push(Of)}render(){return I`<slot></slot>`}};kf.styles=Ef,kf=Df([V(`vscode-form-helper`)],kf);let Af=0;const jf=(e=``)=>(Af++,`${e}${Af}`),Mf=[H,F`
    :host {
      display: block;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper {
      display: block;
    }

    ::slotted(vscode-radio) {
      margin-right: 20px;
    }

    ::slotted(vscode-radio:last-child) {
      margin-right: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-radio) {
      display: block;
      margin-bottom: 15px;
    }

    :host([variant='vertical']) ::slotted(vscode-radio:last-child) {
      margin-bottom: 0;
    }
  `];var Nf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Pf=class extends B{constructor(){super(...arguments),this.variant=`horizontal`,this.role=`radiogroup`,this._focusedRadio=-1,this._checkedRadio=-1,this._firstContentLoaded=!1,this._onKeyDownBound=this._onKeyDown.bind(this)}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._onKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._onKeyDownBound)}_uncheckPreviousChecked(e,t){e!==-1&&(this._radios[e].checked=!1),t!==-1&&(this._radios[t].tabIndex=-1)}_afterCheck(){this._focusedRadio=this._checkedRadio,this._radios[this._checkedRadio].checked=!0,this._radios[this._checkedRadio].tabIndex=0,this._radios[this._checkedRadio].focus()}_checkPrev(){let e=this._radios.findIndex(e=>e.checked),t=this._radios.findIndex(e=>e.focused),n=t===-1?e:t;this._uncheckPreviousChecked(e,t),this._checkedRadio=n===-1?this._radios.length-1:n-1>=0?n-1:this._radios.length-1,this._afterCheck()}_checkNext(){let e=this._radios.findIndex(e=>e.checked),t=this._radios.findIndex(e=>e.focused),n=t===-1?e:t;this._uncheckPreviousChecked(e,t),n===-1?this._checkedRadio=0:n+1<this._radios.length?this._checkedRadio=n+1:this._checkedRadio=0,this._afterCheck()}_onKeyDown(e){let{key:t}=e;[`ArrowLeft`,`ArrowUp`,`ArrowRight`,`ArrowDown`].includes(t)&&e.preventDefault(),t!==`ArrowRight`&&t!==`ArrowDown`||this._checkNext(),t!==`ArrowLeft`&&t!==`ArrowUp`||this._checkPrev()}_onChange(e){let t=this._radios.findIndex(t=>t===e.target);t!==-1&&(this._focusedRadio!==-1&&(this._radios[this._focusedRadio].tabIndex=-1),this._checkedRadio!==-1&&this._checkedRadio!==t&&(this._radios[this._checkedRadio].checked=!1),this._focusedRadio=t,this._checkedRadio=t,this._radios[t].tabIndex=0)}_onSlotChange(){if(!this._firstContentLoaded){let e=this._radios.findIndex(e=>e.autofocus);e>-1&&(this._focusedRadio=e),this._firstContentLoaded=!0}this._radios.forEach((e,t)=>{this._focusedRadio>-1?e.tabIndex=t===this._focusedRadio?0:-1:e.tabIndex=t===0?0:-1})}render(){return I`
      <div class="wrapper">
        <slot
          @slotchange=${this._onSlotChange}
          @vsc-change=${this._onChange}
        ></slot>
      </div>
    `}};Pf.styles=Mf,Nf([R({reflect:!0})],Pf.prototype,`variant`,void 0),Nf([R({reflect:!0})],Pf.prototype,`role`,void 0),Nf([Cd({selector:`vscode-radio`})],Pf.prototype,`_radios`,void 0),Nf([z()],Pf.prototype,`_focusedRadio`,void 0),Nf([z()],Pf.prototype,`_checkedRadio`,void 0),Pf=Nf([V(`vscode-radio-group`)],Pf);const Ff=[H,F`
    :host {
      display: inline-block;
      height: 40px;
      position: relative;
      width: 320px;
    }

    :host([cols]) {
      width: auto;
    }

    :host([rows]) {
      height: auto;
    }

    .shadow {
      box-shadow: var(--vscode-scrollbar-shadow, #000000) 0 6px 6px -6px inset;
      display: none;
      inset: 0 0 auto 0;
      height: 6px;
      pointer-events: none;
      position: absolute;
      width: 100%;
    }

    .shadow.visible {
      display: block;
    }

    textarea {
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border-color: var(--vscode-settings-textInputBorder, transparent);
      border-radius: 2px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      height: 100%;
      width: 100%;
    }

    :host([cols]) textarea {
      width: auto;
    }

    :host([rows]) textarea {
      height: auto;
    }

    :host([invalid]) textarea,
    :host(:invalid) textarea {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    textarea.monospace {
      background-color: var(--vscode-editor-background, #1f1f1f);
      color: var(--vscode-editor-foreground, #cccccc);
      font-family: var(--vscode-editor-font-family, monospace);
      font-size: var(--vscode-editor-font-size, 14px);
      font-weight: var(--vscode-editor-font-weight, normal);
    }

    .textarea.monospace::placeholder {
      color: var(
        --vscode-editor-inlineValuesForeground,
        rgba(255, 255, 255, 0.5)
      );
    }

    textarea.cursor-pointer {
      cursor: pointer;
    }

    textarea:focus {
      border-color: var(--vscode-focusBorder, #0078d4);
      outline: none;
    }

    textarea::placeholder {
      color: var(--vscode-input-placeholderForeground, #989898);
      opacity: 1;
    }

    textarea::-webkit-scrollbar-track {
      background-color: transparent;
    }

    textarea::-webkit-scrollbar {
      width: 14px;
    }

    textarea::-webkit-scrollbar-thumb {
      background-color: transparent;
    }

    textarea:hover::-webkit-scrollbar-thumb {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
    }

    textarea::-webkit-scrollbar-thumb:hover {
      background-color: var(
        --vscode-scrollbarSlider-hoverBackground,
        rgba(100, 100, 100, 0.7)
      );
    }

    textarea::-webkit-scrollbar-thumb:active {
      background-color: var(
        --vscode-scrollbarSlider-activeBackground,
        rgba(191, 191, 191, 0.4)
      );
    }

    textarea::-webkit-scrollbar-corner {
      background-color: transparent;
    }

    textarea::-webkit-resizer {
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAHCAYAAADEUlfTAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAACJJREFUeJxjYMAOZuIQZ5j5//9/rJJESczEKYGsG6cEXgAAsEEefMxkua4AAAAASUVORK5CYII=');
      background-repeat: no-repeat;
      background-position: right bottom;
    }
  `];var G=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let K=class extends B{set value(e){this._value=e,this._internals.setFormValue(e)}get value(){return this._value}get wrappedElement(){return this._textareaEl}get form(){return this._internals.form}get type(){return`textarea`}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue=``,this.disabled=!1,this.invalid=!1,this.label=``,this.maxLength=void 0,this.minLength=void 0,this.rows=void 0,this.cols=void 0,this.name=void 0,this.placeholder=void 0,this.readonly=!1,this.resize=`none`,this.required=!1,this.spellcheck=!1,this.monospace=!1,this._value=``,this._textareaPointerCursor=!1,this._shadow=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._textareaEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._textareaEl.value)})}updated(e){let t=[`maxLength`,`minLength`,`required`];for(let n of e.keys())if(t.includes(String(n))){this.updateComplete.then(()=>{this._setValidityFromInput()});break}}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this._value=e})}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}_setValidityFromInput(){this._internals.setValidity(this._textareaEl.validity,this._textareaEl.validationMessage,this._textareaEl)}_dataChanged(){this._value=this._textareaEl.value,this._internals.setFormValue(this._textareaEl.value)}_handleChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{data:this.value,originalEvent:e}}))}_handleInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent(`vsc-input`,{detail:{data:e.data,originalEvent:e}}))}_handleMouseMove(e){if(this._textareaEl.clientHeight>=this._textareaEl.scrollHeight)return void(this._textareaPointerCursor=!1);let t=this._textareaEl.getBoundingClientRect(),n=e.clientX;this._textareaPointerCursor=n>=t.left+t.width-14-2}_handleScroll(){this._shadow=this._textareaEl.scrollTop>0}render(){return I`
      <div
        class=${U({shadow:!0,visible:this._shadow})}
      ></div>
      <textarea
        autocomplete=${W(this.autocomplete)}
        ?autofocus=${this.autofocus}
        ?disabled=${this.disabled}
        aria-label=${this.label}
        id="textarea"
        class=${U({monospace:this.monospace,"cursor-pointer":this._textareaPointerCursor})}
        maxlength=${W(this.maxLength)}
        minlength=${W(this.minLength)}
        rows=${W(this.rows)}
        cols=${W(this.cols)}
        name=${W(this.name)}
        placeholder=${W(this.placeholder)}
        ?readonly=${this.readonly}
        .style=${Fd({resize:this.resize})}
        ?required=${this.required}
        spellcheck=${this.spellcheck}
        @change=${this._handleChange}
        @input=${this._handleInput}
        @mousemove=${this._handleMouseMove}
        @scroll=${this._handleScroll}
        .value=${this._value}
      ></textarea>
    `}};K.styles=Ff,K.formAssociated=!0,K.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},G([R()],K.prototype,`autocomplete`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`autofocus`,void 0),G([R({attribute:`default-value`})],K.prototype,`defaultValue`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`disabled`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`invalid`,void 0),G([R({attribute:!1})],K.prototype,`label`,void 0),G([R({type:Number})],K.prototype,`maxLength`,void 0),G([R({type:Number})],K.prototype,`minLength`,void 0),G([R({type:Number})],K.prototype,`rows`,void 0),G([R({type:Number})],K.prototype,`cols`,void 0),G([R()],K.prototype,`name`,void 0),G([R()],K.prototype,`placeholder`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`readonly`,void 0),G([R()],K.prototype,`resize`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`required`,void 0),G([R({type:Boolean})],K.prototype,`spellcheck`,void 0),G([R({type:Boolean,reflect:!0})],K.prototype,`monospace`,void 0),G([R()],K.prototype,`value`,null),G([xd(`#textarea`)],K.prototype,`_textareaEl`,void 0),G([z()],K.prototype,`_value`,void 0),G([z()],K.prototype,`_textareaPointerCursor`,void 0),G([z()],K.prototype,`_shadow`,void 0),K=G([V(`vscode-textarea`)],K);const If=_u(Ed()),Lf=[H,F`
    :host {
      align-items: center;
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border-color: var(
        --vscode-settings-textInputBorder,
        var(--vscode-settings-textInputBackground, #3c3c3c)
      );
      border-radius: 2px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: inline-flex;
      max-width: 100%;
      position: relative;
      width: 320px;
    }

    :host([focused]) {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    :host([invalid]),
    :host(:invalid) {
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    :host([invalid]) input,
    :host(:invalid) input {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
    }

    ::slotted([slot='content-before']) {
      display: block;
      margin-left: 2px;
    }

    ::slotted([slot='content-after']) {
      display: block;
      margin-right: 2px;
    }

    slot[name='content-before'],
    slot[name='content-after'] {
      align-items: center;
      display: flex;
    }

    input {
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border: 0;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, ${If});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 18px;
      outline: none;
      padding-bottom: 3px;
      padding-left: 4px;
      padding-right: 4px;
      padding-top: 3px;
      width: 100%;
    }

    input:read-only:not([type='file']) {
      cursor: not-allowed;
    }

    input::placeholder {
      color: var(--vscode-input-placeholderForeground, #989898);
      opacity: 1;
    }

    input[type='file'] {
      line-height: 24px;
      padding-bottom: 0;
      padding-left: 2px;
      padding-top: 0;
    }

    input[type='file']::file-selector-button {
      background-color: var(--vscode-button-background, #0078d4);
      border: 0;
      border-radius: 2px;
      color: var(--vscode-button-foreground, #ffffff);
      cursor: pointer;
      font-family: var(--vscode-font-family, ${If});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 20px;
      padding: 0 14px;
    }

    input[type='file']::file-selector-button:hover {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }
  `];var q=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let J=class extends B{set type(e){this._type=[`color`,`date`,`datetime-local`,`email`,`file`,`month`,`number`,`password`,`search`,`tel`,`text`,`time`,`url`,`week`].includes(e)?e:`text`}get type(){return this._type}set value(e){this.type!==`file`&&(this._value=e,this._internals.setFormValue(e)),this.updateComplete.then(()=>{this._setValidityFromInput()})}get value(){return this._value}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._setValidityFromInput(),this._internals.checkValidity()}reportValidity(){return this._setValidityFromInput(),this._internals.reportValidity()}get wrappedElement(){return this._inputEl}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue=``,this.disabled=!1,this.focused=!1,this.invalid=!1,this.label=``,this.max=void 0,this.maxLength=void 0,this.min=void 0,this.minLength=void 0,this.multiple=!1,this.name=void 0,this.pattern=void 0,this.placeholder=void 0,this.readonly=!1,this.required=!1,this.step=void 0,this._value=``,this._type=`text`,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._inputEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._inputEl.value)})}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`max`,`maxlength`,`min`,`minlength`,`pattern`,`required`,`step`].includes(e)&&this.updateComplete.then(()=>{this._setValidityFromInput()})}formResetCallback(){this.value=this.defaultValue,this.requestUpdate()}formStateRestoreCallback(e,t){this.value=e}_dataChanged(){if(this._value=this._inputEl.value,this.type===`file`&&this._inputEl.files)for(let e of this._inputEl.files)this._internals.setFormValue(e);else this._internals.setFormValue(this._inputEl.value)}_setValidityFromInput(){this._inputEl&&this._internals.setValidity(this._inputEl.validity,this._inputEl.validationMessage,this._inputEl)}_onInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent(`vsc-input`,{detail:{data:e.data,originalEvent:e}}))}_onChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{data:this.value,originalEvent:e}}))}_onFocus(){this.focused=!0}_onBlur(){this.focused=!1}_onKeyDown(e){var t;e.key===`Enter`&&this._internals.form&&(t=this._internals.form)?.requestSubmit()}render(){return I`
      <slot name="content-before"></slot>
      <input
        id="input"
        type=${this.type}
        ?autofocus=${this.autofocus}
        autocomplete=${W(this.autocomplete)}
        aria-label=${this.label}
        ?disabled=${this.disabled}
        max=${W(this.max)}
        maxlength=${W(this.maxLength)}
        min=${W(this.min)}
        minlength=${W(this.minLength)}
        ?multiple=${this.multiple}
        name=${W(this.name)}
        pattern=${W(this.pattern)}
        placeholder=${W(this.placeholder)}
        ?readonly=${this.readonly}
        ?required=${this.required}
        step=${W(this.step)}
        .value=${this._value}
        @blur=${this._onBlur}
        @change=${this._onChange}
        @focus=${this._onFocus}
        @input=${this._onInput}
        @keydown=${this._onKeyDown}
      >
      <slot name="content-after"></slot>
    `}};J.styles=Lf,J.formAssociated=!0,J.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},q([R()],J.prototype,`autocomplete`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`autofocus`,void 0),q([R({attribute:`default-value`})],J.prototype,`defaultValue`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`disabled`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`focused`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`invalid`,void 0),q([R({attribute:!1})],J.prototype,`label`,void 0),q([R({type:Number})],J.prototype,`max`,void 0),q([R({type:Number})],J.prototype,`maxLength`,void 0),q([R({type:Number})],J.prototype,`min`,void 0),q([R({type:Number})],J.prototype,`minLength`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`multiple`,void 0),q([R({reflect:!0})],J.prototype,`name`,void 0),q([R()],J.prototype,`pattern`,void 0),q([R()],J.prototype,`placeholder`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`readonly`,void 0),q([R({type:Boolean,reflect:!0})],J.prototype,`required`,void 0),q([R({type:Number})],J.prototype,`step`,void 0),q([R({reflect:!0})],J.prototype,`type`,null),q([R()],J.prototype,`value`,null),q([xd(`#input`)],J.prototype,`_inputEl`,void 0),q([z()],J.prototype,`_value`,void 0),q([z()],J.prototype,`_type`,void 0),J=q([V(`vscode-textfield`)],J);const Rf=[H,F`
    :host {
      color: var(--vscode-foreground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: 600;
      line-height: ${1.2307692307692308};
      cursor: default;
      display: block;
      padding: 5px 0;
    }

    .wrapper {
      display: block;
    }

    .wrapper.required:after {
      content: ' *';
    }

    ::slotted(.normal) {
      font-weight: normal;
    }

    ::slotted(.lightened) {
      color: var(--vscode-foreground, #cccccc);
      opacity: 0.9;
    }
  `];var zf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Bf=class extends B{constructor(){super(...arguments),this.required=!1,this._id=``,this._htmlFor=``,this._connected=!1}set htmlFor(e){this._htmlFor=e,this.setAttribute(`for`,e),this._connected&&this._connectWithTarget()}get htmlFor(){return this._htmlFor}set id(e){this._id=e}get id(){return this._id}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback(),this._connected=!0,this._id===``&&(this._id=jf(`vscode-label-`),this.setAttribute(`id`,this._id)),this._connectWithTarget()}_getTarget(){let e=null;if(this._htmlFor){let t=this.getRootNode({composed:!1});t&&(e=t.querySelector(`#${this._htmlFor}`))}return e}async _connectWithTarget(){await this.updateComplete;let e=this._getTarget();(e instanceof Pf||e instanceof nf)&&e.setAttribute(`aria-labelledby`,this._id);let t=``;this.textContent&&(t=this.textContent.trim()),(e instanceof J||e instanceof K)&&(e.label=t)}_handleClick(){let e=this._getTarget();e&&`focus`in e&&e.focus()}render(){return I`
      <label
        class=${U({wrapper:!0,required:this.required})}
        @click=${this._handleClick}
        ><slot></slot
      ></label>
    `}};Bf.styles=Rf,zf([R({reflect:!0,attribute:`for`})],Bf.prototype,`htmlFor`,null),zf([R()],Bf.prototype,`id`,null),zf([R({type:Boolean,reflect:!0})],Bf.prototype,`required`,void 0),Bf=zf([V(`vscode-label`)],Bf);const Vf=I`
  <span class="icon">
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.976 10.072l4.357-4.357.62.618L8.284 11h-.618L3 6.333l.619-.618 4.357 4.357z"
      />
    </svg>
  </span>
`,{I:Hf}=fd,Uf=()=>document.createComment(``),Wf=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0){let t=r.insertBefore(Uf(),i),a=r.insertBefore(Uf(),i);n=new Hf(t,a,e,e.options)}else{let t=n._$AB.nextSibling,o=n._$AM,s=o!==e;if(s){var a;let t;(a=n._$AQ)?.call(n,e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==o._$AU&&n._$AP(t)}if(t!==i||s){let e=n._$AA;for(;e!==t;){let t=e.nextSibling;r.insertBefore(e,i),e=t}}}return n},Gf=(e,t,n=e)=>(e._$AI(t,n),e),Kf={},qf=e=>{var t;(t=e._$AP)?.call(e,!1,!0);let n=e._$AA,r=e._$AB.nextSibling;for(;n!==r;){let e=n.nextSibling;n.remove(),n=e}},Jf=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Yf=Nd(class extends Pd{constructor(e){if(super(e),e.type!==jd)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=(e=>e._$AH)(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Gf(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Gf(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Gf(i[d],a[m]),Wf(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Gf(i[f],a[p]),Wf(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=Jf(o,p,m),u=Jf(s,d,f)),l.has(s[d]))if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Wf(e,i[d]);Gf(t,a[p]),c[p]=t}else c[p]=Gf(n,a[p]),Wf(e,i[d],n),i[t]=null;p++}else qf(i[f]),f--;else qf(i[d]),d++;for(;p<=m;){let t=Wf(e,c[m+1]);Gf(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&qf(e)}return this.ut=o,((e,t=Kf)=>{e._$AH=t})(e,c),$u}});var Xf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Zf=class extends B{constructor(){super(...arguments),this.description=``,this.selected=!1,this.disabled=!1,this._initialized=!1,this._handleSlotChange=()=>{this._initialized&&this.dispatchEvent(new Event(`vsc-option-state-change`,{bubbles:!0}))}}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._initialized=!0})}willUpdate(e){this._initialized&&(e.has(`description`)||e.has(`value`)||e.has(`selected`)||e.has(`disabled`))&&this.dispatchEvent(new Event(`vsc-option-state-change`,{bubbles:!0}))}render(){return I`<slot @slotchange=${this._handleSlotChange}></slot>`}};Zf.styles=H,Xf([R({type:String})],Zf.prototype,`value`,void 0),Xf([R({type:String})],Zf.prototype,`description`,void 0),Xf([R({type:Boolean,reflect:!0})],Zf.prototype,`selected`,void 0),Xf([R({type:Boolean,reflect:!0})],Zf.prototype,`disabled`,void 0),Zf=Xf([V(`vscode-option`)],Zf);const Qf=(e,t,n)=>{let r=[];return e.forEach(e=>{let i;switch(n){case`startsWithPerTerm`:i=((e,t)=>{let n={match:!1,ranges:[]},r=e.toLowerCase(),i=t.toLowerCase(),a=r.split(` `),o=0;return a.forEach((t,r)=>{if(r>0&&(o+=a[r-1].length+1),n.match)return;let s=t.indexOf(i),c=i.length;s===0&&(n.match=!0,n.ranges.push([o+s,Math.min(o+s+c,e.length)]))}),n})(e.label,t);break;case`startsWith`:i=((e,t)=>{let n={match:!1,ranges:[]};return e.toLowerCase().indexOf(t.toLowerCase())===0&&(n.match=!0,n.ranges=[[0,t.length]]),n})(e.label,t);break;case`contains`:i=((e,t)=>{let n={match:!1,ranges:[]},r=e.toLowerCase().indexOf(t.toLowerCase());return r>-1&&(n.match=!0,n.ranges=[[r,r+t.length]]),n})(e.label,t);break;default:i=((e,t)=>{let n={match:!1,ranges:[]},r=0,i=0,a=t.length-1,o=e.toLowerCase(),s=t.toLowerCase();for(let e=0;e<=a;e++){if(i=o.indexOf(s[e],r),i===-1)return{match:!1,ranges:[]};n.match=!0,n.ranges.push([i,i+1]),r=i+1}return n})(e.label,t)}i.match&&r.push({...e,ranges:i.ranges})}),r},$f=e=>{let t=[];return e===` `?(t.push(I`&nbsp;`),t):(e.indexOf(` `)===0&&t.push(I`&nbsp;`),t.push(I`${e.trimStart().trimEnd()}`),e.lastIndexOf(` `)===e.length-1&&t.push(I`&nbsp;`),t)};function ep(e,t){let n=0;if(t<0||!e[t]||!e[t+1])return n;for(let r=t+1;r<e.length;r++)if(!e[r].disabled){n=r;break}return n}function tp(e,t){let n=0;if(t<0||!e[t]||!e[t-1])return n;for(let r=t-1;r>=0;r--)if(!e[r].disabled){n=r;break}return n}var Y=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const np=22;var X=class extends B{set disabled(e){this._disabled=e,this.ariaDisabled=e?`true`:`false`,!0===e?(this._originalTabIndex=this.tabIndex,this.tabIndex=-1):(this.tabIndex=this._originalTabIndex??0,this._originalTabIndex=void 0),this.requestUpdate()}get disabled(){return this._disabled}set filter(e){[`contains`,`fuzzy`,`startsWith`,`startsWithPerTerm`].includes(e)?this._filter=e:(this._filter=`fuzzy`,console.warn(`[VSCode Webview Elements] Invalid filter: "${e}", fallback to default. Valid values are: "contains", "fuzzy", "startsWith", "startsWithPerm".`,this))}get filter(){return this._filter}set options(e){this._options=e.map((e,t)=>({...e,index:t}))}get options(){return this._options.map(({label:e,value:t,description:n,selected:r,disabled:i})=>({label:e,value:t,description:n,selected:r,disabled:i}))}constructor(){super(),this.ariaExpanded=`false`,this.creatable=!1,this.combobox=!1,this.invalid=!1,this.focused=!1,this.open=!1,this.position=`below`,this.tabIndex=0,this._firstUpdateCompleted=!1,this._activeIndex=-1,this._currentDescription=``,this._filter=`fuzzy`,this._filterPattern=``,this._selectedIndex=-1,this._selectedIndexes=[],this._options=[],this._value=``,this._values=[],this._listScrollTop=0,this._isPlaceholderOptionActive=!1,this._isBeingFiltered=!1,this._multiple=!1,this._valueOptionIndexMap={},this._isHoverForbidden=!1,this._disabled=!1,this._originalTabIndex=void 0,this._onClickOutside=e=>{e.composedPath().findIndex(e=>e===this)===-1&&(this._toggleDropdown(!1),window.removeEventListener(`click`,this._onClickOutside))},this._onMouseMove=()=>{this._isHoverForbidden=!1,window.removeEventListener(`mousemove`,this._onMouseMove)},this._onComponentKeyDown=e=>{[` `,`ArrowUp`,`ArrowDown`,`Escape`].includes(e.key)&&(e.stopPropagation(),e.preventDefault()),e.key===`Enter`&&this._onEnterKeyDown(e),e.key===` `&&this._onSpaceKeyDown(),e.key===`Escape`&&this._toggleDropdown(!1),e.key===`ArrowUp`&&this._onArrowUpKeyDown(),e.key===`ArrowDown`&&this._onArrowDownKeyDown()},this._onComponentFocus=()=>{this.focused=!0},this._onComponentBlur=()=>{this.focused=!1},this.addEventListener(`vsc-option-state-change`,e=>{e.stopPropagation(),this._setStateFromSlottedElements(),this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._onComponentKeyDown),this.addEventListener(`focus`,this._onComponentFocus),this.addEventListener(`blur`,this._onComponentBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._onComponentKeyDown),this.removeEventListener(`focus`,this._onComponentFocus),this.removeEventListener(`blur`,this._onComponentBlur)}firstUpdated(e){this._firstUpdateCompleted=!0}willUpdate(e){e.has(`required`)&&this._firstUpdateCompleted&&this._manageRequired()}get _filteredOptions(){return this.combobox&&this._filterPattern!==``?Qf(this._options,this._filterPattern,this._filter):this._options}get _currentOptions(){return this.combobox?this._filteredOptions:this._options}get _isSuggestedOptionVisible(){if(!this.combobox||!this.creatable)return!1;let e=this._valueOptionIndexMap[this._filterPattern]!==void 0,t=this._filterPattern.length>0;return!e&&t}_manageRequired(){}_setStateFromSlottedElements(){let e=[],t=0,n=this._assignedOptions??[],r=[],i=[];this._valueOptionIndexMap={},n.forEach((n,a)=>{let{innerText:o,description:s,disabled:c}=n,l=typeof n.value==`string`?n.value:o.trim(),u=n.selected??!1,d={label:o.trim(),value:l,description:s,selected:u,index:t,disabled:c};t=e.push(d),u&&!this._multiple&&(this._activeIndex=a),u&&(r.push(e.length-1),i.push(l)),this._valueOptionIndexMap[d.value]=d.index}),this._options=e,r.length>0&&(this._selectedIndex=r[0],this._selectedIndexes=r,this._value=i[0],this._values=i),this._multiple||this.combobox||r.length!==0||(this._selectedIndex=this._options.length>0?0:-1)}async _toggleDropdown(e){this.open=e,this.ariaExpanded=String(e),e&&!this._multiple&&(this._activeIndex=this._selectedIndex),!e||this._multiple||this.combobox||(this._activeIndex=this._selectedIndex,this._activeIndex>9&&(await this.updateComplete,this._listElement.scrollTop=Math.floor(this._activeIndex*np))),e?window.addEventListener(`click`,this._onClickOutside):window.removeEventListener(`click`,this._onClickOutside)}_createSuggestedOption(){let e=this._options.length,t=document.createElement(`vscode-option`);return t.value=this._filterPattern,md(this._filterPattern,t),this.appendChild(t),e}_dispatchChangeEvent(){this._multiple?this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{selectedIndexes:this._selectedIndexes,value:this._values}})):this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{selectedIndex:this._selectedIndex,value:this._value}})),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new Event(`input`))}async _createAndSelectSuggestedOption(){}_onFaceClick(){this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=0)}_toggleComboboxDropdown(){this._filterPattern=``,this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=-1)}_onComboboxButtonClick(){this._toggleComboboxDropdown()}_onComboboxButtonKeyDown(e){e.key===`Enter`&&this._toggleComboboxDropdown()}_onOptionMouseOver(e){if(this._isHoverForbidden)return;let t=e.target;t.matches(`.option`)&&(t.matches(`.placeholder`)?(this._isPlaceholderOptionActive=!0,this._activeIndex=-1):(this._isPlaceholderOptionActive=!1,this._activeIndex=Number(this.combobox?t.dataset.filteredIndex:t.dataset.index)))}_onPlaceholderOptionMouseOut(){this._isPlaceholderOptionActive=!1}_onNoOptionsClick(e){e.stopPropagation()}_onEnterKeyDown(e){if(this._isBeingFiltered=!1,e?.composedPath&&e.composedPath().find(e=>!!e.matches&&e.matches(`vscode-button.button-accept`)))return;let t=this.combobox?this._filteredOptions:this._options,n=!this.open;this._toggleDropdown(n),this._multiple||n||this._selectedIndex===this._activeIndex||(this._selectedIndex=this._activeIndex>-1?t[this._activeIndex].index:-1,this._value=this._selectedIndex>-1?this._options[this._selectedIndex].value:``,this._dispatchChangeEvent()),this.combobox&&(this._isPlaceholderOptionActive?this._createAndSelectSuggestedOption():(this._multiple||n||(this._selectedIndex=this._activeIndex>-1?this._filteredOptions[this._activeIndex].index:-1),!this._multiple&&n&&this.updateComplete.then(()=>{this._scrollActiveElementToTop()}))),this._multiple&&n&&(this._activeIndex=0)}_onSpaceKeyDown(){if(this.open){if(this.open&&this._multiple&&this._activeIndex>-1){let e=this.combobox?this._filteredOptions:this._options,t=e[this._activeIndex],n=[];this._options[t.index].selected=!t.selected,e.forEach(({index:e})=>{let{selected:t}=this._options[e];t&&n.push(e)}),this._selectedIndexes=n}}else this._toggleDropdown(!0)}_scrollActiveElementToTop(){this._listElement.scrollTop=Math.floor(this._activeIndex*np)}async _adjustOptionListScrollPos(e,t){let n=this.combobox?this._filteredOptions.length:this._options.length;if(this._isSuggestedOptionVisible&&(n+=1),n<=10)return;this._isHoverForbidden=!0,window.addEventListener(`mousemove`,this._onMouseMove);let r=this._listElement.scrollTop,i=t*np,a=i>=r&&i<=r+220-np;e===`down`&&(a||(this._listElement.scrollTop=t*np-198)),e===`up`&&(a||(this._listElement.scrollTop=Math.floor(this._activeIndex*np)))}_onArrowUpKeyDown(){if(this.open){if(this._activeIndex<=0&&(!this.combobox||!this.creatable))return;if(this._isPlaceholderOptionActive){let e=this._currentOptions.length-1;this._activeIndex=e,this._isPlaceholderOptionActive=!1}else{let e=tp(this.combobox?this._filteredOptions:this._options,this._activeIndex);e>-1&&(this._activeIndex=e,this._adjustOptionListScrollPos(`up`,e))}}}_onArrowDownKeyDown(){let e=this.combobox?this._filteredOptions.length:this._options.length,t=this.combobox?this._filteredOptions:this._options,n=this._isSuggestedOptionVisible;if(n&&(e+=1),this.open){if(this._isPlaceholderOptionActive&&this._activeIndex===-1)return;if(n&&this._activeIndex===e-2)this._isPlaceholderOptionActive=!0,this._adjustOptionListScrollPos(`down`,e-1),this._activeIndex=-1;else if(this._activeIndex<e-1){let e=ep(t,this._activeIndex);e>-1&&(this._activeIndex=e,this._adjustOptionListScrollPos(`down`,e))}}}_onSlotChange(){this._setStateFromSlottedElements(),this.requestUpdate()}_onComboboxInputFocus(e){e.target.select(),this._isBeingFiltered=!1,this._filterPattern=``}_onComboboxInputBlur(){this._isBeingFiltered=!1}_onComboboxInputInput(e){this._isBeingFiltered=!0,this._filterPattern=e.target.value,this._activeIndex=-1,this._toggleDropdown(!0)}_onComboboxInputClick(){this._isBeingFiltered=this._filterPattern!==``,this._toggleDropdown(!0)}_onOptionClick(e){this._isBeingFiltered=!1}_renderOptions(){let e=this.combobox?this._filteredOptions:this._options;return I`
      <ul
        class="options"
        @click=${this._onOptionClick}
        @mouseover=${this._onOptionMouseOver}
      >
        ${Yf(e,e=>e.index,(e,t)=>{var n;let r={active:t===this._activeIndex&&!e.disabled,disabled:e.disabled,option:!0,selected:e.selected},i={"checkbox-icon":!0,checked:e.selected},a=(n=e.ranges)?.length?((e,t)=>{let n=[],r=t.length;return r<1?I`${e}`:(t.forEach((i,a)=>{let o=e.substring(i[0],i[1]);a===0&&i[0]!==0&&n.push(...$f(e.substring(0,t[0][0]))),a>0&&a<r&&i[0]-t[a-1][1]!=0&&n.push(...$f(e.substring(t[a-1][1],i[0]))),n.push(I`<b>${$f(o)}</b>`),a===r-1&&i[1]<e.length&&n.push(...$f(e.substring(i[1],e.length)))}),n)})(e.label,e.ranges??[]):e.label;return I`
              <li
                class=${U(r)}
                data-index=${e.index}
                data-filtered-index=${t}
              >
                ${this._multiple?I`<span class=${U(i)}></span
                      ><span class="option-label">${a}</span>`:a}
              </li>
            `})}
        ${this._renderPlaceholderOption(e.length<1)}
      </ul>
    `}_renderPlaceholderOption(e){return this.combobox?this._valueOptionIndexMap[this._filterPattern]?L:this.creatable&&this._filterPattern.length>0?I`<li
        class=${U({option:!0,placeholder:!0,active:this._isPlaceholderOptionActive})}
        @mouseout=${this._onPlaceholderOptionMouseOut}
      >
        Add "${this._filterPattern}"
      </li>`:e?I`<li class="no-options" @click=${this._onNoOptionsClick}>
            No options
          </li>`:L:L}_renderDescription(){if(!this._options[this._activeIndex])return L;let{description:e}=this._options[this._activeIndex];return e?I`<div class="description">${e}</div>`:L}_renderSelectFace(){return I`${L}`}_renderMultiSelectLabel(){switch(this._selectedIndexes.length){case 0:return I`<span class="select-face-badge no-item"
          >No items selected</span
        >`;case 1:return I`<span class="select-face-badge">1 item selected</span>`;default:return I`<span class="select-face-badge"
          >${this._selectedIndexes.length} items selected</span
        >`}}_renderComboboxFace(){var e;let t=``;return t=this._isBeingFiltered?this._filterPattern:this._selectedIndex>-1?(e=this._options[this._selectedIndex])?.label??``:``,I`
      <div class="combobox-face face">
        ${this._multiple?this._renderMultiSelectLabel():L}
        <input
          class="combobox-input"
          spellcheck="false"
          type="text"
          autocomplete="off"
          .value=${t}
          @focus=${this._onComboboxInputFocus}
          @blur=${this._onComboboxInputBlur}
          @input=${this._onComboboxInputInput}
          @click=${this._onComboboxInputClick}
        >
        <button
          class="combobox-button"
          type="button"
          @click=${this._onComboboxButtonClick}
          @keydown=${this._onComboboxButtonKeyDown}
        >
          ${Vf}
        </button>
      </div>
    `}_renderDropdownControls(){return I`${L}`}_renderDropdown(){let e=U({dropdown:!0,multiple:this._multiple});return I`
      <div class=${e}>
        ${this.position===`above`?this._renderDescription():L}
        ${this._renderOptions()} ${this._renderDropdownControls()}
        ${this.position===`below`?this._renderDescription():L}
      </div>
    `}render(){return I`
      <slot class="main-slot" @slotchange=${this._onSlotChange}></slot>
      ${this.combobox?this._renderComboboxFace():this._renderSelectFace()}
      ${this.open?this._renderDropdown():L}
    `}};Y([R({type:String,reflect:!0,attribute:`aria-expanded`})],X.prototype,`ariaExpanded`,void 0),Y([R({type:Boolean,reflect:!0})],X.prototype,`creatable`,void 0),Y([R({type:Boolean,reflect:!0})],X.prototype,`combobox`,void 0),Y([R({type:Boolean,reflect:!0})],X.prototype,`disabled`,null),Y([R({type:Boolean,reflect:!0})],X.prototype,`invalid`,void 0),Y([R()],X.prototype,`filter`,null),Y([R({type:Boolean,reflect:!0})],X.prototype,`focused`,void 0),Y([R({type:Boolean,reflect:!0})],X.prototype,`open`,void 0),Y([R({type:Array})],X.prototype,`options`,null),Y([R({reflect:!0})],X.prototype,`position`,void 0),Y([R({type:Number,attribute:!0,reflect:!0})],X.prototype,`tabIndex`,void 0),Y([Cd({flatten:!0,selector:`vscode-option`})],X.prototype,`_assignedOptions`,void 0),Y([z()],X.prototype,`_activeIndex`,void 0),Y([z()],X.prototype,`_currentDescription`,void 0),Y([z()],X.prototype,`_filter`,void 0),Y([z()],X.prototype,`_filteredOptions`,null),Y([z()],X.prototype,`_filterPattern`,void 0),Y([z()],X.prototype,`_selectedIndex`,void 0),Y([z()],X.prototype,`_selectedIndexes`,void 0),Y([z()],X.prototype,`_options`,void 0),Y([z()],X.prototype,`_value`,void 0),Y([z()],X.prototype,`_values`,void 0),Y([z()],X.prototype,`_listScrollTop`,void 0),Y([z()],X.prototype,`_isPlaceholderOptionActive`,void 0),Y([z()],X.prototype,`_isBeingFiltered`,void 0),Y([xd(`.options`)],X.prototype,`_listElement`,void 0);var rp=[H,F`
    :host {
      display: inline-block;
      max-width: 100%;
      outline: none;
      position: relative;
      width: 320px;
    }

    .main-slot {
      display: none;
    }

    .select-face,
    .combobox-face {
      background-color: var(--vscode-settings-dropdownBackground, #313131);
      border-color: var(--vscode-settings-dropdownBorder, #3c3c3c);
      border-radius: 2px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-dropdownForeground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
      position: relative;
      user-select: none;
      width: 100%;
    }

    :host([invalid]) .select-face,
    :host(:invalid) .select-face,
    :host([invalid]) .combobox-face,
    :host(:invalid) .combobox-face {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .select-face {
      cursor: pointer;
      display: block;
      padding: 3px 4px;
    }

    .select-face .text {
      display: block;
      height: 18px;
      overflow: hidden;
    }

    .select-face.multiselect {
      padding: 0;
    }

    .select-face-badge {
      background-color: var(--vscode-badge-background, #616161);
      border-radius: 2px;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: inline-block;
      flex-shrink: 0;
      font-size: 11px;
      line-height: 16px;
      margin: 2px;
      padding: 2px 3px;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .select-face-badge.no-item {
      background-color: transparent;
      color: inherit;
    }

    .combobox-face {
      display: flex;
    }

    :host(:focus) .select-face,
    :host(:focus) .combobox-face,
    :host([focused]) .select-face,
    :host([focused]) .combobox-face {
      border-color: var(--vscode-focusBorder, #0078d4);
      outline: none;
    }

    .combobox-input {
      background-color: transparent;
      box-sizing: border-box;
      border: 0;
      color: var(--vscode-foreground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      line-height: 16px;
      padding: 4px;
      width: 100%;
    }

    .combobox-input:focus {
      outline: none;
    }

    .combobox-button {
      align-items: center;
      background-color: transparent;
      border: 0;
      border-radius: 2px;
      box-sizing: content-box;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      flex-shrink: 0;
      height: 16px;
      justify-content: center;
      margin: 1px 1px 0 0;
      padding: 3px;
      width: 22px;
    }

    .combobox-button:hover,
    .combobox-button:focus-visible {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
      outline-style: dashed;
      outline-color: var(--vscode-toolbar-hoverOutline, transparent);
    }

    .combobox-button:focus-visible {
      outline: none;
    }

    .icon {
      color: var(--vscode-foreground, #cccccc);
      display: block;
      height: 14px;
      pointer-events: none;
      width: 14px;
    }

    .select-face .icon {
      position: absolute;
      right: 6px;
      top: 5px;
    }

    .icon svg {
      color: var(--vscode-foreground, #cccccc);
      height: 100%;
      width: 100%;
    }

    .dropdown {
      background-color: var(--vscode-settings-dropdownBackground, #313131);
      border-color: var(--vscode-settings-dropdownListBorder, #454545);
      border-radius: 0 0 3px 3px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      left: 0;
      padding-bottom: 2px;
      position: absolute;
      top: 100%;
      width: 100%;
      z-index: var(--dropdown-z-index, 2);
    }

    :host([position='above']) .dropdown {
      border-radius: 3px 3px 0 0;
      bottom: 26px;
      padding-bottom: 0;
      padding-top: 2px;
      top: auto;
    }

    :host(:focus) .dropdown,
    :host([focused]) .dropdown {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    .options {
      box-sizing: border-box;
      cursor: pointer;
      list-style: none;
      margin: 0;
      max-height: 222px;
      overflow: auto;
      padding: 1px;
    }

    .option {
      align-items: center;
      box-sizing: border-box;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      height: 22px;
      line-height: 18px;
      min-height: calc(var(--vscode-font-size) * 1.3);
      padding: 1px 3px;
      user-select: none;
      outline-color: transparent;
      outline-offset: -1px;
      outline-style: solid;
      outline-width: 1px;
    }

    .option b {
      color: var(--vscode-list-highlightForeground, #2aaaff);
    }

    .option.active b {
      color: var(--vscode-list-focusHighlightForeground, #2aaaff);
    }

    .option:not(.disabled):hover {
      background-color: var(--vscode-list-hoverBackground, #2a2d2e);
      color: var(--vscode-list-hoverForeground, #ffffff);
    }

    :host-context(body[data-vscode-theme-kind='vscode-high-contrast'])
      .option:hover,
    :host-context(body[data-vscode-theme-kind='vscode-high-contrast-light'])
      .option:hover {
      outline-style: dotted;
      outline-color: var(--vscode-list-focusOutline, #0078d4);
      outline-width: 1px;
    }

    .option.disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }

    .option.active,
    .option.active:hover {
      background-color: var(--vscode-list-activeSelectionBackground, #04395e);
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
      outline-color: var(--vscode-list-activeSelectionBackground, #04395e);
      outline-style: solid;
      outline-width: 1px;
    }

    .no-options {
      align-items: center;
      border-color: transparent;
      border-style: solid;
      border-width: 1px;
      color: var(--vscode-foreground, #cccccc);
      cursor: default;
      display: flex;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
      min-height: calc(var(--vscode-font-size) * 1.3);
      opacity: 0.85;
      padding: 1px 3px;
      user-select: none;
    }

    .placeholder {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .placeholder span {
      font-weight: bold;
    }

    .placeholder:not(.disabled):hover {
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
    }

    :host-context(body[data-vscode-theme-kind='vscode-high-contrast'])
      .option.active,
    :host-context(body[data-vscode-theme-kind='vscode-high-contrast-light'])
      .option.active:hover {
      outline-color: var(--vscode-list-focusOutline, #0078d4);
      outline-style: dashed;
    }

    .option-label {
      display: block;
      pointer-events: none;
      width: 100%;
    }

    .dropdown.multiple .option.selected {
      background-color: var(--vscode-list-hoverBackground, #2a2d2e);
      outline-color: var(--vscode-list-hoverBackground, #2a2d2e);
    }

    .dropdown.multiple .option.selected.active {
      background-color: var(--vscode-list-activeSelectionBackground, #04395e);
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
      outline-color: var(--vscode-list-activeSelectionBackground, #04395e);
    }

    .checkbox-icon {
      background-color: var(--vscode-settings-checkboxBackground, #313131);
      border: 1px solid currentColor;
      border-radius: 2px;
      box-sizing: border-box;
      height: 14px;
      margin-right: 5px;
      overflow: hidden;
      position: relative;
      width: 14px;
    }

    .checkbox-icon.checked:before,
    .checkbox-icon.checked:after {
      content: '';
      display: block;
      height: 5px;
      position: absolute;
      transform: rotate(-45deg);
      width: 10px;
    }

    .checkbox-icon.checked:before {
      background-color: var(--vscode-foreground, #cccccc);
      left: 1px;
      top: 2.5px;
    }

    .checkbox-icon.checked:after {
      background-color: var(--vscode-settings-checkboxBackground, #313131);
      left: 1px;
      top: -0.5px;
    }

    .dropdown-controls {
      display: flex;
      justify-content: flex-end;
      padding: 4px;
    }

    .dropdown-controls :not(:last-child) {
      margin-right: 4px;
    }

    .action-icon {
      align-items: center;
      background-color: transparent;
      border: 0;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      height: 24px;
      justify-content: center;
      padding: 0;
      width: 24px;
    }

    .action-icon:focus {
      outline: none;
    }

    .action-icon:focus-visible {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }

    .description {
      border-color: var(--vscode-settings-dropdownBorder, #3c3c3c);
      border-style: solid;
      border-width: 1px 0 0;
      color: var(--vscode-foreground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.3;
      padding: 6px 4px;
      word-wrap: break-word;
    }

    :host([position='above']) .description {
      border-width: 0 0 1px;
    }
  `],ip=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let ap=class extends X{set selectedIndexes(e){let t=[];e.forEach(e=>{this._options[e]!==void 0&&(t.includes(e)||(this._options[e].selected=!0,t.push(e)))}),this._selectedIndexes=t}get selectedIndexes(){return this._selectedIndexes}set value(e){let t=Array.isArray(e)?e.map(e=>String(e)):[String(e)];this._values=[],this._selectedIndexes.forEach(e=>{this._options[e].selected=!1}),this._selectedIndexes=[],t.forEach(e=>{typeof this._valueOptionIndexMap[e]==`number`&&(this._selectedIndexes.push(this._valueOptionIndexMap[e]),this._options[this._valueOptionIndexMap[e]].selected=!0,this._values.push(e))}),this._selectedIndexes.length>0?this._requestedValueToSetLater=[]:this._requestedValueToSetLater=Array.isArray(e)?e:[e],this._setFormValue(),this._manageRequired()}get value(){return this._values}get form(){return this._internals.form}get type(){return`select-multiple`}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.defaultValue=[],this.required=!1,this.name=void 0,this._requestedValueToSetLater=[],this._onOptionClick=e=>{let t=e.composedPath().find(e=>`matches`in e&&e.matches(`li.option`));if(!t)return;if(t.classList.contains(`placeholder`))return void this._createAndSelectSuggestedOption();let n=Number(t.dataset.index);if(this._options[n]){if(this._options[n].disabled)return;this._options[n].selected=!this._options[n].selected}this._selectedIndexes=[],this._values=[],this._options.forEach(e=>{e.selected&&(this._selectedIndexes.push(e.index),this._values.push(e.value))}),this._setFormValue(),this._manageRequired(),this._dispatchChangeEvent()},this._multiple=!0,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._setDefaultValue(),this._manageRequired()})}formResetCallback(){this.updateComplete.then(()=>{this.value=this.defaultValue})}formStateRestoreCallback(e,t){let n=Array.from(e.entries()).map(e=>String(e[1]));this.updateComplete.then(()=>{this.value=n})}_setDefaultValue(){if(Array.isArray(this.defaultValue)&&this.defaultValue.length>0){let e=this.defaultValue.map(e=>String(e));this.value=e}}_manageRequired(){let{value:e}=this;e.length===0&&this.required?this._internals.setValidity({valueMissing:!0},`Please select an item in the list.`,this._faceElement):this._internals.setValidity({})}_setFormValue(){let e=new FormData;this._values.forEach(t=>{e.append(this.name??``,t)}),this._internals.setFormValue(e)}async _createAndSelectSuggestedOption(){var e;super._createAndSelectSuggestedOption();let t=this._createSuggestedOption();await this.updateComplete,this.selectedIndexes=[...this.selectedIndexes,t],this._dispatchChangeEvent();let n=new CustomEvent(`vsc-multi-select-create-option`,{detail:{value:(e=this._options[t])?.value??``}});this.dispatchEvent(n),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){super._onSlotChange(),this._requestedValueToSetLater.length>0&&this.options.forEach((e,t)=>{this._requestedValueToSetLater.includes(e.value)&&(this._selectedIndexes.push(t),this._values.push(e.value),this._options[t].selected=!0,this._requestedValueToSetLater=this._requestedValueToSetLater.filter(t=>t!==e.value))})}_onMultiAcceptClick(){this._toggleDropdown(!1)}_onMultiDeselectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!1})),this._manageRequired(),this._dispatchChangeEvent()}_onMultiSelectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!0})),this._options.forEach((e,t)=>{this._selectedIndexes.push(t),this._values.push(e.value),this._dispatchChangeEvent()}),this._setFormValue(),this._manageRequired()}_renderLabel(){switch(this._selectedIndexes.length){case 0:return I`<span class="select-face-badge no-item"
          >No items selected</span
        >`;case 1:return I`<span class="select-face-badge">1 item selected</span>`;default:return I`<span class="select-face-badge"
          >${this._selectedIndexes.length} items selected</span
        >`}}_renderSelectFace(){return I`
      <div
        class="select-face face multiselect"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        ${this._renderLabel()} ${Vf}
      </div>
    `}_renderDropdownControls(){return this._filteredOptions.length>0?I`
          <div class="dropdown-controls">
            <button
              type="button"
              @click=${this._onMultiSelectAllClick}
              title="Select all"
              class="action-icon"
              id="select-all"
            >
              <vscode-icon name="checklist"></vscode-icon>
            </button>
            <button
              type="button"
              @click=${this._onMultiDeselectAllClick}
              title="Deselect all"
              class="action-icon"
              id="select-none"
            >
              <vscode-icon name="clear-all"></vscode-icon>
            </button>
            <vscode-button
              class="button-accept"
              @click=${this._onMultiAcceptClick}
              >OK</vscode-button
            >
          </div>
        `:I`${L}`}};ap.styles=rp,ap.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},ap.formAssociated=!0,ip([R({type:Array,attribute:`default-value`})],ap.prototype,`defaultValue`,void 0),ip([R({type:Boolean,reflect:!0})],ap.prototype,`required`,void 0),ip([R({reflect:!0})],ap.prototype,`name`,void 0),ip([R({type:Array,attribute:!1})],ap.prototype,`selectedIndexes`,null),ip([R({type:Array})],ap.prototype,`value`,null),ip([xd(`.face`)],ap.prototype,`_faceElement`,void 0),ap=ip([V(`vscode-multi-select`)],ap);const op=[H,F`
    :host {
      align-items: center;
      display: block;
      height: 28px;
      margin: 0;
      outline: none;
      width: 28px;
    }

    .progress {
      height: 100%;
      width: 100%;
    }

    .background {
      fill: none;
      stroke: transparent;
      stroke-width: 2px;
    }

    .indeterminate-indicator-1 {
      fill: none;
      stroke: var(--vscode-progressBar-background, #0078d4);
      stroke-width: 2px;
      stroke-linecap: square;
      transform-origin: 50% 50%;
      transform: rotate(-90deg);
      transition: all 0.2s ease-in-out;
      animation: spin-infinite 2s linear infinite;
    }

    @keyframes spin-infinite {
      0% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(0deg);
      }
      50% {
        stroke-dasharray: 21.99px 21.99px;
        transform: rotate(450deg);
      }
      100% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(1080deg);
      }
    }
  `];var sp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let cp=class extends B{constructor(){super(...arguments),this.ariaLabel=`Loading`,this.ariaLive=`assertive`,this.role=`alert`}render(){return I`<svg class="progress" part="progress" viewBox="0 0 16 16">
      <circle
        class="background"
        part="background"
        cx="8px"
        cy="8px"
        r="7px"
      ></circle>
      <circle
        class="indeterminate-indicator-1"
        part="indeterminate-indicator-1"
        cx="8px"
        cy="8px"
        r="7px"
      ></circle>
    </svg>`}};cp.styles=op,sp([R({reflect:!0,attribute:`aria-label`})],cp.prototype,`ariaLabel`,void 0),sp([R({reflect:!0,attribute:`aria-live`})],cp.prototype,`ariaLive`,void 0),sp([R({reflect:!0})],cp.prototype,`role`,void 0),cp=sp([V(`vscode-progress-ring`)],cp);const lp=[H,Xd,F`
    :host(:invalid) .icon,
    :host([invalid]) .icon {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .icon {
      border-radius: 9px;
    }

    .icon.checked:before {
      background-color: currentColor;
      border-radius: 4px;
      content: '';
      height: 8px;
      left: 50%;
      margin: -4px 0 0 -4px;
      position: absolute;
      top: 50%;
      width: 8px;
    }

    :host(:focus):host(:not([disabled])) .icon {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }
  `];var up=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let dp=class extends Yd(qd){constructor(){super(),this.autofocus=!1,this.checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name=``,this.value=``,this.disabled=!1,this.required=!1,this.role=`radio`,this.tabIndex=0,this._slottedText=``,this.type=`radio`,this._handleClick=()=>{this.disabled||this.checked||(this._checkButton(),this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event(`change`,{bubbles:!0})))},this._handleKeyDown=e=>{var t;this.disabled||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),e.key!==` `||this.checked||(this.checked=!0,this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event(`change`,{bubbles:!0}))),e.key===`Enter`&&(t=this._internals.form)?.requestSubmit())},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleKeyDown),this.addEventListener(`click`,this._handleClick),this._handleValueChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._handleKeyDown),this.removeEventListener(`click`,this._handleClick)}update(e){super.update(e),e.has(`checked`)&&this._handleValueChange(),e.has(`required`)&&this._handleValueChange()}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}formResetCallback(){this._getRadios().forEach(e=>{e.checked=e.defaultChecked}),this.updateComplete.then(()=>{this._handleValueChange()})}formStateRestoreCallback(e,t){this.value===e&&e!==``&&(this.checked=!0)}_dispatchCustomEvent(){this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_getRadios(){let e=this.getRootNode({composed:!0});if(!e)return[];let t=e.querySelectorAll(`vscode-radio[name="${this.name}"]`);return Array.from(t)}_uncheckOthers(e){e.forEach(e=>{e!==this&&(e.checked=!1)})}_checkButton(){let e=this._getRadios();this.checked=!0,e.forEach(e=>{e!==this&&(e.checked=!1)})}setComponentValidity(e){e?this._internals.setValidity({}):this._internals.setValidity({valueMissing:!0},`Please select one of these options.`,this._inputEl)}_setGroupValidity(e,t){this.updateComplete.then(()=>{e.forEach(e=>{e.setComponentValidity(t)})})}_setActualFormValue(){let e=``;e=this.checked?this.value?this.value:`on`:null,this._internals.setFormValue(e)}_handleValueChange(){let e=this._getRadios(),t=e.some(e=>e.required);if(this._setActualFormValue(),this.checked)this._uncheckOthers(e),this._setGroupValidity(e,!0);else{let n=!!e.find(e=>e.checked),r=t&&!n;this._setGroupValidity(e,!r)}}render(){let e=U({icon:!0,checked:this.checked}),t=U({"label-inner":!0,"is-slot-empty":this._slottedText===``});return I`
      <div class="wrapper">
        <input
          ?autofocus=${this.autofocus}
          id="input"
          class="radio"
          type="checkbox"
          ?checked=${this.checked}
          value=${this.value}
          tabindex=${this.tabIndex}
        >
        <div class=${e}></div>
        <label for="input" class="label" @click=${this._handleClick}>
          <span class=${t}>
            ${this._renderLabelAttribute()}
            <slot @slotchange=${this._handleSlotChange}></slot>
          </span>
        </label>
      </div>
    `}};dp.styles=lp,dp.formAssociated=!0,dp.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},up([R({type:Boolean,reflect:!0})],dp.prototype,`autofocus`,void 0),up([R({type:Boolean,reflect:!0})],dp.prototype,`checked`,void 0),up([R({type:Boolean,reflect:!0,attribute:`default-checked`})],dp.prototype,`defaultChecked`,void 0),up([R({type:Boolean,reflect:!0})],dp.prototype,`invalid`,void 0),up([R({reflect:!0})],dp.prototype,`name`,void 0),up([R()],dp.prototype,`value`,void 0),up([R({type:Boolean,reflect:!0})],dp.prototype,`disabled`,void 0),up([R({type:Boolean,reflect:!0})],dp.prototype,`required`,void 0),up([R({reflect:!0})],dp.prototype,`role`,void 0),up([R({type:Number,reflect:!0})],dp.prototype,`tabIndex`,void 0),up([z()],dp.prototype,`_slottedText`,void 0),up([xd(`#input`)],dp.prototype,`_inputEl`,void 0),up([R()],dp.prototype,`type`,void 0),dp=up([V(`vscode-radio`)],dp);var fp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let pp=class extends X{set selectedIndex(e){this._selectedIndex=e,this._options[e]?(this._activeIndex=e,this._value=this._options[e].value,this._internals.setFormValue(this._value),this._manageRequired()):(this._value=``,this._internals.setFormValue(``),this._manageRequired())}get selectedIndex(){return this._selectedIndex}set value(e){this._options[this._selectedIndex]&&(this._options[this._selectedIndex].selected=!1),this._selectedIndex=this._options.findIndex(t=>t.value===e),this._selectedIndex>-1?(this._options[this._selectedIndex].selected=!0,this._value=e,this._requestedValueToSetLater=``):(this._value=``,this._requestedValueToSetLater=e),this._internals.setFormValue(this._value),this._manageRequired()}get value(){var e;return this._options[this._selectedIndex]?(e=this._options[this._selectedIndex])?.value??``:``}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}updateInputValue(){if(!this.combobox)return;let e=this.renderRoot.querySelector(`.combobox-input`);e&&(e.value=this._options[this._selectedIndex]?this._options[this._selectedIndex].label:``)}constructor(){super(),this.defaultValue=``,this.role=`listbox`,this.name=void 0,this.required=!1,this._requestedValueToSetLater=``,this._multiple=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._manageRequired()})}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this.value=e})}get type(){return`select-one`}get form(){return this._internals.form}async _createAndSelectSuggestedOption(){var e;let t=this._createSuggestedOption();await this.updateComplete,this.selectedIndex=t,this._dispatchChangeEvent();let n=new CustomEvent(`vsc-single-select-create-option`,{detail:{value:(e=this._options[t])?.value??``}});this.dispatchEvent(n),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){if(super._onSlotChange(),this._requestedValueToSetLater){let e=this._options.findIndex(e=>e.value===this._requestedValueToSetLater);e>0&&(this._selectedIndex=e,this._requestedValueToSetLater=``)}this._selectedIndex>-1&&this._options.length>0?(this._internals.setFormValue(this._options[this._selectedIndex].value),this._manageRequired()):(this._internals.setFormValue(null),this._manageRequired())}_onArrowUpKeyDown(){if(super._onArrowUpKeyDown(),this.open||this._selectedIndex<=0)return;let e=tp(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern=``,this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:``,this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onArrowDownKeyDown(){if(super._onArrowDownKeyDown(),this.open||this._selectedIndex>=this._options.length-1)return;let e=ep(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern=``,this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:``,this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onEnterKeyDown(e){super._onEnterKeyDown(e),this.updateInputValue(),this._internals.setFormValue(this._value),this._manageRequired()}_onOptionClick(e){super._onOptionClick(e);let t=e.composedPath().find(e=>{if(`matches`in e)return e.matches(`li.option`)});!t||t.matches(`.disabled`)||(t.classList.contains(`placeholder`)?this.creatable&&this._createAndSelectSuggestedOption():(this._selectedIndex=Number(t.dataset.index),this._value=this._options[this._selectedIndex].value,this._toggleDropdown(!1),this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()))}_manageRequired(){let{value:e}=this;e===``&&this.required?this._internals.setValidity({valueMissing:!0},`Please select an item in the list.`,this._face):this._internals.setValidity({})}_renderSelectFace(){var e;let t=(e=this._options[this._selectedIndex])?.label??``;return I`
      <div
        class="select-face face"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        <span class="text">${t}</span> ${Vf}
      </div>
    `}};pp.styles=rp,pp.shadowRootOptions={...gd.shadowRootOptions,delegatesFocus:!0},pp.formAssociated=!0,fp([R({attribute:`default-value`})],pp.prototype,`defaultValue`,void 0),fp([R({type:String,attribute:!0,reflect:!0})],pp.prototype,`role`,void 0),fp([R({reflect:!0})],pp.prototype,`name`,void 0),fp([R({type:Number,attribute:`selected-index`})],pp.prototype,`selectedIndex`,null),fp([R({type:String})],pp.prototype,`value`,null),fp([R({type:Boolean,reflect:!0})],pp.prototype,`required`,void 0),fp([xd(`.face`)],pp.prototype,`_face`,void 0),pp=fp([V(`vscode-single-select`)],pp);const mp=[H,F`
    :host {
      display: block;
      position: relative;
    }

    .scrollable-container {
      height: 100%;
      overflow: auto;
    }

    .scrollable-container::-webkit-scrollbar {
      cursor: default;
      width: 0;
    }

    .scrollable-container {
      scrollbar-width: none;
    }

    .shadow {
      box-shadow: var(--vscode-scrollbar-shadow, #000000) 0 6px 6px -6px inset;
      display: none;
      height: 3px;
      left: 0;
      pointer-events: none;
      position: absolute;
      top: 0;
      z-index: 1;
      width: 100%;
    }

    .shadow.visible {
      display: block;
    }

    .scrollbar-track {
      height: 100%;
      position: absolute;
      right: 0;
      top: 0;
      width: 10px;
      z-index: 100;
    }

    .scrollbar-track.hidden {
      display: none;
    }

    .scrollbar-thumb {
      background-color: transparent;
      min-height: var(--min-thumb-height, 20px);
      opacity: 0;
      position: absolute;
      right: 0;
      width: 10px;
    }

    .scrollbar-thumb.visible {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
      opacity: 1;
      transition: opacity 100ms;
    }

    .scrollbar-thumb.fade {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
      opacity: 0;
      transition: opacity 800ms;
    }

    .scrollbar-thumb.visible:hover {
      background-color: var(
        --vscode-scrollbarSlider-hoverBackground,
        rgba(100, 100, 100, 0.7)
      );
    }

    .scrollbar-thumb.visible.active,
    .scrollbar-thumb.visible.active:hover {
      background-color: var(
        --vscode-scrollbarSlider-activeBackground,
        rgba(191, 191, 191, 0.4)
      );
    }

    .prevent-interaction {
      bottom: 0;
      left: 0;
      right: 0;
      top: 0;
      position: absolute;
      z-index: 99;
    }

    .content {
      overflow: hidden;
    }
  `];var hp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let gp=class extends B{constructor(){super(...arguments),this.shadow=!0,this.scrolled=!1,this._isDragging=!1,this._thumbHeight=0,this._thumbY=0,this._thumbVisible=!1,this._thumbFade=!1,this._thumbActive=!1,this._scrollThumbStartY=0,this._mouseStartY=0,this._scrollbarVisible=!0,this._scrollbarTrackZ=0,this._resizeObserverCallback=()=>{this._updateScrollbar()},this._onSlotChange=()=>{this._zIndexFix()},this._onScrollThumbMouseMoveBound=this._onScrollThumbMouseMove.bind(this),this._onScrollThumbMouseUpBound=this._onScrollThumbMouseUp.bind(this),this._onComponentMouseOverBound=this._onComponentMouseOver.bind(this),this._onComponentMouseOutBound=this._onComponentMouseOut.bind(this)}set scrollPos(e){this._scrollableContainer.scrollTop=e}get scrollPos(){return this._scrollableContainer?this._scrollableContainer.scrollTop:0}get scrollMax(){return this._scrollableContainer?this._scrollableContainer.scrollHeight:0}connectedCallback(){super.connectedCallback(),this._hostResizeObserver=new ResizeObserver(this._resizeObserverCallback),this._contentResizeObserver=new ResizeObserver(this._resizeObserverCallback),this.requestUpdate(),this.updateComplete.then(()=>{this._scrollableContainer.addEventListener(`scroll`,this._onScrollableContainerScroll.bind(this)),this._hostResizeObserver.observe(this),this._contentResizeObserver.observe(this._contentElement)}),this.addEventListener(`mouseover`,this._onComponentMouseOverBound),this.addEventListener(`mouseout`,this._onComponentMouseOutBound)}disconnectedCallback(){super.disconnectedCallback(),this._hostResizeObserver.unobserve(this),this._hostResizeObserver.disconnect(),this._contentResizeObserver.unobserve(this._contentElement),this._contentResizeObserver.disconnect(),this.removeEventListener(`mouseover`,this._onComponentMouseOverBound),this.removeEventListener(`mouseout`,this._onComponentMouseOutBound)}_updateScrollbar(){let e=this.getBoundingClientRect(),t=this._contentElement.getBoundingClientRect();e.height>=t.height?this._scrollbarVisible=!1:(this._scrollbarVisible=!0,this._thumbHeight=e.height*(e.height/t.height)),this.requestUpdate()}_zIndexFix(){let e=0;this._assignedElements.forEach(t=>{if(`style`in t){let n=window.getComputedStyle(t).zIndex;/([0-9-])+/g.test(n)&&(e=Number(n)>e?Number(n):e)}}),this._scrollbarTrackZ=e+1,this.requestUpdate()}_onScrollThumbMouseDown(e){let t=this.getBoundingClientRect(),n=this._scrollThumbElement.getBoundingClientRect();this._mouseStartY=e.screenY,this._scrollThumbStartY=n.top-t.top,this._isDragging=!0,this._thumbActive=!0,document.addEventListener(`mousemove`,this._onScrollThumbMouseMoveBound),document.addEventListener(`mouseup`,this._onScrollThumbMouseUpBound)}_onScrollThumbMouseMove(e){let t=this._scrollThumbStartY+(e.screenY-this._mouseStartY),n=0,r=this.getBoundingClientRect().height,i=this._scrollThumbElement.getBoundingClientRect().height,a=this._contentElement.getBoundingClientRect().height;n=t<0?0:t>r-i?r-i:t,this._thumbY=n,this._scrollableContainer.scrollTop=n/(r-i)*(a-r)}_onScrollThumbMouseUp(e){this._isDragging=!1,this._thumbActive=!1;let t=this.getBoundingClientRect(),{x:n,y:r,width:i,height:a}=t,{pageX:o,pageY:s}=e;(o>n+i||o<n||s>r+a||s<r)&&(this._thumbFade=!0,this._thumbVisible=!1),document.removeEventListener(`mousemove`,this._onScrollThumbMouseMoveBound),document.removeEventListener(`mouseup`,this._onScrollThumbMouseUpBound)}_onScrollableContainerScroll(){let e=this._scrollableContainer.scrollTop;this.scrolled=e>0;let t=this.getBoundingClientRect().height,n=this._scrollThumbElement.getBoundingClientRect().height,r=e/(this._contentElement.getBoundingClientRect().height-t);this._thumbY=r*(t-n)}_onComponentMouseOver(){this._thumbVisible=!0,this._thumbFade=!1}_onComponentMouseOut(){this._thumbActive||(this._thumbVisible=!1,this._thumbFade=!0)}render(){return I`
      <div
        class="scrollable-container"
        .style=${Fd({userSelect:this._isDragging?`none`:`auto`})}
      >
        <div
          class=${U({shadow:!0,visible:this.scrolled})}
          .style=${Fd({zIndex:String(this._scrollbarTrackZ)})}
        ></div>
        ${this._isDragging?I`<div class="prevent-interaction"></div>`:L}
        <div
          class=${U({"scrollbar-track":!0,hidden:!this._scrollbarVisible})}
        >
          <div
            class=${U({"scrollbar-thumb":!0,visible:this._thumbVisible,fade:this._thumbFade,active:this._thumbActive})}
            .style=${Fd({height:`${this._thumbHeight}px`,top:`${this._thumbY}px`})}
            @mousedown=${this._onScrollThumbMouseDown}
          ></div>
        </div>
        <div class="content">
          <slot @slotchange=${this._onSlotChange}></slot>
        </div>
      </div>
    `}};gp.styles=mp,hp([R({type:Boolean,reflect:!0})],gp.prototype,`shadow`,void 0),hp([R({type:Boolean,reflect:!0})],gp.prototype,`scrolled`,void 0),hp([R({type:Number,attribute:`scroll-pos`})],gp.prototype,`scrollPos`,null),hp([R({type:Number,attribute:`scroll-max`})],gp.prototype,`scrollMax`,null),hp([z()],gp.prototype,`_isDragging`,void 0),hp([z()],gp.prototype,`_thumbHeight`,void 0),hp([z()],gp.prototype,`_thumbY`,void 0),hp([z()],gp.prototype,`_thumbVisible`,void 0),hp([z()],gp.prototype,`_thumbFade`,void 0),hp([z()],gp.prototype,`_thumbActive`,void 0),hp([xd(`.content`)],gp.prototype,`_contentElement`,void 0),hp([xd(`.scrollbar-thumb`,!0)],gp.prototype,`_scrollThumbElement`,void 0),hp([xd(`.scrollable-container`)],gp.prototype,`_scrollableContainer`,void 0),hp([Cd()],gp.prototype,`_assignedElements`,void 0),gp=hp([V(`vscode-scrollable`)],gp);const _p=[H,F`
    :host {
      --separator-border: var(--vscode-editorWidget-border, #454545);

      border: 1px solid var(--vscode-editorWidget-border, #454545);
      display: block;
      overflow: hidden;
      position: relative;
    }

    ::slotted(*) {
      height: 100%;
      width: 100%;
    }

    ::slotted(vscode-split-layout) {
      border: 0;
    }

    .wrapper {
      display: flex;
      height: 100%;
      width: 100%;
    }

    .wrapper.horizontal {
      flex-direction: column;
    }

    .start {
      box-sizing: border-box;
      flex: 1;
      min-height: 0;
      min-width: 0;
    }

    :host([split='vertical']) .start {
      border-right: 1px solid var(--separator-border);
    }

    :host([split='horizontal']) .start {
      border-bottom: 1px solid var(--separator-border);
    }

    .end {
      flex: 1;
      min-height: 0;
      min-width: 0;
    }

    :host([split='vertical']) .start,
    :host([split='vertical']) .end {
      height: 100%;
    }

    :host([split='horizontal']) .start,
    :host([split='horizontal']) .end {
      width: 100%;
    }

    .handle-overlay {
      display: none;
      height: 100%;
      left: 0;
      position: absolute;
      top: 0;
      width: 100%;
      z-index: 1;
    }

    .handle-overlay.active {
      display: block;
    }

    .handle-overlay.split-vertical {
      cursor: ew-resize;
    }

    .handle-overlay.split-horizontal {
      cursor: ns-resize;
    }

    .handle {
      background-color: transparent;
      position: absolute;
      z-index: 2;
    }

    .handle.hover {
      transition: background-color 0.1s ease-out 0.3s;
      background-color: var(--vscode-sash-hoverBorder, #0078d4);
    }

    .handle.hide {
      background-color: transparent;
      transition: background-color 0.1s ease-out;
    }

    .handle.split-vertical {
      cursor: ew-resize;
      height: 100%;
    }

    .handle.split-horizontal {
      cursor: ns-resize;
      width: 100%;
    }
  `];var vp,yp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const bp=e=>{if(!e)return{value:0,unit:`pixel`};let t,n;return e.endsWith(`%`)?(t=`percent`,n=+e.substring(0,e.length-1)):e.endsWith(`px`)?(t=`pixel`,n=+e.substring(0,e.length-2)):(t=`pixel`,n=+e),{unit:t,value:isNaN(n)?0:n}},xp=(e,t)=>t===0?0:Math.min(100,e/t*100),Sp=(e,t)=>t*(e/100);let Cp=vp=class extends B{set split(e){this._split!==e&&(this._split=e,this.resetHandlePosition())}get split(){return this._split}set handlePosition(e){this._rawHandlePosition=e,this._handlePositionPropChanged()}get handlePosition(){return this._rawHandlePosition}set fixedPane(e){this._fixedPane=e,this._fixedPanePropChanged()}get fixedPane(){return this._fixedPane}constructor(){super(),this._split=`vertical`,this.resetOnDblClick=!1,this.handleSize=4,this.initialHandlePosition=`50%`,this._fixedPane=`none`,this._handlePosition=0,this._isDragActive=!1,this._hover=!1,this._hide=!1,this._boundRect=new DOMRect,this._handleOffset=0,this._wrapperObserved=!1,this._fixedPaneSize=0,this._handleResize=e=>{let t=e[0].contentRect,{width:n,height:r}=t;this._boundRect=t;let i=this.split===`vertical`?n:r;this.fixedPane===`start`&&(this._handlePosition=this._fixedPaneSize),this.fixedPane===`end`&&(this._handlePosition=i-this._fixedPaneSize)},this._handleMouseUp=e=>{this._isDragActive=!1,e.target!==this&&(this._hover=!1,this._hide=!0),window.removeEventListener(`mouseup`,this._handleMouseUp),window.removeEventListener(`mousemove`,this._handleMouseMove);let{width:t,height:n}=this._boundRect,r=this.split===`vertical`?t:n,i=xp(this._handlePosition,r);this.dispatchEvent(new CustomEvent(`vsc-split-layout-change`,{detail:{position:this._handlePosition,positionInPercentage:i},composed:!0}))},this._handleMouseMove=e=>{let{clientX:t,clientY:n}=e,{left:r,top:i,height:a,width:o}=this._boundRect,s=this.split===`vertical`,c=s?o:a,l=s?t-r:n-i;this._handlePosition=Math.max(0,Math.min(l-this._handleOffset+this.handleSize/2,c)),this.fixedPane===`start`&&(this._fixedPaneSize=this._handlePosition),this.fixedPane===`end`&&(this._fixedPaneSize=c-this._handlePosition)},this._resizeObserver=new ResizeObserver(this._handleResize)}resetHandlePosition(){if(!this._wrapperEl)return void(this._handlePosition=0);let{width:e,height:t}=this._wrapperEl.getBoundingClientRect(),n=this.split===`vertical`?e:t,{value:r,unit:i}=bp(this.initialHandlePosition??`50%`);this._handlePosition=i===`percent`?Sp(r,n):r}connectedCallback(){super.connectedCallback()}firstUpdated(e){this.fixedPane!==`none`&&(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0),this._boundRect=this._wrapperEl.getBoundingClientRect();let{value:t,unit:n}=this.handlePosition?bp(this.handlePosition):bp(this.initialHandlePosition);this._setPosition(t,n),this._initFixedPane()}_handlePositionPropChanged(){if(this.handlePosition&&this._wrapperEl){this._boundRect=this._wrapperEl.getBoundingClientRect();let{value:e,unit:t}=bp(this.handlePosition);this._setPosition(e,t)}}_fixedPanePropChanged(){this._wrapperEl&&this._initFixedPane()}_initFixedPane(){if(this.fixedPane===`none`)this._wrapperObserved&&(this._resizeObserver.unobserve(this._wrapperEl),this._wrapperObserved=!1);else{let{width:e,height:t}=this._boundRect,n=this.split===`vertical`?e:t;this._fixedPaneSize=this.fixedPane===`start`?this._handlePosition:n-this._handlePosition,this._wrapperObserved||(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0)}}_setPosition(e,t){let{width:n,height:r}=this._boundRect,i=this.split===`vertical`?n:r;this._handlePosition=t===`percent`?Sp(e,i):e}_handleMouseOver(){this._hover=!0,this._hide=!1}_handleMouseOut(e){e.buttons!==1&&(this._hover=!1,this._hide=!0)}_handleMouseDown(e){e.stopPropagation(),e.preventDefault(),this._boundRect=this._wrapperEl.getBoundingClientRect();let{left:t,top:n}=this._boundRect,{left:r,top:i}=this._handleEl.getBoundingClientRect(),a=e.clientX-t,o=e.clientY-n;this.split===`vertical`&&(this._handleOffset=a-(r-t)),this.split===`horizontal`&&(this._handleOffset=o-(i-n)),this._isDragActive=!0,window.addEventListener(`mouseup`,this._handleMouseUp),window.addEventListener(`mousemove`,this._handleMouseMove)}_handleDblClick(){this.resetOnDblClick&&this.resetHandlePosition()}_handleSlotChange(){[...this._nestedLayoutsAtStart,...this._nestedLayoutsAtEnd].forEach(e=>{e instanceof vp&&e.resetHandlePosition()})}render(){let{width:e,height:t}=this._boundRect,n=this.split===`vertical`?e:t,r=this.fixedPane===`none`?`${xp(this._handlePosition,n)}%`:`${this._handlePosition}px`,i=``;i=this.fixedPane===`start`?`0 0 ${this._fixedPaneSize}px`:`1 1 ${xp(this._handlePosition,n)}%`;let a=``;a=this.fixedPane===`end`?`0 0 ${this._fixedPaneSize}px`:`1 1 ${xp(n-this._handlePosition,n)}%`;let o={left:this.split===`vertical`?r:`0`,top:this.split===`vertical`?`0`:r},s=this.handleSize??4;this.split===`vertical`&&(o.marginLeft=0-s/2+`px`,o.width=`${s}px`),this.split===`horizontal`&&(o.height=`${s}px`,o.marginTop=0-s/2+`px`);let c=U({"handle-overlay":!0,active:this._isDragActive,"split-vertical":this.split===`vertical`,"split-horizontal":this.split===`horizontal`}),l=U({handle:!0,hover:this._hover,hide:this._hide,"split-vertical":this.split===`vertical`,"split-horizontal":this.split===`horizontal`}),u={wrapper:!0,horizontal:this.split===`horizontal`};return I`
      <div class=${U(u)}>
        <div class="start" .style=${Fd({flex:i})}>
          <slot name="start" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class="end" .style=${Fd({flex:a})}>
          <slot name="end" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class=${c}></div>
        <div
          class=${l}
          .style=${Fd(o)}
          @mouseover=${this._handleMouseOver}
          @mouseout=${this._handleMouseOut}
          @mousedown=${this._handleMouseDown}
          @dblclick=${this._handleDblClick}
        ></div>
      </div>
    `}};Cp.styles=_p,yp([R({reflect:!0})],Cp.prototype,`split`,null),yp([R({type:Boolean,reflect:!0,attribute:`reset-on-dbl-click`})],Cp.prototype,`resetOnDblClick`,void 0),yp([R({type:Number,reflect:!0,attribute:`handle-size`})],Cp.prototype,`handleSize`,void 0),yp([R({reflect:!0,attribute:`initial-handle-position`})],Cp.prototype,`initialHandlePosition`,void 0),yp([R({attribute:`handle-position`})],Cp.prototype,`handlePosition`,null),yp([R({attribute:`fixed-pane`})],Cp.prototype,`fixedPane`,null),yp([z()],Cp.prototype,`_handlePosition`,void 0),yp([z()],Cp.prototype,`_isDragActive`,void 0),yp([z()],Cp.prototype,`_hover`,void 0),yp([z()],Cp.prototype,`_hide`,void 0),yp([xd(`.wrapper`)],Cp.prototype,`_wrapperEl`,void 0),yp([xd(`.handle`)],Cp.prototype,`_handleEl`,void 0),yp([Cd({slot:`start`,selector:`vscode-split-layout`})],Cp.prototype,`_nestedLayoutsAtStart`,void 0),yp([Cd({slot:`end`,selector:`vscode-split-layout`})],Cp.prototype,`_nestedLayoutsAtEnd`,void 0),Cp=vp=yp([V(`vscode-split-layout`)],Cp);const wp=[H,F`
    :host {
      border-bottom: 1px solid transparent;
      cursor: pointer;
      display: block;
      margin-bottom: -1px;
      overflow: hidden;
      padding: 7px 8px;
      text-overflow: ellipsis;
      user-select: none;
      white-space: nowrap;
    }

    :host([active]) {
      border-bottom-color: var(--vscode-panelTitle-activeForeground);
      color: var(--vscode-panelTitle-activeForeground);
    }

    :host([panel]) {
      border-bottom: 0;
      margin-bottom: 0;
      padding: 0;
    }

    :host(:focus-visible) {
      outline: none;
    }

    .wrapper {
      align-items: center;
      color: var(--vscode-foreground);
      display: flex;
      min-height: 20px;
      overflow: inherit;
      text-overflow: inherit;
      position: relative;
    }

    .wrapper.panel {
      color: var(--vscode-panelTitle-inactiveForeground);
    }

    .wrapper.panel.active,
    .wrapper.panel:hover {
      color: var(--vscode-panelTitle-activeForeground);
    }

    :host([panel]) .wrapper {
      display: flex;
      font-size: 11px;
      height: 31px;
      padding: 2px 10px;
      text-transform: uppercase;
    }

    .main {
      overflow: inherit;
      text-overflow: inherit;
    }

    .active-indicator {
      display: none;
    }

    .active-indicator.panel.active {
      border-top: 1px solid var(--vscode-panelTitle-activeBorder);
      bottom: 4px;
      display: block;
      left: 8px;
      pointer-events: none;
      position: absolute;
      right: 8px;
    }

    :host(:focus-visible) .wrapper {
      outline-color: var(--vscode-focusBorder);
      outline-offset: 3px;
      outline-style: solid;
      outline-width: 1px;
    }

    :host(:focus-visible) .wrapper.panel {
      outline-offset: -2px;
    }

    slot[name='content-before']::slotted(vscode-badge) {
      margin-right: 8px;
    }

    slot[name='content-after']::slotted(vscode-badge) {
      margin-left: 8px;
    }
  `];var Tp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Ep=class extends B{constructor(){super(...arguments),this.active=!1,this.ariaControls=``,this.panel=!1,this.role=`tab`,this.tabId=-1}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`active`){let e=n!==null;this.ariaSelected=e?`true`:`false`,this.tabIndex=e?0:-1}}render(){return I`
      <div
        class=${U({wrapper:!0,active:this.active,panel:this.panel})}
      >
        <div class="before"><slot name="content-before"></slot></div>
        <div class="main"><slot></slot></div>
        <div class="after"><slot name="content-after"></slot></div>
        <span
          class=${U({"active-indicator":!0,active:this.active,panel:this.panel})}
        ></span>
      </div>
    `}};Ep.styles=wp,Tp([R({type:Boolean,reflect:!0})],Ep.prototype,`active`,void 0),Tp([R({reflect:!0,attribute:`aria-controls`})],Ep.prototype,`ariaControls`,void 0),Tp([R({type:Boolean,reflect:!0})],Ep.prototype,`panel`,void 0),Tp([R({reflect:!0})],Ep.prototype,`role`,void 0),Tp([R({type:Number,reflect:!0,attribute:`tab-id`})],Ep.prototype,`tabId`,void 0),Ep=Tp([V(`vscode-tab-header`)],Ep);const Dp=[H,F`
    :host {
      display: block;
      overflow: hidden;
    }

    :host(:focus-visible) {
      outline-color: var(--vscode-focusBorder);
      outline-offset: 3px;
      outline-style: solid;
      outline-width: 1px;
    }

    :host([panel]) {
      background-color: var(--vscode-panel-background);
    }
  `];var Op=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let kp=class extends B{constructor(){super(...arguments),this.hidden=!1,this.ariaLabelledby=``,this.panel=!1,this.role=`tabpanel`,this.tabIndex=0}render(){return I` <slot></slot> `}};kp.styles=Dp,Op([R({type:Boolean,reflect:!0})],kp.prototype,`hidden`,void 0),Op([R({reflect:!0,attribute:`aria-labelledby`})],kp.prototype,`ariaLabelledby`,void 0),Op([R({type:Boolean,reflect:!0})],kp.prototype,`panel`,void 0),Op([R({reflect:!0})],kp.prototype,`role`,void 0),Op([R({type:Number,reflect:!0})],kp.prototype,`tabIndex`,void 0),kp=Op([V(`vscode-tab-panel`)],kp);const Ap=[H,F`
    :host {
      display: table;
      table-layout: fixed;
      width: 100%;
    }

    ::slotted(vscode-table-row:nth-child(even)) {
      background-color: var(--vsc-row-even-background);
    }

    ::slotted(vscode-table-row:nth-child(odd)) {
      background-color: var(--vsc-row-odd-background);
    }
  `];var jp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Mp=class extends B{constructor(){super(...arguments),this.role=`rowgroup`}render(){return I` <slot></slot> `}};Mp.styles=Ap,jp([R({reflect:!0})],Mp.prototype,`role`,void 0),Mp=jp([V(`vscode-table-body`)],Mp);const Np=[H,F`
    :host {
      border-bottom-color: var(--vscode-editorGroup-border);
      border-bottom-style: solid;
      border-bottom-width: var(--vsc-row-border-bottom-width);
      box-sizing: border-box;
      color: var(--vscode-foreground);
      display: table-cell;
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      height: 24px;
      overflow: hidden;
      padding-left: 10px;
      text-overflow: ellipsis;
      vertical-align: middle;
      white-space: nowrap;
    }

    :host([compact]) {
      display: block;
      height: auto;
      padding-bottom: 5px;
      width: 100% !important;
    }

    :host([compact]:first-child) {
      padding-top: 10px;
    }

    :host([compact]:last-child) {
      padding-bottom: 10px;
    }

    .wrapper {
      overflow: inherit;
      text-overflow: inherit;
      white-space: inherit;
      width: 100%;
    }

    .column-label {
      font-weight: bold;
    }
  `];var Pp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Fp=class extends B{constructor(){super(...arguments),this.role=`cell`,this.columnLabel=``,this.compact=!1}render(){let e=this.columnLabel?I`<div class="column-label" role="presentation">
          ${this.columnLabel}
        </div>`:L;return I`
      <div class="wrapper">
        ${e}
        <slot></slot>
      </div>
    `}};Fp.styles=Np,Pp([R({reflect:!0})],Fp.prototype,`role`,void 0),Pp([R({attribute:`column-label`})],Fp.prototype,`columnLabel`,void 0),Pp([R({type:Boolean,reflect:!0})],Fp.prototype,`compact`,void 0),Fp=Pp([V(`vscode-table-cell`)],Fp);const Ip=[H,F`
    :host {
      background-color: var(--vscode-keybindingTable-headerBackground);
      display: table;
      table-layout: fixed;
      width: 100%;
    }
  `];var Lp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Rp=class extends B{constructor(){super(...arguments),this.role=`rowgroup`}render(){return I` <slot></slot> `}};Rp.styles=Ip,Lp([R({reflect:!0})],Rp.prototype,`role`,void 0),Rp=Lp([V(`vscode-table-header`)],Rp);const zp=[H,F`
    :host {
      box-sizing: border-box;
      color: var(--vscode-foreground);
      display: table-cell;
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      font-weight: bold;
      line-height: 20px;
      overflow: hidden;
      padding-bottom: 5px;
      padding-left: 10px;
      padding-right: 0;
      padding-top: 5px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .wrapper {
      box-sizing: inherit;
      overflow: inherit;
      text-overflow: inherit;
      white-space: inherit;
      width: 100%;
    }
  `];var Bp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Vp=class extends B{constructor(){super(...arguments),this.role=`columnheader`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};Vp.styles=zp,Bp([R({reflect:!0})],Vp.prototype,`role`,void 0),Vp=Bp([V(`vscode-table-header-cell`)],Vp);const Hp=[H,F`
    :host {
      border-top-color: var(--vscode-editorGroup-border);
      border-top-style: solid;
      border-top-width: var(--vsc-row-border-top-width);
      display: var(--vsc-row-display);
      width: 100%;
    }
  `];var Up=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Wp=class extends B{constructor(){super(...arguments),this.role=`row`}render(){return I` <slot></slot> `}};Wp.styles=Hp,Up([R({reflect:!0})],Wp.prototype,`role`,void 0),Wp=Up([V(`vscode-table-row`)],Wp);const Gp=(e,t)=>typeof e!=`number`||Number.isNaN(e)?typeof e==`string`&&/^[0-9.]+$/.test(e)?Number(e)/t*100:typeof e==`string`&&/^[0-9.]+%$/.test(e)?Number(e.substring(0,e.length-1)):typeof e==`string`&&/^[0-9.]+px$/.test(e)?Number(e.substring(0,e.length-2))/t*100:null:e/t*100,Kp=[H,F`
    :host {
      display: block;
      --vsc-row-even-background: transparent;
      --vsc-row-odd-background: transparent;
      --vsc-row-border-bottom-width: 0;
      --vsc-row-border-top-width: 0;
      --vsc-row-display: table-row;
    }

    :host([bordered]),
    :host([bordered-rows]) {
      --vsc-row-border-bottom-width: 1px;
    }

    :host([compact]) {
      --vsc-row-display: block;
    }

    :host([bordered][compact]),
    :host([bordered-rows][compact]) {
      --vsc-row-border-bottom-width: 0;
      --vsc-row-border-top-width: 1px;
    }

    :host([zebra]) {
      --vsc-row-even-background: var(--vscode-keybindingTable-rowsBackground);
    }

    :host([zebra-odd]) {
      --vsc-row-odd-background: var(--vscode-keybindingTable-rowsBackground);
    }

    ::slotted(vscode-table-row) {
      width: 100%;
    }

    .wrapper {
      height: 100%;
      max-width: 100%;
      overflow: hidden;
      position: relative;
      width: 100%;
    }

    .wrapper.select-disabled {
      user-select: none;
    }

    .wrapper.resize-cursor {
      cursor: ew-resize;
    }

    .wrapper.compact-view .header-slot-wrapper {
      height: 0;
      overflow: hidden;
    }

    .scrollable {
      height: 100%;
    }

    .scrollable:before {
      background-color: transparent;
      content: '';
      display: block;
      height: 1px;
      position: absolute;
      width: 100%;
    }

    .wrapper:not(.compact-view) .scrollable:not([scrolled]):before {
      background-color: var(--vscode-editorGroup-border);
    }

    .sash {
      visibility: hidden;
    }

    :host([bordered-columns]) .sash,
    :host([bordered]) .sash {
      visibility: visible;
    }

    :host([resizable]) .wrapper:hover .sash {
      visibility: visible;
    }

    .sash {
      height: 100%;
      position: absolute;
      top: 0;
      width: 1px;
    }

    .wrapper.compact-view .sash {
      display: none;
    }

    .sash.resizable {
      cursor: ew-resize;
    }

    .sash-visible {
      background-color: var(--vscode-editorGroup-border);
      height: 100%;
      position: absolute;
      top: 30px;
      width: 1px;
    }

    .sash.hover .sash-visible {
      background-color: var(--vscode-sash-hoverBorder);
      transition: background-color 50ms linear 300ms;
    }

    .sash .sash-clickable {
      background-color: transparent;
      height: 100%;
      left: -2px;
      position: absolute;
      width: 5px;
    }
  `];var qp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Z=class extends B{constructor(){super(...arguments),this.role=`table`,this.resizable=!1,this.responsive=!1,this.bordered=!1,this.borderedColumns=!1,this.borderedRows=!1,this.breakpoint=300,this.minColumnWidth=`50px`,this.delayedResizing=!1,this.compact=!1,this.zebra=!1,this.zebraOdd=!1,this._sashPositions=[],this._isDragging=!1,this._sashHovers=[],this._columns=[],this._activeSashElementIndex=-1,this._activeSashCursorOffset=0,this._componentX=0,this._componentH=0,this._componentW=0,this._headerCells=[],this._cellsOfFirstRow=[],this._prevHeaderHeight=0,this._prevComponentHeight=0,this._componentResizeObserverCallback=()=>{this._memoizeComponentDimensions(),this._updateResizeHandlersSize(),this.responsive&&this._toggleCompactView(),this._resizeTableBody()},this._headerResizeObserverCallback=()=>{this._updateResizeHandlersSize()},this._bodyResizeObserverCallback=()=>{this._resizeTableBody()},this._onResizingMouseMove=e=>{e.stopPropagation(),this._updateActiveSashPosition(e.pageX),this.delayedResizing?this._resizeColumns(!1):this._resizeColumns(!0)},this._onResizingMouseUp=e=>{this._resizeColumns(!0),this._updateActiveSashPosition(e.pageX),this._sashHovers[this._activeSashElementIndex]=!1,this._isDragging=!1,this._activeSashElementIndex=-1,document.removeEventListener(`mousemove`,this._onResizingMouseMove),document.removeEventListener(`mouseup`,this._onResizingMouseUp)}}set columns(e){this._columns=e,this.isConnected&&this._initDefaultColumnSizes()}get columns(){return this._columns}connectedCallback(){super.connectedCallback(),this._memoizeComponentDimensions(),this._initDefaultColumnSizes()}disconnectedCallback(){var e,t,n;super.disconnectedCallback(),(e=this._componentResizeObserver)?.unobserve(this),(t=this._componentResizeObserver)?.disconnect(),(n=this._bodyResizeObserver)?.disconnect()}_px2Percent(e){return e/this._componentW*100}_percent2Px(e){return this._componentW*e/100}_memoizeComponentDimensions(){let e=this.getBoundingClientRect();this._componentH=e.height,this._componentW=e.width,this._componentX=e.x}_queryHeaderCells(){let e=this._assignedHeaderElements;return e&&e[0]?Array.from(e[0].querySelectorAll(`vscode-table-header-cell`)):[]}_getHeaderCells(){return this._headerCells.length||(this._headerCells=this._queryHeaderCells()),this._headerCells}_queryCellsOfFirstRow(){let e=this._assignedBodyElements;return e&&e[0]?Array.from(e[0].querySelectorAll(`vscode-table-row:first-child vscode-table-cell`)):[]}_getCellsOfFirstRow(){return this._cellsOfFirstRow.length||(this._cellsOfFirstRow=this._queryCellsOfFirstRow()),this._cellsOfFirstRow}_resizeTableBody(){let e=0,t=0,n=this.getBoundingClientRect().height;this._assignedHeaderElements&&this._assignedHeaderElements.length&&(e=this._assignedHeaderElements[0].getBoundingClientRect().height),this._assignedBodyElements&&this._assignedBodyElements.length&&(t=this._assignedBodyElements[0].getBoundingClientRect().height);let r=t-e-n;this._scrollableElement.style.height=r>0?n-e+`px`:`auto`}_initResizeObserver(){this._componentResizeObserver=new ResizeObserver(this._componentResizeObserverCallback),this._componentResizeObserver.observe(this),this._headerResizeObserver=new ResizeObserver(this._headerResizeObserverCallback),this._headerResizeObserver.observe(this._headerElement)}_calcColWidthPercentages(){let e=this._getHeaderCells().length,t=this.columns.slice(0,e),n=t.filter(e=>e===`auto`).length+e-t.length,r=100;if(t=t.map(e=>{let t=Gp(e,this._componentW);return t===null?`auto`:(r-=t,t)}),t.length<e)for(let n=t.length;n<e;n++)t.push(`auto`);return t=t.map(e=>e===`auto`?r/n:e),t}_initHeaderCellSizes(e){this._getHeaderCells().forEach((t,n)=>{t.style.width=`${e[n]}%`})}_initBodyColumnSizes(e){this._getCellsOfFirstRow().forEach((t,n)=>{t.style.width=`${e[n]}%`})}_initSashes(e){let t=e.length,n=0;this._sashPositions=[],e.forEach((e,r)=>{if(r<t-1){let t=n+e;this._sashPositions.push(t),n=t}})}_initDefaultColumnSizes(){let e=this._calcColWidthPercentages();this._initHeaderCellSizes(e),this._initBodyColumnSizes(e),this._initSashes(e)}_updateResizeHandlersSize(){let e=this._headerElement.getBoundingClientRect();if(e.height===this._prevHeaderHeight&&this._componentH===this._prevComponentHeight)return;this._prevHeaderHeight=e.height,this._prevComponentHeight=this._componentH;let t=this._componentH-e.height;this._sashVisibleElements.forEach(n=>{n.style.height=`${t}px`,n.style.top=`${e.height}px`})}_applyCompactViewColumnLabels(){let e=this._getHeaderCells().map(e=>e.innerText);this.querySelectorAll(`vscode-table-row`).forEach(t=>{t.querySelectorAll(`vscode-table-cell`).forEach((t,n)=>{t.columnLabel=e[n],t.compact=!0})})}_clearCompactViewColumnLabels(){this.querySelectorAll(`vscode-table-cell`).forEach(e=>{e.columnLabel=``,e.compact=!1})}_toggleCompactView(){let e=this.getBoundingClientRect().width<this.breakpoint;this.compact!==e&&(this.compact=e,e?this._applyCompactViewColumnLabels():this._clearCompactViewColumnLabels())}_onDefaultSlotChange(){this._assignedElements.forEach(e=>{e.tagName.toLowerCase()===`vscode-table-header`?e.slot=`header`:e.tagName.toLowerCase()!==`vscode-table-body`||(e.slot=`body`)})}_onHeaderSlotChange(){this._headerCells=this._queryHeaderCells()}_onBodySlotChange(){if(this._initDefaultColumnSizes(),this._initResizeObserver(),this._updateResizeHandlersSize(),!this._bodyResizeObserver){let e=this._assignedBodyElements[0]??null;e&&(this._bodyResizeObserver=new ResizeObserver(this._bodyResizeObserverCallback),this._bodyResizeObserver.observe(e))}}_onSashMouseOver(e){if(this._isDragging)return;let t=e.currentTarget,n=Number(t.dataset.index);this._sashHovers[n]=!0,this.requestUpdate()}_onSashMouseOut(e){if(e.stopPropagation(),this._isDragging)return;let t=e.currentTarget,n=Number(t.dataset.index);this._sashHovers[n]=!1,this.requestUpdate()}_onSashMouseDown(e){e.stopPropagation();let{pageX:t,currentTarget:n}=e,r=n,i=Number(r.dataset.index),a=r.getBoundingClientRect().x;this._isDragging=!0,this._activeSashElementIndex=i,this._sashHovers[this._activeSashElementIndex]=!0,this._activeSashCursorOffset=this._px2Percent(t-a);let o=this._getHeaderCells();this._headerCellsToResize=[],this._headerCellsToResize.push(o[i]),o[i+1]&&(this._headerCellsToResize[1]=o[i+1]);let s=this._bodySlot.assignedElements()[0].querySelectorAll(`vscode-table-row:first-child > vscode-table-cell`);this._cellsToResize=[],this._cellsToResize.push(s[i]),s[i+1]&&this._cellsToResize.push(s[i+1]),document.addEventListener(`mousemove`,this._onResizingMouseMove),document.addEventListener(`mouseup`,this._onResizingMouseUp)}_updateActiveSashPosition(e){let{prevSashPos:t,nextSashPos:n}=this._getSashPositions(),r=Gp(this.minColumnWidth,this._componentW);r===null&&(r=0);let i=t?t+r:r,a=n?n-r:100-r,o=this._px2Percent(e-this._componentX-this._percent2Px(this._activeSashCursorOffset));o=Math.max(o,i),o=Math.min(o,a),this._sashPositions[this._activeSashElementIndex]=o,this.requestUpdate()}_getSashPositions(){return{sashPos:this._sashPositions[this._activeSashElementIndex],prevSashPos:this._sashPositions[this._activeSashElementIndex-1]||0,nextSashPos:this._sashPositions[this._activeSashElementIndex+1]||100}}_resizeColumns(e=!0){let{sashPos:t,prevSashPos:n,nextSashPos:r}=this._getSashPositions(),i=`${t-n}%`,a=`${r-t}%`;this._headerCellsToResize[0].style.width=i,this._headerCellsToResize[1]&&(this._headerCellsToResize[1].style.width=a),e&&(this._cellsToResize[0].style.width=i,this._cellsToResize[1]&&(this._cellsToResize[1].style.width=a))}render(){let e=this._sashPositions.map((e,t)=>{let n=U({sash:!0,hover:this._sashHovers[t],resizable:this.resizable}),r=`${e}%`;return this.resizable?I`
            <div
              class=${n}
              data-index=${t}
              .style=${Fd({left:r})}
              @mousedown=${this._onSashMouseDown}
              @mouseover=${this._onSashMouseOver}
              @mouseout=${this._onSashMouseOut}
            >
              <div class="sash-visible"></div>
              <div class="sash-clickable"></div>
            </div>
          `:I`<div
            class=${n}
            data-index=${t}
            .style=${Fd({left:r})}
          >
            <div class="sash-visible"></div>
          </div>`}),t=U({wrapper:!0,"select-disabled":this._isDragging,"resize-cursor":this._isDragging,"compact-view":this.compact});return I`
      <div class=${t}>
        <div class="header">
          <slot name="caption"></slot>
          <div class="header-slot-wrapper">
            <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
          </div>
        </div>
        <vscode-scrollable class="scrollable">
          <div>
            <slot name="body" @slotchange=${this._onBodySlotChange}></slot>
          </div>
        </vscode-scrollable>
        ${e}
        <slot @slotchange=${this._onDefaultSlotChange}></slot>
      </div>
    `}};Z.styles=Kp,qp([R({reflect:!0})],Z.prototype,`role`,void 0),qp([R({type:Boolean,reflect:!0})],Z.prototype,`resizable`,void 0),qp([R({type:Boolean,reflect:!0})],Z.prototype,`responsive`,void 0),qp([R({type:Boolean,reflect:!0})],Z.prototype,`bordered`,void 0),qp([R({type:Boolean,reflect:!0,attribute:`bordered-columns`})],Z.prototype,`borderedColumns`,void 0),qp([R({type:Boolean,reflect:!0,attribute:`bordered-rows`})],Z.prototype,`borderedRows`,void 0),qp([R({type:Number})],Z.prototype,`breakpoint`,void 0),qp([R({type:Array})],Z.prototype,`columns`,null),qp([R({attribute:`min-column-width`})],Z.prototype,`minColumnWidth`,void 0),qp([R({type:Boolean,reflect:!0,attribute:`delayed-resizing`})],Z.prototype,`delayedResizing`,void 0),qp([R({type:Boolean,reflect:!0})],Z.prototype,`compact`,void 0),qp([R({type:Boolean,reflect:!0})],Z.prototype,`zebra`,void 0),qp([R({type:Boolean,reflect:!0,attribute:`zebra-odd`})],Z.prototype,`zebraOdd`,void 0),qp([xd(`slot[name="body"]`)],Z.prototype,`_bodySlot`,void 0),qp([xd(`.header`)],Z.prototype,`_headerElement`,void 0),qp([xd(`.scrollable`)],Z.prototype,`_scrollableElement`,void 0),qp([function(e){return(t,n)=>bd(0,0,{get(){return(this.renderRoot??Sd??(Sd=document.createDocumentFragment())).querySelectorAll(e)}})}(`.sash-visible`)],Z.prototype,`_sashVisibleElements`,void 0),qp([Cd({flatten:!0,selector:`vscode-table-header, vscode-table-body`})],Z.prototype,`_assignedElements`,void 0),qp([Cd({slot:`header`,flatten:!0,selector:`vscode-table-header`})],Z.prototype,`_assignedHeaderElements`,void 0),qp([Cd({slot:`body`,flatten:!0,selector:`vscode-table-body`})],Z.prototype,`_assignedBodyElements`,void 0),qp([z()],Z.prototype,`_sashPositions`,void 0),qp([z()],Z.prototype,`_isDragging`,void 0),Z=qp([V(`vscode-table`)],Z);const Jp=[H,F`
    :host {
      display: block;
    }

    .header {
      align-items: center;
      display: flex;
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      font-weight: var(--vscode-font-weight);
      width: 100%;
    }

    .header {
      border-bottom-color: var(--vscode-settings-headerBorder);
      border-bottom-style: solid;
      border-bottom-width: 1px;
    }

    .header.panel {
      background-color: var(--vscode-panel-background);
      border-bottom-width: 0;
      box-sizing: border-box;
      padding-left: 8px;
      padding-right: 8px;
    }

    slot[name='addons'] {
      display: block;
      margin-left: auto;
    }
  `];var Yp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Xp=class extends B{constructor(){super(),this.panel=!1,this.role=`tablist`,this.selectedIndex=0,this._tabHeaders=[],this._tabPanels=[],this._componentId=``,this._tabFocus=0,this._componentId=jf()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`selected-index`&&this._setActiveTab(),e===`panel`&&(this._tabHeaders.forEach(e=>e.panel=n!==null),this._tabPanels.forEach(e=>e.panel=n!==null))}_dispatchSelectEvent(){this.dispatchEvent(new CustomEvent(`vsc-select`,{detail:{selectedIndex:this.selectedIndex},composed:!0})),this.dispatchEvent(new CustomEvent(`vsc-tabs-select`,{detail:{selectedIndex:this.selectedIndex},composed:!0}))}_setActiveTab(){this._tabFocus=this.selectedIndex,this._tabPanels.forEach((e,t)=>{e.hidden=t!==this.selectedIndex}),this._tabHeaders.forEach((e,t)=>{e.active=t===this.selectedIndex})}_focusPrevTab(){this._tabFocus===0?this._tabFocus=this._tabHeaders.length-1:--this._tabFocus}_focusNextTab(){this._tabFocus===this._tabHeaders.length-1?this._tabFocus=0:this._tabFocus+=1}_onHeaderKeyDown(e){e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||(e.preventDefault(),this._tabHeaders[this._tabFocus].setAttribute(`tabindex`,`-1`),e.key===`ArrowLeft`?this._focusPrevTab():e.key===`ArrowRight`&&this._focusNextTab(),this._tabHeaders[this._tabFocus].setAttribute(`tabindex`,`0`),this._tabHeaders[this._tabFocus].focus()),e.key===`Enter`&&(e.preventDefault(),this.selectedIndex=this._tabFocus,this._dispatchSelectEvent())}_moveHeadersToHeaderSlot(){let e=this._mainSlotElements.filter(e=>e instanceof Ep);e.length>0&&e.forEach(e=>e.setAttribute(`slot`,`header`))}_onMainSlotChange(){this._moveHeadersToHeaderSlot(),this._tabPanels=this._mainSlotElements.filter(e=>e instanceof kp),this._tabPanels.forEach((e,t)=>{e.ariaLabelledby=`t${this._componentId}-h${t}`,e.id=`t${this._componentId}-p${t}`,e.panel=this.panel}),this._setActiveTab()}_onHeaderSlotChange(){this._tabHeaders=this._headerSlotElements.filter(e=>e instanceof Ep),this._tabHeaders.forEach((e,t)=>{e.tabId=t,e.id=`t${this._componentId}-h${t}`,e.ariaControls=`t${this._componentId}-p${t}`,e.panel=this.panel,e.active=t===this.selectedIndex})}_onHeaderClick(e){let t=e.composedPath().find(e=>e instanceof Ep);t&&(this.selectedIndex=t.tabId,this._setActiveTab(),this._dispatchSelectEvent())}render(){return I`
      <div
        class=${U({header:!0,panel:this.panel})}
        @click=${this._onHeaderClick}
        @keydown=${this._onHeaderKeyDown}
      >
        <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
        <slot name="addons"></slot>
      </div>
      <slot @slotchange=${this._onMainSlotChange}></slot>
    `}};Xp.styles=Jp,Yp([R({type:Boolean,reflect:!0})],Xp.prototype,`panel`,void 0),Yp([R({reflect:!0})],Xp.prototype,`role`,void 0),Yp([R({type:Number,reflect:!0,attribute:`selected-index`})],Xp.prototype,`selectedIndex`,void 0),Yp([Cd({slot:`header`})],Xp.prototype,`_headerSlotElements`,void 0),Yp([Cd()],Xp.prototype,`_mainSlotElements`,void 0),Xp=Yp([V(`vscode-tabs`)],Xp);const Zp=[H,F`
    :host {
      display: inline-flex;
    }

    button {
      align-items: center;
      background-color: transparent;
      border: 0;
      border-radius: 5px;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      outline-offset: -1px;
      outline-width: 1px;
      padding: 0;
      user-select: none;
    }

    button:focus-visible {
      outline-color: var(--vscode-focusBorder, #0078d4);
      outline-style: solid;
    }

    button:hover {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
      outline-style: dashed;
      outline-color: var(--vscode-toolbar-hoverOutline, transparent);
    }

    button:active {
      background-color: var(
        --vscode-toolbar-activeBackground,
        rgba(99, 102, 103, 0.31)
      );
    }

    button.checked {
      background-color: var(
        --vscode-inputOption-activeBackground,
        rgba(36, 137, 219, 0.51)
      );
      outline-color: var(--vscode-inputOption-activeBorder, #2488db);
      outline-style: solid;
      color: var(--vscode-inputOption-activeForeground, #ffffff);
    }

    button.checked vscode-icon {
      color: var(--vscode-inputOption-activeForeground, #ffffff);
    }

    vscode-icon {
      display: block;
      padding: 3px;
    }

    slot:not(.empty) {
      align-items: center;
      display: flex;
      height: 22px;
      padding: 0 5px 0 2px;
    }

    slot.textOnly:not(.empty) {
      padding: 0 5px;
    }
  `];var Qp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let $p=class extends B{constructor(){super(...arguments),this.icon=``,this.label=void 0,this.toggleable=!1,this.checked=!1,this._isSlotEmpty=!0}_handleSlotChange(){var e;this._isSlotEmpty=!(((e=this._assignedNodes)?.length??0)>0)}_handleButtonClick(){this.toggleable&&(this.checked=!this.checked,this.dispatchEvent(new Event(`change`)))}render(){let e=this.checked?`true`:`false`;return I`
      <button
        type="button"
        aria-label=${W(this.label)}
        role=${W(this.toggleable?`switch`:void 0)}
        aria-checked=${W(this.toggleable?e:void 0)}
        class=${U({checked:this.toggleable&&this.checked})}
        @click=${this._handleButtonClick}
      >
        ${this.icon?I`<vscode-icon name=${this.icon}></vscode-icon>`:L}
        <slot
          @slotchange=${this._handleSlotChange}
          class=${U({empty:this._isSlotEmpty,textOnly:!this.icon})}
        ></slot>
      </button>
    `}};$p.styles=Zp,Qp([R({reflect:!0})],$p.prototype,`icon`,void 0),Qp([R()],$p.prototype,`label`,void 0),Qp([R({type:Boolean,reflect:!0})],$p.prototype,`toggleable`,void 0),Qp([R({type:Boolean,reflect:!0})],$p.prototype,`checked`,void 0),Qp([z()],$p.prototype,`_isSlotEmpty`,void 0),Qp([function(e){return(t,n)=>{let{slot:r}={},i=`slot`+(r?`[name=${r}]`:`:not([name])`);return bd(0,0,{get(){var t;let n=(t=this.renderRoot)?.querySelector(i);return n?.assignedNodes(e)??[]}})}}()],$p.prototype,`_assignedNodes`,void 0),$p=Qp([V(`vscode-toolbar-button`)],$p);const em=[H,F`
    :host {
      gap: 4px;
      display: flex;
      align-items: center;
    }
  `];var tm=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let nm=class extends B{render(){return I` <slot></slot> `}};nm.styles=em,nm=tm([V(`vscode-toolbar-container`)],nm);const rm=[H,F`
    :host {
      --hover-outline-color: transparent;
      --hover-outline-style: solid;
      --hover-outline-width: 0;
      --selected-outline-color: transparent;
      --selected-outline-style: solid;
      --selected-outline-width: 0;

      display: block;
      outline: none;
      user-select: none;
    }

    .wrapper {
      height: 100%;
    }

    li {
      list-style: none;
    }

    ul,
    li {
      margin: 0;
      padding: 0;
    }

    ul {
      position: relative;
    }

    :host([indent-guides]) ul ul:before {
      content: '';
      display: block;
      height: 100%;
      position: absolute;
      bottom: 0;
      left: var(--indent-guide-pos);
      top: 0;
      pointer-events: none;
      width: 1px;
      z-index: 1;
    }

    .contents {
      align-items: center;
      display: flex;
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      font-weight: var(--vscode-font-weight);
      outline-offset: -1px;
      padding-right: 12px;
    }

    .multi .contents {
      align-items: flex-start;
    }

    .contents:hover {
      cursor: pointer;
    }

    .arrow-container {
      align-items: center;
      display: flex;
      height: 22px;
      justify-content: center;
      padding-left: 8px;
      padding-right: 6px;
      width: 16px;
    }

    .icon-arrow {
      color: currentColor;
      display: block;
    }

    .theme-icon {
      display: block;
      flex-shrink: 0;
      margin-right: 6px;
    }

    .image-icon {
      background-repeat: no-repeat;
      background-position: 0 center;
      background-size: 16px;
      display: block;
      flex-shrink: 0;
      margin-right: 6px;
      height: 22px;
      width: 16px;
    }

    .multi .contents .theme-icon {
      margin-top: 3px;
    }

    .text-content {
      display: flex;
      line-height: 22px;
    }

    .single .text-content {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    .description {
      font-size: 0.9em;
      line-height: 22px;
      margin-left: 0.5em;
      opacity: 0.95;
      white-space: pre;
    }

    .actions {
      display: none;
    }

    .contents.selected > .actions,
    .contents.focused > .actions,
    .contents:hover > .actions {
      display: flex;
    }

    .decorations {
      align-items: center;
      display: flex;
      height: 22px;
      margin-left: 5px;
    }

    .filled-circle {
      margin-right: 3px;
      opacity: 0.4;
    }

    .decoration-text {
      font-size: 90%;
      font-weight: 600;
      margin-right: 3px;
      opacity: 0.75;
    }

    .filled-circle,
    .decoration-text {
      color: var(--color, currentColor);
    }

    .contents:hover .filled-circle,
    .contents:hover .decoration-text {
      color: var(--hover-color, var(--color));
    }

    .contents.focused .filled-circle,
    .contents.focused .decoration-text {
      color: var(--focused-color, var(--color));
    }

    .contents.selected .filled-circle,
    .contents.selected .decoration-text {
      color: var(--selected-color, var(--color));
    }

    /* Theme colors */
    :host(:focus) .wrapper.has-not-focused-item {
      outline: 1px solid var(--vscode-focusBorder);
    }

    :host(:focus) .contents.selected,
    :host(:focus) .contents.focused.selected {
      color: var(--vscode-list-activeSelectionForeground);
      background-color: var(--vscode-list-activeSelectionBackground);
    }

    :host(:focus) .contents.selected .icon-arrow,
    :host(:focus) .contents.selected.focused .icon-arrow,
    :host(:focus) .contents.selected .theme-icon,
    :host(:focus) .contents.selected.focused .theme-icon,
    :host(:focus) .contents.selected .action-icon,
    :host(:focus) .contents.selected.focused .action-icon {
      color: var(--vscode-list-activeSelectionIconForeground);
    }

    :host(:focus) .contents.focused {
      color: var(--vscode-list-focusForeground);
      background-color: var(--vscode-list-focusBackground);
    }

    :host(:focus) .contents.selected.focused {
      outline-color: var(
        --vscode-list-focusAndSelectionOutline,
        var(--vscode-list-focusOutline)
      );
    }

    .contents:hover {
      background-color: var(--vscode-list-hoverBackground);
      color: var(--vscode-list-hoverForeground);
    }

    .contents:hover,
    .contents.selected:hover {
      outline-color: var(--hover-outline-color);
      outline-style: var(--hover-outline-style);
      outline-width: var(--hover-outline-width);
    }

    .contents.selected,
    .contents.selected.focused {
      background-color: var(--vscode-list-inactiveSelectionBackground);
      color: var(--vscode-list-inactiveSelectionForeground);
    }

    .contents.selected,
    .contents.selected.focused {
      outline-color: var(--selected-outline-color);
      outline-style: var(--selected-outline-style);
      outline-width: var(--selected-outline-width);
    }

    .contents.selected .theme-icon {
      color: var(--vscode-list-inactiveSelectionIconForeground);
    }

    .contents.focused {
      background-color: var(--vscode-list-inactiveFocusBackground);
      outline: 1px dotted var(--vscode-list-inactiveFocusOutline);
    }

    :host(:focus) .contents.focused {
      outline: 1px solid var(--vscode-list-focusOutline);
    }

    :host([indent-guides]) ul ul:before {
      background-color: var(--vscode-tree-inactiveIndentGuidesStroke);
    }

    :host([indent-guides]) ul ul.has-active-item:before {
      background-color: var(--vscode-tree-indentGuidesStroke);
    }
  `];var im=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const am=(e,t=[])=>{let n=[];return e.forEach((e,r)=>{let i=[...t,r],a={...e,path:i};e.subItems&&(a.subItems=am(e.subItems,i)),n.push(a)}),n},om=e=>{var t;return!!(e.subItems&&Array.isArray(e.subItems)&&(e==null||(t=e.subItems)==null?void 0:t.length)>0)};let sm=class extends B{constructor(){super(...arguments),this.indent=8,this.arrows=!1,this.multiline=!1,this.tabindex=0,this.indentGuides=!1,this._data=[],this._selectedItem=null,this._focusedItem=null,this._selectedBranch=null,this._focusedBranch=null,this._handleComponentKeyDownBound=this._handleComponentKeyDown.bind(this)}set data(e){let t=this._data;this._data=am(e),this.requestUpdate(`data`,t)}get data(){return this._data}closeAll(){this._closeSubTreeRecursively(this.data),this.requestUpdate()}deselectAll(){this._deselectItemsRecursively(this.data),this.requestUpdate()}getItemByPath(e){return this._getItemByPath(e)}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleComponentKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._handleComponentKeyDownBound)}_getItemByPath(e){let t=this._data,n=null;return e.forEach((r,i)=>{i===e.length-1?n=t[r]:t=t[r].subItems}),n}_handleActionClick(e){e.stopPropagation();let t=e.target,n=t.dataset.itemPath,r=t.dataset.index,i=null,a=``,o=``;if(n){let e=n.split(`/`).map(e=>Number(e));if(i=this._getItemByPath(e),i?.actions){let e=Number(r);i.actions[e]&&(a=i.actions[e].actionId)}i?.value&&(o=i.value)}this.dispatchEvent(new CustomEvent(`vsc-run-action`,{detail:{actionId:a,item:i,value:o}})),this.dispatchEvent(new CustomEvent(`vsc-tree-action`,{detail:{actionId:a,item:i,value:o}}))}_renderIconVariant(e){let{type:t,value:n}=e;return t===`themeicon`?I`<vscode-icon name=${n} class="theme-icon"></vscode-icon>`:I`<span
        class="image-icon"
        .style=${Fd({backgroundImage:`url(${n})`})}
      ></span>`}_renderIcon(e){let t={branch:{value:`folder`,type:`themeicon`},open:{value:`folder-opened`,type:`themeicon`},leaf:{value:`file`,type:`themeicon`}};if(e.iconUrls)e.iconUrls.branch&&(t.branch={value:e.iconUrls.branch,type:`image`}),e.iconUrls.leaf&&(t.leaf={value:e.iconUrls.leaf,type:`image`}),e.iconUrls.open&&(t.open={value:e.iconUrls.open,type:`image`});else if(typeof e.icons==`object`)e.icons.branch&&(t.branch={value:e.icons.branch,type:`themeicon`}),e.icons.leaf&&(t.leaf={value:e.icons.leaf,type:`themeicon`}),e.icons.open&&(t.open={value:e.icons.open,type:`themeicon`});else if(!e.icons)return I`${L}`;return om(e)?e.open?this._renderIconVariant(t.open):this._renderIconVariant(t.branch):this._renderIconVariant(t.leaf)}_renderArrow(e){if(!this.arrows||!om(e))return I`${L}`;let{open:t=!1}=e;return I`
      <div class="arrow-container">
        <vscode-icon name=${t?`chevron-down`:`chevron-right`} class="icon-arrow"></vscode-icon>
      </div>
    `}_renderActions(e){let t=[];return e.actions&&Array.isArray(e.actions)&&e.actions.forEach((n,r)=>{if(n.icon){var i;let a=I`<vscode-icon
            name=${n.icon}
            action-icon
            title=${W(n.tooltip)}
            data-item-path=${W((i=e.path)?.join(`/`))}
            data-index=${r}
            class="action-icon"
            @click=${this._handleActionClick}
          ></vscode-icon>`;t.push(a)}}),t.length>0?I`<div class="actions">${t}</div>`:I`${L}`}_renderDecorations(e){let t=[];return e.decorations&&Array.isArray(e.decorations)&&e.decorations.forEach(e=>{let{appearance:n=`text`,visibleWhen:r=`always`,content:i=``,color:a=``,focusedColor:o=``,hoverColor:s=``,selectedColor:c=``}=e,l=`visible-when-${r}`,u={};switch(a&&(u[`--color`]=a),o&&(u[`--focused-color`]=o),s&&(u[`--hover-color`]=s),c&&(u[`--selected-color`]=c),n){case`counter-badge`:t.push(I`<vscode-badge
                variant="counter"
                class=${[`counter-badge`,l].join(` `)}
                part="counter-badge-decoration"
                >${i}</vscode-badge
              >`);break;case`filled-circle`:t.push(I`<vscode-icon
                name="circle-filled"
                size="14"
                class=${[`filled-circle`,l].join(` `)}
                part="filled-circle-decoration"
                .style=${Fd(u)}
              ></vscode-icon>`);break;case`text`:t.push(I`<div
                class=${[`decoration-text`,l].join(` `)}
                part="caption-decoration"
                .style=${Fd(u)}
              >
                ${i}
              </div>`)}}),t.length>0?I`<div class="decorations" part="decorations">
        ${t}
      </div>`:I`${L}`}_renderTreeItem(e,t){let{open:n=!1,label:r,description:i=``,tooltip:a,selected:o=!1,focused:s=!1,subItems:c=[]}=e,{path:l,itemType:u,hasFocusedItem:d=!1,hasSelectedItem:f=!1}=t,p=[`contents`],m=n?[`open`]:[],h=(l.length-1)*this.indent,g=this.arrows&&u===`leaf`?30+h:h,_=this._renderArrow(e),v=this._renderIcon(e),y=this.arrows?h+16:h+3,b=n&&u===`branch`?I`<ul
            .style=${Fd({"--indent-guide-pos":`${y}px`})}
            class=${U({"has-active-item":d||f})}
          >
            ${this._renderTree(c,l)}
          </ul>`:L,x=i?I`<span class="description" part="description">${i}</span>`:L,S=this._renderActions(e),C=this._renderDecorations(e);return m.push(u),o&&p.push(`selected`),s&&p.push(`focused`),I`
      <li data-path=${l.join(`/`)} class=${m.join(` `)}>
        <div
          class=${p.join(` `)}
          .style=${Fd({paddingLeft:`${g+3}px`})}
        >
          ${_}${v}<span
            class="text-content"
            part="text-content"
            title=${W(a)}
            >${r}${x}</span
          >
          ${S} ${C}
        </div>
        ${b}
      </li>
    `}_renderTree(e,t=[]){let n=[];return e?(e.forEach((e,r)=>{let i=[...t,r],a=om(e)?`branch`:`leaf`,{selected:o=!1,focused:s=!1,hasFocusedItem:c=!1,hasSelectedItem:l=!1}=e;o&&(this._selectedItem=e),s&&(this._focusedItem=e),n.push(this._renderTreeItem(e,{path:i,itemType:a,hasFocusedItem:c,hasSelectedItem:l}))}),n):L}_selectItem(e){var t,n;this._selectedItem&&(this._selectedItem.selected=!1),this._focusedItem&&(this._focusedItem.focused=!1),this._selectedItem=e,e.selected=!0,this._focusedItem=e,e.focused=!0,this._selectedBranch&&(this._selectedBranch.hasSelectedItem=!1);let r=null;if((t=e.path)?.length&&e.path.length>1&&(r=this._getItemByPath(e.path.slice(0,-1))),om(e))this._selectedBranch=e,e.hasSelectedItem=!0,e.open=!e.open,e.open?(this._selectedBranch=e,e.hasSelectedItem=!0):r&&(this._selectedBranch=r,r.hasSelectedItem=!0);else if((n=e.path)?.length&&e.path.length>1){let t=this._getItemByPath(e.path.slice(0,-1));t&&(this._selectedBranch=t,t.hasSelectedItem=!0)}else this._selectedBranch=e,e.hasSelectedItem=!0;this._emitSelectEvent(this._selectedItem,this._selectedItem.path.join(`/`)),this.requestUpdate()}_focusItem(e){var t,n;this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=e,e.focused=!0;let r=!!(!(e==null||(t=e.subItems)==null)&&t.length);this._focusedBranch&&(this._focusedBranch.hasFocusedItem=!1);let i=null;(n=e.path)?.length&&e.path.length>1&&(i=this._getItemByPath(e.path.slice(0,-1))),r?e.open?(this._focusedBranch=e,e.hasFocusedItem=!0):!e.open&&i&&(this._focusedBranch=i,i.hasFocusedItem=!0):i&&(this._focusedBranch=i,i.hasFocusedItem=!0)}_closeSubTreeRecursively(e){e.forEach(e=>{e.open=!1,e.subItems&&e.subItems.length>0&&this._closeSubTreeRecursively(e.subItems)})}_deselectItemsRecursively(e){e.forEach(e=>{e.selected&&=!1,e.subItems&&e.subItems.length>0&&this._deselectItemsRecursively(e.subItems)})}_emitSelectEvent(e,t){let{icons:n,label:r,open:i,value:a}=e,o={icons:n,itemType:om(e)?`branch`:`leaf`,label:r,open:i||!1,value:a||r,path:t};this.dispatchEvent(new CustomEvent(`vsc-select`,{bubbles:!0,composed:!0,detail:o})),this.dispatchEvent(new CustomEvent(`vsc-tree-select`,{detail:o}))}_focusPrevItem(){if(!this._focusedItem)return void this._focusItem(this._data[0]);let{path:e}=this._focusedItem;if(e&&e?.length>0){let n=e[e.length-1],r=e.length>1;if(n>0){var t;let r=[...e];r[r.length-1]=n-1;let i=this._getItemByPath(r),a=i;if(i?.open&&(t=i.subItems)?.length){let{subItems:e}=i;a=e[e.length-1]}this._focusItem(a)}else if(r){let t=[...e];t.pop(),this._focusItem(this._getItemByPath(t))}}else this._focusItem(this._data[0])}_focusNextItem(){if(!this._focusedItem)return void this._focusItem(this._data[0]);let{path:e,open:t}=this._focusedItem;if(t&&Array.isArray(this._focusedItem.subItems)&&this._focusedItem.subItems.length>0)return void this._focusItem(this._focusedItem.subItems[0]);let n=[...e];n[n.length-1]+=1;let r=this._getItemByPath(n);r?this._focusItem(r):(n.pop(),n.length>0&&(n[n.length-1]+=1,r=this._getItemByPath(n),r&&this._focusItem(r)))}_handleClick(e){let t=e.composedPath().find(e=>e.tagName&&e.tagName.toUpperCase()===`LI`);if(t){let e=(t.dataset.path||``).split(`/`).map(e=>Number(e)),n=this._getItemByPath(e);this._selectItem(n)}else this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=null}_handleComponentKeyDown(e){let t=e.key;[` `,`ArrowDown`,`ArrowUp`,`Enter`,`Escape`].includes(e.key)&&(e.stopPropagation(),e.preventDefault()),t===`Escape`&&(this._focusedItem=null),t===`ArrowUp`&&this._focusPrevItem(),t===`ArrowDown`&&this._focusNextItem(),t!==`Enter`&&t!==` `||this._focusedItem&&this._selectItem(this._focusedItem)}render(){let e=U({multi:this.multiline,single:!this.multiline,wrapper:!0,"has-not-focused-item":!this._focusedItem,"selection-none":!this._selectedItem,"selection-single":this._selectedItem!==null});return I`
      <div @click=${this._handleClick} class=${e}>
        <ul>
          ${this._renderTree(this._data)}
        </ul>
      </div>
    `}};sm.styles=rm,im([R({type:Array,reflect:!1})],sm.prototype,`data`,null),im([R({type:Number})],sm.prototype,`indent`,void 0),im([R({type:Boolean,reflect:!0})],sm.prototype,`arrows`,void 0),im([R({type:Boolean,reflect:!0})],sm.prototype,`multiline`,void 0),im([R({type:Number,reflect:!0})],sm.prototype,`tabindex`,void 0),im([R({type:Boolean,reflect:!0,attribute:`indent-guides`})],sm.prototype,`indentGuides`,void 0),im([z()],sm.prototype,`_selectedItem`,void 0),im([z()],sm.prototype,`_focusedItem`,void 0),im([z()],sm.prototype,`_selectedBranch`,void 0),im([z()],sm.prototype,`_focusedBranch`,void 0),sm=im([V(`vscode-tree`)],sm);function cm(e){return Re()?(ze(e),!0):!1}const lm=typeof window<`u`&&typeof document<`u`,um=typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope,dm=Object.prototype.toString,fm=e=>dm.call(e)===`[object Object]`,pm=()=>{};function mm(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return n}function hm(e,t={}){let n,r,i=pm,a=e=>{clearTimeout(e),i(),i=pm},o,s=s=>{let c=O(e),l=O(t.maxWait);return n&&a(n),c<=0||l!==void 0&&l<=0?(r&&(a(r),r=null),Promise.resolve(s())):new Promise((e,u)=>{i=t.rejectOnCancel?u:e,o=s,l&&!r&&(r=setTimeout(()=>{n&&a(n),r=null,e(o())},l)),n=setTimeout(()=>{r&&a(r),r=null,e(s())},c)})};return s}function gm(e){return Array.isArray(e)?e:[e]}function _m(e){let t=Object.create(null);return n=>{let r=t[n];return r||(t[n]=e(n))}}const vm=/\B([A-Z])/g,ym=_m(e=>e.replace(vm,`-$1`).toLowerCase()),bm=/-(\w)/g,xm=_m(e=>e.replace(bm,(e,t)=>t?t.toUpperCase():``));function Sm(e){return e||ka()}function Cm(e,t=200,n={}){return mm(hm(t,n),e)}function wm(e,t=!0,n){let r=Sm(n);r?vr(e,n):t?e():Ln(e)}function Tm(e,t,n){return Li(e,t,{...n,immediate:!0})}const Em=lm?window:void 0,Dm=lm?window.document:void 0,Om=lm?window.navigator:void 0,km=lm?window.location:void 0;function Am(e){var t;let n=O(e);return(t=n?.$el)??n}function jm(...e){let t=[],n=()=>{t.forEach(e=>e()),t.length=0},r=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),i=N(()=>{let t=gm(O(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0}),a=Tm(()=>{var t,n;return[(n=(t=i.value)?.map(e=>Am(e)))??[Em].filter(e=>e!=null),gm(O(i.value?e[1]:e[0])),gm(D(i.value?e[2]:e[1])),O(i.value?e[3]:e[2])]},([e,i,a,o])=>{if(n(),!e?.length||!i?.length||!a?.length)return;let s=fm(o)?{...o}:o;t.push(...e.flatMap(e=>i.flatMap(t=>a.map(n=>r(e,t,n,s)))))},{flush:`post`}),o=()=>{a(),n()};return cm(n),o}function Mm(){let e=cn(!1),t=ka();return t&&vr(()=>{e.value=!0},t),e}function Nm(e){let t=Mm();return N(()=>(t.value,!!e()))}const Pm=Symbol(`vueuse-ssr-width`),Fm=[`fullscreenchange`,`webkitfullscreenchange`,`webkitendfullscreen`,`mozfullscreenchange`,`MSFullscreenChange`];function Im(e,t={}){let{document:n=Dm,autoExit:r=!1}=t,i=N(()=>{var t;return(t=Am(e))??n?.documentElement}),a=cn(!1),o=N(()=>[`requestFullscreen`,`webkitRequestFullscreen`,`webkitEnterFullscreen`,`webkitEnterFullScreen`,`webkitRequestFullScreen`,`mozRequestFullScreen`,`msRequestFullscreen`].find(e=>n&&e in n||i.value&&e in i.value)),s=N(()=>[`exitFullscreen`,`webkitExitFullscreen`,`webkitExitFullScreen`,`webkitCancelFullScreen`,`mozCancelFullScreen`,`msExitFullscreen`].find(e=>n&&e in n||i.value&&e in i.value)),c=N(()=>[`fullScreen`,`webkitIsFullScreen`,`webkitDisplayingFullscreen`,`mozFullScreen`,`msFullscreenElement`].find(e=>n&&e in n||i.value&&e in i.value)),l=[`fullscreenElement`,`webkitFullscreenElement`,`mozFullScreenElement`,`msFullscreenElement`].find(e=>n&&e in n),u=Nm(()=>i.value&&n&&o.value!==void 0&&s.value!==void 0&&c.value!==void 0),d=()=>l?n?.[l]===i.value:!1,f=()=>{if(c.value){if(n&&n[c.value]!=null)return n[c.value];{let e=i.value;if(e?.[c.value]!=null)return!!e[c.value]}}return!1};async function p(){if(!(!u.value||!a.value)){if(s.value)if(n?.[s.value]!=null)await n[s.value]();else{let e=i.value;e?.[s.value]!=null&&await e[s.value]()}a.value=!1}}async function m(){if(!u.value||a.value)return;f()&&await p();let e=i.value;o.value&&e?.[o.value]!=null&&(await e[o.value](),a.value=!0)}async function h(){await(a.value?p():m())}let g=()=>{let e=f();(!e||e&&d())&&(a.value=e)},_={capture:!1,passive:!0};return jm(n,Fm,g,_),jm(()=>Am(i),Fm,g,_),wm(g,!1),r&&cm(p),{isSupported:u,isFullscreen:a,enter:m,exit:p,toggle:h}}const Lm=[{max:6e4,value:1e3,name:`second`},{max:276e4,value:6e4,name:`minute`},{max:72e6,value:36e5,name:`hour`},{max:5184e5,value:864e5,name:`day`},{max:24192e5,value:6048e5,name:`week`},{max:28512e6,value:2592e6,name:`month`},{max:1/0,value:31536e6,name:`year`}],Rm={activityBar:{banner:{visible:!1},main:{commandCenter:{commander:void 0}},tool:{visible:!0},favorite:{visible:!1}},leftPanel:{width:224,open:!0},bottomPanel:{height:200,open:!0},rightPanel:{width:224,open:!0},statusBar:{}};var zm=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n};const Bm={},Vm={class:`px-[10px] py-[3px] bg-[#7f6fd3] z-[600] shadow-sm/10 flex flex-row gap-[8px] items-center`};function Hm(e,t){return k(),A(`div`,Vm,[kr(e.$slots,`default`)])}var Um=zm(Bm,[[`render`,Hm]]);const Wm={},Gm={class:`h-[35px] bg-indigo-500 z-[500] shadow-sm/10`};function Km(e,t){return k(),A(`div`,Gm,[kr(e.$slots,`sub2`)])}var qm=zm(Wm,[[`render`,Km]]);function Jm(e){return Re()?(ze(e),!0):!1}const Ym=typeof window<`u`&&typeof document<`u`,Xm=typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope,Zm=Object.prototype.toString,Qm=e=>Zm.call(e)===`[object Object]`,$m=()=>{},eh=th();function th(){var e,t,n,r;return Ym&&(e=n=window==null?void 0:window.navigator)?.userAgent&&(/iP(?:ad|hone|od)/.test(window.navigator.userAgent)||(t=r=window==null?void 0:window.navigator)?.maxTouchPoints>2&&/iPad|Macintosh/.test(window==null?void 0:window.navigator.userAgent))}function nh(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return n}const rh=e=>e();function ih(e,t={}){let n,r,i=$m,a=e=>{clearTimeout(e),i(),i=$m},o,s=s=>{let c=O(e),l=O(t.maxWait);return n&&a(n),c<=0||l!==void 0&&l<=0?(r&&(a(r),r=null),Promise.resolve(s())):new Promise((e,u)=>{i=t.rejectOnCancel?u:e,o=s,l&&!r&&(r=setTimeout(()=>{n&&a(n),r=null,e(o())},l)),n=setTimeout(()=>{r&&a(r),r=null,e(s())},c)})};return s}function ah(e){return Array.isArray(e)?e:[e]}function oh(e){let t=Object.create(null);return n=>{let r=t[n];return r||(t[n]=e(n))}}const sh=/\B([A-Z])/g,ch=oh(e=>e.replace(sh,`-$1`).toLowerCase()),lh=/-(\w)/g,uh=oh(e=>e.replace(lh,(e,t)=>t?t.toUpperCase():``));function dh(e){return e||ka()}function fh(e,t,n={}){let{eventFilter:r=rh,...i}=n;return Li(e,nh(r,t),i)}function ph(e,t=!0,n){let r=dh(n);r?vr(e,n):t?e():Ln(e)}function mh(e,t,n={}){let{debounce:r=0,maxWait:i=void 0,...a}=n;return fh(e,t,{...a,eventFilter:ih(r,{maxWait:i})})}function hh(e,t,n){return Li(e,t,{...n,immediate:!0})}const gh=Ym?window:void 0,_h=Ym?window.document:void 0,vh=Ym?window.navigator:void 0,yh=Ym?window.location:void 0;function bh(e){var t;let n=O(e);return(t=n?.$el)??n}function xh(...e){let t=[],n=()=>{t.forEach(e=>e()),t.length=0},r=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),i=N(()=>{let t=ah(O(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0}),a=hh(()=>{var t,n,r;return[(r=(t=n=i.value)?.map(e=>bh(e)))??[gh].filter(e=>e!=null),ah(O(i.value?e[1]:e[0])),ah(D(i.value?e[2]:e[1])),O(i.value?e[3]:e[2])]},([e,i,a,o])=>{if(n(),!e?.length||!i?.length||!a?.length)return;let s=Qm(o)?{...o}:o;t.push(...e.flatMap(e=>i.flatMap(t=>a.map(n=>r(e,t,n,s)))))},{flush:`post`}),o=()=>{a(),n()};return Jm(n),o}let Sh=!1;function Ch(e,t,n={}){let{window:r=gh,ignore:i=[],capture:a=!0,detectIframe:o=!1,controls:s=!1}=n;if(!r)return s?{stop:$m,cancel:$m,trigger:$m}:$m;if(eh&&!Sh){Sh=!0;let e={passive:!0};Array.from(r.document.body.children).forEach(t=>t.addEventListener(`click`,$m,e)),r.document.documentElement.addEventListener(`click`,$m,e)}let c=!0,l=e=>O(i).some(t=>{if(typeof t==`string`)return Array.from(r.document.querySelectorAll(t)).some(t=>t===e.target||e.composedPath().includes(t));{let n=bh(t);return n&&(e.target===n||e.composedPath().includes(n))}});function u(e){let t=O(e);return t&&t.$.subTree.shapeFlag===16}function d(e,t){let n=O(e),r=n.$.subTree&&n.$.subTree.children;return r==null||!Array.isArray(r)?!1:r.some(e=>e.el===t.target||t.composedPath().includes(e.el))}let f=n=>{let r=bh(e);if(n.target!=null&&!(!(r instanceof Element)&&u(e)&&d(e,n))&&!(!r||r===n.target||n.composedPath().includes(r))){if(`detail`in n&&n.detail===0&&(c=!l(n)),!c){c=!0;return}t(n)}},p=!1,m=[xh(r,`click`,e=>{p||(p=!0,setTimeout(()=>{p=!1},0),f(e))},{passive:!0,capture:a}),xh(r,`pointerdown`,t=>{let n=bh(e);c=!l(t)&&!!(n&&!t.composedPath().includes(n))},{passive:!0}),o&&xh(r,`blur`,n=>{setTimeout(()=>{var i,a;let o=bh(e);(i=a=r.document.activeElement)?.tagName===`IFRAME`&&!o?.contains(r.document.activeElement)&&t(n)},0)},{passive:!0})].filter(Boolean),h=()=>m.forEach(e=>e());return s?{stop:h,cancel:()=>{c=!1},trigger:e=>{c=!0,f(e),c=!1}}:h}function wh(){let e=cn(!1),t=ka();return t&&vr(()=>{e.value=!0},t),e}function Th(e){let t=wh();return N(()=>(t.value,!!e()))}const Eh=Symbol(`vueuse-ssr-width`),Dh=[`fullscreenchange`,`webkitfullscreenchange`,`webkitendfullscreen`,`mozfullscreenchange`,`MSFullscreenChange`];function Oh(e,t={}){let{document:n=_h,autoExit:r=!1}=t,i=N(()=>{var t;return(t=bh(e))??n?.documentElement}),a=cn(!1),o=N(()=>[`requestFullscreen`,`webkitRequestFullscreen`,`webkitEnterFullscreen`,`webkitEnterFullScreen`,`webkitRequestFullScreen`,`mozRequestFullScreen`,`msRequestFullscreen`].find(e=>n&&e in n||i.value&&e in i.value)),s=N(()=>[`exitFullscreen`,`webkitExitFullscreen`,`webkitExitFullScreen`,`webkitCancelFullScreen`,`mozCancelFullScreen`,`msExitFullscreen`].find(e=>n&&e in n||i.value&&e in i.value)),c=N(()=>[`fullScreen`,`webkitIsFullScreen`,`webkitDisplayingFullscreen`,`mozFullScreen`,`msFullscreenElement`].find(e=>n&&e in n||i.value&&e in i.value)),l=[`fullscreenElement`,`webkitFullscreenElement`,`mozFullScreenElement`,`msFullscreenElement`].find(e=>n&&e in n),u=Th(()=>i.value&&n&&o.value!==void 0&&s.value!==void 0&&c.value!==void 0),d=()=>l?n?.[l]===i.value:!1,f=()=>{if(c.value){if(n&&n[c.value]!=null)return n[c.value];{let e=i.value;if(e?.[c.value]!=null)return!!e[c.value]}}return!1};async function p(){if(!(!u.value||!a.value)){if(s.value)if(n?.[s.value]!=null)await n[s.value]();else{let e=i.value;e?.[s.value]!=null&&await e[s.value]()}a.value=!1}}async function m(){if(!u.value||a.value)return;f()&&await p();let e=i.value;o.value&&e?.[o.value]!=null&&(await e[o.value](),a.value=!0)}async function h(){await(a.value?p():m())}let g=()=>{let e=f();(!e||e&&d())&&(a.value=e)},_={capture:!1,passive:!0};return xh(n,Dh,g,_),xh(()=>bh(i),Dh,g,_),ph(g,!1),r&&Jm(p),{isSupported:u,isFullscreen:a,enter:m,exit:p,toggle:h}}const kh=[{max:6e4,value:1e3,name:`second`},{max:276e4,value:6e4,name:`minute`},{max:72e6,value:36e5,name:`hour`},{max:5184e5,value:864e5,name:`day`},{max:24192e5,value:6048e5,name:`week`},{max:28512e6,value:2592e6,name:`month`},{max:1/0,value:31536e6,name:`year`}],Ah={},jh={width:`27.04`,height:`16.8`,viewBox:`0 0 33.8 21.0`,xmlns:`http://www.w3.org/2000/svg`};function Mh(e,t){return k(),A(`svg`,jh,t[0]||=[j(`path`,{d:`m 0,10.500002 10.500004,10.5 3.2,-3.2 3.2,3.2 3.2,-3.2 3.2,3.2 10.5,-10.5 L 23.300004,0 l -3.2,3.1999998 -3.2,-3.1999998 -3.2,3.1999998 L 10.500004,0 Z m 20.100004,-4.8000022 4.8,4.8000022 -4.8,4.8 -1.9,-1.9 2.9,-2.9 -2.9,-2.8000022 -1.3,-1.3 -1.9,-1.9 1.9,-1.9 1.9,1.9 z m -1.6,4.8000022 -1.6,1.6 -1.6,-1.6 1.6,-1.6000022 z m 2.9,6.1 6.1,-6.1 -6.1,-6.1000022 1.9,-1.9 8,8.0000022 -8,8 z m -7.7,-1.3 -4.8000045,-4.8 4.8000045,-4.8000022 2,2 -2.9,2.9000022 2.9,2.9 1.3,1.3 1.9,1.9 -1.9,1.9 -1.9,-1.9 z m -3.2,3.2 -8.0000045,-8 8.0000045,-8.0000022 1.9,1.9 -6.1000045,6.1000022 6.1000045,6.1 c 0.1,0 -1.9,1.9 -1.9,1.9 z`},null,-1)])}var Nh=zm(Ah,[[`render`,Mh]]);const Ph={ref:`container`,class:`absolute -top-[2px] -left-[30px] right-0 h-max bg-[#433a79] rounded-md border-[#705fd5] shadow-xl border-[1px] p-2 hover:text-current`,style:{width:`calc(100% + 60px)`}},Fh=[`placeholder`],Ih={key:0,class:`flex flex-col pt-2 gap-1 text-white/50 max-h-[50vh] overflow-y-auto`,style:{"scrollbar-color":`rgba(255, 255, 255, 0.3) transparent`}},Lh=[`disabled`,`data-focused`,`onClick`];var Rh=rr({__name:`CommandCenter`,props:{commander:{}},emits:[`close`],setup(e,{emit:t}){let n=e,r=t,i=ar(`container`);Ch(i,()=>r(`close`)),xh(window,`keydown`,e=>{switch(!0){case e.code===`Escape`:r(`close`);break;default:break}});let a=ar(`input`);vr(()=>{var e,t;return(e=t=a.value)?.focus()});let o=sn(``),s=sn([]);mh(o,async()=>{var e,t;s.value=await(e=t=n.commander)?.onInput(o.value)??[]},{debounce:150,maxWait:300});let c=sn(NaN);Li([o,s],()=>{let e=s.value.filter(e=>!e.disabled).at(0);c.value=e?s.value.indexOf(e):NaN}),Li(c,e=>{Ln().then(()=>{var t,n,r;(t=n=a.value)?.focus(),isNaN(e)||(r=i.value)==null||(r=r.querySelector(`button[data-focused="true"]`))==null||r.scrollIntoView({behavior:`instant`,block:`center`,inline:`nearest`})})});function l(e){if(s.value.filter(e=>!e.disabled).length===0)return;if(isNaN(c.value))c.value=e===`up`?s.value.length-1:0;else{let t=c.value+(e===`up`?-1:1);c.value=(t+s.value.length)%s.value.length}let t=s.value.at(c.value);t&&t.disabled&&l(e)}async function u(){var e,t,r,i,l,u;o.value=(e=i=n.commander)?.defaultValue??``,s.value=await(t=l=n.commander)?.onInput(o.value)??[];let d=s.value.filter(e=>!e.disabled).at(0);c.value=d?s.value.indexOf(d):NaN,(r=u=a.value)?.focus()}return u(),Li(()=>n.commander,u),(e,t)=>{var r,i;return k(),A(`div`,Ph,[Xn(j(`input`,{ref:`input`,"onUpdate:modelValue":t[0]||=e=>o.value=e,placeholder:(r=i=n.commander)?.description??`Search in workspace`,type:`text`,class:`w-full pl-2 bg-[#7f6fd3] rounded-[3px] text-white`,onKeydown:[t[1]||=Go(Uo(e=>l(`up`),[`prevent`]),[`up`]),t[2]||=Go(Uo(e=>l(`down`),[`prevent`]),[`down`]),t[3]||=Go(Uo(e=>{var t,r;return(t=r=n.commander)?.onSelect(s.value[c.value])},[`prevent`]),[`enter`])]},null,40,Fh),[[Bo,o.value]]),n.commander?(k(),A(`ul`,Ih,[(k(!0),A(ea,null,Or(s.value,(e,t)=>(k(),A(`li`,{key:t},[j(`button`,{type:`button`,class:`w-full px-3 rounded-sm flex flex-row justify-between disabled:text-white/25 disabled:italic hover:not-disabled:text-white/75 hover:not-disabled:bg-white/10 hover:not-disabled:cursor-pointer data-[focused=true]:bg-white/20! data-[focused=true]:text-white!`,disabled:e.disabled,"data-focused":c.value===t,onClick:t=>n.commander.onSelect(e)},[j(`span`,null,je(e.title),1),j(`span`,null,je(e.description),1)],8,Lh)]))),128))])):ya(``,!0)],512)}}}),zh=Rh;const Bh={class:`h-[35px] bg-[#433a79] relative z-[700] shadow-sm/10`},Vh={class:`flex flex-row items-center h-full absolute left-[5px] gap-1`},Hh={type:`button`,class:`cursor-pointer`},Uh={class:`max-w-[500px] h-full relative content-center`,style:{margin:`0 auto`}},Wh={class:`relative w-full h-[30px] border-[#705fd5] border-solid border-[1px] rounded-[5px] bg-white/5 content-center text-center hover:border-[#705fd5] hover:bg-white/15`},Gh={class:`flex flex-row gap-[6px] items-center h-full absolute top-0 right-0 text-white`},Kh=[`name`],qh=[`name`],Jh=[`name`],Yh=[`name`],Xh=[`name`,`disabled`];var Zh=rr({__name:`MainBar`,props:{state:{}},emits:[`openCommandCenter`],setup(e){let t=e,{state:n}=t,{isFullscreen:r,enter:i,exit:a}=Oh(),o=window.opener==null;function s(){window.close()}function c(){let e=new URL(window.location.href),t=e.origin+e.pathname+`?startFrom=empty`;window.open(t.toString(),`_blank`,`popup=true`)}return(e,t)=>(k(),A(`div`,Bh,[j(`div`,Vh,[j(`button`,Hh,[M(Nh,{class:`fill-white`})]),t[6]||=j(`span`,{class:`hubot-sans`},[j(`span`,{class:`text-white font-bold`},`VORA`)],-1)]),j(`div`,Uh,[t[8]||=j(`div`,{class:`absolute mr-[12px] top-0 right-full h-full flex flex-row gap-[10px] align-middle`},[j(`vscode-icon`,{class:`content-center`,name:`discard`,"action-icon":``,disabled:``}),j(`vscode-icon`,{class:`content-center`,name:`redo`,"action-icon":``,disabled:``})],-1),j(`div`,Wh,[j(`span`,{class:`flex flex-row items-center justify-center gap-1 cursor-pointer text-[#a59dd1] hover:text-white`,onClick:t[0]||=t=>e.$emit(`openCommandCenter`)},t[7]||=[j(`span`,{class:`codicon codicon-search`},null,-1),j(`span`,null,` Workspace `,-1)]),D(n).activityBar.main.commandCenter.commander?(k(),ua(zh,{key:0,commander:D(n).activityBar.main.commandCenter.commander,onClose:t[1]||=e=>D(n).activityBar.main.commandCenter.commander=void 0},null,8,[`commander`])):ya(``,!0)])]),j(`div`,Gh,[j(`div`,null,[j(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:D(n).leftPanel.open?`layout-sidebar-left`:`layout-sidebar-left-off`,onClick:t[2]||=e=>D(n).leftPanel.open=!D(n).leftPanel.open},null,8,Kh),j(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:D(n).bottomPanel.open?`layout-panel`:`layout-panel-off`,onClick:t[3]||=e=>D(n).bottomPanel.open=!D(n).bottomPanel.open},null,8,qh),j(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:D(n).rightPanel.open?`layout-sidebar-right`:`layout-sidebar-right-off`,onClick:t[4]||=e=>D(n).rightPanel.open=!D(n).rightPanel.open},null,8,Jh)]),j(`div`,null,[j(`vscode-icon`,{class:`p-[3px]`,name:`add`,"action-icon":``,onClick:c}),j(`vscode-icon`,{class:`p-[3px]`,name:D(r)?`chrome-restore`:`chrome-maximize`,"action-icon":``,onClick:t[5]||=e=>D(r)?D(a)():D(i)()},null,8,Yh),j(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:o?`blank`:`close`,disabled:o?!0:void 0,onClick:s},null,8,Xh)])])]))}}),Qh=Zh;const $h={class:`h-[26px] bg-[#343a40] relative content-center text-white`},eg={class:`absolute h-full top-0 right-0`};var tg=rr({__name:`BannerBar`,emits:[`close`],setup(e){return(e,t)=>(k(),A(`div`,$h,[kr(e.$slots,`default`),j(`button`,eg,[j(`vscode-icon`,{class:`p-[2px] mr-[1px]`,name:`close`,"action-icon":``,title:`Close Banner`,onClick:t[0]||=t=>e.$emit(`close`)})])]))}}),ng=tg;const rg={class:`flex flex-col w-full`};var ig=rr({__name:`ActivityBar`,emits:[`openCommandCenter`],setup(e){let t=ri(`layoutDetail`);return(e,n)=>(k(),A(`header`,rg,[Xn(M(ng,{onClose:n[0]||=e=>D(t).activityBar.banner.visible=!1},{default:Yn(()=>[kr(e.$slots,`banner`)]),_:3},512),[[oo,D(t).activityBar.banner.visible]]),M(Qh,{state:D(t),onOpenCommandCenter:n[1]||=t=>e.$emit(`openCommandCenter`)},null,8,[`state`]),Xn(M(Um,null,{default:Yn(()=>[kr(e.$slots,`toolbar`)]),_:3},512),[[oo,D(t).activityBar.tool.visible]]),Xn(M(qm,null,null,512),[[oo,D(t).activityBar.favorite.visible]])]))}}),ag=ig;const og={},sg={role:`status`,class:`h-[22px] w-full flex flex-col text-sm bg-[#ff6500] z-[500] relative`,style:{"--vscode-icon-foreground":`rgba(255, 255, 255, 0.8)`}};function cg(e,t){return k(),A(`footer`,sg,[kr(e.$slots,`default`),t[0]||=j(`div`,{class:`absolute right-0 top-0 h-full flex items-center justify-end pr-1`},[j(`vscode-icon`,{name:`bell`,"action-icon":``})],-1)])}var lg=zm(og,[[`render`,cg]]),ug=rr({__name:`ResizeHandle`,props:{direction:{},position:{}},emits:[`resize`,`resizeend`],setup(e,{emit:t}){let n=e,r=t,i=N(()=>n.direction===`row`?{container:`w-0 h-full`,handle:`h-full w-2 -left-1 cursor-col-resize`}:{container:`h-0 w-full`,handle:`w-full h-2 -top-1 cursor-row-resize`});function a(e){let t=e.target;if(!t)return;t.setPointerCapture(e.pointerId);let i=new AbortController,a=n.direction===`row`?e.clientX:e.clientY,o=n.direction===`row`?n.position===`forward`?e=>{r(`resize`,e.clientX-a)}:e=>{r(`resize`,a-e.clientX)}:n.position===`forward`?e=>{r(`resize`,e.clientY-a)}:e=>{r(`resize`,a-e.clientY)};function s(e){i.abort(),t.releasePointerCapture(e.pointerId),r(`resizeend`)}t.addEventListener(`pointermove`,o,{signal:i.signal}),t.addEventListener(`pointercancel`,s,{signal:i.signal}),t.addEventListener(`pointerleave`,s,{signal:i.signal}),t.addEventListener(`pointerout`,s,{signal:i.signal}),t.addEventListener(`pointerup`,s,{signal:i.signal})}return(e,t)=>(k(),A(`div`,{role:`handle-container`,class:Te([`relative`,i.value.container])},[j(`div`,{class:Te([`absolute touch-none transition-colors delay-150 ease-in hover:bg-sky-500/50`,i.value.handle]),onPointerdown:a},null,34)],2))}}),dg=ug;function fg(e){let t=sn(e.value),n=n=>{let r=e.value-n;t.value=r>0?r:0},r=()=>{e.value=t.value};return{size:t,handleResize:n,handleResizeEnd:r}}const pg={class:`h-full flex flex-row z-[300] shadow-sm/10`},mg={class:`w-[48px] bg-linear-to-bl from-[#595959dd] to-[#595959] border-r-[1px] border-[#898989]`};var hg=rr({__name:`LeftPanel`,setup(e){let t=ri(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=fg({get value(){return t.value.leftPanel.width},set value(e){t.value.leftPanel.width=e}});return(e,a)=>(k(),A(`div`,pg,[j(`nav`,mg,[kr(e.$slots,`menu`)]),Xn(j(`section`,{class:`flex-1 overflow-hidden bg-linear-to-l from-[#9a9a9abb] to-[#9a9a9aee]`,style:be({width:`${D(n)}px`})},[kr(e.$slots,`detail`)],4),[[oo,D(t).leftPanel.open]]),Xn(M(D(dg),{direction:`row`,position:`backward`,onResize:D(r),onResizeend:D(i)},null,8,[`onResize`,`onResizeend`]),[[oo,D(t).leftPanel.open]])]))}}),gg=hg;const _g={class:`h-full flex flex-row z-[300] shadow-sm/10`},vg={class:`w-[48px] bg-linear-to-br from-[#595959dd] to-[#595959] border-l-[1px] border-[#898989]`};var yg=rr({__name:`RightPanel`,setup(e){let t=ri(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=fg({get value(){return t.value.rightPanel.width},set value(e){t.value.rightPanel.width=e}});return(e,a)=>(k(),A(`div`,_g,[Xn(M(D(dg),{direction:`row`,position:`forward`,onResize:D(r),onResizeend:D(i)},null,8,[`onResize`,`onResizeend`]),[[oo,D(t).rightPanel.open]]),Xn(j(`section`,{class:`flex-1 overflow-hidden bg-linear-to-r from-[#9a9a9abb] to-[#9a9a9aee]`,style:be({width:`${D(n)}px`})},[kr(e.$slots,`detail`)],4),[[oo,D(t).rightPanel.open]]),j(`nav`,vg,[kr(e.$slots,`menu`)])]))}}),bg=yg;const xg={},Sg={class:`bg-[#efefef] z-[100]`};function Cg(e,t){return k(),A(`main`,Sg,[kr(e.$slots,`default`)])}var wg=zm(xg,[[`render`,Cg]]);const Tg={class:`flex-1 overflow-hidden`};var Eg=rr({__name:`BottomPanel`,setup(e){let t=ri(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=fg({get value(){return t.value.bottomPanel.height},set value(e){t.value.bottomPanel.height=e}});return(e,a)=>Xn((k(),A(`div`,{class:`w-full flex flex-col bg-[#969696] z-[200]`,style:be({height:`${D(n)}px`})},[Xn(M(D(dg),{direction:`column`,position:`forward`,onResize:D(r),onResizeend:D(i)},null,8,[`onResize`,`onResizeend`]),[[oo,D(t).bottomPanel.open]]),Xn(j(`div`,Tg,[kr(e.$slots,`default`)],512),[[oo,D(t).bottomPanel.open]])],4)),[[oo,D(t).bottomPanel.open]])}}),Dg=Eg;const Og={class:`flex flex-col h-dvh w-dvw select-none`},kg={class:`flex-1 flex flex-row`},Ag={class:`flex-1 flex flex-col`};var jg=rr({__name:`RootLayout`,props:{modelValue:{required:!0},modelModifiers:{}},emits:Ir([`openCommandCenter`],[`update:modelValue`]),setup(e){let t=Vi(e,`modelValue`);return ni(`layoutDetail`,t),(e,t)=>(k(),A(`div`,Og,[M(ag,{onOpenCommandCenter:t[0]||=t=>e.$emit(`openCommandCenter`)},{banner:Yn(()=>[kr(e.$slots,`activitybar-banner`)]),toolbar:Yn(()=>[kr(e.$slots,`activitybar-toolbar`)]),_:3}),j(`div`,kg,[M(gg,null,{menu:Yn(()=>[kr(e.$slots,`leftpanel-menu`)]),detail:Yn(()=>[kr(e.$slots,`leftpanel-detail`)]),_:3}),j(`div`,Ag,[M(wg,{class:`flex-1`},{default:Yn(()=>[kr(e.$slots,`editorarea`)]),_:3}),M(Dg,null,{default:Yn(()=>[kr(e.$slots,`bottompanel`)]),_:3})]),M(bg,null,{detail:Yn(()=>[kr(e.$slots,`rightpanel-detail`)]),menu:Yn(()=>[kr(e.$slots,`rightpanel-menu`)]),_:3})]),M(lg,null,{default:Yn(()=>[kr(e.$slots,`statusbar`)]),_:3})]))}}),Mg=jg;const Ng={class:`w-full h-full bg-linear-to-r/srgb from-[#000000]/75 to-gray-900/75 inset-shadow-sm/50 inset-shadow-black/50 content-center`},Pg={class:`pl-[50px] flex flex-col items-start justify-center h-full gap-[24px]`},Fg={class:`flex flex-col gap-2`},Ig=[`disabled`,`onClick`],Lg={class:`w-full flex flex-col items-start gap-2`},Rg=[`disabled`,`onClick`];var zg=rr({__name:`WelcomeEditor`,setup(e){let t=[{icon:`file-media`,label:`Open File...`,action:()=>{}},{icon:`go-to-file`,label:`Open Session...`,action:()=>{}}],n=[{icon:`lightbulb`,label:`Get Started with Session`,action:()=>{}},{icon:`lightbulb-sparkle`,label:`Get Started with Docking`,action:()=>{}}];return(e,r)=>(k(),A(`div`,Ng,[j(`div`,Pg,[r[2]||=j(`div`,null,[j(`h1`,{class:`hubot-sans text-5xl text-white font-bold`},`VORA`),j(`p`,{class:`text-gray-400`},`Voronoi Molecular Modeling Software`)],-1),j(`div`,null,[r[0]||=j(`h2`,{class:`text-white text-2xl mb-1.5`},`Start`,-1),j(`ul`,Fg,[(k(),A(ea,null,Or(t,(e,t)=>j(`li`,{key:t},[j(`button`,{type:`button`,class:`flex flex-row items-center cursor-pointer not-disabled:text-[#ff6500] hover:not-disabled:text-white disabled:cursor-not-allowed disabled:text-gray-400`,disabled:e.disabled,onClick:e.action},[j(`span`,{class:Te([`codicon mr-2 text-[22px]!`,`codicon-${e.icon}`])},null,2),j(`span`,null,je(e.label),1)],8,Ig)])),64))])]),r[3]||=j(`div`,null,[j(`h2`,{class:`text-white text-2xl mb-1.5`},`Recent`),j(`ul`,{class:`flex flex-col gap-2`},[j(`li`,null,[j(`span`,{class:`text-gray-300`},[va(` You have no recent Sessions, `),j(`button`,{type:`button`,class:`cursor-pointer text-[#ff6500] hover:text-white`},` open a session `),va(` to start. `)])])])],-1),j(`div`,null,[r[1]||=j(`h2`,{class:`text-white text-2xl mb-1.5`},`Walkthroughs`,-1),j(`ul`,Lg,[(k(),A(ea,null,Or(n,(e,t)=>j(`li`,{key:t,class:`w-full`},[j(`button`,{type:`button`,disabled:e.disabled,class:`py-3 pl-4 pr-7 w-full bg-gray-600 rounded-md flex flex-row items-center cursor-pointer text-white hover:bg-gray-500`,onClick:e.action},[j(`span`,{class:Te([`codicon mr-2`,`codicon-${e.icon}`])},null,2),j(`span`,null,je(e.label),1)],8,Rg)])),64))])])])]))}}),Bg=zg;function Vg(e){let t=Cm(e,50);jm(window,`keydown`,e=>{let{code:n,ctrlKey:r,altKey:i,shiftKey:a,metaKey:o,repeat:s}=e;switch(!0){case n===`F1`:case n===`F5`:case n===`F7`:case n===`F11`:case r&&n===`KeyO`:case r&&n===`KeyP`:case r&&n===`KeyS`:case r&&n===`KeyJ`:case r&&n===`KeyJ`:case r&&n===`KeyK`:case r&&a&&n===`KeyB`:case r&&n===`KeyN`:case r&&n===`KeyW`:e.preventDefault();break;default:break}let c=[`F1`,`F2`,`F4`,`F5`,`F6`,`F7`,`F8`,`F9`,`F10`,`F11`].includes(n);(r||a||i||o||c)&&t({code:n,ctrl:r,alt:i,shift:a,meta:o,repeat:s})})}async function Hg(){let e=document.createElement(`input`);return e.type=`file`,e.multiple=!0,e.accept=`.cif,.pdb`,new Promise(t=>{e.onchange=()=>{let n=e.files;n&&n.length>0?t([...n]):t([])},e.onabort=()=>{t([])},e.onerror=()=>{t([])},e.click()})}async function Ug(e,t=`pdb`){let n=`https://files.rcsb.org/download/${e}.${t}`;return fetch(n).then(async n=>{if(n.ok){let r=await n.blob(),i=new File([r],`${e}.${t}`,{type:`chemical/x-pdb`});return i}else throw Error(`Failed to fetch file: ${n.statusText}`)})}async function Wg(e,t){let n=`/media/VDE/minky/${e}/${t}.pdb`;return fetch(n).then(async e=>{if(e.ok){let n=await e.blob(),r=new File([n],`${t}.pdb`,{type:`chemical/x-pdb`});return r}else throw Error(`Failed to fetch file: ${e.statusText}`)})}const Gg=Vl(`session`,()=>{let e=Kg(),t=sn(e.meta),n=sn(e.layout),r=Xt(e.resources),i=sn(e.editorArea);return{meta:t,layout:n,entries:r,editorArea:i}});function Kg(){let e=new Date,t=(()=>({createdAt:e,updatedAt:e}))(),n=(()=>{let e=structuredClone(Rm);return e.activityBar.banner.visible=!0,e})(),r=new Map,i={root:null,activeEditor:null};return{meta:t,layout:n,resources:r,editorArea:i}}const qg=Vl(`layout`,()=>{let e=Gg();function t(t){e.layout.activityBar.main.commandCenter.commander=t}return{layout:e.layout,setCommander:t}});function Jg(e){return Array.isArray?Array.isArray(e):a_(e)===`[object Array]`}const Yg=1/0;function Xg(e){if(typeof e==`string`)return e;let t=e+``;return t==`0`&&1/e==-Yg?`-0`:t}function Zg(e){return e==null?``:Xg(e)}function Qg(e){return typeof e==`string`}function $g(e){return typeof e==`number`}function e_(e){return e===!0||e===!1||n_(e)&&a_(e)==`[object Boolean]`}function t_(e){return typeof e==`object`}function n_(e){return t_(e)&&e!==null}function r_(e){return e!=null}function i_(e){return!e.trim().length}function a_(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}const o_=`Incorrect 'index' type`,s_=e=>`Invalid value for key ${e}`,c_=e=>`Pattern length exceeds max of ${e}.`,l_=e=>`Missing ${e} property in key`,u_=e=>`Property 'weight' in key '${e}' must be a positive integer`,d_=Object.prototype.hasOwnProperty;var f_=class{constructor(e){this._keys=[],this._keyMap={};let t=0;e.forEach(e=>{let n=p_(e);this._keys.push(n),this._keyMap[n.id]=n,t+=n.weight}),this._keys.forEach(e=>{e.weight/=t})}get(e){return this._keyMap[e]}keys(){return this._keys}toJSON(){return JSON.stringify(this._keys)}};function p_(e){let t=null,n=null,r=null,i=1,a=null;if(Qg(e)||Jg(e))r=e,t=m_(e),n=h_(e);else{if(!d_.call(e,`name`))throw Error(l_(`name`));let o=e.name;if(r=o,d_.call(e,`weight`)&&(i=e.weight,i<=0))throw Error(u_(o));t=m_(o),n=h_(o),a=e.getFn}return{path:t,id:n,weight:i,src:r,getFn:a}}function m_(e){return Jg(e)?e:e.split(`.`)}function h_(e){return Jg(e)?e.join(`.`):e}function g_(e,t){let n=[],r=!1,i=(e,t,a)=>{if(r_(e))if(!t[a])n.push(e);else{let o=t[a],s=e[o];if(!r_(s))return;if(a===t.length-1&&(Qg(s)||$g(s)||e_(s)))n.push(Zg(s));else if(Jg(s)){r=!0;for(let e=0,n=s.length;e<n;e+=1)i(s[e],t,a+1)}else t.length&&i(s,t,a+1)}};return i(e,Qg(t)?t.split(`.`):t,0),r?n:n[0]}const __={includeMatches:!1,findAllMatches:!1,minMatchCharLength:1},v_={isCaseSensitive:!1,ignoreDiacritics:!1,includeScore:!1,keys:[],shouldSort:!0,sortFn:(e,t)=>e.score===t.score?e.idx<t.idx?-1:1:e.score<t.score?-1:1},y_={location:0,threshold:.6,distance:100},b_={useExtendedSearch:!1,getFn:g_,ignoreLocation:!1,ignoreFieldNorm:!1,fieldNormWeight:1};var Q={...v_,...__,...y_,...b_};const x_=/[^ ]+/g;function S_(e=1,t=3){let n=new Map,r=10**t;return{get(t){let i=t.match(x_).length;if(n.has(i))return n.get(i);let a=1/i**(.5*e),o=parseFloat(Math.round(a*r)/r);return n.set(i,o),o},clear(){n.clear()}}}var C_=class{constructor({getFn:e=Q.getFn,fieldNormWeight:t=Q.fieldNormWeight}={}){this.norm=S_(t,3),this.getFn=e,this.isCreated=!1,this.setIndexRecords()}setSources(e=[]){this.docs=e}setIndexRecords(e=[]){this.records=e}setKeys(e=[]){this.keys=e,this._keysMap={},e.forEach((e,t)=>{this._keysMap[e.id]=t})}create(){this.isCreated||!this.docs.length||(this.isCreated=!0,Qg(this.docs[0])?this.docs.forEach((e,t)=>{this._addString(e,t)}):this.docs.forEach((e,t)=>{this._addObject(e,t)}),this.norm.clear())}add(e){let t=this.size();Qg(e)?this._addString(e,t):this._addObject(e,t)}removeAt(e){this.records.splice(e,1);for(let t=e,n=this.size();t<n;t+=1)--this.records[t].i}getValueForItemAtKeyId(e,t){return e[this._keysMap[t]]}size(){return this.records.length}_addString(e,t){if(!r_(e)||i_(e))return;let n={v:e,i:t,n:this.norm.get(e)};this.records.push(n)}_addObject(e,t){let n={i:t,$:{}};this.keys.forEach((t,r)=>{let i=t.getFn?t.getFn(e):this.getFn(e,t.path);if(r_(i)){if(Jg(i)){let e=[],t=[{nestedArrIndex:-1,value:i}];for(;t.length;){let{nestedArrIndex:n,value:r}=t.pop();if(r_(r))if(Qg(r)&&!i_(r)){let t={v:r,i:n,n:this.norm.get(r)};e.push(t)}else Jg(r)&&r.forEach((e,n)=>{t.push({nestedArrIndex:n,value:e})})}n.$[r]=e}else if(Qg(i)&&!i_(i)){let e={v:i,n:this.norm.get(i)};n.$[r]=e}}}),this.records.push(n)}toJSON(){return{keys:this.keys,records:this.records}}};function w_(e,t,{getFn:n=Q.getFn,fieldNormWeight:r=Q.fieldNormWeight}={}){let i=new C_({getFn:n,fieldNormWeight:r});return i.setKeys(e.map(p_)),i.setSources(t),i.create(),i}function T_(e,{getFn:t=Q.getFn,fieldNormWeight:n=Q.fieldNormWeight}={}){let{keys:r,records:i}=e,a=new C_({getFn:t,fieldNormWeight:n});return a.setKeys(r),a.setIndexRecords(i),a}function E_(e,{errors:t=0,currentLocation:n=0,expectedLocation:r=0,distance:i=Q.distance,ignoreLocation:a=Q.ignoreLocation}={}){let o=t/e.length;if(a)return o;let s=Math.abs(r-n);return i?o+s/i:s?1:o}function D_(e=[],t=Q.minMatchCharLength){let n=[],r=-1,i=-1,a=0;for(let o=e.length;a<o;a+=1){let o=e[a];o&&r===-1?r=a:!o&&r!==-1&&(i=a-1,i-r+1>=t&&n.push([r,i]),r=-1)}return e[a-1]&&a-r>=t&&n.push([r,a-1]),n}const O_=32;function k_(e,t,n,{location:r=Q.location,distance:i=Q.distance,threshold:a=Q.threshold,findAllMatches:o=Q.findAllMatches,minMatchCharLength:s=Q.minMatchCharLength,includeMatches:c=Q.includeMatches,ignoreLocation:l=Q.ignoreLocation}={}){if(t.length>O_)throw Error(c_(O_));let u=t.length,d=e.length,f=Math.max(0,Math.min(r,d)),p=a,m=f,h=s>1||c,g=h?Array(d):[],_;for(;(_=e.indexOf(t,m))>-1;){let e=E_(t,{currentLocation:_,expectedLocation:f,distance:i,ignoreLocation:l});if(p=Math.min(e,p),m=_+u,h){let e=0;for(;e<u;)g[_+e]=1,e+=1}}m=-1;let v=[],y=1,b=u+d,x=1<<u-1;for(let r=0;r<u;r+=1){let a=0,s=b;for(;a<s;){let e=E_(t,{errors:r,currentLocation:f+s,expectedLocation:f,distance:i,ignoreLocation:l});e<=p?a=s:b=s,s=Math.floor((b-a)/2+a)}b=s;let c=Math.max(1,f-s+1),_=o?d:Math.min(f+s,d)+u,S=Array(_+2);S[_+1]=(1<<r)-1;for(let a=_;a>=c;--a){let o=a-1,s=n[e.charAt(o)];if(h&&(g[o]=+!!s),S[a]=(S[a+1]<<1|1)&s,r&&(S[a]|=(v[a+1]|v[a])<<1|1|v[a+1]),S[a]&x&&(y=E_(t,{errors:r,currentLocation:o,expectedLocation:f,distance:i,ignoreLocation:l}),y<=p)){if(p=y,m=o,m<=f)break;c=Math.max(1,2*f-m)}}let C=E_(t,{errors:r+1,currentLocation:f,expectedLocation:f,distance:i,ignoreLocation:l});if(C>p)break;v=S}let S={isMatch:m>=0,score:Math.max(.001,y)};if(h){let e=D_(g,s);e.length?c&&(S.indices=e):S.isMatch=!1}return S}function A_(e){let t={};for(let n=0,r=e.length;n<r;n+=1){let i=e.charAt(n);t[i]=(t[i]||0)|1<<r-n-1}return t}const j_=String.prototype.normalize?e=>e.normalize(`NFD`).replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,``):e=>e;var M_=class{constructor(e,{location:t=Q.location,threshold:n=Q.threshold,distance:r=Q.distance,includeMatches:i=Q.includeMatches,findAllMatches:a=Q.findAllMatches,minMatchCharLength:o=Q.minMatchCharLength,isCaseSensitive:s=Q.isCaseSensitive,ignoreDiacritics:c=Q.ignoreDiacritics,ignoreLocation:l=Q.ignoreLocation}={}){if(this.options={location:t,threshold:n,distance:r,includeMatches:i,findAllMatches:a,minMatchCharLength:o,isCaseSensitive:s,ignoreDiacritics:c,ignoreLocation:l},e=s?e:e.toLowerCase(),e=c?j_(e):e,this.pattern=e,this.chunks=[],!this.pattern.length)return;let u=(e,t)=>{this.chunks.push({pattern:e,alphabet:A_(e),startIndex:t})},d=this.pattern.length;if(d>O_){let e=0,t=d%O_,n=d-t;for(;e<n;)u(this.pattern.substr(e,O_),e),e+=O_;if(t){let e=d-O_;u(this.pattern.substr(e),e)}}else u(this.pattern,0)}searchIn(e){let{isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r}=this.options;if(e=t?e:e.toLowerCase(),e=n?j_(e):e,this.pattern===e){let t={isMatch:!0,score:0};return r&&(t.indices=[[0,e.length-1]]),t}let{location:i,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,ignoreLocation:l}=this.options,u=[],d=0,f=!1;this.chunks.forEach(({pattern:t,alphabet:n,startIndex:p})=>{let{isMatch:m,score:h,indices:g}=k_(e,t,n,{location:i+p,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,includeMatches:r,ignoreLocation:l});m&&(f=!0),d+=h,m&&g&&(u=[...u,...g])});let p={isMatch:f,score:f?d/this.chunks.length:1};return f&&r&&(p.indices=u),p}},N_=class{constructor(e){this.pattern=e}static isMultiMatch(e){return P_(e,this.multiRegex)}static isSingleMatch(e){return P_(e,this.singleRegex)}search(){}};function P_(e,t){let n=e.match(t);return n?n[1]:null}var F_=class extends N_{constructor(e){super(e)}static get type(){return`exact`}static get multiRegex(){return/^="(.*)"$/}static get singleRegex(){return/^=(.*)$/}search(e){let t=e===this.pattern;return{isMatch:t,score:t?0:1,indices:[0,this.pattern.length-1]}}},I_=class extends N_{constructor(e){super(e)}static get type(){return`inverse-exact`}static get multiRegex(){return/^!"(.*)"$/}static get singleRegex(){return/^!(.*)$/}search(e){let t=e.indexOf(this.pattern),n=t===-1;return{isMatch:n,score:n?0:1,indices:[0,e.length-1]}}},L_=class extends N_{constructor(e){super(e)}static get type(){return`prefix-exact`}static get multiRegex(){return/^\^"(.*)"$/}static get singleRegex(){return/^\^(.*)$/}search(e){let t=e.startsWith(this.pattern);return{isMatch:t,score:t?0:1,indices:[0,this.pattern.length-1]}}},R_=class extends N_{constructor(e){super(e)}static get type(){return`inverse-prefix-exact`}static get multiRegex(){return/^!\^"(.*)"$/}static get singleRegex(){return/^!\^(.*)$/}search(e){let t=!e.startsWith(this.pattern);return{isMatch:t,score:t?0:1,indices:[0,e.length-1]}}},z_=class extends N_{constructor(e){super(e)}static get type(){return`suffix-exact`}static get multiRegex(){return/^"(.*)"\$$/}static get singleRegex(){return/^(.*)\$$/}search(e){let t=e.endsWith(this.pattern);return{isMatch:t,score:t?0:1,indices:[e.length-this.pattern.length,e.length-1]}}},B_=class extends N_{constructor(e){super(e)}static get type(){return`inverse-suffix-exact`}static get multiRegex(){return/^!"(.*)"\$$/}static get singleRegex(){return/^!(.*)\$$/}search(e){let t=!e.endsWith(this.pattern);return{isMatch:t,score:t?0:1,indices:[0,e.length-1]}}},V_=class extends N_{constructor(e,{location:t=Q.location,threshold:n=Q.threshold,distance:r=Q.distance,includeMatches:i=Q.includeMatches,findAllMatches:a=Q.findAllMatches,minMatchCharLength:o=Q.minMatchCharLength,isCaseSensitive:s=Q.isCaseSensitive,ignoreDiacritics:c=Q.ignoreDiacritics,ignoreLocation:l=Q.ignoreLocation}={}){super(e),this._bitapSearch=new M_(e,{location:t,threshold:n,distance:r,includeMatches:i,findAllMatches:a,minMatchCharLength:o,isCaseSensitive:s,ignoreDiacritics:c,ignoreLocation:l})}static get type(){return`fuzzy`}static get multiRegex(){return/^"(.*)"$/}static get singleRegex(){return/^(.*)$/}search(e){return this._bitapSearch.searchIn(e)}},H_=class extends N_{constructor(e){super(e)}static get type(){return`include`}static get multiRegex(){return/^'"(.*)"$/}static get singleRegex(){return/^'(.*)$/}search(e){let t=0,n,r=[],i=this.pattern.length;for(;(n=e.indexOf(this.pattern,t))>-1;)t=n+i,r.push([n,t-1]);let a=!!r.length;return{isMatch:a,score:a?0:1,indices:r}}};const U_=[F_,H_,L_,R_,B_,z_,I_,V_],W_=U_.length,G_=/ +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/,K_=`|`;function q_(e,t={}){return e.split(K_).map(e=>{let n=e.trim().split(G_).filter(e=>e&&!!e.trim()),r=[];for(let e=0,i=n.length;e<i;e+=1){let i=n[e],a=!1,o=-1;for(;!a&&++o<W_;){let e=U_[o],n=e.isMultiMatch(i);n&&(r.push(new e(n,t)),a=!0)}if(!a)for(o=-1;++o<W_;){let e=U_[o],n=e.isSingleMatch(i);if(n){r.push(new e(n,t));break}}}return r})}const J_=new Set([V_.type,H_.type]);var Y_=class{constructor(e,{isCaseSensitive:t=Q.isCaseSensitive,ignoreDiacritics:n=Q.ignoreDiacritics,includeMatches:r=Q.includeMatches,minMatchCharLength:i=Q.minMatchCharLength,ignoreLocation:a=Q.ignoreLocation,findAllMatches:o=Q.findAllMatches,location:s=Q.location,threshold:c=Q.threshold,distance:l=Q.distance}={}){this.query=null,this.options={isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r,minMatchCharLength:i,findAllMatches:o,ignoreLocation:a,location:s,threshold:c,distance:l},e=t?e:e.toLowerCase(),e=n?j_(e):e,this.pattern=e,this.query=q_(this.pattern,this.options)}static condition(e,t){return t.useExtendedSearch}searchIn(e){let t=this.query;if(!t)return{isMatch:!1,score:1};let{includeMatches:n,isCaseSensitive:r,ignoreDiacritics:i}=this.options;e=r?e:e.toLowerCase(),e=i?j_(e):e;let a=0,o=[],s=0;for(let r=0,i=t.length;r<i;r+=1){let i=t[r];o.length=0,a=0;for(let t=0,r=i.length;t<r;t+=1){let r=i[t],{isMatch:c,indices:l,score:u}=r.search(e);if(c){if(a+=1,s+=u,n){let e=r.constructor.type;J_.has(e)?o=[...o,...l]:o.push(l)}}else{s=0,a=0,o.length=0;break}}if(a){let e={isMatch:!0,score:s/a};return n&&(e.indices=o),e}}return{isMatch:!1,score:1}}};const X_=[];function Z_(...e){X_.push(...e)}function Q_(e,t){for(let n=0,r=X_.length;n<r;n+=1){let r=X_[n];if(r.condition(e,t))return new r(e,t)}return new M_(e,t)}const $_={AND:`$and`,OR:`$or`},ev={PATH:`$path`,PATTERN:`$val`},tv=e=>!!(e[$_.AND]||e[$_.OR]),nv=e=>!!e[ev.PATH],rv=e=>!Jg(e)&&t_(e)&&!tv(e),iv=e=>({[$_.AND]:Object.keys(e).map(t=>({[t]:e[t]}))});function av(e,t,{auto:n=!0}={}){let r=e=>{let i=Object.keys(e),a=nv(e);if(!a&&i.length>1&&!tv(e))return r(iv(e));if(rv(e)){let r=a?e[ev.PATH]:i[0],o=a?e[ev.PATTERN]:e[r];if(!Qg(o))throw Error(s_(r));let s={keyId:h_(r),pattern:o};return n&&(s.searcher=Q_(o,t)),s}let o={children:[],operator:i[0]};return i.forEach(t=>{let n=e[t];Jg(n)&&n.forEach(e=>{o.children.push(r(e))})}),o};return tv(e)||(e=iv(e)),r(e)}function ov(e,{ignoreFieldNorm:t=Q.ignoreFieldNorm}){e.forEach(e=>{let n=1;e.matches.forEach(({key:e,norm:r,score:i})=>{let a=e?e.weight:null;n*=(i===0&&a?2**-52:i)**+((a||1)*(t?1:r))}),e.score=n})}function sv(e,t){let n=e.matches;t.matches=[],r_(n)&&n.forEach(e=>{if(!r_(e.indices)||!e.indices.length)return;let{indices:n,value:r}=e,i={indices:n,value:r};e.key&&(i.key=e.key.src),e.idx>-1&&(i.refIndex=e.idx),t.matches.push(i)})}function cv(e,t){t.score=e.score}function lv(e,t,{includeMatches:n=Q.includeMatches,includeScore:r=Q.includeScore}={}){let i=[];return n&&i.push(sv),r&&i.push(cv),e.map(e=>{let{idx:n}=e,r={item:t[n],refIndex:n};return i.length&&i.forEach(t=>{t(e,r)}),r})}var uv=class{constructor(e,t={},n){this.options={...Q,...t},this.options.useExtendedSearch,this._keyStore=new f_(this.options.keys),this.setCollection(e,n)}setCollection(e,t){if(this._docs=e,t&&!(t instanceof C_))throw Error(o_);this._myIndex=t||w_(this.options.keys,this._docs,{getFn:this.options.getFn,fieldNormWeight:this.options.fieldNormWeight})}add(e){r_(e)&&(this._docs.push(e),this._myIndex.add(e))}remove(e=()=>!1){let t=[];for(let n=0,r=this._docs.length;n<r;n+=1){let i=this._docs[n];e(i,n)&&(this.removeAt(n),--n,--r,t.push(i))}return t}removeAt(e){this._docs.splice(e,1),this._myIndex.removeAt(e)}getIndex(){return this._myIndex}search(e,{limit:t=-1}={}){let{includeMatches:n,includeScore:r,shouldSort:i,sortFn:a,ignoreFieldNorm:o}=this.options,s=Qg(e)?Qg(this._docs[0])?this._searchStringList(e):this._searchObjectList(e):this._searchLogical(e);return ov(s,{ignoreFieldNorm:o}),i&&s.sort(a),$g(t)&&t>-1&&(s=s.slice(0,t)),lv(s,this._docs,{includeMatches:n,includeScore:r})}_searchStringList(e){let t=Q_(e,this.options),{records:n}=this._myIndex,r=[];return n.forEach(({v:e,i:n,n:i})=>{if(!r_(e))return;let{isMatch:a,score:o,indices:s}=t.searchIn(e);a&&r.push({item:e,idx:n,matches:[{score:o,value:e,norm:i,indices:s}]})}),r}_searchLogical(e){let t=av(e,this.options),n=(e,t,r)=>{if(!e.children){let{keyId:n,searcher:i}=e,a=this._findMatches({key:this._keyStore.get(n),value:this._myIndex.getValueForItemAtKeyId(t,n),searcher:i});return a&&a.length?[{idx:r,item:t,matches:a}]:[]}let i=[];for(let a=0,o=e.children.length;a<o;a+=1){let o=e.children[a],s=n(o,t,r);if(s.length)i.push(...s);else if(e.operator===$_.AND)return[]}return i},r=this._myIndex.records,i={},a=[];return r.forEach(({$:e,i:r})=>{if(r_(e)){let o=n(t,e,r);o.length&&(i[r]||(i[r]={idx:r,item:e,matches:[]},a.push(i[r])),o.forEach(({matches:e})=>{i[r].matches.push(...e)}))}}),a}_searchObjectList(e){let t=Q_(e,this.options),{keys:n,records:r}=this._myIndex,i=[];return r.forEach(({$:e,i:r})=>{if(!r_(e))return;let a=[];n.forEach((n,r)=>{a.push(...this._findMatches({key:n,value:e[r],searcher:t}))}),a.length&&i.push({idx:r,item:e,matches:a})}),i}_findMatches({key:e,value:t,searcher:n}){if(!r_(t))return[];let r=[];if(Jg(t))t.forEach(({v:t,i,n:a})=>{if(!r_(t))return;let{isMatch:o,score:s,indices:c}=n.searchIn(t);o&&r.push({score:s,key:e,value:t,idx:i,norm:a,indices:c})});else{let{v:i,n:a}=t,{isMatch:o,score:s,indices:c}=n.searchIn(i);o&&r.push({score:s,key:e,value:i,norm:a,indices:c})}return r}};uv.version=`7.1.0`,uv.createIndex=w_,uv.parseIndex=T_,uv.config=Q,uv.parseQuery=av,Z_(Y_);var dv=class{constructor(t,n){e.defineProperty(this,`minkysPick`,void 0),this.minkysPick={category:t,detail:n}}get title(){return`${this.minkysPick.category.toUpperCase()} - ${this.minkysPick.detail} `}};const fv=[[`akt1`,`8UW7_A_B_WT_Terremoto`],[`akt1`,`8UW9_A_B_E17K_Terremoto`],[`braf`,`3C4C_A_PLX4720`],[`braf`,`3OG7_A_V600E_PLX4720`],[`braf`,`3OG7_B_V600E_PLX4720`],[`braf`,`4RZV_B_R509H_PLX4032`],[`braf`,`5CSX_A_BI882370`],[`cmet`,`3U6H_A_WT_KIN8741`],[`cmet`,`8AU3_A_Tepotinib`],[`cmet`,`8VI1_A_D1228N_KIN7615`],[`craf`,`3OMV_A_GDC0879a`],[`craf`,`3OMV_B_GDC0879a`],[`fgfr3`,`4K33_A_S582C_VNA100136`],[`fgfr3`,`9CD7_B_Tyra300`],[`her2`,`3PP0_A_Tucatinib`],[`her2`,`7JXH_D_Lapatinib`],[`her2`,`7JXH_D_Neratinib`],[`her2`,`7JXH_D_Tucatinib`],[`her2`,`HER2_B_WT_STX721`],[`pkmyt1`,`5VD1_A_PHA848125`],[`pkmyt1`,`8D6E_A_RP6306`],[`usp1`,`8A9K_D_KSQ4279`],[`usp1`,`8A9K_D_ML323`],[`vrk1`,`5UVF_A_BI4020`],[`vrk1`,`5UVF_A_BI-D1870`],[`wee1`,`5VC6_A_PHA848125`],[`wee1`,`7N3U_A_Debio0123e`],[`wee1`,`7N3U_A_ZN-c3`]].map(([e,t])=>new dv(e,t));var pv=(r=new WeakMap,class{constructor(){e.defineProperty(this,`defaultValue`,``),e.defineProperty(this,`description`,`Select a Minky's Pick`),e.classPrivateFieldInitSpec(this,r,new uv(fv,{keys:[`minkysPick.category`,`minkysPick.detail`]})),e.defineProperty(this,`onInput`,t=>t===``?fv:e.classPrivateFieldGet2(r,this).search(t).map(e=>e.item)),e.defineProperty(this,`onSelect`,e=>{e instanceof dv&&Wg(e.minkysPick.category,e.minkysPick.detail),qg().setCommander(void 0)})}});const mv=new pv,hv=cu(()=>{let e=ou({key:()=>[`rcsb`,`entry_ids`],query:()=>fetch(`https://data.rcsb.org/rest/v1/holdings/current/entry_ids`).then(e=>e.json()),staleTime:1e3*60*60*24});function t(t){var n;let r=t.toUpperCase();return(n=e.data)==null||(n=n.value)==null?void 0:n.filter(e=>e.includes(r))}return{...e,search:t}});var gv=class{constructor(t){e.defineProperty(this,`rcsb`,void 0),this.rcsb={id:t}}get title(){return`${this.rcsb.id}`}},_v=(i=new WeakMap,class{constructor(){e.defineProperty(this,`defaultValue`,``),e.defineProperty(this,`description`,`Load data from RCSB using a PDB code.`),e.classPrivateFieldInitSpec(this,i,[{title:`No results found`,disabled:!0}])}onInput(t){let{data:n,search:r}=hv(),a=n.value;if(a==null)return e.classPrivateFieldGet2(i,this);let o=t.trim();return o.length<2?[{title:`Please enter at least 2 characters`,disabled:!0}]:r(o).map(e=>new gv(e))}onSelect(e){e instanceof gv&&Ug(e.rcsb.id),qg().setCommander(void 0)}});const vv=new _v,yv={icon:`file-code`,title:`Load File`,onSelect(){Hg(),qg().setCommander(void 0)}},bv={icon:`file-code`,title:`Load from RCSB`,onSelect(){qg().setCommander(vv)}},xv={icon:`bookmark`,title:`Load from Minky's Pick`,onSelect(){qg().setCommander(mv)}},Sv={icon:`search`,title:`Load from PDB Summary`,disabled:!0,onSelect(){}},Cv=[yv,bv,xv,Sv];var wv=(a=new WeakMap,class{constructor(t){e.defineProperty(this,`defaultValue`,void 0),e.defineProperty(this,`description`,`Please start with '>' to see available commands`),e.classPrivateFieldInitSpec(this,a,new uv(Cv,{keys:[`title`]})),e.defineProperty(this,`onInput`,t=>{if(t.startsWith(`>`)){let n=t.trim().slice(1);return n===``?Cv:e.classPrivateFieldGet2(a,this).search(n).map(e=>e.item)}else return[{title:`Editor navigation will be implemented later.`,disabled:!0}]}),this.defaultValue=t}onSelect(e){e.onSelect?e.onSelect():console.log(`Selected command: ${e.title}`)}});const Tv=new wv(`>`),Ev=new wv(``);function Dv(e){let t=e.name.split(`.`);return t.length<2?``:t.at(-1).toLowerCase()}const Ov=365.2425,kv=10**8*24*60*60*1e3,Av=6048e5,jv=864e5,Mv=3600,Nv=Mv*24,Pv=Nv*7,Fv=Nv*Ov,Iv=Fv/12,Lv=Iv*3,Rv=Symbol.for(`constructDateFrom`);function zv(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&Rv in e?e[Rv](t):e instanceof Date?new e.constructor(t):new Date(t)}function Bv(e,t){return zv(t||e,e)}let Vv={};function Hv(){return Vv}function Uv(e,t){var n,r;let i=Hv(),a=t?.weekStartsOn??(t==null||(n=t.locale)==null||(n=n.options)==null?void 0:n.weekStartsOn)??i.weekStartsOn??((r=i.locale)==null||(r=r.options)==null?void 0:r.weekStartsOn)??0,o=Bv(e,t?.in),s=o.getDay(),c=(s<a?7:0)+s-a;return o.setDate(o.getDate()-c),o.setHours(0,0,0,0),o}function Wv(e,t){return Uv(e,{...t,weekStartsOn:1})}function Gv(e,t){let n=Bv(e,t?.in),r=n.getFullYear(),i=zv(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=Wv(i),o=zv(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=Wv(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function Kv(e){let t=Bv(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),e-+n}function qv(e,...t){let n=zv.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function Jv(e,t){let n=Bv(e,t?.in);return n.setHours(0,0,0,0),n}function Yv(e,t,n){let[r,i]=qv(n?.in,e,t),a=Jv(r),o=Jv(i),s=+a-Kv(a),c=+o-Kv(o);return Math.round((s-c)/jv)}function Xv(e,t){let n=Gv(e,t),r=zv(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),Wv(r)}function Zv(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function Qv(e){return!(!Zv(e)&&typeof e!=`number`||isNaN(+Bv(e)))}function $v(e,t){let n=Bv(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}const ey={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},ty=(e,t,n)=>{let r,i=ey[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function ny(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth,r=e.formats[n]||e.formats[e.defaultWidth];return r}}const ry={full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},iy={full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},ay={full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},oy={date:ny({formats:ry,defaultWidth:`full`}),time:ny({formats:iy,defaultWidth:`full`}),dateTime:ny({formats:ay,defaultWidth:`full`})},sy={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},cy=(e,t,n,r)=>sy[e];function ly(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}const uy={narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},dy={narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},fy={narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},py={narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},my={narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},hy={narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},gy=(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},_y={ordinalNumber:gy,era:ly({values:uy,defaultWidth:`wide`}),quarter:ly({values:dy,defaultWidth:`wide`,argumentCallback:e=>e-1}),month:ly({values:fy,defaultWidth:`wide`}),day:ly({values:py,defaultWidth:`wide`}),dayPeriod:ly({values:my,defaultWidth:`wide`,formattingValues:hy,defaultFormattingWidth:`wide`})};function vy(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?by(s,e=>e.test(o)):yy(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function yy(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function by(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function xy(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}const Sy=/^(\d+)(th|st|nd|rd)?/i,Cy=/\d+/i,wy={narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},Ty={any:[/^b/i,/^(a|c)/i]},Ey={narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},Dy={any:[/1/i,/2/i,/3/i,/4/i]},Oy={narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},ky={narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},Ay={narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},jy={narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},My={narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},Ny={any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},Py={ordinalNumber:xy({matchPattern:Sy,parsePattern:Cy,valueCallback:e=>parseInt(e,10)}),era:vy({matchPatterns:wy,defaultMatchWidth:`wide`,parsePatterns:Ty,defaultParseWidth:`any`}),quarter:vy({matchPatterns:Ey,defaultMatchWidth:`wide`,parsePatterns:Dy,defaultParseWidth:`any`,valueCallback:e=>e+1}),month:vy({matchPatterns:Oy,defaultMatchWidth:`wide`,parsePatterns:ky,defaultParseWidth:`any`}),day:vy({matchPatterns:Ay,defaultMatchWidth:`wide`,parsePatterns:jy,defaultParseWidth:`any`}),dayPeriod:vy({matchPatterns:My,defaultMatchWidth:`any`,parsePatterns:Ny,defaultParseWidth:`any`})},Fy={code:`en-US`,formatDistance:ty,formatLong:oy,formatRelative:cy,localize:_y,match:Py,options:{weekStartsOn:0,firstWeekContainsDate:1}};function Iy(e,t){let n=Bv(e,t?.in),r=Yv(n,$v(n)),i=r+1;return i}function Ly(e,t){let n=Bv(e,t?.in),r=Wv(n)-+Xv(n);return Math.round(r/Av)+1}function Ry(e,t){var n,r;let i=Bv(e,t?.in),a=i.getFullYear(),o=Hv(),s=t?.firstWeekContainsDate??(t==null||(n=t.locale)==null||(n=n.options)==null?void 0:n.firstWeekContainsDate)??o.firstWeekContainsDate??((r=o.locale)==null||(r=r.options)==null?void 0:r.firstWeekContainsDate)??1,c=zv(t?.in||e,0);c.setFullYear(a+1,0,s),c.setHours(0,0,0,0);let l=Uv(c,t),u=zv(t?.in||e,0);u.setFullYear(a,0,s),u.setHours(0,0,0,0);let d=Uv(u,t);return+i>=+l?a+1:+i>=+d?a:a-1}function zy(e,t){var n,r;let i=Hv(),a=t?.firstWeekContainsDate??(t==null||(n=t.locale)==null||(n=n.options)==null?void 0:n.firstWeekContainsDate)??i.firstWeekContainsDate??((r=i.locale)==null||(r=r.options)==null?void 0:r.firstWeekContainsDate)??1,o=Ry(e,t),s=zv(t?.in||e,0);s.setFullYear(o,0,a),s.setHours(0,0,0,0);let c=Uv(s,t);return c}function By(e,t){let n=Bv(e,t?.in),r=Uv(n,t)-+zy(n,t);return Math.round(r/Av)+1}function $(e,t){let n=e<0?`-`:``,r=Math.abs(e).toString().padStart(t,`0`);return n+r}const Vy={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return $(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):$(n+1,2)},d(e,t){return $(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];case`aaaa`:default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return $(e.getHours()%12||12,t.length)},H(e,t){return $(e.getHours(),t.length)},m(e,t){return $(e.getMinutes(),t.length)},s(e,t){return $(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds(),i=Math.trunc(r*10**(n-3));return $(i,t.length)}},Hy={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},Uy={G:function(e,t,n){let r=e.getFullYear()>0?1:0;switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});case`GGGG`:default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return Vy.y(e,t)},Y:function(e,t,n,r){let i=Ry(e,r),a=i>0?i:1-i;if(t===`YY`){let e=a%100;return $(e,2)}return t===`Yo`?n.ordinalNumber(a,{unit:`year`}):$(a,t.length)},R:function(e,t){let n=Gv(e);return $(n,t.length)},u:function(e,t){let n=e.getFullYear();return $(n,t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return $(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});case`QQQQ`:default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return $(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});case`qqqq`:default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return Vy.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});case`MMMM`:default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return $(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});case`LLLL`:default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=By(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):$(i,t.length)},I:function(e,t,n){let r=Ly(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):$(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):Vy.d(e,t)},D:function(e,t,n){let r=Iy(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):$(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});case`EEEE`:default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return $(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});case`eeee`:default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return $(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});case`cccc`:default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return $(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});case`iiii`:default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours(),i=r/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});case`aaaa`:default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?Hy.noon:r===0?Hy.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});case`bbbb`:default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?Hy.evening:r>=12?Hy.afternoon:r>=4?Hy.morning:Hy.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});case`BBBB`:default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return Vy.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):Vy.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):$(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):$(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):Vy.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):Vy.s(e,t)},S:function(e,t){return Vy.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return Gy(r);case`XXXX`:case`XX`:return Ky(r);case`XXXXX`:case`XXX`:default:return Ky(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return Gy(r);case`xxxx`:case`xx`:return Ky(r);case`xxxxx`:case`xxx`:default:return Ky(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+Wy(r,`:`);case`OOOO`:default:return`GMT`+Ky(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+Wy(r,`:`);case`zzzz`:default:return`GMT`+Ky(r,`:`)}},t:function(e,t,n){let r=Math.trunc(e/1e3);return $(r,t.length)},T:function(e,t,n){return $(+e,t.length)}};function Wy(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+$(a,2)}function Gy(e,t){if(e%60==0){let t=e>0?`-`:`+`;return t+$(Math.abs(e)/60,2)}return Ky(e,t)}function Ky(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=$(Math.trunc(r/60),2),a=$(r%60,2);return n+i+t+a}const qy=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});case`PPPP`:default:return t.date({width:`full`})}},Jy=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});case`pppp`:default:return t.time({width:`full`})}},Yy=(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return qy(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;case`PPPP`:default:a=t.dateTime({width:`full`});break}return a.replace(`{{date}}`,qy(r,t)).replace(`{{time}}`,Jy(i,t))},Xy={p:Jy,P:Yy},Zy=/^D+$/,Qy=/^Y+$/,$y=[`D`,`DD`,`YY`,`YYYY`];function eb(e){return Zy.test(e)}function tb(e){return Qy.test(e)}function nb(e,t,n){let r=rb(e,t,n);if(console.warn(r),$y.includes(e))throw RangeError(r)}function rb(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}const ib=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,ab=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,ob=/^'([^]*?)'?$/,sb=/''/g,cb=/[a-zA-Z]/;function lb(e,t,n){var r,i,a,o;let s=Hv(),c=n?.locale??s.locale??Fy,l=n?.firstWeekContainsDate??(n==null||(r=n.locale)==null||(r=r.options)==null?void 0:r.firstWeekContainsDate)??s.firstWeekContainsDate??((i=s.locale)==null||(i=i.options)==null?void 0:i.firstWeekContainsDate)??1,u=n?.weekStartsOn??(n==null||(a=n.locale)==null||(a=a.options)==null?void 0:a.weekStartsOn)??s.weekStartsOn??((o=s.locale)==null||(o=o.options)==null?void 0:o.weekStartsOn)??0,d=Bv(e,n?.in);if(!Qv(d))throw RangeError(`Invalid time value`);let f=t.match(ab).map(e=>{let t=e[0];if(t===`p`||t===`P`){let n=Xy[t];return n(e,c.formatLong)}return e}).join(``).match(ib).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:ub(e)};if(Uy[t])return{isToken:!0,value:e};if(t.match(cb))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});c.localize.preprocessor&&(f=c.localize.preprocessor(d,f));let p={firstWeekContainsDate:l,weekStartsOn:u,locale:c};return f.map(r=>{if(!r.isToken)return r.value;let i=r.value;(!n?.useAdditionalWeekYearTokens&&tb(i)||!n?.useAdditionalDayOfYearTokens&&eb(i))&&nb(i,t,String(e));let a=Uy[i[0]];return a(d,i,c.localize,p)}).join(``)}function ub(e){let t=e.match(ob);return t?t[1].replace(sb,`'`):e}const db=Vl(`entries`,()=>{let e=Gg();async function t(t){let n=Dv(t),r=await t.text(),i=e.entries.has(t.name)?t.name+`_`+lb(Date.now(),`HHmmss`):t.name;e.entries.set(i,{ext:n,data:r}),e.editorArea.activeEditor||(e.editorArea.root={type:`World`})}return{entries:e.entries,addFile:t}}),fb=Vl(`editorArea`,()=>{let e=Gg(),t=N(()=>e.editorArea.root==null);return{editorArea:e.editorArea,noEditor:t}}),pb={class:`toolbar-button-group`},mb={key:1};var hb=rr({__name:`App`,setup(e){let{layout:t,setCommander:n}=qg(),{addFile:r}=db(),i=fb();return vr(function(){jm(window,`beforeunload`,function(e){let t=`Changes you made may not be saved.`;return e.preventDefault(),e.returnValue=t,t})}),Vg(({ctrl:e,shift:r,alt:i,code:a})=>{switch(!0){case e&&r&&a===`KeyB`:t.activityBar.tool.visible=!t.activityBar.tool.visible;break;case e&&i&&a===`KeyB`:t.rightPanel.open=!t.rightPanel.open;break;case e&&a===`KeyB`:t.leftPanel.open=!t.leftPanel.open;break;case e&&a===`KeyJ`:t.bottomPanel.open=!t.bottomPanel.open;break;case e&&r&&a===`KeyP`:case a===`F1`:n(Tv);break;case e&&a===`KeyP`:n(Ev);break;case a===`F11`:Im().toggle();break;default:break}}),(e,a)=>(k(),ua(D(Mg),{modelValue:D(t),"onUpdate:modelValue":a[3]||=e=>E(t)?t.value=e:null,onOpenCommandCenter:a[4]||=e=>D(n)(D(Ev))},{"activitybar-banner":Yn(()=>a[5]||=[j(`div`,{class:`ml-[5px] flex flex-row items-center gap-[5px]`},[j(`span`,{class:`codicon codicon-coffee`}),j(`span`,null,[va(` Announcement - VORA is undergoing a major update to incorporate `),j(`a`,{class:`text-blue-400 hover:underline`,target:`_blank`,href:`https://molstar.org/`,title:`Mol* Official Website`},`Mol*`),va(` integration. `)])],-1)]),"activitybar-toolbar":Yn(()=>[j(`vscode-button-group`,pb,[j(`vscode-button`,{icon:`file-code`,title:`Load files`,onClick:a[0]||=e=>D(Hg)().then(e=>e.forEach(D(r)))}),j(`vscode-button`,{icon:`symbol-key`,title:`Load from RCSB`,onClick:a[1]||=e=>D(n)(D(vv))}),j(`vscode-button`,{icon:`bookmark`,title:`Load from Minky's Pick`,onClick:a[2]||=e=>D(n)(D(mv))}),a[6]||=j(`vscode-button`,{icon:`search`,title:`Load from PDB Summary`,disabled:``},null,-1)]),a[7]||=j(`vscode-button-group`,{class:`toolbar-button-group`},[j(`vscode-button`,{icon:`device-camera`,title:`Take a screenshot`,disabled:``}),j(`vscode-button`,{icon:`export`,title:`Export selected`,disabled:``}),j(`vscode-button`,{icon:`desktop-download`,title:`Download workspace`,disabled:``})],-1)]),"leftpanel-menu":Yn(()=>a[8]||=[]),"leftpanel-detail":Yn(()=>a[9]||=[]),editorarea:Yn(()=>[D(i).noEditor?(k(),ua(D(Bg),{key:0})):(k(),A(`div`,mb,` Current Editor `))]),bottompanel:Yn(()=>a[10]||=[]),"rightpanel-detail":Yn(()=>a[11]||=[]),"rightpanel-menu":Yn(()=>a[12]||=[]),statusbar:Yn(()=>a[13]||=[]),_:1},8,[`modelValue`]))}}),gb=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},_b=gb(hb,[[`__scopeId`,`data-v-4ac271a8`]]);const vb=Yo(_b);vb.use(El()),vb.use(du,{}),vb.use(ol),vb.mount(`#app`),hv().refresh();