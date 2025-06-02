var e,t;(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e){if(t.type!==`childList`)continue;for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();
/**
* @vue/shared v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
function n(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}const r={},i=[],a=()=>{},o=()=>!1,s=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),c=e=>e.startsWith(`onUpdate:`),l=Object.assign,u=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},d=Object.prototype.hasOwnProperty,f=(e,t)=>d.call(e,t),p=Array.isArray,m=e=>x(e)===`[object Map]`,h=e=>x(e)===`[object Set]`,g=e=>typeof e==`function`,_=e=>typeof e==`string`,v=e=>typeof e==`symbol`,y=e=>typeof e==`object`&&!!e,b=e=>(y(e)||g(e))&&g(e.then)&&g(e.catch),ee=Object.prototype.toString,x=e=>ee.call(e),S=e=>x(e).slice(8,-1),te=e=>x(e)===`[object Object]`,C=e=>_(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ne=n(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),re=e=>{let t=Object.create(null);return n=>{let r=t[n];return r||(t[n]=e(n))}},ie=/-(\w)/g,ae=re(e=>e.replace(ie,(e,t)=>t?t.toUpperCase():``)),oe=/\B([A-Z])/g,se=re(e=>e.replace(oe,`-$1`).toLowerCase()),ce=re(e=>e.charAt(0).toUpperCase()+e.slice(1)),le=re(e=>{let t=e?`on${ce(e)}`:``;return t}),w=(e,t)=>!Object.is(e,t),ue=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},de=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},fe=e=>{let t=parseFloat(e);return isNaN(t)?e:t};let pe;const me=()=>pe||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function he(e){if(p(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=_(r)?ye(r):he(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(_(e)||y(e))return e}const ge=/;(?![^(]*\))/g,_e=/:([^]+)/,ve=/\/\*[^]*?\*\//g;function ye(e){let t={};return e.replace(ve,``).split(ge).forEach(e=>{if(e){let n=e.split(_e);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function be(e){let t=``;if(_(e))t=e;else if(p(e))for(let n=0;n<e.length;n++){let r=be(e[n]);r&&(t+=r+` `)}else if(y(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}const xe=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,Se=n(xe),Ce=n(xe+`,async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected`);function we(e){return!!e||e===``}const Te=e=>!!(e&&e.__v_isRef===!0),Ee=e=>_(e)?e:e==null?``:p(e)||y(e)&&(e.toString===ee||!g(e.toString))?Te(e)?Ee(e.value):JSON.stringify(e,De,2):String(e),De=(e,t)=>Te(t)?De(e,t.value):m(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Oe(t,r)+` =>`]=n,e),{})}:h(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Oe(e))}:v(t)?Oe(t):y(t)&&!p(t)&&!te(t)?String(t):t,Oe=(e,t=``)=>{var n;return v(e)?`Symbol(${(n=e.description)??t})`:e};function ke(e,...t){console.warn(`[Vue warn] ${e}`,...t)}let Ae;var je=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ae,!e&&Ae&&(this.index=(Ae.scopes||=[]).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){let t=Ae;try{return Ae=this,e()}finally{Ae=t}}}on(){++this._on===1&&(this.prevScope=Ae,Ae=this)}off(){this._on>0&&--this._on===0&&(Ae=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Me(e){return new je(e)}function Ne(){return Ae}function Pe(e,t=!1){Ae&&Ae.cleanups.push(e)}let T;const Fe=new WeakSet;var Ie=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ae&&Ae.active&&Ae.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Fe.has(this)&&(Fe.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Be(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,$e(this),Ue(this);let e=T,t=Ye;T=this,Ye=!0;try{return this.fn()}finally{We(this),T=e,Ye=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)qe(e);this.deps=this.depsTail=void 0,$e(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Fe.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ge(this)&&this.run()}get dirty(){return Ge(this)}};let Le=0,Re,ze;function Be(e,t=!1){if(e.flags|=8,t){e.next=ze,ze=e;return}e.next=Re,Re=e}function Ve(){Le++}function He(){if(--Le>0)return;if(ze){let e=ze;for(ze=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Re;){let t=Re;for(Re=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Ue(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function We(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),qe(r),Je(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ge(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ke(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ke(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===et)||(e.globalVersion=et,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ge(e))))return;e.flags|=2;let t=e.dep,n=T,r=Ye;T=e,Ye=!0;try{Ue(e);let n=e.fn(e._value);(t.version===0||w(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{T=n,Ye=r,We(e),e.flags&=-3}}function qe(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)qe(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Je(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ye=!0;const Xe=[];function Ze(){Xe.push(Ye),Ye=!1}function Qe(){let e=Xe.pop();Ye=e===void 0?!0:e}function $e(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=T;T=void 0;try{t()}finally{T=e}}}let et=0;var tt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},nt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!T||!Ye||T===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==T)t=this.activeLink=new tt(T,this),T.deps?(t.prevDep=T.depsTail,T.depsTail.nextDep=t,T.depsTail=t):T.deps=T.depsTail=t,rt(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=T.depsTail,t.nextDep=void 0,T.depsTail.nextDep=t,T.depsTail=t,T.deps===t&&(T.deps=e)}return t}trigger(e){this.version++,et++,this.notify(e)}notify(e){Ve();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{He()}}};function rt(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)rt(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const it=new WeakMap,at=Symbol(``),ot=Symbol(``),st=Symbol(``);function ct(e,t,n){if(Ye&&T){let t=it.get(e);t||it.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new nt),r.map=t,r.key=n),r.track()}}function lt(e,t,n,r,i,a){let o=it.get(e);if(!o){et++;return}let s=e=>{e&&e.trigger()};if(Ve(),t===`clear`)o.forEach(s);else{let i=p(e),a=i&&C(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===st||!v(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(st)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(at)),m(e)&&s(o.get(ot)));break;case`delete`:i||(s(o.get(at)),m(e)&&s(o.get(ot)));break;case`set`:m(e)&&s(o.get(at));break}}He()}function ut(e,t){let n=it.get(e);return n&&n.get(t)}function dt(e){let t=E(e);return t===e?t:(ct(t,`iterate`,st),Xt(e)?t:t.map($t))}function ft(e){return ct(e=E(e),`iterate`,st),e}const pt={__proto__:null,[Symbol.iterator](){return mt(this,Symbol.iterator,$t)},concat(...e){return dt(this).concat(...e.map(e=>p(e)?dt(e):e))},entries(){return mt(this,`entries`,e=>(e[1]=$t(e[1]),e))},every(e,t){return gt(this,`every`,e,t,void 0,arguments)},filter(e,t){return gt(this,`filter`,e,t,e=>e.map($t),arguments)},find(e,t){return gt(this,`find`,e,t,$t,arguments)},findIndex(e,t){return gt(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return gt(this,`findLast`,e,t,$t,arguments)},findLastIndex(e,t){return gt(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return gt(this,`forEach`,e,t,void 0,arguments)},includes(...e){return vt(this,`includes`,e)},indexOf(...e){return vt(this,`indexOf`,e)},join(e){return dt(this).join(e)},lastIndexOf(...e){return vt(this,`lastIndexOf`,e)},map(e,t){return gt(this,`map`,e,t,void 0,arguments)},pop(){return yt(this,`pop`)},push(...e){return yt(this,`push`,e)},reduce(e,...t){return _t(this,`reduce`,e,t)},reduceRight(e,...t){return _t(this,`reduceRight`,e,t)},shift(){return yt(this,`shift`)},some(e,t){return gt(this,`some`,e,t,void 0,arguments)},splice(...e){return yt(this,`splice`,e)},toReversed(){return dt(this).toReversed()},toSorted(e){return dt(this).toSorted(e)},toSpliced(...e){return dt(this).toSpliced(...e)},unshift(...e){return yt(this,`unshift`,e)},values(){return mt(this,`values`,$t)}};function mt(e,t,n){let r=ft(e),i=r[t]();return r!==e&&!Xt(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.value&&=n(e.value),e}),i}const ht=Array.prototype;function gt(e,t,n,r,i,a){let o=ft(e),s=o!==e&&!Xt(e),c=o[t];if(c!==ht[t]){let t=c.apply(e,a);return s?$t(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,$t(t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function _t(e,t,n,r){let i=ft(e),a=n;return i!==e&&(Xt(e)?n.length>3&&(a=function(t,r,i){return n.call(this,t,r,i,e)}):a=function(t,r,i){return n.call(this,t,$t(r),i,e)}),i[t](a,...r)}function vt(e,t,n){let r=E(e);ct(r,`iterate`,st);let i=r[t](...n);return(i===-1||i===!1)&&Zt(n[0])?(n[0]=E(n[0]),r[t](...n)):i}function yt(e,t,n=[]){Ze(),Ve();let r=E(e)[t].apply(e,n);return He(),Qe(),r}const bt=n(`__proto__,__v_isRef,__isVue`),xt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(v));function St(e){v(e)||(e=String(e));let t=E(this);return ct(t,`has`,e),t.hasOwnProperty(e)}var Ct=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Vt:Bt:i?zt:Rt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=p(e);if(!r){let e;if(a&&(e=pt[t]))return e;if(t===`hasOwnProperty`)return St}let o=Reflect.get(e,t,D(e)?e:n);return(v(t)?xt.has(t):bt(t))||(r||ct(e,`get`,t),i)?o:D(o)?a&&C(t)?o:o.value:y(o)?r?Kt(o):Wt(o):o}},wt=class extends Ct{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t];if(!this._isShallow){let t=Yt(i);if(!Xt(n)&&!Yt(n)&&(i=E(i),n=E(n)),!p(e)&&D(i)&&!D(n))return t?!1:(i.value=n,!0)}let a=p(e)&&C(t)?Number(t)<e.length:f(e,t),o=Reflect.set(e,t,n,D(e)?e:r);return e===E(r)&&(a?w(n,i)&&lt(e,`set`,t,n,i):lt(e,`add`,t,n)),o}deleteProperty(e,t){let n=f(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&lt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!v(t)||!xt.has(t))&&ct(e,`has`,t),n}ownKeys(e){return ct(e,`iterate`,p(e)?`length`:at),Reflect.ownKeys(e)}},Tt=class extends Ct{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}};const Et=new wt,Dt=new Tt,Ot=new wt(!0),kt=e=>e,At=e=>Reflect.getPrototypeOf(e);function jt(e,t,n){return function(...r){let i=this.__v_raw,a=E(i),o=m(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?kt:t?en:$t;return!t&&ct(a,`iterate`,c?ot:at),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}},[Symbol.iterator](){return this}}}}function Mt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Nt(e,t){let n={get(n){let r=this.__v_raw,i=E(r),a=E(n);e||(w(n,a)&&ct(i,`get`,n),ct(i,`get`,a));let{has:o}=At(i),s=t?kt:e?en:$t;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&ct(E(t),`iterate`,at),Reflect.get(t,`size`,t)},has(t){let n=this.__v_raw,r=E(n),i=E(t);return e||(w(t,i)&&ct(r,`has`,t),ct(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=E(a),s=t?kt:e?en:$t;return!e&&ct(o,`iterate`,at),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};l(n,e?{add:Mt(`add`),set:Mt(`set`),delete:Mt(`delete`),clear:Mt(`clear`)}:{add(e){!t&&!Xt(e)&&!Yt(e)&&(e=E(e));let n=E(this),r=At(n),i=r.has.call(n,e);return i||(n.add(e),lt(n,`add`,e,e)),this},set(e,n){!t&&!Xt(n)&&!Yt(n)&&(n=E(n));let r=E(this),{has:i,get:a}=At(r),o=i.call(r,e);o||(e=E(e),o=i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?w(n,s)&&lt(r,`set`,e,n,s):lt(r,`add`,e,n),this},delete(e){let t=E(this),{has:n,get:r}=At(t),i=n.call(t,e);i||(e=E(e),i=n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&lt(t,`delete`,e,void 0,a),o},clear(){let e=E(this),t=e.size!==0,n,r=e.clear();return t&&lt(e,`clear`,void 0,void 0,n),r}});let r=[`keys`,`values`,`entries`,Symbol.iterator];return r.forEach(r=>{n[r]=jt(r,e,t)}),n}function Pt(e,t){let n=Nt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(f(n,r)&&r in t?n:t,r,i)}const Ft={get:Pt(!1,!1)},It={get:Pt(!1,!0)},Lt={get:Pt(!0,!1)},Rt=new WeakMap,zt=new WeakMap,Bt=new WeakMap,Vt=new WeakMap;function Ht(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Ut(e){return e.__v_skip||!Object.isExtensible(e)?0:Ht(S(e))}function Wt(e){return Yt(e)?e:qt(e,!1,Et,Ft,Rt)}function Gt(e){return qt(e,!1,Ot,It,zt)}function Kt(e){return qt(e,!0,Dt,Lt,Bt)}function qt(e,t,n,r,i){if(!y(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let a=Ut(e);if(a===0)return e;let o=i.get(e);if(o)return o;let s=new Proxy(e,a===2?r:n);return i.set(e,s),s}function Jt(e){return Yt(e)?Jt(e.__v_raw):!!(e&&e.__v_isReactive)}function Yt(e){return!!(e&&e.__v_isReadonly)}function Xt(e){return!!(e&&e.__v_isShallow)}function Zt(e){return e?!!e.__v_raw:!1}function E(e){let t=e&&e.__v_raw;return t?E(t):e}function Qt(e){return!f(e,`__v_skip`)&&Object.isExtensible(e)&&de(e,`__v_skip`,!0),e}const $t=e=>y(e)?Wt(e):e,en=e=>y(e)?Kt(e):e;function D(e){return e?e.__v_isRef===!0:!1}function tn(e){return rn(e,!1)}function nn(e){return rn(e,!0)}function rn(e,t){return D(e)?e:new an(e,t)}var an=class{constructor(e,t){this.dep=new nt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:E(e),this._value=t?e:$t(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Xt(e)||Yt(e);e=n?e:E(e),w(e,t)&&(this._rawValue=e,this._value=n?e:$t(e),this.dep.trigger())}};function O(e){return D(e)?e.value:e}function on(e){return g(e)?e():O(e)}const sn={get:(e,t,n)=>t===`__v_raw`?e:O(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return D(i)&&!D(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function cn(e){return Jt(e)?e:new Proxy(e,sn)}var ln=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new nt,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function un(e){return new ln(e)}function dn(e){let t=p(e)?Array(e.length):{};for(let n in e)t[n]=pn(e,n);return t}var fn=class{constructor(e,t,n){this._object=e,this._key=t,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0}get value(){let e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return ut(E(this._object),this._key)}};function pn(e,t,n){let r=e[t];return D(r)?r:new fn(e,t,n)}var mn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new nt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=et-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&T!==this)return Be(this,!0),!0}get value(){let e=this.dep.track();return Ke(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function hn(e,t,n=!1){let r,i;g(e)?r=e:(r=e.get,i=e.set);let a=new mn(r,i,n);return a}const gn={},_n=new WeakMap;let vn;function yn(e,t=!1,n=vn){if(n){let t=_n.get(n);t||_n.set(n,t=[]),t.push(e)}}function bn(e,t,n=r){let{immediate:i,deep:o,once:s,scheduler:c,augmentJob:l,call:d}=n,f=e=>{(n.onWarn||ke)(`Invalid watch source: `,e,`A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`)},m=e=>o?e:Xt(e)||o===!1||o===0?xn(e,1):xn(e),h,_,v,y,b=!1,ee=!1;if(D(e)?(_=()=>e.value,b=Xt(e)):Jt(e)?(_=()=>m(e),b=!0):p(e)?(ee=!0,b=e.some(e=>Jt(e)||Xt(e)),_=()=>e.map(e=>{if(D(e))return e.value;if(Jt(e))return m(e);if(g(e))return d?d(e,2):e()})):_=g(e)?t?d?()=>d(e,2):e:()=>{if(v){Ze();try{v()}finally{Qe()}}let t=vn;vn=h;try{return d?d(e,3,[y]):e(y)}finally{vn=t}}:a,t&&o){let e=_,t=o===!0?1/0:o;_=()=>xn(e(),t)}let x=Ne(),S=()=>{h.stop(),x&&x.active&&u(x.effects,h)};if(s&&t){let e=t;t=(...t)=>{e(...t),S()}}let te=ee?Array(e.length).fill(gn):gn,C=e=>{if(!(!(h.flags&1)||!h.dirty&&!e))if(t){let e=h.run();if(o||b||(ee?e.some((e,t)=>w(e,te[t])):w(e,te))){v&&v();let n=vn;vn=h;try{let n=[e,te===gn?void 0:ee&&te[0]===gn?[]:te,y];te=e,d?d(t,3,n):t(...n)}finally{vn=n}}}else h.run()};return l&&l(C),h=new Ie(_),h.scheduler=c?()=>c(C,!1):C,y=e=>yn(e,!1,h),v=h.onStop=()=>{let e=_n.get(h);if(e){if(d)d(e,4);else for(let t of e)t();_n.delete(h)}},t?i?C(!0):te=h.run():c?c(C.bind(null,!0),!0):h.run(),S.pause=h.pause.bind(h),S.resume=h.resume.bind(h),S.stop=S,S}function xn(e,t=1/0,n){if(t<=0||!y(e)||e.__v_skip||(n||=new Set,n.has(e)))return e;if(n.add(e),t--,D(e))xn(e.value,t,n);else if(p(e))for(let r=0;r<e.length;r++)xn(e[r],t,n);else if(h(e)||m(e))e.forEach(e=>{xn(e,t,n)});else if(te(e)){for(let r in e)xn(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&xn(e[r],t,n)}return e}function Sn(e,t,n,r){try{return r?e(...r):e()}catch(e){wn(e,t,n)}}function Cn(e,t,n,r){if(g(e)){let i=Sn(e,t,n,r);return i&&b(i)&&i.catch(e=>{wn(e,t,n)}),i}if(p(e)){let i=[];for(let a=0;a<e.length;a++)i.push(Cn(e[a],t,n,r));return i}}function wn(e,t,n,i=!0){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||r;if(t){let r=t.parent,i=t.proxy,a=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,a)===!1)return}r=r.parent}if(o){Ze(),Sn(o,null,10,[e,i,a]),Qe();return}}Tn(e,n,a,i,s)}function Tn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}const En=[];let Dn=-1;const On=[];let kn=null,An=0;const jn=Promise.resolve();let Mn=null;function Nn(e){let t=Mn||jn;return e?t.then(this?e.bind(this):e):t}function Pn(e){let t=Dn+1,n=En.length;for(;t<n;){let r=t+n>>>1,i=En[r],a=Bn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function Fn(e){if(!(e.flags&1)){let t=Bn(e),n=En[En.length-1];!n||!(e.flags&2)&&t>=Bn(n)?En.push(e):En.splice(Pn(t),0,e),e.flags|=1,In()}}function In(){Mn||=jn.then(Vn)}function Ln(e){p(e)?On.push(...e):kn&&e.id===-1?kn.splice(An+1,0,e):e.flags&1||(On.push(e),e.flags|=1),In()}function Rn(e,t,n=Dn+1){for(;n<En.length;n++){let t=En[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;En.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function zn(e){if(On.length){let e=[...new Set(On)].sort((e,t)=>Bn(e)-Bn(t));if(On.length=0,kn){kn.push(...e);return}for(kn=e,An=0;An<kn.length;An++){let e=kn[An];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}kn=null,An=0}}const Bn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Vn(e){let t=a;try{for(Dn=0;Dn<En.length;Dn++){let e=En[Dn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Sn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Dn<En.length;Dn++){let e=En[Dn];e&&(e.flags&=-2)}Dn=-1,En.length=0,zn(e),Mn=null,(En.length||On.length)&&Vn(e)}}let k=null,Hn=null;function Un(e){let t=k;return k=e,Hn=e&&e.type.__scopeId||null,t}function A(e,t=k,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&$i(-1);let i=Un(t),a;try{a=e(...n)}finally{Un(i),r._d&&$i(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Wn(e,t){if(k===null)return e;let n=Ia(k),i=e.dirs||=[];for(let e=0;e<t.length;e++){let[a,o,s,c=r]=t[e];a&&(g(a)&&(a={mounted:a,updated:a}),a.deep&&xn(o),i.push({dir:a,instance:n,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Gn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(Ze(),Cn(c,n,8,[e.el,s,e,t]),Qe())}}const Kn=Symbol(`_vte`),qn=e=>e.__isTeleport,Jn=Symbol(`_leaveCb`),Yn=Symbol(`_enterCb`);function Xn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Xn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}
/*! #__NO_SIDE_EFFECTS__ */
function Zn(e,t){return g(e)?(()=>l({name:e.name},t,{setup:e}))():e}function Qn(e){e.ids=[e.ids[0]+ e.ids[2]+++`-`,0,0]}function $n(e,t,n,i,a=!1){if(p(e)){e.forEach((e,r)=>$n(e,t&&(p(t)?t[r]:t),n,i,a));return}if(nr(i)&&!a){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&$n(e,t,n,i.component.subTree);return}let o=i.shapeFlag&4?Ia(i.component):i.el,s=a?null:o,{i:c,r:l}=e,d=t&&t.r,m=c.refs===r?c.refs={}:c.refs,h=c.setupState,v=E(h),y=h===r?()=>!1:e=>f(v,e);if(d!=null&&d!==l&&(_(d)?(m[d]=null,y(d)&&(h[d]=null)):D(d)&&(d.value=null)),g(l))Sn(l,c,12,[s,m]);else{let t=_(l),r=D(l);if(t||r){let i=()=>{if(e.f){let n=t?y(l)?h[l]:m[l]:l.value;a?p(n)&&u(n,o):p(n)?n.includes(o)||n.push(o):t?(m[l]=[o],y(l)&&(h[l]=m[l])):(l.value=[o],e.k&&(m[e.k]=l.value))}else t?(m[l]=s,y(l)&&(h[l]=s)):r&&(l.value=s,e.k&&(m[e.k]=s))};s?(i.id=-1,mi(i,n)):i()}}}const er=me().requestIdleCallback||(e=>setTimeout(e,1)),tr=me().cancelIdleCallback||(e=>clearTimeout(e)),nr=e=>!!e.type.__asyncLoader,rr=e=>e.type.__isKeepAlive;function ir(e,t){or(e,`a`,t)}function ar(e,t){or(e,`da`,t)}function or(e,t,n=ba){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(cr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)rr(e.parent.vnode)&&sr(r,t,n,e),e=e.parent}}function sr(e,t,n,r){let i=cr(t,e,r,!0);hr(()=>{u(r[t],i)},n)}function cr(e,t,n=ba,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Ze();let i=wa(n),a=Cn(t,n,e,r);return i(),Qe(),a};return r?i.unshift(a):i.push(a),a}}const lr=e=>(t,n=ba)=>{(!Da||e===`sp`)&&cr(e,(...e)=>t(...e),n)},ur=lr(`bm`),dr=lr(`m`),fr=lr(`bu`),pr=lr(`u`),mr=lr(`bum`),hr=lr(`um`),gr=lr(`sp`),_r=lr(`rtg`),vr=lr(`rtc`);function yr(e,t=ba){cr(`ec`,e,t)}const br=Symbol.for(`v-ndc`);function j(e,t,n={},r,i){if(k.ce||k.parent&&nr(k.parent)&&k.parent.ce)return t!==`default`&&(n.name=t),Xi(),na(Wi,null,[N(`slot`,n,r&&r())],64);let a=e[t];a&&a._c&&(a._d=!1),Xi();let o=a&&xr(a(n)),s=n.key||o&&o.key,c=na(Wi,{key:(s&&!v(s)?s:`_${t}`)+(!o&&r?`_fb`:``)},o||(r?r():[]),o&&e._===1?64:-2);return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),a&&a._c&&(a._d=!0),c}function xr(e){return e.some(e=>ra(e)?!(e.type===Ki||e.type===Wi&&!xr(e.children)):!0)?e:null}const Sr=e=>e?Ea(e)?Ia(e):Sr(e.parent):null,Cr=l(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Sr(e.parent),$root:e=>Sr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Mr(e),$forceUpdate:e=>e.f||=()=>{Fn(e.update)},$nextTick:e=>e.n||=Nn.bind(e.proxy),$watch:e=>ki.bind(e)}),wr=(e,t)=>e!==r&&!e.__isScriptSetup&&f(e,t),Tr={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e,u;if(t[0]!==`$`){let c=s[t];if(c!==void 0)switch(c){case 1:return i[t];case 2:return a[t];case 4:return n[t];case 3:return o[t]}else if(wr(i,t))return s[t]=1,i[t];else if(a!==r&&f(a,t))return s[t]=2,a[t];else if((u=e.propsOptions[0])&&f(u,t))return s[t]=3,o[t];else if(n!==r&&f(n,t))return s[t]=4,n[t];else Dr&&(s[t]=0)}let d=Cr[t],p,m;if(d)return t===`$attrs`&&ct(e.attrs,`get`,``),d(e);if((p=c.__cssModules)&&(p=p[t]))return p;if(n!==r&&f(n,t))return s[t]=4,n[t];if(m=l.config.globalProperties,f(m,t))return m[t]},set({_:e},t,n){let{data:i,setupState:a,ctx:o}=e;return wr(a,t)?(a[t]=n,!0):i!==r&&f(i,t)?(i[t]=n,!0):f(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:a,propsOptions:o}},s){let c;return!!n[s]||e!==r&&f(e,s)||wr(t,s)||(c=o[0])&&f(c,s)||f(i,s)||f(Cr,s)||f(a.config.globalProperties,s)},defineProperty(e,t,n){return n.get==null?f(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Er(e){return p(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}let Dr=!0;function Or(e){let t=Mr(e),n=e.proxy,r=e.ctx;Dr=!1,t.beforeCreate&&Ar(t.beforeCreate,e,`bc`);let{data:i,computed:o,methods:s,watch:c,provide:l,inject:u,created:d,beforeMount:f,mounted:m,beforeUpdate:h,updated:_,activated:v,deactivated:b,beforeDestroy:ee,beforeUnmount:x,destroyed:S,unmounted:te,render:C,renderTracked:ne,renderTriggered:re,errorCaptured:ie,serverPrefetch:ae,expose:oe,inheritAttrs:se,components:ce,directives:le,filters:w}=t,ue=null;if(u&&kr(u,r,ue),s)for(let e in s){let t=s[e];g(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);y(t)&&(e.data=Wt(t))}if(Dr=!0,o)for(let e in o){let t=o[e],i=g(t)?t.bind(n,n):g(t.get)?t.get.bind(n,n):a,s=!g(t)&&g(t.set)?t.set.bind(n):a,c=Ra({get:i,set:s});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>c.value,set:e=>c.value=e})}if(c)for(let e in c)jr(c[e],r,n,e);if(l){let e=g(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Kr(t,e[t])})}d&&Ar(d,e,`c`);function de(e,t){p(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(de(ur,f),de(dr,m),de(fr,h),de(pr,_),de(ir,v),de(ar,b),de(yr,ie),de(vr,ne),de(_r,re),de(mr,x),de(hr,te),de(gr,ae),p(oe))if(oe.length){let t=e.exposed||={};oe.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t})})}else e.exposed||={};C&&e.render===a&&(e.render=C),se!=null&&(e.inheritAttrs=se),ce&&(e.components=ce),le&&(e.directives=le),ae&&Qn(e)}function kr(e,t,n=a){for(let n in p(e)&&(e=Lr(e)),e){let r=e[n],i;i=y(r)?`default`in r?qr(r.from||n,r.default,!0):qr(r.from||n):qr(r),D(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Ar(e,t,n){Cn(p(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function jr(e,t,n,r){let i=r.includes(`.`)?Ai(n,r):()=>n[r];if(_(e)){let n=t[e];g(n)&&Di(i,n)}else if(g(e))Di(i,e.bind(n));else if(y(e))if(p(e))e.forEach(e=>jr(e,t,n,r));else{let r=g(e.handler)?e.handler.bind(n):t[e.handler];g(r)&&Di(i,r,e)}}function Mr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Nr(c,e,o,!0)),Nr(c,t,o)),y(t)&&a.set(t,c),c}function Nr(e,t,n,r=!1){let{mixins:i,extends:a}=t;for(let o in a&&Nr(e,a,n,!0),i&&i.forEach(t=>Nr(e,t,n,!0)),t)if(!(r&&o===`expose`)){let r=Pr[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const Pr={data:Fr,props:Br,emits:Br,methods:zr,computed:zr,beforeCreate:Rr,created:Rr,beforeMount:Rr,mounted:Rr,beforeUpdate:Rr,updated:Rr,beforeDestroy:Rr,beforeUnmount:Rr,destroyed:Rr,unmounted:Rr,activated:Rr,deactivated:Rr,errorCaptured:Rr,serverPrefetch:Rr,components:zr,directives:zr,watch:Vr,provide:Fr,inject:Ir};function Fr(e,t){return t?e?function(){return l(g(e)?e.call(this,this):e,g(t)?t.call(this,this):t)}:t:e}function Ir(e,t){return zr(Lr(e),Lr(t))}function Lr(e){if(p(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Rr(e,t){return e?[...new Set([].concat(e,t))]:t}function zr(e,t){return e?l(Object.create(null),e,t):t}function Br(e,t){return e?p(e)&&p(t)?[...new Set([...e,...t])]:l(Object.create(null),Er(e),Er(t??{})):t}function Vr(e,t){if(!e)return t;if(!t)return e;let n=l(Object.create(null),e);for(let r in t)n[r]=Rr(e[r],t[r]);return n}function Hr(){return{app:null,config:{isNativeTag:o,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ur=0;function Wr(e,t){return function(n,r=null){g(n)||(n=l({},n)),r!=null&&!y(r)&&(r=null);let i=Hr(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:Ur++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ba,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&g(e.install)?(a.add(e),e.install(c,...t)):g(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||N(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Ia(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(Cn(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=Gr;Gr=c;try{return e()}finally{Gr=t}}};return c}}let Gr=null;function Kr(e,t){if(ba){let n=ba.provides,r=ba.parent&&ba.parent.provides;r===n&&(n=ba.provides=Object.create(r)),n[e]=t}}function qr(e,t,n=!1){let r=ba||k;if(r||Gr){let i=Gr?Gr._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&g(t)?t.call(r&&r.proxy):t}}function Jr(){return!!(ba||k||Gr)}const Yr={},Xr=()=>Object.create(Yr),Zr=e=>Object.getPrototypeOf(e)===Yr;function Qr(e,t,n,r=!1){let i={},a=Xr();for(let n in e.propsDefaults=Object.create(null),ei(e,t,i,a),e.propsOptions[0])n in i||(i[n]=void 0);n?e.props=r?i:Gt(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function $r(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=E(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Fi(e.emitsOptions,o))continue;let u=t[o];if(c)if(f(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=ae(o);i[t]=ti(c,s,t,u,e,!1)}else u!==a[o]&&(a[o]=u,l=!0)}}}else{ei(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!f(t,a)&&((r=se(a))===a||!f(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=ti(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!f(t,e))&&(delete a[e],l=!0)}l&&lt(e.attrs,`set`,``)}function ei(e,t,n,i){let[a,o]=e.propsOptions,s=!1,c;if(t)for(let r in t){if(ne(r))continue;let l=t[r],u;a&&f(a,u=ae(r))?!o||!o.includes(u)?n[u]=l:(c||={})[u]=l:Fi(e.emitsOptions,r)||(!(r in i)||l!==i[r])&&(i[r]=l,s=!0)}if(o){let t=E(n),i=c||r;for(let r=0;r<o.length;r++){let s=o[r];n[s]=ti(a,t,s,i[s],e,!f(i,s))}}return s}function ti(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=f(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&g(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=wa(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===se(n))&&(r=!0))}return r}const ni=new WeakMap;function ri(e,t,n=!1){let a=n?ni:t.propsCache,o=a.get(e);if(o)return o;let s=e.props,c={},u=[],d=!1;if(!g(e)){let r=e=>{d=!0;let[n,r]=ri(e,t,!0);l(c,n),r&&u.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!s&&!d)return y(e)&&a.set(e,i),i;if(p(s))for(let e=0;e<s.length;e++){let t=ae(s[e]);ii(t)&&(c[t]=r)}else if(s)for(let e in s){let t=ae(e);if(ii(t)){let n=s[e],r=c[t]=p(n)||g(n)?{type:n}:l({},n),i=r.type,a=!1,o=!0;if(p(i))for(let e=0;e<i.length;++e){let t=i[e],n=g(t)&&t.name;if(n===`Boolean`){a=!0;break}else n===`String`&&(o=!1)}else a=g(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||f(r,`default`))&&u.push(t)}}let m=[c,u];return y(e)&&a.set(e,m),m}function ii(e){return e[0]!==`$`&&!ne(e)}const ai=e=>e[0]===`_`||e===`$stable`,oi=e=>p(e)?e.map(fa):[fa(e)],si=(e,t,n)=>{if(t._n)return t;let r=A((...e)=>oi(t(...e)),n);return r._c=!1,r},ci=(e,t,n)=>{let r=e._ctx;for(let n in e){if(ai(n))continue;let i=e[n];if(g(i))t[n]=si(n,i,r);else if(i!=null){let e=oi(i);t[n]=()=>e}}},li=(e,t)=>{let n=oi(t);e.slots.default=()=>n},ui=(e,t,n)=>{for(let r in t)(n||!ai(r))&&(e[r]=t[r])},di=(e,t,n)=>{let r=e.slots=Xr();if(e.vnode.shapeFlag&32){let e=t._;e?(ui(r,t,n),n&&de(r,`_`,e,!0)):ci(t,r)}else t&&li(e,t)},fi=(e,t,n)=>{let{vnode:i,slots:a}=e,o=!0,s=r;if(i.shapeFlag&32){let e=t._;e?n&&e===1?o=!1:ui(a,t,n):(o=!t.$stable,ci(t,a)),s=t}else t&&(li(e,t),s={default:1});if(o)for(let e in a)!ai(e)&&s[e]==null&&delete a[e]};function pi(){let e=[]}const mi=Ui;function hi(e){return gi(e)}function gi(e,t){pi();let n=me();n.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:m,parentNode:h,nextSibling:g,setScopeId:_=a,insertStaticContent:v}=e,y=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!ia(e,t)&&(r=Ee(e),xe(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case Gi:b(e,t,n,r);break;case Ki:ee(e,t,n,r);break;case qi:e??x(t,n,r,o);break;case Wi:w(e,t,n,r,i,a,o,s,c);break;default:d&1?re(e,t,n,r,i,a,o,s,c):d&6?de(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,ke)}u!=null&&i&&$n(u,e&&e.ref,a,t||e,!t)},b=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},ee=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=v(e.children,t,n,r,e.el,e.anchor)},S=(e,t,n,r)=>{if(t.children!==e.children){let i=g(e.anchor);C(e),[t.el,t.anchor]=v(t.children,n,i,r)}else t.el=e.el,t.anchor=e.anchor},te=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=g(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=g(e),s(e),e=n;s(t)},re=(e,t,n,r,i,a,o,s,c)=>{t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null?ie(t,n,r,i,a,o,s,c):se(e,t,i,a,o,s,c)},ie=(e,t,n,r,i,a,s,u)=>{let d,f,{props:p,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,p&&p.is,p),h&8?m(d,e.children):h&16&&oe(e.children,d,null,r,i,_i(e,a),s,u),_&&Gn(e,null,r,`created`),ae(d,e,e.scopeId,s,r),p){for(let e in p)e!==`value`&&!ne(e)&&c(d,e,null,p[e],a,r);`value`in p&&c(d,`value`,null,p.value,a),(f=p.onVnodeBeforeMount)&&ga(f,r,e)}_&&Gn(e,null,r,`beforeMount`);let v=yi(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=p&&p.onVnodeMounted)||v||_)&&mi(()=>{f&&ga(f,r,e),v&&g.enter(d),_&&Gn(e,null,r,`mounted`)},i)},ae=(e,t,n,r,i)=>{if(n&&_(e,n),r)for(let t=0;t<r.length;t++)_(e,r[t]);if(i){let n=i.subTree;if(t===n||Hi(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ae(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},oe=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?pa(e[l]):fa(e[l]);y(null,c,t,n,r,i,a,o,s)}},se=(e,t,n,i,a,o,s)=>{let l=t.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=t;u|=e.patchFlag&16;let p=e.props||r,h=t.props||r,g;if(n&&vi(n,!1),(g=h.onVnodeBeforeUpdate)&&ga(g,n,t,e),f&&Gn(t,e,n,`beforeUpdate`),n&&vi(n,!0),(p.innerHTML&&h.innerHTML==null||p.textContent&&h.textContent==null)&&m(l,``),d?ce(e.dynamicChildren,d,l,n,i,_i(t,a),o):s||_e(e,t,l,null,n,i,_i(t,a),o,!1),u>0){if(u&16)le(l,p,h,n,a);else if(u&2&&p.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,p.style,h.style,a),u&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],i=p[r],o=h[r];(o!==i||r===`value`)&&c(l,r,i,o,a,n)}}u&1&&e.children!==t.children&&m(l,t.children)}else !s&&d==null&&le(l,p,h,n,a);((g=h.onVnodeUpdated)||f)&&mi(()=>{g&&ga(g,n,t,e),f&&Gn(t,e,n,`updated`)},i)},ce=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el&&(c.type===Wi||!ia(c,l)||c.shapeFlag&198)?h(c.el):n;y(c,l,u,null,r,i,a,o,!0)}},le=(e,t,n,i,a)=>{if(t!==n){if(t!==r)for(let r in t)!ne(r)&&!(r in n)&&c(e,r,t[r],null,a,i);for(let r in n){if(ne(r))continue;let o=n[r],s=t[r];o!==s&&r!==`value`&&c(e,r,s,o,a,i)}`value`in n&&c(e,`value`,t.value,n.value,a)}},w=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),oe(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren?(ce(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&bi(e,t,!0)):_e(e,t,n,f,i,a,s,c,l)},de=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):fe(t,n,r,i,a,o,c):pe(e,t,c)},fe=(e,t,n,r,i,a,o)=>{let s=e.component=ya(e,r,i);if(rr(e)&&(s.ctx.renderer=ke),Oa(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,he,o),!e.el){let e=s.subTree=N(Ki);ee(null,e,t,n)}}else he(s,e,t,n,i,a,o)},pe=(e,t,n)=>{let r=t.component=e.component;if(zi(e,t,n))if(r.asyncDep&&!r.asyncResolved){ge(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},he=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:c,vnode:l}=e;{let n=Si(e);if(n){t&&(t.el=l.el,ge(e,t,o)),n.asyncDep.then(()=>{e.isUnmounted||s()});return}}let u=t,d;vi(e,!1),t?(t.el=l.el,ge(e,t,o)):t=l,n&&ue(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&ga(d,c,t,l),vi(e,!0);let f=Ii(e),p=e.subTree;e.subTree=f,y(p,f,h(p.el),Ee(p),e,i,a),t.el=f.el,u===null&&Vi(e,f.el),r&&mi(r,i),(d=t.props&&t.props.onVnodeUpdated)&&mi(()=>ga(d,c,t,l),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=nr(t);if(vi(e,!1),l&&ue(l),!m&&(o=c&&c.onVnodeBeforeMount)&&ga(o,d,t),vi(e,!0),s&&je){let t=()=>{e.subTree=Ii(e),je(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._injectChildStyle(p);let o=e.subTree=Ii(e);y(null,o,n,r,e,i,a),t.el=o.el}if(u&&mi(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;mi(()=>ga(o,d,e),i)}(t.shapeFlag&256||d&&nr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&mi(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Ie(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>Fn(u),vi(e,!0),l()},ge=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,$r(e,t.props,r,n),fi(e,t.children,n),Ze(),Rn(e),Qe()},_e=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:p}=t;if(f>0){if(f&128){ye(l,d,n,r,i,a,o,s,c);return}else if(f&256){ve(l,d,n,r,i,a,o,s,c);return}}p&8?(u&16&&Te(l,i,a),d!==l&&m(n,d)):u&16?p&16?ye(l,d,n,r,i,a,o,s,c):Te(l,i,a,!0):(u&8&&m(n,``),p&16&&oe(d,n,r,i,a,o,s,c))},ve=(e,t,n,r,a,o,s,c,l)=>{e||=i,t||=i;let u=e.length,d=t.length,f=Math.min(u,d),p;for(p=0;p<f;p++){let r=t[p]=l?pa(t[p]):fa(t[p]);y(e[p],r,n,null,a,o,s,c,l)}u>d?Te(e,a,o,!0,!1,f):oe(t,n,r,a,o,s,c,l,f)},ye=(e,t,n,r,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let r=e[u],i=t[u]=l?pa(t[u]):fa(t[u]);if(ia(r,i))y(r,i,n,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let r=e[f],i=t[p]=l?pa(t[p]):fa(t[p]);if(ia(r,i))y(r,i,n,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,i=e<d?t[e].el:r;for(;u<=p;)y(null,t[u]=l?pa(t[u]):fa(t[u]),n,i,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)xe(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?pa(t[u]):fa(t[u]);e.key!=null&&g.set(e.key,u)}let _,v=0,b=p-h+1,ee=!1,x=0,S=Array(b);for(u=0;u<b;u++)S[u]=0;for(u=m;u<=f;u++){let r=e[u];if(v>=b){xe(r,a,o,!0);continue}let i;if(r.key!=null)i=g.get(r.key);else for(_=h;_<=p;_++)if(S[_-h]===0&&ia(r,t[_])){i=_;break}i===void 0?xe(r,a,o,!0):(S[i-h]=u+1,i>=x?x=i:ee=!0,y(r,t[i],n,null,a,o,s,c,l),v++)}let te=ee?xi(S):i;for(_=te.length-1,u=b-1;u>=0;u--){let e=h+u,i=t[e],f=e+1<d?t[e+1].el:r;S[u]===0?y(null,i,n,f,a,o,s,c,l):ee&&(_<0||u!==te[_]?be(i,n,f,2):_--)}}},be=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){be(e.component.subTree,t,n,r);return}if(d&128){e.suspense.move(t,n,r);return}if(d&64){c.move(e,t,n,ke);return}if(c===Wi){o(a,t,n);for(let e=0;e<u.length;e++)be(u[e],t,n,r);o(e.anchor,t,n);return}if(c===qi){te(e,t,n);return}let f=r!==2&&d&1&&l;if(f)if(r===0)l.beforeEnter(a),o(a,t,n),mi(()=>l.enter(a),i);else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}else o(a,t,n)},xe=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p}=e;if(d===-2&&(i=!1),s!=null&&(Ze(),$n(s,null,n,e,!0),Qe()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let m=u&1&&f,h=!nr(e),g;if(h&&(g=o&&o.onVnodeBeforeUnmount)&&ga(g,t,e),u&6)we(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}m&&Gn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,ke,r):l&&!l.hasOnce&&(a!==Wi||d>0&&d&64)?Te(l,t,n,!1,!0):(a===Wi&&d&384||!i&&u&16)&&Te(c,t,n),r&&Se(e)}(h&&(g=o&&o.onVnodeUnmounted)||m)&&mi(()=>{g&&ga(g,t,e),m&&Gn(e,null,t,`unmounted`)},n)},Se=e=>{let{type:t,el:n,anchor:r,transition:i}=e;if(t===Wi){Ce(n,r);return}if(t===qi){C(e);return}let a=()=>{s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(e.shapeFlag&1&&i&&!i.persisted){let{leave:t,delayLeave:r}=i,o=()=>t(n,a);r?r(e.el,a,o):o()}else a()},Ce=(e,t)=>{let n;for(;e!==t;)n=g(e),s(e),e=n;s(t)},we=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l,parent:u,slots:{__:d}}=e;Ci(c),Ci(l),r&&ue(r),u&&p(d)&&d.forEach(e=>{u.renderCache[e]=void 0}),i.stop(),a&&(a.flags|=8,xe(o,e,t,n)),s&&mi(s,t),mi(()=>{e.isUnmounted=!0},t),t&&t.pendingBranch&&!t.isUnmounted&&e.asyncDep&&!e.asyncResolved&&e.suspenseId===t.pendingId&&(t.deps--,t.deps===0&&t.resolve())},Te=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)xe(e[o],t,n,r,i)},Ee=e=>{if(e.shapeFlag&6)return Ee(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=g(e.anchor||e.el),n=t&&t[Kn];return n?g(n):t},De=!1,Oe=(e,t,n)=>{e==null?t._vnode&&xe(t._vnode,null,null,!0):y(t._vnode||null,e,t,null,null,null,n),t._vnode=e,De||(De=!0,Rn(),zn(),De=!1)},ke={p:y,um:xe,m:be,r:Se,mt:fe,mc:oe,pc:_e,pbc:ce,n:Ee,o:e},Ae,je;return t&&([Ae,je]=t(ke)),{render:Oe,hydrate:Ae,createApp:Wr(Oe,Ae)}}function _i({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function vi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function yi(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function bi(e,t,n=!1){let r=e.children,i=t.children;if(p(r)&&p(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=pa(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&bi(t,a)),a.type===Gi&&(a.el=t.el),a.type===Ki&&!a.el&&(a.el=t.el)}}function xi(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=t[o];return n}function Si(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Si(t)}function Ci(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}const wi=Symbol.for(`v-scx`),Ti=()=>{{let e=qr(wi);return e}};function Ei(e,t){return Oi(e,null,{flush:`sync`})}function Di(e,t,n){return Oi(e,t,n)}function Oi(e,t,n=r){let{immediate:i,deep:o,flush:s,once:c}=n,u=l({},n),d=t&&i||!t&&s!==`post`,f;if(Da){if(s===`sync`){let e=Ti();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=a,e.resume=a,e.pause=a,e}}let p=ba;u.call=(e,t,n)=>Cn(e,p,t,n);let m=!1;s===`post`?u.scheduler=e=>{mi(e,p&&p.suspense)}:s!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():Fn(e)}),u.augmentJob=e=>{t&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=bn(e,t,u);return Da&&(f?f.push(h):d&&h()),h}function ki(e,t,n){let r=this.proxy,i=_(e)?e.includes(`.`)?Ai(r,e):()=>r[e]:e.bind(r,r),a;g(t)?a=t:(a=t.handler,n=t);let o=wa(this),s=Oi(i,a.bind(r),n);return o(),s}function Ai(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}function ji(e,t,n=r){let i=xa(),a=ae(t),o=se(t),s=Mi(e,a),c=un((s,c)=>{let l,u=r,d;return Ei(()=>{let t=e[a];w(l,t)&&(l=t,c())}),{get(){return s(),n.get?n.get(l):l},set(e){let s=n.set?n.set(e):e;if(!w(s,l)&&!(u!==r&&w(e,u)))return;let f=i.vnode.props;f&&(t in f||a in f||o in f)&&(`onUpdate:${t}`in f||`onUpdate:${a}`in f||`onUpdate:${o}`in f)||(l=e,c()),i.emit(`update:${t}`,s),w(e,s)&&w(e,u)&&!w(s,d)&&c(),u=e,d=s}}});return c[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?s||r:c,done:!1}:{done:!0}}}},c}const Mi=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${ae(t)}Modifiers`]||e[`${se(t)}Modifiers`];function Ni(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||r,a=n,o=t.startsWith(`update:`),s=o&&Mi(i,t.slice(7));s&&(s.trim&&(a=n.map(e=>_(e)?e.trim():e)),s.number&&(a=n.map(fe)));let c,l=i[c=le(t)]||i[c=le(ae(t))];!l&&o&&(l=i[c=le(se(t))]),l&&Cn(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,Cn(u,e,6,a)}}function Pi(e,t,n=!1){let r=t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!g(e)){let r=e=>{let n=Pi(e,t,!0);n&&(s=!0,l(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(y(e)&&r.set(e,null),null):(p(a)?a.forEach(e=>o[e]=null):l(o,a),y(e)&&r.set(e,o),o)}function Fi(e,t){return!e||!s(t)?!1:(t=t.slice(2).replace(/Once$/,``),f(e,t[0].toLowerCase()+t.slice(1))||f(e,se(t))||f(e,t))}function Ii(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Un(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=fa(u.call(t,e,d,f,m,p,h)),y=s}else{let e=t;v=fa(e.length>1?e(f,{attrs:s,slots:o,emit:l}):e(f,null)),y=t.props?s:Li(s)}}catch(t){Ji.length=0,wn(t,e,1),v=N(Ki)}let b=v,ee;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(c)&&(y=Ri(y,a)),b=la(b,y,!1,!0))}return n.dirs&&(b=la(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&Xn(b,n.transition),v=b,Un(_),v}const Li=e=>{let t;for(let n in e)(n===`class`||n===`style`||s(n))&&((t||={})[n]=e[n]);return t},Ri=(e,t)=>{let n={};for(let r in e)(!c(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function zi(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Bi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(o[n]!==r[n]&&!Fi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?Bi(r,o,l):!0:!!o;return!1}function Bi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(t[a]!==e[a]&&!Fi(n,a))return!0}return!1}function Vi({vnode:e,parent:t},n){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}const Hi=e=>e.__isSuspense;function Ui(e,t){t&&t.pendingBranch?p(e)?t.effects.push(...e):t.effects.push(e):Ln(e)}const Wi=Symbol.for(`v-fgt`),Gi=Symbol.for(`v-txt`),Ki=Symbol.for(`v-cmt`),qi=Symbol.for(`v-stc`),Ji=[];let Yi=null;function Xi(e=!1){Ji.push(Yi=e?null:[])}function Zi(){Ji.pop(),Yi=Ji[Ji.length-1]||null}let Qi=1;function $i(e,t=!1){Qi+=e,e<0&&Yi&&t&&(Yi.hasOnce=!0)}function ea(e){return e.dynamicChildren=Qi>0?Yi||i:null,Zi(),Qi>0&&Yi&&Yi.push(e),e}function ta(e,t,n,r,i,a){return ea(M(e,t,n,r,i,a,!0))}function na(e,t,n,r,i){return ea(N(e,t,n,r,i,!0))}function ra(e){return e?e.__v_isVNode===!0:!1}function ia(e,t){return e.type===t.type&&e.key===t.key}const aa=({key:e})=>e??null,oa=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:_(e)||D(e)||g(e)?{i:k,r:e,k:t,f:!!n}:e);function M(e,t=null,n=null,r=0,i=null,a=e===Wi?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&aa(t),ref:t&&oa(t),scopeId:Hn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:k};return s?(ma(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=_(n)?8:16),Qi>0&&!o&&Yi&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Yi.push(c),c}const N=sa;function sa(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===br)&&(e=Ki),ra(e)){let r=la(e,t,!0);return n&&ma(r,n),Qi>0&&!a&&Yi&&(r.shapeFlag&6?Yi[Yi.indexOf(e)]=r:Yi.push(r)),r.patchFlag=-2,r}if(La(e)&&(e=e.__vccOpts),t){t=ca(t);let{class:e,style:n}=t;e&&!_(e)&&(t.class=be(e)),y(n)&&(Zt(n)&&!p(n)&&(n=l({},n)),t.style=he(n))}let o=_(e)?1:Hi(e)?128:qn(e)?64:y(e)?4:g(e)?2:0;return M(e,t,n,r,i,o,a,!0)}function ca(e){return e?Zt(e)||Zr(e)?l({},e):e:null}function la(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?ha(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&aa(l),ref:t&&t.ref?n&&a?p(a)?a.concat(oa(t)):[a,oa(t)]:oa(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Wi?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&la(e.ssContent),ssFallback:e.ssFallback&&la(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&Xn(u,c.clone(u)),u}function ua(e=` `,t=0){return N(Gi,null,e,t)}function da(e=``,t=!1){return t?(Xi(),na(Ki,null,e)):N(Ki,null,e)}function fa(e){return e==null||typeof e==`boolean`?N(Ki):p(e)?N(Wi,null,e.slice()):ra(e)?pa(e):N(Gi,null,String(e))}function pa(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:la(e)}function ma(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(p(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ma(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!Zr(t)?t._ctx=k:r===3&&k&&(k.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else g(t)?(t={default:t,_ctx:k},n=32):(t=String(t),r&64?(n=16,t=[ua(t)]):n=8);e.children=t,e.shapeFlag|=n}function ha(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=be([t.class,r.class]));else if(e===`style`)t.style=he([t.style,r.style]);else if(s(e)){let n=t[e],i=r[e];i&&n!==i&&!(p(n)&&n.includes(i))&&(t[e]=n?[].concat(n,i):i)}else e!==``&&(t[e]=r[e])}return t}function ga(e,t,n,r=null){Cn(e,t,7,[n,r])}const _a=Hr();let va=0;function ya(e,t,n){let i=e.type,a=(t?t.appContext:e.appContext)||_a,o={uid:va++,vnode:e,type:i,parent:t,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new je(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(a.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ri(i,a),emitsOptions:Pi(i,a),emit:null,emitted:null,propsDefaults:r,inheritAttrs:i.inheritAttrs,ctx:r,data:r,props:r,attrs:r,slots:r,refs:r,setupState:r,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=Ni.bind(null,o),e.ce&&e.ce(o),o}let ba=null;const xa=()=>ba||k;let Sa,Ca;{let e=me(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Sa=t(`__VUE_INSTANCE_SETTERS__`,e=>ba=e),Ca=t(`__VUE_SSR_SETTERS__`,e=>Da=e)}const wa=e=>{let t=ba;return Sa(e),e.scope.on(),()=>{e.scope.off(),Sa(t)}},Ta=()=>{ba&&ba.scope.off(),Sa(null)};function Ea(e){return e.vnode.shapeFlag&4}let Da=!1;function Oa(e,t=!1,n=!1){t&&Ca(t);let{props:r,children:i}=e.vnode,a=Ea(e);Qr(e,r,a,t),di(e,i,n||t);let o=a?ka(e,t):void 0;return t&&Ca(!1),o}function ka(e,t){var n;let r=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Tr);let{setup:i}=r;if(i){Ze();let n=e.setupContext=i.length>1?Fa(e):null,r=wa(e),a=Sn(i,e,0,[e.props,n]),o=b(a);if(Qe(),r(),(o||e.sp)&&!nr(e)&&Qn(e),o){if(a.then(Ta,Ta),t)return a.then(n=>{Aa(e,n,t)}).catch(t=>{wn(t,e,0)});e.asyncDep=a}else Aa(e,a,t)}else Na(e,t)}function Aa(e,t,n){g(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:y(t)&&(e.setupState=cn(t)),Na(e,n)}let ja,Ma;function Na(e,t,n){let r=e.type;if(!e.render){if(!t&&ja&&!r.render){let t=r.template||Mr(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r,s=l(l({isCustomElement:n,delimiters:a},i),o);r.render=ja(t,s)}}e.render=r.render||a,Ma&&Ma(e)}{let t=wa(e);Ze();try{Or(e)}finally{Qe(),t()}}}const Pa={get(e,t){return ct(e,`get`,``),e[t]}};function Fa(e){let t=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Pa),slots:e.slots,emit:e.emit,expose:t}}function Ia(e){return e.exposed?e.exposeProxy||=new Proxy(cn(Qt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Cr)return Cr[n](e)},has(e,t){return t in e||t in Cr}}):e.proxy}function La(e){return g(e)&&`__vccOpts`in e}const Ra=(e,t)=>{let n=hn(e,t,Da);return n};function za(e,t,n){let r=arguments.length;return r===2?y(t)&&!p(t)?ra(t)?N(e,null,[t]):N(e,t):N(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&ra(n)&&(n=[n]),N(e,t,n))}const Ba=`3.5.16`;let Va;const Ha=typeof window<`u`&&window.trustedTypes;if(Ha)try{Va=Ha.createPolicy(`vue`,{createHTML:e=>e})}catch{}const Ua=Va?e=>Va.createHTML(e):e=>e,Wa=`http://www.w3.org/2000/svg`,Ga=`http://www.w3.org/1998/Math/MathML`,Ka=typeof document<`u`?document:null,qa=Ka&&Ka.createElement(`template`),Ja={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ka.createElementNS(Wa,e):t===`mathml`?Ka.createElementNS(Ga,e):n?Ka.createElement(e,{is:n}):Ka.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ka.createTextNode(e),createComment:e=>Ka.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ka.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{qa.innerHTML=Ua(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=qa.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ya=Symbol(`_vtc`);function Xa(e,t,n){let r=e[Ya];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}const Za=Symbol(`_vod`),Qa=Symbol(`_vsh`),$a={beforeMount(e,{value:t},{transition:n}){e[Za]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):eo(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),eo(e,!0),r.enter(e)):r.leave(e,()=>{eo(e,!1)}):eo(e,t))},beforeUnmount(e,{value:t}){eo(e,t)}};function eo(e,t){e.style.display=t?e[Za]:`none`,e[Qa]=!t}const to=Symbol(``),no=/(^|;)\s*display\s*:/;function ro(e,t,n){let r=e.style,i=_(n),a=!1;if(n&&!i){if(t)if(_(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??ao(r,t,``)}else for(let e in t)n[e]??ao(r,e,``);for(let e in n)e===`display`&&(a=!0),ao(r,e,n[e])}else if(i){if(t!==n){let e=r[to];e&&(n+=`;`+e),r.cssText=n,a=no.test(n)}}else t&&e.removeAttribute(`style`);Za in e&&(e[Za]=a?r.display:``,e[Qa]&&(r.display=`none`))}const io=/\s*!important$/;function ao(e,t,n){if(p(n))n.forEach(n=>ao(e,t,n));else if(n??=``,t.startsWith(`--`))e.setProperty(t,n);else{let r=co(e,t);io.test(n)?e.setProperty(se(r),n.replace(io,``),`important`):e[r]=n}}const oo=[`Webkit`,`Moz`,`ms`],so={};function co(e,t){let n=so[t];if(n)return n;let r=ae(t);if(r!==`filter`&&r in e)return so[t]=r;r=ce(r);for(let n=0;n<oo.length;n++){let i=oo[n]+r;if(i in e)return so[t]=i}return t}const lo=`http://www.w3.org/1999/xlink`;function uo(e,t,n,r,i,a=Se(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(lo,t.slice(6,t.length)):e.setAttributeNS(lo,t,n):n==null||a&&!we(n)?e.removeAttribute(t):e.setAttribute(t,a?``:v(n)?String(n):n)}function fo(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ua(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=we(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function po(e,t,n,r){e.addEventListener(t,n,r)}function mo(e,t,n,r){e.removeEventListener(t,n,r)}const ho=Symbol(`_vei`);function go(e,t,n,r,i=null){let a=e[ho]||(e[ho]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=vo(t);if(r){let o=a[t]=So(r,i);po(e,n,o,s)}else o&&(mo(e,n,o,s),a[t]=void 0)}}const _o=/(?:Once|Passive|Capture)$/;function vo(e){let t;if(_o.test(e)){t={};let n;for(;n=e.match(_o);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}let n=e[2]===`:`?e.slice(3):se(e.slice(2));return[n,t]}let yo=0;const bo=Promise.resolve(),xo=()=>yo||(bo.then(()=>yo=0),yo=Date.now());function So(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;Cn(Co(e,n.value),t,5,[e])};return n.value=e,n.attached=xo(),n}function Co(e,t){if(p(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(e=>t=>!t._stopped&&e&&e(t))}else return t}const wo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,To=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?Xa(e,r,o):t===`style`?ro(e,n,r):s(t)?c(t)||go(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):Eo(e,t,r,o))?(fo(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&uo(e,t,r,o,a,t!==`value`)):e._isVueCE&&(/[A-Z]/.test(t)||!_(r))?fo(e,ae(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),uo(e,t,r,o))};function Eo(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&wo(t)&&g(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return wo(t)&&_(n)?!1:t in e}const Do=Symbol(`_moveCb`),Oo=Symbol(`_enterCb`),ko=Symbol(`_assign`),Ao=[`ctrl`,`shift`,`alt`,`meta`],jo={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Ao.some(n=>e[`${n}Key`]&&!t.includes(n))},Mo=(e,t)=>{let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=(n,...r)=>{for(let e=0;e<t.length;e++){let r=jo[t[e]];if(r&&r(n,t))return}return e(n,...r)})},No=l({patchProp:To},Ja);let Po;function Fo(){return Po||=hi(No)}const Io=(...e)=>{let t=Fo().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Ro(e);if(!r)return;let i=t._component;!g(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Lo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t};function Lo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Ro(e){if(_(e)){let t=document.querySelector(e);return t}return e}const zo=typeof document<`u`;function Bo(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Vo(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Bo(e.default)}const P=Object.assign;function Ho(e,t){let n={};for(let r in t){let i=t[r];n[r]=Wo(i)?i.map(e):e(i)}return n}const Uo=()=>{},Wo=Array.isArray,Go=/#/g,Ko=/&/g,qo=/\//g,Jo=/=/g,Yo=/\?/g,Xo=/\+/g,Zo=/%5B/g,Qo=/%5D/g,$o=/%5E/g,es=/%60/g,ts=/%7B/g,ns=/%7C/g,rs=/%7D/g,os=/%20/g;function ss(e){return encodeURI(``+e).replace(ns,`|`).replace(Zo,`[`).replace(Qo,`]`)}function cs(e){return ss(e).replace(ts,`{`).replace(rs,`}`).replace($o,`^`)}function ls(e){return ss(e).replace(Xo,`%2B`).replace(os,`+`).replace(Go,`%23`).replace(Ko,`%26`).replace(es,"`").replace(ts,`{`).replace(rs,`}`).replace($o,`^`)}function us(e){return ls(e).replace(Jo,`%3D`)}function ds(e){return ss(e).replace(Go,`%23`).replace(Yo,`%3F`)}function fs(e){return e==null?``:ds(e).replace(qo,`%2F`)}function ps(e){try{return decodeURIComponent(``+e)}catch{}return``+e}const ms=/\/$/,hs=e=>e.replace(ms,``);function gs(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return s<c&&s>=0&&(c=-1),c>-1&&(r=t.slice(0,c),a=t.slice(c+1,s>-1?s:t.length),i=e(a)),s>-1&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=ws(r??t,n),{fullPath:r+(a&&`?`)+a+o,path:r,query:i,hash:ps(o)}}function _s(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function vs(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function ys(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&bs(t.matched[r],n.matched[i])&&xs(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function bs(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function xs(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(!Ss(e[n],t[n]))return!1;return!0}function Ss(e,t){return Wo(e)?Cs(e,t):Wo(t)?Cs(t,e):e===t}function Cs(e,t){return Wo(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function ws(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}const Ts={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};var Es;(function(e){e.pop=`pop`,e.push=`push`})(Es||={});var Ds;(function(e){e.back=`back`,e.forward=`forward`,e.unknown=``})(Ds||={});function Os(e){if(!e)if(zo){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),hs(e)}const ks=/^[^#]+#/;function As(e,t){return e.replace(ks,`#`)+t}function js(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const Ms=()=>({left:window.scrollX,top:window.scrollY});function Ns(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=js(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function Ps(e,t){let n=history.state?history.state.position-t:-1;return n+e}const Fs=new Map;function Is(e,t){Fs.set(e,t)}function Ls(e){let t=Fs.get(e);return Fs.delete(e),t}let Rs=()=>location.protocol+`//`+location.host;function zs(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),vs(n,``)}let o=vs(n,e);return o+r+i}function Bs(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=zs(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:Es.pop,direction:u?u>0?Ds.forward:Ds.back:Ds.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){let{history:e}=window;e.state&&e.replaceState(P({},e.state,{scroll:Ms()}),``)}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`beforeunload`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`beforeunload`,u,{passive:!0}),{pauseListeners:c,listen:l,destroy:d}}function Vs(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?Ms():null}}function Hs(e){let{history:t,location:n}=window,r={value:zs(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:Rs()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){let o=P({},t.state,Vs(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),r.value=e}function s(e,n){let o=P({},i.value,t.state,{forward:e,scroll:Ms()});a(o.current,o,!0);let s=P({},Vs(r.value,e,null),{position:o.position+1},n);a(e,s,!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function Us(e){e=Os(e);let t=Hs(e),n=Bs(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=P({location:``,base:e,go:r,createHref:As.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:!0,get:()=>t.state.value}),i}function Ws(e){return typeof e==`string`||e&&typeof e==`object`}function Gs(e){return typeof e==`string`||typeof e==`symbol`}const Ks=Symbol(``);var qs;(function(e){e[e.aborted=4]=`aborted`,e[e.cancelled=8]=`cancelled`,e[e.duplicated=16]=`duplicated`})(qs||={});function Js(e,t){return P(Error(),{type:e,[Ks]:!0},t)}function Ys(e,t){return e instanceof Error&&Ks in e&&(t==null||!!(e.type&t))}const Xs=`[^/]+?`,Zs={sensitive:!1,strict:!1,start:!0,end:!0},Qs=/[.+*?^${}()[\]/\\]/g;function $s(e,t){let n=P({},Zs,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=40+(n.sensitive?.25:0);if(o.type===0)r||(i+=`/`),i+=o.value.replace(Qs,`\\$&`),s+=40;else if(o.type===1){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||Xs;if(u!==Xs){s+=10;try{RegExp(`(${u})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=20,c&&(s+=-8),n&&(s+=-20),u===`.*`&&(s+=-50)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(Wo(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=Wo(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function ec(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function tc(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=ec(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(nc(r))return 1;if(nc(i))return-1}return i.length-r.length}function nc(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const rc={type:0,value:``},ic=/[a-zA-Z0-9_]/;function ac(e){if(!e)return[[]];if(e===`/`)return[[rc]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&(n===0?a.push({type:0,value:l}):n===1||n===2||n===3?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),l=``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==2){r=n,n=4;continue}switch(n){case 0:c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:ic.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}function oc(e,t,n){let r=$s(ac(e.path),n),i=P(r,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function sc(e,t){let n=[],r=new Map;t=pc({strict:!1,end:!0,sensitive:!1},t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=lc(e);s.aliasOf=r&&r.record;let l=pc(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(lc(P({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=oc(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!dc(d)&&o(e.name)),gc(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:Uo}function o(e){if(Gs(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=mc(e,n);n.splice(t,0,e),e.record.name&&!dc(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw Js(1,{location:e});s=i.record.name,a=P(cc(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&cc(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw Js(1,{location:e,currentLocation:t});s=i.record.name,a=P({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:fc(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function cc(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function lc(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:uc(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function uc(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function dc(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function fc(e){return e.reduce((e,t)=>P(e,t.meta),{})}function pc(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}function mc(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1,a=tc(e,t[i]);a<0?r=i:n=i+1}let i=hc(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function hc(e){let t=e;for(;t=t.parent;)if(gc(t)&&tc(e,t)===0)return t}function gc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function _c(e){let t={};if(e===``||e===`?`)return t;let n=e[0]===`?`,r=(n?e.slice(1):e).split(`&`);for(let e=0;e<r.length;++e){let n=r[e].replace(Xo,` `),i=n.indexOf(`=`),a=ps(i<0?n:n.slice(0,i)),o=i<0?null:ps(n.slice(i+1));if(a in t){let e=t[a];Wo(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function vc(e){let t=``;for(let n in e){let r=e[n];if(n=us(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}let i=Wo(r)?r.map(e=>e&&ls(e)):[r&&ls(r)];i.forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function yc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=Wo(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}const bc=Symbol(``),xc=Symbol(``),Sc=Symbol(``),Cc=Symbol(``),wc=Symbol(``);function Tc(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Ec(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(Js(4,{from:n,to:t})):e instanceof Error?c(e):Ws(e)?c(Js(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function Dc(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t!==`beforeRouteEnter`&&!o.instances[e])continue;if(Bo(s)){let c=s.__vccOpts||s,l=c[t];l&&a.push(Ec(l,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Vo(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=s.__vccOpts||s,l=c[t];return l&&Ec(l,n,r,o,e,i)()}))}}return a}function Oc(e){let t=qr(Sc),n=qr(Cc),r=!1,i=null,a=Ra(()=>{let n=O(e.to);return t.resolve(n)}),o=Ra(()=>{let{matched:e}=a.value,{length:t}=e,r=e[t-1],i=n.matched;if(!r||!i.length)return-1;let o=i.findIndex(bs.bind(null,r));if(o>-1)return o;let s=Pc(e[t-2]);return t>1&&Pc(r)===s&&i[i.length-1].path!==s?i.findIndex(bs.bind(null,e[t-2])):o}),s=Ra(()=>o.value>-1&&Nc(n.params,a.value.params)),c=Ra(()=>o.value>-1&&o.value===n.matched.length-1&&xs(n.params,a.value.params));function l(n={}){if(Mc(n)){let n=t[O(e.replace)?`replace`:`push`](O(e.to)).catch(Uo);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:a,href:Ra(()=>a.value.href),isActive:s,isExactActive:c,navigate:l}}function kc(e){return e.length===1?e[0]:e}const Ac=Zn({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Oc,setup(e,{slots:t}){let n=Wt(Oc(e)),{options:r}=qr(Sc),i=Ra(()=>({[Fc(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[Fc(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&kc(t.default(n));return e.custom?r:za(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),jc=Ac;function Mc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Nc(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!Wo(i)||i.length!==r.length||r.some((e,t)=>e!==i[t]))return!1}return!0}function Pc(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}const Fc=(e,t,n)=>e??t??n,Ic=Zn({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=qr(wc),i=Ra(()=>e.route||r.value),a=qr(xc,0),o=Ra(()=>{let e=O(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=Ra(()=>i.value.matched[o.value]);Kr(xc,Ra(()=>o.value+1)),Kr(bc,s),Kr(wc,i);let c=tn();return Di(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!bs(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return Lc(n.default,{Component:l,route:r});let u=o.props[a],d=u?u===!0?r.params:typeof u==`function`?u(r):u:null,f=e=>{e.component.isUnmounted&&(o.instances[a]=null)},p=za(l,P({},d,t,{onVnodeUnmounted:f,ref:c}));return Lc(n.default,{Component:p,route:r})||p}}});function Lc(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}const Rc=Ic;function zc(e){let t=sc(e.routes,e),n=e.parseQuery||_c,r=e.stringifyQuery||vc,i=e.history,a=Tc(),o=Tc(),s=Tc(),c=nn(Ts),l=Ts;zo&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=Ho.bind(null,e=>``+e),d=Ho.bind(null,fs),f=Ho.bind(null,ps);function p(e,n){let r,i;return Gs(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=P({},a||c.value),typeof e==`string`){let r=gs(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return P(r,o,{params:f(o.params),hash:ps(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=P({},e,{path:gs(n,e.path,a.path).path});else{let t=P({},e.params);for(let e in t)t[e]??delete t[e];o=P({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=_s(r,P({},e,{hash:cs(l),path:s.path})),m=i.createHref(p);return P({fullPath:p,hash:l,query:r===vc?yc(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?gs(n,e,c.value.path):P({},e)}function y(e,t){if(l!==e)return Js(8,{from:t,to:e})}function b(e){return S(e)}function ee(e){return b(P(v(e),{replace:!0}))}function x(e){let t=e.matched[e.matched.length-1];if(t&&t.redirect){let{redirect:n}=t,r=typeof n==`function`?n(e):n;return typeof r==`string`&&(r=r.includes(`?`)||r.includes(`#`)?r=v(r):{path:r},r.params={}),P({query:e.query,hash:e.hash,params:r.path==null?e.params:{}},r)}}function S(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=x(n);if(u)return S(P(v(u),{state:typeof u==`object`?P({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&ys(r,i,n)&&(f=Js(16,{to:d,from:i}),fe(i,i,!0,!1)),(f?Promise.resolve(f):ne(d,i)).catch(e=>Ys(e)?Ys(e,2)?e:de(e):w(e,d,i)).then(e=>{if(e){if(Ys(e,2))return S(P({replace:s},v(e.to),{state:typeof e.to==`object`?P({},a,e.to.state):a,force:o}),t||d)}else e=ie(d,i,!0,s,a);return re(d,i,e),e})}function te(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function C(e){let t=he.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function ne(e,t){let n,[r,i,s]=Bc(e,t);n=Dc(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(Ec(r,e,t))});let c=te.bind(null,e,t);return n.push(c),_e(n).then(()=>{n=[];for(let r of a.list())n.push(Ec(r,e,t));return n.push(c),_e(n)}).then(()=>{n=Dc(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(Ec(r,e,t))});return n.push(c),_e(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter)if(Wo(r.beforeEnter))for(let i of r.beforeEnter)n.push(Ec(i,e,t));else n.push(Ec(r.beforeEnter,e,t));return n.push(c),_e(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Dc(s,`beforeRouteEnter`,e,t,C),n.push(c),_e(n))).then(()=>{n=[];for(let r of o.list())n.push(Ec(r,e,t));return n.push(c),_e(n)}).catch(e=>Ys(e,8)?e:Promise.reject(e))}function re(e,t,n){s.list().forEach(r=>C(()=>r(e,t,n)))}function ie(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===Ts,l=zo?history.state:{};n&&(r||s?i.replace(e.fullPath,P({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,fe(e,t,n,s),de()}let ae;function oe(){ae||=i.listen((e,t,n)=>{if(!ge.listening)return;let r=_(e),a=x(r);if(a){S(P(a,{replace:!0,force:!0}),r).catch(Uo);return}l=r;let o=c.value;zo&&Is(Ps(o.fullPath,n.delta),Ms()),ne(r,o).catch(e=>Ys(e,12)?e:Ys(e,2)?(S(P(v(e.to),{force:!0}),r).then(e=>{Ys(e,20)&&!n.delta&&n.type===Es.pop&&i.go(-1,!1)}).catch(Uo),Promise.reject()):(n.delta&&i.go(-n.delta,!1),w(e,r,o))).then(e=>{e||=ie(r,o,!1),e&&(n.delta&&!Ys(e,8)?i.go(-n.delta,!1):n.type===Es.pop&&Ys(e,20)&&i.go(-1,!1)),re(r,o,e)}).catch(Uo)})}let se=Tc(),ce=Tc(),le;function w(e,t,n){de(e);let r=ce.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function ue(){return le&&c.value!==Ts?Promise.resolve():new Promise((e,t)=>{se.add([e,t])})}function de(e){return le||(le=!e,oe(),se.list().forEach(([t,n])=>e?n(e):t()),se.reset()),e}function fe(t,n,r,i){let{scrollBehavior:a}=e;if(!zo||!a)return Promise.resolve();let o=!r&&Ls(Ps(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return Nn().then(()=>a(t,n,o)).then(e=>e&&Ns(e)).catch(e=>w(e,t,n))}let pe=e=>i.go(e),me,he=new Set,ge={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:ee,go:pe,back:()=>pe(-1),forward:()=>pe(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:ce.add,isReady:ue,install(e){let t=this;e.component(`RouterLink`,jc),e.component(`RouterView`,Rc),e.config.globalProperties.$router=t,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:!0,get:()=>O(c)}),zo&&!me&&c.value===Ts&&(me=!0,b(i.location).catch(e=>{}));let n={};for(let e in Ts)Object.defineProperty(n,e,{get:()=>c.value[e],enumerable:!0});e.provide(Sc,t),e.provide(Cc,Gt(n)),e.provide(wc,c);let r=e.unmount;he.add(e),e.unmount=function(){he.delete(e),he.size<1&&(l=Ts,ae&&ae(),ae=null,c.value=Ts,me=!1,le=!1),r()}}};function _e(e){return e.reduce((e,t)=>e.then(()=>C(t)),Promise.resolve())}return ge}function Bc(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>bs(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>bs(e,s))||i.push(s))}return[n,r,i]}function Vc(e){return qr(Cc)}var Hc=Zn({__name:`HomeView`,setup(e){let t=Vc();return(e,n)=>(Xi(),ta(`main`,null,Ee(O(t).name)+`:`+Ee(O(t).path),1))}}),Uc=Hc,Wc=Zn({__name:`AboutView`,setup(e){let t=Vc();return(e,n)=>(Xi(),ta(`main`,null,Ee(O(t).path),1))}}),Gc=Wc;const Kc=zc({history:Us(`/vde`),routes:[{path:`/`,name:`home`,component:Uc},{path:`/about`,name:`about`,component:Gc}]});var qc=Kc;let Jc;const Yc=e=>Jc=e,Xc=()=>Jr()&&qr(Zc)||Jc,Zc=Symbol();function Qc(e){return e&&typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`&&typeof e.toJSON!=`function`}var $c;(function(e){e.direct=`direct`,e.patchObject=`patch object`,e.patchFunction=`patch function`})($c||={});const el=typeof window<`u`,tl=(()=>typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:typeof globalThis==`object`?globalThis:{HTMLElement:null})();function nl(e,{autoBom:t=!1}={}){return t&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function rl(e,t,n){let r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){cl(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function il(e){let t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function al(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{let t=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});e.dispatchEvent(t)}}const ol=typeof navigator==`object`?navigator:{userAgent:``},sl=(()=>/Macintosh/.test(ol.userAgent)&&/AppleWebKit/.test(ol.userAgent)&&!/Safari/.test(ol.userAgent))(),cl=el?typeof HTMLAnchorElement<`u`&&`download`in HTMLAnchorElement.prototype&&!sl?ll:`msSaveOrOpenBlob`in ol?ul:dl:()=>{};function ll(e,t=`download`,n){let r=document.createElement(`a`);r.download=t,r.rel=`noopener`,typeof e==`string`?(r.href=e,r.origin===location.origin?al(r):il(r.href)?rl(e,t,n):(r.target=`_blank`,al(r))):(r.href=URL.createObjectURL(e),setTimeout(function(){URL.revokeObjectURL(r.href)},4e4),setTimeout(function(){al(r)},0))}function ul(e,t=`download`,n){if(typeof e==`string`)if(il(e))rl(e,t,n);else{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,setTimeout(function(){al(t)})}else navigator.msSaveOrOpenBlob(nl(e,n),t)}function dl(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return rl(e,t,n);let i=e.type===`application/octet-stream`,a=/constructor/i.test(String(tl.HTMLElement))||`safari`in tl,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||sl)&&typeof FileReader<`u`){let t=new FileReader;t.onloadend=function(){let e=t.result;if(typeof e!=`string`)throw r=null,Error(`Wrong reader.result type`);e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location.assign(e),r=null},t.readAsDataURL(e)}else{let t=URL.createObjectURL(e);r?r.location.assign(t):location.href=t,r=null,setTimeout(function(){URL.revokeObjectURL(t)},4e4)}}const{assign:fl}=Object;function pl(){let e=Me(!0),t=e.run(()=>tn({})),n=[],r=[],i=Qt({install(e){Yc(i),i._a=e,e.provide(Zc,i),e.config.globalProperties.$pinia=i,r.forEach(e=>n.push(e)),r=[]},use(e){return this._a?n.push(e):r.push(e),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return i}const ml=()=>{};function hl(e,t,n,r=ml){e.push(t);let i=()=>{let n=e.indexOf(t);n>-1&&(e.splice(n,1),r())};return!n&&Ne()&&Pe(i),i}function gl(e,...t){e.slice().forEach(e=>{e(...t)})}const _l=e=>e(),vl=Symbol(),yl=Symbol();function bl(e,t){for(let n in e instanceof Map&&t instanceof Map?t.forEach((t,n)=>e.set(n,t)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e),t){if(!t.hasOwnProperty(n))continue;let r=t[n],i=e[n];Qc(i)&&Qc(r)&&e.hasOwnProperty(n)&&!D(r)&&!Jt(r)?e[n]=bl(i,r):e[n]=r}return e}const xl=Symbol();function Sl(e){return Object.defineProperty(e,xl,{})}function Cl(e){return!Qc(e)||!Object.prototype.hasOwnProperty.call(e,xl)}const{assign:wl}=Object;function Tl(e){return!!(D(e)&&e.effect)}function El(e,t,n,r){let{state:i,actions:a,getters:o}=t,s=n.state.value[e],c;function l(){s||(n.state.value[e]=i?i():{});let t=dn(n.state.value[e]);return wl(t,a,Object.keys(o||{}).reduce((t,r)=>(t[r]=Qt(Ra(()=>{Yc(n);let t=n._s.get(e);return o[r].call(t,t)})),t),{}))}return c=Dl(e,l,t,n,r,!0),c}function Dl(e,t,n={},r,i,a){let o,s=wl({actions:{}},n),c={deep:!0},l,u,d=[],f=[],p,m=r.state.value[e];!a&&!m&&(r.state.value[e]={});let h=tn({}),g;function _(t){let n;l=u=!1,typeof t==`function`?(t(r.state.value[e]),n={type:$c.patchFunction,storeId:e,events:p}):(bl(r.state.value[e],t),n={type:$c.patchObject,payload:t,storeId:e,events:p});let i=g=Symbol();Nn().then(()=>{g===i&&(l=!0)}),u=!0,gl(d,n,r.state.value[e])}let v=a?function(){let{state:e}=n,t=e?e():{};this.$patch(e=>{wl(e,t)})}:ml;function y(){o.stop(),d=[],f=[],r._s.delete(e)}let b=(t,n=``)=>{if(vl in t)return t[yl]=n,t;let i=function(){Yc(r);let n=Array.from(arguments),a=[],o=[];function s(e){a.push(e)}function c(e){o.push(e)}gl(f,{args:n,name:i[yl],store:S,after:s,onError:c});let l;try{l=t.apply(this&&this.$id===e?this:S,n)}catch(e){throw gl(o,e),e}return l instanceof Promise?l.then(e=>(gl(a,e),e)).catch(e=>(gl(o,e),Promise.reject(e))):(gl(a,l),l)};return i[vl]=!0,i[yl]=n,i},ee=Qt({actions:{},getters:{},state:[],hotState:h}),x={_p:r,$id:e,$onAction:hl.bind(null,f),$patch:_,$reset:v,$subscribe(t,n={}){let i=hl(d,t,n.detached,()=>a()),a=o.run(()=>Di(()=>r.state.value[e],r=>{(n.flush===`sync`?u:l)&&t({storeId:e,type:$c.direct,events:p},r)},wl({},c,n)));return i},$dispose:y},S=Wt(x);r._s.set(e,S);let te=r._a&&r._a.runWithContext||_l,C=te(()=>r._e.run(()=>(o=Me()).run(()=>t({action:b}))));for(let t in C){let n=C[t];if(D(n)&&!Tl(n)||Jt(n))a||(m&&Cl(n)&&(D(n)?n.value=m[t]:bl(n,m[t])),r.state.value[e][t]=n);else if(typeof n==`function`){let e=b(n,t);C[t]=e,s.actions[t]=n}}return wl(S,C),wl(E(S),C),Object.defineProperty(S,`$state`,{get:()=>r.state.value[e],set:e=>{_(t=>{wl(t,e)})}}),r._p.forEach(e=>{wl(S,o.run(()=>e({store:S,app:r._a,pinia:r,options:s})))}),m&&a&&n.hydrate&&n.hydrate(S.$state,m),l=!0,u=!0,S}
/*! #__NO_SIDE_EFFECTS__ */
function Ol(e,t,n){let r,i=typeof t==`function`;r=i?n:t;function a(n,a){let o=Jr();n||=o?qr(Zc,null):null,n&&Yc(n),n=Jc,n._s.has(e)||(i?Dl(e,t,r,n):El(e,r,n));let s=n._s.get(e);return s}return a.$id=e,a}var kl={staleTime:1e3*5,gcTime:1e3*60*5,refetchOnWindowFocus:!0,refetchOnReconnect:!0,refetchOnMount:!0,enabled:!0},Al=Symbol(),jl=()=>qr(Al,kl);function Ml(e){return e&&JSON.stringify(e,(e,t)=>!t||typeof t!=`object`||Array.isArray(t)?t:Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}))}function Nl(e,t){return e===t?!0:typeof e==typeof t&&e&&t&&typeof e==`object`&&typeof t==`object`?Object.keys(e).every(n=>Nl(e[n],t[n])):!1}var Pl=Symbol(`Pinia Colada dataTag`);function*Fl(e,t){for(let n of e.values())(!t||n.key&&Nl(t,n.key))&&(yield n)}function Il(e,...t){return typeof e==`function`?e(...t):e}var Ll=()=>{},Rl;function zl(e){return e?.placeholderData!=null&&e.state.value.status===`pending`}var Bl={},Vl=`_pc_query`,Hl=Ol(Vl,({action:e})=>{let t=new Map,n,r=Sl(un((e,r)=>(n=r)&&{get:()=>(e(),t),set:Ll})),i=Ne(),a=Xc()._a,o=jl(),s=e((e,t=null,n,r=null,a=0)=>i.run(()=>{let i=nn({data:n,error:r,status:r?`error`:n===void 0?`pending`:`success`}),o=nn(`idle`);return Qt({key:e,keyHash:Ml(e),state:i,placeholderData:null,when:n===void 0?0:Date.now()-a,asyncStatus:o,pending:null,deps:Qt(new Set),gcTimeout:void 0,ext:Bl,options:t,get stale(){return!this.options||!this.when||Date.now()>=this.when+this.options.staleTime},get active(){return this.deps.size>0}})})),c=new WeakMap,l=e(e=>{let t=c.get(e);return t?(t[2].resume(),t[3].value=!1,t[0]=t[0].map(e=>e.options?h(e.options,e):e)):(Rl=t=i.run(()=>[[],null,Me(),nn(!1)]),t[1]=a.runWithContext(()=>t[2].run(e)),Rl=null,c.set(e,t)),t});function u(e,t){t&&(e.deps.add(t),clearTimeout(e.gcTimeout),e.gcTimeout=void 0,n())}function d(e,t){!t||!e.deps.has(t)||(e.deps.delete(t),n(),f(e))}function f(e){e.deps.size>0||!e.options||(clearTimeout(e.gcTimeout),Number.isFinite(e.options.gcTime)&&(e.gcTimeout=setTimeout(()=>{ne(e)},e.options.gcTime)))}let p=e((e,t=!0)=>Promise.all(m(e).map(e=>{var n;return _(e),(t===`all`||e.active&&t)&&on((n=e.options)?.enabled)&&y(e)}))),m=e((e={})=>(e.exact?e.key?[r.value.get(Ml(e.key))].filter(e=>!!e):[]:[...Fl(r.value,e.key)]).filter(t=>(e.stale==null||t.stale===e.stale)&&(e.active==null||t.active===e.active)&&(!e.status||t.state.value.status===e.status)&&(!e.predicate||e.predicate(t)))),h=e((e,r)=>{let i={...o,...e},a=on(i.key),c=Ml(a);if(r&&c===r.keyHash)return r;let l=t.get(c);if(!l){var u;t.set(c,l=s(a,i,(u=i.initialData)?.call(i))),i.placeholderData&&l.state.value.status===`pending`&&(l.placeholderData=Il(i.placeholderData,zl(r)?r.placeholderData:r?.state.value.data)),n()}return l.options=i,l.ext===Bl&&(l.ext={},g(l)),Rl?.[0].push(l),l}),g=e(e=>{}),_=e(e=>{e.when=0,b(e)}),v=e(async(e,t=e.options)=>{var n;return e.state.value.error||e.stale?(n=e.pending)?.refreshCall??y(e,t):e.state.value}),y=e(async(e,t=e.options)=>{var n;e.asyncStatus.value=`loading`;let r=new AbortController,{signal:i}=r;(n=e.pending)?.abortController.abort();let a=e.pending={abortController:r,refreshCall:(async()=>t.query({signal:i}))().then(t=>(a===e.pending&&x(e,{data:t,error:null,status:`success`}),e.state.value)).catch(t=>{throw a===e.pending&&t&&t.name!==`AbortError`&&x(e,{status:`error`,data:e.state.value.data,error:t}),t}).finally(()=>{e.asyncStatus.value=`idle`,a===e.pending&&(e.pending=null,e.state.value.status!==`pending`&&(e.placeholderData=null),e.when=Date.now())}),when:Date.now()};return a.refreshCall}),b=e((e,t)=>{var n;(n=e.pending)?.abortController.abort(t),e.asyncStatus.value=`idle`,e.pending=null}),ee=e((e,t)=>{m(e).forEach(e=>b(e,t))}),x=e((e,t)=>{e.state.value=t,e.when=Date.now()}),S=e((e,r)=>{let i=Ml(e),a=t.get(i);a||t.set(i,a=s(e)),x(a,{error:null,status:`success`,data:Il(r,a.state.value.data)}),f(a),n()});function te(e,t){for(let n of m(e))x(n,{error:null,status:`success`,data:t(n.state.value.data)}),f(n);n()}function C(e){var t;return(t=r.value.get(Ml(e)))?.state.value.data}let ne=e(e=>{t.delete(e.keyHash),n()});return{caches:r,ensureDefinedQuery:l,_s:Qt(i),setQueryData:S,setQueriesData:te,getQueryData:C,invalidateQueries:p,cancelQueries:ee,invalidate:_,fetch:y,refresh:v,ensure:h,extend:g,track:u,untrack:d,cancel:b,create:s,remove:ne,setEntryState:x,getEntries:m}}),Ul={gcTime:1e3*60},Wl=Symbol(),Gl=(e,t={})=>{let{pinia:n=e.config.globalProperties.$pinia,plugins:r,queryOptions:i,mutationOptions:a={}}=t;e.provide(Al,{...kl,...i}),e.provide(Wl,{...Ul,...a});let o=Hl(n);r?.forEach(e=>e({scope:o._s,queryCache:o,pinia:n}))};const Kl=globalThis,ql=Kl.ShadowRoot&&(Kl.ShadyCSS===void 0||Kl.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,Jl=Symbol(),Yl=new WeakMap;let Xl=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Jl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ql&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=Yl.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Yl.set(t,e))}return e}toString(){return this.cssText}};const Zl=e=>new Xl(typeof e==`string`?e:e+``,void 0,Jl),F=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]);return new Xl(n,e,Jl)},Ql=ql?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return Zl(t)})(e):e,{is:$l,defineProperty:eu,getOwnPropertyDescriptor:tu,getOwnPropertyNames:nu,getOwnPropertySymbols:ru,getPrototypeOf:iu}=Object,au=globalThis,ou=au.trustedTypes,su=ou?ou.emptyScript:``,cu=au.reactiveElementPolyfillSupport,lu=(e,t)=>e,uu={toAttribute(e,t){switch(t){case Boolean:e=e?su:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},du=(e,t)=>!$l(e,t),fu={attribute:!0,type:String,converter:uu,reflect:!1,useDefault:!1,hasChanged:du};(e=Symbol).metadata??(e.metadata=Symbol(`metadata`)),au.litPropertyMetadata??=new WeakMap;let pu=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=fu){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&eu(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=tu(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??fu}static _$Ei(){if(this.hasOwnProperty(lu(`elementProperties`)))return;let e=iu(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(lu(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(lu(`properties`))){let e=this.properties,t=[...nu(e),...ru(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Ql(e))}else e!==void 0&&t.push(Ql(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)?.forEach(e=>e(this))}addController(e){var t;(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&(t=e.hostConnected)?.call(e)}removeController(e){var t;(t=this._$EO)?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(ql)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=Kl.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}})(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),(e=this._$EO)?.forEach(e=>{var t;return(t=e.hostConnected)?.call(e)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)?.forEach(e=>{var t;return(t=e.hostDisconnected)?.call(e)})}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){var i;let a=((i=n.converter)?.toAttribute===void 0?uu:n.converter).toAttribute(t,n.type);this._$Em=e,a==null?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){var i,a;let e=n.getPropertyOptions(r),o=typeof e.converter==`function`?{fromAttribute:e.converter}:(i=e.converter)?.fromAttribute===void 0?uu:e.converter;this._$Em=r,this[r]=o.fromAttribute(t,e.type)??(a=this._$Ej)?.get(r)??null,this._$Em=null}}requestUpdate(e,t,n){if(e!==void 0){var r;let i=this.constructor,a=this[e];if(n??=i.getPropertyOptions(e),!((n.hasChanged??du)(a,t)||n.useDefault&&n.reflect&&a===(r=this._$Ej)?.get(e)&&!this.hasAttribute(i._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{var n;e=this.shouldUpdate(t),e?(this.willUpdate(t),(n=this._$EO)?.forEach(e=>{var t;return(t=e.hostUpdate)?.call(e)}),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)?.forEach(e=>{var t;return(t=e.hostUpdated)?.call(e)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};pu.elementStyles=[],pu.shadowRootOptions={mode:`open`},pu[lu(`elementProperties`)]=new Map,pu[lu(`finalized`)]=new Map,cu?.({ReactiveElement:pu}),(au.reactiveElementVersions??=[]).push(`2.1.0`);const mu=globalThis,hu=mu.trustedTypes,gu=hu?hu.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,_u=`$lit$`,vu=`lit$${Math.random().toFixed(9).slice(2)}$`,yu=`?`+vu,bu=`<${yu}>`,xu=document,Su=()=>xu.createComment(``),Cu=e=>e===null||typeof e!=`object`&&typeof e!=`function`,wu=Array.isArray,Tu=`[ 	
\f\r]`,Eu=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Du=/-->/g,Ou=/>/g,ku=RegExp(`>|${Tu}(?:([^\\s"'>=/]+)(${Tu}*=${Tu}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Au=/'/g,ju=/"/g,Mu=/^(?:script|style|textarea|title)$/i,I=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Nu=Symbol.for(`lit-noChange`),L=Symbol.for(`lit-nothing`),Pu=new WeakMap,Fu=xu.createTreeWalker(xu,129);function Iu(e,t){if(!wu(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return gu===void 0?t:gu.createHTML(t)}const Lu=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Eu;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Eu?c[1]===`!--`?o=Du:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=ku):(Mu.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=ku):o=Ou:o===ku?c[0]===`>`?(o=i??Eu,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?ku:c[3]===`"`?ju:Au):o===ju||o===Au?o=ku:o===Du||o===Ou?o=Eu:(o=ku,i=void 0);let d=o===ku&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Eu?n+bu:l>=0?(r.push(s),n.slice(0,l)+_u+n.slice(l)+vu+d):n+vu+(l===-2?t:d)}return[Iu(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]};var Ru=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Lu(t,n);if(this.el=e.createElement(l,r),Fu.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Fu.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(_u)){let t=u[o++],n=i.getAttribute(e).split(vu),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Hu:r[1]===`?`?Uu:r[1]===`@`?Wu:Vu}),i.removeAttribute(e)}else e.startsWith(vu)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Mu.test(i.tagName)){let e=i.textContent.split(vu),t=e.length-1;if(t>0){i.textContent=hu?hu.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Su()),Fu.nextNode(),c.push({type:2,index:++a});i.append(e[t],Su())}}}else if(i.nodeType===8)if(i.data===yu)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(vu,e+1))!==-1;)c.push({type:7,index:a}),e+=vu.length-1}a++}}static createElement(e,t){let n=xu.createElement(`template`);return n.innerHTML=e,n}};function zu(e,t,n=e,r){var i,a;if(t===Nu)return t;let o=r===void 0?n._$Cl:(i=n._$Co)?.[r],s=Cu(t)?void 0:t._$litDirective$;return o?.constructor!==s&&(o==null||(a=o._$AO)==null||a.call(o,!1),s===void 0?o=void 0:(o=new s(e),o._$AT(e,n,r)),r===void 0?n._$Cl=o:(n._$Co??=[])[r]=o),o!==void 0&&(t=zu(e,o._$AS(e,t.values),o,r)),t}var Bu=class e{get _$AU(){var e;return(e=this._$AM)?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=L,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=zu(this,e,t),Cu(e)?e===L||e==null||e===``?(this._$AH!==L&&this._$AR(),this._$AH=L):e!==this._$AH&&e!==Nu&&this._(e):e._$litType$===void 0?e.nodeType===void 0?(e=>wu(e)||typeof e?.[Symbol.iterator]==`function`)(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==L&&Cu(this._$AH)?this._$AA.nextSibling.data=e:this.T(xu.createTextNode(e)),this._$AH=e}$(t){var n;let{values:r,_$litType$:i}=t,a=typeof i==`number`?this._$AC(t):(i.el===void 0&&(i.el=Ru.createElement(Iu(i.h,i.h[0]),this.options)),i);if((n=this._$AH)?._$AD===a)this._$AH.p(r);else{let t=new class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:r}=this._$AD,i=((t?.creationScope??xu).importNode(n,!0));Fu.currentNode=i;let a=(Fu.nextNode()),o=0,s=0,c=r[0];for(;c!==void 0;){if(o===c.index){let n;c.type===2?n=new e(a,a.nextSibling,this,t):c.type===1?n=new c.ctor(a,c.name,c.strings,this,t):c.type===6&&(n=new Gu(a,this,t)),this._$AV.push(n),c=r[++s]}o!==c?.index&&(a=Fu.nextNode(),o++)}return Fu.currentNode=xu,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}}(a,this),n=t.u(this.options);t.p(r),this.T(n),this._$AH=t}}_$AC(e){let t=Pu.get(e.strings);return t===void 0&&Pu.set(e.strings,t=new Ru(e)),t}k(t){wu(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Su()),this.O(Su()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)?.call(this,!1,!0,t);e&&e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)?.call(this,e))}},Vu=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=L,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=L}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=zu(this,e,t,0),a=!Cu(e)||e!==this._$AH&&e!==Nu,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=zu(this,r[n+o],t,o),s===Nu&&(s=this._$AH[o]),a||=!Cu(s)||s!==this._$AH[o],s===L?e=L:e!==L&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===L?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Hu=class extends Vu{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===L?void 0:e}},Uu=class extends Vu{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==L)}},Wu=class extends Vu{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=zu(this,e,t,0)??L)===Nu)return;let n=this._$AH,r=e===L&&n!==L||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==L&&(n===L||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH==`function`?this._$AH.call((t=this.options)?.host??this.element,e):this._$AH.handleEvent(e)}},Gu=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){zu(this,e)}};const Ku={I:Bu},qu=mu.litHtmlPolyfillSupport;qu?.(Ru,Bu),(mu.litHtmlVersions??=[]).push(`3.3.0`);const Ju=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Bu(t.insertBefore(Su(),e),e,void 0,n??{})}return i._$AI(e),i},Yu=globalThis;let Xu=class extends pu{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ju(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)?.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)?.setConnected(!1)}render(){return Nu}};Xu._$litElement$=!0,Xu.finalized=!0,(t=Yu.litElementHydrateSupport)?.call(Yu,{LitElement:Xu});const Zu=Yu.litElementPolyfillSupport;Zu?.({LitElement:Xu}),(Yu.litElementVersions??=[]).push(`4.2.0`);const Qu={attribute:!0,type:String,converter:uu,reflect:!1,hasChanged:du},$u=(e=Qu,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e)}}throw Error(`Unsupported decorator location: `+r)};function R(e){return(t,n)=>typeof n==`object`?$u(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function z(e){return R({...e,state:!0,attribute:!1})}const ed=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,n);function td(e,t){return(n,r,i)=>{let a=t=>{var n;return(n=t.renderRoot)?.querySelector(e)??null};if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return ed(0,0,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return ed(0,0,{get(){return a(this)}})}}let nd;function rd(e){return(t,n)=>{let{slot:r,selector:i}=e??{},a=`slot`+(r?`[name=${r}]`:`:not([name])`);return ed(0,0,{get(){var t;let n=(t=this.renderRoot)?.querySelector(a),r=n?.assignedElements(e)??[];return i===void 0?r:r.filter(e=>e.matches(i))}})}}const id=`1.16.1`,ad=`__vscodeElements_disableRegistryWarning__`;var B=class extends Xu{get version(){return id}};const V=e=>t=>{if(!customElements.get(e))return void customElements.define(e,t);if(ad in window)return;let n=document.createElement(e),r=n?.version,i=``;r?r===id?i+=`is already registered by the same version of VSCode Elements. `:(i+=`is already registered by a different version of VSCode Elements. `,i+=`This version is "${id}", while the other one is "${r}".`):(console.warn(e,`is already registered by an unknown custom element handler class.`),i+=`is already registered by an unknown custom element handler class.`),console.warn(`[VSCode Elements] ${e} ${i}\nTo suppress this warning, set window.${ad} to true`)};var H=F`
  :host([hidden]) {
    display: none;
  }

  :host([disabled]),
  :host(:disabled) {
    cursor: not-allowed;
    opacity: 0.4;
    pointer-events: none;
  }
`;function od(){return navigator.userAgent.indexOf(`Linux`)>-1?`system-ui, "Ubuntu", "Droid Sans", sans-serif`:navigator.userAgent.indexOf(`Mac`)>-1?`-apple-system, BlinkMacSystemFont, sans-serif`:navigator.userAgent.indexOf(`Windows`)>-1?`"Segoe WPC", "Segoe UI", sans-serif`:`sans-serif`}const sd=[H,F`
    :host {
      background-color: var(--vscode-badge-background, #616161);
      border: 1px solid var(--vscode-contrastBorder, transparent);
      border-radius: 2px;
      box-sizing: border-box;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: inline-block;
      font-family: var(--vscode-font-family, ${Zl(od())});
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
  `];var cd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let ld=class extends B{constructor(){super(...arguments),this.variant=`default`}render(){return I` <slot></slot> `}};ld.styles=sd,cd([R({reflect:!0})],ld.prototype,`variant`,void 0),ld=cd([V(`vscode-badge`)],ld);const ud=1,dd=2,fd=3,pd=e=>(...t)=>({_$litDirective$:e,values:t});var md=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const U=pd(class extends md{constructor(e){var t;if(super(e),e.type!==ud||e.name!==`class`||(t=e.strings)?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){var n;for(let r in this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``))),t)t[r]&&!(n=this.nt)?.has(r)&&this.st.add(r);return this.render(t)}let r=e.element.classList;for(let e of this.st)e in t||(r.remove(e),this.st.delete(e));for(let e in t){var i;let n=!!t[e];n===this.st.has(e)||(i=this.nt)?.has(e)||(n?(r.add(e),this.st.add(e)):(r.remove(e),this.st.delete(e)))}return Nu}}),W=e=>e??L,hd=pd(class extends md{constructor(e){if(super(e),this._prevProperties={},e.type!==fd||e.name!==`style`)throw Error("The `stylePropertyMap` directive must be used in the `style` property")}update(e,[t]){return Object.entries(t).forEach(([t,n])=>{this._prevProperties[t]!==n&&(t.startsWith(`--`)?e.element.style.setProperty(t,n):e.element.style[t]=n,this._prevProperties[t]=n)}),Nu}render(e){return Nu}}),gd=[H,F`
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
  `];var _d,vd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let yd=_d=class extends B{constructor(){super(...arguments),this.label=``,this.name=``,this.size=16,this.spin=!1,this.spinDuration=1.5,this.actionIcon=!1,this._onButtonClick=e=>{this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:e}}))}}connectedCallback(){super.connectedCallback();let{href:e,nonce:t}=this._getStylesheetConfig();_d.stylesheetHref=e,_d.nonce=t}_getStylesheetConfig(){let e=document.getElementById(`vscode-codicon-stylesheet`),t=e?.getAttribute(`href`)||void 0,n=e?.nonce||void 0;if(!e){let e="[VSCode Elements] To use the Icon component, the codicons.css file must be included in the page with the id `vscode-codicon-stylesheet`! ";e+=`See https://vscode-elements.github.io/components/icon/ for more details.`,console.warn(e)}return{nonce:n,href:t}}render(){let{stylesheetHref:e,nonce:t}=_d,n=I`<span
      class=${U({codicon:!0,[`codicon-`+this.name]:!0,spin:this.spin})}
      .style=${hd({animationDuration:String(this.spinDuration)+`s`,fontSize:this.size+`px`,height:this.size+`px`,width:this.size+`px`})}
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
    `}};yd.styles=gd,yd.stylesheetHref=``,yd.nonce=``,vd([R()],yd.prototype,`label`,void 0),vd([R({type:String})],yd.prototype,`name`,void 0),vd([R({type:Number})],yd.prototype,`size`,void 0),vd([R({type:Boolean,reflect:!0})],yd.prototype,`spin`,void 0),vd([R({type:Number,attribute:`spin-duration`})],yd.prototype,`spinDuration`,void 0),vd([R({type:Boolean,reflect:!0,attribute:`action-icon`})],yd.prototype,`actionIcon`,void 0),yd=_d=vd([V(`vscode-icon`)],yd);const bd=[H,F`
    :host {
      background-color: var(--vscode-button-background, #0078d4);
      border-color: var(--vscode-button-border, transparent);
      border-style: solid;
      border-radius: 2px;
      border-width: 1px;
      color: var(--vscode-button-foreground, #ffffff);
      cursor: pointer;
      display: inline-flex;
      font-family: var(--vscode-font-family, ${Zl(od())});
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
  `];var xd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let G=class extends B{get form(){return this._internals.form}constructor(){super(),this.autofocus=!1,this.tabIndex=0,this.secondary=!1,this.role=`button`,this.disabled=!1,this.icon=``,this.iconSpin=!1,this.iconAfter=``,this.iconAfterSpin=!1,this.focused=!1,this.name=void 0,this.iconOnly=!1,this.type=`button`,this.value=``,this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1},this.addEventListener(`keydown`,this._handleKeyDown.bind(this)),this.addEventListener(`click`,this._handleClick.bind(this)),this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.autofocus&&(this.tabIndex<0&&(this.tabIndex=0),this.updateComplete.then(()=>{this.focus(),this.requestUpdate()})),this.addEventListener(`focus`,this._handleFocus),this.addEventListener(`blur`,this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focus`,this._handleFocus),this.removeEventListener(`blur`,this._handleBlur)}update(e){super.update(e),e.has(`value`)&&this._internals.setFormValue(this.value),e.has(`disabled`)&&(this.disabled?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):this.tabIndex=this._prevTabindex)}_executeAction(){this.type===`submit`&&this._internals.form&&this._internals.form.requestSubmit(),this.type===`reset`&&this._internals.form&&this._internals.form.reset()}_handleKeyDown(e){if((e.key===`Enter`||e.key===` `)&&!this.hasAttribute(`disabled`)){this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:new MouseEvent(`click`)}}));let e=new MouseEvent(`click`,{bubbles:!0,cancelable:!0});e.synthetic=!0,this.dispatchEvent(e),this._executeAction()}}_handleClick(e){e.synthetic||this.hasAttribute(`disabled`)||(this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{originalEvent:e}})),this._executeAction())}render(){let e=this.icon!==``,t=this.iconAfter!==``,n={wrapper:!0,"has-icon-before":e,"has-icon-after":t,"icon-only":this.iconOnly},r=e?I`<vscode-icon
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
    `}};G.styles=bd,G.formAssociated=!0,xd([R({type:Boolean,reflect:!0})],G.prototype,`autofocus`,void 0),xd([R({type:Number,reflect:!0})],G.prototype,`tabIndex`,void 0),xd([R({type:Boolean,reflect:!0})],G.prototype,`secondary`,void 0),xd([R({reflect:!0})],G.prototype,`role`,void 0),xd([R({type:Boolean,reflect:!0})],G.prototype,`disabled`,void 0),xd([R()],G.prototype,`icon`,void 0),xd([R({type:Boolean,reflect:!0,attribute:`icon-spin`})],G.prototype,`iconSpin`,void 0),xd([R({type:Number,reflect:!0,attribute:`icon-spin-duration`})],G.prototype,`iconSpinDuration`,void 0),xd([R({attribute:`icon-after`})],G.prototype,`iconAfter`,void 0),xd([R({type:Boolean,reflect:!0,attribute:`icon-after-spin`})],G.prototype,`iconAfterSpin`,void 0),xd([R({type:Number,reflect:!0,attribute:`icon-after-spin-duration`})],G.prototype,`iconAfterSpinDuration`,void 0),xd([R({type:Boolean,reflect:!0})],G.prototype,`focused`,void 0),xd([R({type:String,reflect:!0})],G.prototype,`name`,void 0),xd([R({type:Boolean,reflect:!0,attribute:`icon-only`})],G.prototype,`iconOnly`,void 0),xd([R({reflect:!0})],G.prototype,`type`,void 0),xd([R()],G.prototype,`value`,void 0),G=xd([V(`vscode-button`)],G);const Sd=[H,F`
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
  `];var Cd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let wd=class extends B{render(){return I` <slot></slot> `}};wd.styles=Sd,wd=Cd([(e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})})(`vscode-button-group`)],wd);var Td=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o},Ed=class extends B{constructor(){super(),this.focused=!1,this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1}}connectedCallback(){super.connectedCallback(),this.addEventListener(`focus`,this._handleFocus),this.addEventListener(`blur`,this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focus`,this._handleFocus),this.removeEventListener(`blur`,this._handleBlur)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`disabled`&&this.hasAttribute(`disabled`)?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):e!==`disabled`||this.hasAttribute(`disabled`)||(this.tabIndex=this._prevTabindex)}};Td([R({type:Boolean,reflect:!0})],Ed.prototype,`focused`,void 0);var Dd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const Od=e=>{class t extends e{constructor(){super(...arguments),this._label=``,this._slottedText=``}set label(e){this._label=e,this._slottedText===``&&this.setAttribute(`aria-label`,e)}get label(){return this._label}_handleSlotChange(){this._slottedText=this.textContent?this.textContent.trim():``,this._slottedText!==``&&this.setAttribute(`aria-label`,this._slottedText)}_renderLabelAttribute(){return this._slottedText===``?I`<span class="label-attr">${this._label}</span>`:I`${L}`}}return Dd([R()],t.prototype,`label`,null),t};var kd=[F`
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
  `];const Ad=[H,kd,F`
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
  `];var jd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Md=class extends Od(Ed){set checked(e){this._checked=e,this._manageRequired(),this.requestUpdate()}get checked(){return this._checked}set required(e){this._required=e,this._manageRequired(),this.requestUpdate()}get required(){return this._required}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.autofocus=!1,this._checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name=void 0,this.value=``,this.disabled=!1,this.indeterminate=!1,this._required=!1,this.type=`checkbox`,this._handleClick=e=>{e.preventDefault(),this.disabled||this._toggleState()},this._handleKeyDown=e=>{var t;this.disabled||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),e.key===` `&&this._toggleState(),e.key===`Enter`&&(t=this._internals.form)?.requestSubmit())},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleKeyDown),this.updateComplete.then(()=>{this._manageRequired(),this._setActualFormValue()})}disconnectedCallback(){this.removeEventListener(`keydown`,this._handleKeyDown)}update(e){super.update(e),e.has(`checked`)&&(this.ariaChecked=this.checked?`true`:`false`)}formResetCallback(){this.checked=this.defaultChecked}formStateRestoreCallback(e,t){e&&(this.checked=!0)}_setActualFormValue(){let e=``;e=this.checked?this.value?this.value:`on`:null,this._internals.setFormValue(e)}_toggleState(){this.checked=!this.checked,this.indeterminate=!1,this._setActualFormValue(),this._manageRequired(),this.dispatchEvent(new Event(`change`,{bubbles:!0})),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_manageRequired(){!this.checked&&this.required?this._internals.setValidity({valueMissing:!0},`Please check this box if you want to proceed.`,this._inputEl??void 0):this._internals.setValidity({})}render(){let e=U({icon:!0,checked:this.checked,indeterminate:this.indeterminate}),t=U({"label-inner":!0}),n=I`<svg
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
    `}};Md.styles=Ad,Md.formAssociated=!0,Md.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},jd([R({type:Boolean,reflect:!0})],Md.prototype,`autofocus`,void 0),jd([R({type:Boolean,reflect:!0})],Md.prototype,`checked`,null),jd([R({type:Boolean,reflect:!0,attribute:`default-checked`})],Md.prototype,`defaultChecked`,void 0),jd([R({type:Boolean,reflect:!0})],Md.prototype,`invalid`,void 0),jd([R({reflect:!0})],Md.prototype,`name`,void 0),jd([R()],Md.prototype,`value`,void 0),jd([R({type:Boolean,reflect:!0})],Md.prototype,`disabled`,void 0),jd([R({type:Boolean,reflect:!0})],Md.prototype,`indeterminate`,void 0),jd([R({type:Boolean,reflect:!0})],Md.prototype,`required`,null),jd([R()],Md.prototype,`type`,void 0),jd([td(`#input`)],Md.prototype,`_inputEl`,void 0),Md=jd([V(`vscode-checkbox`)],Md);const Nd=[H,F`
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
  `];var Pd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Fd=class extends B{constructor(){super(...arguments),this.role=`group`,this.variant=`horizontal`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};Fd.styles=Nd,Pd([R({reflect:!0})],Fd.prototype,`role`,void 0),Pd([R({reflect:!0})],Fd.prototype,`variant`,void 0),Fd=Pd([V(`vscode-checkbox-group`)],Fd);const Id=[H,F`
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
  `];var Ld=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Rd=class extends B{constructor(){super(...arguments),this.title=``,this.description=``,this.open=!1}_emitToggleEvent(){this.dispatchEvent(new CustomEvent(`vsc-collapsible-toggle`,{detail:{open:this.open}}))}_onHeaderClick(){this.open=!this.open,this._emitToggleEvent()}_onHeaderKeyDown(e){e.key===`Enter`&&(this.open=!this.open,this._emitToggleEvent())}render(){let e=U({collapsible:!0,open:this.open}),t=I`<svg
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
    `}};Rd.styles=Id,Ld([R({type:String})],Rd.prototype,`title`,void 0),Ld([R()],Rd.prototype,`description`,void 0),Ld([R({type:Boolean,reflect:!0})],Rd.prototype,`open`,void 0),Rd=Ld([V(`vscode-collapsible`)],Rd);const zd=[H,F`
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
  `];var Bd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Vd=class extends B{constructor(){super(...arguments),this.label=``,this.keybinding=``,this.value=``,this.separator=!1,this.tabindex=0}onItemClick(){this.dispatchEvent(new CustomEvent(`vsc-click`,{detail:{label:this.label,keybinding:this.keybinding,value:this.value||this.label,separator:this.separator,tabindex:this.tabindex},bubbles:!0,composed:!0}))}render(){return I`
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
    `}};Vd.styles=zd,Bd([R({type:String})],Vd.prototype,`label`,void 0),Bd([R({type:String})],Vd.prototype,`keybinding`,void 0),Bd([R({type:String})],Vd.prototype,`value`,void 0),Bd([R({type:Boolean,reflect:!0})],Vd.prototype,`separator`,void 0),Bd([R({type:Number})],Vd.prototype,`tabindex`,void 0),Vd=Bd([V(`vscode-context-menu-item`)],Vd);const Hd=[H,F`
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
  `];var Ud=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Wd=class extends B{set data(e){this._data=e;let t=[];e.forEach((e,n)=>{e.separator||t.push(n)}),this._clickableItemIndexes=t}get data(){return this._data}set show(e){this._show=e,this._selectedClickableItemIndex=-1,e&&this.updateComplete.then(()=>{this._wrapperEl&&this._wrapperEl.focus(),requestAnimationFrame(()=>{document.addEventListener(`click`,this._onClickOutsideBound,{once:!0})})})}get show(){return this._show}constructor(){super(),this.preventClose=!1,this.tabIndex=0,this._selectedClickableItemIndex=-1,this._show=!1,this._data=[],this._clickableItemIndexes=[],this._onClickOutsideBound=this._onClickOutside.bind(this),this.addEventListener(`keydown`,this._onKeyDown)}_onClickOutside(e){e.composedPath().includes(this)||(this.show=!1)}_onKeyDown(e){let{key:t}=e;switch(t!==`ArrowUp`&&t!==`ArrowDown`&&t!==`Escape`&&t!==`Enter`||e.preventDefault(),t){case`ArrowUp`:this._handleArrowUp();break;case`ArrowDown`:this._handleArrowDown();break;case`Escape`:this._handleEscape();break;case`Enter`:this._handleEnter()}}_handleArrowUp(){this._selectedClickableItemIndex===0?this._selectedClickableItemIndex=this._clickableItemIndexes.length-1:--this._selectedClickableItemIndex}_handleArrowDown(){this._selectedClickableItemIndex+1<this._clickableItemIndexes.length?this._selectedClickableItemIndex+=1:this._selectedClickableItemIndex=0}_handleEscape(){this.show=!1,document.removeEventListener(`click`,this._onClickOutsideBound)}_dispatchSelectEvent(e){let{keybinding:t,label:n,value:r,separator:i,tabindex:a}=e;this.dispatchEvent(new CustomEvent(`vsc-context-menu-select`,{detail:{keybinding:t,label:n,separator:i,tabindex:a,value:r}}))}_dispatchLegacySelectEvent(e){let{keybinding:t,label:n,value:r,separator:i,tabindex:a}=e,o={keybinding:t,label:n,value:r,separator:i,tabindex:a};this.dispatchEvent(new CustomEvent(`vsc-select`,{detail:o,bubbles:!0,composed:!0}))}_handleEnter(){if(this._selectedClickableItemIndex===-1)return;let e=this._clickableItemIndexes[this._selectedClickableItemIndex],t=this._wrapperEl.querySelectorAll(`vscode-context-menu-item`)[e];this._dispatchLegacySelectEvent(t),this._dispatchSelectEvent(t),this.preventClose||(this.show=!1,document.removeEventListener(`click`,this._onClickOutsideBound))}_onItemClick(e){let t=e.currentTarget;this._dispatchLegacySelectEvent(t),this._dispatchSelectEvent(t),this.preventClose||(this.show=!1)}_onItemMouseOver(e){let t=e.target,n=t.dataset.index?+t.dataset.index:-1,r=this._clickableItemIndexes.findIndex(e=>e===n);r!==-1&&(this._selectedClickableItemIndex=r)}_onItemMouseOut(){this._selectedClickableItemIndex=-1}render(){if(!this._show)return I`${L}`;let e=this._clickableItemIndexes[this._selectedClickableItemIndex];return I`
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
    `}};Wd.styles=Hd,Ud([R({type:Array,attribute:!1})],Wd.prototype,`data`,null),Ud([R({type:Boolean,reflect:!0,attribute:`prevent-close`})],Wd.prototype,`preventClose`,void 0),Ud([R({type:Boolean,reflect:!0})],Wd.prototype,`show`,null),Ud([R({type:Number,reflect:!0})],Wd.prototype,`tabIndex`,void 0),Ud([z()],Wd.prototype,`_selectedClickableItemIndex`,void 0),Ud([z()],Wd.prototype,`_show`,void 0),Ud([td(`.context-menu`)],Wd.prototype,`_wrapperEl`,void 0),Wd=Ud([V(`vscode-context-menu`)],Wd);const Gd=[H,F`
    :host {
      background-color: var(--vscode-foreground, #cccccc);
      display: block;
      height: 1px;
      margin-bottom: 10px;
      margin-top: 10px;
      opacity: 0.4;
    }
  `];var Kd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let qd=class extends B{constructor(){super(...arguments),this.role=`separator`}render(){return I``}};qd.styles=Gd,Kd([R({reflect:!0})],qd.prototype,`role`,void 0),qd=Kd([V(`vscode-divider`)],qd);const Jd=[H,F`
    :host {
      display: block;
      max-width: 727px;
    }
  `];var Yd,Xd=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};(function(e){e.HORIZONTAL=`horizontal`,e.VERTICAL=`vertical`})(Yd||={});const Zd=e=>e.tagName.toLocaleLowerCase()===`vscode-checkbox`,Qd=e=>e.tagName.toLocaleLowerCase()===`vscode-radio`;let $d=class extends B{constructor(){super(...arguments),this.breakpoint=490,this._responsive=!1,this._firstUpdateComplete=!1,this._resizeObserverCallbackBound=this._resizeObserverCallback.bind(this)}set responsive(e){this._responsive=e,this._firstUpdateComplete&&(e?this._activateResponsiveLayout():this._deactivateResizeObserver())}get responsive(){return this._responsive}get data(){return this._collectFormData()}_collectFormData(){let e=[`vscode-textfield`,`vscode-textarea`,`vscode-single-select`,`vscode-multi-select`,`vscode-checkbox`,`vscode-radio`].join(`,`),t=this.querySelectorAll(e),n={};return t.forEach(e=>{if(!e.hasAttribute(`name`))return;let t=e.getAttribute(`name`);t&&(Zd(e)&&e.checked?n[t]=Array.isArray(n[t])?[...n[t],e.value]:[e.value]:e.tagName.toLocaleLowerCase()===`vscode-multi-select`?n[t]=e.value:Zd(e)&&!e.checked?n[t]=Array.isArray(n[t])?n[t]:[]:Qd(e)&&e.checked||(e=>[`vscode-textfield`,`vscode-textarea`].includes(e.tagName.toLocaleLowerCase()))(e)||(e=>e.tagName.toLocaleLowerCase()===`vscode-single-select`)(e)?n[t]=e.value:Qd(e)&&!e.checked&&(n[t]=n[t]?n[t]:``))}),n}_toggleCompactLayout(e){this._assignedFormGroups.forEach(t=>{t.dataset.originalVariant||(t.dataset.originalVariant=t.variant);let n=t.dataset.originalVariant;e===Yd.VERTICAL&&n===`horizontal`?t.variant=`vertical`:t.variant=n,t.querySelectorAll(`vscode-checkbox-group, vscode-radio-group`).forEach(t=>{t.dataset.originalVariant||(t.dataset.originalVariant=t.variant);let n=t.dataset.originalVariant;e===Yd.HORIZONTAL&&n===Yd.HORIZONTAL?t.variant=`horizontal`:t.variant=`vertical`})})}_resizeObserverCallback(e){let t=0;for(let n of e)t=n.contentRect.width;let n=t<this.breakpoint?Yd.VERTICAL:Yd.HORIZONTAL;n!==this._currentFormGroupLayout&&(this._toggleCompactLayout(n),this._currentFormGroupLayout=n)}_activateResponsiveLayout(){this._resizeObserver=new ResizeObserver(this._resizeObserverCallbackBound),this._resizeObserver.observe(this._wrapperElement)}_deactivateResizeObserver(){var e;(e=this._resizeObserver)?.disconnect(),this._resizeObserver=null}firstUpdated(){this._firstUpdateComplete=!0,this._responsive&&this._activateResponsiveLayout()}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};$d.styles=Jd,Xd([R({type:Boolean,reflect:!0})],$d.prototype,`responsive`,null),Xd([R({type:Number})],$d.prototype,`breakpoint`,void 0),Xd([R({type:Object})],$d.prototype,`data`,null),Xd([td(`.wrapper`)],$d.prototype,`_wrapperElement`,void 0),Xd([rd({selector:`vscode-form-group`})],$d.prototype,`_assignedFormGroups`,void 0),$d=Xd([V(`vscode-form-container`)],$d);const ef=[H,F`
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
  `];var tf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let nf=class extends B{constructor(){super(...arguments),this.variant=`horizontal`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};nf.styles=ef,tf([R({reflect:!0})],nf.prototype,`variant`,void 0),nf=tf([V(`vscode-form-group`)],nf);const rf=[H,F`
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
  `];var af=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const sf=new CSSStyleSheet;sf.replaceSync(`
  vscode-form-helper * {
    margin: 0;
  }

  vscode-form-helper *:not(:last-child) {
    margin-bottom: 8px;
  }
`);let cf=class extends B{constructor(){super(),this._injectLightDOMStyles()}_injectLightDOMStyles(){let e=document.adoptedStyleSheets.find(e=>e===sf);e||document.adoptedStyleSheets.push(sf)}render(){return I`<slot></slot>`}};cf.styles=rf,cf=af([V(`vscode-form-helper`)],cf);let lf=0;const uf=(e=``)=>(lf++,`${e}${lf}`),df=[H,F`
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
  `];var ff=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let pf=class extends B{constructor(){super(...arguments),this.variant=`horizontal`,this.role=`radiogroup`,this._focusedRadio=-1,this._checkedRadio=-1,this._firstContentLoaded=!1,this._onKeyDownBound=this._onKeyDown.bind(this)}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._onKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._onKeyDownBound)}_uncheckPreviousChecked(e,t){e!==-1&&(this._radios[e].checked=!1),t!==-1&&(this._radios[t].tabIndex=-1)}_afterCheck(){this._focusedRadio=this._checkedRadio,this._radios[this._checkedRadio].checked=!0,this._radios[this._checkedRadio].tabIndex=0,this._radios[this._checkedRadio].focus()}_checkPrev(){let e=this._radios.findIndex(e=>e.checked),t=this._radios.findIndex(e=>e.focused),n=t===-1?e:t;this._uncheckPreviousChecked(e,t),this._checkedRadio=n===-1?this._radios.length-1:n-1>=0?n-1:this._radios.length-1,this._afterCheck()}_checkNext(){let e=this._radios.findIndex(e=>e.checked),t=this._radios.findIndex(e=>e.focused),n=t===-1?e:t;this._uncheckPreviousChecked(e,t),n===-1?this._checkedRadio=0:n+1<this._radios.length?this._checkedRadio=n+1:this._checkedRadio=0,this._afterCheck()}_onKeyDown(e){let{key:t}=e;[`ArrowLeft`,`ArrowUp`,`ArrowRight`,`ArrowDown`].includes(t)&&e.preventDefault(),t!==`ArrowRight`&&t!==`ArrowDown`||this._checkNext(),t!==`ArrowLeft`&&t!==`ArrowUp`||this._checkPrev()}_onChange(e){let t=this._radios.findIndex(t=>t===e.target);t!==-1&&(this._focusedRadio!==-1&&(this._radios[this._focusedRadio].tabIndex=-1),this._checkedRadio!==-1&&this._checkedRadio!==t&&(this._radios[this._checkedRadio].checked=!1),this._focusedRadio=t,this._checkedRadio=t,this._radios[t].tabIndex=0)}_onSlotChange(){if(!this._firstContentLoaded){let e=this._radios.findIndex(e=>e.autofocus);e>-1&&(this._focusedRadio=e),this._firstContentLoaded=!0}this._radios.forEach((e,t)=>{this._focusedRadio>-1?e.tabIndex=t===this._focusedRadio?0:-1:e.tabIndex=t===0?0:-1})}render(){return I`
      <div class="wrapper">
        <slot
          @slotchange=${this._onSlotChange}
          @vsc-change=${this._onChange}
        ></slot>
      </div>
    `}};pf.styles=df,ff([R({reflect:!0})],pf.prototype,`variant`,void 0),ff([R({reflect:!0})],pf.prototype,`role`,void 0),ff([rd({selector:`vscode-radio`})],pf.prototype,`_radios`,void 0),ff([z()],pf.prototype,`_focusedRadio`,void 0),ff([z()],pf.prototype,`_checkedRadio`,void 0),pf=ff([V(`vscode-radio-group`)],pf);const mf=[H,F`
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
  `];var K=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let q=class extends B{set value(e){this._value=e,this._internals.setFormValue(e)}get value(){return this._value}get wrappedElement(){return this._textareaEl}get form(){return this._internals.form}get type(){return`textarea`}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue=``,this.disabled=!1,this.invalid=!1,this.label=``,this.maxLength=void 0,this.minLength=void 0,this.rows=void 0,this.cols=void 0,this.name=void 0,this.placeholder=void 0,this.readonly=!1,this.resize=`none`,this.required=!1,this.spellcheck=!1,this.monospace=!1,this._value=``,this._textareaPointerCursor=!1,this._shadow=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._textareaEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._textareaEl.value)})}updated(e){let t=[`maxLength`,`minLength`,`required`];for(let n of e.keys())if(t.includes(String(n))){this.updateComplete.then(()=>{this._setValidityFromInput()});break}}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this._value=e})}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}_setValidityFromInput(){this._internals.setValidity(this._textareaEl.validity,this._textareaEl.validationMessage,this._textareaEl)}_dataChanged(){this._value=this._textareaEl.value,this._internals.setFormValue(this._textareaEl.value)}_handleChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{data:this.value,originalEvent:e}}))}_handleInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent(`vsc-input`,{detail:{data:e.data,originalEvent:e}}))}_handleMouseMove(e){if(this._textareaEl.clientHeight>=this._textareaEl.scrollHeight)return void(this._textareaPointerCursor=!1);let t=this._textareaEl.getBoundingClientRect(),n=e.clientX;this._textareaPointerCursor=n>=t.left+t.width-14-2}_handleScroll(){this._shadow=this._textareaEl.scrollTop>0}render(){return I`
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
        .style=${hd({resize:this.resize})}
        ?required=${this.required}
        spellcheck=${this.spellcheck}
        @change=${this._handleChange}
        @input=${this._handleInput}
        @mousemove=${this._handleMouseMove}
        @scroll=${this._handleScroll}
        .value=${this._value}
      ></textarea>
    `}};q.styles=mf,q.formAssociated=!0,q.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},K([R()],q.prototype,`autocomplete`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`autofocus`,void 0),K([R({attribute:`default-value`})],q.prototype,`defaultValue`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`disabled`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`invalid`,void 0),K([R({attribute:!1})],q.prototype,`label`,void 0),K([R({type:Number})],q.prototype,`maxLength`,void 0),K([R({type:Number})],q.prototype,`minLength`,void 0),K([R({type:Number})],q.prototype,`rows`,void 0),K([R({type:Number})],q.prototype,`cols`,void 0),K([R()],q.prototype,`name`,void 0),K([R()],q.prototype,`placeholder`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`readonly`,void 0),K([R()],q.prototype,`resize`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`required`,void 0),K([R({type:Boolean})],q.prototype,`spellcheck`,void 0),K([R({type:Boolean,reflect:!0})],q.prototype,`monospace`,void 0),K([R()],q.prototype,`value`,null),K([td(`#textarea`)],q.prototype,`_textareaEl`,void 0),K([z()],q.prototype,`_value`,void 0),K([z()],q.prototype,`_textareaPointerCursor`,void 0),K([z()],q.prototype,`_shadow`,void 0),q=K([V(`vscode-textarea`)],q);const hf=Zl(od()),gf=[H,F`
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
      font-family: var(--vscode-font-family, ${hf});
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
      font-family: var(--vscode-font-family, ${hf});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 20px;
      padding: 0 14px;
    }

    input[type='file']::file-selector-button:hover {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }
  `];var J=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Y=class extends B{set type(e){this._type=[`color`,`date`,`datetime-local`,`email`,`file`,`month`,`number`,`password`,`search`,`tel`,`text`,`time`,`url`,`week`].includes(e)?e:`text`}get type(){return this._type}set value(e){this.type!==`file`&&(this._value=e,this._internals.setFormValue(e)),this.updateComplete.then(()=>{this._setValidityFromInput()})}get value(){return this._value}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._setValidityFromInput(),this._internals.checkValidity()}reportValidity(){return this._setValidityFromInput(),this._internals.reportValidity()}get wrappedElement(){return this._inputEl}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue=``,this.disabled=!1,this.focused=!1,this.invalid=!1,this.label=``,this.max=void 0,this.maxLength=void 0,this.min=void 0,this.minLength=void 0,this.multiple=!1,this.name=void 0,this.pattern=void 0,this.placeholder=void 0,this.readonly=!1,this.required=!1,this.step=void 0,this._value=``,this._type=`text`,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._inputEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._inputEl.value)})}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`max`,`maxlength`,`min`,`minlength`,`pattern`,`required`,`step`].includes(e)&&this.updateComplete.then(()=>{this._setValidityFromInput()})}formResetCallback(){this.value=this.defaultValue,this.requestUpdate()}formStateRestoreCallback(e,t){this.value=e}_dataChanged(){if(this._value=this._inputEl.value,this.type===`file`&&this._inputEl.files)for(let e of this._inputEl.files)this._internals.setFormValue(e);else this._internals.setFormValue(this._inputEl.value)}_setValidityFromInput(){this._inputEl&&this._internals.setValidity(this._inputEl.validity,this._inputEl.validationMessage,this._inputEl)}_onInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent(`vsc-input`,{detail:{data:e.data,originalEvent:e}}))}_onChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{data:this.value,originalEvent:e}}))}_onFocus(){this.focused=!0}_onBlur(){this.focused=!1}_onKeyDown(e){var t;e.key===`Enter`&&this._internals.form&&(t=this._internals.form)?.requestSubmit()}render(){return I`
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
    `}};Y.styles=gf,Y.formAssociated=!0,Y.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},J([R()],Y.prototype,`autocomplete`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`autofocus`,void 0),J([R({attribute:`default-value`})],Y.prototype,`defaultValue`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`disabled`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`focused`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`invalid`,void 0),J([R({attribute:!1})],Y.prototype,`label`,void 0),J([R({type:Number})],Y.prototype,`max`,void 0),J([R({type:Number})],Y.prototype,`maxLength`,void 0),J([R({type:Number})],Y.prototype,`min`,void 0),J([R({type:Number})],Y.prototype,`minLength`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`multiple`,void 0),J([R({reflect:!0})],Y.prototype,`name`,void 0),J([R()],Y.prototype,`pattern`,void 0),J([R()],Y.prototype,`placeholder`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`readonly`,void 0),J([R({type:Boolean,reflect:!0})],Y.prototype,`required`,void 0),J([R({type:Number})],Y.prototype,`step`,void 0),J([R({reflect:!0})],Y.prototype,`type`,null),J([R()],Y.prototype,`value`,null),J([td(`#input`)],Y.prototype,`_inputEl`,void 0),J([z()],Y.prototype,`_value`,void 0),J([z()],Y.prototype,`_type`,void 0),Y=J([V(`vscode-textfield`)],Y);const _f=[H,F`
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
  `];var vf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let yf=class extends B{constructor(){super(...arguments),this.required=!1,this._id=``,this._htmlFor=``,this._connected=!1}set htmlFor(e){this._htmlFor=e,this.setAttribute(`for`,e),this._connected&&this._connectWithTarget()}get htmlFor(){return this._htmlFor}set id(e){this._id=e}get id(){return this._id}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback(),this._connected=!0,this._id===``&&(this._id=uf(`vscode-label-`),this.setAttribute(`id`,this._id)),this._connectWithTarget()}_getTarget(){let e=null;if(this._htmlFor){let t=this.getRootNode({composed:!1});t&&(e=t.querySelector(`#${this._htmlFor}`))}return e}async _connectWithTarget(){await this.updateComplete;let e=this._getTarget();(e instanceof pf||e instanceof Fd)&&e.setAttribute(`aria-labelledby`,this._id);let t=``;this.textContent&&(t=this.textContent.trim()),(e instanceof Y||e instanceof q)&&(e.label=t)}_handleClick(){let e=this._getTarget();e&&`focus`in e&&e.focus()}render(){return I`
      <label
        class=${U({wrapper:!0,required:this.required})}
        @click=${this._handleClick}
        ><slot></slot
      ></label>
    `}};yf.styles=_f,vf([R({reflect:!0,attribute:`for`})],yf.prototype,`htmlFor`,null),vf([R()],yf.prototype,`id`,null),vf([R({type:Boolean,reflect:!0})],yf.prototype,`required`,void 0),yf=vf([V(`vscode-label`)],yf);const bf=I`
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
`,{I:xf}=Ku,Sf=()=>document.createComment(``),Cf=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0){let t=r.insertBefore(Sf(),i),a=r.insertBefore(Sf(),i);n=new xf(t,a,e,e.options)}else{let t=n._$AB.nextSibling,o=n._$AM,s=o!==e;if(s){var a;let t;(a=n._$AQ)?.call(n,e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==o._$AU&&n._$AP(t)}if(t!==i||s){let e=n._$AA;for(;e!==t;){let t=e.nextSibling;r.insertBefore(e,i),e=t}}}return n},wf=(e,t,n=e)=>(e._$AI(t,n),e),Tf={},Ef=e=>{var t;(t=e._$AP)?.call(e,!1,!0);let n=e._$AA,r=e._$AB.nextSibling;for(;n!==r;){let e=n.nextSibling;n.remove(),n=e}},Df=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Of=pd(class extends md{constructor(e){if(super(e),e.type!==dd)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=(e=>e._$AH)(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=wf(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=wf(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=wf(i[d],a[m]),Cf(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=wf(i[f],a[p]),Cf(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=Df(o,p,m),u=Df(s,d,f)),l.has(s[d]))if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Cf(e,i[d]);wf(t,a[p]),c[p]=t}else c[p]=wf(n,a[p]),Cf(e,i[d],n),i[t]=null;p++}else Ef(i[f]),f--;else Ef(i[d]),d++;for(;p<=m;){let t=Cf(e,c[m+1]);wf(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Ef(e)}return this.ut=o,((e,t=Tf)=>{e._$AH=t})(e,c),Nu}});var kf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Af=class extends B{constructor(){super(...arguments),this.description=``,this.selected=!1,this.disabled=!1,this._initialized=!1,this._handleSlotChange=()=>{this._initialized&&this.dispatchEvent(new Event(`vsc-option-state-change`,{bubbles:!0}))}}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._initialized=!0})}willUpdate(e){this._initialized&&(e.has(`description`)||e.has(`value`)||e.has(`selected`)||e.has(`disabled`))&&this.dispatchEvent(new Event(`vsc-option-state-change`,{bubbles:!0}))}render(){return I`<slot @slotchange=${this._handleSlotChange}></slot>`}};Af.styles=H,kf([R({type:String})],Af.prototype,`value`,void 0),kf([R({type:String})],Af.prototype,`description`,void 0),kf([R({type:Boolean,reflect:!0})],Af.prototype,`selected`,void 0),kf([R({type:Boolean,reflect:!0})],Af.prototype,`disabled`,void 0),Af=kf([V(`vscode-option`)],Af);const jf=(e,t,n)=>{let r=[];return e.forEach(e=>{let i;switch(n){case`startsWithPerTerm`:i=((e,t)=>{let n={match:!1,ranges:[]},r=e.toLowerCase(),i=t.toLowerCase(),a=r.split(` `),o=0;return a.forEach((t,r)=>{if(r>0&&(o+=a[r-1].length+1),n.match)return;let s=t.indexOf(i),c=i.length;s===0&&(n.match=!0,n.ranges.push([o+s,Math.min(o+s+c,e.length)]))}),n})(e.label,t);break;case`startsWith`:i=((e,t)=>{let n={match:!1,ranges:[]};return e.toLowerCase().indexOf(t.toLowerCase())===0&&(n.match=!0,n.ranges=[[0,t.length]]),n})(e.label,t);break;case`contains`:i=((e,t)=>{let n={match:!1,ranges:[]},r=e.toLowerCase().indexOf(t.toLowerCase());return r>-1&&(n.match=!0,n.ranges=[[r,r+t.length]]),n})(e.label,t);break;default:i=((e,t)=>{let n={match:!1,ranges:[]},r=0,i=0,a=t.length-1,o=e.toLowerCase(),s=t.toLowerCase();for(let e=0;e<=a;e++){if(i=o.indexOf(s[e],r),i===-1)return{match:!1,ranges:[]};n.match=!0,n.ranges.push([i,i+1]),r=i+1}return n})(e.label,t)}i.match&&r.push({...e,ranges:i.ranges})}),r},Mf=e=>{let t=[];return e===` `?(t.push(I`&nbsp;`),t):(e.indexOf(` `)===0&&t.push(I`&nbsp;`),t.push(I`${e.trimStart().trimEnd()}`),e.lastIndexOf(` `)===e.length-1&&t.push(I`&nbsp;`),t)};function Nf(e,t){let n=0;if(t<0||!e[t]||!e[t+1])return n;for(let r=t+1;r<e.length;r++)if(!e[r].disabled){n=r;break}return n}function Pf(e,t){let n=0;if(t<0||!e[t]||!e[t-1])return n;for(let r=t-1;r>=0;r--)if(!e[r].disabled){n=r;break}return n}var X=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const Ff=22;var Z=class extends B{set disabled(e){this._disabled=e,this.ariaDisabled=e?`true`:`false`,!0===e?(this._originalTabIndex=this.tabIndex,this.tabIndex=-1):(this.tabIndex=this._originalTabIndex??0,this._originalTabIndex=void 0),this.requestUpdate()}get disabled(){return this._disabled}set filter(e){[`contains`,`fuzzy`,`startsWith`,`startsWithPerTerm`].includes(e)?this._filter=e:(this._filter=`fuzzy`,console.warn(`[VSCode Webview Elements] Invalid filter: "${e}", fallback to default. Valid values are: "contains", "fuzzy", "startsWith", "startsWithPerm".`,this))}get filter(){return this._filter}set options(e){this._options=e.map((e,t)=>({...e,index:t}))}get options(){return this._options.map(({label:e,value:t,description:n,selected:r,disabled:i})=>({label:e,value:t,description:n,selected:r,disabled:i}))}constructor(){super(),this.ariaExpanded=`false`,this.creatable=!1,this.combobox=!1,this.invalid=!1,this.focused=!1,this.open=!1,this.position=`below`,this.tabIndex=0,this._firstUpdateCompleted=!1,this._activeIndex=-1,this._currentDescription=``,this._filter=`fuzzy`,this._filterPattern=``,this._selectedIndex=-1,this._selectedIndexes=[],this._options=[],this._value=``,this._values=[],this._listScrollTop=0,this._isPlaceholderOptionActive=!1,this._isBeingFiltered=!1,this._multiple=!1,this._valueOptionIndexMap={},this._isHoverForbidden=!1,this._disabled=!1,this._originalTabIndex=void 0,this._onClickOutside=e=>{e.composedPath().findIndex(e=>e===this)===-1&&(this._toggleDropdown(!1),window.removeEventListener(`click`,this._onClickOutside))},this._onMouseMove=()=>{this._isHoverForbidden=!1,window.removeEventListener(`mousemove`,this._onMouseMove)},this._onComponentKeyDown=e=>{[` `,`ArrowUp`,`ArrowDown`,`Escape`].includes(e.key)&&(e.stopPropagation(),e.preventDefault()),e.key===`Enter`&&this._onEnterKeyDown(e),e.key===` `&&this._onSpaceKeyDown(),e.key===`Escape`&&this._toggleDropdown(!1),e.key===`ArrowUp`&&this._onArrowUpKeyDown(),e.key===`ArrowDown`&&this._onArrowDownKeyDown()},this._onComponentFocus=()=>{this.focused=!0},this._onComponentBlur=()=>{this.focused=!1},this.addEventListener(`vsc-option-state-change`,e=>{e.stopPropagation(),this._setStateFromSlottedElements(),this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._onComponentKeyDown),this.addEventListener(`focus`,this._onComponentFocus),this.addEventListener(`blur`,this._onComponentBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._onComponentKeyDown),this.removeEventListener(`focus`,this._onComponentFocus),this.removeEventListener(`blur`,this._onComponentBlur)}firstUpdated(e){this._firstUpdateCompleted=!0}willUpdate(e){e.has(`required`)&&this._firstUpdateCompleted&&this._manageRequired()}get _filteredOptions(){return this.combobox&&this._filterPattern!==``?jf(this._options,this._filterPattern,this._filter):this._options}get _currentOptions(){return this.combobox?this._filteredOptions:this._options}get _isSuggestedOptionVisible(){if(!this.combobox||!this.creatable)return!1;let e=this._valueOptionIndexMap[this._filterPattern]!==void 0,t=this._filterPattern.length>0;return!e&&t}_manageRequired(){}_setStateFromSlottedElements(){let e=[],t=0,n=this._assignedOptions??[],r=[],i=[];this._valueOptionIndexMap={},n.forEach((n,a)=>{let{innerText:o,description:s,disabled:c}=n,l=typeof n.value==`string`?n.value:o.trim(),u=n.selected??!1,d={label:o.trim(),value:l,description:s,selected:u,index:t,disabled:c};t=e.push(d),u&&!this._multiple&&(this._activeIndex=a),u&&(r.push(e.length-1),i.push(l)),this._valueOptionIndexMap[d.value]=d.index}),this._options=e,r.length>0&&(this._selectedIndex=r[0],this._selectedIndexes=r,this._value=i[0],this._values=i),this._multiple||this.combobox||r.length!==0||(this._selectedIndex=this._options.length>0?0:-1)}async _toggleDropdown(e){this.open=e,this.ariaExpanded=String(e),e&&!this._multiple&&(this._activeIndex=this._selectedIndex),!e||this._multiple||this.combobox||(this._activeIndex=this._selectedIndex,this._activeIndex>9&&(await this.updateComplete,this._listElement.scrollTop=Math.floor(this._activeIndex*Ff))),e?window.addEventListener(`click`,this._onClickOutside):window.removeEventListener(`click`,this._onClickOutside)}_createSuggestedOption(){let e=this._options.length,t=document.createElement(`vscode-option`);return t.value=this._filterPattern,Ju(this._filterPattern,t),this.appendChild(t),e}_dispatchChangeEvent(){this._multiple?this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{selectedIndexes:this._selectedIndexes,value:this._values}})):this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{selectedIndex:this._selectedIndex,value:this._value}})),this.dispatchEvent(new Event(`change`)),this.dispatchEvent(new Event(`input`))}async _createAndSelectSuggestedOption(){}_onFaceClick(){this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=0)}_toggleComboboxDropdown(){this._filterPattern=``,this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=-1)}_onComboboxButtonClick(){this._toggleComboboxDropdown()}_onComboboxButtonKeyDown(e){e.key===`Enter`&&this._toggleComboboxDropdown()}_onOptionMouseOver(e){if(this._isHoverForbidden)return;let t=e.target;t.matches(`.option`)&&(t.matches(`.placeholder`)?(this._isPlaceholderOptionActive=!0,this._activeIndex=-1):(this._isPlaceholderOptionActive=!1,this._activeIndex=Number(this.combobox?t.dataset.filteredIndex:t.dataset.index)))}_onPlaceholderOptionMouseOut(){this._isPlaceholderOptionActive=!1}_onNoOptionsClick(e){e.stopPropagation()}_onEnterKeyDown(e){if(this._isBeingFiltered=!1,e?.composedPath&&e.composedPath().find(e=>!!e.matches&&e.matches(`vscode-button.button-accept`)))return;let t=this.combobox?this._filteredOptions:this._options,n=!this.open;this._toggleDropdown(n),this._multiple||n||this._selectedIndex===this._activeIndex||(this._selectedIndex=this._activeIndex>-1?t[this._activeIndex].index:-1,this._value=this._selectedIndex>-1?this._options[this._selectedIndex].value:``,this._dispatchChangeEvent()),this.combobox&&(this._isPlaceholderOptionActive?this._createAndSelectSuggestedOption():(this._multiple||n||(this._selectedIndex=this._activeIndex>-1?this._filteredOptions[this._activeIndex].index:-1),!this._multiple&&n&&this.updateComplete.then(()=>{this._scrollActiveElementToTop()}))),this._multiple&&n&&(this._activeIndex=0)}_onSpaceKeyDown(){if(this.open){if(this.open&&this._multiple&&this._activeIndex>-1){let e=this.combobox?this._filteredOptions:this._options,t=e[this._activeIndex],n=[];this._options[t.index].selected=!t.selected,e.forEach(({index:e})=>{let{selected:t}=this._options[e];t&&n.push(e)}),this._selectedIndexes=n}}else this._toggleDropdown(!0)}_scrollActiveElementToTop(){this._listElement.scrollTop=Math.floor(this._activeIndex*Ff)}async _adjustOptionListScrollPos(e,t){let n=this.combobox?this._filteredOptions.length:this._options.length;if(this._isSuggestedOptionVisible&&(n+=1),n<=10)return;this._isHoverForbidden=!0,window.addEventListener(`mousemove`,this._onMouseMove);let r=this._listElement.scrollTop,i=t*Ff,a=i>=r&&i<=r+220-Ff;e===`down`&&(a||(this._listElement.scrollTop=t*Ff-198)),e===`up`&&(a||(this._listElement.scrollTop=Math.floor(this._activeIndex*Ff)))}_onArrowUpKeyDown(){if(this.open){if(this._activeIndex<=0&&(!this.combobox||!this.creatable))return;if(this._isPlaceholderOptionActive){let e=this._currentOptions.length-1;this._activeIndex=e,this._isPlaceholderOptionActive=!1}else{let e=Pf(this.combobox?this._filteredOptions:this._options,this._activeIndex);e>-1&&(this._activeIndex=e,this._adjustOptionListScrollPos(`up`,e))}}}_onArrowDownKeyDown(){let e=this.combobox?this._filteredOptions.length:this._options.length,t=this.combobox?this._filteredOptions:this._options,n=this._isSuggestedOptionVisible;if(n&&(e+=1),this.open){if(this._isPlaceholderOptionActive&&this._activeIndex===-1)return;if(n&&this._activeIndex===e-2)this._isPlaceholderOptionActive=!0,this._adjustOptionListScrollPos(`down`,e-1),this._activeIndex=-1;else if(this._activeIndex<e-1){let e=Nf(t,this._activeIndex);e>-1&&(this._activeIndex=e,this._adjustOptionListScrollPos(`down`,e))}}}_onSlotChange(){this._setStateFromSlottedElements(),this.requestUpdate()}_onComboboxInputFocus(e){e.target.select(),this._isBeingFiltered=!1,this._filterPattern=``}_onComboboxInputBlur(){this._isBeingFiltered=!1}_onComboboxInputInput(e){this._isBeingFiltered=!0,this._filterPattern=e.target.value,this._activeIndex=-1,this._toggleDropdown(!0)}_onComboboxInputClick(){this._isBeingFiltered=this._filterPattern!==``,this._toggleDropdown(!0)}_onOptionClick(e){this._isBeingFiltered=!1}_renderOptions(){let e=this.combobox?this._filteredOptions:this._options;return I`
      <ul
        class="options"
        @click=${this._onOptionClick}
        @mouseover=${this._onOptionMouseOver}
      >
        ${Of(e,e=>e.index,(e,t)=>{var n;let r={active:t===this._activeIndex&&!e.disabled,disabled:e.disabled,option:!0,selected:e.selected},i={"checkbox-icon":!0,checked:e.selected},a=(n=e.ranges)?.length?((e,t)=>{let n=[],r=t.length;return r<1?I`${e}`:(t.forEach((i,a)=>{let o=e.substring(i[0],i[1]);a===0&&i[0]!==0&&n.push(...Mf(e.substring(0,t[0][0]))),a>0&&a<r&&i[0]-t[a-1][1]!=0&&n.push(...Mf(e.substring(t[a-1][1],i[0]))),n.push(I`<b>${Mf(o)}</b>`),a===r-1&&i[1]<e.length&&n.push(...Mf(e.substring(i[1],e.length)))}),n)})(e.label,e.ranges??[]):e.label;return I`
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
          ${bf}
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
    `}};X([R({type:String,reflect:!0,attribute:`aria-expanded`})],Z.prototype,`ariaExpanded`,void 0),X([R({type:Boolean,reflect:!0})],Z.prototype,`creatable`,void 0),X([R({type:Boolean,reflect:!0})],Z.prototype,`combobox`,void 0),X([R({type:Boolean,reflect:!0})],Z.prototype,`disabled`,null),X([R({type:Boolean,reflect:!0})],Z.prototype,`invalid`,void 0),X([R()],Z.prototype,`filter`,null),X([R({type:Boolean,reflect:!0})],Z.prototype,`focused`,void 0),X([R({type:Boolean,reflect:!0})],Z.prototype,`open`,void 0),X([R({type:Array})],Z.prototype,`options`,null),X([R({reflect:!0})],Z.prototype,`position`,void 0),X([R({type:Number,attribute:!0,reflect:!0})],Z.prototype,`tabIndex`,void 0),X([rd({flatten:!0,selector:`vscode-option`})],Z.prototype,`_assignedOptions`,void 0),X([z()],Z.prototype,`_activeIndex`,void 0),X([z()],Z.prototype,`_currentDescription`,void 0),X([z()],Z.prototype,`_filter`,void 0),X([z()],Z.prototype,`_filteredOptions`,null),X([z()],Z.prototype,`_filterPattern`,void 0),X([z()],Z.prototype,`_selectedIndex`,void 0),X([z()],Z.prototype,`_selectedIndexes`,void 0),X([z()],Z.prototype,`_options`,void 0),X([z()],Z.prototype,`_value`,void 0),X([z()],Z.prototype,`_values`,void 0),X([z()],Z.prototype,`_listScrollTop`,void 0),X([z()],Z.prototype,`_isPlaceholderOptionActive`,void 0),X([z()],Z.prototype,`_isBeingFiltered`,void 0),X([td(`.options`)],Z.prototype,`_listElement`,void 0);var If=[H,F`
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
  `],Lf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Rf=class extends Z{set selectedIndexes(e){let t=[];e.forEach(e=>{this._options[e]!==void 0&&(t.includes(e)||(this._options[e].selected=!0,t.push(e)))}),this._selectedIndexes=t}get selectedIndexes(){return this._selectedIndexes}set value(e){let t=Array.isArray(e)?e.map(e=>String(e)):[String(e)];this._values=[],this._selectedIndexes.forEach(e=>{this._options[e].selected=!1}),this._selectedIndexes=[],t.forEach(e=>{typeof this._valueOptionIndexMap[e]==`number`&&(this._selectedIndexes.push(this._valueOptionIndexMap[e]),this._options[this._valueOptionIndexMap[e]].selected=!0,this._values.push(e))}),this._selectedIndexes.length>0?this._requestedValueToSetLater=[]:this._requestedValueToSetLater=Array.isArray(e)?e:[e],this._setFormValue(),this._manageRequired()}get value(){return this._values}get form(){return this._internals.form}get type(){return`select-multiple`}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.defaultValue=[],this.required=!1,this.name=void 0,this._requestedValueToSetLater=[],this._onOptionClick=e=>{let t=e.composedPath().find(e=>`matches`in e&&e.matches(`li.option`));if(!t)return;if(t.classList.contains(`placeholder`))return void this._createAndSelectSuggestedOption();let n=Number(t.dataset.index);if(this._options[n]){if(this._options[n].disabled)return;this._options[n].selected=!this._options[n].selected}this._selectedIndexes=[],this._values=[],this._options.forEach(e=>{e.selected&&(this._selectedIndexes.push(e.index),this._values.push(e.value))}),this._setFormValue(),this._manageRequired(),this._dispatchChangeEvent()},this._multiple=!0,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._setDefaultValue(),this._manageRequired()})}formResetCallback(){this.updateComplete.then(()=>{this.value=this.defaultValue})}formStateRestoreCallback(e,t){let n=Array.from(e.entries()).map(e=>String(e[1]));this.updateComplete.then(()=>{this.value=n})}_setDefaultValue(){if(Array.isArray(this.defaultValue)&&this.defaultValue.length>0){let e=this.defaultValue.map(e=>String(e));this.value=e}}_manageRequired(){let{value:e}=this;e.length===0&&this.required?this._internals.setValidity({valueMissing:!0},`Please select an item in the list.`,this._faceElement):this._internals.setValidity({})}_setFormValue(){let e=new FormData;this._values.forEach(t=>{e.append(this.name??``,t)}),this._internals.setFormValue(e)}async _createAndSelectSuggestedOption(){var e;super._createAndSelectSuggestedOption();let t=this._createSuggestedOption();await this.updateComplete,this.selectedIndexes=[...this.selectedIndexes,t],this._dispatchChangeEvent();let n=new CustomEvent(`vsc-multi-select-create-option`,{detail:{value:(e=this._options[t])?.value??``}});this.dispatchEvent(n),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){super._onSlotChange(),this._requestedValueToSetLater.length>0&&this.options.forEach((e,t)=>{this._requestedValueToSetLater.includes(e.value)&&(this._selectedIndexes.push(t),this._values.push(e.value),this._options[t].selected=!0,this._requestedValueToSetLater=this._requestedValueToSetLater.filter(t=>t!==e.value))})}_onMultiAcceptClick(){this._toggleDropdown(!1)}_onMultiDeselectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!1})),this._manageRequired(),this._dispatchChangeEvent()}_onMultiSelectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!0})),this._options.forEach((e,t)=>{this._selectedIndexes.push(t),this._values.push(e.value),this._dispatchChangeEvent()}),this._setFormValue(),this._manageRequired()}_renderLabel(){switch(this._selectedIndexes.length){case 0:return I`<span class="select-face-badge no-item"
          >No items selected</span
        >`;case 1:return I`<span class="select-face-badge">1 item selected</span>`;default:return I`<span class="select-face-badge"
          >${this._selectedIndexes.length} items selected</span
        >`}}_renderSelectFace(){return I`
      <div
        class="select-face face multiselect"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        ${this._renderLabel()} ${bf}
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
        `:I`${L}`}};Rf.styles=If,Rf.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},Rf.formAssociated=!0,Lf([R({type:Array,attribute:`default-value`})],Rf.prototype,`defaultValue`,void 0),Lf([R({type:Boolean,reflect:!0})],Rf.prototype,`required`,void 0),Lf([R({reflect:!0})],Rf.prototype,`name`,void 0),Lf([R({type:Array,attribute:!1})],Rf.prototype,`selectedIndexes`,null),Lf([R({type:Array})],Rf.prototype,`value`,null),Lf([td(`.face`)],Rf.prototype,`_faceElement`,void 0),Rf=Lf([V(`vscode-multi-select`)],Rf);const zf=[H,F`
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
  `];var Bf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Vf=class extends B{constructor(){super(...arguments),this.ariaLabel=`Loading`,this.ariaLive=`assertive`,this.role=`alert`}render(){return I`<svg class="progress" part="progress" viewBox="0 0 16 16">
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
    </svg>`}};Vf.styles=zf,Bf([R({reflect:!0,attribute:`aria-label`})],Vf.prototype,`ariaLabel`,void 0),Bf([R({reflect:!0,attribute:`aria-live`})],Vf.prototype,`ariaLive`,void 0),Bf([R({reflect:!0})],Vf.prototype,`role`,void 0),Vf=Bf([V(`vscode-progress-ring`)],Vf);const Hf=[H,kd,F`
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
  `];var Uf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Wf=class extends Od(Ed){constructor(){super(),this.autofocus=!1,this.checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name=``,this.value=``,this.disabled=!1,this.required=!1,this.role=`radio`,this.tabIndex=0,this._slottedText=``,this.type=`radio`,this._handleClick=()=>{this.disabled||this.checked||(this._checkButton(),this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event(`change`,{bubbles:!0})))},this._handleKeyDown=e=>{var t;this.disabled||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),e.key!==` `||this.checked||(this.checked=!0,this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event(`change`,{bubbles:!0}))),e.key===`Enter`&&(t=this._internals.form)?.requestSubmit())},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleKeyDown),this.addEventListener(`click`,this._handleClick),this._handleValueChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._handleKeyDown),this.removeEventListener(`click`,this._handleClick)}update(e){super.update(e),e.has(`checked`)&&this._handleValueChange(),e.has(`required`)&&this._handleValueChange()}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}formResetCallback(){this._getRadios().forEach(e=>{e.checked=e.defaultChecked}),this.updateComplete.then(()=>{this._handleValueChange()})}formStateRestoreCallback(e,t){this.value===e&&e!==``&&(this.checked=!0)}_dispatchCustomEvent(){this.dispatchEvent(new CustomEvent(`vsc-change`,{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_getRadios(){let e=this.getRootNode({composed:!0});if(!e)return[];let t=e.querySelectorAll(`vscode-radio[name="${this.name}"]`);return Array.from(t)}_uncheckOthers(e){e.forEach(e=>{e!==this&&(e.checked=!1)})}_checkButton(){let e=this._getRadios();this.checked=!0,e.forEach(e=>{e!==this&&(e.checked=!1)})}setComponentValidity(e){e?this._internals.setValidity({}):this._internals.setValidity({valueMissing:!0},`Please select one of these options.`,this._inputEl)}_setGroupValidity(e,t){this.updateComplete.then(()=>{e.forEach(e=>{e.setComponentValidity(t)})})}_setActualFormValue(){let e=``;e=this.checked?this.value?this.value:`on`:null,this._internals.setFormValue(e)}_handleValueChange(){let e=this._getRadios(),t=e.some(e=>e.required);if(this._setActualFormValue(),this.checked)this._uncheckOthers(e),this._setGroupValidity(e,!0);else{let n=!!e.find(e=>e.checked),r=t&&!n;this._setGroupValidity(e,!r)}}render(){let e=U({icon:!0,checked:this.checked}),t=U({"label-inner":!0,"is-slot-empty":this._slottedText===``});return I`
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
    `}};Wf.styles=Hf,Wf.formAssociated=!0,Wf.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},Uf([R({type:Boolean,reflect:!0})],Wf.prototype,`autofocus`,void 0),Uf([R({type:Boolean,reflect:!0})],Wf.prototype,`checked`,void 0),Uf([R({type:Boolean,reflect:!0,attribute:`default-checked`})],Wf.prototype,`defaultChecked`,void 0),Uf([R({type:Boolean,reflect:!0})],Wf.prototype,`invalid`,void 0),Uf([R({reflect:!0})],Wf.prototype,`name`,void 0),Uf([R()],Wf.prototype,`value`,void 0),Uf([R({type:Boolean,reflect:!0})],Wf.prototype,`disabled`,void 0),Uf([R({type:Boolean,reflect:!0})],Wf.prototype,`required`,void 0),Uf([R({reflect:!0})],Wf.prototype,`role`,void 0),Uf([R({type:Number,reflect:!0})],Wf.prototype,`tabIndex`,void 0),Uf([z()],Wf.prototype,`_slottedText`,void 0),Uf([td(`#input`)],Wf.prototype,`_inputEl`,void 0),Uf([R()],Wf.prototype,`type`,void 0),Wf=Uf([V(`vscode-radio`)],Wf);var Gf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Kf=class extends Z{set selectedIndex(e){this._selectedIndex=e,this._options[e]?(this._activeIndex=e,this._value=this._options[e].value,this._internals.setFormValue(this._value),this._manageRequired()):(this._value=``,this._internals.setFormValue(``),this._manageRequired())}get selectedIndex(){return this._selectedIndex}set value(e){this._options[this._selectedIndex]&&(this._options[this._selectedIndex].selected=!1),this._selectedIndex=this._options.findIndex(t=>t.value===e),this._selectedIndex>-1?(this._options[this._selectedIndex].selected=!0,this._value=e,this._requestedValueToSetLater=``):(this._value=``,this._requestedValueToSetLater=e),this._internals.setFormValue(this._value),this._manageRequired()}get value(){var e;return this._options[this._selectedIndex]?(e=this._options[this._selectedIndex])?.value??``:``}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}updateInputValue(){if(!this.combobox)return;let e=this.renderRoot.querySelector(`.combobox-input`);e&&(e.value=this._options[this._selectedIndex]?this._options[this._selectedIndex].label:``)}constructor(){super(),this.defaultValue=``,this.role=`listbox`,this.name=void 0,this.required=!1,this._requestedValueToSetLater=``,this._multiple=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._manageRequired()})}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this.value=e})}get type(){return`select-one`}get form(){return this._internals.form}async _createAndSelectSuggestedOption(){var e;let t=this._createSuggestedOption();await this.updateComplete,this.selectedIndex=t,this._dispatchChangeEvent();let n=new CustomEvent(`vsc-single-select-create-option`,{detail:{value:(e=this._options[t])?.value??``}});this.dispatchEvent(n),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){if(super._onSlotChange(),this._requestedValueToSetLater){let e=this._options.findIndex(e=>e.value===this._requestedValueToSetLater);e>0&&(this._selectedIndex=e,this._requestedValueToSetLater=``)}this._selectedIndex>-1&&this._options.length>0?(this._internals.setFormValue(this._options[this._selectedIndex].value),this._manageRequired()):(this._internals.setFormValue(null),this._manageRequired())}_onArrowUpKeyDown(){if(super._onArrowUpKeyDown(),this.open||this._selectedIndex<=0)return;let e=Pf(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern=``,this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:``,this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onArrowDownKeyDown(){if(super._onArrowDownKeyDown(),this.open||this._selectedIndex>=this._options.length-1)return;let e=Nf(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern=``,this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:``,this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onEnterKeyDown(e){super._onEnterKeyDown(e),this.updateInputValue(),this._internals.setFormValue(this._value),this._manageRequired()}_onOptionClick(e){super._onOptionClick(e);let t=e.composedPath().find(e=>{if(`matches`in e)return e.matches(`li.option`)});!t||t.matches(`.disabled`)||(t.classList.contains(`placeholder`)?this.creatable&&this._createAndSelectSuggestedOption():(this._selectedIndex=Number(t.dataset.index),this._value=this._options[this._selectedIndex].value,this._toggleDropdown(!1),this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()))}_manageRequired(){let{value:e}=this;e===``&&this.required?this._internals.setValidity({valueMissing:!0},`Please select an item in the list.`,this._face):this._internals.setValidity({})}_renderSelectFace(){var e;let t=(e=this._options[this._selectedIndex])?.label??``;return I`
      <div
        class="select-face face"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        <span class="text">${t}</span> ${bf}
      </div>
    `}};Kf.styles=If,Kf.shadowRootOptions={...Xu.shadowRootOptions,delegatesFocus:!0},Kf.formAssociated=!0,Gf([R({attribute:`default-value`})],Kf.prototype,`defaultValue`,void 0),Gf([R({type:String,attribute:!0,reflect:!0})],Kf.prototype,`role`,void 0),Gf([R({reflect:!0})],Kf.prototype,`name`,void 0),Gf([R({type:Number,attribute:`selected-index`})],Kf.prototype,`selectedIndex`,null),Gf([R({type:String})],Kf.prototype,`value`,null),Gf([R({type:Boolean,reflect:!0})],Kf.prototype,`required`,void 0),Gf([td(`.face`)],Kf.prototype,`_face`,void 0),Kf=Gf([V(`vscode-single-select`)],Kf);const qf=[H,F`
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
  `];var Jf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Yf=class extends B{constructor(){super(...arguments),this.shadow=!0,this.scrolled=!1,this._isDragging=!1,this._thumbHeight=0,this._thumbY=0,this._thumbVisible=!1,this._thumbFade=!1,this._thumbActive=!1,this._scrollThumbStartY=0,this._mouseStartY=0,this._scrollbarVisible=!0,this._scrollbarTrackZ=0,this._resizeObserverCallback=()=>{this._updateScrollbar()},this._onSlotChange=()=>{this._zIndexFix()},this._onScrollThumbMouseMoveBound=this._onScrollThumbMouseMove.bind(this),this._onScrollThumbMouseUpBound=this._onScrollThumbMouseUp.bind(this),this._onComponentMouseOverBound=this._onComponentMouseOver.bind(this),this._onComponentMouseOutBound=this._onComponentMouseOut.bind(this)}set scrollPos(e){this._scrollableContainer.scrollTop=e}get scrollPos(){return this._scrollableContainer?this._scrollableContainer.scrollTop:0}get scrollMax(){return this._scrollableContainer?this._scrollableContainer.scrollHeight:0}connectedCallback(){super.connectedCallback(),this._hostResizeObserver=new ResizeObserver(this._resizeObserverCallback),this._contentResizeObserver=new ResizeObserver(this._resizeObserverCallback),this.requestUpdate(),this.updateComplete.then(()=>{this._scrollableContainer.addEventListener(`scroll`,this._onScrollableContainerScroll.bind(this)),this._hostResizeObserver.observe(this),this._contentResizeObserver.observe(this._contentElement)}),this.addEventListener(`mouseover`,this._onComponentMouseOverBound),this.addEventListener(`mouseout`,this._onComponentMouseOutBound)}disconnectedCallback(){super.disconnectedCallback(),this._hostResizeObserver.unobserve(this),this._hostResizeObserver.disconnect(),this._contentResizeObserver.unobserve(this._contentElement),this._contentResizeObserver.disconnect(),this.removeEventListener(`mouseover`,this._onComponentMouseOverBound),this.removeEventListener(`mouseout`,this._onComponentMouseOutBound)}_updateScrollbar(){let e=this.getBoundingClientRect(),t=this._contentElement.getBoundingClientRect();e.height>=t.height?this._scrollbarVisible=!1:(this._scrollbarVisible=!0,this._thumbHeight=e.height*(e.height/t.height)),this.requestUpdate()}_zIndexFix(){let e=0;this._assignedElements.forEach(t=>{if(`style`in t){let n=window.getComputedStyle(t).zIndex;/([0-9-])+/g.test(n)&&(e=Number(n)>e?Number(n):e)}}),this._scrollbarTrackZ=e+1,this.requestUpdate()}_onScrollThumbMouseDown(e){let t=this.getBoundingClientRect(),n=this._scrollThumbElement.getBoundingClientRect();this._mouseStartY=e.screenY,this._scrollThumbStartY=n.top-t.top,this._isDragging=!0,this._thumbActive=!0,document.addEventListener(`mousemove`,this._onScrollThumbMouseMoveBound),document.addEventListener(`mouseup`,this._onScrollThumbMouseUpBound)}_onScrollThumbMouseMove(e){let t=this._scrollThumbStartY+(e.screenY-this._mouseStartY),n=0,r=this.getBoundingClientRect().height,i=this._scrollThumbElement.getBoundingClientRect().height,a=this._contentElement.getBoundingClientRect().height;n=t<0?0:t>r-i?r-i:t,this._thumbY=n,this._scrollableContainer.scrollTop=n/(r-i)*(a-r)}_onScrollThumbMouseUp(e){this._isDragging=!1,this._thumbActive=!1;let t=this.getBoundingClientRect(),{x:n,y:r,width:i,height:a}=t,{pageX:o,pageY:s}=e;(o>n+i||o<n||s>r+a||s<r)&&(this._thumbFade=!0,this._thumbVisible=!1),document.removeEventListener(`mousemove`,this._onScrollThumbMouseMoveBound),document.removeEventListener(`mouseup`,this._onScrollThumbMouseUpBound)}_onScrollableContainerScroll(){let e=this._scrollableContainer.scrollTop;this.scrolled=e>0;let t=this.getBoundingClientRect().height,n=this._scrollThumbElement.getBoundingClientRect().height,r=e/(this._contentElement.getBoundingClientRect().height-t);this._thumbY=r*(t-n)}_onComponentMouseOver(){this._thumbVisible=!0,this._thumbFade=!1}_onComponentMouseOut(){this._thumbActive||(this._thumbVisible=!1,this._thumbFade=!0)}render(){return I`
      <div
        class="scrollable-container"
        .style=${hd({userSelect:this._isDragging?`none`:`auto`})}
      >
        <div
          class=${U({shadow:!0,visible:this.scrolled})}
          .style=${hd({zIndex:String(this._scrollbarTrackZ)})}
        ></div>
        ${this._isDragging?I`<div class="prevent-interaction"></div>`:L}
        <div
          class=${U({"scrollbar-track":!0,hidden:!this._scrollbarVisible})}
        >
          <div
            class=${U({"scrollbar-thumb":!0,visible:this._thumbVisible,fade:this._thumbFade,active:this._thumbActive})}
            .style=${hd({height:`${this._thumbHeight}px`,top:`${this._thumbY}px`})}
            @mousedown=${this._onScrollThumbMouseDown}
          ></div>
        </div>
        <div class="content">
          <slot @slotchange=${this._onSlotChange}></slot>
        </div>
      </div>
    `}};Yf.styles=qf,Jf([R({type:Boolean,reflect:!0})],Yf.prototype,`shadow`,void 0),Jf([R({type:Boolean,reflect:!0})],Yf.prototype,`scrolled`,void 0),Jf([R({type:Number,attribute:`scroll-pos`})],Yf.prototype,`scrollPos`,null),Jf([R({type:Number,attribute:`scroll-max`})],Yf.prototype,`scrollMax`,null),Jf([z()],Yf.prototype,`_isDragging`,void 0),Jf([z()],Yf.prototype,`_thumbHeight`,void 0),Jf([z()],Yf.prototype,`_thumbY`,void 0),Jf([z()],Yf.prototype,`_thumbVisible`,void 0),Jf([z()],Yf.prototype,`_thumbFade`,void 0),Jf([z()],Yf.prototype,`_thumbActive`,void 0),Jf([td(`.content`)],Yf.prototype,`_contentElement`,void 0),Jf([td(`.scrollbar-thumb`,!0)],Yf.prototype,`_scrollThumbElement`,void 0),Jf([td(`.scrollable-container`)],Yf.prototype,`_scrollableContainer`,void 0),Jf([rd()],Yf.prototype,`_assignedElements`,void 0),Yf=Jf([V(`vscode-scrollable`)],Yf);const Xf=[H,F`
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
  `];var Zf,Qf=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const $f=e=>{if(!e)return{value:0,unit:`pixel`};let t,n;return e.endsWith(`%`)?(t=`percent`,n=+e.substring(0,e.length-1)):e.endsWith(`px`)?(t=`pixel`,n=+e.substring(0,e.length-2)):(t=`pixel`,n=+e),{unit:t,value:isNaN(n)?0:n}},ep=(e,t)=>t===0?0:Math.min(100,e/t*100),tp=(e,t)=>t*(e/100);let np=Zf=class extends B{set split(e){this._split!==e&&(this._split=e,this.resetHandlePosition())}get split(){return this._split}set handlePosition(e){this._rawHandlePosition=e,this._handlePositionPropChanged()}get handlePosition(){return this._rawHandlePosition}set fixedPane(e){this._fixedPane=e,this._fixedPanePropChanged()}get fixedPane(){return this._fixedPane}constructor(){super(),this._split=`vertical`,this.resetOnDblClick=!1,this.handleSize=4,this.initialHandlePosition=`50%`,this._fixedPane=`none`,this._handlePosition=0,this._isDragActive=!1,this._hover=!1,this._hide=!1,this._boundRect=new DOMRect,this._handleOffset=0,this._wrapperObserved=!1,this._fixedPaneSize=0,this._handleResize=e=>{let t=e[0].contentRect,{width:n,height:r}=t;this._boundRect=t;let i=this.split===`vertical`?n:r;this.fixedPane===`start`&&(this._handlePosition=this._fixedPaneSize),this.fixedPane===`end`&&(this._handlePosition=i-this._fixedPaneSize)},this._handleMouseUp=e=>{this._isDragActive=!1,e.target!==this&&(this._hover=!1,this._hide=!0),window.removeEventListener(`mouseup`,this._handleMouseUp),window.removeEventListener(`mousemove`,this._handleMouseMove);let{width:t,height:n}=this._boundRect,r=this.split===`vertical`?t:n,i=ep(this._handlePosition,r);this.dispatchEvent(new CustomEvent(`vsc-split-layout-change`,{detail:{position:this._handlePosition,positionInPercentage:i},composed:!0}))},this._handleMouseMove=e=>{let{clientX:t,clientY:n}=e,{left:r,top:i,height:a,width:o}=this._boundRect,s=this.split===`vertical`,c=s?o:a,l=s?t-r:n-i;this._handlePosition=Math.max(0,Math.min(l-this._handleOffset+this.handleSize/2,c)),this.fixedPane===`start`&&(this._fixedPaneSize=this._handlePosition),this.fixedPane===`end`&&(this._fixedPaneSize=c-this._handlePosition)},this._resizeObserver=new ResizeObserver(this._handleResize)}resetHandlePosition(){if(!this._wrapperEl)return void(this._handlePosition=0);let{width:e,height:t}=this._wrapperEl.getBoundingClientRect(),n=this.split===`vertical`?e:t,{value:r,unit:i}=$f(this.initialHandlePosition??`50%`);this._handlePosition=i===`percent`?tp(r,n):r}connectedCallback(){super.connectedCallback()}firstUpdated(e){this.fixedPane!==`none`&&(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0),this._boundRect=this._wrapperEl.getBoundingClientRect();let{value:t,unit:n}=this.handlePosition?$f(this.handlePosition):$f(this.initialHandlePosition);this._setPosition(t,n),this._initFixedPane()}_handlePositionPropChanged(){if(this.handlePosition&&this._wrapperEl){this._boundRect=this._wrapperEl.getBoundingClientRect();let{value:e,unit:t}=$f(this.handlePosition);this._setPosition(e,t)}}_fixedPanePropChanged(){this._wrapperEl&&this._initFixedPane()}_initFixedPane(){if(this.fixedPane===`none`)this._wrapperObserved&&(this._resizeObserver.unobserve(this._wrapperEl),this._wrapperObserved=!1);else{let{width:e,height:t}=this._boundRect,n=this.split===`vertical`?e:t;this._fixedPaneSize=this.fixedPane===`start`?this._handlePosition:n-this._handlePosition,this._wrapperObserved||(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0)}}_setPosition(e,t){let{width:n,height:r}=this._boundRect,i=this.split===`vertical`?n:r;this._handlePosition=t===`percent`?tp(e,i):e}_handleMouseOver(){this._hover=!0,this._hide=!1}_handleMouseOut(e){e.buttons!==1&&(this._hover=!1,this._hide=!0)}_handleMouseDown(e){e.stopPropagation(),e.preventDefault(),this._boundRect=this._wrapperEl.getBoundingClientRect();let{left:t,top:n}=this._boundRect,{left:r,top:i}=this._handleEl.getBoundingClientRect(),a=e.clientX-t,o=e.clientY-n;this.split===`vertical`&&(this._handleOffset=a-(r-t)),this.split===`horizontal`&&(this._handleOffset=o-(i-n)),this._isDragActive=!0,window.addEventListener(`mouseup`,this._handleMouseUp),window.addEventListener(`mousemove`,this._handleMouseMove)}_handleDblClick(){this.resetOnDblClick&&this.resetHandlePosition()}_handleSlotChange(){[...this._nestedLayoutsAtStart,...this._nestedLayoutsAtEnd].forEach(e=>{e instanceof Zf&&e.resetHandlePosition()})}render(){let{width:e,height:t}=this._boundRect,n=this.split===`vertical`?e:t,r=this.fixedPane===`none`?`${ep(this._handlePosition,n)}%`:`${this._handlePosition}px`,i=``;i=this.fixedPane===`start`?`0 0 ${this._fixedPaneSize}px`:`1 1 ${ep(this._handlePosition,n)}%`;let a=``;a=this.fixedPane===`end`?`0 0 ${this._fixedPaneSize}px`:`1 1 ${ep(n-this._handlePosition,n)}%`;let o={left:this.split===`vertical`?r:`0`,top:this.split===`vertical`?`0`:r},s=this.handleSize??4;this.split===`vertical`&&(o.marginLeft=0-s/2+`px`,o.width=`${s}px`),this.split===`horizontal`&&(o.height=`${s}px`,o.marginTop=0-s/2+`px`);let c=U({"handle-overlay":!0,active:this._isDragActive,"split-vertical":this.split===`vertical`,"split-horizontal":this.split===`horizontal`}),l=U({handle:!0,hover:this._hover,hide:this._hide,"split-vertical":this.split===`vertical`,"split-horizontal":this.split===`horizontal`}),u={wrapper:!0,horizontal:this.split===`horizontal`};return I`
      <div class=${U(u)}>
        <div class="start" .style=${hd({flex:i})}>
          <slot name="start" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class="end" .style=${hd({flex:a})}>
          <slot name="end" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class=${c}></div>
        <div
          class=${l}
          .style=${hd(o)}
          @mouseover=${this._handleMouseOver}
          @mouseout=${this._handleMouseOut}
          @mousedown=${this._handleMouseDown}
          @dblclick=${this._handleDblClick}
        ></div>
      </div>
    `}};np.styles=Xf,Qf([R({reflect:!0})],np.prototype,`split`,null),Qf([R({type:Boolean,reflect:!0,attribute:`reset-on-dbl-click`})],np.prototype,`resetOnDblClick`,void 0),Qf([R({type:Number,reflect:!0,attribute:`handle-size`})],np.prototype,`handleSize`,void 0),Qf([R({reflect:!0,attribute:`initial-handle-position`})],np.prototype,`initialHandlePosition`,void 0),Qf([R({attribute:`handle-position`})],np.prototype,`handlePosition`,null),Qf([R({attribute:`fixed-pane`})],np.prototype,`fixedPane`,null),Qf([z()],np.prototype,`_handlePosition`,void 0),Qf([z()],np.prototype,`_isDragActive`,void 0),Qf([z()],np.prototype,`_hover`,void 0),Qf([z()],np.prototype,`_hide`,void 0),Qf([td(`.wrapper`)],np.prototype,`_wrapperEl`,void 0),Qf([td(`.handle`)],np.prototype,`_handleEl`,void 0),Qf([rd({slot:`start`,selector:`vscode-split-layout`})],np.prototype,`_nestedLayoutsAtStart`,void 0),Qf([rd({slot:`end`,selector:`vscode-split-layout`})],np.prototype,`_nestedLayoutsAtEnd`,void 0),np=Zf=Qf([V(`vscode-split-layout`)],np);const rp=[H,F`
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
  `];var ip=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let ap=class extends B{constructor(){super(...arguments),this.active=!1,this.ariaControls=``,this.panel=!1,this.role=`tab`,this.tabId=-1}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`active`){let e=n!==null;this.ariaSelected=e?`true`:`false`,this.tabIndex=e?0:-1}}render(){return I`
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
    `}};ap.styles=rp,ip([R({type:Boolean,reflect:!0})],ap.prototype,`active`,void 0),ip([R({reflect:!0,attribute:`aria-controls`})],ap.prototype,`ariaControls`,void 0),ip([R({type:Boolean,reflect:!0})],ap.prototype,`panel`,void 0),ip([R({reflect:!0})],ap.prototype,`role`,void 0),ip([R({type:Number,reflect:!0,attribute:`tab-id`})],ap.prototype,`tabId`,void 0),ap=ip([V(`vscode-tab-header`)],ap);const op=[H,F`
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
  `];var sp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let cp=class extends B{constructor(){super(...arguments),this.hidden=!1,this.ariaLabelledby=``,this.panel=!1,this.role=`tabpanel`,this.tabIndex=0}render(){return I` <slot></slot> `}};cp.styles=op,sp([R({type:Boolean,reflect:!0})],cp.prototype,`hidden`,void 0),sp([R({reflect:!0,attribute:`aria-labelledby`})],cp.prototype,`ariaLabelledby`,void 0),sp([R({type:Boolean,reflect:!0})],cp.prototype,`panel`,void 0),sp([R({reflect:!0})],cp.prototype,`role`,void 0),sp([R({type:Number,reflect:!0})],cp.prototype,`tabIndex`,void 0),cp=sp([V(`vscode-tab-panel`)],cp);const lp=[H,F`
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
  `];var up=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let dp=class extends B{constructor(){super(...arguments),this.role=`rowgroup`}render(){return I` <slot></slot> `}};dp.styles=lp,up([R({reflect:!0})],dp.prototype,`role`,void 0),dp=up([V(`vscode-table-body`)],dp);const fp=[H,F`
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
  `];var pp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let mp=class extends B{constructor(){super(...arguments),this.role=`cell`,this.columnLabel=``,this.compact=!1}render(){let e=this.columnLabel?I`<div class="column-label" role="presentation">
          ${this.columnLabel}
        </div>`:L;return I`
      <div class="wrapper">
        ${e}
        <slot></slot>
      </div>
    `}};mp.styles=fp,pp([R({reflect:!0})],mp.prototype,`role`,void 0),pp([R({attribute:`column-label`})],mp.prototype,`columnLabel`,void 0),pp([R({type:Boolean,reflect:!0})],mp.prototype,`compact`,void 0),mp=pp([V(`vscode-table-cell`)],mp);const hp=[H,F`
    :host {
      background-color: var(--vscode-keybindingTable-headerBackground);
      display: table;
      table-layout: fixed;
      width: 100%;
    }
  `];var gp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let _p=class extends B{constructor(){super(...arguments),this.role=`rowgroup`}render(){return I` <slot></slot> `}};_p.styles=hp,gp([R({reflect:!0})],_p.prototype,`role`,void 0),_p=gp([V(`vscode-table-header`)],_p);const vp=[H,F`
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
  `];var yp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let bp=class extends B{constructor(){super(...arguments),this.role=`columnheader`}render(){return I`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};bp.styles=vp,yp([R({reflect:!0})],bp.prototype,`role`,void 0),bp=yp([V(`vscode-table-header-cell`)],bp);const xp=[H,F`
    :host {
      border-top-color: var(--vscode-editorGroup-border);
      border-top-style: solid;
      border-top-width: var(--vsc-row-border-top-width);
      display: var(--vsc-row-display);
      width: 100%;
    }
  `];var Sp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Cp=class extends B{constructor(){super(...arguments),this.role=`row`}render(){return I` <slot></slot> `}};Cp.styles=xp,Sp([R({reflect:!0})],Cp.prototype,`role`,void 0),Cp=Sp([V(`vscode-table-row`)],Cp);const wp=(e,t)=>typeof e!=`number`||Number.isNaN(e)?typeof e==`string`&&/^[0-9.]+$/.test(e)?Number(e)/t*100:typeof e==`string`&&/^[0-9.]+%$/.test(e)?Number(e.substring(0,e.length-1)):typeof e==`string`&&/^[0-9.]+px$/.test(e)?Number(e.substring(0,e.length-2))/t*100:null:e/t*100,Tp=[H,F`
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
  `];var Q=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let $=class extends B{constructor(){super(...arguments),this.role=`table`,this.resizable=!1,this.responsive=!1,this.bordered=!1,this.borderedColumns=!1,this.borderedRows=!1,this.breakpoint=300,this.minColumnWidth=`50px`,this.delayedResizing=!1,this.compact=!1,this.zebra=!1,this.zebraOdd=!1,this._sashPositions=[],this._isDragging=!1,this._sashHovers=[],this._columns=[],this._activeSashElementIndex=-1,this._activeSashCursorOffset=0,this._componentX=0,this._componentH=0,this._componentW=0,this._headerCells=[],this._cellsOfFirstRow=[],this._prevHeaderHeight=0,this._prevComponentHeight=0,this._componentResizeObserverCallback=()=>{this._memoizeComponentDimensions(),this._updateResizeHandlersSize(),this.responsive&&this._toggleCompactView(),this._resizeTableBody()},this._headerResizeObserverCallback=()=>{this._updateResizeHandlersSize()},this._bodyResizeObserverCallback=()=>{this._resizeTableBody()},this._onResizingMouseMove=e=>{e.stopPropagation(),this._updateActiveSashPosition(e.pageX),this.delayedResizing?this._resizeColumns(!1):this._resizeColumns(!0)},this._onResizingMouseUp=e=>{this._resizeColumns(!0),this._updateActiveSashPosition(e.pageX),this._sashHovers[this._activeSashElementIndex]=!1,this._isDragging=!1,this._activeSashElementIndex=-1,document.removeEventListener(`mousemove`,this._onResizingMouseMove),document.removeEventListener(`mouseup`,this._onResizingMouseUp)}}set columns(e){this._columns=e,this.isConnected&&this._initDefaultColumnSizes()}get columns(){return this._columns}connectedCallback(){super.connectedCallback(),this._memoizeComponentDimensions(),this._initDefaultColumnSizes()}disconnectedCallback(){var e,t,n;super.disconnectedCallback(),(e=this._componentResizeObserver)?.unobserve(this),(t=this._componentResizeObserver)?.disconnect(),(n=this._bodyResizeObserver)?.disconnect()}_px2Percent(e){return e/this._componentW*100}_percent2Px(e){return this._componentW*e/100}_memoizeComponentDimensions(){let e=this.getBoundingClientRect();this._componentH=e.height,this._componentW=e.width,this._componentX=e.x}_queryHeaderCells(){let e=this._assignedHeaderElements;return e&&e[0]?Array.from(e[0].querySelectorAll(`vscode-table-header-cell`)):[]}_getHeaderCells(){return this._headerCells.length||(this._headerCells=this._queryHeaderCells()),this._headerCells}_queryCellsOfFirstRow(){let e=this._assignedBodyElements;return e&&e[0]?Array.from(e[0].querySelectorAll(`vscode-table-row:first-child vscode-table-cell`)):[]}_getCellsOfFirstRow(){return this._cellsOfFirstRow.length||(this._cellsOfFirstRow=this._queryCellsOfFirstRow()),this._cellsOfFirstRow}_resizeTableBody(){let e=0,t=0,n=this.getBoundingClientRect().height;this._assignedHeaderElements&&this._assignedHeaderElements.length&&(e=this._assignedHeaderElements[0].getBoundingClientRect().height),this._assignedBodyElements&&this._assignedBodyElements.length&&(t=this._assignedBodyElements[0].getBoundingClientRect().height);let r=t-e-n;this._scrollableElement.style.height=r>0?n-e+`px`:`auto`}_initResizeObserver(){this._componentResizeObserver=new ResizeObserver(this._componentResizeObserverCallback),this._componentResizeObserver.observe(this),this._headerResizeObserver=new ResizeObserver(this._headerResizeObserverCallback),this._headerResizeObserver.observe(this._headerElement)}_calcColWidthPercentages(){let e=this._getHeaderCells().length,t=this.columns.slice(0,e),n=t.filter(e=>e===`auto`).length+e-t.length,r=100;if(t=t.map(e=>{let t=wp(e,this._componentW);return t===null?`auto`:(r-=t,t)}),t.length<e)for(let n=t.length;n<e;n++)t.push(`auto`);return t=t.map(e=>e===`auto`?r/n:e),t}_initHeaderCellSizes(e){this._getHeaderCells().forEach((t,n)=>{t.style.width=`${e[n]}%`})}_initBodyColumnSizes(e){this._getCellsOfFirstRow().forEach((t,n)=>{t.style.width=`${e[n]}%`})}_initSashes(e){let t=e.length,n=0;this._sashPositions=[],e.forEach((e,r)=>{if(r<t-1){let t=n+e;this._sashPositions.push(t),n=t}})}_initDefaultColumnSizes(){let e=this._calcColWidthPercentages();this._initHeaderCellSizes(e),this._initBodyColumnSizes(e),this._initSashes(e)}_updateResizeHandlersSize(){let e=this._headerElement.getBoundingClientRect();if(e.height===this._prevHeaderHeight&&this._componentH===this._prevComponentHeight)return;this._prevHeaderHeight=e.height,this._prevComponentHeight=this._componentH;let t=this._componentH-e.height;this._sashVisibleElements.forEach(n=>{n.style.height=`${t}px`,n.style.top=`${e.height}px`})}_applyCompactViewColumnLabels(){let e=this._getHeaderCells().map(e=>e.innerText);this.querySelectorAll(`vscode-table-row`).forEach(t=>{t.querySelectorAll(`vscode-table-cell`).forEach((t,n)=>{t.columnLabel=e[n],t.compact=!0})})}_clearCompactViewColumnLabels(){this.querySelectorAll(`vscode-table-cell`).forEach(e=>{e.columnLabel=``,e.compact=!1})}_toggleCompactView(){let e=this.getBoundingClientRect().width<this.breakpoint;this.compact!==e&&(this.compact=e,e?this._applyCompactViewColumnLabels():this._clearCompactViewColumnLabels())}_onDefaultSlotChange(){this._assignedElements.forEach(e=>{e.tagName.toLowerCase()===`vscode-table-header`?e.slot=`header`:e.tagName.toLowerCase()!==`vscode-table-body`||(e.slot=`body`)})}_onHeaderSlotChange(){this._headerCells=this._queryHeaderCells()}_onBodySlotChange(){if(this._initDefaultColumnSizes(),this._initResizeObserver(),this._updateResizeHandlersSize(),!this._bodyResizeObserver){let e=this._assignedBodyElements[0]??null;e&&(this._bodyResizeObserver=new ResizeObserver(this._bodyResizeObserverCallback),this._bodyResizeObserver.observe(e))}}_onSashMouseOver(e){if(this._isDragging)return;let t=e.currentTarget,n=Number(t.dataset.index);this._sashHovers[n]=!0,this.requestUpdate()}_onSashMouseOut(e){if(e.stopPropagation(),this._isDragging)return;let t=e.currentTarget,n=Number(t.dataset.index);this._sashHovers[n]=!1,this.requestUpdate()}_onSashMouseDown(e){e.stopPropagation();let{pageX:t,currentTarget:n}=e,r=n,i=Number(r.dataset.index),a=r.getBoundingClientRect().x;this._isDragging=!0,this._activeSashElementIndex=i,this._sashHovers[this._activeSashElementIndex]=!0,this._activeSashCursorOffset=this._px2Percent(t-a);let o=this._getHeaderCells();this._headerCellsToResize=[],this._headerCellsToResize.push(o[i]),o[i+1]&&(this._headerCellsToResize[1]=o[i+1]);let s=this._bodySlot.assignedElements()[0].querySelectorAll(`vscode-table-row:first-child > vscode-table-cell`);this._cellsToResize=[],this._cellsToResize.push(s[i]),s[i+1]&&this._cellsToResize.push(s[i+1]),document.addEventListener(`mousemove`,this._onResizingMouseMove),document.addEventListener(`mouseup`,this._onResizingMouseUp)}_updateActiveSashPosition(e){let{prevSashPos:t,nextSashPos:n}=this._getSashPositions(),r=wp(this.minColumnWidth,this._componentW);r===null&&(r=0);let i=t?t+r:r,a=n?n-r:100-r,o=this._px2Percent(e-this._componentX-this._percent2Px(this._activeSashCursorOffset));o=Math.max(o,i),o=Math.min(o,a),this._sashPositions[this._activeSashElementIndex]=o,this.requestUpdate()}_getSashPositions(){return{sashPos:this._sashPositions[this._activeSashElementIndex],prevSashPos:this._sashPositions[this._activeSashElementIndex-1]||0,nextSashPos:this._sashPositions[this._activeSashElementIndex+1]||100}}_resizeColumns(e=!0){let{sashPos:t,prevSashPos:n,nextSashPos:r}=this._getSashPositions(),i=`${t-n}%`,a=`${r-t}%`;this._headerCellsToResize[0].style.width=i,this._headerCellsToResize[1]&&(this._headerCellsToResize[1].style.width=a),e&&(this._cellsToResize[0].style.width=i,this._cellsToResize[1]&&(this._cellsToResize[1].style.width=a))}render(){let e=this._sashPositions.map((e,t)=>{let n=U({sash:!0,hover:this._sashHovers[t],resizable:this.resizable}),r=`${e}%`;return this.resizable?I`
            <div
              class=${n}
              data-index=${t}
              .style=${hd({left:r})}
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
            .style=${hd({left:r})}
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
    `}};$.styles=Tp,Q([R({reflect:!0})],$.prototype,`role`,void 0),Q([R({type:Boolean,reflect:!0})],$.prototype,`resizable`,void 0),Q([R({type:Boolean,reflect:!0})],$.prototype,`responsive`,void 0),Q([R({type:Boolean,reflect:!0})],$.prototype,`bordered`,void 0),Q([R({type:Boolean,reflect:!0,attribute:`bordered-columns`})],$.prototype,`borderedColumns`,void 0),Q([R({type:Boolean,reflect:!0,attribute:`bordered-rows`})],$.prototype,`borderedRows`,void 0),Q([R({type:Number})],$.prototype,`breakpoint`,void 0),Q([R({type:Array})],$.prototype,`columns`,null),Q([R({attribute:`min-column-width`})],$.prototype,`minColumnWidth`,void 0),Q([R({type:Boolean,reflect:!0,attribute:`delayed-resizing`})],$.prototype,`delayedResizing`,void 0),Q([R({type:Boolean,reflect:!0})],$.prototype,`compact`,void 0),Q([R({type:Boolean,reflect:!0})],$.prototype,`zebra`,void 0),Q([R({type:Boolean,reflect:!0,attribute:`zebra-odd`})],$.prototype,`zebraOdd`,void 0),Q([td(`slot[name="body"]`)],$.prototype,`_bodySlot`,void 0),Q([td(`.header`)],$.prototype,`_headerElement`,void 0),Q([td(`.scrollable`)],$.prototype,`_scrollableElement`,void 0),Q([function(e){return(t,n)=>ed(0,0,{get(){return(this.renderRoot??nd??(nd=document.createDocumentFragment())).querySelectorAll(e)}})}(`.sash-visible`)],$.prototype,`_sashVisibleElements`,void 0),Q([rd({flatten:!0,selector:`vscode-table-header, vscode-table-body`})],$.prototype,`_assignedElements`,void 0),Q([rd({slot:`header`,flatten:!0,selector:`vscode-table-header`})],$.prototype,`_assignedHeaderElements`,void 0),Q([rd({slot:`body`,flatten:!0,selector:`vscode-table-body`})],$.prototype,`_assignedBodyElements`,void 0),Q([z()],$.prototype,`_sashPositions`,void 0),Q([z()],$.prototype,`_isDragging`,void 0),$=Q([V(`vscode-table`)],$);const Ep=[H,F`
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
  `];var Dp=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Op=class extends B{constructor(){super(),this.panel=!1,this.role=`tablist`,this.selectedIndex=0,this._tabHeaders=[],this._tabPanels=[],this._componentId=``,this._tabFocus=0,this._componentId=uf()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`selected-index`&&this._setActiveTab(),e===`panel`&&(this._tabHeaders.forEach(e=>e.panel=n!==null),this._tabPanels.forEach(e=>e.panel=n!==null))}_dispatchSelectEvent(){this.dispatchEvent(new CustomEvent(`vsc-select`,{detail:{selectedIndex:this.selectedIndex},composed:!0})),this.dispatchEvent(new CustomEvent(`vsc-tabs-select`,{detail:{selectedIndex:this.selectedIndex},composed:!0}))}_setActiveTab(){this._tabFocus=this.selectedIndex,this._tabPanels.forEach((e,t)=>{e.hidden=t!==this.selectedIndex}),this._tabHeaders.forEach((e,t)=>{e.active=t===this.selectedIndex})}_focusPrevTab(){this._tabFocus===0?this._tabFocus=this._tabHeaders.length-1:--this._tabFocus}_focusNextTab(){this._tabFocus===this._tabHeaders.length-1?this._tabFocus=0:this._tabFocus+=1}_onHeaderKeyDown(e){e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||(e.preventDefault(),this._tabHeaders[this._tabFocus].setAttribute(`tabindex`,`-1`),e.key===`ArrowLeft`?this._focusPrevTab():e.key===`ArrowRight`&&this._focusNextTab(),this._tabHeaders[this._tabFocus].setAttribute(`tabindex`,`0`),this._tabHeaders[this._tabFocus].focus()),e.key===`Enter`&&(e.preventDefault(),this.selectedIndex=this._tabFocus,this._dispatchSelectEvent())}_moveHeadersToHeaderSlot(){let e=this._mainSlotElements.filter(e=>e instanceof ap);e.length>0&&e.forEach(e=>e.setAttribute(`slot`,`header`))}_onMainSlotChange(){this._moveHeadersToHeaderSlot(),this._tabPanels=this._mainSlotElements.filter(e=>e instanceof cp),this._tabPanels.forEach((e,t)=>{e.ariaLabelledby=`t${this._componentId}-h${t}`,e.id=`t${this._componentId}-p${t}`,e.panel=this.panel}),this._setActiveTab()}_onHeaderSlotChange(){this._tabHeaders=this._headerSlotElements.filter(e=>e instanceof ap),this._tabHeaders.forEach((e,t)=>{e.tabId=t,e.id=`t${this._componentId}-h${t}`,e.ariaControls=`t${this._componentId}-p${t}`,e.panel=this.panel,e.active=t===this.selectedIndex})}_onHeaderClick(e){let t=e.composedPath().find(e=>e instanceof ap);t&&(this.selectedIndex=t.tabId,this._setActiveTab(),this._dispatchSelectEvent())}render(){return I`
      <div
        class=${U({header:!0,panel:this.panel})}
        @click=${this._onHeaderClick}
        @keydown=${this._onHeaderKeyDown}
      >
        <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
        <slot name="addons"></slot>
      </div>
      <slot @slotchange=${this._onMainSlotChange}></slot>
    `}};Op.styles=Ep,Dp([R({type:Boolean,reflect:!0})],Op.prototype,`panel`,void 0),Dp([R({reflect:!0})],Op.prototype,`role`,void 0),Dp([R({type:Number,reflect:!0,attribute:`selected-index`})],Op.prototype,`selectedIndex`,void 0),Dp([rd({slot:`header`})],Op.prototype,`_headerSlotElements`,void 0),Dp([rd()],Op.prototype,`_mainSlotElements`,void 0),Op=Dp([V(`vscode-tabs`)],Op);const kp=[H,F`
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
  `];var Ap=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let jp=class extends B{constructor(){super(...arguments),this.icon=``,this.label=void 0,this.toggleable=!1,this.checked=!1,this._isSlotEmpty=!0}_handleSlotChange(){var e;this._isSlotEmpty=!(((e=this._assignedNodes)?.length??0)>0)}_handleButtonClick(){this.toggleable&&(this.checked=!this.checked,this.dispatchEvent(new Event(`change`)))}render(){let e=this.checked?`true`:`false`;return I`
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
    `}};jp.styles=kp,Ap([R({reflect:!0})],jp.prototype,`icon`,void 0),Ap([R()],jp.prototype,`label`,void 0),Ap([R({type:Boolean,reflect:!0})],jp.prototype,`toggleable`,void 0),Ap([R({type:Boolean,reflect:!0})],jp.prototype,`checked`,void 0),Ap([z()],jp.prototype,`_isSlotEmpty`,void 0),Ap([function(e){return(t,n)=>{let{slot:r}={},i=`slot`+(r?`[name=${r}]`:`:not([name])`);return ed(0,0,{get(){var t;let n=(t=this.renderRoot)?.querySelector(i);return n?.assignedNodes(e)??[]}})}}()],jp.prototype,`_assignedNodes`,void 0),jp=Ap([V(`vscode-toolbar-button`)],jp);const Mp=[H,F`
    :host {
      gap: 4px;
      display: flex;
      align-items: center;
    }
  `];var Np=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};let Pp=class extends B{render(){return I` <slot></slot> `}};Pp.styles=Mp,Pp=Np([V(`vscode-toolbar-container`)],Pp);const Fp=[H,F`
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
  `];var Ip=function(e,t,n,r){for(var i,a=arguments.length,o=a<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,n,o):i(t,n))||o);return a>3&&o&&Object.defineProperty(t,n,o),o};const Lp=(e,t=[])=>{let n=[];return e.forEach((e,r)=>{let i=[...t,r],a={...e,path:i};e.subItems&&(a.subItems=Lp(e.subItems,i)),n.push(a)}),n},Rp=e=>{var t;return!!(e.subItems&&Array.isArray(e.subItems)&&(e==null||(t=e.subItems)==null?void 0:t.length)>0)};let zp=class extends B{constructor(){super(...arguments),this.indent=8,this.arrows=!1,this.multiline=!1,this.tabindex=0,this.indentGuides=!1,this._data=[],this._selectedItem=null,this._focusedItem=null,this._selectedBranch=null,this._focusedBranch=null,this._handleComponentKeyDownBound=this._handleComponentKeyDown.bind(this)}set data(e){let t=this._data;this._data=Lp(e),this.requestUpdate(`data`,t)}get data(){return this._data}closeAll(){this._closeSubTreeRecursively(this.data),this.requestUpdate()}deselectAll(){this._deselectItemsRecursively(this.data),this.requestUpdate()}getItemByPath(e){return this._getItemByPath(e)}connectedCallback(){super.connectedCallback(),this.addEventListener(`keydown`,this._handleComponentKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this._handleComponentKeyDownBound)}_getItemByPath(e){let t=this._data,n=null;return e.forEach((r,i)=>{i===e.length-1?n=t[r]:t=t[r].subItems}),n}_handleActionClick(e){e.stopPropagation();let t=e.target,n=t.dataset.itemPath,r=t.dataset.index,i=null,a=``,o=``;if(n){let e=n.split(`/`).map(e=>Number(e));if(i=this._getItemByPath(e),i?.actions){let e=Number(r);i.actions[e]&&(a=i.actions[e].actionId)}i?.value&&(o=i.value)}this.dispatchEvent(new CustomEvent(`vsc-run-action`,{detail:{actionId:a,item:i,value:o}})),this.dispatchEvent(new CustomEvent(`vsc-tree-action`,{detail:{actionId:a,item:i,value:o}}))}_renderIconVariant(e){let{type:t,value:n}=e;return t===`themeicon`?I`<vscode-icon name=${n} class="theme-icon"></vscode-icon>`:I`<span
        class="image-icon"
        .style=${hd({backgroundImage:`url(${n})`})}
      ></span>`}_renderIcon(e){let t={branch:{value:`folder`,type:`themeicon`},open:{value:`folder-opened`,type:`themeicon`},leaf:{value:`file`,type:`themeicon`}};if(e.iconUrls)e.iconUrls.branch&&(t.branch={value:e.iconUrls.branch,type:`image`}),e.iconUrls.leaf&&(t.leaf={value:e.iconUrls.leaf,type:`image`}),e.iconUrls.open&&(t.open={value:e.iconUrls.open,type:`image`});else if(typeof e.icons==`object`)e.icons.branch&&(t.branch={value:e.icons.branch,type:`themeicon`}),e.icons.leaf&&(t.leaf={value:e.icons.leaf,type:`themeicon`}),e.icons.open&&(t.open={value:e.icons.open,type:`themeicon`});else if(!e.icons)return I`${L}`;return Rp(e)?e.open?this._renderIconVariant(t.open):this._renderIconVariant(t.branch):this._renderIconVariant(t.leaf)}_renderArrow(e){if(!this.arrows||!Rp(e))return I`${L}`;let{open:t=!1}=e;return I`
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
                .style=${hd(u)}
              ></vscode-icon>`);break;case`text`:t.push(I`<div
                class=${[`decoration-text`,l].join(` `)}
                part="caption-decoration"
                .style=${hd(u)}
              >
                ${i}
              </div>`)}}),t.length>0?I`<div class="decorations" part="decorations">
        ${t}
      </div>`:I`${L}`}_renderTreeItem(e,t){let{open:n=!1,label:r,description:i=``,tooltip:a,selected:o=!1,focused:s=!1,subItems:c=[]}=e,{path:l,itemType:u,hasFocusedItem:d=!1,hasSelectedItem:f=!1}=t,p=[`contents`],m=n?[`open`]:[],h=(l.length-1)*this.indent,g=this.arrows&&u===`leaf`?30+h:h,_=this._renderArrow(e),v=this._renderIcon(e),y=this.arrows?h+16:h+3,b=n&&u===`branch`?I`<ul
            .style=${hd({"--indent-guide-pos":`${y}px`})}
            class=${U({"has-active-item":d||f})}
          >
            ${this._renderTree(c,l)}
          </ul>`:L,ee=i?I`<span class="description" part="description">${i}</span>`:L,x=this._renderActions(e),S=this._renderDecorations(e);return m.push(u),o&&p.push(`selected`),s&&p.push(`focused`),I`
      <li data-path=${l.join(`/`)} class=${m.join(` `)}>
        <div
          class=${p.join(` `)}
          .style=${hd({paddingLeft:`${g+3}px`})}
        >
          ${_}${v}<span
            class="text-content"
            part="text-content"
            title=${W(a)}
            >${r}${ee}</span
          >
          ${x} ${S}
        </div>
        ${b}
      </li>
    `}_renderTree(e,t=[]){let n=[];return e?(e.forEach((e,r)=>{let i=[...t,r],a=Rp(e)?`branch`:`leaf`,{selected:o=!1,focused:s=!1,hasFocusedItem:c=!1,hasSelectedItem:l=!1}=e;o&&(this._selectedItem=e),s&&(this._focusedItem=e),n.push(this._renderTreeItem(e,{path:i,itemType:a,hasFocusedItem:c,hasSelectedItem:l}))}),n):L}_selectItem(e){var t,n;this._selectedItem&&(this._selectedItem.selected=!1),this._focusedItem&&(this._focusedItem.focused=!1),this._selectedItem=e,e.selected=!0,this._focusedItem=e,e.focused=!0,this._selectedBranch&&(this._selectedBranch.hasSelectedItem=!1);let r=null;if((t=e.path)?.length&&e.path.length>1&&(r=this._getItemByPath(e.path.slice(0,-1))),Rp(e))this._selectedBranch=e,e.hasSelectedItem=!0,e.open=!e.open,e.open?(this._selectedBranch=e,e.hasSelectedItem=!0):r&&(this._selectedBranch=r,r.hasSelectedItem=!0);else if((n=e.path)?.length&&e.path.length>1){let t=this._getItemByPath(e.path.slice(0,-1));t&&(this._selectedBranch=t,t.hasSelectedItem=!0)}else this._selectedBranch=e,e.hasSelectedItem=!0;this._emitSelectEvent(this._selectedItem,this._selectedItem.path.join(`/`)),this.requestUpdate()}_focusItem(e){var t,n;this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=e,e.focused=!0;let r=!!(!(e==null||(t=e.subItems)==null)&&t.length);this._focusedBranch&&(this._focusedBranch.hasFocusedItem=!1);let i=null;(n=e.path)?.length&&e.path.length>1&&(i=this._getItemByPath(e.path.slice(0,-1))),r?e.open?(this._focusedBranch=e,e.hasFocusedItem=!0):!e.open&&i&&(this._focusedBranch=i,i.hasFocusedItem=!0):i&&(this._focusedBranch=i,i.hasFocusedItem=!0)}_closeSubTreeRecursively(e){e.forEach(e=>{e.open=!1,e.subItems&&e.subItems.length>0&&this._closeSubTreeRecursively(e.subItems)})}_deselectItemsRecursively(e){e.forEach(e=>{e.selected&&=!1,e.subItems&&e.subItems.length>0&&this._deselectItemsRecursively(e.subItems)})}_emitSelectEvent(e,t){let{icons:n,label:r,open:i,value:a}=e,o={icons:n,itemType:Rp(e)?`branch`:`leaf`,label:r,open:i||!1,value:a||r,path:t};this.dispatchEvent(new CustomEvent(`vsc-select`,{bubbles:!0,composed:!0,detail:o})),this.dispatchEvent(new CustomEvent(`vsc-tree-select`,{detail:o}))}_focusPrevItem(){if(!this._focusedItem)return void this._focusItem(this._data[0]);let{path:e}=this._focusedItem;if(e&&e?.length>0){let n=e[e.length-1],r=e.length>1;if(n>0){var t;let r=[...e];r[r.length-1]=n-1;let i=this._getItemByPath(r),a=i;if(i?.open&&(t=i.subItems)?.length){let{subItems:e}=i;a=e[e.length-1]}this._focusItem(a)}else if(r){let t=[...e];t.pop(),this._focusItem(this._getItemByPath(t))}}else this._focusItem(this._data[0])}_focusNextItem(){if(!this._focusedItem)return void this._focusItem(this._data[0]);let{path:e,open:t}=this._focusedItem;if(t&&Array.isArray(this._focusedItem.subItems)&&this._focusedItem.subItems.length>0)return void this._focusItem(this._focusedItem.subItems[0]);let n=[...e];n[n.length-1]+=1;let r=this._getItemByPath(n);r?this._focusItem(r):(n.pop(),n.length>0&&(n[n.length-1]+=1,r=this._getItemByPath(n),r&&this._focusItem(r)))}_handleClick(e){let t=e.composedPath().find(e=>e.tagName&&e.tagName.toUpperCase()===`LI`);if(t){let e=(t.dataset.path||``).split(`/`).map(e=>Number(e)),n=this._getItemByPath(e);this._selectItem(n)}else this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=null}_handleComponentKeyDown(e){let t=e.key;[` `,`ArrowDown`,`ArrowUp`,`Enter`,`Escape`].includes(e.key)&&(e.stopPropagation(),e.preventDefault()),t===`Escape`&&(this._focusedItem=null),t===`ArrowUp`&&this._focusPrevItem(),t===`ArrowDown`&&this._focusNextItem(),t!==`Enter`&&t!==` `||this._focusedItem&&this._selectItem(this._focusedItem)}render(){let e=U({multi:this.multiline,single:!this.multiline,wrapper:!0,"has-not-focused-item":!this._focusedItem,"selection-none":!this._selectedItem,"selection-single":this._selectedItem!==null});return I`
      <div @click=${this._handleClick} class=${e}>
        <ul>
          ${this._renderTree(this._data)}
        </ul>
      </div>
    `}};zp.styles=Fp,Ip([R({type:Array,reflect:!1})],zp.prototype,`data`,null),Ip([R({type:Number})],zp.prototype,`indent`,void 0),Ip([R({type:Boolean,reflect:!0})],zp.prototype,`arrows`,void 0),Ip([R({type:Boolean,reflect:!0})],zp.prototype,`multiline`,void 0),Ip([R({type:Number,reflect:!0})],zp.prototype,`tabindex`,void 0),Ip([R({type:Boolean,reflect:!0,attribute:`indent-guides`})],zp.prototype,`indentGuides`,void 0),Ip([z()],zp.prototype,`_selectedItem`,void 0),Ip([z()],zp.prototype,`_focusedItem`,void 0),Ip([z()],zp.prototype,`_selectedBranch`,void 0),Ip([z()],zp.prototype,`_focusedBranch`,void 0),zp=Ip([V(`vscode-tree`)],zp);const Bp={banner:{visible:!1},activityBar:{sub1:{visible:!0},sub2:{visible:!1}},leftPanel:{width:224,open:!0},bottomPanel:{height:200,open:!0},rightPanel:{width:224,open:!0},statusBar:{}};var Vp=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n};const Hp={},Up={width:`33.8`,height:`21.0`,viewBox:`0 0 33.8 21.0`,xmlns:`http://www.w3.org/2000/svg`};function Wp(e,t){return Xi(),ta(`svg`,Up,t[0]||=[M(`path`,{d:`m 0,10.500002 10.500004,10.5 3.2,-3.2 3.2,3.2 3.2,-3.2 3.2,3.2 10.5,-10.5 L 23.300004,0 l -3.2,3.1999998 -3.2,-3.1999998 -3.2,3.1999998 L 10.500004,0 Z m 20.100004,-4.8000022 4.8,4.8000022 -4.8,4.8 -1.9,-1.9 2.9,-2.9 -2.9,-2.8000022 -1.3,-1.3 -1.9,-1.9 1.9,-1.9 1.9,1.9 z m -1.6,4.8000022 -1.6,1.6 -1.6,-1.6 1.6,-1.6000022 z m 2.9,6.1 6.1,-6.1 -6.1,-6.1000022 1.9,-1.9 8,8.0000022 -8,8 z m -7.7,-1.3 -4.8000045,-4.8 4.8000045,-4.8000022 2,2 -2.9,2.9000022 2.9,2.9 1.3,1.3 1.9,1.9 -1.9,1.9 -1.9,-1.9 z m -3.2,3.2 -8.0000045,-8 8.0000045,-8.0000022 1.9,1.9 -6.1000045,6.1000022 6.1000045,6.1 c 0.1,0 -1.9,1.9 -1.9,1.9 z`},null,-1)])}var Gp=Vp(Hp,[[`render`,Wp]]);const Kp={class:`flex flex-col w-full`},qp={class:`h-[35px] bg-[#ff6500] relative z-[700] shadow-sm/10`},Jp={class:`flex flex-row items-center h-full absolute left-[5px]`},Yp={type:`button`},Xp={class:`flex flex-row gap-[6px] items-center h-full absolute top-0 right-0 text-white`},Zp=[`name`],Qp=[`name`],$p=[`name`],em={class:`h-[35px] bg-[#f4934e] z-[600] shadow-sm/10`},tm={class:`h-[35px] bg-indigo-500 z-[500] shadow-sm/10`};var nm=Zn({__name:`ActivityBar`,setup(e){let t=qr(`layoutDetail`);return(e,n)=>(Xi(),ta(`header`,Kp,[M(`div`,qp,[M(`div`,Jp,[M(`button`,Yp,[N(Gp,{class:`fill-white`})])]),j(e.$slots,`main`),n[5]||=M(`div`,{class:`w-fit h-full bg-blue-700 self-center`,style:{margin:`0 auto`}},[M(`div`,null,[M(`input`,{type:`text`})])],-1),M(`div`,Xp,[M(`div`,null,[n[3]||=M(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:`layout`},null,-1),M(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:O(t).leftPanel.open?`layout-sidebar-left`:`layout-sidebar-left-off`,onClick:n[0]||=e=>O(t).leftPanel.open=!O(t).leftPanel.open},null,8,Zp),M(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:O(t).bottomPanel.open?`layout-panel`:`layout-panel-off`,onClick:n[1]||=e=>O(t).bottomPanel.open=!O(t).bottomPanel.open},null,8,Qp),M(`vscode-icon`,{class:`p-[3px]`,"action-icon":``,name:O(t).rightPanel.open?`layout-sidebar-right`:`layout-sidebar-right-off`,onClick:n[2]||=e=>O(t).rightPanel.open=!O(t).rightPanel.open},null,8,$p)]),n[4]||=M(`div`,null,[M(`vscode-icon`,{class:`p-[3px]`,name:`chrome-minimize`,"action-icon":``}),M(`vscode-icon`,{class:`p-[3px]`,name:`chrome-restore`,"action-icon":``}),M(`vscode-icon`,{class:`p-[3px]`,name:`close`,"action-icon":``})],-1)])]),Wn(M(`div`,em,[j(e.$slots,`sub1`)],512),[[$a,O(t).activityBar.sub1.visible]]),Wn(M(`div`,tm,[j(e.$slots,`sub2`)],512),[[$a,O(t).activityBar.sub2.visible]])]))}}),rm=nm;const im={},am={role:`status`,class:`h-[22px] w-full flex flex-col text-sm bg-[#3466a0] z-[500]`};function om(e,t){return Xi(),ta(`footer`,am,[j(e.$slots,`default`)])}var sm=Vp(im,[[`render`,om]]),cm=Zn({__name:`ResizeHandle`,props:{direction:{},position:{}},emits:[`resize`,`resizeend`],setup(e,{emit:t}){let n=e,r=t,i=Ra(()=>n.direction===`row`?{container:`w-0 h-full`,handle:`h-full w-2 -left-1 cursor-col-resize`}:{container:`h-0 w-full`,handle:`w-full h-2 -top-1 cursor-row-resize`});function a(e){let t=e.target;if(!t)return;t.setPointerCapture(e.pointerId);let i=new AbortController,a=n.direction===`row`?e.clientX:e.clientY,o=n.direction===`row`?n.position===`forward`?e=>{r(`resize`,e.clientX-a)}:e=>{r(`resize`,a-e.clientX)}:n.position===`forward`?e=>{r(`resize`,e.clientY-a)}:e=>{r(`resize`,a-e.clientY)};function s(e){i.abort(),t.releasePointerCapture(e.pointerId),r(`resizeend`)}t.addEventListener(`pointermove`,o,{signal:i.signal}),t.addEventListener(`pointercancel`,s,{signal:i.signal}),t.addEventListener(`pointerleave`,s,{signal:i.signal}),t.addEventListener(`pointerout`,s,{signal:i.signal}),t.addEventListener(`pointerup`,s,{signal:i.signal})}return(e,t)=>(Xi(),ta(`div`,{role:`handle-container`,class:be([`relative`,i.value.container])},[M(`div`,{class:be([`absolute touch-none transition-colors delay-150 ease-in hover:bg-sky-500/50`,i.value.handle]),onPointerdown:a},null,34)],2))}}),lm=cm;function um(e){let t=tn(e.value),n=n=>{let r=e.value-n;t.value=r>0?r:0},r=()=>{e.value=t.value};return{size:t,handleResize:n,handleResizeEnd:r}}const dm={class:`h-full flex flex-row z-[300] shadow-sm/10`};var fm=Zn({__name:`LeftPanel`,setup(e){let t=qr(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=um({get value(){return t.value.leftPanel.width},set value(e){t.value.leftPanel.width=e}});return(e,a)=>(Xi(),ta(`div`,dm,[M(`nav`,{class:`w-[48px] bg-[#a0a0a0] border-r-[1px] border-[#b8b8b8]`,onClick:a[0]||=Mo(e=>O(t).leftPanel.open=!O(t).leftPanel.open,[`self`])},[j(e.$slots,`menu`)]),Wn(M(`section`,{class:`flex-1 overflow-hidden bg-[#a0a0a0]`,style:he({width:`${O(n)}px`})},[j(e.$slots,`detail`)],4),[[$a,O(t).leftPanel.open]]),Wn(N(O(lm),{direction:`row`,position:`backward`,onResize:O(r),onResizeend:O(i)},null,8,[`onResize`,`onResizeend`]),[[$a,O(t).leftPanel.open]])]))}}),pm=fm;const mm={class:`h-full flex flex-row z-[300] shadow-sm/10`};var hm=Zn({__name:`RightPanel`,setup(e){let t=qr(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=um({get value(){return t.value.rightPanel.width},set value(e){t.value.rightPanel.width=e}});return(e,a)=>(Xi(),ta(`div`,mm,[Wn(N(O(lm),{direction:`row`,position:`forward`,onResize:O(r),onResizeend:O(i)},null,8,[`onResize`,`onResizeend`]),[[$a,O(t).rightPanel.open]]),Wn(M(`section`,{class:`flex-1 overflow-hidden bg-[#a0a0a0]`,style:he({width:`${O(n)}px`})},[j(e.$slots,`detail`)],4),[[$a,O(t).rightPanel.open]]),M(`nav`,{class:`w-[48px] bg-[#a0a0a0] border-l-[1px] border-[#b8b8b8]`,onClick:a[0]||=Mo(e=>O(t).rightPanel.open=!O(t).rightPanel.open,[`self`])},[j(e.$slots,`menu`)])]))}}),gm=hm;const _m={},vm={class:`bg-[#efefef] z-[100]`};function ym(e,t){return Xi(),ta(`main`,vm,[j(e.$slots,`default`)])}var bm=Vp(_m,[[`render`,ym]]);const xm={class:`flex-1 overflow-hidden`};var Sm=Zn({__name:`BottomPanel`,setup(e){let t=qr(`layoutDetail`),{size:n,handleResize:r,handleResizeEnd:i}=um({get value(){return t.value.bottomPanel.height},set value(e){t.value.bottomPanel.height=e}});return(e,a)=>Wn((Xi(),ta(`div`,{class:`w-full flex flex-col bg-[#cbcbcb] z-[200] drop-shadow-xl/80`,style:he({height:`${O(n)}px`})},[Wn(N(O(lm),{direction:`column`,position:`forward`,onResize:O(r),onResizeend:O(i)},null,8,[`onResize`,`onResizeend`]),[[$a,O(t).bottomPanel.open]]),Wn(M(`div`,xm,[j(e.$slots,`default`)],512),[[$a,O(t).bottomPanel.open]])],4)),[[$a,O(t).bottomPanel.open]])}}),Cm=Sm;const wm={key:0},Tm={class:`flex flex-col h-dvh w-dvw select-none`},Em={class:`flex-1 flex flex-row`},Dm={class:`flex-1 flex flex-col`};var Om=Zn({__name:`RootLayout`,props:{modelValue:{required:!0},modelModifiers:{}},emits:[`update:modelValue`],setup(e){let t=ji(e,`modelValue`);return Kr(`layoutDetail`,t),(e,n)=>(Xi(),ta(Wi,null,[t.value.banner.visible?(Xi(),ta(`div`,wm,[j(e.$slots,`banner`)])):da(``,!0),M(`div`,Tm,[N(rm,null,{main:A(()=>[j(e.$slots,`activitybar-main`)]),sub1:A(()=>[j(e.$slots,`activitybar-sub1`)]),sub2:A(()=>[j(e.$slots,`activitybar-sub2`)]),_:3}),M(`div`,Em,[N(pm,null,{menu:A(()=>[j(e.$slots,`leftpanel-menu`)]),detail:A(()=>[j(e.$slots,`leftpanel-detail`)]),_:3}),M(`div`,Dm,[N(bm,{class:`flex-1`},{default:A(()=>[j(e.$slots,`editorarea`)]),_:3}),N(Cm,null,{default:A(()=>[j(e.$slots,`bottompanel`)]),_:3})]),N(gm,null,{detail:A(()=>[j(e.$slots,`rightpanel-detail`)]),menu:A(()=>[j(e.$slots,`rightpanel-menu`)]),_:3})]),N(sm,null,{default:A(()=>[j(e.$slots,`statusbar`)]),_:3})])],64))}}),km=Om;function Am(e){return Ne()?(Pe(e),!0):!1}const jm=typeof window<`u`&&typeof document<`u`,Mm=typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope,Nm=Object.prototype.toString,Pm=e=>Nm.call(e)===`[object Object]`,Fm=()=>{};function Im(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return n}function Lm(e,t={}){let n,r,i=Fm,a=e=>{clearTimeout(e),i(),i=Fm},o,s=s=>{let c=on(e),l=on(t.maxWait);return n&&a(n),c<=0||l!==void 0&&l<=0?(r&&(a(r),r=null),Promise.resolve(s())):new Promise((e,u)=>{i=t.rejectOnCancel?u:e,o=s,l&&!r&&(r=setTimeout(()=>{n&&a(n),r=null,e(o())},l)),n=setTimeout(()=>{r&&a(r),r=null,e(s())},c)})};return s}function Rm(e){return Array.isArray(e)?e:[e]}function zm(e){let t=Object.create(null);return n=>{let r=t[n];return r||(t[n]=e(n))}}const Bm=/\B([A-Z])/g,Vm=zm(e=>e.replace(Bm,`-$1`).toLowerCase()),Hm=/-(\w)/g,Um=zm(e=>e.replace(Hm,(e,t)=>t?t.toUpperCase():``));function Wm(e,t=200,n={}){return Im(Lm(t,n),e)}function Gm(e,t,n){return Di(e,t,{...n,immediate:!0})}const Km=jm?window:void 0,qm=jm?window.document:void 0,Jm=jm?window.navigator:void 0,Ym=jm?window.location:void 0;function Xm(e){var t;let n=on(e);return(t=n?.$el)??n}function Zm(...e){let t=[],n=()=>{t.forEach(e=>e()),t.length=0},r=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),i=Ra(()=>{let t=Rm(on(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0}),a=Gm(()=>{var t,n;return[(n=(t=i.value)?.map(e=>Xm(e)))??[Km].filter(e=>e!=null),Rm(on(i.value?e[1]:e[0])),Rm(O(i.value?e[2]:e[1])),on(i.value?e[3]:e[2])]},([e,i,a,o])=>{if(n(),!e?.length||!i?.length||!a?.length)return;let s=Pm(o)?{...o}:o;t.push(...e.flatMap(e=>i.flatMap(t=>a.map(n=>r(e,t,n,s)))))},{flush:`post`}),o=()=>{a(),n()};return Am(n),o}const Qm=Symbol(`vueuse-ssr-width`),$m=[{max:6e4,value:1e3,name:`second`},{max:276e4,value:6e4,name:`minute`},{max:72e6,value:36e5,name:`hour`},{max:5184e5,value:864e5,name:`day`},{max:24192e5,value:6048e5,name:`week`},{max:28512e6,value:2592e6,name:`month`},{max:1/0,value:31536e6,name:`year`}];function eh(e){let t=Wm(e,50);Zm(window,`keydown`,e=>{let{code:n,ctrlKey:r,altKey:i,shiftKey:a,metaKey:o,repeat:s}=e;switch(!0){case n===`F1`:case n===`F5`:case n===`F7`:case r&&n===`KeyO`:case r&&n===`KeyP`:case r&&n===`KeyS`:case r&&n===`KeyJ`:case r&&n===`KeyJ`:case r&&n===`KeyK`:case r&&a&&n===`KeyB`:case r&&n===`KeyN`:case r&&n===`KeyW`:e.preventDefault();break;default:break}let c=[`F1`,`F2`,`F4`,`F5`,`F6`,`F7`,`F8`,`F9`,`F10`].includes(n);(r||a||i||o||c)&&t({code:n,ctrl:r,alt:i,shift:a,meta:o,repeat:s})})}const th={class:`menu-wrapper`};var nh=Zn({__name:`App`,setup(e){let t=tn(structuredClone(Bp));return dr(function(){window.addEventListener(`beforeunload`,function(e){let t=`Changes you made may not be saved.`;return e.preventDefault(),e.returnValue=t,t})}),eh(({ctrl:e,shift:n,alt:r,code:i})=>{switch(!0){case e&&n&&i===`KeyB`:t.value.activityBar.sub1.visible=!t.value.activityBar.sub1.visible;break;case e&&r&&i===`KeyB`:t.value.rightPanel.open=!t.value.rightPanel.open;break;case e&&i===`KeyB`:t.value.leftPanel.open=!t.value.leftPanel.open;break;case e&&i===`KeyJ`:t.value.bottomPanel.open=!t.value.bottomPanel.open;break;default:break}}),(e,n)=>(Xi(),na(O(km),{modelValue:t.value,"onUpdate:modelValue":n[2]||=e=>t.value=e},{"activitybar-main":A(()=>n[3]||=[]),"activitybar-sub1":A(()=>n[4]||=[M(`vscode-button-group`,null,[M(`vscode-button`,{secondary:``,"icon-only":``,name:`file`,style:{color:`white`},title:`Bold`}),M(`vscode-button`,{secondary:``,"icon-only":``,title:`Italic`},[M(`span`,{class:`icon-letter i`},`I`)]),M(`vscode-button`,{secondary:``,"icon-only":``,title:`Underline`},[M(`span`,{class:`icon-letter u`},`U`)])],-1)]),"activitybar-sub2":A(()=>n[5]||=[]),"leftpanel-menu":A(()=>n[6]||=[]),"leftpanel-detail":A(()=>n[7]||=[]),editorarea:A(()=>[M(`div`,th,[M(`vscode-icon`,{"action-icon":``,name:`menu`,style:{color:`black`},title:`Menu`,onClick:n[0]||=t=>e.$refs.contextMenu.show=!e.$refs.contextMenu.show}),M(`vscode-context-menu`,{ref:`contextMenu`,data:[{label:`Command palette...`,keybinding:`Ctrl+Shift+A`,value:`menuitem1`},{separator:!0},{label:`Settings`,keybinding:`Ctrl+Comma`,value:`menuitem2`},{label:`Extensions`,keybinding:`Ctrl+Shift+X`,value:`menuitem3`}],onVscContextMenuSelect:n[1]||=e=>{console.log(`Selected:`,e.detail.keybinding)}},null,544)]),n[8]||=M(`vscode-icon`,{name:`account`},null,-1),n[9]||=M(`vscode-icon`,{name:`account`,size:`32`},null,-1),n[10]||=M(`vscode-icon`,{name:`account`,size:`48`},null,-1),n[11]||=M(`vscode-icon`,{name:`account`,size:`64`},null,-1),n[12]||=M(`vscode-badge`,{variant:`counter`},`42`,-1),n[13]||=M(`input`,{type:`text`,placeholder:`Search...`,class:`search-input`},null,-1),n[14]||=M(`div`,{class:`codicon codicon-add`},null,-1)]),bottompanel:A(()=>n[15]||=[]),"rightpanel-detail":A(()=>n[16]||=[]),"rightpanel-menu":A(()=>n[17]||=[]),statusbar:A(()=>n[18]||=[]),_:1},8,[`modelValue`]))}}),rh=nh;const ih=Io(rh);ih.use(pl()),ih.use(Gl,{}),ih.use(qc),ih.mount(`#app`);