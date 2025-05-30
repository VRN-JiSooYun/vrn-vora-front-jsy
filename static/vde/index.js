(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();/**
* @vue/shared v3.5.14
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Mn(e){const t=Object.create(null);for(const s of e.split(","))t[s]=1;return s=>s in t}const le={},Xs=[],Tt=()=>{},Bc=()=>!1,Ii=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Dn=e=>e.startsWith("onUpdate:"),Ge=Object.assign,Ln=(e,t)=>{const s=e.indexOf(t);s>-1&&e.splice(s,1)},Tc=Object.prototype.hasOwnProperty,de=(e,t)=>Tc.call(e,t),K=Array.isArray,Js=e=>Ai(e)==="[object Map]",Hl=e=>Ai(e)==="[object Set]",W=e=>typeof e=="function",Me=e=>typeof e=="string",Qt=e=>typeof e=="symbol",Ie=e=>e!==null&&typeof e=="object",Nl=e=>(Ie(e)||W(e))&&W(e.then)&&W(e.catch),jl=Object.prototype.toString,Ai=e=>jl.call(e),zc=e=>Ai(e).slice(8,-1),Ul=e=>Ai(e)==="[object Object]",Fn=e=>Me(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,xo=Mn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Pi=e=>{const t=Object.create(null);return s=>t[s]||(t[s]=e(s))},Mc=/-(\w)/g,Wt=Pi(e=>e.replace(Mc,(t,s)=>s?s.toUpperCase():"")),Dc=/\B([A-Z])/g,ps=Pi(e=>e.replace(Dc,"-$1").toLowerCase()),ql=Pi(e=>e.charAt(0).toUpperCase()+e.slice(1)),ji=Pi(e=>e?`on${ql(e)}`:""),it=(e,t)=>!Object.is(e,t),Ui=(e,...t)=>{for(let s=0;s<e.length;s++)e[s](...t)},Kl=(e,t,s,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:s})},Lc=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let yr;const Oi=()=>yr||(yr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ro(e){if(K(e)){const t={};for(let s=0;s<e.length;s++){const o=e[s],i=Me(o)?Nc(o):ro(o);if(i)for(const n in i)t[n]=i[n]}return t}else if(Me(e)||Ie(e))return e}const Fc=/;(?![^(]*\))/g,Vc=/:([^]+)/,Hc=/\/\*[^]*?\*\//g;function Nc(e){const t={};return e.replace(Hc,"").split(Fc).forEach(s=>{if(s){const o=s.split(Vc);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function Bo(e){let t="";if(Me(e))t=e;else if(K(e))for(let s=0;s<e.length;s++){const o=Bo(e[s]);o&&(t+=o+" ")}else if(Ie(e))for(const s in e)e[s]&&(t+=s+" ");return t.trim()}const jc="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Uc=Mn(jc);function Wl(e){return!!e||e===""}const Gl=e=>!!(e&&e.__v_isRef===!0),bi=e=>Me(e)?e:e==null?"":K(e)||Ie(e)&&(e.toString===jl||!W(e.toString))?Gl(e)?bi(e.value):JSON.stringify(e,Yl,2):String(e),Yl=(e,t)=>Gl(t)?Yl(e,t.value):Js(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((s,[o,i],n)=>(s[qi(o,n)+" =>"]=i,s),{})}:Hl(t)?{[`Set(${t.size})`]:[...t.values()].map(s=>qi(s))}:Qt(t)?qi(t):Ie(t)&&!K(t)&&!Ul(t)?String(t):t,qi=(e,t="")=>{var s;return Qt(e)?`Symbol(${(s=e.description)!=null?s:t})`:e};/**
* @vue/reactivity v3.5.14
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ke;class Ql{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ke,!t&&Ke&&(this.index=(Ke.scopes||(Ke.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,s;if(this.scopes)for(t=0,s=this.scopes.length;t<s;t++)this.scopes[t].pause();for(t=0,s=this.effects.length;t<s;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,s;if(this.scopes)for(t=0,s=this.scopes.length;t<s;t++)this.scopes[t].resume();for(t=0,s=this.effects.length;t<s;t++)this.effects[t].resume()}}run(t){if(this._active){const s=Ke;try{return Ke=this,t()}finally{Ke=s}}}on(){++this._on===1&&(this.prevScope=Ke,Ke=this)}off(){this._on>0&&--this._on===0&&(Ke=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let s,o;for(s=0,o=this.effects.length;s<o;s++)this.effects[s].stop();for(this.effects.length=0,s=0,o=this.cleanups.length;s<o;s++)this.cleanups[s]();if(this.cleanups.length=0,this.scopes){for(s=0,o=this.scopes.length;s<o;s++)this.scopes[s].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Vn(e){return new Ql(e)}function Hn(){return Ke}function qc(e,t=!1){Ke&&Ke.cleanups.push(e)}let xe;const Ki=new WeakSet;class Xl{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ke&&Ke.active&&Ke.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ki.has(this)&&(Ki.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Zl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,xr(this),ea(this);const t=xe,s=yt;xe=this,yt=!0;try{return this.fn()}finally{ta(this),xe=t,yt=s,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Un(t);this.deps=this.depsTail=void 0,xr(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ki.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){fn(this)&&this.run()}get dirty(){return fn(this)}}let Jl=0,wo,ko;function Zl(e,t=!1){if(e.flags|=8,t){e.next=ko,ko=e;return}e.next=wo,wo=e}function Nn(){Jl++}function jn(){if(--Jl>0)return;if(ko){let t=ko;for(ko=void 0;t;){const s=t.next;t.next=void 0,t.flags&=-9,t=s}}let e;for(;wo;){let t=wo;for(wo=void 0;t;){const s=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=s}}if(e)throw e}function ea(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ta(e){let t,s=e.depsTail,o=s;for(;o;){const i=o.prevDep;o.version===-1?(o===s&&(s=i),Un(o),Kc(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=i}e.deps=t,e.depsTail=s}function fn(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(sa(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function sa(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===To)||(e.globalVersion=To,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!fn(e))))return;e.flags|=2;const t=e.dep,s=xe,o=yt;xe=e,yt=!0;try{ea(e);const i=e.fn(e._value);(t.version===0||it(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{xe=s,yt=o,ta(e),e.flags&=-3}}function Un(e,t=!1){const{dep:s,prevSub:o,nextSub:i}=e;if(o&&(o.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=o,e.nextSub=void 0),s.subs===e&&(s.subs=o,!o&&s.computed)){s.computed.flags&=-5;for(let n=s.computed.deps;n;n=n.nextDep)Un(n,!0)}!t&&!--s.sc&&s.map&&s.map.delete(s.key)}function Kc(e){const{prevDep:t,nextDep:s}=e;t&&(t.nextDep=s,e.prevDep=void 0),s&&(s.prevDep=t,e.nextDep=void 0)}let yt=!0;const oa=[];function Gt(){oa.push(yt),yt=!1}function Yt(){const e=oa.pop();yt=e===void 0?!0:e}function xr(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const s=xe;xe=void 0;try{t()}finally{xe=s}}}let To=0;class Wc{constructor(t,s){this.sub=t,this.dep=s,this.version=s.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ri{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(t){if(!xe||!yt||xe===this.computed)return;let s=this.activeLink;if(s===void 0||s.sub!==xe)s=this.activeLink=new Wc(xe,this),xe.deps?(s.prevDep=xe.depsTail,xe.depsTail.nextDep=s,xe.depsTail=s):xe.deps=xe.depsTail=s,ia(s);else if(s.version===-1&&(s.version=this.version,s.nextDep)){const o=s.nextDep;o.prevDep=s.prevDep,s.prevDep&&(s.prevDep.nextDep=o),s.prevDep=xe.depsTail,s.nextDep=void 0,xe.depsTail.nextDep=s,xe.depsTail=s,xe.deps===s&&(xe.deps=o)}return s}trigger(t){this.version++,To++,this.notify(t)}notify(t){Nn();try{for(let s=this.subs;s;s=s.prevSub)s.sub.notify()&&s.sub.dep.notify()}finally{jn()}}}function ia(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)ia(o)}const s=e.dep.subs;s!==e&&(e.prevSub=s,s&&(s.nextSub=e)),e.dep.subs=e}}const mi=new WeakMap,Es=Symbol(""),vn=Symbol(""),zo=Symbol("");function We(e,t,s){if(yt&&xe){let o=mi.get(e);o||mi.set(e,o=new Map);let i=o.get(s);i||(o.set(s,i=new Ri),i.map=o,i.key=s),i.track()}}function qt(e,t,s,o,i,n){const r=mi.get(e);if(!r){To++;return}const l=a=>{a&&a.trigger()};if(Nn(),t==="clear")r.forEach(l);else{const a=K(e),u=a&&Fn(s);if(a&&s==="length"){const c=Number(o);r.forEach((d,f)=>{(f==="length"||f===zo||!Qt(f)&&f>=c)&&l(d)})}else switch((s!==void 0||r.has(void 0))&&l(r.get(s)),u&&l(r.get(zo)),t){case"add":a?u&&l(r.get("length")):(l(r.get(Es)),Js(e)&&l(r.get(vn)));break;case"delete":a||(l(r.get(Es)),Js(e)&&l(r.get(vn)));break;case"set":Js(e)&&l(r.get(Es));break}}jn()}function Gc(e,t){const s=mi.get(e);return s&&s.get(t)}function Ts(e){const t=re(e);return t===e?t:(We(t,"iterate",zo),xt(e)?t:t.map(Je))}function qn(e){return We(e=re(e),"iterate",zo),e}const Yc={__proto__:null,[Symbol.iterator](){return Wi(this,Symbol.iterator,Je)},concat(...e){return Ts(this).concat(...e.map(t=>K(t)?Ts(t):t))},entries(){return Wi(this,"entries",e=>(e[1]=Je(e[1]),e))},every(e,t){return Ft(this,"every",e,t,void 0,arguments)},filter(e,t){return Ft(this,"filter",e,t,s=>s.map(Je),arguments)},find(e,t){return Ft(this,"find",e,t,Je,arguments)},findIndex(e,t){return Ft(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Ft(this,"findLast",e,t,Je,arguments)},findLastIndex(e,t){return Ft(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Ft(this,"forEach",e,t,void 0,arguments)},includes(...e){return Gi(this,"includes",e)},indexOf(...e){return Gi(this,"indexOf",e)},join(e){return Ts(this).join(e)},lastIndexOf(...e){return Gi(this,"lastIndexOf",e)},map(e,t){return Ft(this,"map",e,t,void 0,arguments)},pop(){return ao(this,"pop")},push(...e){return ao(this,"push",e)},reduce(e,...t){return wr(this,"reduce",e,t)},reduceRight(e,...t){return wr(this,"reduceRight",e,t)},shift(){return ao(this,"shift")},some(e,t){return Ft(this,"some",e,t,void 0,arguments)},splice(...e){return ao(this,"splice",e)},toReversed(){return Ts(this).toReversed()},toSorted(e){return Ts(this).toSorted(e)},toSpliced(...e){return Ts(this).toSpliced(...e)},unshift(...e){return ao(this,"unshift",e)},values(){return Wi(this,"values",Je)}};function Wi(e,t,s){const o=qn(e),i=o[t]();return o!==e&&!xt(e)&&(i._next=i.next,i.next=()=>{const n=i._next();return n.value&&(n.value=s(n.value)),n}),i}const Qc=Array.prototype;function Ft(e,t,s,o,i,n){const r=qn(e),l=r!==e&&!xt(e),a=r[t];if(a!==Qc[t]){const d=a.apply(e,n);return l?Je(d):d}let u=s;r!==e&&(l?u=function(d,f){return s.call(this,Je(d),f,e)}:s.length>2&&(u=function(d,f){return s.call(this,d,f,e)}));const c=a.call(r,u,o);return l&&i?i(c):c}function wr(e,t,s,o){const i=qn(e);let n=s;return i!==e&&(xt(e)?s.length>3&&(n=function(r,l,a){return s.call(this,r,l,a,e)}):n=function(r,l,a){return s.call(this,r,Je(l),a,e)}),i[t](n,...o)}function Gi(e,t,s){const o=re(e);We(o,"iterate",zo);const i=o[t](...s);return(i===-1||i===!1)&&Gn(s[0])?(s[0]=re(s[0]),o[t](...s)):i}function ao(e,t,s=[]){Gt(),Nn();const o=re(e)[t].apply(e,s);return jn(),Yt(),o}const Xc=Mn("__proto__,__v_isRef,__isVue"),na=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Qt));function Jc(e){Qt(e)||(e=String(e));const t=re(this);return We(t,"has",e),t.hasOwnProperty(e)}class ra{constructor(t=!1,s=!1){this._isReadonly=t,this._isShallow=s}get(t,s,o){if(s==="__v_skip")return t.__v_skip;const i=this._isReadonly,n=this._isShallow;if(s==="__v_isReactive")return!i;if(s==="__v_isReadonly")return i;if(s==="__v_isShallow")return n;if(s==="__v_raw")return o===(i?n?ad:da:n?ca:aa).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;const r=K(t);if(!i){let a;if(r&&(a=Yc[s]))return a;if(s==="hasOwnProperty")return Jc}const l=Reflect.get(t,s,Re(t)?t:o);return(Qt(s)?na.has(s):Xc(s))||(i||We(t,"get",s),n)?l:Re(l)?r&&Fn(s)?l:l.value:Ie(l)?i?ha(l):qo(l):l}}class la extends ra{constructor(t=!1){super(!1,t)}set(t,s,o,i){let n=t[s];if(!this._isShallow){const a=Ps(n);if(!xt(o)&&!Ps(o)&&(n=re(n),o=re(o)),!K(t)&&Re(n)&&!Re(o))return a?!1:(n.value=o,!0)}const r=K(t)&&Fn(s)?Number(s)<t.length:de(t,s),l=Reflect.set(t,s,o,Re(t)?t:i);return t===re(i)&&(r?it(o,n)&&qt(t,"set",s,o):qt(t,"add",s,o)),l}deleteProperty(t,s){const o=de(t,s);t[s];const i=Reflect.deleteProperty(t,s);return i&&o&&qt(t,"delete",s,void 0),i}has(t,s){const o=Reflect.has(t,s);return(!Qt(s)||!na.has(s))&&We(t,"has",s),o}ownKeys(t){return We(t,"iterate",K(t)?"length":Es),Reflect.ownKeys(t)}}class Zc extends ra{constructor(t=!1){super(!0,t)}set(t,s){return!0}deleteProperty(t,s){return!0}}const ed=new la,td=new Zc,sd=new la(!0);const gn=e=>e,Qo=e=>Reflect.getPrototypeOf(e);function od(e,t,s){return function(...o){const i=this.__v_raw,n=re(i),r=Js(n),l=e==="entries"||e===Symbol.iterator&&r,a=e==="keys"&&r,u=i[e](...o),c=s?gn:t?bn:Je;return!t&&We(n,"iterate",a?vn:Es),{next(){const{value:d,done:f}=u.next();return f?{value:d,done:f}:{value:l?[c(d[0]),c(d[1])]:c(d),done:f}},[Symbol.iterator](){return this}}}}function Xo(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function id(e,t){const s={get(i){const n=this.__v_raw,r=re(n),l=re(i);e||(it(i,l)&&We(r,"get",i),We(r,"get",l));const{has:a}=Qo(r),u=t?gn:e?bn:Je;if(a.call(r,i))return u(n.get(i));if(a.call(r,l))return u(n.get(l));n!==r&&n.get(i)},get size(){const i=this.__v_raw;return!e&&We(re(i),"iterate",Es),Reflect.get(i,"size",i)},has(i){const n=this.__v_raw,r=re(n),l=re(i);return e||(it(i,l)&&We(r,"has",i),We(r,"has",l)),i===l?n.has(i):n.has(i)||n.has(l)},forEach(i,n){const r=this,l=r.__v_raw,a=re(l),u=t?gn:e?bn:Je;return!e&&We(a,"iterate",Es),l.forEach((c,d)=>i.call(n,u(c),u(d),r))}};return Ge(s,e?{add:Xo("add"),set:Xo("set"),delete:Xo("delete"),clear:Xo("clear")}:{add(i){!t&&!xt(i)&&!Ps(i)&&(i=re(i));const n=re(this);return Qo(n).has.call(n,i)||(n.add(i),qt(n,"add",i,i)),this},set(i,n){!t&&!xt(n)&&!Ps(n)&&(n=re(n));const r=re(this),{has:l,get:a}=Qo(r);let u=l.call(r,i);u||(i=re(i),u=l.call(r,i));const c=a.call(r,i);return r.set(i,n),u?it(n,c)&&qt(r,"set",i,n):qt(r,"add",i,n),this},delete(i){const n=re(this),{has:r,get:l}=Qo(n);let a=r.call(n,i);a||(i=re(i),a=r.call(n,i)),l&&l.call(n,i);const u=n.delete(i);return a&&qt(n,"delete",i,void 0),u},clear(){const i=re(this),n=i.size!==0,r=i.clear();return n&&qt(i,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(i=>{s[i]=od(i,e,t)}),s}function Kn(e,t){const s=id(e,t);return(o,i,n)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?o:Reflect.get(de(s,i)&&i in o?s:o,i,n)}const nd={get:Kn(!1,!1)},rd={get:Kn(!1,!0)},ld={get:Kn(!0,!1)};const aa=new WeakMap,ca=new WeakMap,da=new WeakMap,ad=new WeakMap;function cd(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function dd(e){return e.__v_skip||!Object.isExtensible(e)?0:cd(zc(e))}function qo(e){return Ps(e)?e:Wn(e,!1,ed,nd,aa)}function ua(e){return Wn(e,!1,sd,rd,ca)}function ha(e){return Wn(e,!0,td,ld,da)}function Wn(e,t,s,o,i){if(!Ie(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const n=dd(e);if(n===0)return e;const r=i.get(e);if(r)return r;const l=new Proxy(e,n===2?o:s);return i.set(e,l),l}function Ss(e){return Ps(e)?Ss(e.__v_raw):!!(e&&e.__v_isReactive)}function Ps(e){return!!(e&&e.__v_isReadonly)}function xt(e){return!!(e&&e.__v_isShallow)}function Gn(e){return e?!!e.__v_raw:!1}function re(e){const t=e&&e.__v_raw;return t?re(t):e}function Zs(e){return!de(e,"__v_skip")&&Object.isExtensible(e)&&Kl(e,"__v_skip",!0),e}const Je=e=>Ie(e)?qo(e):e,bn=e=>Ie(e)?ha(e):e;function Re(e){return e?e.__v_isRef===!0:!1}function Ko(e){return pa(e,!1)}function pi(e){return pa(e,!0)}function pa(e,t){return Re(e)?e:new ud(e,t)}class ud{constructor(t,s){this.dep=new Ri,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=s?t:re(t),this._value=s?t:Je(t),this.__v_isShallow=s}get value(){return this.dep.track(),this._value}set value(t){const s=this._rawValue,o=this.__v_isShallow||xt(t)||Ps(t);t=o?t:re(t),it(t,s)&&(this._rawValue=t,this._value=o?t:Je(t),this.dep.trigger())}}function ee(e){return Re(e)?e.value:e}function kr(e){return W(e)?e():ee(e)}const hd={get:(e,t,s)=>t==="__v_raw"?e:ee(Reflect.get(e,t,s)),set:(e,t,s,o)=>{const i=e[t];return Re(i)&&!Re(s)?(i.value=s,!0):Reflect.set(e,t,s,o)}};function fa(e){return Ss(e)?e:new Proxy(e,hd)}class pd{constructor(t){this.__v_isRef=!0,this._value=void 0;const s=this.dep=new Ri,{get:o,set:i}=t(s.track.bind(s),s.trigger.bind(s));this._get=o,this._set=i}get value(){return this._value=this._get()}set value(t){this._set(t)}}function va(e){return new pd(e)}function fd(e){const t=K(e)?new Array(e.length):{};for(const s in e)t[s]=gd(e,s);return t}class vd{constructor(t,s,o){this._object=t,this._key=s,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0}get value(){const t=this._object[this._key];return this._value=t===void 0?this._defaultValue:t}set value(t){this._object[this._key]=t}get dep(){return Gc(re(this._object),this._key)}}function gd(e,t,s){const o=e[t];return Re(o)?o:new vd(e,t,s)}class bd{constructor(t,s,o){this.fn=t,this.setter=s,this._value=void 0,this.dep=new Ri(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=To-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!s,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&xe!==this)return Zl(this,!0),!0}get value(){const t=this.dep.track();return sa(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function md(e,t,s=!1){let o,i;return W(e)?o=e:(o=e.get,i=e.set),new bd(o,i,s)}const Jo={},_i=new WeakMap;let ws;function _d(e,t=!1,s=ws){if(s){let o=_i.get(s);o||_i.set(s,o=[]),o.push(e)}}function yd(e,t,s=le){const{immediate:o,deep:i,once:n,scheduler:r,augmentJob:l,call:a}=s,u=T=>i?T:xt(T)||i===!1||i===0?Kt(T,1):Kt(T);let c,d,f,v,m=!1,_=!1;if(Re(e)?(d=()=>e.value,m=xt(e)):Ss(e)?(d=()=>u(e),m=!0):K(e)?(_=!0,m=e.some(T=>Ss(T)||xt(T)),d=()=>e.map(T=>{if(Re(T))return T.value;if(Ss(T))return u(T);if(W(T))return a?a(T,2):T()})):W(e)?t?d=a?()=>a(e,2):e:d=()=>{if(f){Gt();try{f()}finally{Yt()}}const T=ws;ws=c;try{return a?a(e,3,[v]):e(v)}finally{ws=T}}:d=Tt,t&&i){const T=d,G=i===!0?1/0:i;d=()=>Kt(T(),G)}const z=Hn(),D=()=>{c.stop(),z&&z.active&&Ln(z.effects,c)};if(n&&t){const T=t;t=(...G)=>{T(...G),D()}}let M=_?new Array(e.length).fill(Jo):Jo;const L=T=>{if(!(!(c.flags&1)||!c.dirty&&!T))if(t){const G=c.run();if(i||m||(_?G.some((be,ne)=>it(be,M[ne])):it(G,M))){f&&f();const be=ws;ws=c;try{const ne=[G,M===Jo?void 0:_&&M[0]===Jo?[]:M,v];a?a(t,3,ne):t(...ne),M=G}finally{ws=be}}}else c.run()};return l&&l(L),c=new Xl(d),c.scheduler=r?()=>r(L,!1):L,v=T=>_d(T,!1,c),f=c.onStop=()=>{const T=_i.get(c);if(T){if(a)a(T,4);else for(const G of T)G();_i.delete(c)}},t?o?L(!0):M=c.run():r?r(L.bind(null,!0),!0):c.run(),D.pause=c.pause.bind(c),D.resume=c.resume.bind(c),D.stop=D,D}function Kt(e,t=1/0,s){if(t<=0||!Ie(e)||e.__v_skip||(s=s||new Set,s.has(e)))return e;if(s.add(e),t--,Re(e))Kt(e.value,t,s);else if(K(e))for(let o=0;o<e.length;o++)Kt(e[o],t,s);else if(Hl(e)||Js(e))e.forEach(o=>{Kt(o,t,s)});else if(Ul(e)){for(const o in e)Kt(e[o],t,s);for(const o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&Kt(e[o],t,s)}return e}/**
* @vue/runtime-core v3.5.14
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Wo(e,t,s,o){try{return o?e(...o):e()}catch(i){Bi(i,t,s)}}function zt(e,t,s,o){if(W(e)){const i=Wo(e,t,s,o);return i&&Nl(i)&&i.catch(n=>{Bi(n,t,s)}),i}if(K(e)){const i=[];for(let n=0;n<e.length;n++)i.push(zt(e[n],t,s,o));return i}}function Bi(e,t,s,o=!0){const i=t?t.vnode:null,{errorHandler:n,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||le;if(t){let l=t.parent;const a=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${s}`;for(;l;){const c=l.ec;if(c){for(let d=0;d<c.length;d++)if(c[d](e,a,u)===!1)return}l=l.parent}if(n){Gt(),Wo(n,null,10,[e,a,u]),Yt();return}}xd(e,s,i,o,r)}function xd(e,t,s,o=!0,i=!1){if(i)throw e;console.error(e)}const Ze=[];let Rt=-1;const eo=[];let rs=null,Ws=0;const ga=Promise.resolve();let yi=null;function Yn(e){const t=yi||ga;return e?t.then(this?e.bind(this):e):t}function wd(e){let t=Rt+1,s=Ze.length;for(;t<s;){const o=t+s>>>1,i=Ze[o],n=Mo(i);n<e||n===e&&i.flags&2?t=o+1:s=o}return t}function Qn(e){if(!(e.flags&1)){const t=Mo(e),s=Ze[Ze.length-1];!s||!(e.flags&2)&&t>=Mo(s)?Ze.push(e):Ze.splice(wd(t),0,e),e.flags|=1,ba()}}function ba(){yi||(yi=ga.then(_a))}function kd(e){K(e)?eo.push(...e):rs&&e.id===-1?rs.splice(Ws+1,0,e):e.flags&1||(eo.push(e),e.flags|=1),ba()}function Cr(e,t,s=Rt+1){for(;s<Ze.length;s++){const o=Ze[s];if(o&&o.flags&2){if(e&&o.id!==e.uid)continue;Ze.splice(s,1),s--,o.flags&4&&(o.flags&=-2),o(),o.flags&4||(o.flags&=-2)}}}function ma(e){if(eo.length){const t=[...new Set(eo)].sort((s,o)=>Mo(s)-Mo(o));if(eo.length=0,rs){rs.push(...t);return}for(rs=t,Ws=0;Ws<rs.length;Ws++){const s=rs[Ws];s.flags&4&&(s.flags&=-2),s.flags&8||s(),s.flags&=-2}rs=null,Ws=0}}const Mo=e=>e.id==null?e.flags&2?-1:1/0:e.id;function _a(e){try{for(Rt=0;Rt<Ze.length;Rt++){const t=Ze[Rt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Wo(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Rt<Ze.length;Rt++){const t=Ze[Rt];t&&(t.flags&=-2)}Rt=-1,Ze.length=0,ma(),yi=null,(Ze.length||eo.length)&&_a()}}let Le=null,ya=null;function xi(e){const t=Le;return Le=e,ya=e&&e.type.__scopeId||null,t}function Oe(e,t=Le,s){if(!t||e._n)return e;const o=(...i)=>{o._d&&Br(-1);const n=xi(t);let r;try{r=e(...i)}finally{xi(n),o._d&&Br(1)}return r};return o._n=!0,o._c=!0,o._d=!0,o}function us(e,t){if(Le===null)return e;const s=Di(Le),o=e.dirs||(e.dirs=[]);for(let i=0;i<t.length;i++){let[n,r,l,a=le]=t[i];n&&(W(n)&&(n={mounted:n,updated:n}),n.deep&&Kt(r),o.push({dir:n,instance:s,value:r,oldValue:void 0,arg:l,modifiers:a}))}return e}function fs(e,t,s,o){const i=e.dirs,n=t&&t.dirs;for(let r=0;r<i.length;r++){const l=i[r];n&&(l.oldValue=n[r].value);let a=l.dir[o];a&&(Gt(),zt(a,s,8,[e.el,l,e,t]),Yt())}}const Cd=Symbol("_vte"),Ed=e=>e.__isTeleport;function Xn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Xn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}/*! #__NO_SIDE_EFFECTS__ */function Et(e,t){return W(e)?Ge({name:e.name},t,{setup:e}):e}function xa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function wi(e,t,s,o,i=!1){if(K(e)){e.forEach((m,_)=>wi(m,t&&(K(t)?t[_]:t),s,o,i));return}if(to(o)&&!i){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&wi(e,t,s,o.component.subTree);return}const n=o.shapeFlag&4?Di(o.component):o.el,r=i?null:n,{i:l,r:a}=e,u=t&&t.r,c=l.refs===le?l.refs={}:l.refs,d=l.setupState,f=re(d),v=d===le?()=>!1:m=>de(f,m);if(u!=null&&u!==a&&(Me(u)?(c[u]=null,v(u)&&(d[u]=null)):Re(u)&&(u.value=null)),W(a))Wo(a,l,12,[r,c]);else{const m=Me(a),_=Re(a);if(m||_){const z=()=>{if(e.f){const D=m?v(a)?d[a]:c[a]:a.value;i?K(D)&&Ln(D,n):K(D)?D.includes(n)||D.push(n):m?(c[a]=[n],v(a)&&(d[a]=c[a])):(a.value=[n],e.k&&(c[e.k]=a.value))}else m?(c[a]=r,v(a)&&(d[a]=r)):_&&(a.value=r,e.k&&(c[e.k]=r))};r?(z.id=-1,at(z,s)):z()}}}Oi().requestIdleCallback;Oi().cancelIdleCallback;const to=e=>!!e.type.__asyncLoader,wa=e=>e.type.__isKeepAlive;function Sd(e,t){ka(e,"a",t)}function $d(e,t){ka(e,"da",t)}function ka(e,t,s=Ne){const o=e.__wdc||(e.__wdc=()=>{let i=s;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Ti(t,o,s),s){let i=s.parent;for(;i&&i.parent;)wa(i.parent.vnode)&&Id(o,t,s,i),i=i.parent}}function Id(e,t,s,o){const i=Ti(t,e,o,!0);Ea(()=>{Ln(o[t],i)},s)}function Ti(e,t,s=Ne,o=!1){if(s){const i=s[e]||(s[e]=[]),n=t.__weh||(t.__weh=(...r)=>{Gt();const l=Go(s),a=zt(t,s,e,r);return l(),Yt(),a});return o?i.unshift(n):i.push(n),n}}const Xt=e=>(t,s=Ne)=>{(!Fo||e==="sp")&&Ti(e,(...o)=>t(...o),s)},Ad=Xt("bm"),Ca=Xt("m"),Pd=Xt("bu"),Od=Xt("u"),Rd=Xt("bum"),Ea=Xt("um"),Bd=Xt("sp"),Td=Xt("rtg"),zd=Xt("rtc");function Md(e,t=Ne){Ti("ec",e,t)}const Dd=Symbol.for("v-ndc");function Te(e,t,s={},o,i){if(Le.ce||Le.parent&&to(Le.parent)&&Le.parent.ce)return t!=="default"&&(s.name=t),ut(),wn(vt,null,[Pe("slot",s,o)],64);let n=e[t];n&&n._c&&(n._d=!1),ut();const r=n&&Sa(n(s)),l=s.key||r&&r.key,a=wn(vt,{key:(l&&!Qt(l)?l:`_${t}`)+""},r||[],r&&e._===1?64:-2);return a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),n&&n._c&&(n._d=!0),a}function Sa(e){return e.some(t=>Lo(t)?!(t.type===Os||t.type===vt&&!Sa(t.children)):!0)?e:null}const mn=e=>e?Wa(e)?Di(e):mn(e.parent):null,Co=Ge(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>mn(e.parent),$root:e=>mn(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Ia(e),$forceUpdate:e=>e.f||(e.f=()=>{Qn(e.update)}),$nextTick:e=>e.n||(e.n=Yn.bind(e.proxy)),$watch:e=>nu.bind(e)}),Yi=(e,t)=>e!==le&&!e.__isScriptSetup&&de(e,t),Ld={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:s,setupState:o,data:i,props:n,accessCache:r,type:l,appContext:a}=e;let u;if(t[0]!=="$"){const v=r[t];if(v!==void 0)switch(v){case 1:return o[t];case 2:return i[t];case 4:return s[t];case 3:return n[t]}else{if(Yi(o,t))return r[t]=1,o[t];if(i!==le&&de(i,t))return r[t]=2,i[t];if((u=e.propsOptions[0])&&de(u,t))return r[t]=3,n[t];if(s!==le&&de(s,t))return r[t]=4,s[t];_n&&(r[t]=0)}}const c=Co[t];let d,f;if(c)return t==="$attrs"&&We(e.attrs,"get",""),c(e);if((d=l.__cssModules)&&(d=d[t]))return d;if(s!==le&&de(s,t))return r[t]=4,s[t];if(f=a.config.globalProperties,de(f,t))return f[t]},set({_:e},t,s){const{data:o,setupState:i,ctx:n}=e;return Yi(i,t)?(i[t]=s,!0):o!==le&&de(o,t)?(o[t]=s,!0):de(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(n[t]=s,!0)},has({_:{data:e,setupState:t,accessCache:s,ctx:o,appContext:i,propsOptions:n}},r){let l;return!!s[r]||e!==le&&de(e,r)||Yi(t,r)||(l=n[0])&&de(l,r)||de(o,r)||de(Co,r)||de(i.config.globalProperties,r)},defineProperty(e,t,s){return s.get!=null?e._.accessCache[t]=0:de(s,"value")&&this.set(e,t,s.value,null),Reflect.defineProperty(e,t,s)}};function Er(e){return K(e)?e.reduce((t,s)=>(t[s]=null,t),{}):e}let _n=!0;function Fd(e){const t=Ia(e),s=e.proxy,o=e.ctx;_n=!1,t.beforeCreate&&Sr(t.beforeCreate,e,"bc");const{data:i,computed:n,methods:r,watch:l,provide:a,inject:u,created:c,beforeMount:d,mounted:f,beforeUpdate:v,updated:m,activated:_,deactivated:z,beforeDestroy:D,beforeUnmount:M,destroyed:L,unmounted:T,render:G,renderTracked:be,renderTriggered:ne,errorCaptured:X,serverPrefetch:J,expose:me,inheritAttrs:C,components:R,directives:V,filters:Ce}=t;if(u&&Vd(u,o,null),r)for(const N in r){const ae=r[N];W(ae)&&(o[N]=ae.bind(s))}if(i){const N=i.call(s,s);Ie(N)&&(e.data=qo(N))}if(_n=!0,n)for(const N in n){const ae=n[N],Lt=W(ae)?ae.bind(s,s):W(ae.get)?ae.get.bind(s,s):Tt,Jt=!W(ae)&&W(ae.set)?ae.set.bind(s):Tt,St=ct({get:Lt,set:Jt});Object.defineProperty(o,N,{enumerable:!0,configurable:!0,get:()=>St.value,set:tt=>St.value=tt})}if(l)for(const N in l)$a(l[N],o,s,N);if(a){const N=W(a)?a.call(s):a;Reflect.ownKeys(N).forEach(ae=>{Eo(ae,N[ae])})}c&&Sr(c,e,"c");function Y(N,ae){K(ae)?ae.forEach(Lt=>N(Lt.bind(s))):ae&&N(ae.bind(s))}if(Y(Ad,d),Y(Ca,f),Y(Pd,v),Y(Od,m),Y(Sd,_),Y($d,z),Y(Md,X),Y(zd,be),Y(Td,ne),Y(Rd,M),Y(Ea,T),Y(Bd,J),K(me))if(me.length){const N=e.exposed||(e.exposed={});me.forEach(ae=>{Object.defineProperty(N,ae,{get:()=>s[ae],set:Lt=>s[ae]=Lt})})}else e.exposed||(e.exposed={});G&&e.render===Tt&&(e.render=G),C!=null&&(e.inheritAttrs=C),R&&(e.components=R),V&&(e.directives=V),J&&xa(e)}function Vd(e,t,s=Tt){K(e)&&(e=yn(e));for(const o in e){const i=e[o];let n;Ie(i)?"default"in i?n=je(i.from||o,i.default,!0):n=je(i.from||o):n=je(i),Re(n)?Object.defineProperty(t,o,{enumerable:!0,configurable:!0,get:()=>n.value,set:r=>n.value=r}):t[o]=n}}function Sr(e,t,s){zt(K(e)?e.map(o=>o.bind(t.proxy)):e.bind(t.proxy),t,s)}function $a(e,t,s,o){let i=o.includes(".")?Ha(s,o):()=>s[o];if(Me(e)){const n=t[e];W(n)&&So(i,n)}else if(W(e))So(i,e.bind(s));else if(Ie(e))if(K(e))e.forEach(n=>$a(n,t,s,o));else{const n=W(e.handler)?e.handler.bind(s):t[e.handler];W(n)&&So(i,n,e)}}function Ia(e){const t=e.type,{mixins:s,extends:o}=t,{mixins:i,optionsCache:n,config:{optionMergeStrategies:r}}=e.appContext,l=n.get(t);let a;return l?a=l:!i.length&&!s&&!o?a=t:(a={},i.length&&i.forEach(u=>ki(a,u,r,!0)),ki(a,t,r)),Ie(t)&&n.set(t,a),a}function ki(e,t,s,o=!1){const{mixins:i,extends:n}=t;n&&ki(e,n,s,!0),i&&i.forEach(r=>ki(e,r,s,!0));for(const r in t)if(!(o&&r==="expose")){const l=Hd[r]||s&&s[r];e[r]=l?l(e[r],t[r]):t[r]}return e}const Hd={data:$r,props:Ir,emits:Ir,methods:_o,computed:_o,beforeCreate:Xe,created:Xe,beforeMount:Xe,mounted:Xe,beforeUpdate:Xe,updated:Xe,beforeDestroy:Xe,beforeUnmount:Xe,destroyed:Xe,unmounted:Xe,activated:Xe,deactivated:Xe,errorCaptured:Xe,serverPrefetch:Xe,components:_o,directives:_o,watch:jd,provide:$r,inject:Nd};function $r(e,t){return t?e?function(){return Ge(W(e)?e.call(this,this):e,W(t)?t.call(this,this):t)}:t:e}function Nd(e,t){return _o(yn(e),yn(t))}function yn(e){if(K(e)){const t={};for(let s=0;s<e.length;s++)t[e[s]]=e[s];return t}return e}function Xe(e,t){return e?[...new Set([].concat(e,t))]:t}function _o(e,t){return e?Ge(Object.create(null),e,t):t}function Ir(e,t){return e?K(e)&&K(t)?[...new Set([...e,...t])]:Ge(Object.create(null),Er(e),Er(t??{})):t}function jd(e,t){if(!e)return t;if(!t)return e;const s=Ge(Object.create(null),e);for(const o in t)s[o]=Xe(e[o],t[o]);return s}function Aa(){return{app:null,config:{isNativeTag:Bc,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ud=0;function qd(e,t){return function(o,i=null){W(o)||(o=Ge({},o)),i!=null&&!Ie(i)&&(i=null);const n=Aa(),r=new WeakSet,l=[];let a=!1;const u=n.app={_uid:Ud++,_component:o,_props:i,_container:null,_context:n,_instance:null,version:$u,get config(){return n.config},set config(c){},use(c,...d){return r.has(c)||(c&&W(c.install)?(r.add(c),c.install(u,...d)):W(c)&&(r.add(c),c(u,...d))),u},mixin(c){return n.mixins.includes(c)||n.mixins.push(c),u},component(c,d){return d?(n.components[c]=d,u):n.components[c]},directive(c,d){return d?(n.directives[c]=d,u):n.directives[c]},mount(c,d,f){if(!a){const v=u._ceVNode||Pe(o,i);return v.appContext=n,f===!0?f="svg":f===!1&&(f=void 0),e(v,c,f),a=!0,u._container=c,c.__vue_app__=u,Di(v.component)}},onUnmount(c){l.push(c)},unmount(){a&&(zt(l,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(c,d){return n.provides[c]=d,u},runWithContext(c){const d=$s;$s=u;try{return c()}finally{$s=d}}};return u}}let $s=null;function Eo(e,t){if(Ne){let s=Ne.provides;const o=Ne.parent&&Ne.parent.provides;o===s&&(s=Ne.provides=Object.create(o)),s[e]=t}}function je(e,t,s=!1){const o=Ne||Le;if(o||$s){const i=$s?$s._context.provides:o?o.parent==null?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return s&&W(t)?t.call(o&&o.proxy):t}}function Pa(){return!!(Ne||Le||$s)}const Oa={},Ra=()=>Object.create(Oa),Ba=e=>Object.getPrototypeOf(e)===Oa;function Kd(e,t,s,o=!1){const i={},n=Ra();e.propsDefaults=Object.create(null),Ta(e,t,i,n);for(const r in e.propsOptions[0])r in i||(i[r]=void 0);s?e.props=o?i:ua(i):e.type.props?e.props=i:e.props=n,e.attrs=n}function Wd(e,t,s,o){const{props:i,attrs:n,vnode:{patchFlag:r}}=e,l=re(i),[a]=e.propsOptions;let u=!1;if((o||r>0)&&!(r&16)){if(r&8){const c=e.vnode.dynamicProps;for(let d=0;d<c.length;d++){let f=c[d];if(zi(e.emitsOptions,f))continue;const v=t[f];if(a)if(de(n,f))v!==n[f]&&(n[f]=v,u=!0);else{const m=Wt(f);i[m]=xn(a,l,m,v,e,!1)}else v!==n[f]&&(n[f]=v,u=!0)}}}else{Ta(e,t,i,n)&&(u=!0);let c;for(const d in l)(!t||!de(t,d)&&((c=ps(d))===d||!de(t,c)))&&(a?s&&(s[d]!==void 0||s[c]!==void 0)&&(i[d]=xn(a,l,d,void 0,e,!0)):delete i[d]);if(n!==l)for(const d in n)(!t||!de(t,d))&&(delete n[d],u=!0)}u&&qt(e.attrs,"set","")}function Ta(e,t,s,o){const[i,n]=e.propsOptions;let r=!1,l;if(t)for(let a in t){if(xo(a))continue;const u=t[a];let c;i&&de(i,c=Wt(a))?!n||!n.includes(c)?s[c]=u:(l||(l={}))[c]=u:zi(e.emitsOptions,a)||(!(a in o)||u!==o[a])&&(o[a]=u,r=!0)}if(n){const a=re(s),u=l||le;for(let c=0;c<n.length;c++){const d=n[c];s[d]=xn(i,a,d,u[d],e,!de(u,d))}}return r}function xn(e,t,s,o,i,n){const r=e[s];if(r!=null){const l=de(r,"default");if(l&&o===void 0){const a=r.default;if(r.type!==Function&&!r.skipFactory&&W(a)){const{propsDefaults:u}=i;if(s in u)o=u[s];else{const c=Go(i);o=u[s]=a.call(null,t),c()}}else o=a;i.ce&&i.ce._setProp(s,o)}r[0]&&(n&&!l?o=!1:r[1]&&(o===""||o===ps(s))&&(o=!0))}return o}const Gd=new WeakMap;function za(e,t,s=!1){const o=s?Gd:t.propsCache,i=o.get(e);if(i)return i;const n=e.props,r={},l=[];let a=!1;if(!W(e)){const c=d=>{a=!0;const[f,v]=za(d,t,!0);Ge(r,f),v&&l.push(...v)};!s&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!n&&!a)return Ie(e)&&o.set(e,Xs),Xs;if(K(n))for(let c=0;c<n.length;c++){const d=Wt(n[c]);Ar(d)&&(r[d]=le)}else if(n)for(const c in n){const d=Wt(c);if(Ar(d)){const f=n[c],v=r[d]=K(f)||W(f)?{type:f}:Ge({},f),m=v.type;let _=!1,z=!0;if(K(m))for(let D=0;D<m.length;++D){const M=m[D],L=W(M)&&M.name;if(L==="Boolean"){_=!0;break}else L==="String"&&(z=!1)}else _=W(m)&&m.name==="Boolean";v[0]=_,v[1]=z,(_||de(v,"default"))&&l.push(d)}}const u=[r,l];return Ie(e)&&o.set(e,u),u}function Ar(e){return e[0]!=="$"&&!xo(e)}const Jn=e=>e[0]==="_"||e==="$stable",Zn=e=>K(e)?e.map(Bt):[Bt(e)],Yd=(e,t,s)=>{if(t._n)return t;const o=Oe((...i)=>Zn(t(...i)),s);return o._c=!1,o},Ma=(e,t,s)=>{const o=e._ctx;for(const i in e){if(Jn(i))continue;const n=e[i];if(W(n))t[i]=Yd(i,n,o);else if(n!=null){const r=Zn(n);t[i]=()=>r}}},Da=(e,t)=>{const s=Zn(t);e.slots.default=()=>s},La=(e,t,s)=>{for(const o in t)(s||!Jn(o))&&(e[o]=t[o])},Qd=(e,t,s)=>{const o=e.slots=Ra();if(e.vnode.shapeFlag&32){const i=t._;i?(La(o,t,s),s&&Kl(o,"_",i,!0)):Ma(t,o)}else t&&Da(e,t)},Xd=(e,t,s)=>{const{vnode:o,slots:i}=e;let n=!0,r=le;if(o.shapeFlag&32){const l=t._;l?s&&l===1?n=!1:La(i,t,s):(n=!t.$stable,Ma(t,i)),r=t}else t&&(Da(e,t),r={default:1});if(n)for(const l in i)!Jn(l)&&r[l]==null&&delete i[l]},at=hu;function Jd(e){return Zd(e)}function Zd(e,t){const s=Oi();s.__VUE__=!0;const{insert:o,remove:i,patchProp:n,createElement:r,createText:l,createComment:a,setText:u,setElementText:c,parentNode:d,nextSibling:f,setScopeId:v=Tt,insertStaticContent:m}=e,_=(h,p,b,y=null,k=null,w=null,A=void 0,I=null,$=!!p.dynamicChildren)=>{if(h===p)return;h&&!co(h,p)&&(y=x(h),tt(h,k,w,!0),h=null),p.patchFlag===-2&&($=!1,p.dynamicChildren=null);const{type:S,ref:j,shapeFlag:O}=p;switch(S){case Mi:z(h,p,b,y);break;case Os:D(h,p,b,y);break;case Xi:h==null&&M(p,b,y,A);break;case vt:R(h,p,b,y,k,w,A,I,$);break;default:O&1?G(h,p,b,y,k,w,A,I,$):O&6?V(h,p,b,y,k,w,A,I,$):(O&64||O&128)&&S.process(h,p,b,y,k,w,A,I,$,F)}j!=null&&k&&wi(j,h&&h.ref,w,p||h,!p)},z=(h,p,b,y)=>{if(h==null)o(p.el=l(p.children),b,y);else{const k=p.el=h.el;p.children!==h.children&&u(k,p.children)}},D=(h,p,b,y)=>{h==null?o(p.el=a(p.children||""),b,y):p.el=h.el},M=(h,p,b,y)=>{[h.el,h.anchor]=m(h.children,p,b,y,h.el,h.anchor)},L=({el:h,anchor:p},b,y)=>{let k;for(;h&&h!==p;)k=f(h),o(h,b,y),h=k;o(p,b,y)},T=({el:h,anchor:p})=>{let b;for(;h&&h!==p;)b=f(h),i(h),h=b;i(p)},G=(h,p,b,y,k,w,A,I,$)=>{p.type==="svg"?A="svg":p.type==="math"&&(A="mathml"),h==null?be(p,b,y,k,w,A,I,$):J(h,p,k,w,A,I,$)},be=(h,p,b,y,k,w,A,I)=>{let $,S;const{props:j,shapeFlag:O,transition:H,dirs:q}=h;if($=h.el=r(h.type,w,j&&j.is,j),O&8?c($,h.children):O&16&&X(h.children,$,null,y,k,Qi(h,w),A,I),q&&fs(h,null,y,"created"),ne($,h,h.scopeId,A,y),j){for(const _e in j)_e!=="value"&&!xo(_e)&&n($,_e,null,j[_e],w,y);"value"in j&&n($,"value",null,j.value,w),(S=j.onVnodeBeforeMount)&&Pt(S,y,h)}q&&fs(h,null,y,"beforeMount");const oe=eu(k,H);oe&&H.beforeEnter($),o($,p,b),((S=j&&j.onVnodeMounted)||oe||q)&&at(()=>{S&&Pt(S,y,h),oe&&H.enter($),q&&fs(h,null,y,"mounted")},k)},ne=(h,p,b,y,k)=>{if(b&&v(h,b),y)for(let w=0;w<y.length;w++)v(h,y[w]);if(k){let w=k.subTree;if(p===w||Ua(w.type)&&(w.ssContent===p||w.ssFallback===p)){const A=k.vnode;ne(h,A,A.scopeId,A.slotScopeIds,k.parent)}}},X=(h,p,b,y,k,w,A,I,$=0)=>{for(let S=$;S<h.length;S++){const j=h[S]=I?ls(h[S]):Bt(h[S]);_(null,j,p,b,y,k,w,A,I)}},J=(h,p,b,y,k,w,A)=>{const I=p.el=h.el;let{patchFlag:$,dynamicChildren:S,dirs:j}=p;$|=h.patchFlag&16;const O=h.props||le,H=p.props||le;let q;if(b&&vs(b,!1),(q=H.onVnodeBeforeUpdate)&&Pt(q,b,p,h),j&&fs(p,h,b,"beforeUpdate"),b&&vs(b,!0),(O.innerHTML&&H.innerHTML==null||O.textContent&&H.textContent==null)&&c(I,""),S?me(h.dynamicChildren,S,I,b,y,Qi(p,k),w):A||ae(h,p,I,null,b,y,Qi(p,k),w,!1),$>0){if($&16)C(I,O,H,b,k);else if($&2&&O.class!==H.class&&n(I,"class",null,H.class,k),$&4&&n(I,"style",O.style,H.style,k),$&8){const oe=p.dynamicProps;for(let _e=0;_e<oe.length;_e++){const ue=oe[_e],nt=O[ue],st=H[ue];(st!==nt||ue==="value")&&n(I,ue,nt,st,k,b)}}$&1&&h.children!==p.children&&c(I,p.children)}else!A&&S==null&&C(I,O,H,b,k);((q=H.onVnodeUpdated)||j)&&at(()=>{q&&Pt(q,b,p,h),j&&fs(p,h,b,"updated")},y)},me=(h,p,b,y,k,w,A)=>{for(let I=0;I<p.length;I++){const $=h[I],S=p[I],j=$.el&&($.type===vt||!co($,S)||$.shapeFlag&70)?d($.el):b;_($,S,j,null,y,k,w,A,!0)}},C=(h,p,b,y,k)=>{if(p!==b){if(p!==le)for(const w in p)!xo(w)&&!(w in b)&&n(h,w,p[w],null,k,y);for(const w in b){if(xo(w))continue;const A=b[w],I=p[w];A!==I&&w!=="value"&&n(h,w,I,A,k,y)}"value"in b&&n(h,"value",p.value,b.value,k)}},R=(h,p,b,y,k,w,A,I,$)=>{const S=p.el=h?h.el:l(""),j=p.anchor=h?h.anchor:l("");let{patchFlag:O,dynamicChildren:H,slotScopeIds:q}=p;q&&(I=I?I.concat(q):q),h==null?(o(S,b,y),o(j,b,y),X(p.children||[],b,j,k,w,A,I,$)):O>0&&O&64&&H&&h.dynamicChildren?(me(h.dynamicChildren,H,b,k,w,A,I),(p.key!=null||k&&p===k.subTree)&&Fa(h,p,!0)):ae(h,p,b,j,k,w,A,I,$)},V=(h,p,b,y,k,w,A,I,$)=>{p.slotScopeIds=I,h==null?p.shapeFlag&512?k.ctx.activate(p,b,y,A,$):Ce(p,b,y,k,w,A,$):ze(h,p,$)},Ce=(h,p,b,y,k,w,A)=>{const I=h.component=yu(h,y,k);if(wa(h)&&(I.ctx.renderer=F),wu(I,!1,A),I.asyncDep){if(k&&k.registerDep(I,Y,A),!h.el){const $=I.subTree=Pe(Os);D(null,$,p,b)}}else Y(I,h,p,b,k,w,A)},ze=(h,p,b)=>{const y=p.component=h.component;if(du(h,p,b))if(y.asyncDep&&!y.asyncResolved){N(y,p,b);return}else y.next=p,y.update();else p.el=h.el,y.vnode=p},Y=(h,p,b,y,k,w,A)=>{const I=()=>{if(h.isMounted){let{next:O,bu:H,u:q,parent:oe,vnode:_e}=h;{const It=Va(h);if(It){O&&(O.el=_e.el,N(h,O,A)),It.asyncDep.then(()=>{h.isUnmounted||I()});return}}let ue=O,nt;vs(h,!1),O?(O.el=_e.el,N(h,O,A)):O=_e,H&&Ui(H),(nt=O.props&&O.props.onVnodeBeforeUpdate)&&Pt(nt,oe,O,_e),vs(h,!0);const st=Or(h),$t=h.subTree;h.subTree=st,_($t,st,d($t.el),x($t),h,k,w),O.el=st.el,ue===null&&uu(h,st.el),q&&at(q,k),(nt=O.props&&O.props.onVnodeUpdated)&&at(()=>Pt(nt,oe,O,_e),k)}else{let O;const{el:H,props:q}=p,{bm:oe,m:_e,parent:ue,root:nt,type:st}=h,$t=to(p);vs(h,!1),oe&&Ui(oe),!$t&&(O=q&&q.onVnodeBeforeMount)&&Pt(O,ue,p),vs(h,!0);{nt.ce&&nt.ce._injectChildStyle(st);const It=h.subTree=Or(h);_(null,It,b,y,h,k,w),p.el=It.el}if(_e&&at(_e,k),!$t&&(O=q&&q.onVnodeMounted)){const It=p;at(()=>Pt(O,ue,It),k)}(p.shapeFlag&256||ue&&to(ue.vnode)&&ue.vnode.shapeFlag&256)&&h.a&&at(h.a,k),h.isMounted=!0,p=b=y=null}};h.scope.on();const $=h.effect=new Xl(I);h.scope.off();const S=h.update=$.run.bind($),j=h.job=$.runIfDirty.bind($);j.i=h,j.id=h.uid,$.scheduler=()=>Qn(j),vs(h,!0),S()},N=(h,p,b)=>{p.component=h;const y=h.vnode.props;h.vnode=p,h.next=null,Wd(h,p.props,y,b),Xd(h,p.children,b),Gt(),Cr(h),Yt()},ae=(h,p,b,y,k,w,A,I,$=!1)=>{const S=h&&h.children,j=h?h.shapeFlag:0,O=p.children,{patchFlag:H,shapeFlag:q}=p;if(H>0){if(H&128){Jt(S,O,b,y,k,w,A,I,$);return}else if(H&256){Lt(S,O,b,y,k,w,A,I,$);return}}q&8?(j&16&&ht(S,k,w),O!==S&&c(b,O)):j&16?q&16?Jt(S,O,b,y,k,w,A,I,$):ht(S,k,w,!0):(j&8&&c(b,""),q&16&&X(O,b,y,k,w,A,I,$))},Lt=(h,p,b,y,k,w,A,I,$)=>{h=h||Xs,p=p||Xs;const S=h.length,j=p.length,O=Math.min(S,j);let H;for(H=0;H<O;H++){const q=p[H]=$?ls(p[H]):Bt(p[H]);_(h[H],q,b,null,k,w,A,I,$)}S>j?ht(h,k,w,!0,!1,O):X(p,b,y,k,w,A,I,$,O)},Jt=(h,p,b,y,k,w,A,I,$)=>{let S=0;const j=p.length;let O=h.length-1,H=j-1;for(;S<=O&&S<=H;){const q=h[S],oe=p[S]=$?ls(p[S]):Bt(p[S]);if(co(q,oe))_(q,oe,b,null,k,w,A,I,$);else break;S++}for(;S<=O&&S<=H;){const q=h[O],oe=p[H]=$?ls(p[H]):Bt(p[H]);if(co(q,oe))_(q,oe,b,null,k,w,A,I,$);else break;O--,H--}if(S>O){if(S<=H){const q=H+1,oe=q<j?p[q].el:y;for(;S<=H;)_(null,p[S]=$?ls(p[S]):Bt(p[S]),b,oe,k,w,A,I,$),S++}}else if(S>H)for(;S<=O;)tt(h[S],k,w,!0),S++;else{const q=S,oe=S,_e=new Map;for(S=oe;S<=H;S++){const rt=p[S]=$?ls(p[S]):Bt(p[S]);rt.key!=null&&_e.set(rt.key,S)}let ue,nt=0;const st=H-oe+1;let $t=!1,It=0;const lo=new Array(st);for(S=0;S<st;S++)lo[S]=0;for(S=q;S<=O;S++){const rt=h[S];if(nt>=st){tt(rt,k,w,!0);continue}let At;if(rt.key!=null)At=_e.get(rt.key);else for(ue=oe;ue<=H;ue++)if(lo[ue-oe]===0&&co(rt,p[ue])){At=ue;break}At===void 0?tt(rt,k,w,!0):(lo[At-oe]=S+1,At>=It?It=At:$t=!0,_(rt,p[At],b,null,k,w,A,I,$),nt++)}const mr=$t?tu(lo):Xs;for(ue=mr.length-1,S=st-1;S>=0;S--){const rt=oe+S,At=p[rt],_r=rt+1<j?p[rt+1].el:y;lo[S]===0?_(null,At,b,_r,k,w,A,I,$):$t&&(ue<0||S!==mr[ue]?St(At,b,_r,2):ue--)}}},St=(h,p,b,y,k=null)=>{const{el:w,type:A,transition:I,children:$,shapeFlag:S}=h;if(S&6){St(h.component.subTree,p,b,y);return}if(S&128){h.suspense.move(p,b,y);return}if(S&64){A.move(h,p,b,F);return}if(A===vt){o(w,p,b);for(let O=0;O<$.length;O++)St($[O],p,b,y);o(h.anchor,p,b);return}if(A===Xi){L(h,p,b);return}if(y!==2&&S&1&&I)if(y===0)I.beforeEnter(w),o(w,p,b),at(()=>I.enter(w),k);else{const{leave:O,delayLeave:H,afterLeave:q}=I,oe=()=>{h.ctx.isUnmounted?i(w):o(w,p,b)},_e=()=>{O(w,()=>{oe(),q&&q()})};H?H(w,oe,_e):_e()}else o(w,p,b)},tt=(h,p,b,y=!1,k=!1)=>{const{type:w,props:A,ref:I,children:$,dynamicChildren:S,shapeFlag:j,patchFlag:O,dirs:H,cacheIndex:q}=h;if(O===-2&&(k=!1),I!=null&&(Gt(),wi(I,null,b,h,!0),Yt()),q!=null&&(p.renderCache[q]=void 0),j&256){p.ctx.deactivate(h);return}const oe=j&1&&H,_e=!to(h);let ue;if(_e&&(ue=A&&A.onVnodeBeforeUnmount)&&Pt(ue,p,h),j&6)Yo(h.component,b,y);else{if(j&128){h.suspense.unmount(b,y);return}oe&&fs(h,null,p,"beforeUnmount"),j&64?h.type.remove(h,p,b,F,y):S&&!S.hasOnce&&(w!==vt||O>0&&O&64)?ht(S,p,b,!1,!0):(w===vt&&O&384||!k&&j&16)&&ht($,p,b),y&&Rs(h)}(_e&&(ue=A&&A.onVnodeUnmounted)||oe)&&at(()=>{ue&&Pt(ue,p,h),oe&&fs(h,null,p,"unmounted")},b)},Rs=h=>{const{type:p,el:b,anchor:y,transition:k}=h;if(p===vt){Bs(b,y);return}if(p===Xi){T(h);return}const w=()=>{i(b),k&&!k.persisted&&k.afterLeave&&k.afterLeave()};if(h.shapeFlag&1&&k&&!k.persisted){const{leave:A,delayLeave:I}=k,$=()=>A(b,w);I?I(h.el,w,$):$()}else w()},Bs=(h,p)=>{let b;for(;h!==p;)b=f(h),i(h),h=b;i(p)},Yo=(h,p,b)=>{const{bum:y,scope:k,job:w,subTree:A,um:I,m:$,a:S,parent:j,slots:{__:O}}=h;Pr($),Pr(S),y&&Ui(y),j&&K(O)&&O.forEach(H=>{j.renderCache[H]=void 0}),k.stop(),w&&(w.flags|=8,tt(A,h,p,b)),I&&at(I,p),at(()=>{h.isUnmounted=!0},p),p&&p.pendingBranch&&!p.isUnmounted&&h.asyncDep&&!h.asyncResolved&&h.suspenseId===p.pendingId&&(p.deps--,p.deps===0&&p.resolve())},ht=(h,p,b,y=!1,k=!1,w=0)=>{for(let A=w;A<h.length;A++)tt(h[A],p,b,y,k)},x=h=>{if(h.shapeFlag&6)return x(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const p=f(h.anchor||h.el),b=p&&p[Cd];return b?f(b):p};let B=!1;const P=(h,p,b)=>{h==null?p._vnode&&tt(p._vnode,null,null,!0):_(p._vnode||null,h,p,null,null,null,b),p._vnode=h,B||(B=!0,Cr(),ma(),B=!1)},F={p:_,um:tt,m:St,r:Rs,mt:Ce,mc:X,pc:ae,pbc:me,n:x,o:e};return{render:P,hydrate:void 0,createApp:qd(P)}}function Qi({type:e,props:t},s){return s==="svg"&&e==="foreignObject"||s==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:s}function vs({effect:e,job:t},s){s?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function eu(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Fa(e,t,s=!1){const o=e.children,i=t.children;if(K(o)&&K(i))for(let n=0;n<o.length;n++){const r=o[n];let l=i[n];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=i[n]=ls(i[n]),l.el=r.el),!s&&l.patchFlag!==-2&&Fa(r,l)),l.type===Mi&&(l.el=r.el),l.type===Os&&!l.el&&(l.el=r.el)}}function tu(e){const t=e.slice(),s=[0];let o,i,n,r,l;const a=e.length;for(o=0;o<a;o++){const u=e[o];if(u!==0){if(i=s[s.length-1],e[i]<u){t[o]=i,s.push(o);continue}for(n=0,r=s.length-1;n<r;)l=n+r>>1,e[s[l]]<u?n=l+1:r=l;u<e[s[n]]&&(n>0&&(t[o]=s[n-1]),s[n]=o)}}for(n=s.length,r=s[n-1];n-- >0;)s[n]=r,r=t[r];return s}function Va(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Va(t)}function Pr(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}const su=Symbol.for("v-scx"),ou=()=>je(su);function iu(e,t){return er(e,null,{flush:"sync"})}function So(e,t,s){return er(e,t,s)}function er(e,t,s=le){const{immediate:o,deep:i,flush:n,once:r}=s,l=Ge({},s),a=t&&o||!t&&n!=="post";let u;if(Fo){if(n==="sync"){const v=ou();u=v.__watcherHandles||(v.__watcherHandles=[])}else if(!a){const v=()=>{};return v.stop=Tt,v.resume=Tt,v.pause=Tt,v}}const c=Ne;l.call=(v,m,_)=>zt(v,c,m,_);let d=!1;n==="post"?l.scheduler=v=>{at(v,c&&c.suspense)}:n!=="sync"&&(d=!0,l.scheduler=(v,m)=>{m?v():Qn(v)}),l.augmentJob=v=>{t&&(v.flags|=4),d&&(v.flags|=2,c&&(v.id=c.uid,v.i=c))};const f=yd(e,t,l);return Fo&&(u?u.push(f):a&&f()),f}function nu(e,t,s){const o=this.proxy,i=Me(e)?e.includes(".")?Ha(o,e):()=>o[e]:e.bind(o,o);let n;W(t)?n=t:(n=t.handler,s=t);const r=Go(this),l=er(i,n.bind(o),s);return r(),l}function Ha(e,t){const s=t.split(".");return()=>{let o=e;for(let i=0;i<s.length&&o;i++)o=o[s[i]];return o}}function ru(e,t,s=le){const o=xu(),i=Wt(t),n=ps(t),r=Na(e,i),l=va((a,u)=>{let c,d=le,f;return iu(()=>{const v=e[i];it(c,v)&&(c=v,u())}),{get(){return a(),s.get?s.get(c):c},set(v){const m=s.set?s.set(v):v;if(!it(m,c)&&!(d!==le&&it(v,d)))return;const _=o.vnode.props;_&&(t in _||i in _||n in _)&&(`onUpdate:${t}`in _||`onUpdate:${i}`in _||`onUpdate:${n}`in _)||(c=v,u()),o.emit(`update:${t}`,m),it(v,m)&&it(v,d)&&!it(m,f)&&u(),d=v,f=m}}});return l[Symbol.iterator]=()=>{let a=0;return{next(){return a<2?{value:a++?r||le:l,done:!1}:{done:!0}}}},l}const Na=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Wt(t)}Modifiers`]||e[`${ps(t)}Modifiers`];function lu(e,t,...s){if(e.isUnmounted)return;const o=e.vnode.props||le;let i=s;const n=t.startsWith("update:"),r=n&&Na(o,t.slice(7));r&&(r.trim&&(i=s.map(c=>Me(c)?c.trim():c)),r.number&&(i=s.map(Lc)));let l,a=o[l=ji(t)]||o[l=ji(Wt(t))];!a&&n&&(a=o[l=ji(ps(t))]),a&&zt(a,e,6,i);const u=o[l+"Once"];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[l])return;e.emitted[l]=!0,zt(u,e,6,i)}}function ja(e,t,s=!1){const o=t.emitsCache,i=o.get(e);if(i!==void 0)return i;const n=e.emits;let r={},l=!1;if(!W(e)){const a=u=>{const c=ja(u,t,!0);c&&(l=!0,Ge(r,c))};!s&&t.mixins.length&&t.mixins.forEach(a),e.extends&&a(e.extends),e.mixins&&e.mixins.forEach(a)}return!n&&!l?(Ie(e)&&o.set(e,null),null):(K(n)?n.forEach(a=>r[a]=null):Ge(r,n),Ie(e)&&o.set(e,r),r)}function zi(e,t){return!e||!Ii(t)?!1:(t=t.slice(2).replace(/Once$/,""),de(e,t[0].toLowerCase()+t.slice(1))||de(e,ps(t))||de(e,t))}function Or(e){const{type:t,vnode:s,proxy:o,withProxy:i,propsOptions:[n],slots:r,attrs:l,emit:a,render:u,renderCache:c,props:d,data:f,setupState:v,ctx:m,inheritAttrs:_}=e,z=xi(e);let D,M;try{if(s.shapeFlag&4){const T=i||o,G=T;D=Bt(u.call(G,T,c,d,v,f,m)),M=l}else{const T=t;D=Bt(T.length>1?T(d,{attrs:l,slots:r,emit:a}):T(d,null)),M=t.props?l:au(l)}}catch(T){$o.length=0,Bi(T,e,1),D=Pe(Os)}let L=D;if(M&&_!==!1){const T=Object.keys(M),{shapeFlag:G}=L;T.length&&G&7&&(n&&T.some(Dn)&&(M=cu(M,n)),L=so(L,M,!1,!0))}return s.dirs&&(L=so(L,null,!1,!0),L.dirs=L.dirs?L.dirs.concat(s.dirs):s.dirs),s.transition&&Xn(L,s.transition),D=L,xi(z),D}const au=e=>{let t;for(const s in e)(s==="class"||s==="style"||Ii(s))&&((t||(t={}))[s]=e[s]);return t},cu=(e,t)=>{const s={};for(const o in e)(!Dn(o)||!(o.slice(9)in t))&&(s[o]=e[o]);return s};function du(e,t,s){const{props:o,children:i,component:n}=e,{props:r,children:l,patchFlag:a}=t,u=n.emitsOptions;if(t.dirs||t.transition)return!0;if(s&&a>=0){if(a&1024)return!0;if(a&16)return o?Rr(o,r,u):!!r;if(a&8){const c=t.dynamicProps;for(let d=0;d<c.length;d++){const f=c[d];if(r[f]!==o[f]&&!zi(u,f))return!0}}}else return(i||l)&&(!l||!l.$stable)?!0:o===r?!1:o?r?Rr(o,r,u):!0:!!r;return!1}function Rr(e,t,s){const o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let i=0;i<o.length;i++){const n=o[i];if(t[n]!==e[n]&&!zi(s,n))return!0}return!1}function uu({vnode:e,parent:t},s){for(;t;){const o=t.subTree;if(o.suspense&&o.suspense.activeBranch===e&&(o.el=e.el),o===e)(e=t.vnode).el=s,t=t.parent;else break}}const Ua=e=>e.__isSuspense;function hu(e,t){t&&t.pendingBranch?K(e)?t.effects.push(...e):t.effects.push(e):kd(e)}const vt=Symbol.for("v-fgt"),Mi=Symbol.for("v-txt"),Os=Symbol.for("v-cmt"),Xi=Symbol.for("v-stc"),$o=[];let dt=null;function ut(e=!1){$o.push(dt=e?null:[])}function pu(){$o.pop(),dt=$o[$o.length-1]||null}let Do=1;function Br(e,t=!1){Do+=e,e<0&&dt&&t&&(dt.hasOnce=!0)}function qa(e){return e.dynamicChildren=Do>0?dt||Xs:null,pu(),Do>0&&dt&&dt.push(e),e}function Dt(e,t,s,o,i,n){return qa(Ae(e,t,s,o,i,n,!0))}function wn(e,t,s,o,i){return qa(Pe(e,t,s,o,i,!0))}function Lo(e){return e?e.__v_isVNode===!0:!1}function co(e,t){return e.type===t.type&&e.key===t.key}const Ka=({key:e})=>e??null,fi=({ref:e,ref_key:t,ref_for:s})=>(typeof e=="number"&&(e=""+e),e!=null?Me(e)||Re(e)||W(e)?{i:Le,r:e,k:t,f:!!s}:e:null);function Ae(e,t=null,s=null,o=0,i=null,n=e===vt?0:1,r=!1,l=!1){const a={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ka(t),ref:t&&fi(t),scopeId:ya,slotScopeIds:null,children:s,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:n,patchFlag:o,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Le};return l?(tr(a,s),n&128&&e.normalize(a)):s&&(a.shapeFlag|=Me(s)?8:16),Do>0&&!r&&dt&&(a.patchFlag>0||n&6)&&a.patchFlag!==32&&dt.push(a),a}const Pe=fu;function fu(e,t=null,s=null,o=0,i=null,n=!1){if((!e||e===Dd)&&(e=Os),Lo(e)){const l=so(e,t,!0);return s&&tr(l,s),Do>0&&!n&&dt&&(l.shapeFlag&6?dt[dt.indexOf(e)]=l:dt.push(l)),l.patchFlag=-2,l}if(Su(e)&&(e=e.__vccOpts),t){t=vu(t);let{class:l,style:a}=t;l&&!Me(l)&&(t.class=Bo(l)),Ie(a)&&(Gn(a)&&!K(a)&&(a=Ge({},a)),t.style=ro(a))}const r=Me(e)?1:Ua(e)?128:Ed(e)?64:Ie(e)?4:W(e)?2:0;return Ae(e,t,s,o,i,r,n,!0)}function vu(e){return e?Gn(e)||Ba(e)?Ge({},e):e:null}function so(e,t,s=!1,o=!1){const{props:i,ref:n,patchFlag:r,children:l,transition:a}=e,u=t?bu(i||{},t):i,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&Ka(u),ref:t&&t.ref?s&&n?K(n)?n.concat(fi(t)):[n,fi(t)]:fi(t):n,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:l,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==vt?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:a,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&so(e.ssContent),ssFallback:e.ssFallback&&so(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return a&&o&&Xn(c,a.clone(c)),c}function gu(e=" ",t=0){return Pe(Mi,null,e,t)}function Bt(e){return e==null||typeof e=="boolean"?Pe(Os):K(e)?Pe(vt,null,e.slice()):Lo(e)?ls(e):Pe(Mi,null,String(e))}function ls(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:so(e)}function tr(e,t){let s=0;const{shapeFlag:o}=e;if(t==null)t=null;else if(K(t))s=16;else if(typeof t=="object")if(o&65){const i=t.default;i&&(i._c&&(i._d=!1),tr(e,i()),i._c&&(i._d=!0));return}else{s=32;const i=t._;!i&&!Ba(t)?t._ctx=Le:i===3&&Le&&(Le.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else W(t)?(t={default:t,_ctx:Le},s=32):(t=String(t),o&64?(s=16,t=[gu(t)]):s=8);e.children=t,e.shapeFlag|=s}function bu(...e){const t={};for(let s=0;s<e.length;s++){const o=e[s];for(const i in o)if(i==="class")t.class!==o.class&&(t.class=Bo([t.class,o.class]));else if(i==="style")t.style=ro([t.style,o.style]);else if(Ii(i)){const n=t[i],r=o[i];r&&n!==r&&!(K(n)&&n.includes(r))&&(t[i]=n?[].concat(n,r):r)}else i!==""&&(t[i]=o[i])}return t}function Pt(e,t,s,o=null){zt(e,t,7,[s,o])}const mu=Aa();let _u=0;function yu(e,t,s){const o=e.type,i=(t?t.appContext:e.appContext)||mu,n={uid:_u++,vnode:e,type:o,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ql(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:za(o,i),emitsOptions:ja(o,i),emit:null,emitted:null,propsDefaults:le,inheritAttrs:o.inheritAttrs,ctx:le,data:le,props:le,attrs:le,slots:le,refs:le,setupState:le,setupContext:null,suspense:s,suspenseId:s?s.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return n.ctx={_:n},n.root=t?t.root:n,n.emit=lu.bind(null,n),e.ce&&e.ce(n),n}let Ne=null;const xu=()=>Ne||Le;let Ci,kn;{const e=Oi(),t=(s,o)=>{let i;return(i=e[s])||(i=e[s]=[]),i.push(o),n=>{i.length>1?i.forEach(r=>r(n)):i[0](n)}};Ci=t("__VUE_INSTANCE_SETTERS__",s=>Ne=s),kn=t("__VUE_SSR_SETTERS__",s=>Fo=s)}const Go=e=>{const t=Ne;return Ci(e),e.scope.on(),()=>{e.scope.off(),Ci(t)}},Tr=()=>{Ne&&Ne.scope.off(),Ci(null)};function Wa(e){return e.vnode.shapeFlag&4}let Fo=!1;function wu(e,t=!1,s=!1){t&&kn(t);const{props:o,children:i}=e.vnode,n=Wa(e);Kd(e,o,n,t),Qd(e,i,s||t);const r=n?ku(e,t):void 0;return t&&kn(!1),r}function ku(e,t){const s=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ld);const{setup:o}=s;if(o){Gt();const i=e.setupContext=o.length>1?Eu(e):null,n=Go(e),r=Wo(o,e,0,[e.props,i]),l=Nl(r);if(Yt(),n(),(l||e.sp)&&!to(e)&&xa(e),l){if(r.then(Tr,Tr),t)return r.then(a=>{zr(e,a)}).catch(a=>{Bi(a,e,0)});e.asyncDep=r}else zr(e,r)}else Ga(e)}function zr(e,t,s){W(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Ie(t)&&(e.setupState=fa(t)),Ga(e)}function Ga(e,t,s){const o=e.type;e.render||(e.render=o.render||Tt);{const i=Go(e);Gt();try{Fd(e)}finally{Yt(),i()}}}const Cu={get(e,t){return We(e,"get",""),e[t]}};function Eu(e){const t=s=>{e.exposed=s||{}};return{attrs:new Proxy(e.attrs,Cu),slots:e.slots,emit:e.emit,expose:t}}function Di(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(fa(Zs(e.exposed)),{get(t,s){if(s in t)return t[s];if(s in Co)return Co[s](e)},has(t,s){return s in t||s in Co}})):e.proxy}function Su(e){return W(e)&&"__vccOpts"in e}const ct=(e,t)=>md(e,t,Fo);function Ya(e,t,s){const o=arguments.length;return o===2?Ie(t)&&!K(t)?Lo(t)?Pe(e,null,[t]):Pe(e,t):Pe(e,null,t):(o>3?s=Array.prototype.slice.call(arguments,2):o===3&&Lo(s)&&(s=[s]),Pe(e,t,s))}const $u="3.5.14";/**
* @vue/runtime-dom v3.5.14
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Cn;const Mr=typeof window<"u"&&window.trustedTypes;if(Mr)try{Cn=Mr.createPolicy("vue",{createHTML:e=>e})}catch{}const Qa=Cn?e=>Cn.createHTML(e):e=>e,Iu="http://www.w3.org/2000/svg",Au="http://www.w3.org/1998/Math/MathML",Ut=typeof document<"u"?document:null,Dr=Ut&&Ut.createElement("template"),Pu={insert:(e,t,s)=>{t.insertBefore(e,s||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,s,o)=>{const i=t==="svg"?Ut.createElementNS(Iu,e):t==="mathml"?Ut.createElementNS(Au,e):s?Ut.createElement(e,{is:s}):Ut.createElement(e);return e==="select"&&o&&o.multiple!=null&&i.setAttribute("multiple",o.multiple),i},createText:e=>Ut.createTextNode(e),createComment:e=>Ut.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ut.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,s,o,i,n){const r=s?s.previousSibling:t.lastChild;if(i&&(i===n||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),s),!(i===n||!(i=i.nextSibling)););else{Dr.innerHTML=Qa(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);const l=Dr.content;if(o==="svg"||o==="mathml"){const a=l.firstChild;for(;a.firstChild;)l.appendChild(a.firstChild);l.removeChild(a)}t.insertBefore(l,s)}return[r?r.nextSibling:t.firstChild,s?s.previousSibling:t.lastChild]}},Ou=Symbol("_vtc");function Ru(e,t,s){const o=e[Ou];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):s?e.setAttribute("class",t):e.className=t}const Ei=Symbol("_vod"),Xa=Symbol("_vsh"),hs={beforeMount(e,{value:t},{transition:s}){e[Ei]=e.style.display==="none"?"":e.style.display,s&&t?s.beforeEnter(e):uo(e,t)},mounted(e,{value:t},{transition:s}){s&&t&&s.enter(e)},updated(e,{value:t,oldValue:s},{transition:o}){!t!=!s&&(o?t?(o.beforeEnter(e),uo(e,!0),o.enter(e)):o.leave(e,()=>{uo(e,!1)}):uo(e,t))},beforeUnmount(e,{value:t}){uo(e,t)}};function uo(e,t){e.style.display=t?e[Ei]:"none",e[Xa]=!t}const Bu=Symbol(""),Tu=/(^|;)\s*display\s*:/;function zu(e,t,s){const o=e.style,i=Me(s);let n=!1;if(s&&!i){if(t)if(Me(t))for(const r of t.split(";")){const l=r.slice(0,r.indexOf(":")).trim();s[l]==null&&vi(o,l,"")}else for(const r in t)s[r]==null&&vi(o,r,"");for(const r in s)r==="display"&&(n=!0),vi(o,r,s[r])}else if(i){if(t!==s){const r=o[Bu];r&&(s+=";"+r),o.cssText=s,n=Tu.test(s)}}else t&&e.removeAttribute("style");Ei in e&&(e[Ei]=n?o.display:"",e[Xa]&&(o.display="none"))}const Lr=/\s*!important$/;function vi(e,t,s){if(K(s))s.forEach(o=>vi(e,t,o));else if(s==null&&(s=""),t.startsWith("--"))e.setProperty(t,s);else{const o=Mu(e,t);Lr.test(s)?e.setProperty(ps(o),s.replace(Lr,""),"important"):e[o]=s}}const Fr=["Webkit","Moz","ms"],Ji={};function Mu(e,t){const s=Ji[t];if(s)return s;let o=Wt(t);if(o!=="filter"&&o in e)return Ji[t]=o;o=ql(o);for(let i=0;i<Fr.length;i++){const n=Fr[i]+o;if(n in e)return Ji[t]=n}return t}const Vr="http://www.w3.org/1999/xlink";function Hr(e,t,s,o,i,n=Uc(t)){o&&t.startsWith("xlink:")?s==null?e.removeAttributeNS(Vr,t.slice(6,t.length)):e.setAttributeNS(Vr,t,s):s==null||n&&!Wl(s)?e.removeAttribute(t):e.setAttribute(t,n?"":Qt(s)?String(s):s)}function Nr(e,t,s,o,i){if(t==="innerHTML"||t==="textContent"){s!=null&&(e[t]=t==="innerHTML"?Qa(s):s);return}const n=e.tagName;if(t==="value"&&n!=="PROGRESS"&&!n.includes("-")){const l=n==="OPTION"?e.getAttribute("value")||"":e.value,a=s==null?e.type==="checkbox"?"on":"":String(s);(l!==a||!("_value"in e))&&(e.value=a),s==null&&e.removeAttribute(t),e._value=s;return}let r=!1;if(s===""||s==null){const l=typeof e[t];l==="boolean"?s=Wl(s):s==null&&l==="string"?(s="",r=!0):l==="number"&&(s=0,r=!0)}try{e[t]=s}catch{}r&&e.removeAttribute(i||t)}function Du(e,t,s,o){e.addEventListener(t,s,o)}function Lu(e,t,s,o){e.removeEventListener(t,s,o)}const jr=Symbol("_vei");function Fu(e,t,s,o,i=null){const n=e[jr]||(e[jr]={}),r=n[t];if(o&&r)r.value=o;else{const[l,a]=Vu(t);if(o){const u=n[t]=ju(o,i);Du(e,l,u,a)}else r&&(Lu(e,l,r,a),n[t]=void 0)}}const Ur=/(?:Once|Passive|Capture)$/;function Vu(e){let t;if(Ur.test(e)){t={};let o;for(;o=e.match(Ur);)e=e.slice(0,e.length-o[0].length),t[o[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):ps(e.slice(2)),t]}let Zi=0;const Hu=Promise.resolve(),Nu=()=>Zi||(Hu.then(()=>Zi=0),Zi=Date.now());function ju(e,t){const s=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=s.attached)return;zt(Uu(o,s.value),t,5,[o])};return s.value=e,s.attached=Nu(),s}function Uu(e,t){if(K(t)){const s=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{s.call(e),e._stopped=!0},t.map(o=>i=>!i._stopped&&o&&o(i))}else return t}const qr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,qu=(e,t,s,o,i,n)=>{const r=i==="svg";t==="class"?Ru(e,o,r):t==="style"?zu(e,s,o):Ii(t)?Dn(t)||Fu(e,t,s,o,n):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Ku(e,t,o,r))?(Nr(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Hr(e,t,o,r,n,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!Me(o))?Nr(e,Wt(t),o,n,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),Hr(e,t,o,r))};function Ku(e,t,s,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&qr(t)&&W(s));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return qr(t)&&Me(s)?!1:t in e}const Wu=["ctrl","shift","alt","meta"],Gu={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Wu.some(s=>e[`${s}Key`]&&!t.includes(s))},Ja=(e,t)=>{const s=e._withMods||(e._withMods={}),o=t.join(".");return s[o]||(s[o]=(i,...n)=>{for(let r=0;r<t.length;r++){const l=Gu[t[r]];if(l&&l(i,t))return}return e(i,...n)})},Yu=Ge({patchProp:qu},Pu);let Kr;function Qu(){return Kr||(Kr=Jd(Yu))}const Xu=(...e)=>{const t=Qu().createApp(...e),{mount:s}=t;return t.mount=o=>{const i=Zu(o);if(!i)return;const n=t._component;!W(n)&&!n.render&&!n.template&&(n.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const r=s(i,!1,Ju(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),r},t};function Ju(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Zu(e){return Me(e)?document.querySelector(e):e}/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const Gs=typeof document<"u";function Za(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function eh(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Za(e.default)}const ce=Object.assign;function en(e,t){const s={};for(const o in t){const i=t[o];s[o]=Ct(i)?i.map(e):e(i)}return s}const Io=()=>{},Ct=Array.isArray,ec=/#/g,th=/&/g,sh=/\//g,oh=/=/g,ih=/\?/g,tc=/\+/g,nh=/%5B/g,rh=/%5D/g,sc=/%5E/g,lh=/%60/g,oc=/%7B/g,ah=/%7C/g,ic=/%7D/g,ch=/%20/g;function sr(e){return encodeURI(""+e).replace(ah,"|").replace(nh,"[").replace(rh,"]")}function dh(e){return sr(e).replace(oc,"{").replace(ic,"}").replace(sc,"^")}function En(e){return sr(e).replace(tc,"%2B").replace(ch,"+").replace(ec,"%23").replace(th,"%26").replace(lh,"`").replace(oc,"{").replace(ic,"}").replace(sc,"^")}function uh(e){return En(e).replace(oh,"%3D")}function hh(e){return sr(e).replace(ec,"%23").replace(ih,"%3F")}function ph(e){return e==null?"":hh(e).replace(sh,"%2F")}function Vo(e){try{return decodeURIComponent(""+e)}catch{}return""+e}const fh=/\/$/,vh=e=>e.replace(fh,"");function tn(e,t,s="/"){let o,i={},n="",r="";const l=t.indexOf("#");let a=t.indexOf("?");return l<a&&l>=0&&(a=-1),a>-1&&(o=t.slice(0,a),n=t.slice(a+1,l>-1?l:t.length),i=e(n)),l>-1&&(o=o||t.slice(0,l),r=t.slice(l,t.length)),o=_h(o??t,s),{fullPath:o+(n&&"?")+n+r,path:o,query:i,hash:Vo(r)}}function gh(e,t){const s=t.query?e(t.query):"";return t.path+(s&&"?")+s+(t.hash||"")}function Wr(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function bh(e,t,s){const o=t.matched.length-1,i=s.matched.length-1;return o>-1&&o===i&&oo(t.matched[o],s.matched[i])&&nc(t.params,s.params)&&e(t.query)===e(s.query)&&t.hash===s.hash}function oo(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function nc(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const s in e)if(!mh(e[s],t[s]))return!1;return!0}function mh(e,t){return Ct(e)?Gr(e,t):Ct(t)?Gr(t,e):e===t}function Gr(e,t){return Ct(t)?e.length===t.length&&e.every((s,o)=>s===t[o]):e.length===1&&e[0]===t}function _h(e,t){if(e.startsWith("/"))return e;if(!e)return t;const s=t.split("/"),o=e.split("/"),i=o[o.length-1];(i===".."||i===".")&&o.push("");let n=s.length-1,r,l;for(r=0;r<o.length;r++)if(l=o[r],l!==".")if(l==="..")n>1&&n--;else break;return s.slice(0,n).join("/")+"/"+o.slice(r).join("/")}const Zt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var Ho;(function(e){e.pop="pop",e.push="push"})(Ho||(Ho={}));var Ao;(function(e){e.back="back",e.forward="forward",e.unknown=""})(Ao||(Ao={}));function yh(e){if(!e)if(Gs){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),vh(e)}const xh=/^[^#]+#/;function wh(e,t){return e.replace(xh,"#")+t}function kh(e,t){const s=document.documentElement.getBoundingClientRect(),o=e.getBoundingClientRect();return{behavior:t.behavior,left:o.left-s.left-(t.left||0),top:o.top-s.top-(t.top||0)}}const Li=()=>({left:window.scrollX,top:window.scrollY});function Ch(e){let t;if("el"in e){const s=e.el,o=typeof s=="string"&&s.startsWith("#"),i=typeof s=="string"?o?document.getElementById(s.slice(1)):document.querySelector(s):s;if(!i)return;t=kh(i,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Yr(e,t){return(history.state?history.state.position-t:-1)+e}const Sn=new Map;function Eh(e,t){Sn.set(e,t)}function Sh(e){const t=Sn.get(e);return Sn.delete(e),t}let $h=()=>location.protocol+"//"+location.host;function rc(e,t){const{pathname:s,search:o,hash:i}=t,n=e.indexOf("#");if(n>-1){let l=i.includes(e.slice(n))?e.slice(n).length:1,a=i.slice(l);return a[0]!=="/"&&(a="/"+a),Wr(a,"")}return Wr(s,e)+o+i}function Ih(e,t,s,o){let i=[],n=[],r=null;const l=({state:f})=>{const v=rc(e,location),m=s.value,_=t.value;let z=0;if(f){if(s.value=v,t.value=f,r&&r===m){r=null;return}z=_?f.position-_.position:0}else o(v);i.forEach(D=>{D(s.value,m,{delta:z,type:Ho.pop,direction:z?z>0?Ao.forward:Ao.back:Ao.unknown})})};function a(){r=s.value}function u(f){i.push(f);const v=()=>{const m=i.indexOf(f);m>-1&&i.splice(m,1)};return n.push(v),v}function c(){const{history:f}=window;f.state&&f.replaceState(ce({},f.state,{scroll:Li()}),"")}function d(){for(const f of n)f();n=[],window.removeEventListener("popstate",l),window.removeEventListener("beforeunload",c)}return window.addEventListener("popstate",l),window.addEventListener("beforeunload",c,{passive:!0}),{pauseListeners:a,listen:u,destroy:d}}function Qr(e,t,s,o=!1,i=!1){return{back:e,current:t,forward:s,replaced:o,position:window.history.length,scroll:i?Li():null}}function Ah(e){const{history:t,location:s}=window,o={value:rc(e,s)},i={value:t.state};i.value||n(o.value,{back:null,current:o.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function n(a,u,c){const d=e.indexOf("#"),f=d>-1?(s.host&&document.querySelector("base")?e:e.slice(d))+a:$h()+e+a;try{t[c?"replaceState":"pushState"](u,"",f),i.value=u}catch(v){console.error(v),s[c?"replace":"assign"](f)}}function r(a,u){const c=ce({},t.state,Qr(i.value.back,a,i.value.forward,!0),u,{position:i.value.position});n(a,c,!0),o.value=a}function l(a,u){const c=ce({},i.value,t.state,{forward:a,scroll:Li()});n(c.current,c,!0);const d=ce({},Qr(o.value,a,null),{position:c.position+1},u);n(a,d,!1),o.value=a}return{location:o,state:i,push:l,replace:r}}function Ph(e){e=yh(e);const t=Ah(e),s=Ih(e,t.state,t.location,t.replace);function o(n,r=!0){r||s.pauseListeners(),history.go(n)}const i=ce({location:"",base:e,go:o,createHref:wh.bind(null,e)},t,s);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}function Oh(e){return typeof e=="string"||e&&typeof e=="object"}function lc(e){return typeof e=="string"||typeof e=="symbol"}const ac=Symbol("");var Xr;(function(e){e[e.aborted=4]="aborted",e[e.cancelled=8]="cancelled",e[e.duplicated=16]="duplicated"})(Xr||(Xr={}));function io(e,t){return ce(new Error,{type:e,[ac]:!0},t)}function Vt(e,t){return e instanceof Error&&ac in e&&(t==null||!!(e.type&t))}const Jr="[^/]+?",Rh={sensitive:!1,strict:!1,start:!0,end:!0},Bh=/[.+*?^${}()[\]/\\]/g;function Th(e,t){const s=ce({},Rh,t),o=[];let i=s.start?"^":"";const n=[];for(const u of e){const c=u.length?[]:[90];s.strict&&!u.length&&(i+="/");for(let d=0;d<u.length;d++){const f=u[d];let v=40+(s.sensitive?.25:0);if(f.type===0)d||(i+="/"),i+=f.value.replace(Bh,"\\$&"),v+=40;else if(f.type===1){const{value:m,repeatable:_,optional:z,regexp:D}=f;n.push({name:m,repeatable:_,optional:z});const M=D||Jr;if(M!==Jr){v+=10;try{new RegExp(`(${M})`)}catch(T){throw new Error(`Invalid custom RegExp for param "${m}" (${M}): `+T.message)}}let L=_?`((?:${M})(?:/(?:${M}))*)`:`(${M})`;d||(L=z&&u.length<2?`(?:/${L})`:"/"+L),z&&(L+="?"),i+=L,v+=20,z&&(v+=-8),_&&(v+=-20),M===".*"&&(v+=-50)}c.push(v)}o.push(c)}if(s.strict&&s.end){const u=o.length-1;o[u][o[u].length-1]+=.7000000000000001}s.strict||(i+="/?"),s.end?i+="$":s.strict&&!i.endsWith("/")&&(i+="(?:/|$)");const r=new RegExp(i,s.sensitive?"":"i");function l(u){const c=u.match(r),d={};if(!c)return null;for(let f=1;f<c.length;f++){const v=c[f]||"",m=n[f-1];d[m.name]=v&&m.repeatable?v.split("/"):v}return d}function a(u){let c="",d=!1;for(const f of e){(!d||!c.endsWith("/"))&&(c+="/"),d=!1;for(const v of f)if(v.type===0)c+=v.value;else if(v.type===1){const{value:m,repeatable:_,optional:z}=v,D=m in u?u[m]:"";if(Ct(D)&&!_)throw new Error(`Provided param "${m}" is an array but it is not repeatable (* or + modifiers)`);const M=Ct(D)?D.join("/"):D;if(!M)if(z)f.length<2&&(c.endsWith("/")?c=c.slice(0,-1):d=!0);else throw new Error(`Missing required param "${m}"`);c+=M}}return c||"/"}return{re:r,score:o,keys:n,parse:l,stringify:a}}function zh(e,t){let s=0;for(;s<e.length&&s<t.length;){const o=t[s]-e[s];if(o)return o;s++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function cc(e,t){let s=0;const o=e.score,i=t.score;for(;s<o.length&&s<i.length;){const n=zh(o[s],i[s]);if(n)return n;s++}if(Math.abs(i.length-o.length)===1){if(Zr(o))return 1;if(Zr(i))return-1}return i.length-o.length}function Zr(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Mh={type:0,value:""},Dh=/[a-zA-Z0-9_]/;function Lh(e){if(!e)return[[]];if(e==="/")return[[Mh]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(v){throw new Error(`ERR (${s})/"${u}": ${v}`)}let s=0,o=s;const i=[];let n;function r(){n&&i.push(n),n=[]}let l=0,a,u="",c="";function d(){u&&(s===0?n.push({type:0,value:u}):s===1||s===2||s===3?(n.length>1&&(a==="*"||a==="+")&&t(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`),n.push({type:1,value:u,regexp:c,repeatable:a==="*"||a==="+",optional:a==="*"||a==="?"})):t("Invalid state to consume buffer"),u="")}function f(){u+=a}for(;l<e.length;){if(a=e[l++],a==="\\"&&s!==2){o=s,s=4;continue}switch(s){case 0:a==="/"?(u&&d(),r()):a===":"?(d(),s=1):f();break;case 4:f(),s=o;break;case 1:a==="("?s=2:Dh.test(a)?f():(d(),s=0,a!=="*"&&a!=="?"&&a!=="+"&&l--);break;case 2:a===")"?c[c.length-1]=="\\"?c=c.slice(0,-1)+a:s=3:c+=a;break;case 3:d(),s=0,a!=="*"&&a!=="?"&&a!=="+"&&l--,c="";break;default:t("Unknown state");break}}return s===2&&t(`Unfinished custom RegExp for param "${u}"`),d(),r(),i}function Fh(e,t,s){const o=Th(Lh(e.path),s),i=ce(o,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function Vh(e,t){const s=[],o=new Map;t=ol({strict:!1,end:!0,sensitive:!1},t);function i(d){return o.get(d)}function n(d,f,v){const m=!v,_=tl(d);_.aliasOf=v&&v.record;const z=ol(t,d),D=[_];if("alias"in d){const T=typeof d.alias=="string"?[d.alias]:d.alias;for(const G of T)D.push(tl(ce({},_,{components:v?v.record.components:_.components,path:G,aliasOf:v?v.record:_})))}let M,L;for(const T of D){const{path:G}=T;if(f&&G[0]!=="/"){const be=f.record.path,ne=be[be.length-1]==="/"?"":"/";T.path=f.record.path+(G&&ne+G)}if(M=Fh(T,f,z),v?v.alias.push(M):(L=L||M,L!==M&&L.alias.push(M),m&&d.name&&!sl(M)&&r(d.name)),dc(M)&&a(M),_.children){const be=_.children;for(let ne=0;ne<be.length;ne++)n(be[ne],M,v&&v.children[ne])}v=v||M}return L?()=>{r(L)}:Io}function r(d){if(lc(d)){const f=o.get(d);f&&(o.delete(d),s.splice(s.indexOf(f),1),f.children.forEach(r),f.alias.forEach(r))}else{const f=s.indexOf(d);f>-1&&(s.splice(f,1),d.record.name&&o.delete(d.record.name),d.children.forEach(r),d.alias.forEach(r))}}function l(){return s}function a(d){const f=jh(d,s);s.splice(f,0,d),d.record.name&&!sl(d)&&o.set(d.record.name,d)}function u(d,f){let v,m={},_,z;if("name"in d&&d.name){if(v=o.get(d.name),!v)throw io(1,{location:d});z=v.record.name,m=ce(el(f.params,v.keys.filter(L=>!L.optional).concat(v.parent?v.parent.keys.filter(L=>L.optional):[]).map(L=>L.name)),d.params&&el(d.params,v.keys.map(L=>L.name))),_=v.stringify(m)}else if(d.path!=null)_=d.path,v=s.find(L=>L.re.test(_)),v&&(m=v.parse(_),z=v.record.name);else{if(v=f.name?o.get(f.name):s.find(L=>L.re.test(f.path)),!v)throw io(1,{location:d,currentLocation:f});z=v.record.name,m=ce({},f.params,d.params),_=v.stringify(m)}const D=[];let M=v;for(;M;)D.unshift(M.record),M=M.parent;return{name:z,path:_,params:m,matched:D,meta:Nh(D)}}e.forEach(d=>n(d));function c(){s.length=0,o.clear()}return{addRoute:n,resolve:u,removeRoute:r,clearRoutes:c,getRoutes:l,getRecordMatcher:i}}function el(e,t){const s={};for(const o of t)o in e&&(s[o]=e[o]);return s}function tl(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Hh(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Hh(e){const t={},s=e.props||!1;if("component"in e)t.default=s;else for(const o in e.components)t[o]=typeof s=="object"?s[o]:s;return t}function sl(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Nh(e){return e.reduce((t,s)=>ce(t,s.meta),{})}function ol(e,t){const s={};for(const o in e)s[o]=o in t?t[o]:e[o];return s}function jh(e,t){let s=0,o=t.length;for(;s!==o;){const n=s+o>>1;cc(e,t[n])<0?o=n:s=n+1}const i=Uh(e);return i&&(o=t.lastIndexOf(i,o-1)),o}function Uh(e){let t=e;for(;t=t.parent;)if(dc(t)&&cc(e,t)===0)return t}function dc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function qh(e){const t={};if(e===""||e==="?")return t;const o=(e[0]==="?"?e.slice(1):e).split("&");for(let i=0;i<o.length;++i){const n=o[i].replace(tc," "),r=n.indexOf("="),l=Vo(r<0?n:n.slice(0,r)),a=r<0?null:Vo(n.slice(r+1));if(l in t){let u=t[l];Ct(u)||(u=t[l]=[u]),u.push(a)}else t[l]=a}return t}function il(e){let t="";for(let s in e){const o=e[s];if(s=uh(s),o==null){o!==void 0&&(t+=(t.length?"&":"")+s);continue}(Ct(o)?o.map(n=>n&&En(n)):[o&&En(o)]).forEach(n=>{n!==void 0&&(t+=(t.length?"&":"")+s,n!=null&&(t+="="+n))})}return t}function Kh(e){const t={};for(const s in e){const o=e[s];o!==void 0&&(t[s]=Ct(o)?o.map(i=>i==null?null:""+i):o==null?o:""+o)}return t}const Wh=Symbol(""),nl=Symbol(""),or=Symbol(""),ir=Symbol(""),$n=Symbol("");function ho(){let e=[];function t(o){return e.push(o),()=>{const i=e.indexOf(o);i>-1&&e.splice(i,1)}}function s(){e=[]}return{add:t,list:()=>e.slice(),reset:s}}function as(e,t,s,o,i,n=r=>r()){const r=o&&(o.enterCallbacks[i]=o.enterCallbacks[i]||[]);return()=>new Promise((l,a)=>{const u=f=>{f===!1?a(io(4,{from:s,to:t})):f instanceof Error?a(f):Oh(f)?a(io(2,{from:t,to:f})):(r&&o.enterCallbacks[i]===r&&typeof f=="function"&&r.push(f),l())},c=n(()=>e.call(o&&o.instances[i],t,s,u));let d=Promise.resolve(c);e.length<3&&(d=d.then(u)),d.catch(f=>a(f))})}function sn(e,t,s,o,i=n=>n()){const n=[];for(const r of e)for(const l in r.components){let a=r.components[l];if(!(t!=="beforeRouteEnter"&&!r.instances[l]))if(Za(a)){const c=(a.__vccOpts||a)[t];c&&n.push(as(c,s,o,r,l,i))}else{let u=a();n.push(()=>u.then(c=>{if(!c)throw new Error(`Couldn't resolve component "${l}" at "${r.path}"`);const d=eh(c)?c.default:c;r.mods[l]=c,r.components[l]=d;const v=(d.__vccOpts||d)[t];return v&&as(v,s,o,r,l,i)()}))}}return n}function rl(e){const t=je(or),s=je(ir),o=ct(()=>{const a=ee(e.to);return t.resolve(a)}),i=ct(()=>{const{matched:a}=o.value,{length:u}=a,c=a[u-1],d=s.matched;if(!c||!d.length)return-1;const f=d.findIndex(oo.bind(null,c));if(f>-1)return f;const v=ll(a[u-2]);return u>1&&ll(c)===v&&d[d.length-1].path!==v?d.findIndex(oo.bind(null,a[u-2])):f}),n=ct(()=>i.value>-1&&Jh(s.params,o.value.params)),r=ct(()=>i.value>-1&&i.value===s.matched.length-1&&nc(s.params,o.value.params));function l(a={}){if(Xh(a)){const u=t[ee(e.replace)?"replace":"push"](ee(e.to)).catch(Io);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>u),u}return Promise.resolve()}return{route:o,href:ct(()=>o.value.href),isActive:n,isExactActive:r,navigate:l}}function Gh(e){return e.length===1?e[0]:e}const Yh=Et({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:rl,setup(e,{slots:t}){const s=qo(rl(e)),{options:o}=je(or),i=ct(()=>({[al(e.activeClass,o.linkActiveClass,"router-link-active")]:s.isActive,[al(e.exactActiveClass,o.linkExactActiveClass,"router-link-exact-active")]:s.isExactActive}));return()=>{const n=t.default&&Gh(t.default(s));return e.custom?n:Ya("a",{"aria-current":s.isExactActive?e.ariaCurrentValue:null,href:s.href,onClick:s.navigate,class:i.value},n)}}}),Qh=Yh;function Xh(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Jh(e,t){for(const s in t){const o=t[s],i=e[s];if(typeof o=="string"){if(o!==i)return!1}else if(!Ct(i)||i.length!==o.length||o.some((n,r)=>n!==i[r]))return!1}return!0}function ll(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const al=(e,t,s)=>e??t??s,Zh=Et({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:s}){const o=je($n),i=ct(()=>e.route||o.value),n=je(nl,0),r=ct(()=>{let u=ee(n);const{matched:c}=i.value;let d;for(;(d=c[u])&&!d.components;)u++;return u}),l=ct(()=>i.value.matched[r.value]);Eo(nl,ct(()=>r.value+1)),Eo(Wh,l),Eo($n,i);const a=Ko();return So(()=>[a.value,l.value,e.name],([u,c,d],[f,v,m])=>{c&&(c.instances[d]=u,v&&v!==c&&u&&u===f&&(c.leaveGuards.size||(c.leaveGuards=v.leaveGuards),c.updateGuards.size||(c.updateGuards=v.updateGuards))),u&&c&&(!v||!oo(c,v)||!f)&&(c.enterCallbacks[d]||[]).forEach(_=>_(u))},{flush:"post"}),()=>{const u=i.value,c=e.name,d=l.value,f=d&&d.components[c];if(!f)return cl(s.default,{Component:f,route:u});const v=d.props[c],m=v?v===!0?u.params:typeof v=="function"?v(u):v:null,z=Ya(f,ce({},m,t,{onVnodeUnmounted:D=>{D.component.isUnmounted&&(d.instances[c]=null)},ref:a}));return cl(s.default,{Component:z,route:u})||z}}});function cl(e,t){if(!e)return null;const s=e(t);return s.length===1?s[0]:s}const ep=Zh;function tp(e){const t=Vh(e.routes,e),s=e.parseQuery||qh,o=e.stringifyQuery||il,i=e.history,n=ho(),r=ho(),l=ho(),a=pi(Zt);let u=Zt;Gs&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const c=en.bind(null,x=>""+x),d=en.bind(null,ph),f=en.bind(null,Vo);function v(x,B){let P,F;return lc(x)?(P=t.getRecordMatcher(x),F=B):F=x,t.addRoute(F,P)}function m(x){const B=t.getRecordMatcher(x);B&&t.removeRoute(B)}function _(){return t.getRoutes().map(x=>x.record)}function z(x){return!!t.getRecordMatcher(x)}function D(x,B){if(B=ce({},B||a.value),typeof x=="string"){const b=tn(s,x,B.path),y=t.resolve({path:b.path},B),k=i.createHref(b.fullPath);return ce(b,y,{params:f(y.params),hash:Vo(b.hash),redirectedFrom:void 0,href:k})}let P;if(x.path!=null)P=ce({},x,{path:tn(s,x.path,B.path).path});else{const b=ce({},x.params);for(const y in b)b[y]==null&&delete b[y];P=ce({},x,{params:d(b)}),B.params=d(B.params)}const F=t.resolve(P,B),ge=x.hash||"";F.params=c(f(F.params));const h=gh(o,ce({},x,{hash:dh(ge),path:F.path})),p=i.createHref(h);return ce({fullPath:h,hash:ge,query:o===il?Kh(x.query):x.query||{}},F,{redirectedFrom:void 0,href:p})}function M(x){return typeof x=="string"?tn(s,x,a.value.path):ce({},x)}function L(x,B){if(u!==x)return io(8,{from:B,to:x})}function T(x){return ne(x)}function G(x){return T(ce(M(x),{replace:!0}))}function be(x){const B=x.matched[x.matched.length-1];if(B&&B.redirect){const{redirect:P}=B;let F=typeof P=="function"?P(x):P;return typeof F=="string"&&(F=F.includes("?")||F.includes("#")?F=M(F):{path:F},F.params={}),ce({query:x.query,hash:x.hash,params:F.path!=null?{}:x.params},F)}}function ne(x,B){const P=u=D(x),F=a.value,ge=x.state,h=x.force,p=x.replace===!0,b=be(P);if(b)return ne(ce(M(b),{state:typeof b=="object"?ce({},ge,b.state):ge,force:h,replace:p}),B||P);const y=P;y.redirectedFrom=B;let k;return!h&&bh(o,F,P)&&(k=io(16,{to:y,from:F}),St(F,F,!0,!1)),(k?Promise.resolve(k):me(y,F)).catch(w=>Vt(w)?Vt(w,2)?w:Jt(w):ae(w,y,F)).then(w=>{if(w){if(Vt(w,2))return ne(ce({replace:p},M(w.to),{state:typeof w.to=="object"?ce({},ge,w.to.state):ge,force:h}),B||y)}else w=R(y,F,!0,p,ge);return C(y,F,w),w})}function X(x,B){const P=L(x,B);return P?Promise.reject(P):Promise.resolve()}function J(x){const B=Bs.values().next().value;return B&&typeof B.runWithContext=="function"?B.runWithContext(x):x()}function me(x,B){let P;const[F,ge,h]=sp(x,B);P=sn(F.reverse(),"beforeRouteLeave",x,B);for(const b of F)b.leaveGuards.forEach(y=>{P.push(as(y,x,B))});const p=X.bind(null,x,B);return P.push(p),ht(P).then(()=>{P=[];for(const b of n.list())P.push(as(b,x,B));return P.push(p),ht(P)}).then(()=>{P=sn(ge,"beforeRouteUpdate",x,B);for(const b of ge)b.updateGuards.forEach(y=>{P.push(as(y,x,B))});return P.push(p),ht(P)}).then(()=>{P=[];for(const b of h)if(b.beforeEnter)if(Ct(b.beforeEnter))for(const y of b.beforeEnter)P.push(as(y,x,B));else P.push(as(b.beforeEnter,x,B));return P.push(p),ht(P)}).then(()=>(x.matched.forEach(b=>b.enterCallbacks={}),P=sn(h,"beforeRouteEnter",x,B,J),P.push(p),ht(P))).then(()=>{P=[];for(const b of r.list())P.push(as(b,x,B));return P.push(p),ht(P)}).catch(b=>Vt(b,8)?b:Promise.reject(b))}function C(x,B,P){l.list().forEach(F=>J(()=>F(x,B,P)))}function R(x,B,P,F,ge){const h=L(x,B);if(h)return h;const p=B===Zt,b=Gs?history.state:{};P&&(F||p?i.replace(x.fullPath,ce({scroll:p&&b&&b.scroll},ge)):i.push(x.fullPath,ge)),a.value=x,St(x,B,P,p),Jt()}let V;function Ce(){V||(V=i.listen((x,B,P)=>{if(!Yo.listening)return;const F=D(x),ge=be(F);if(ge){ne(ce(ge,{replace:!0,force:!0}),F).catch(Io);return}u=F;const h=a.value;Gs&&Eh(Yr(h.fullPath,P.delta),Li()),me(F,h).catch(p=>Vt(p,12)?p:Vt(p,2)?(ne(ce(M(p.to),{force:!0}),F).then(b=>{Vt(b,20)&&!P.delta&&P.type===Ho.pop&&i.go(-1,!1)}).catch(Io),Promise.reject()):(P.delta&&i.go(-P.delta,!1),ae(p,F,h))).then(p=>{p=p||R(F,h,!1),p&&(P.delta&&!Vt(p,8)?i.go(-P.delta,!1):P.type===Ho.pop&&Vt(p,20)&&i.go(-1,!1)),C(F,h,p)}).catch(Io)}))}let ze=ho(),Y=ho(),N;function ae(x,B,P){Jt(x);const F=Y.list();return F.length?F.forEach(ge=>ge(x,B,P)):console.error(x),Promise.reject(x)}function Lt(){return N&&a.value!==Zt?Promise.resolve():new Promise((x,B)=>{ze.add([x,B])})}function Jt(x){return N||(N=!x,Ce(),ze.list().forEach(([B,P])=>x?P(x):B()),ze.reset()),x}function St(x,B,P,F){const{scrollBehavior:ge}=e;if(!Gs||!ge)return Promise.resolve();const h=!P&&Sh(Yr(x.fullPath,0))||(F||!P)&&history.state&&history.state.scroll||null;return Yn().then(()=>ge(x,B,h)).then(p=>p&&Ch(p)).catch(p=>ae(p,x,B))}const tt=x=>i.go(x);let Rs;const Bs=new Set,Yo={currentRoute:a,listening:!0,addRoute:v,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:z,getRoutes:_,resolve:D,options:e,push:T,replace:G,go:tt,back:()=>tt(-1),forward:()=>tt(1),beforeEach:n.add,beforeResolve:r.add,afterEach:l.add,onError:Y.add,isReady:Lt,install(x){const B=this;x.component("RouterLink",Qh),x.component("RouterView",ep),x.config.globalProperties.$router=B,Object.defineProperty(x.config.globalProperties,"$route",{enumerable:!0,get:()=>ee(a)}),Gs&&!Rs&&a.value===Zt&&(Rs=!0,T(i.location).catch(ge=>{}));const P={};for(const ge in Zt)Object.defineProperty(P,ge,{get:()=>a.value[ge],enumerable:!0});x.provide(or,B),x.provide(ir,ua(P)),x.provide($n,a);const F=x.unmount;Bs.add(x),x.unmount=function(){Bs.delete(x),Bs.size<1&&(u=Zt,V&&V(),V=null,a.value=Zt,Rs=!1,N=!1),F()}}};function ht(x){return x.reduce((B,P)=>B.then(()=>J(P)),Promise.resolve())}return Yo}function sp(e,t){const s=[],o=[],i=[],n=Math.max(t.matched.length,e.matched.length);for(let r=0;r<n;r++){const l=t.matched[r];l&&(e.matched.find(u=>oo(u,l))?o.push(l):s.push(l));const a=e.matched[r];a&&(t.matched.find(u=>oo(u,a))||i.push(a))}return[s,o,i]}function uc(e){return je(ir)}const op=Et({__name:"HomeView",setup(e){const t=uc();return(s,o)=>(ut(),Dt("main",null,bi(ee(t).name)+":"+bi(ee(t).path),1))}}),ip=Et({__name:"AboutView",setup(e){const t=uc();return(s,o)=>(ut(),Dt("main",null,bi(ee(t).path),1))}}),np=tp({history:Ph("/vde"),routes:[{path:"/",name:"home",component:op},{path:"/about",name:"about",component:ip}]});/*!
 * pinia v3.0.2
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let nr;const Fi=e=>nr=e,rp=()=>Pa()&&je(rr)||nr,rr=Symbol();function In(e){return e&&typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"&&typeof e.toJSON!="function"}var Po;(function(e){e.direct="direct",e.patchObject="patch object",e.patchFunction="patch function"})(Po||(Po={}));function lp(){const e=Vn(!0),t=e.run(()=>Ko({}));let s=[],o=[];const i=Zs({install(n){Fi(i),i._a=n,n.provide(rr,i),n.config.globalProperties.$pinia=i,o.forEach(r=>s.push(r)),o=[]},use(n){return this._a?s.push(n):o.push(n),this},_p:s,_a:null,_e:e,_s:new Map,state:t});return i}const hc=()=>{};function dl(e,t,s,o=hc){e.push(t);const i=()=>{const n=e.indexOf(t);n>-1&&(e.splice(n,1),o())};return!s&&Hn()&&qc(i),i}function zs(e,...t){e.slice().forEach(s=>{s(...t)})}const ap=e=>e(),ul=Symbol(),on=Symbol();function An(e,t){e instanceof Map&&t instanceof Map?t.forEach((s,o)=>e.set(o,s)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(const s in t){if(!t.hasOwnProperty(s))continue;const o=t[s],i=e[s];In(i)&&In(o)&&e.hasOwnProperty(s)&&!Re(o)&&!Ss(o)?e[s]=An(i,o):e[s]=o}return e}const pc=Symbol();function cp(e){return Object.defineProperty(e,pc,{})}function dp(e){return!In(e)||!Object.prototype.hasOwnProperty.call(e,pc)}const{assign:ns}=Object;function up(e){return!!(Re(e)&&e.effect)}function hp(e,t,s,o){const{state:i,actions:n,getters:r}=t,l=s.state.value[e];let a;function u(){l||(s.state.value[e]=i?i():{});const c=fd(s.state.value[e]);return ns(c,n,Object.keys(r||{}).reduce((d,f)=>(d[f]=Zs(ct(()=>{Fi(s);const v=s._s.get(e);return r[f].call(v,v)})),d),{}))}return a=fc(e,u,t,s,o,!0),a}function fc(e,t,s={},o,i,n){let r;const l=ns({actions:{}},s),a={deep:!0};let u,c,d=[],f=[],v;const m=o.state.value[e];!n&&!m&&(o.state.value[e]={}),Ko({});let _;function z(X){let J;u=c=!1,typeof X=="function"?(X(o.state.value[e]),J={type:Po.patchFunction,storeId:e,events:v}):(An(o.state.value[e],X),J={type:Po.patchObject,payload:X,storeId:e,events:v});const me=_=Symbol();Yn().then(()=>{_===me&&(u=!0)}),c=!0,zs(d,J,o.state.value[e])}const D=n?function(){const{state:J}=s,me=J?J():{};this.$patch(C=>{ns(C,me)})}:hc;function M(){r.stop(),d=[],f=[],o._s.delete(e)}const L=(X,J="")=>{if(ul in X)return X[on]=J,X;const me=function(){Fi(o);const C=Array.from(arguments),R=[],V=[];function Ce(N){R.push(N)}function ze(N){V.push(N)}zs(f,{args:C,name:me[on],store:G,after:Ce,onError:ze});let Y;try{Y=X.apply(this&&this.$id===e?this:G,C)}catch(N){throw zs(V,N),N}return Y instanceof Promise?Y.then(N=>(zs(R,N),N)).catch(N=>(zs(V,N),Promise.reject(N))):(zs(R,Y),Y)};return me[ul]=!0,me[on]=J,me},T={_p:o,$id:e,$onAction:dl.bind(null,f),$patch:z,$reset:D,$subscribe(X,J={}){const me=dl(d,X,J.detached,()=>C()),C=r.run(()=>So(()=>o.state.value[e],R=>{(J.flush==="sync"?c:u)&&X({storeId:e,type:Po.direct,events:v},R)},ns({},a,J)));return me},$dispose:M},G=qo(T);o._s.set(e,G);const ne=(o._a&&o._a.runWithContext||ap)(()=>o._e.run(()=>(r=Vn()).run(()=>t({action:L}))));for(const X in ne){const J=ne[X];if(Re(J)&&!up(J)||Ss(J))n||(m&&dp(J)&&(Re(J)?J.value=m[X]:An(J,m[X])),o.state.value[e][X]=J);else if(typeof J=="function"){const me=L(J,X);ne[X]=me,l.actions[X]=J}}return ns(G,ne),ns(re(G),ne),Object.defineProperty(G,"$state",{get:()=>o.state.value[e],set:X=>{z(J=>{ns(J,X)})}}),o._p.forEach(X=>{ns(G,r.run(()=>X({store:G,app:o._a,pinia:o,options:l})))}),m&&n&&s.hydrate&&s.hydrate(G.$state,m),u=!0,c=!0,G}/*! #__NO_SIDE_EFFECTS__ */function pp(e,t,s){let o;const i=typeof t=="function";o=i?s:t;function n(r,l){const a=Pa();return r=r||(a?je(rr,null):null),r&&Fi(r),r=nr,r._s.has(e)||(i?fc(e,t,o,r):hp(e,o,r)),r._s.get(e)}return n.$id=e,n}var vc={staleTime:1e3*5,gcTime:1e3*60*5,refetchOnWindowFocus:!0,refetchOnReconnect:!0,refetchOnMount:!0,enabled:!0},gc=Symbol(),fp=()=>je(gc,vc);function po(e){return e&&JSON.stringify(e,(t,s)=>!s||typeof s!="object"||Array.isArray(s)?s:Object.keys(s).sort().reduce((o,i)=>(o[i]=s[i],o),{}))}function bc(e,t){return e===t?!0:typeof e!=typeof t?!1:e&&t&&typeof e=="object"&&typeof t=="object"?Object.keys(e).every(s=>bc(e[s],t[s])):!1}function*vp(e,t){for(const s of e.values())(!t||s.key&&bc(t,s.key))&&(yield s)}function hl(e,...t){return typeof e=="function"?e(...t):e}var gp=()=>{},fo;function bp(e){return(e==null?void 0:e.placeholderData)!=null&&e.state.value.status==="pending"}var pl={},mp="_pc_query",_p=pp(mp,({action:e})=>{const t=new Map;let s;const o=cp(va((C,R)=>(s=R)&&{get:()=>(C(),t),set:gp})),i=Hn(),n=rp()._a,r=fp(),l=e((C,R=null,V,Ce=null,ze=0)=>i.run(()=>{const Y=pi({data:V,error:Ce,status:Ce?"error":V!==void 0?"success":"pending"}),N=pi("idle");return Zs({key:C,keyHash:po(C),state:Y,placeholderData:null,when:V===void 0?0:Date.now()-ze,asyncStatus:N,pending:null,deps:Zs(new Set),gcTimeout:void 0,ext:pl,options:R,get stale(){return!this.options||!this.when||Date.now()>=this.when+this.options.staleTime},get active(){return this.deps.size>0}})})),a=new WeakMap,u=e(C=>{let R=a.get(C);return R?(R[2].resume(),R[3].value=!1,R[0]=R[0].map(V=>V.options?_(V.options,V):V)):(fo=R=i.run(()=>[[],null,Vn(),pi(!1)]),R[1]=n.runWithContext(()=>R[2].run(C)),fo=null,a.set(C,R)),R});function c(C,R){R&&(C.deps.add(R),clearTimeout(C.gcTimeout),C.gcTimeout=void 0,s())}function d(C,R){!R||!C.deps.has(R)||(C.deps.delete(R),s(),f(C))}function f(C){C.deps.size>0||!C.options||(clearTimeout(C.gcTimeout),Number.isFinite(C.options.gcTime)&&(C.gcTimeout=setTimeout(()=>{me(C)},C.options.gcTime)))}const v=e((C,R=!0)=>Promise.all(m(C).map(V=>{var Ce;return D(V),(R==="all"||V.active&&R)&&kr((Ce=V.options)==null?void 0:Ce.enabled)&&L(V)}))),m=e((C={})=>(C.exact?C.key?[o.value.get(po(C.key))].filter(R=>!!R):[]:[...vp(o.value,C.key)]).filter(R=>(C.stale==null||R.stale===C.stale)&&(C.active==null||R.active===C.active)&&(!C.status||R.state.value.status===C.status)&&(!C.predicate||C.predicate(R)))),_=e((C,R)=>{var N;const V={...r,...C},Ce=kr(V.key),ze=po(Ce);if(R&&ze===R.keyHash)return R;let Y=t.get(ze);return Y||(t.set(ze,Y=l(Ce,V,(N=V.initialData)==null?void 0:N.call(V))),V.placeholderData&&Y.state.value.status==="pending"&&(Y.placeholderData=hl(V.placeholderData,bp(R)?R.placeholderData:R==null?void 0:R.state.value.data)),s()),Y.options=V,Y.ext===pl&&(Y.ext={},z(Y)),fo==null||fo[0].push(Y),Y}),z=e(C=>{}),D=e(C=>{C.when=0,T(C)}),M=e(async(C,R=C.options)=>{var V;return C.state.value.error||C.stale?((V=C.pending)==null?void 0:V.refreshCall)??L(C,R):C.state.value}),L=e(async(C,R=C.options)=>{var Y;C.asyncStatus.value="loading";const V=new AbortController,{signal:Ce}=V;(Y=C.pending)==null||Y.abortController.abort();const ze=C.pending={abortController:V,refreshCall:(async()=>R.query({signal:Ce}))().then(N=>(ze===C.pending&&be(C,{data:N,error:null,status:"success"}),C.state.value)).catch(N=>{throw ze===C.pending&&N&&N.name!=="AbortError"&&be(C,{status:"error",data:C.state.value.data,error:N}),N}).finally(()=>{C.asyncStatus.value="idle",ze===C.pending&&(C.pending=null,C.state.value.status!=="pending"&&(C.placeholderData=null),C.when=Date.now())}),when:Date.now()};return ze.refreshCall}),T=e((C,R)=>{var V;(V=C.pending)==null||V.abortController.abort(R),C.asyncStatus.value="idle",C.pending=null}),G=e((C,R)=>{m(C).forEach(V=>T(V,R))}),be=e((C,R)=>{C.state.value=R,C.when=Date.now()}),ne=e((C,R)=>{const V=po(C);let Ce=t.get(V);Ce||t.set(V,Ce=l(C)),be(Ce,{error:null,status:"success",data:hl(R,Ce.state.value.data)}),f(Ce),s()});function X(C,R){for(const V of m(C))be(V,{error:null,status:"success",data:R(V.state.value.data)}),f(V);s()}function J(C){var R;return(R=o.value.get(po(C)))==null?void 0:R.state.value.data}const me=e(C=>{t.delete(C.keyHash),s()});return{caches:o,ensureDefinedQuery:u,_s:Zs(i),setQueryData:ne,setQueriesData:X,getQueryData:J,invalidateQueries:v,cancelQueries:G,invalidate:D,fetch:L,refresh:M,ensure:_,extend:z,track:c,untrack:d,cancel:T,create:l,remove:me,setEntryState:be,getEntries:m}}),yp={gcTime:1e3*60},xp=Symbol(),wp=(e,t={})=>{const{pinia:s=e.config.globalProperties.$pinia,plugins:o,queryOptions:i,mutationOptions:n={}}=t;e.provide(gc,{...vc,...i}),e.provide(xp,{...yp,...n});const r=_p(s);o==null||o.forEach(l=>l({scope:r._s,queryCache:r,pinia:s}))};const gi=globalThis,lr=gi.ShadowRoot&&(gi.ShadyCSS===void 0||gi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ar=Symbol(),fl=new WeakMap;let mc=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==ar)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(lr&&e===void 0){const s=t!==void 0&&t.length===1;s&&(e=fl.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&fl.set(t,e))}return e}toString(){return this.cssText}};const Vi=e=>new mc(typeof e=="string"?e:e+"",void 0,ar),Z=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((o,i,n)=>o+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new mc(s,e,ar)},vl=lr?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const o of t.cssRules)s+=o.cssText;return Vi(s)})(e):e,{is:kp,defineProperty:Cp,getOwnPropertyDescriptor:Ep,getOwnPropertyNames:Sp,getOwnPropertySymbols:$p,getPrototypeOf:Ip}=Object,ds=globalThis,gl=ds.trustedTypes,Ap=gl?gl.emptyScript:"",nn=ds.reactiveElementPolyfillSupport,Oo=(e,t)=>e,Si={toAttribute(e,t){switch(t){case Boolean:e=e?Ap:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},cr=(e,t)=>!kp(e,t),bl={attribute:!0,type:String,converter:Si,reflect:!1,useDefault:!1,hasChanged:cr};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),ds.litPropertyMetadata??(ds.litPropertyMetadata=new WeakMap);let Ys=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=bl){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const s=Symbol(),o=this.getPropertyDescriptor(e,s,t);o!==void 0&&Cp(this.prototype,e,o)}}static getPropertyDescriptor(e,t,s){const{get:o,set:i}=Ep(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:o,set(n){const r=o==null?void 0:o.call(this);i==null||i.call(this,n),this.requestUpdate(e,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??bl}static _$Ei(){if(this.hasOwnProperty(Oo("elementProperties")))return;const e=Ip(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Oo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Oo("properties"))){const t=this.properties,s=[...Sp(t),...$p(t)];for(const o of s)this.createProperty(o,t[o])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[s,o]of t)this.elementProperties.set(s,o)}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const o=this._$Eu(t,s);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const o of s)t.unshift(vl(o))}else e!==void 0&&t.push(vl(e));return t}static _$Eu(e,t){const s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(t=>t(this))}addController(e){var t;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$EO)==null||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(lr)t.adoptedStyleSheets=s.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(const o of s){const i=document.createElement("style"),n=gi.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=o.cssText,t.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(t=>{var s;return(s=t.hostConnected)==null?void 0:s.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(t=>{var s;return(s=t.hostDisconnected)==null?void 0:s.call(t)})}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){var i;const s=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,s);if(o!==void 0&&s.reflect===!0){const n=(((i=s.converter)==null?void 0:i.toAttribute)!==void 0?s.converter:Si).toAttribute(t,s.type);this._$Em=e,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){var i,n;const s=this.constructor,o=s._$Eh.get(e);if(o!==void 0&&this._$Em!==o){const r=s.getPropertyOptions(o),l=typeof r.converter=="function"?{fromAttribute:r.converter}:((i=r.converter)==null?void 0:i.fromAttribute)!==void 0?r.converter:Si;this._$Em=o,this[o]=l.fromAttribute(t,r.type)??((n=this._$Ej)==null?void 0:n.get(o))??null,this._$Em=null}}requestUpdate(e,t,s){var o;if(e!==void 0){const i=this.constructor,n=this[e];if(s??(s=i.getPropertyOptions(e)),!((s.hasChanged??cr)(n,t)||s.useDefault&&s.reflect&&n===((o=this._$Ej)==null?void 0:o.get(e))&&!this.hasAttribute(i._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:o,wrapped:i},n){s&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??t??this[e]),i!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var s;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}const o=this.constructor.elementProperties;if(o.size>0)for(const[i,n]of o){const{wrapped:r}=n,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),(s=this._$EO)==null||s.forEach(o=>{var i;return(i=o.hostUpdate)==null?void 0:i.call(o)}),this.update(t)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)==null||t.forEach(s=>{var o;return(o=s.hostUpdated)==null?void 0:o.call(s)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};Ys.elementStyles=[],Ys.shadowRootOptions={mode:"open"},Ys[Oo("elementProperties")]=new Map,Ys[Oo("finalized")]=new Map,nn==null||nn({ReactiveElement:Ys}),(ds.reactiveElementVersions??(ds.reactiveElementVersions=[])).push("2.1.0");const Ro=globalThis,$i=Ro.trustedTypes,ml=$i?$i.createPolicy("lit-html",{createHTML:e=>e}):void 0,_c="$lit$",cs=`lit$${Math.random().toFixed(9).slice(2)}$`,yc="?"+cs,Pp=`<${yc}>`,Is=document,No=()=>Is.createComment(""),jo=e=>e===null||typeof e!="object"&&typeof e!="function",Pn=Array.isArray,rn=`[ 	
\f\r]`,vo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_l=/-->/g,yl=/>/g,gs=RegExp(`>|${rn}(?:([^\\s"'>=/]+)(${rn}*=${rn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xl=/'/g,wl=/"/g,xc=/^(?:script|style|textarea|title)$/i,E=(e=>(t,...s)=>({_$litType$:e,strings:t,values:s}))(1),Mt=Symbol.for("lit-noChange"),U=Symbol.for("lit-nothing"),kl=new WeakMap,Cs=Is.createTreeWalker(Is,129);function wc(e,t){if(!Pn(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ml!==void 0?ml.createHTML(t):t}const Op=(e,t)=>{const s=e.length-1,o=[];let i,n=t===2?"<svg>":t===3?"<math>":"",r=vo;for(let l=0;l<s;l++){const a=e[l];let u,c,d=-1,f=0;for(;f<a.length&&(r.lastIndex=f,c=r.exec(a),c!==null);)f=r.lastIndex,r===vo?c[1]==="!--"?r=_l:c[1]!==void 0?r=yl:c[2]!==void 0?(xc.test(c[2])&&(i=RegExp("</"+c[2],"g")),r=gs):c[3]!==void 0&&(r=gs):r===gs?c[0]===">"?(r=i??vo,d=-1):c[1]===void 0?d=-2:(d=r.lastIndex-c[2].length,u=c[1],r=c[3]===void 0?gs:c[3]==='"'?wl:xl):r===wl||r===xl?r=gs:r===_l||r===yl?r=vo:(r=gs,i=void 0);const v=r===gs&&e[l+1].startsWith("/>")?" ":"";n+=r===vo?a+Pp:d>=0?(o.push(u),a.slice(0,d)+_c+a.slice(d)+cs+v):a+cs+(d===-2?l:v)}return[wc(e,n+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};let On=class kc{constructor({strings:t,_$litType$:s},o){let i;this.parts=[];let n=0,r=0;const l=t.length-1,a=this.parts,[u,c]=Op(t,s);if(this.el=kc.createElement(u,o),Cs.currentNode=this.el.content,s===2||s===3){const d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(i=Cs.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const d of i.getAttributeNames())if(d.endsWith(_c)){const f=c[r++],v=i.getAttribute(d).split(cs),m=/([.?@])?(.*)/.exec(f);a.push({type:1,index:n,name:m[2],strings:v,ctor:m[1]==="."?Rp:m[1]==="?"?Bp:m[1]==="@"?Tp:Hi}),i.removeAttribute(d)}else d.startsWith(cs)&&(a.push({type:6,index:n}),i.removeAttribute(d));if(xc.test(i.tagName)){const d=i.textContent.split(cs),f=d.length-1;if(f>0){i.textContent=$i?$i.emptyScript:"";for(let v=0;v<f;v++)i.append(d[v],No()),Cs.nextNode(),a.push({type:2,index:++n});i.append(d[f],No())}}}else if(i.nodeType===8)if(i.data===yc)a.push({type:2,index:n});else{let d=-1;for(;(d=i.data.indexOf(cs,d+1))!==-1;)a.push({type:7,index:n}),d+=cs.length-1}n++}}static createElement(t,s){const o=Is.createElement("template");return o.innerHTML=t,o}};function no(e,t,s=e,o){var r,l;if(t===Mt)return t;let i=o!==void 0?(r=s._$Co)==null?void 0:r[o]:s._$Cl;const n=jo(t)?void 0:t._$litDirective$;return(i==null?void 0:i.constructor)!==n&&((l=i==null?void 0:i._$AO)==null||l.call(i,!1),n===void 0?i=void 0:(i=new n(e),i._$AT(e,s,o)),o!==void 0?(s._$Co??(s._$Co=[]))[o]=i:s._$Cl=i),i!==void 0&&(t=no(e,i._$AS(e,t.values),i,o)),t}let dr=class Rn{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,s,o,i){this.type=2,this._$AH=U,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=no(this,t,s),jo(t)?t===U||t==null||t===""?(this._$AH!==U&&this._$AR(),this._$AH=U):t!==this._$AH&&t!==Mt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):(o=>Pn(o)||typeof(o==null?void 0:o[Symbol.iterator])=="function")(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==U&&jo(this._$AH)?this._$AA.nextSibling.data=t:this.T(Is.createTextNode(t)),this._$AH=t}$(t){var n;const{values:s,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=On.createElement(wc(o.h,o.h[0]),this.options)),o);if(((n=this._$AH)==null?void 0:n._$AD)===i)this._$AH.p(s);else{const r=new class{constructor(a,u){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=u}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){const{el:{content:u},parts:c}=this._$AD,d=((a==null?void 0:a.creationScope)??Is).importNode(u,!0);Cs.currentNode=d;let f=Cs.nextNode(),v=0,m=0,_=c[0];for(;_!==void 0;){if(v===_.index){let z;_.type===2?z=new Rn(f,f.nextSibling,this,a):_.type===1?z=new _.ctor(f,_.name,_.strings,this,a):_.type===6&&(z=new zp(f,this,a)),this._$AV.push(z),_=c[++m]}v!==(_==null?void 0:_.index)&&(f=Cs.nextNode(),v++)}return Cs.currentNode=Is,d}p(a){let u=0;for(const c of this._$AV)c!==void 0&&(c.strings!==void 0?(c._$AI(a,c,u),u+=c.strings.length-2):c._$AI(a[u])),u++}}(i,this),l=r.u(this.options);r.p(s),this.T(l),this._$AH=r}}_$AC(t){let s=kl.get(t.strings);return s===void 0&&kl.set(t.strings,s=new On(t)),s}k(t){Pn(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let o,i=0;for(const n of t)i===s.length?s.push(o=new Rn(this.O(No()),this.O(No()),this,this.options)):o=s[i],o._$AI(n),i++;i<s.length&&(this._$AR(o&&o._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,s);t&&t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i}}setConnected(t){var s;this._$AM===void 0&&(this._$Cv=t,(s=this._$AP)==null||s.call(this,t))}},Hi=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,o,i,n){this.type=1,this._$AH=U,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=n,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=U}_$AI(t,s=this,o,i){const n=this.strings;let r=!1;if(n===void 0)t=no(this,t,s,0),r=!jo(t)||t!==this._$AH&&t!==Mt,r&&(this._$AH=t);else{const l=t;let a,u;for(t=n[0],a=0;a<n.length-1;a++)u=no(this,l[o+a],s,a),u===Mt&&(u=this._$AH[a]),r||(r=!jo(u)||u!==this._$AH[a]),u===U?t=U:t!==U&&(t+=(u??"")+n[a+1]),this._$AH[a]=u}r&&!i&&this.j(t)}j(t){t===U?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Rp=class extends Hi{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===U?void 0:t}};class Bp extends Hi{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==U)}}class Tp extends Hi{constructor(t,s,o,i,n){super(t,s,o,i,n),this.type=5}_$AI(t,s=this){if((t=no(this,t,s,0)??U)===Mt)return;const o=this._$AH,i=t===U&&o!==U||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,n=t!==U&&(o===U||i);i&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var s;typeof this._$AH=="function"?this._$AH.call(((s=this.options)==null?void 0:s.host)??this.element,t):this._$AH.handleEvent(t)}}class zp{constructor(t,s,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){no(this,t)}}const Mp={I:dr},ln=Ro.litHtmlPolyfillSupport;ln==null||ln(On,dr),(Ro.litHtmlVersions??(Ro.litHtmlVersions=[])).push("3.3.0");const Cc=(e,t,s)=>{const o=(s==null?void 0:s.renderBefore)??t;let i=o._$litPart$;if(i===void 0){const n=(s==null?void 0:s.renderBefore)??null;o._$litPart$=i=new dr(t.insertBefore(No(),n),n,void 0,s??{})}return i._$AI(e),i},As=globalThis;let wt=class extends Ys{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Cc(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return Mt}};var Vl;wt._$litElement$=!0,wt.finalized=!0,(Vl=As.litElementHydrateSupport)==null||Vl.call(As,{LitElement:wt});const an=As.litElementPolyfillSupport;an==null||an({LitElement:wt}),(As.litElementVersions??(As.litElementVersions=[])).push("4.2.0");const Dp={attribute:!0,type:String,converter:Si,reflect:!1,hasChanged:cr},Lp=(e=Dp,t,s)=>{const{kind:o,metadata:i}=s;let n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),n.set(s.name,e),o==="accessor"){const{name:r}=s;return{set(l){const a=t.get.call(this);t.set.call(this,l),this.requestUpdate(r,a,e)},init(l){return l!==void 0&&this.C(r,void 0,e,l),l}}}if(o==="setter"){const{name:r}=s;return function(l){const a=this[r];t.call(this,l),this.requestUpdate(r,a,e)}}throw Error("Unsupported decorator location: "+o)};function g(e){return(t,s)=>typeof s=="object"?Lp(e,t,s):((o,i,n)=>{const r=i.hasOwnProperty(n);return i.constructor.createProperty(n,o),r?Object.getOwnPropertyDescriptor(i,n):void 0})(e,t,s)}function Q(e){return g({...e,state:!0,attribute:!1})}const Uo=(e,t,s)=>(s.configurable=!0,s.enumerable=!0,s);function Ue(e,t){return(s,o,i)=>{const n=r=>{var l;return((l=r.renderRoot)==null?void 0:l.querySelector(e))??null};if(t){const{get:r,set:l}=typeof o=="object"?s:i??(()=>{const a=Symbol();return{get(){return this[a]},set(u){this[a]=u}}})();return Uo(0,0,{get(){let a=r.call(this);return a===void 0&&(a=n(this),(a!==null||this.hasUpdated)&&l.call(this,a)),a}})}return Uo(0,0,{get(){return n(this)}})}}let Fp;function kt(e){return(t,s)=>{const{slot:o,selector:i}=e??{},n="slot"+(o?`[name=${o}]`:":not([name])");return Uo(0,0,{get(){var a;const r=(a=this.renderRoot)==null?void 0:a.querySelector(n),l=(r==null?void 0:r.assignedElements(e))??[];return i===void 0?l:l.filter(u=>u.matches(i))}})}}const Bn="1.16.1",Cl="__vscodeElements_disableRegistryWarning__";class ie extends wt{get version(){return Bn}}const te=e=>t=>{if(!customElements.get(e))return void customElements.define(e,t);if(Cl in window)return;const s=document.createElement(e),o=s==null?void 0:s.version;let i="";o?o!==Bn?(i+="is already registered by a different version of VSCode Elements. ",i+=`This version is "${Bn}", while the other one is "${o}".`):i+="is already registered by the same version of VSCode Elements. ":(console.warn(e,"is already registered by an unknown custom element handler class."),i+="is already registered by an unknown custom element handler class."),console.warn(`[VSCode Elements] ${e} ${i}
To suppress this warning, set window.${Cl} to true`)};var se=Z`
  :host([hidden]) {
    display: none;
  }

  :host([disabled]),
  :host(:disabled) {
    cursor: not-allowed;
    opacity: 0.4;
    pointer-events: none;
  }
`;function ur(){return navigator.userAgent.indexOf("Linux")>-1?'system-ui, "Ubuntu", "Droid Sans", sans-serif':navigator.userAgent.indexOf("Mac")>-1?"-apple-system, BlinkMacSystemFont, sans-serif":navigator.userAgent.indexOf("Windows")>-1?'"Segoe WPC", "Segoe UI", sans-serif':"sans-serif"}const Vp=[se,Z`
    :host {
      background-color: var(--vscode-badge-background, #616161);
      border: 1px solid var(--vscode-contrastBorder, transparent);
      border-radius: 2px;
      box-sizing: border-box;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: inline-block;
      font-family: var(--vscode-font-family, ${Vi(ur())});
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
  `];var El=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Zo=class extends ie{constructor(){super(...arguments),this.variant="default"}render(){return E` <slot></slot> `}};Zo.styles=Vp,El([g({reflect:!0})],Zo.prototype,"variant",void 0),Zo=El([te("vscode-badge")],Zo);const Hp=1,Np=2,jp=3,hr=e=>(...t)=>({_$litDirective$:e,values:t});class pr{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,s,o){this._$Ct=t,this._$AM=s,this._$Ci=o}_$AS(t,s){return this.update(t,s)}update(t,s){return this.render(...s)}}const pe=hr(class extends pr{constructor(e){var t;if(super(e),e.type!==Hp||e.name!=="class"||((t=e.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){var o,i;if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(const n in t)t[n]&&!((o=this.nt)!=null&&o.has(n))&&this.st.add(n);return this.render(t)}const s=e.element.classList;for(const n of this.st)n in t||(s.remove(n),this.st.delete(n));for(const n in t){const r=!!t[n];r===this.st.has(n)||(i=this.nt)!=null&&i.has(n)||(r?(s.add(n),this.st.add(n)):(s.remove(n),this.st.delete(n)))}return Mt}}),we=e=>e??U,et=hr(class extends pr{constructor(e){if(super(e),this._prevProperties={},e.type!==jp||e.name!=="style")throw new Error("The `stylePropertyMap` directive must be used in the `style` property")}update(e,[t]){return Object.entries(t).forEach(([s,o])=>{this._prevProperties[s]!==o&&(s.startsWith("--")?e.element.style.setProperty(s,o):e.element.style[s]=o,this._prevProperties[s]=o)}),Mt}render(e){return Mt}}),Up=[se,Z`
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
  `];var yo,bs=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let gt=yo=class extends ie{constructor(){super(...arguments),this.label="",this.name="",this.size=16,this.spin=!1,this.spinDuration=1.5,this.actionIcon=!1,this._onButtonClick=e=>{this.dispatchEvent(new CustomEvent("vsc-click",{detail:{originalEvent:e}}))}}connectedCallback(){super.connectedCallback();const{href:e,nonce:t}=this._getStylesheetConfig();yo.stylesheetHref=e,yo.nonce=t}_getStylesheetConfig(){const e=document.getElementById("vscode-codicon-stylesheet"),t=(e==null?void 0:e.getAttribute("href"))||void 0,s=(e==null?void 0:e.nonce)||void 0;if(!e){let o="[VSCode Elements] To use the Icon component, the codicons.css file must be included in the page with the id `vscode-codicon-stylesheet`! ";o+="See https://vscode-elements.github.io/components/icon/ for more details.",console.warn(o)}return{nonce:s,href:t}}render(){const{stylesheetHref:e,nonce:t}=yo,s=E`<span
      class=${pe({codicon:!0,["codicon-"+this.name]:!0,spin:this.spin})}
      .style=${et({animationDuration:String(this.spinDuration)+"s",fontSize:this.size+"px",height:this.size+"px",width:this.size+"px"})}
    ></span>`,o=this.actionIcon?E` <button
          class="button"
          @click=${this._onButtonClick}
          aria-label=${this.label}
        >
          ${s}
        </button>`:E` <span class="icon" aria-hidden="true" role="presentation"
          >${s}</span
        >`;return E`
      <link
        rel="stylesheet"
        href=${we(e)}
        nonce=${we(t)}
      >
      ${o}
    `}};gt.styles=Up,gt.stylesheetHref="",gt.nonce="",bs([g()],gt.prototype,"label",void 0),bs([g({type:String})],gt.prototype,"name",void 0),bs([g({type:Number})],gt.prototype,"size",void 0),bs([g({type:Boolean,reflect:!0})],gt.prototype,"spin",void 0),bs([g({type:Number,attribute:"spin-duration"})],gt.prototype,"spinDuration",void 0),bs([g({type:Boolean,reflect:!0,attribute:"action-icon"})],gt.prototype,"actionIcon",void 0),gt=yo=bs([te("vscode-icon")],gt);const qp=[se,Z`
    :host {
      background-color: var(--vscode-button-background, #0078d4);
      border-color: var(--vscode-button-border, transparent);
      border-style: solid;
      border-radius: 2px;
      border-width: 1px;
      color: var(--vscode-button-foreground, #ffffff);
      cursor: pointer;
      display: inline-flex;
      font-family: var(--vscode-font-family, ${Vi(ur())});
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
  `];var Fe=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Be=class extends ie{get form(){return this._internals.form}constructor(){super(),this.autofocus=!1,this.tabIndex=0,this.secondary=!1,this.role="button",this.disabled=!1,this.icon="",this.iconSpin=!1,this.iconAfter="",this.iconAfterSpin=!1,this.focused=!1,this.name=void 0,this.iconOnly=!1,this.type="button",this.value="",this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1},this.addEventListener("keydown",this._handleKeyDown.bind(this)),this.addEventListener("click",this._handleClick.bind(this)),this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.autofocus&&(this.tabIndex<0&&(this.tabIndex=0),this.updateComplete.then(()=>{this.focus(),this.requestUpdate()})),this.addEventListener("focus",this._handleFocus),this.addEventListener("blur",this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("focus",this._handleFocus),this.removeEventListener("blur",this._handleBlur)}update(e){super.update(e),e.has("value")&&this._internals.setFormValue(this.value),e.has("disabled")&&(this.disabled?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):this.tabIndex=this._prevTabindex)}_executeAction(){this.type==="submit"&&this._internals.form&&this._internals.form.requestSubmit(),this.type==="reset"&&this._internals.form&&this._internals.form.reset()}_handleKeyDown(e){if((e.key==="Enter"||e.key===" ")&&!this.hasAttribute("disabled")){this.dispatchEvent(new CustomEvent("vsc-click",{detail:{originalEvent:new MouseEvent("click")}}));const t=new MouseEvent("click",{bubbles:!0,cancelable:!0});t.synthetic=!0,this.dispatchEvent(t),this._executeAction()}}_handleClick(e){e.synthetic||this.hasAttribute("disabled")||(this.dispatchEvent(new CustomEvent("vsc-click",{detail:{originalEvent:e}})),this._executeAction())}render(){const e=this.icon!=="",t=this.iconAfter!=="",s={wrapper:!0,"has-icon-before":e,"has-icon-after":t,"icon-only":this.iconOnly},o=e?E`<vscode-icon
          name=${this.icon}
          ?spin=${this.iconSpin}
          spin-duration=${we(this.iconSpinDuration)}
          class="icon"
        ></vscode-icon>`:U,i=t?E`<vscode-icon
          name=${this.iconAfter}
          ?spin=${this.iconAfterSpin}
          spin-duration=${we(this.iconAfterSpinDuration)}
          class="icon-after"
        ></vscode-icon>`:U;return E`
      <span class=${pe(s)}>
        ${o}
        <slot></slot>
        ${i}
      </span>
      <div class="divider"><div></div></div>
    `}};Be.styles=qp,Be.formAssociated=!0,Fe([g({type:Boolean,reflect:!0})],Be.prototype,"autofocus",void 0),Fe([g({type:Number,reflect:!0})],Be.prototype,"tabIndex",void 0),Fe([g({type:Boolean,reflect:!0})],Be.prototype,"secondary",void 0),Fe([g({reflect:!0})],Be.prototype,"role",void 0),Fe([g({type:Boolean,reflect:!0})],Be.prototype,"disabled",void 0),Fe([g()],Be.prototype,"icon",void 0),Fe([g({type:Boolean,reflect:!0,attribute:"icon-spin"})],Be.prototype,"iconSpin",void 0),Fe([g({type:Number,reflect:!0,attribute:"icon-spin-duration"})],Be.prototype,"iconSpinDuration",void 0),Fe([g({attribute:"icon-after"})],Be.prototype,"iconAfter",void 0),Fe([g({type:Boolean,reflect:!0,attribute:"icon-after-spin"})],Be.prototype,"iconAfterSpin",void 0),Fe([g({type:Number,reflect:!0,attribute:"icon-after-spin-duration"})],Be.prototype,"iconAfterSpinDuration",void 0),Fe([g({type:Boolean,reflect:!0})],Be.prototype,"focused",void 0),Fe([g({type:String,reflect:!0})],Be.prototype,"name",void 0),Fe([g({type:Boolean,reflect:!0,attribute:"icon-only"})],Be.prototype,"iconOnly",void 0),Fe([g({reflect:!0})],Be.prototype,"type",void 0),Fe([g()],Be.prototype,"value",void 0),Be=Fe([te("vscode-button")],Be);const Kp=[se,Z`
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
  `];var Wp=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let cn=class extends ie{render(){return E` <slot></slot> `}};cn.styles=Kp,cn=Wp([(e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)})("vscode-button-group")],cn);var Gp=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};class fr extends ie{constructor(){super(),this.focused=!1,this._prevTabindex=0,this._handleFocus=()=>{this.focused=!0},this._handleBlur=()=>{this.focused=!1}}connectedCallback(){super.connectedCallback(),this.addEventListener("focus",this._handleFocus),this.addEventListener("blur",this._handleBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("focus",this._handleFocus),this.removeEventListener("blur",this._handleBlur)}attributeChangedCallback(t,s,o){super.attributeChangedCallback(t,s,o),t==="disabled"&&this.hasAttribute("disabled")?(this._prevTabindex=this.tabIndex,this.tabIndex=-1):t!=="disabled"||this.hasAttribute("disabled")||(this.tabIndex=this._prevTabindex)}}Gp([g({type:Boolean,reflect:!0})],fr.prototype,"focused",void 0);var Yp=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};const Ec=e=>{class t extends e{constructor(){super(...arguments),this._label="",this._slottedText=""}set label(o){this._label=o,this._slottedText===""&&this.setAttribute("aria-label",o)}get label(){return this._label}_handleSlotChange(){this._slottedText=this.textContent?this.textContent.trim():"",this._slottedText!==""&&this.setAttribute("aria-label",this._slottedText)}_renderLabelAttribute(){return this._slottedText===""?E`<span class="label-attr">${this._label}</span>`:E`${U}`}}return Yp([g()],t.prototype,"label",null),t};var Sc=[Z`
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
  `];const Qp=[se,Sc,Z`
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
  `];var pt=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let qe=class extends Ec(fr){set checked(e){this._checked=e,this._manageRequired(),this.requestUpdate()}get checked(){return this._checked}set required(e){this._required=e,this._manageRequired(),this.requestUpdate()}get required(){return this._required}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.autofocus=!1,this._checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name=void 0,this.value="",this.disabled=!1,this.indeterminate=!1,this._required=!1,this.type="checkbox",this._handleClick=e=>{e.preventDefault(),this.disabled||this._toggleState()},this._handleKeyDown=e=>{var t;this.disabled||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),e.key===" "&&this._toggleState(),e.key==="Enter"&&((t=this._internals.form)==null||t.requestSubmit()))},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleKeyDown),this.updateComplete.then(()=>{this._manageRequired(),this._setActualFormValue()})}disconnectedCallback(){this.removeEventListener("keydown",this._handleKeyDown)}update(e){super.update(e),e.has("checked")&&(this.ariaChecked=this.checked?"true":"false")}formResetCallback(){this.checked=this.defaultChecked}formStateRestoreCallback(e,t){e&&(this.checked=!0)}_setActualFormValue(){let e="";e=this.checked?this.value?this.value:"on":null,this._internals.setFormValue(e)}_toggleState(){this.checked=!this.checked,this.indeterminate=!1,this._setActualFormValue(),this._manageRequired(),this.dispatchEvent(new Event("change",{bubbles:!0})),this.dispatchEvent(new CustomEvent("vsc-change",{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_manageRequired(){!this.checked&&this.required?this._internals.setValidity({valueMissing:!0},"Please check this box if you want to proceed.",this._inputEl??void 0):this._internals.setValidity({})}render(){const e=pe({icon:!0,checked:this.checked,indeterminate:this.indeterminate}),t=pe({"label-inner":!0}),s=E`<svg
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
    </svg>`,o=this.checked&&!this.indeterminate?s:U,i=this.indeterminate?E`<span class="indeterminate-icon"></span>`:U;return E`
      <div class="wrapper">
        <input
          ?autofocus=${this.autofocus}
          id="input"
          class="checkbox"
          type="checkbox"
          ?checked=${this.checked}
          value=${this.value}
        >
        <div class=${e}>${i}${o}</div>
        <label for="input" class="label" @click=${this._handleClick}>
          <span class=${t}>
            ${this._renderLabelAttribute()}
            <slot @slotchange=${this._handleSlotChange}></slot>
          </span>
        </label>
      </div>
    `}};qe.styles=Qp,qe.formAssociated=!0,qe.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},pt([g({type:Boolean,reflect:!0})],qe.prototype,"autofocus",void 0),pt([g({type:Boolean,reflect:!0})],qe.prototype,"checked",null),pt([g({type:Boolean,reflect:!0,attribute:"default-checked"})],qe.prototype,"defaultChecked",void 0),pt([g({type:Boolean,reflect:!0})],qe.prototype,"invalid",void 0),pt([g({reflect:!0})],qe.prototype,"name",void 0),pt([g()],qe.prototype,"value",void 0),pt([g({type:Boolean,reflect:!0})],qe.prototype,"disabled",void 0),pt([g({type:Boolean,reflect:!0})],qe.prototype,"indeterminate",void 0),pt([g({type:Boolean,reflect:!0})],qe.prototype,"required",null),pt([g()],qe.prototype,"type",void 0),pt([Ue("#input")],qe.prototype,"_inputEl",void 0),qe=pt([te("vscode-checkbox")],qe);const Xp=[se,Z`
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
  `];var dn=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Qs=class extends ie{constructor(){super(...arguments),this.role="group",this.variant="horizontal"}render(){return E`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};Qs.styles=Xp,dn([g({reflect:!0})],Qs.prototype,"role",void 0),dn([g({reflect:!0})],Qs.prototype,"variant",void 0),Qs=dn([te("vscode-checkbox-group")],Qs);const Jp=[se,Z`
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
  `];var ei=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Ms=class extends ie{constructor(){super(...arguments),this.title="",this.description="",this.open=!1}_emitToggleEvent(){this.dispatchEvent(new CustomEvent("vsc-collapsible-toggle",{detail:{open:this.open}}))}_onHeaderClick(){this.open=!this.open,this._emitToggleEvent()}_onHeaderKeyDown(e){e.key==="Enter"&&(this.open=!this.open,this._emitToggleEvent())}render(){const e=pe({collapsible:!0,open:this.open}),t=E`<svg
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
    </svg>`,s=this.description?E`<span class="description">${this.description}</span>`:U;return E`
      <div class=${e}>
        <div
          class="collapsible-header"
          tabindex="0"
          title=${this.title}
          @click=${this._onHeaderClick}
          @keydown=${this._onHeaderKeyDown}
        >
          ${t}
          <h3 class="title">${this.title}${s}</h3>
          <div class="header-slots">
            <div class="actions"><slot name="actions"></slot></div>
            <div class="decorations"><slot name="decorations"></slot></div>
          </div>
        </div>
        <div class="collapsible-body" part="body">
          <slot></slot>
        </div>
      </div>
    `}};Ms.styles=Jp,ei([g({type:String})],Ms.prototype,"title",void 0),ei([g()],Ms.prototype,"description",void 0),ei([g({type:Boolean,reflect:!0})],Ms.prototype,"open",void 0),Ms=ei([te("vscode-collapsible")],Ms);const Zp=[se,Z`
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
  `];var Ds=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let es=class extends ie{constructor(){super(...arguments),this.label="",this.keybinding="",this.value="",this.separator=!1,this.tabindex=0}onItemClick(){this.dispatchEvent(new CustomEvent("vsc-click",{detail:{label:this.label,keybinding:this.keybinding,value:this.value||this.label,separator:this.separator,tabindex:this.tabindex},bubbles:!0,composed:!0}))}render(){return E`
      ${this.separator?E`
            <div class="context-menu-item separator">
              <span class="ruler"></span>
            </div>
          `:E`
            <div class="context-menu-item">
              <a @click=${this.onItemClick}>
                ${this.label?E`<span class="label">${this.label}</span>`:U}
                ${this.keybinding?E`<span class="keybinding">${this.keybinding}</span>`:U}
              </a>
            </div>
          `}
    `}};es.styles=Zp,Ds([g({type:String})],es.prototype,"label",void 0),Ds([g({type:String})],es.prototype,"keybinding",void 0),Ds([g({type:String})],es.prototype,"value",void 0),Ds([g({type:Boolean,reflect:!0})],es.prototype,"separator",void 0),Ds([g({type:Number})],es.prototype,"tabindex",void 0),es=Ds([te("vscode-context-menu-item")],es);const ef=[se,Z`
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
  `];var ts=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Ot=class extends ie{set data(t){this._data=t;const s=[];t.forEach((o,i)=>{o.separator||s.push(i)}),this._clickableItemIndexes=s}get data(){return this._data}set show(t){this._show=t,this._selectedClickableItemIndex=-1,t&&this.updateComplete.then(()=>{this._wrapperEl&&this._wrapperEl.focus(),requestAnimationFrame(()=>{document.addEventListener("click",this._onClickOutsideBound,{once:!0})})})}get show(){return this._show}constructor(){super(),this.preventClose=!1,this.tabIndex=0,this._selectedClickableItemIndex=-1,this._show=!1,this._data=[],this._clickableItemIndexes=[],this._onClickOutsideBound=this._onClickOutside.bind(this),this.addEventListener("keydown",this._onKeyDown)}_onClickOutside(t){t.composedPath().includes(this)||(this.show=!1)}_onKeyDown(t){const{key:s}=t;switch(s!=="ArrowUp"&&s!=="ArrowDown"&&s!=="Escape"&&s!=="Enter"||t.preventDefault(),s){case"ArrowUp":this._handleArrowUp();break;case"ArrowDown":this._handleArrowDown();break;case"Escape":this._handleEscape();break;case"Enter":this._handleEnter()}}_handleArrowUp(){this._selectedClickableItemIndex===0?this._selectedClickableItemIndex=this._clickableItemIndexes.length-1:this._selectedClickableItemIndex-=1}_handleArrowDown(){this._selectedClickableItemIndex+1<this._clickableItemIndexes.length?this._selectedClickableItemIndex+=1:this._selectedClickableItemIndex=0}_handleEscape(){this.show=!1,document.removeEventListener("click",this._onClickOutsideBound)}_dispatchSelectEvent(t){const{keybinding:s,label:o,value:i,separator:n,tabindex:r}=t;this.dispatchEvent(new CustomEvent("vsc-context-menu-select",{detail:{keybinding:s,label:o,separator:n,tabindex:r,value:i}}))}_dispatchLegacySelectEvent(t){const{keybinding:s,label:o,value:i,separator:n,tabindex:r}=t,l={keybinding:s,label:o,value:i,separator:n,tabindex:r};this.dispatchEvent(new CustomEvent("vsc-select",{detail:l,bubbles:!0,composed:!0}))}_handleEnter(){if(this._selectedClickableItemIndex===-1)return;const t=this._clickableItemIndexes[this._selectedClickableItemIndex],s=this._wrapperEl.querySelectorAll("vscode-context-menu-item")[t];this._dispatchLegacySelectEvent(s),this._dispatchSelectEvent(s),this.preventClose||(this.show=!1,document.removeEventListener("click",this._onClickOutsideBound))}_onItemClick(t){const s=t.currentTarget;this._dispatchLegacySelectEvent(s),this._dispatchSelectEvent(s),this.preventClose||(this.show=!1)}_onItemMouseOver(t){const s=t.target,o=s.dataset.index?+s.dataset.index:-1,i=this._clickableItemIndexes.findIndex(n=>n===o);i!==-1&&(this._selectedClickableItemIndex=i)}_onItemMouseOut(){this._selectedClickableItemIndex=-1}render(){if(!this._show)return E`${U}`;const t=this._clickableItemIndexes[this._selectedClickableItemIndex];return E`
      <div class="context-menu" tabindex="0">
        ${this.data?this.data.map(({label:s="",keybinding:o="",value:i="",separator:n=!1,tabindex:r=0},l)=>E`
                <vscode-context-menu-item
                  label=${s}
                  keybinding=${o}
                  value=${i}
                  ?separator=${n}
                  ?selected=${l===t}
                  tabindex=${r}
                  @vsc-click=${this._onItemClick}
                  @mouseover=${this._onItemMouseOver}
                  @mouseout=${this._onItemMouseOut}
                  data-index=${l}
                ></vscode-context-menu-item>
              `):E`<slot></slot>`}
      </div>
    `}};Ot.styles=ef,ts([g({type:Array,attribute:!1})],Ot.prototype,"data",null),ts([g({type:Boolean,reflect:!0,attribute:"prevent-close"})],Ot.prototype,"preventClose",void 0),ts([g({type:Boolean,reflect:!0})],Ot.prototype,"show",null),ts([g({type:Number,reflect:!0})],Ot.prototype,"tabIndex",void 0),ts([Q()],Ot.prototype,"_selectedClickableItemIndex",void 0),ts([Q()],Ot.prototype,"_show",void 0),ts([Ue(".context-menu")],Ot.prototype,"_wrapperEl",void 0),Ot=ts([te("vscode-context-menu")],Ot);const tf=[se,Z`
    :host {
      background-color: var(--vscode-foreground, #cccccc);
      display: block;
      height: 1px;
      margin-bottom: 10px;
      margin-top: 10px;
      opacity: 0.4;
    }
  `];var Sl=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let ti=class extends ie{constructor(){super(...arguments),this.role="separator"}render(){return E``}};ti.styles=tf,Sl([g({reflect:!0})],ti.prototype,"role",void 0),ti=Sl([te("vscode-divider")],ti);const sf=[se,Z`
    :host {
      display: block;
      max-width: 727px;
    }
  `];var ks,Ls=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};(function(e){e.HORIZONTAL="horizontal",e.VERTICAL="vertical"})(ks||(ks={}));const $l=e=>e.tagName.toLocaleLowerCase()==="vscode-checkbox",Il=e=>e.tagName.toLocaleLowerCase()==="vscode-radio";let ss=class extends ie{constructor(){super(...arguments),this.breakpoint=490,this._responsive=!1,this._firstUpdateComplete=!1,this._resizeObserverCallbackBound=this._resizeObserverCallback.bind(this)}set responsive(e){this._responsive=e,this._firstUpdateComplete&&(e?this._activateResponsiveLayout():this._deactivateResizeObserver())}get responsive(){return this._responsive}get data(){return this._collectFormData()}_collectFormData(){const e=["vscode-textfield","vscode-textarea","vscode-single-select","vscode-multi-select","vscode-checkbox","vscode-radio"].join(","),t=this.querySelectorAll(e),s={};return t.forEach(o=>{if(!o.hasAttribute("name"))return;const i=o.getAttribute("name");i&&($l(o)&&o.checked?s[i]=Array.isArray(s[i])?[...s[i],o.value]:[o.value]:o.tagName.toLocaleLowerCase()==="vscode-multi-select"?s[i]=o.value:$l(o)&&!o.checked?s[i]=Array.isArray(s[i])?s[i]:[]:Il(o)&&o.checked||(n=>["vscode-textfield","vscode-textarea"].includes(n.tagName.toLocaleLowerCase()))(o)||(n=>n.tagName.toLocaleLowerCase()==="vscode-single-select")(o)?s[i]=o.value:Il(o)&&!o.checked&&(s[i]=s[i]?s[i]:""))}),s}_toggleCompactLayout(e){this._assignedFormGroups.forEach(t=>{t.dataset.originalVariant||(t.dataset.originalVariant=t.variant);const s=t.dataset.originalVariant;e===ks.VERTICAL&&s==="horizontal"?t.variant="vertical":t.variant=s,t.querySelectorAll("vscode-checkbox-group, vscode-radio-group").forEach(o=>{o.dataset.originalVariant||(o.dataset.originalVariant=o.variant);const i=o.dataset.originalVariant;e===ks.HORIZONTAL&&i===ks.HORIZONTAL?o.variant="horizontal":o.variant="vertical"})})}_resizeObserverCallback(e){let t=0;for(const o of e)t=o.contentRect.width;const s=t<this.breakpoint?ks.VERTICAL:ks.HORIZONTAL;s!==this._currentFormGroupLayout&&(this._toggleCompactLayout(s),this._currentFormGroupLayout=s)}_activateResponsiveLayout(){this._resizeObserver=new ResizeObserver(this._resizeObserverCallbackBound),this._resizeObserver.observe(this._wrapperElement)}_deactivateResizeObserver(){var e;(e=this._resizeObserver)==null||e.disconnect(),this._resizeObserver=null}firstUpdated(){this._firstUpdateComplete=!0,this._responsive&&this._activateResponsiveLayout()}render(){return E`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};ss.styles=sf,Ls([g({type:Boolean,reflect:!0})],ss.prototype,"responsive",null),Ls([g({type:Number})],ss.prototype,"breakpoint",void 0),Ls([g({type:Object})],ss.prototype,"data",null),Ls([Ue(".wrapper")],ss.prototype,"_wrapperElement",void 0),Ls([kt({selector:"vscode-form-group"})],ss.prototype,"_assignedFormGroups",void 0),ss=Ls([te("vscode-form-container")],ss);const of=[se,Z`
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
  `];var Al=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let si=class extends ie{constructor(){super(...arguments),this.variant="horizontal"}render(){return E`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};si.styles=of,Al([g({reflect:!0})],si.prototype,"variant",void 0),si=Al([te("vscode-form-group")],si);const nf=[se,Z`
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
  `];var rf=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};const Tn=new CSSStyleSheet;Tn.replaceSync(`
  vscode-form-helper * {
    margin: 0;
  }

  vscode-form-helper *:not(:last-child) {
    margin-bottom: 8px;
  }
`);let un=class extends ie{constructor(){super(),this._injectLightDOMStyles()}_injectLightDOMStyles(){document.adoptedStyleSheets.find(t=>t===Tn)||document.adoptedStyleSheets.push(Tn)}render(){return E`<slot></slot>`}};un.styles=nf,un=rf([te("vscode-form-helper")],un);let Pl=0;const $c=(e="")=>(Pl++,`${e}${Pl}`),lf=[se,Z`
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
  `];var Fs=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Nt=class extends ie{constructor(){super(...arguments),this.variant="horizontal",this.role="radiogroup",this._focusedRadio=-1,this._checkedRadio=-1,this._firstContentLoaded=!1,this._onKeyDownBound=this._onKeyDown.bind(this)}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._onKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onKeyDownBound)}_uncheckPreviousChecked(e,t){e!==-1&&(this._radios[e].checked=!1),t!==-1&&(this._radios[t].tabIndex=-1)}_afterCheck(){this._focusedRadio=this._checkedRadio,this._radios[this._checkedRadio].checked=!0,this._radios[this._checkedRadio].tabIndex=0,this._radios[this._checkedRadio].focus()}_checkPrev(){const e=this._radios.findIndex(o=>o.checked),t=this._radios.findIndex(o=>o.focused),s=t!==-1?t:e;this._uncheckPreviousChecked(e,t),this._checkedRadio=s===-1?this._radios.length-1:s-1>=0?s-1:this._radios.length-1,this._afterCheck()}_checkNext(){const e=this._radios.findIndex(o=>o.checked),t=this._radios.findIndex(o=>o.focused),s=t!==-1?t:e;this._uncheckPreviousChecked(e,t),s===-1?this._checkedRadio=0:s+1<this._radios.length?this._checkedRadio=s+1:this._checkedRadio=0,this._afterCheck()}_onKeyDown(e){const{key:t}=e;["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(t)&&e.preventDefault(),t!=="ArrowRight"&&t!=="ArrowDown"||this._checkNext(),t!=="ArrowLeft"&&t!=="ArrowUp"||this._checkPrev()}_onChange(e){const t=this._radios.findIndex(s=>s===e.target);t!==-1&&(this._focusedRadio!==-1&&(this._radios[this._focusedRadio].tabIndex=-1),this._checkedRadio!==-1&&this._checkedRadio!==t&&(this._radios[this._checkedRadio].checked=!1),this._focusedRadio=t,this._checkedRadio=t,this._radios[t].tabIndex=0)}_onSlotChange(){if(!this._firstContentLoaded){const e=this._radios.findIndex(t=>t.autofocus);e>-1&&(this._focusedRadio=e),this._firstContentLoaded=!0}this._radios.forEach((e,t)=>{this._focusedRadio>-1?e.tabIndex=t===this._focusedRadio?0:-1:e.tabIndex=t===0?0:-1})}render(){return E`
      <div class="wrapper">
        <slot
          @slotchange=${this._onSlotChange}
          @vsc-change=${this._onChange}
        ></slot>
      </div>
    `}};Nt.styles=lf,Fs([g({reflect:!0})],Nt.prototype,"variant",void 0),Fs([g({reflect:!0})],Nt.prototype,"role",void 0),Fs([kt({selector:"vscode-radio"})],Nt.prototype,"_radios",void 0),Fs([Q()],Nt.prototype,"_focusedRadio",void 0),Fs([Q()],Nt.prototype,"_checkedRadio",void 0),Nt=Fs([te("vscode-radio-group")],Nt);const af=[se,Z`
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
  `];var Se=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let fe=class extends ie{set value(e){this._value=e,this._internals.setFormValue(e)}get value(){return this._value}get wrappedElement(){return this._textareaEl}get form(){return this._internals.form}get type(){return"textarea"}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue="",this.disabled=!1,this.invalid=!1,this.label="",this.maxLength=void 0,this.minLength=void 0,this.rows=void 0,this.cols=void 0,this.name=void 0,this.placeholder=void 0,this.readonly=!1,this.resize="none",this.required=!1,this.spellcheck=!1,this.monospace=!1,this._value="",this._textareaPointerCursor=!1,this._shadow=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._textareaEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._textareaEl.value)})}updated(e){const t=["maxLength","minLength","required"];for(const s of e.keys())if(t.includes(String(s))){this.updateComplete.then(()=>{this._setValidityFromInput()});break}}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this._value=e})}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}_setValidityFromInput(){this._internals.setValidity(this._textareaEl.validity,this._textareaEl.validationMessage,this._textareaEl)}_dataChanged(){this._value=this._textareaEl.value,this._internals.setFormValue(this._textareaEl.value)}_handleChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event("change")),this.dispatchEvent(new CustomEvent("vsc-change",{detail:{data:this.value,originalEvent:e}}))}_handleInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent("vsc-input",{detail:{data:e.data,originalEvent:e}}))}_handleMouseMove(e){if(this._textareaEl.clientHeight>=this._textareaEl.scrollHeight)return void(this._textareaPointerCursor=!1);const t=this._textareaEl.getBoundingClientRect(),s=e.clientX;this._textareaPointerCursor=s>=t.left+t.width-14-2}_handleScroll(){this._shadow=this._textareaEl.scrollTop>0}render(){return E`
      <div
        class=${pe({shadow:!0,visible:this._shadow})}
      ></div>
      <textarea
        autocomplete=${we(this.autocomplete)}
        ?autofocus=${this.autofocus}
        ?disabled=${this.disabled}
        aria-label=${this.label}
        id="textarea"
        class=${pe({monospace:this.monospace,"cursor-pointer":this._textareaPointerCursor})}
        maxlength=${we(this.maxLength)}
        minlength=${we(this.minLength)}
        rows=${we(this.rows)}
        cols=${we(this.cols)}
        name=${we(this.name)}
        placeholder=${we(this.placeholder)}
        ?readonly=${this.readonly}
        .style=${et({resize:this.resize})}
        ?required=${this.required}
        spellcheck=${this.spellcheck}
        @change=${this._handleChange}
        @input=${this._handleInput}
        @mousemove=${this._handleMouseMove}
        @scroll=${this._handleScroll}
        .value=${this._value}
      ></textarea>
    `}};fe.styles=af,fe.formAssociated=!0,fe.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},Se([g()],fe.prototype,"autocomplete",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"autofocus",void 0),Se([g({attribute:"default-value"})],fe.prototype,"defaultValue",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"disabled",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"invalid",void 0),Se([g({attribute:!1})],fe.prototype,"label",void 0),Se([g({type:Number})],fe.prototype,"maxLength",void 0),Se([g({type:Number})],fe.prototype,"minLength",void 0),Se([g({type:Number})],fe.prototype,"rows",void 0),Se([g({type:Number})],fe.prototype,"cols",void 0),Se([g()],fe.prototype,"name",void 0),Se([g()],fe.prototype,"placeholder",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"readonly",void 0),Se([g()],fe.prototype,"resize",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"required",void 0),Se([g({type:Boolean})],fe.prototype,"spellcheck",void 0),Se([g({type:Boolean,reflect:!0})],fe.prototype,"monospace",void 0),Se([g()],fe.prototype,"value",null),Se([Ue("#textarea")],fe.prototype,"_textareaEl",void 0),Se([Q()],fe.prototype,"_value",void 0),Se([Q()],fe.prototype,"_textareaPointerCursor",void 0),Se([Q()],fe.prototype,"_shadow",void 0),fe=Se([te("vscode-textarea")],fe);const Ol=Vi(ur()),cf=[se,Z`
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
      font-family: var(--vscode-font-family, ${Ol});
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
      font-family: var(--vscode-font-family, ${Ol});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 20px;
      padding: 0 14px;
    }

    input[type='file']::file-selector-button:hover {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }
  `];var Ee=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let he=class extends ie{set type(e){this._type=["color","date","datetime-local","email","file","month","number","password","search","tel","text","time","url","week"].includes(e)?e:"text"}get type(){return this._type}set value(e){this.type!=="file"&&(this._value=e,this._internals.setFormValue(e)),this.updateComplete.then(()=>{this._setValidityFromInput()})}get value(){return this._value}set minlength(e){this.minLength=e}get minlength(){return this.minLength}set maxlength(e){this.maxLength=e}get maxlength(){return this.maxLength}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._setValidityFromInput(),this._internals.checkValidity()}reportValidity(){return this._setValidityFromInput(),this._internals.reportValidity()}get wrappedElement(){return this._inputEl}constructor(){super(),this.autocomplete=void 0,this.autofocus=!1,this.defaultValue="",this.disabled=!1,this.focused=!1,this.invalid=!1,this.label="",this.max=void 0,this.maxLength=void 0,this.min=void 0,this.minLength=void 0,this.multiple=!1,this.name=void 0,this.pattern=void 0,this.placeholder=void 0,this.readonly=!1,this.required=!1,this.step=void 0,this._value="",this._type="text",this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._inputEl.checkValidity(),this._setValidityFromInput(),this._internals.setFormValue(this._inputEl.value)})}attributeChangedCallback(e,t,s){super.attributeChangedCallback(e,t,s),["max","maxlength","min","minlength","pattern","required","step"].includes(e)&&this.updateComplete.then(()=>{this._setValidityFromInput()})}formResetCallback(){this.value=this.defaultValue,this.requestUpdate()}formStateRestoreCallback(e,t){this.value=e}_dataChanged(){if(this._value=this._inputEl.value,this.type==="file"&&this._inputEl.files)for(const e of this._inputEl.files)this._internals.setFormValue(e);else this._internals.setFormValue(this._inputEl.value)}_setValidityFromInput(){this._inputEl&&this._internals.setValidity(this._inputEl.validity,this._inputEl.validationMessage,this._inputEl)}_onInput(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new CustomEvent("vsc-input",{detail:{data:e.data,originalEvent:e}}))}_onChange(e){this._dataChanged(),this._setValidityFromInput(),this.dispatchEvent(new Event("change")),this.dispatchEvent(new CustomEvent("vsc-change",{detail:{data:this.value,originalEvent:e}}))}_onFocus(){this.focused=!0}_onBlur(){this.focused=!1}_onKeyDown(e){var t;e.key==="Enter"&&this._internals.form&&((t=this._internals.form)==null||t.requestSubmit())}render(){return E`
      <slot name="content-before"></slot>
      <input
        id="input"
        type=${this.type}
        ?autofocus=${this.autofocus}
        autocomplete=${we(this.autocomplete)}
        aria-label=${this.label}
        ?disabled=${this.disabled}
        max=${we(this.max)}
        maxlength=${we(this.maxLength)}
        min=${we(this.min)}
        minlength=${we(this.minLength)}
        ?multiple=${this.multiple}
        name=${we(this.name)}
        pattern=${we(this.pattern)}
        placeholder=${we(this.placeholder)}
        ?readonly=${this.readonly}
        ?required=${this.required}
        step=${we(this.step)}
        .value=${this._value}
        @blur=${this._onBlur}
        @change=${this._onChange}
        @focus=${this._onFocus}
        @input=${this._onInput}
        @keydown=${this._onKeyDown}
      >
      <slot name="content-after"></slot>
    `}};he.styles=cf,he.formAssociated=!0,he.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},Ee([g()],he.prototype,"autocomplete",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"autofocus",void 0),Ee([g({attribute:"default-value"})],he.prototype,"defaultValue",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"disabled",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"focused",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"invalid",void 0),Ee([g({attribute:!1})],he.prototype,"label",void 0),Ee([g({type:Number})],he.prototype,"max",void 0),Ee([g({type:Number})],he.prototype,"maxLength",void 0),Ee([g({type:Number})],he.prototype,"min",void 0),Ee([g({type:Number})],he.prototype,"minLength",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"multiple",void 0),Ee([g({reflect:!0})],he.prototype,"name",void 0),Ee([g()],he.prototype,"pattern",void 0),Ee([g()],he.prototype,"placeholder",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"readonly",void 0),Ee([g({type:Boolean,reflect:!0})],he.prototype,"required",void 0),Ee([g({type:Number})],he.prototype,"step",void 0),Ee([g({reflect:!0})],he.prototype,"type",null),Ee([g()],he.prototype,"value",null),Ee([Ue("#input")],he.prototype,"_inputEl",void 0),Ee([Q()],he.prototype,"_value",void 0),Ee([Q()],he.prototype,"_type",void 0),he=Ee([te("vscode-textfield")],he);const df=[se,Z`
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
  `];var oi=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Vs=class extends ie{constructor(){super(...arguments),this.required=!1,this._id="",this._htmlFor="",this._connected=!1}set htmlFor(e){this._htmlFor=e,this.setAttribute("for",e),this._connected&&this._connectWithTarget()}get htmlFor(){return this._htmlFor}set id(e){this._id=e}get id(){return this._id}attributeChangedCallback(e,t,s){super.attributeChangedCallback(e,t,s)}connectedCallback(){super.connectedCallback(),this._connected=!0,this._id===""&&(this._id=$c("vscode-label-"),this.setAttribute("id",this._id)),this._connectWithTarget()}_getTarget(){let e=null;if(this._htmlFor){const t=this.getRootNode({composed:!1});t&&(e=t.querySelector(`#${this._htmlFor}`))}return e}async _connectWithTarget(){await this.updateComplete;const e=this._getTarget();(e instanceof Nt||e instanceof Qs)&&e.setAttribute("aria-labelledby",this._id);let t="";this.textContent&&(t=this.textContent.trim()),(e instanceof he||e instanceof fe)&&(e.label=t)}_handleClick(){const e=this._getTarget();e&&"focus"in e&&e.focus()}render(){return E`
      <label
        class=${pe({wrapper:!0,required:this.required})}
        @click=${this._handleClick}
        ><slot></slot
      ></label>
    `}};Vs.styles=df,oi([g({reflect:!0,attribute:"for"})],Vs.prototype,"htmlFor",null),oi([g()],Vs.prototype,"id",null),oi([g({type:Boolean,reflect:!0})],Vs.prototype,"required",void 0),Vs=oi([te("vscode-label")],Vs);const vr=E`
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
`,{I:uf}=Mp,Rl=()=>document.createComment(""),go=(e,t,s)=>{var n;const o=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(s===void 0){const r=o.insertBefore(Rl(),i),l=o.insertBefore(Rl(),i);s=new uf(r,l,e,e.options)}else{const r=s._$AB.nextSibling,l=s._$AM,a=l!==e;if(a){let u;(n=s._$AQ)==null||n.call(s,e),s._$AM=e,s._$AP!==void 0&&(u=e._$AU)!==l._$AU&&s._$AP(u)}if(r!==i||a){let u=s._$AA;for(;u!==r;){const c=u.nextSibling;o.insertBefore(u,i),u=c}}}return s},ms=(e,t,s=e)=>(e._$AI(t,s),e),hf={},hn=e=>{var o;(o=e._$AP)==null||o.call(e,!1,!0);let t=e._$AA;const s=e._$AB.nextSibling;for(;t!==s;){const i=t.nextSibling;t.remove(),t=i}},Bl=(e,t,s)=>{const o=new Map;for(let i=t;i<=s;i++)o.set(e[i],i);return o},pf=hr(class extends pr{constructor(e){if(super(e),e.type!==Np)throw Error("repeat() can only be used in text expressions")}dt(e,t,s){let o;s===void 0?s=t:t!==void 0&&(o=t);const i=[],n=[];let r=0;for(const l of e)i[r]=o?o(l,r):r,n[r]=s(l,r),r++;return{values:n,keys:i}}render(e,t,s){return this.dt(e,t,s).values}update(e,[t,s,o]){const i=(_=>_._$AH)(e),{values:n,keys:r}=this.dt(t,s,o);if(!Array.isArray(i))return this.ut=r,n;const l=this.ut??(this.ut=[]),a=[];let u,c,d=0,f=i.length-1,v=0,m=n.length-1;for(;d<=f&&v<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(l[d]===r[v])a[v]=ms(i[d],n[v]),d++,v++;else if(l[f]===r[m])a[m]=ms(i[f],n[m]),f--,m--;else if(l[d]===r[m])a[m]=ms(i[d],n[m]),go(e,a[m+1],i[d]),d++,m--;else if(l[f]===r[v])a[v]=ms(i[f],n[v]),go(e,i[d],i[f]),f--,v++;else if(u===void 0&&(u=Bl(r,v,m),c=Bl(l,d,f)),u.has(l[d]))if(u.has(l[f])){const _=c.get(r[v]),z=_!==void 0?i[_]:null;if(z===null){const D=go(e,i[d]);ms(D,n[v]),a[v]=D}else a[v]=ms(z,n[v]),go(e,i[d],z),i[_]=null;v++}else hn(i[f]),f--;else hn(i[d]),d++;for(;v<=m;){const _=go(e,a[m+1]);ms(_,n[v]),a[v++]=_}for(;d<=f;){const _=i[d++];_!==null&&hn(_)}return this.ut=r,((_,z=hf)=>{_._$AH=z})(e,a),Mt}});var bo=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let _s=class extends ie{constructor(){super(...arguments),this.description="",this.selected=!1,this.disabled=!1,this._initialized=!1,this._handleSlotChange=()=>{this._initialized&&this.dispatchEvent(new Event("vsc-option-state-change",{bubbles:!0}))}}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._initialized=!0})}willUpdate(e){this._initialized&&(e.has("description")||e.has("value")||e.has("selected")||e.has("disabled"))&&this.dispatchEvent(new Event("vsc-option-state-change",{bubbles:!0}))}render(){return E`<slot @slotchange=${this._handleSlotChange}></slot>`}};_s.styles=se,bo([g({type:String})],_s.prototype,"value",void 0),bo([g({type:String})],_s.prototype,"description",void 0),bo([g({type:Boolean,reflect:!0})],_s.prototype,"selected",void 0),bo([g({type:Boolean,reflect:!0})],_s.prototype,"disabled",void 0),_s=bo([te("vscode-option")],_s);const ff=(e,t,s)=>{const o=[];return e.forEach(i=>{let n;switch(s){case"startsWithPerTerm":n=((r,l)=>{const a={match:!1,ranges:[]},u=r.toLowerCase(),c=l.toLowerCase(),d=u.split(" ");let f=0;return d.forEach((v,m)=>{if(m>0&&(f+=d[m-1].length+1),a.match)return;const _=v.indexOf(c),z=c.length;_===0&&(a.match=!0,a.ranges.push([f+_,Math.min(f+_+z,r.length)]))}),a})(i.label,t);break;case"startsWith":n=((r,l)=>{const a={match:!1,ranges:[]};return r.toLowerCase().indexOf(l.toLowerCase())===0&&(a.match=!0,a.ranges=[[0,l.length]]),a})(i.label,t);break;case"contains":n=((r,l)=>{const a={match:!1,ranges:[]},u=r.toLowerCase().indexOf(l.toLowerCase());return u>-1&&(a.match=!0,a.ranges=[[u,u+l.length]]),a})(i.label,t);break;default:n=((r,l)=>{const a={match:!1,ranges:[]};let u=0,c=0;const d=l.length-1,f=r.toLowerCase(),v=l.toLowerCase();for(let m=0;m<=d;m++){if(c=f.indexOf(v[m],u),c===-1)return{match:!1,ranges:[]};a.match=!0,a.ranges.push([c,c+1]),u=c+1}return a})(i.label,t)}n.match&&o.push({...i,ranges:n.ranges})}),o},ii=e=>{const t=[];return e===" "?(t.push(E`&nbsp;`),t):(e.indexOf(" ")===0&&t.push(E`&nbsp;`),t.push(E`${e.trimStart().trimEnd()}`),e.lastIndexOf(" ")===e.length-1&&t.push(E`&nbsp;`),t)};function Ic(e,t){let s=0;if(t<0||!e[t]||!e[t+1])return s;for(let o=t+1;o<e.length;o++)if(!e[o].disabled){s=o;break}return s}function Ac(e,t){let s=0;if(t<0||!e[t]||!e[t-1])return s;for(let o=t-1;o>=0;o--)if(!e[o].disabled){s=o;break}return s}var ye=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};const Hs=22;class ve extends ie{set disabled(t){this._disabled=t,this.ariaDisabled=t?"true":"false",t===!0?(this._originalTabIndex=this.tabIndex,this.tabIndex=-1):(this.tabIndex=this._originalTabIndex??0,this._originalTabIndex=void 0),this.requestUpdate()}get disabled(){return this._disabled}set filter(t){["contains","fuzzy","startsWith","startsWithPerTerm"].includes(t)?this._filter=t:(this._filter="fuzzy",console.warn(`[VSCode Webview Elements] Invalid filter: "${t}", fallback to default. Valid values are: "contains", "fuzzy", "startsWith", "startsWithPerm".`,this))}get filter(){return this._filter}set options(t){this._options=t.map((s,o)=>({...s,index:o}))}get options(){return this._options.map(({label:t,value:s,description:o,selected:i,disabled:n})=>({label:t,value:s,description:o,selected:i,disabled:n}))}constructor(){super(),this.ariaExpanded="false",this.creatable=!1,this.combobox=!1,this.invalid=!1,this.focused=!1,this.open=!1,this.position="below",this.tabIndex=0,this._firstUpdateCompleted=!1,this._activeIndex=-1,this._currentDescription="",this._filter="fuzzy",this._filterPattern="",this._selectedIndex=-1,this._selectedIndexes=[],this._options=[],this._value="",this._values=[],this._listScrollTop=0,this._isPlaceholderOptionActive=!1,this._isBeingFiltered=!1,this._multiple=!1,this._valueOptionIndexMap={},this._isHoverForbidden=!1,this._disabled=!1,this._originalTabIndex=void 0,this._onClickOutside=t=>{t.composedPath().findIndex(s=>s===this)===-1&&(this._toggleDropdown(!1),window.removeEventListener("click",this._onClickOutside))},this._onMouseMove=()=>{this._isHoverForbidden=!1,window.removeEventListener("mousemove",this._onMouseMove)},this._onComponentKeyDown=t=>{[" ","ArrowUp","ArrowDown","Escape"].includes(t.key)&&(t.stopPropagation(),t.preventDefault()),t.key==="Enter"&&this._onEnterKeyDown(t),t.key===" "&&this._onSpaceKeyDown(),t.key==="Escape"&&this._toggleDropdown(!1),t.key==="ArrowUp"&&this._onArrowUpKeyDown(),t.key==="ArrowDown"&&this._onArrowDownKeyDown()},this._onComponentFocus=()=>{this.focused=!0},this._onComponentBlur=()=>{this.focused=!1},this.addEventListener("vsc-option-state-change",t=>{t.stopPropagation(),this._setStateFromSlottedElements(),this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._onComponentKeyDown),this.addEventListener("focus",this._onComponentFocus),this.addEventListener("blur",this._onComponentBlur)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onComponentKeyDown),this.removeEventListener("focus",this._onComponentFocus),this.removeEventListener("blur",this._onComponentBlur)}firstUpdated(t){this._firstUpdateCompleted=!0}willUpdate(t){t.has("required")&&this._firstUpdateCompleted&&this._manageRequired()}get _filteredOptions(){return this.combobox&&this._filterPattern!==""?ff(this._options,this._filterPattern,this._filter):this._options}get _currentOptions(){return this.combobox?this._filteredOptions:this._options}get _isSuggestedOptionVisible(){if(!this.combobox||!this.creatable)return!1;const t=this._valueOptionIndexMap[this._filterPattern]!==void 0,s=this._filterPattern.length>0;return!t&&s}_manageRequired(){}_setStateFromSlottedElements(){const t=[];let s=0;const o=this._assignedOptions??[],i=[],n=[];this._valueOptionIndexMap={},o.forEach((r,l)=>{const{innerText:a,description:u,disabled:c}=r,d=typeof r.value=="string"?r.value:a.trim(),f=r.selected??!1,v={label:a.trim(),value:d,description:u,selected:f,index:s,disabled:c};s=t.push(v),f&&!this._multiple&&(this._activeIndex=l),f&&(i.push(t.length-1),n.push(d)),this._valueOptionIndexMap[v.value]=v.index}),this._options=t,i.length>0&&(this._selectedIndex=i[0],this._selectedIndexes=i,this._value=n[0],this._values=n),this._multiple||this.combobox||i.length!==0||(this._selectedIndex=this._options.length>0?0:-1)}async _toggleDropdown(t){this.open=t,this.ariaExpanded=String(t),t&&!this._multiple&&(this._activeIndex=this._selectedIndex),!t||this._multiple||this.combobox||(this._activeIndex=this._selectedIndex,this._activeIndex>9&&(await this.updateComplete,this._listElement.scrollTop=Math.floor(this._activeIndex*Hs))),t?window.addEventListener("click",this._onClickOutside):window.removeEventListener("click",this._onClickOutside)}_createSuggestedOption(){const t=this._options.length,s=document.createElement("vscode-option");return s.value=this._filterPattern,Cc(this._filterPattern,s),this.appendChild(s),t}_dispatchChangeEvent(){this._multiple?this.dispatchEvent(new CustomEvent("vsc-change",{detail:{selectedIndexes:this._selectedIndexes,value:this._values}})):this.dispatchEvent(new CustomEvent("vsc-change",{detail:{selectedIndex:this._selectedIndex,value:this._value}})),this.dispatchEvent(new Event("change")),this.dispatchEvent(new Event("input"))}async _createAndSelectSuggestedOption(){}_onFaceClick(){this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=0)}_toggleComboboxDropdown(){this._filterPattern="",this._toggleDropdown(!this.open),this._multiple&&(this._activeIndex=-1)}_onComboboxButtonClick(){this._toggleComboboxDropdown()}_onComboboxButtonKeyDown(t){t.key==="Enter"&&this._toggleComboboxDropdown()}_onOptionMouseOver(t){if(this._isHoverForbidden)return;const s=t.target;s.matches(".option")&&(s.matches(".placeholder")?(this._isPlaceholderOptionActive=!0,this._activeIndex=-1):(this._isPlaceholderOptionActive=!1,this._activeIndex=Number(this.combobox?s.dataset.filteredIndex:s.dataset.index)))}_onPlaceholderOptionMouseOut(){this._isPlaceholderOptionActive=!1}_onNoOptionsClick(t){t.stopPropagation()}_onEnterKeyDown(t){if(this._isBeingFiltered=!1,t!=null&&t.composedPath&&t.composedPath().find(i=>!!i.matches&&i.matches("vscode-button.button-accept")))return;const s=this.combobox?this._filteredOptions:this._options,o=!this.open;this._toggleDropdown(o),this._multiple||o||this._selectedIndex===this._activeIndex||(this._selectedIndex=this._activeIndex>-1?s[this._activeIndex].index:-1,this._value=this._selectedIndex>-1?this._options[this._selectedIndex].value:"",this._dispatchChangeEvent()),this.combobox&&(this._isPlaceholderOptionActive?this._createAndSelectSuggestedOption():(this._multiple||o||(this._selectedIndex=this._activeIndex>-1?this._filteredOptions[this._activeIndex].index:-1),!this._multiple&&o&&this.updateComplete.then(()=>{this._scrollActiveElementToTop()}))),this._multiple&&o&&(this._activeIndex=0)}_onSpaceKeyDown(){if(this.open){if(this.open&&this._multiple&&this._activeIndex>-1){const t=this.combobox?this._filteredOptions:this._options,s=t[this._activeIndex],o=[];this._options[s.index].selected=!s.selected,t.forEach(({index:i})=>{const{selected:n}=this._options[i];n&&o.push(i)}),this._selectedIndexes=o}}else this._toggleDropdown(!0)}_scrollActiveElementToTop(){this._listElement.scrollTop=Math.floor(this._activeIndex*Hs)}async _adjustOptionListScrollPos(t,s){let o=this.combobox?this._filteredOptions.length:this._options.length;if(this._isSuggestedOptionVisible&&(o+=1),o<=10)return;this._isHoverForbidden=!0,window.addEventListener("mousemove",this._onMouseMove);const i=this._listElement.scrollTop,n=s*Hs,r=n>=i&&n<=i+220-Hs;t==="down"&&(r||(this._listElement.scrollTop=s*Hs-198)),t==="up"&&(r||(this._listElement.scrollTop=Math.floor(this._activeIndex*Hs)))}_onArrowUpKeyDown(){if(this.open){if(this._activeIndex<=0&&(!this.combobox||!this.creatable))return;if(this._isPlaceholderOptionActive){const t=this._currentOptions.length-1;this._activeIndex=t,this._isPlaceholderOptionActive=!1}else{const t=Ac(this.combobox?this._filteredOptions:this._options,this._activeIndex);t>-1&&(this._activeIndex=t,this._adjustOptionListScrollPos("up",t))}}}_onArrowDownKeyDown(){let t=this.combobox?this._filteredOptions.length:this._options.length;const s=this.combobox?this._filteredOptions:this._options,o=this._isSuggestedOptionVisible;if(o&&(t+=1),this.open){if(this._isPlaceholderOptionActive&&this._activeIndex===-1)return;if(o&&this._activeIndex===t-2)this._isPlaceholderOptionActive=!0,this._adjustOptionListScrollPos("down",t-1),this._activeIndex=-1;else if(this._activeIndex<t-1){const i=Ic(s,this._activeIndex);i>-1&&(this._activeIndex=i,this._adjustOptionListScrollPos("down",i))}}}_onSlotChange(){this._setStateFromSlottedElements(),this.requestUpdate()}_onComboboxInputFocus(t){t.target.select(),this._isBeingFiltered=!1,this._filterPattern=""}_onComboboxInputBlur(){this._isBeingFiltered=!1}_onComboboxInputInput(t){this._isBeingFiltered=!0,this._filterPattern=t.target.value,this._activeIndex=-1,this._toggleDropdown(!0)}_onComboboxInputClick(){this._isBeingFiltered=this._filterPattern!=="",this._toggleDropdown(!0)}_onOptionClick(t){this._isBeingFiltered=!1}_renderOptions(){const t=this.combobox?this._filteredOptions:this._options;return E`
      <ul
        class="options"
        @click=${this._onOptionClick}
        @mouseover=${this._onOptionMouseOver}
      >
        ${pf(t,s=>s.index,(s,o)=>{var l;const i={active:o===this._activeIndex&&!s.disabled,disabled:s.disabled,option:!0,selected:s.selected},n={"checkbox-icon":!0,checked:s.selected},r=(l=s.ranges)!=null&&l.length?((a,u)=>{const c=[],d=u.length;return d<1?E`${a}`:(u.forEach((f,v)=>{const m=a.substring(f[0],f[1]);v===0&&f[0]!==0&&c.push(...ii(a.substring(0,u[0][0]))),v>0&&v<d&&f[0]-u[v-1][1]!=0&&c.push(...ii(a.substring(u[v-1][1],f[0]))),c.push(E`<b>${ii(m)}</b>`),v===d-1&&f[1]<a.length&&c.push(...ii(a.substring(f[1],a.length)))}),c)})(s.label,s.ranges??[]):s.label;return E`
              <li
                class=${pe(i)}
                data-index=${s.index}
                data-filtered-index=${o}
              >
                ${this._multiple?E`<span class=${pe(n)}></span
                      ><span class="option-label">${r}</span>`:r}
              </li>
            `})}
        ${this._renderPlaceholderOption(t.length<1)}
      </ul>
    `}_renderPlaceholderOption(t){return this.combobox?this._valueOptionIndexMap[this._filterPattern]?U:this.creatable&&this._filterPattern.length>0?E`<li
        class=${pe({option:!0,placeholder:!0,active:this._isPlaceholderOptionActive})}
        @mouseout=${this._onPlaceholderOptionMouseOut}
      >
        Add "${this._filterPattern}"
      </li>`:t?E`<li class="no-options" @click=${this._onNoOptionsClick}>
            No options
          </li>`:U:U}_renderDescription(){if(!this._options[this._activeIndex])return U;const{description:t}=this._options[this._activeIndex];return t?E`<div class="description">${t}</div>`:U}_renderSelectFace(){return E`${U}`}_renderMultiSelectLabel(){switch(this._selectedIndexes.length){case 0:return E`<span class="select-face-badge no-item"
          >No items selected</span
        >`;case 1:return E`<span class="select-face-badge">1 item selected</span>`;default:return E`<span class="select-face-badge"
          >${this._selectedIndexes.length} items selected</span
        >`}}_renderComboboxFace(){var s;let t="";return t=this._isBeingFiltered?this._filterPattern:this._selectedIndex>-1?((s=this._options[this._selectedIndex])==null?void 0:s.label)??"":"",E`
      <div class="combobox-face face">
        ${this._multiple?this._renderMultiSelectLabel():U}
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
          ${vr}
        </button>
      </div>
    `}_renderDropdownControls(){return E`${U}`}_renderDropdown(){const t=pe({dropdown:!0,multiple:this._multiple});return E`
      <div class=${t}>
        ${this.position==="above"?this._renderDescription():U}
        ${this._renderOptions()} ${this._renderDropdownControls()}
        ${this.position==="below"?this._renderDescription():U}
      </div>
    `}render(){return E`
      <slot class="main-slot" @slotchange=${this._onSlotChange}></slot>
      ${this.combobox?this._renderComboboxFace():this._renderSelectFace()}
      ${this.open?this._renderDropdown():U}
    `}}ye([g({type:String,reflect:!0,attribute:"aria-expanded"})],ve.prototype,"ariaExpanded",void 0),ye([g({type:Boolean,reflect:!0})],ve.prototype,"creatable",void 0),ye([g({type:Boolean,reflect:!0})],ve.prototype,"combobox",void 0),ye([g({type:Boolean,reflect:!0})],ve.prototype,"disabled",null),ye([g({type:Boolean,reflect:!0})],ve.prototype,"invalid",void 0),ye([g()],ve.prototype,"filter",null),ye([g({type:Boolean,reflect:!0})],ve.prototype,"focused",void 0),ye([g({type:Boolean,reflect:!0})],ve.prototype,"open",void 0),ye([g({type:Array})],ve.prototype,"options",null),ye([g({reflect:!0})],ve.prototype,"position",void 0),ye([g({type:Number,attribute:!0,reflect:!0})],ve.prototype,"tabIndex",void 0),ye([kt({flatten:!0,selector:"vscode-option"})],ve.prototype,"_assignedOptions",void 0),ye([Q()],ve.prototype,"_activeIndex",void 0),ye([Q()],ve.prototype,"_currentDescription",void 0),ye([Q()],ve.prototype,"_filter",void 0),ye([Q()],ve.prototype,"_filteredOptions",null),ye([Q()],ve.prototype,"_filterPattern",void 0),ye([Q()],ve.prototype,"_selectedIndex",void 0),ye([Q()],ve.prototype,"_selectedIndexes",void 0),ye([Q()],ve.prototype,"_options",void 0),ye([Q()],ve.prototype,"_value",void 0),ye([Q()],ve.prototype,"_values",void 0),ye([Q()],ve.prototype,"_listScrollTop",void 0),ye([Q()],ve.prototype,"_isPlaceholderOptionActive",void 0),ye([Q()],ve.prototype,"_isBeingFiltered",void 0),ye([Ue(".options")],ve.prototype,"_listElement",void 0);var Pc=[se,Z`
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
  `],ys=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let bt=class extends ve{set selectedIndexes(e){const t=[];e.forEach(s=>{this._options[s]!==void 0&&(t.includes(s)||(this._options[s].selected=!0,t.push(s)))}),this._selectedIndexes=t}get selectedIndexes(){return this._selectedIndexes}set value(e){const t=Array.isArray(e)?e.map(s=>String(s)):[String(e)];this._values=[],this._selectedIndexes.forEach(s=>{this._options[s].selected=!1}),this._selectedIndexes=[],t.forEach(s=>{typeof this._valueOptionIndexMap[s]=="number"&&(this._selectedIndexes.push(this._valueOptionIndexMap[s]),this._options[this._valueOptionIndexMap[s]].selected=!0,this._values.push(s))}),this._selectedIndexes.length>0?this._requestedValueToSetLater=[]:this._requestedValueToSetLater=Array.isArray(e)?e:[e],this._setFormValue(),this._manageRequired()}get value(){return this._values}get form(){return this._internals.form}get type(){return"select-multiple"}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}constructor(){super(),this.defaultValue=[],this.required=!1,this.name=void 0,this._requestedValueToSetLater=[],this._onOptionClick=e=>{const t=e.composedPath().find(o=>"matches"in o&&o.matches("li.option"));if(!t)return;if(t.classList.contains("placeholder"))return void this._createAndSelectSuggestedOption();const s=Number(t.dataset.index);if(this._options[s]){if(this._options[s].disabled)return;this._options[s].selected=!this._options[s].selected}this._selectedIndexes=[],this._values=[],this._options.forEach(o=>{o.selected&&(this._selectedIndexes.push(o.index),this._values.push(o.value))}),this._setFormValue(),this._manageRequired(),this._dispatchChangeEvent()},this._multiple=!0,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._setDefaultValue(),this._manageRequired()})}formResetCallback(){this.updateComplete.then(()=>{this.value=this.defaultValue})}formStateRestoreCallback(e,t){const s=Array.from(e.entries()).map(o=>String(o[1]));this.updateComplete.then(()=>{this.value=s})}_setDefaultValue(){if(Array.isArray(this.defaultValue)&&this.defaultValue.length>0){const e=this.defaultValue.map(t=>String(t));this.value=e}}_manageRequired(){const{value:e}=this;e.length===0&&this.required?this._internals.setValidity({valueMissing:!0},"Please select an item in the list.",this._faceElement):this._internals.setValidity({})}_setFormValue(){const e=new FormData;this._values.forEach(t=>{e.append(this.name??"",t)}),this._internals.setFormValue(e)}async _createAndSelectSuggestedOption(){var s;super._createAndSelectSuggestedOption();const e=this._createSuggestedOption();await this.updateComplete,this.selectedIndexes=[...this.selectedIndexes,e],this._dispatchChangeEvent();const t=new CustomEvent("vsc-multi-select-create-option",{detail:{value:((s=this._options[e])==null?void 0:s.value)??""}});this.dispatchEvent(t),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){super._onSlotChange(),this._requestedValueToSetLater.length>0&&this.options.forEach((e,t)=>{this._requestedValueToSetLater.includes(e.value)&&(this._selectedIndexes.push(t),this._values.push(e.value),this._options[t].selected=!0,this._requestedValueToSetLater=this._requestedValueToSetLater.filter(s=>s!==e.value))})}_onMultiAcceptClick(){this._toggleDropdown(!1)}_onMultiDeselectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!1})),this._manageRequired(),this._dispatchChangeEvent()}_onMultiSelectAllClick(){this._selectedIndexes=[],this._values=[],this._options=this._options.map(e=>({...e,selected:!0})),this._options.forEach((e,t)=>{this._selectedIndexes.push(t),this._values.push(e.value),this._dispatchChangeEvent()}),this._setFormValue(),this._manageRequired()}_renderLabel(){switch(this._selectedIndexes.length){case 0:return E`<span class="select-face-badge no-item"
          >No items selected</span
        >`;case 1:return E`<span class="select-face-badge">1 item selected</span>`;default:return E`<span class="select-face-badge"
          >${this._selectedIndexes.length} items selected</span
        >`}}_renderSelectFace(){return E`
      <div
        class="select-face face multiselect"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        ${this._renderLabel()} ${vr}
      </div>
    `}_renderDropdownControls(){return this._filteredOptions.length>0?E`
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
        `:E`${U}`}};bt.styles=Pc,bt.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},bt.formAssociated=!0,ys([g({type:Array,attribute:"default-value"})],bt.prototype,"defaultValue",void 0),ys([g({type:Boolean,reflect:!0})],bt.prototype,"required",void 0),ys([g({reflect:!0})],bt.prototype,"name",void 0),ys([g({type:Array,attribute:!1})],bt.prototype,"selectedIndexes",null),ys([g({type:Array})],bt.prototype,"value",null),ys([Ue(".face")],bt.prototype,"_faceElement",void 0),bt=ys([te("vscode-multi-select")],bt);const vf=[se,Z`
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
  `];var ni=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Ns=class extends ie{constructor(){super(...arguments),this.ariaLabel="Loading",this.ariaLive="assertive",this.role="alert"}render(){return E`<svg class="progress" part="progress" viewBox="0 0 16 16">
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
    </svg>`}};Ns.styles=vf,ni([g({reflect:!0,attribute:"aria-label"})],Ns.prototype,"ariaLabel",void 0),ni([g({reflect:!0,attribute:"aria-live"})],Ns.prototype,"ariaLive",void 0),ni([g({reflect:!0})],Ns.prototype,"role",void 0),Ns=ni([te("vscode-progress-ring")],Ns);const gf=[se,Sc,Z`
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
  `];var ot=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let De=class extends Ec(fr){constructor(){super(),this.autofocus=!1,this.checked=!1,this.defaultChecked=!1,this.invalid=!1,this.name="",this.value="",this.disabled=!1,this.required=!1,this.role="radio",this.tabIndex=0,this._slottedText="",this.type="radio",this._handleClick=()=>{this.disabled||this.checked||(this._checkButton(),this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event("change",{bubbles:!0})))},this._handleKeyDown=e=>{var t;this.disabled||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),e.key!==" "||this.checked||(this.checked=!0,this._handleValueChange(),this._dispatchCustomEvent(),this.dispatchEvent(new Event("change",{bubbles:!0}))),e.key==="Enter"&&((t=this._internals.form)==null||t.requestSubmit()))},this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleKeyDown),this.addEventListener("click",this._handleClick),this._handleValueChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown),this.removeEventListener("click",this._handleClick)}update(e){super.update(e),e.has("checked")&&this._handleValueChange(),e.has("required")&&this._handleValueChange()}get form(){return this._internals.form}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}formResetCallback(){this._getRadios().forEach(e=>{e.checked=e.defaultChecked}),this.updateComplete.then(()=>{this._handleValueChange()})}formStateRestoreCallback(e,t){this.value===e&&e!==""&&(this.checked=!0)}_dispatchCustomEvent(){this.dispatchEvent(new CustomEvent("vsc-change",{detail:{checked:this.checked,label:this.label,value:this.value},bubbles:!0,composed:!0}))}_getRadios(){const e=this.getRootNode({composed:!0});if(!e)return[];const t=e.querySelectorAll(`vscode-radio[name="${this.name}"]`);return Array.from(t)}_uncheckOthers(e){e.forEach(t=>{t!==this&&(t.checked=!1)})}_checkButton(){const e=this._getRadios();this.checked=!0,e.forEach(t=>{t!==this&&(t.checked=!1)})}setComponentValidity(e){e?this._internals.setValidity({}):this._internals.setValidity({valueMissing:!0},"Please select one of these options.",this._inputEl)}_setGroupValidity(e,t){this.updateComplete.then(()=>{e.forEach(s=>{s.setComponentValidity(t)})})}_setActualFormValue(){let e="";e=this.checked?this.value?this.value:"on":null,this._internals.setFormValue(e)}_handleValueChange(){const e=this._getRadios(),t=e.some(s=>s.required);if(this._setActualFormValue(),this.checked)this._uncheckOthers(e),this._setGroupValidity(e,!0);else{const s=!!e.find(i=>i.checked),o=t&&!s;this._setGroupValidity(e,!o)}}render(){const e=pe({icon:!0,checked:this.checked}),t=pe({"label-inner":!0,"is-slot-empty":this._slottedText===""});return E`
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
    `}};De.styles=gf,De.formAssociated=!0,De.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},ot([g({type:Boolean,reflect:!0})],De.prototype,"autofocus",void 0),ot([g({type:Boolean,reflect:!0})],De.prototype,"checked",void 0),ot([g({type:Boolean,reflect:!0,attribute:"default-checked"})],De.prototype,"defaultChecked",void 0),ot([g({type:Boolean,reflect:!0})],De.prototype,"invalid",void 0),ot([g({reflect:!0})],De.prototype,"name",void 0),ot([g()],De.prototype,"value",void 0),ot([g({type:Boolean,reflect:!0})],De.prototype,"disabled",void 0),ot([g({type:Boolean,reflect:!0})],De.prototype,"required",void 0),ot([g({reflect:!0})],De.prototype,"role",void 0),ot([g({type:Number,reflect:!0})],De.prototype,"tabIndex",void 0),ot([Q()],De.prototype,"_slottedText",void 0),ot([Ue("#input")],De.prototype,"_inputEl",void 0),ot([g()],De.prototype,"type",void 0),De=ot([te("vscode-radio")],De);var os=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let ft=class extends ve{set selectedIndex(e){this._selectedIndex=e,this._options[e]?(this._activeIndex=e,this._value=this._options[e].value,this._internals.setFormValue(this._value),this._manageRequired()):(this._value="",this._internals.setFormValue(""),this._manageRequired())}get selectedIndex(){return this._selectedIndex}set value(e){this._options[this._selectedIndex]&&(this._options[this._selectedIndex].selected=!1),this._selectedIndex=this._options.findIndex(t=>t.value===e),this._selectedIndex>-1?(this._options[this._selectedIndex].selected=!0,this._value=e,this._requestedValueToSetLater=""):(this._value="",this._requestedValueToSetLater=e),this._internals.setFormValue(this._value),this._manageRequired()}get value(){var e;return this._options[this._selectedIndex]?((e=this._options[this._selectedIndex])==null?void 0:e.value)??"":""}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get willValidate(){return this._internals.willValidate}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}updateInputValue(){if(!this.combobox)return;const e=this.renderRoot.querySelector(".combobox-input");e&&(e.value=this._options[this._selectedIndex]?this._options[this._selectedIndex].label:"")}constructor(){super(),this.defaultValue="",this.role="listbox",this.name=void 0,this.required=!1,this._requestedValueToSetLater="",this._multiple=!1,this._internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this._manageRequired()})}formResetCallback(){this.value=this.defaultValue}formStateRestoreCallback(e,t){this.updateComplete.then(()=>{this.value=e})}get type(){return"select-one"}get form(){return this._internals.form}async _createAndSelectSuggestedOption(){var s;const e=this._createSuggestedOption();await this.updateComplete,this.selectedIndex=e,this._dispatchChangeEvent();const t=new CustomEvent("vsc-single-select-create-option",{detail:{value:((s=this._options[e])==null?void 0:s.value)??""}});this.dispatchEvent(t),this._toggleDropdown(!1),this._isPlaceholderOptionActive=!1}_onSlotChange(){if(super._onSlotChange(),this._requestedValueToSetLater){const e=this._options.findIndex(t=>t.value===this._requestedValueToSetLater);e>0&&(this._selectedIndex=e,this._requestedValueToSetLater="")}this._selectedIndex>-1&&this._options.length>0?(this._internals.setFormValue(this._options[this._selectedIndex].value),this._manageRequired()):(this._internals.setFormValue(null),this._manageRequired())}_onArrowUpKeyDown(){if(super._onArrowUpKeyDown(),this.open||this._selectedIndex<=0)return;const e=Ac(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern="",this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:"",this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onArrowDownKeyDown(){if(super._onArrowDownKeyDown(),this.open||this._selectedIndex>=this._options.length-1)return;const e=Ic(this.combobox?this._filteredOptions:this._options,this._activeIndex);this._filterPattern="",this._selectedIndex=e,this._activeIndex=e,this._value=e>-1?this._options[e].value:"",this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()}_onEnterKeyDown(e){super._onEnterKeyDown(e),this.updateInputValue(),this._internals.setFormValue(this._value),this._manageRequired()}_onOptionClick(e){super._onOptionClick(e);const t=e.composedPath().find(s=>{if("matches"in s)return s.matches("li.option")});!t||t.matches(".disabled")||(t.classList.contains("placeholder")?this.creatable&&this._createAndSelectSuggestedOption():(this._selectedIndex=Number(t.dataset.index),this._value=this._options[this._selectedIndex].value,this._toggleDropdown(!1),this._internals.setFormValue(this._value),this._manageRequired(),this._dispatchChangeEvent()))}_manageRequired(){const{value:e}=this;e===""&&this.required?this._internals.setValidity({valueMissing:!0},"Please select an item in the list.",this._face):this._internals.setValidity({})}_renderSelectFace(){var t;const e=((t=this._options[this._selectedIndex])==null?void 0:t.label)??"";return E`
      <div
        class="select-face face"
        @click=${this._onFaceClick}
        tabindex=${this.tabIndex>-1?0:-1}
      >
        <span class="text">${e}</span> ${vr}
      </div>
    `}};ft.styles=Pc,ft.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0},ft.formAssociated=!0,os([g({attribute:"default-value"})],ft.prototype,"defaultValue",void 0),os([g({type:String,attribute:!0,reflect:!0})],ft.prototype,"role",void 0),os([g({reflect:!0})],ft.prototype,"name",void 0),os([g({type:Number,attribute:"selected-index"})],ft.prototype,"selectedIndex",null),os([g({type:String})],ft.prototype,"value",null),os([g({type:Boolean,reflect:!0})],ft.prototype,"required",void 0),os([Ue(".face")],ft.prototype,"_face",void 0),ft=os([te("vscode-single-select")],ft);const bf=[se,Z`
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
  `];var Ye=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Ve=class extends ie{constructor(){super(...arguments),this.shadow=!0,this.scrolled=!1,this._isDragging=!1,this._thumbHeight=0,this._thumbY=0,this._thumbVisible=!1,this._thumbFade=!1,this._thumbActive=!1,this._scrollThumbStartY=0,this._mouseStartY=0,this._scrollbarVisible=!0,this._scrollbarTrackZ=0,this._resizeObserverCallback=()=>{this._updateScrollbar()},this._onSlotChange=()=>{this._zIndexFix()},this._onScrollThumbMouseMoveBound=this._onScrollThumbMouseMove.bind(this),this._onScrollThumbMouseUpBound=this._onScrollThumbMouseUp.bind(this),this._onComponentMouseOverBound=this._onComponentMouseOver.bind(this),this._onComponentMouseOutBound=this._onComponentMouseOut.bind(this)}set scrollPos(e){this._scrollableContainer.scrollTop=e}get scrollPos(){return this._scrollableContainer?this._scrollableContainer.scrollTop:0}get scrollMax(){return this._scrollableContainer?this._scrollableContainer.scrollHeight:0}connectedCallback(){super.connectedCallback(),this._hostResizeObserver=new ResizeObserver(this._resizeObserverCallback),this._contentResizeObserver=new ResizeObserver(this._resizeObserverCallback),this.requestUpdate(),this.updateComplete.then(()=>{this._scrollableContainer.addEventListener("scroll",this._onScrollableContainerScroll.bind(this)),this._hostResizeObserver.observe(this),this._contentResizeObserver.observe(this._contentElement)}),this.addEventListener("mouseover",this._onComponentMouseOverBound),this.addEventListener("mouseout",this._onComponentMouseOutBound)}disconnectedCallback(){super.disconnectedCallback(),this._hostResizeObserver.unobserve(this),this._hostResizeObserver.disconnect(),this._contentResizeObserver.unobserve(this._contentElement),this._contentResizeObserver.disconnect(),this.removeEventListener("mouseover",this._onComponentMouseOverBound),this.removeEventListener("mouseout",this._onComponentMouseOutBound)}_updateScrollbar(){const e=this.getBoundingClientRect(),t=this._contentElement.getBoundingClientRect();e.height>=t.height?this._scrollbarVisible=!1:(this._scrollbarVisible=!0,this._thumbHeight=e.height*(e.height/t.height)),this.requestUpdate()}_zIndexFix(){let e=0;this._assignedElements.forEach(t=>{if("style"in t){const s=window.getComputedStyle(t).zIndex;/([0-9-])+/g.test(s)&&(e=Number(s)>e?Number(s):e)}}),this._scrollbarTrackZ=e+1,this.requestUpdate()}_onScrollThumbMouseDown(e){const t=this.getBoundingClientRect(),s=this._scrollThumbElement.getBoundingClientRect();this._mouseStartY=e.screenY,this._scrollThumbStartY=s.top-t.top,this._isDragging=!0,this._thumbActive=!0,document.addEventListener("mousemove",this._onScrollThumbMouseMoveBound),document.addEventListener("mouseup",this._onScrollThumbMouseUpBound)}_onScrollThumbMouseMove(e){const t=this._scrollThumbStartY+(e.screenY-this._mouseStartY);let s=0;const o=this.getBoundingClientRect().height,i=this._scrollThumbElement.getBoundingClientRect().height,n=this._contentElement.getBoundingClientRect().height;s=t<0?0:t>o-i?o-i:t,this._thumbY=s,this._scrollableContainer.scrollTop=s/(o-i)*(n-o)}_onScrollThumbMouseUp(e){this._isDragging=!1,this._thumbActive=!1;const t=this.getBoundingClientRect(),{x:s,y:o,width:i,height:n}=t,{pageX:r,pageY:l}=e;(r>s+i||r<s||l>o+n||l<o)&&(this._thumbFade=!0,this._thumbVisible=!1),document.removeEventListener("mousemove",this._onScrollThumbMouseMoveBound),document.removeEventListener("mouseup",this._onScrollThumbMouseUpBound)}_onScrollableContainerScroll(){const e=this._scrollableContainer.scrollTop;this.scrolled=e>0;const t=this.getBoundingClientRect().height,s=this._scrollThumbElement.getBoundingClientRect().height,o=e/(this._contentElement.getBoundingClientRect().height-t);this._thumbY=o*(t-s)}_onComponentMouseOver(){this._thumbVisible=!0,this._thumbFade=!1}_onComponentMouseOut(){this._thumbActive||(this._thumbVisible=!1,this._thumbFade=!0)}render(){return E`
      <div
        class="scrollable-container"
        .style=${et({userSelect:this._isDragging?"none":"auto"})}
      >
        <div
          class=${pe({shadow:!0,visible:this.scrolled})}
          .style=${et({zIndex:String(this._scrollbarTrackZ)})}
        ></div>
        ${this._isDragging?E`<div class="prevent-interaction"></div>`:U}
        <div
          class=${pe({"scrollbar-track":!0,hidden:!this._scrollbarVisible})}
        >
          <div
            class=${pe({"scrollbar-thumb":!0,visible:this._thumbVisible,fade:this._thumbFade,active:this._thumbActive})}
            .style=${et({height:`${this._thumbHeight}px`,top:`${this._thumbY}px`})}
            @mousedown=${this._onScrollThumbMouseDown}
          ></div>
        </div>
        <div class="content">
          <slot @slotchange=${this._onSlotChange}></slot>
        </div>
      </div>
    `}};Ve.styles=bf,Ye([g({type:Boolean,reflect:!0})],Ve.prototype,"shadow",void 0),Ye([g({type:Boolean,reflect:!0})],Ve.prototype,"scrolled",void 0),Ye([g({type:Number,attribute:"scroll-pos"})],Ve.prototype,"scrollPos",null),Ye([g({type:Number,attribute:"scroll-max"})],Ve.prototype,"scrollMax",null),Ye([Q()],Ve.prototype,"_isDragging",void 0),Ye([Q()],Ve.prototype,"_thumbHeight",void 0),Ye([Q()],Ve.prototype,"_thumbY",void 0),Ye([Q()],Ve.prototype,"_thumbVisible",void 0),Ye([Q()],Ve.prototype,"_thumbFade",void 0),Ye([Q()],Ve.prototype,"_thumbActive",void 0),Ye([Ue(".content")],Ve.prototype,"_contentElement",void 0),Ye([Ue(".scrollbar-thumb",!0)],Ve.prototype,"_scrollThumbElement",void 0),Ye([Ue(".scrollable-container")],Ve.prototype,"_scrollableContainer",void 0),Ye([kt()],Ve.prototype,"_assignedElements",void 0),Ve=Ye([te("vscode-scrollable")],Ve);const mf=[se,Z`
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
  `];var zn,Qe=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};const ri=e=>{if(!e)return{value:0,unit:"pixel"};let t,s;return e.endsWith("%")?(t="percent",s=+e.substring(0,e.length-1)):e.endsWith("px")?(t="pixel",s=+e.substring(0,e.length-2)):(t="pixel",s=+e),{unit:t,value:isNaN(s)?0:s}},li=(e,t)=>t===0?0:Math.min(100,e/t*100),Tl=(e,t)=>t*(e/100);let He=zn=class extends ie{set split(e){this._split!==e&&(this._split=e,this.resetHandlePosition())}get split(){return this._split}set handlePosition(e){this._rawHandlePosition=e,this._handlePositionPropChanged()}get handlePosition(){return this._rawHandlePosition}set fixedPane(e){this._fixedPane=e,this._fixedPanePropChanged()}get fixedPane(){return this._fixedPane}constructor(){super(),this._split="vertical",this.resetOnDblClick=!1,this.handleSize=4,this.initialHandlePosition="50%",this._fixedPane="none",this._handlePosition=0,this._isDragActive=!1,this._hover=!1,this._hide=!1,this._boundRect=new DOMRect,this._handleOffset=0,this._wrapperObserved=!1,this._fixedPaneSize=0,this._handleResize=e=>{const t=e[0].contentRect,{width:s,height:o}=t;this._boundRect=t;const i=this.split==="vertical"?s:o;this.fixedPane==="start"&&(this._handlePosition=this._fixedPaneSize),this.fixedPane==="end"&&(this._handlePosition=i-this._fixedPaneSize)},this._handleMouseUp=e=>{this._isDragActive=!1,e.target!==this&&(this._hover=!1,this._hide=!0),window.removeEventListener("mouseup",this._handleMouseUp),window.removeEventListener("mousemove",this._handleMouseMove);const{width:t,height:s}=this._boundRect,o=this.split==="vertical"?t:s,i=li(this._handlePosition,o);this.dispatchEvent(new CustomEvent("vsc-split-layout-change",{detail:{position:this._handlePosition,positionInPercentage:i},composed:!0}))},this._handleMouseMove=e=>{const{clientX:t,clientY:s}=e,{left:o,top:i,height:n,width:r}=this._boundRect,l=this.split==="vertical",a=l?r:n,u=l?t-o:s-i;this._handlePosition=Math.max(0,Math.min(u-this._handleOffset+this.handleSize/2,a)),this.fixedPane==="start"&&(this._fixedPaneSize=this._handlePosition),this.fixedPane==="end"&&(this._fixedPaneSize=a-this._handlePosition)},this._resizeObserver=new ResizeObserver(this._handleResize)}resetHandlePosition(){if(!this._wrapperEl)return void(this._handlePosition=0);const{width:e,height:t}=this._wrapperEl.getBoundingClientRect(),s=this.split==="vertical"?e:t,{value:o,unit:i}=ri(this.initialHandlePosition??"50%");this._handlePosition=i==="percent"?Tl(o,s):o}connectedCallback(){super.connectedCallback()}firstUpdated(e){this.fixedPane!=="none"&&(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0),this._boundRect=this._wrapperEl.getBoundingClientRect();const{value:t,unit:s}=this.handlePosition?ri(this.handlePosition):ri(this.initialHandlePosition);this._setPosition(t,s),this._initFixedPane()}_handlePositionPropChanged(){if(this.handlePosition&&this._wrapperEl){this._boundRect=this._wrapperEl.getBoundingClientRect();const{value:e,unit:t}=ri(this.handlePosition);this._setPosition(e,t)}}_fixedPanePropChanged(){this._wrapperEl&&this._initFixedPane()}_initFixedPane(){if(this.fixedPane==="none")this._wrapperObserved&&(this._resizeObserver.unobserve(this._wrapperEl),this._wrapperObserved=!1);else{const{width:e,height:t}=this._boundRect,s=this.split==="vertical"?e:t;this._fixedPaneSize=this.fixedPane==="start"?this._handlePosition:s-this._handlePosition,this._wrapperObserved||(this._resizeObserver.observe(this._wrapperEl),this._wrapperObserved=!0)}}_setPosition(e,t){const{width:s,height:o}=this._boundRect,i=this.split==="vertical"?s:o;this._handlePosition=t==="percent"?Tl(e,i):e}_handleMouseOver(){this._hover=!0,this._hide=!1}_handleMouseOut(e){e.buttons!==1&&(this._hover=!1,this._hide=!0)}_handleMouseDown(e){e.stopPropagation(),e.preventDefault(),this._boundRect=this._wrapperEl.getBoundingClientRect();const{left:t,top:s}=this._boundRect,{left:o,top:i}=this._handleEl.getBoundingClientRect(),n=e.clientX-t,r=e.clientY-s;this.split==="vertical"&&(this._handleOffset=n-(o-t)),this.split==="horizontal"&&(this._handleOffset=r-(i-s)),this._isDragActive=!0,window.addEventListener("mouseup",this._handleMouseUp),window.addEventListener("mousemove",this._handleMouseMove)}_handleDblClick(){this.resetOnDblClick&&this.resetHandlePosition()}_handleSlotChange(){[...this._nestedLayoutsAtStart,...this._nestedLayoutsAtEnd].forEach(e=>{e instanceof zn&&e.resetHandlePosition()})}render(){const{width:e,height:t}=this._boundRect,s=this.split==="vertical"?e:t,o=this.fixedPane!=="none"?`${this._handlePosition}px`:`${li(this._handlePosition,s)}%`;let i="";i=this.fixedPane==="start"?`0 0 ${this._fixedPaneSize}px`:`1 1 ${li(this._handlePosition,s)}%`;let n="";n=this.fixedPane==="end"?`0 0 ${this._fixedPaneSize}px`:`1 1 ${li(s-this._handlePosition,s)}%`;const r={left:this.split==="vertical"?o:"0",top:this.split==="vertical"?"0":o},l=this.handleSize??4;this.split==="vertical"&&(r.marginLeft=0-l/2+"px",r.width=`${l}px`),this.split==="horizontal"&&(r.height=`${l}px`,r.marginTop=0-l/2+"px");const a=pe({"handle-overlay":!0,active:this._isDragActive,"split-vertical":this.split==="vertical","split-horizontal":this.split==="horizontal"}),u=pe({handle:!0,hover:this._hover,hide:this._hide,"split-vertical":this.split==="vertical","split-horizontal":this.split==="horizontal"}),c={wrapper:!0,horizontal:this.split==="horizontal"};return E`
      <div class=${pe(c)}>
        <div class="start" .style=${et({flex:i})}>
          <slot name="start" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class="end" .style=${et({flex:n})}>
          <slot name="end" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class=${a}></div>
        <div
          class=${u}
          .style=${et(r)}
          @mouseover=${this._handleMouseOver}
          @mouseout=${this._handleMouseOut}
          @mousedown=${this._handleMouseDown}
          @dblclick=${this._handleDblClick}
        ></div>
      </div>
    `}};He.styles=mf,Qe([g({reflect:!0})],He.prototype,"split",null),Qe([g({type:Boolean,reflect:!0,attribute:"reset-on-dbl-click"})],He.prototype,"resetOnDblClick",void 0),Qe([g({type:Number,reflect:!0,attribute:"handle-size"})],He.prototype,"handleSize",void 0),Qe([g({reflect:!0,attribute:"initial-handle-position"})],He.prototype,"initialHandlePosition",void 0),Qe([g({attribute:"handle-position"})],He.prototype,"handlePosition",null),Qe([g({attribute:"fixed-pane"})],He.prototype,"fixedPane",null),Qe([Q()],He.prototype,"_handlePosition",void 0),Qe([Q()],He.prototype,"_isDragActive",void 0),Qe([Q()],He.prototype,"_hover",void 0),Qe([Q()],He.prototype,"_hide",void 0),Qe([Ue(".wrapper")],He.prototype,"_wrapperEl",void 0),Qe([Ue(".handle")],He.prototype,"_handleEl",void 0),Qe([kt({slot:"start",selector:"vscode-split-layout"})],He.prototype,"_nestedLayoutsAtStart",void 0),Qe([kt({slot:"end",selector:"vscode-split-layout"})],He.prototype,"_nestedLayoutsAtEnd",void 0),He=zn=Qe([te("vscode-split-layout")],He);const _f=[se,Z`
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
  `];var js=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let _t=class extends ie{constructor(){super(...arguments),this.active=!1,this.ariaControls="",this.panel=!1,this.role="tab",this.tabId=-1}attributeChangedCallback(e,t,s){if(super.attributeChangedCallback(e,t,s),e==="active"){const o=s!==null;this.ariaSelected=o?"true":"false",this.tabIndex=o?0:-1}}render(){return E`
      <div
        class=${pe({wrapper:!0,active:this.active,panel:this.panel})}
      >
        <div class="before"><slot name="content-before"></slot></div>
        <div class="main"><slot></slot></div>
        <div class="after"><slot name="content-after"></slot></div>
        <span
          class=${pe({"active-indicator":!0,active:this.active,panel:this.panel})}
        ></span>
      </div>
    `}};_t.styles=_f,js([g({type:Boolean,reflect:!0})],_t.prototype,"active",void 0),js([g({reflect:!0,attribute:"aria-controls"})],_t.prototype,"ariaControls",void 0),js([g({type:Boolean,reflect:!0})],_t.prototype,"panel",void 0),js([g({reflect:!0})],_t.prototype,"role",void 0),js([g({type:Number,reflect:!0,attribute:"tab-id"})],_t.prototype,"tabId",void 0),_t=js([te("vscode-tab-header")],_t);const yf=[se,Z`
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
  `];var Us=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let jt=class extends ie{constructor(){super(...arguments),this.hidden=!1,this.ariaLabelledby="",this.panel=!1,this.role="tabpanel",this.tabIndex=0}render(){return E` <slot></slot> `}};jt.styles=yf,Us([g({type:Boolean,reflect:!0})],jt.prototype,"hidden",void 0),Us([g({reflect:!0,attribute:"aria-labelledby"})],jt.prototype,"ariaLabelledby",void 0),Us([g({type:Boolean,reflect:!0})],jt.prototype,"panel",void 0),Us([g({reflect:!0})],jt.prototype,"role",void 0),Us([g({type:Number,reflect:!0})],jt.prototype,"tabIndex",void 0),jt=Us([te("vscode-tab-panel")],jt);const xf=[se,Z`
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
  `];var zl=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let ai=class extends ie{constructor(){super(...arguments),this.role="rowgroup"}render(){return E` <slot></slot> `}};ai.styles=xf,zl([g({reflect:!0})],ai.prototype,"role",void 0),ai=zl([te("vscode-table-body")],ai);const wf=[se,Z`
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
  `];var ci=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let qs=class extends ie{constructor(){super(...arguments),this.role="cell",this.columnLabel="",this.compact=!1}render(){const e=this.columnLabel?E`<div class="column-label" role="presentation">
          ${this.columnLabel}
        </div>`:U;return E`
      <div class="wrapper">
        ${e}
        <slot></slot>
      </div>
    `}};qs.styles=wf,ci([g({reflect:!0})],qs.prototype,"role",void 0),ci([g({attribute:"column-label"})],qs.prototype,"columnLabel",void 0),ci([g({type:Boolean,reflect:!0})],qs.prototype,"compact",void 0),qs=ci([te("vscode-table-cell")],qs);const kf=[se,Z`
    :host {
      background-color: var(--vscode-keybindingTable-headerBackground);
      display: table;
      table-layout: fixed;
      width: 100%;
    }
  `];var Ml=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let di=class extends ie{constructor(){super(...arguments),this.role="rowgroup"}render(){return E` <slot></slot> `}};di.styles=kf,Ml([g({reflect:!0})],di.prototype,"role",void 0),di=Ml([te("vscode-table-header")],di);const Cf=[se,Z`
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
  `];var Dl=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let ui=class extends ie{constructor(){super(...arguments),this.role="columnheader"}render(){return E`
      <div class="wrapper">
        <slot></slot>
      </div>
    `}};ui.styles=Cf,Dl([g({reflect:!0})],ui.prototype,"role",void 0),ui=Dl([te("vscode-table-header-cell")],ui);const Ef=[se,Z`
    :host {
      border-top-color: var(--vscode-editorGroup-border);
      border-top-style: solid;
      border-top-width: var(--vsc-row-border-top-width);
      display: var(--vsc-row-display);
      width: 100%;
    }
  `];var Ll=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let hi=class extends ie{constructor(){super(...arguments),this.role="row"}render(){return E` <slot></slot> `}};hi.styles=Ef,Ll([g({reflect:!0})],hi.prototype,"role",void 0),hi=Ll([te("vscode-table-row")],hi);const Fl=(e,t)=>typeof e!="number"||Number.isNaN(e)?typeof e=="string"&&/^[0-9.]+$/.test(e)?Number(e)/t*100:typeof e=="string"&&/^[0-9.]+%$/.test(e)?Number(e.substring(0,e.length-1)):typeof e=="string"&&/^[0-9.]+px$/.test(e)?Number(e.substring(0,e.length-2))/t*100:null:e/t*100,Sf=[se,Z`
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
  `];var $e=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let ke=class extends ie{constructor(){super(...arguments),this.role="table",this.resizable=!1,this.responsive=!1,this.bordered=!1,this.borderedColumns=!1,this.borderedRows=!1,this.breakpoint=300,this.minColumnWidth="50px",this.delayedResizing=!1,this.compact=!1,this.zebra=!1,this.zebraOdd=!1,this._sashPositions=[],this._isDragging=!1,this._sashHovers=[],this._columns=[],this._activeSashElementIndex=-1,this._activeSashCursorOffset=0,this._componentX=0,this._componentH=0,this._componentW=0,this._headerCells=[],this._cellsOfFirstRow=[],this._prevHeaderHeight=0,this._prevComponentHeight=0,this._componentResizeObserverCallback=()=>{this._memoizeComponentDimensions(),this._updateResizeHandlersSize(),this.responsive&&this._toggleCompactView(),this._resizeTableBody()},this._headerResizeObserverCallback=()=>{this._updateResizeHandlersSize()},this._bodyResizeObserverCallback=()=>{this._resizeTableBody()},this._onResizingMouseMove=e=>{e.stopPropagation(),this._updateActiveSashPosition(e.pageX),this.delayedResizing?this._resizeColumns(!1):this._resizeColumns(!0)},this._onResizingMouseUp=e=>{this._resizeColumns(!0),this._updateActiveSashPosition(e.pageX),this._sashHovers[this._activeSashElementIndex]=!1,this._isDragging=!1,this._activeSashElementIndex=-1,document.removeEventListener("mousemove",this._onResizingMouseMove),document.removeEventListener("mouseup",this._onResizingMouseUp)}}set columns(e){this._columns=e,this.isConnected&&this._initDefaultColumnSizes()}get columns(){return this._columns}connectedCallback(){super.connectedCallback(),this._memoizeComponentDimensions(),this._initDefaultColumnSizes()}disconnectedCallback(){var e,t,s;super.disconnectedCallback(),(e=this._componentResizeObserver)==null||e.unobserve(this),(t=this._componentResizeObserver)==null||t.disconnect(),(s=this._bodyResizeObserver)==null||s.disconnect()}_px2Percent(e){return e/this._componentW*100}_percent2Px(e){return this._componentW*e/100}_memoizeComponentDimensions(){const e=this.getBoundingClientRect();this._componentH=e.height,this._componentW=e.width,this._componentX=e.x}_queryHeaderCells(){const e=this._assignedHeaderElements;return e&&e[0]?Array.from(e[0].querySelectorAll("vscode-table-header-cell")):[]}_getHeaderCells(){return this._headerCells.length||(this._headerCells=this._queryHeaderCells()),this._headerCells}_queryCellsOfFirstRow(){const e=this._assignedBodyElements;return e&&e[0]?Array.from(e[0].querySelectorAll("vscode-table-row:first-child vscode-table-cell")):[]}_getCellsOfFirstRow(){return this._cellsOfFirstRow.length||(this._cellsOfFirstRow=this._queryCellsOfFirstRow()),this._cellsOfFirstRow}_resizeTableBody(){let e=0,t=0;const s=this.getBoundingClientRect().height;this._assignedHeaderElements&&this._assignedHeaderElements.length&&(e=this._assignedHeaderElements[0].getBoundingClientRect().height),this._assignedBodyElements&&this._assignedBodyElements.length&&(t=this._assignedBodyElements[0].getBoundingClientRect().height);const o=t-e-s;this._scrollableElement.style.height=o>0?s-e+"px":"auto"}_initResizeObserver(){this._componentResizeObserver=new ResizeObserver(this._componentResizeObserverCallback),this._componentResizeObserver.observe(this),this._headerResizeObserver=new ResizeObserver(this._headerResizeObserverCallback),this._headerResizeObserver.observe(this._headerElement)}_calcColWidthPercentages(){const e=this._getHeaderCells().length;let t=this.columns.slice(0,e);const s=t.filter(i=>i==="auto").length+e-t.length;let o=100;if(t=t.map(i=>{const n=Fl(i,this._componentW);return n===null?"auto":(o-=n,n)}),t.length<e)for(let i=t.length;i<e;i++)t.push("auto");return t=t.map(i=>i==="auto"?o/s:i),t}_initHeaderCellSizes(e){this._getHeaderCells().forEach((t,s)=>{t.style.width=`${e[s]}%`})}_initBodyColumnSizes(e){this._getCellsOfFirstRow().forEach((t,s)=>{t.style.width=`${e[s]}%`})}_initSashes(e){const t=e.length;let s=0;this._sashPositions=[],e.forEach((o,i)=>{if(i<t-1){const n=s+o;this._sashPositions.push(n),s=n}})}_initDefaultColumnSizes(){const e=this._calcColWidthPercentages();this._initHeaderCellSizes(e),this._initBodyColumnSizes(e),this._initSashes(e)}_updateResizeHandlersSize(){const e=this._headerElement.getBoundingClientRect();if(e.height===this._prevHeaderHeight&&this._componentH===this._prevComponentHeight)return;this._prevHeaderHeight=e.height,this._prevComponentHeight=this._componentH;const t=this._componentH-e.height;this._sashVisibleElements.forEach(s=>{s.style.height=`${t}px`,s.style.top=`${e.height}px`})}_applyCompactViewColumnLabels(){const e=this._getHeaderCells().map(t=>t.innerText);this.querySelectorAll("vscode-table-row").forEach(t=>{t.querySelectorAll("vscode-table-cell").forEach((s,o)=>{s.columnLabel=e[o],s.compact=!0})})}_clearCompactViewColumnLabels(){this.querySelectorAll("vscode-table-cell").forEach(e=>{e.columnLabel="",e.compact=!1})}_toggleCompactView(){const e=this.getBoundingClientRect().width<this.breakpoint;this.compact!==e&&(this.compact=e,e?this._applyCompactViewColumnLabels():this._clearCompactViewColumnLabels())}_onDefaultSlotChange(){this._assignedElements.forEach(e=>{e.tagName.toLowerCase()!=="vscode-table-header"?e.tagName.toLowerCase()!=="vscode-table-body"||(e.slot="body"):e.slot="header"})}_onHeaderSlotChange(){this._headerCells=this._queryHeaderCells()}_onBodySlotChange(){if(this._initDefaultColumnSizes(),this._initResizeObserver(),this._updateResizeHandlersSize(),!this._bodyResizeObserver){const e=this._assignedBodyElements[0]??null;e&&(this._bodyResizeObserver=new ResizeObserver(this._bodyResizeObserverCallback),this._bodyResizeObserver.observe(e))}}_onSashMouseOver(e){if(this._isDragging)return;const t=e.currentTarget,s=Number(t.dataset.index);this._sashHovers[s]=!0,this.requestUpdate()}_onSashMouseOut(e){if(e.stopPropagation(),this._isDragging)return;const t=e.currentTarget,s=Number(t.dataset.index);this._sashHovers[s]=!1,this.requestUpdate()}_onSashMouseDown(e){e.stopPropagation();const{pageX:t,currentTarget:s}=e,o=s,i=Number(o.dataset.index),n=o.getBoundingClientRect().x;this._isDragging=!0,this._activeSashElementIndex=i,this._sashHovers[this._activeSashElementIndex]=!0,this._activeSashCursorOffset=this._px2Percent(t-n);const r=this._getHeaderCells();this._headerCellsToResize=[],this._headerCellsToResize.push(r[i]),r[i+1]&&(this._headerCellsToResize[1]=r[i+1]);const l=this._bodySlot.assignedElements()[0].querySelectorAll("vscode-table-row:first-child > vscode-table-cell");this._cellsToResize=[],this._cellsToResize.push(l[i]),l[i+1]&&this._cellsToResize.push(l[i+1]),document.addEventListener("mousemove",this._onResizingMouseMove),document.addEventListener("mouseup",this._onResizingMouseUp)}_updateActiveSashPosition(e){const{prevSashPos:t,nextSashPos:s}=this._getSashPositions();let o=Fl(this.minColumnWidth,this._componentW);o===null&&(o=0);const i=t?t+o:o,n=s?s-o:100-o;let r=this._px2Percent(e-this._componentX-this._percent2Px(this._activeSashCursorOffset));r=Math.max(r,i),r=Math.min(r,n),this._sashPositions[this._activeSashElementIndex]=r,this.requestUpdate()}_getSashPositions(){return{sashPos:this._sashPositions[this._activeSashElementIndex],prevSashPos:this._sashPositions[this._activeSashElementIndex-1]||0,nextSashPos:this._sashPositions[this._activeSashElementIndex+1]||100}}_resizeColumns(e=!0){const{sashPos:t,prevSashPos:s,nextSashPos:o}=this._getSashPositions(),i=`${t-s}%`,n=`${o-t}%`;this._headerCellsToResize[0].style.width=i,this._headerCellsToResize[1]&&(this._headerCellsToResize[1].style.width=n),e&&(this._cellsToResize[0].style.width=i,this._cellsToResize[1]&&(this._cellsToResize[1].style.width=n))}render(){const e=this._sashPositions.map((s,o)=>{const i=pe({sash:!0,hover:this._sashHovers[o],resizable:this.resizable}),n=`${s}%`;return this.resizable?E`
            <div
              class=${i}
              data-index=${o}
              .style=${et({left:n})}
              @mousedown=${this._onSashMouseDown}
              @mouseover=${this._onSashMouseOver}
              @mouseout=${this._onSashMouseOut}
            >
              <div class="sash-visible"></div>
              <div class="sash-clickable"></div>
            </div>
          `:E`<div
            class=${i}
            data-index=${o}
            .style=${et({left:n})}
          >
            <div class="sash-visible"></div>
          </div>`}),t=pe({wrapper:!0,"select-disabled":this._isDragging,"resize-cursor":this._isDragging,"compact-view":this.compact});return E`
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
    `}};ke.styles=Sf,$e([g({reflect:!0})],ke.prototype,"role",void 0),$e([g({type:Boolean,reflect:!0})],ke.prototype,"resizable",void 0),$e([g({type:Boolean,reflect:!0})],ke.prototype,"responsive",void 0),$e([g({type:Boolean,reflect:!0})],ke.prototype,"bordered",void 0),$e([g({type:Boolean,reflect:!0,attribute:"bordered-columns"})],ke.prototype,"borderedColumns",void 0),$e([g({type:Boolean,reflect:!0,attribute:"bordered-rows"})],ke.prototype,"borderedRows",void 0),$e([g({type:Number})],ke.prototype,"breakpoint",void 0),$e([g({type:Array})],ke.prototype,"columns",null),$e([g({attribute:"min-column-width"})],ke.prototype,"minColumnWidth",void 0),$e([g({type:Boolean,reflect:!0,attribute:"delayed-resizing"})],ke.prototype,"delayedResizing",void 0),$e([g({type:Boolean,reflect:!0})],ke.prototype,"compact",void 0),$e([g({type:Boolean,reflect:!0})],ke.prototype,"zebra",void 0),$e([g({type:Boolean,reflect:!0,attribute:"zebra-odd"})],ke.prototype,"zebraOdd",void 0),$e([Ue('slot[name="body"]')],ke.prototype,"_bodySlot",void 0),$e([Ue(".header")],ke.prototype,"_headerElement",void 0),$e([Ue(".scrollable")],ke.prototype,"_scrollableElement",void 0),$e([function(e){return(t,s)=>Uo(0,0,{get(){return(this.renderRoot??Fp??(Fp=document.createDocumentFragment())).querySelectorAll(e)}})}(".sash-visible")],ke.prototype,"_sashVisibleElements",void 0),$e([kt({flatten:!0,selector:"vscode-table-header, vscode-table-body"})],ke.prototype,"_assignedElements",void 0),$e([kt({slot:"header",flatten:!0,selector:"vscode-table-header"})],ke.prototype,"_assignedHeaderElements",void 0),$e([kt({slot:"body",flatten:!0,selector:"vscode-table-body"})],ke.prototype,"_assignedBodyElements",void 0),$e([Q()],ke.prototype,"_sashPositions",void 0),$e([Q()],ke.prototype,"_isDragging",void 0),ke=$e([te("vscode-table")],ke);const $f=[se,Z`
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
  `];var Ks=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let is=class extends ie{constructor(){super(),this.panel=!1,this.role="tablist",this.selectedIndex=0,this._tabHeaders=[],this._tabPanels=[],this._componentId="",this._tabFocus=0,this._componentId=$c()}attributeChangedCallback(e,t,s){super.attributeChangedCallback(e,t,s),e==="selected-index"&&this._setActiveTab(),e==="panel"&&(this._tabHeaders.forEach(o=>o.panel=s!==null),this._tabPanels.forEach(o=>o.panel=s!==null))}_dispatchSelectEvent(){this.dispatchEvent(new CustomEvent("vsc-select",{detail:{selectedIndex:this.selectedIndex},composed:!0})),this.dispatchEvent(new CustomEvent("vsc-tabs-select",{detail:{selectedIndex:this.selectedIndex},composed:!0}))}_setActiveTab(){this._tabFocus=this.selectedIndex,this._tabPanels.forEach((e,t)=>{e.hidden=t!==this.selectedIndex}),this._tabHeaders.forEach((e,t)=>{e.active=t===this.selectedIndex})}_focusPrevTab(){this._tabFocus===0?this._tabFocus=this._tabHeaders.length-1:this._tabFocus-=1}_focusNextTab(){this._tabFocus===this._tabHeaders.length-1?this._tabFocus=0:this._tabFocus+=1}_onHeaderKeyDown(e){e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||(e.preventDefault(),this._tabHeaders[this._tabFocus].setAttribute("tabindex","-1"),e.key==="ArrowLeft"?this._focusPrevTab():e.key==="ArrowRight"&&this._focusNextTab(),this._tabHeaders[this._tabFocus].setAttribute("tabindex","0"),this._tabHeaders[this._tabFocus].focus()),e.key==="Enter"&&(e.preventDefault(),this.selectedIndex=this._tabFocus,this._dispatchSelectEvent())}_moveHeadersToHeaderSlot(){const e=this._mainSlotElements.filter(t=>t instanceof _t);e.length>0&&e.forEach(t=>t.setAttribute("slot","header"))}_onMainSlotChange(){this._moveHeadersToHeaderSlot(),this._tabPanels=this._mainSlotElements.filter(e=>e instanceof jt),this._tabPanels.forEach((e,t)=>{e.ariaLabelledby=`t${this._componentId}-h${t}`,e.id=`t${this._componentId}-p${t}`,e.panel=this.panel}),this._setActiveTab()}_onHeaderSlotChange(){this._tabHeaders=this._headerSlotElements.filter(e=>e instanceof _t),this._tabHeaders.forEach((e,t)=>{e.tabId=t,e.id=`t${this._componentId}-h${t}`,e.ariaControls=`t${this._componentId}-p${t}`,e.panel=this.panel,e.active=t===this.selectedIndex})}_onHeaderClick(e){const t=e.composedPath().find(s=>s instanceof _t);t&&(this.selectedIndex=t.tabId,this._setActiveTab(),this._dispatchSelectEvent())}render(){return E`
      <div
        class=${pe({header:!0,panel:this.panel})}
        @click=${this._onHeaderClick}
        @keydown=${this._onHeaderKeyDown}
      >
        <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
        <slot name="addons"></slot>
      </div>
      <slot @slotchange=${this._onMainSlotChange}></slot>
    `}};is.styles=$f,Ks([g({type:Boolean,reflect:!0})],is.prototype,"panel",void 0),Ks([g({reflect:!0})],is.prototype,"role",void 0),Ks([g({type:Number,reflect:!0,attribute:"selected-index"})],is.prototype,"selectedIndex",void 0),Ks([kt({slot:"header"})],is.prototype,"_headerSlotElements",void 0),Ks([kt()],is.prototype,"_mainSlotElements",void 0),is=Ks([te("vscode-tabs")],is);const If=[se,Z`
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
  `];var xs=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let Ht=class extends ie{constructor(){super(...arguments),this.icon="",this.label=void 0,this.toggleable=!1,this.checked=!1,this._isSlotEmpty=!0}_handleSlotChange(){var e;this._isSlotEmpty=!((((e=this._assignedNodes)==null?void 0:e.length)??0)>0)}_handleButtonClick(){this.toggleable&&(this.checked=!this.checked,this.dispatchEvent(new Event("change")))}render(){const e=this.checked?"true":"false";return E`
      <button
        type="button"
        aria-label=${we(this.label)}
        role=${we(this.toggleable?"switch":void 0)}
        aria-checked=${we(this.toggleable?e:void 0)}
        class=${pe({checked:this.toggleable&&this.checked})}
        @click=${this._handleButtonClick}
      >
        ${this.icon?E`<vscode-icon name=${this.icon}></vscode-icon>`:U}
        <slot
          @slotchange=${this._handleSlotChange}
          class=${pe({empty:this._isSlotEmpty,textOnly:!this.icon})}
        ></slot>
      </button>
    `}};Ht.styles=If,xs([g({reflect:!0})],Ht.prototype,"icon",void 0),xs([g()],Ht.prototype,"label",void 0),xs([g({type:Boolean,reflect:!0})],Ht.prototype,"toggleable",void 0),xs([g({type:Boolean,reflect:!0})],Ht.prototype,"checked",void 0),xs([Q()],Ht.prototype,"_isSlotEmpty",void 0),xs([function(e){return(t,s)=>{const{slot:o}={},i="slot"+(o?`[name=${o}]`:":not([name])");return Uo(0,0,{get(){var r;const n=(r=this.renderRoot)==null?void 0:r.querySelector(i);return(n==null?void 0:n.assignedNodes(e))??[]}})}}()],Ht.prototype,"_assignedNodes",void 0),Ht=xs([te("vscode-toolbar-button")],Ht);const Af=[se,Z`
    :host {
      gap: 4px;
      display: flex;
      align-items: center;
    }
  `];var Pf=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};let pn=class extends ie{render(){return E` <slot></slot> `}};pn.styles=Af,pn=Pf([te("vscode-toolbar-container")],pn);const Of=[se,Z`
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
  `];var mt=function(e,t,s,o){for(var i,n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,l=e.length-1;l>=0;l--)(i=e[l])&&(r=(n<3?i(r):n>3?i(t,s,r):i(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};const Oc=(e,t=[])=>{const s=[];return e.forEach((o,i)=>{const n=[...t,i],r={...o,path:n};o.subItems&&(r.subItems=Oc(o.subItems,n)),s.push(r)}),s},mo=e=>{var t;return!!(e.subItems&&Array.isArray(e.subItems)&&((t=e==null?void 0:e.subItems)==null?void 0:t.length)>0)};let lt=class extends ie{constructor(){super(...arguments),this.indent=8,this.arrows=!1,this.multiline=!1,this.tabindex=0,this.indentGuides=!1,this._data=[],this._selectedItem=null,this._focusedItem=null,this._selectedBranch=null,this._focusedBranch=null,this._handleComponentKeyDownBound=this._handleComponentKeyDown.bind(this)}set data(e){const t=this._data;this._data=Oc(e),this.requestUpdate("data",t)}get data(){return this._data}closeAll(){this._closeSubTreeRecursively(this.data),this.requestUpdate()}deselectAll(){this._deselectItemsRecursively(this.data),this.requestUpdate()}getItemByPath(e){return this._getItemByPath(e)}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleComponentKeyDownBound)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleComponentKeyDownBound)}_getItemByPath(e){let t=this._data,s=null;return e.forEach((o,i)=>{i===e.length-1?s=t[o]:t=t[o].subItems}),s}_handleActionClick(e){e.stopPropagation();const t=e.target,s=t.dataset.itemPath,o=t.dataset.index;let i=null,n="",r="";if(s){const l=s.split("/").map(a=>Number(a));if(i=this._getItemByPath(l),i==null?void 0:i.actions){const a=Number(o);i.actions[a]&&(n=i.actions[a].actionId)}i!=null&&i.value&&(r=i.value)}this.dispatchEvent(new CustomEvent("vsc-run-action",{detail:{actionId:n,item:i,value:r}})),this.dispatchEvent(new CustomEvent("vsc-tree-action",{detail:{actionId:n,item:i,value:r}}))}_renderIconVariant(e){const{type:t,value:s}=e;return t==="themeicon"?E`<vscode-icon name=${s} class="theme-icon"></vscode-icon>`:E`<span
        class="image-icon"
        .style=${et({backgroundImage:`url(${s})`})}
      ></span>`}_renderIcon(e){const t={branch:{value:"folder",type:"themeicon"},open:{value:"folder-opened",type:"themeicon"},leaf:{value:"file",type:"themeicon"}};if(e.iconUrls)e.iconUrls.branch&&(t.branch={value:e.iconUrls.branch,type:"image"}),e.iconUrls.leaf&&(t.leaf={value:e.iconUrls.leaf,type:"image"}),e.iconUrls.open&&(t.open={value:e.iconUrls.open,type:"image"});else if(typeof e.icons=="object")e.icons.branch&&(t.branch={value:e.icons.branch,type:"themeicon"}),e.icons.leaf&&(t.leaf={value:e.icons.leaf,type:"themeicon"}),e.icons.open&&(t.open={value:e.icons.open,type:"themeicon"});else if(!e.icons)return E`${U}`;return mo(e)?e.open?this._renderIconVariant(t.open):this._renderIconVariant(t.branch):this._renderIconVariant(t.leaf)}_renderArrow(e){if(!this.arrows||!mo(e))return E`${U}`;const{open:t=!1}=e;return E`
      <div class="arrow-container">
        <vscode-icon name=${t?"chevron-down":"chevron-right"} class="icon-arrow"></vscode-icon>
      </div>
    `}_renderActions(e){const t=[];return e.actions&&Array.isArray(e.actions)&&e.actions.forEach((s,o)=>{var i;if(s.icon){const n=E`<vscode-icon
            name=${s.icon}
            action-icon
            title=${we(s.tooltip)}
            data-item-path=${we((i=e.path)==null?void 0:i.join("/"))}
            data-index=${o}
            class="action-icon"
            @click=${this._handleActionClick}
          ></vscode-icon>`;t.push(n)}}),t.length>0?E`<div class="actions">${t}</div>`:E`${U}`}_renderDecorations(e){const t=[];return e.decorations&&Array.isArray(e.decorations)&&e.decorations.forEach(s=>{const{appearance:o="text",visibleWhen:i="always",content:n="",color:r="",focusedColor:l="",hoverColor:a="",selectedColor:u=""}=s,c=`visible-when-${i}`,d={};switch(r&&(d["--color"]=r),l&&(d["--focused-color"]=l),a&&(d["--hover-color"]=a),u&&(d["--selected-color"]=u),o){case"counter-badge":t.push(E`<vscode-badge
                variant="counter"
                class=${["counter-badge",c].join(" ")}
                part="counter-badge-decoration"
                >${n}</vscode-badge
              >`);break;case"filled-circle":t.push(E`<vscode-icon
                name="circle-filled"
                size="14"
                class=${["filled-circle",c].join(" ")}
                part="filled-circle-decoration"
                .style=${et(d)}
              ></vscode-icon>`);break;case"text":t.push(E`<div
                class=${["decoration-text",c].join(" ")}
                part="caption-decoration"
                .style=${et(d)}
              >
                ${n}
              </div>`)}}),t.length>0?E`<div class="decorations" part="decorations">
        ${t}
      </div>`:E`${U}`}_renderTreeItem(e,t){const{open:s=!1,label:o,description:i="",tooltip:n,selected:r=!1,focused:l=!1,subItems:a=[]}=e,{path:u,itemType:c,hasFocusedItem:d=!1,hasSelectedItem:f=!1}=t,v=["contents"],m=s?["open"]:[],_=(u.length-1)*this.indent,z=this.arrows&&c==="leaf"?30+_:_,D=this._renderArrow(e),M=this._renderIcon(e),L=this.arrows?_+16:_+3,T=s&&c==="branch"?E`<ul
            .style=${et({"--indent-guide-pos":`${L}px`})}
            class=${pe({"has-active-item":d||f})}
          >
            ${this._renderTree(a,u)}
          </ul>`:U,G=i?E`<span class="description" part="description">${i}</span>`:U,be=this._renderActions(e),ne=this._renderDecorations(e);return m.push(c),r&&v.push("selected"),l&&v.push("focused"),E`
      <li data-path=${u.join("/")} class=${m.join(" ")}>
        <div
          class=${v.join(" ")}
          .style=${et({paddingLeft:`${z+3}px`})}
        >
          ${D}${M}<span
            class="text-content"
            part="text-content"
            title=${we(n)}
            >${o}${G}</span
          >
          ${be} ${ne}
        </div>
        ${T}
      </li>
    `}_renderTree(e,t=[]){const s=[];return e?(e.forEach((o,i)=>{const n=[...t,i],r=mo(o)?"branch":"leaf",{selected:l=!1,focused:a=!1,hasFocusedItem:u=!1,hasSelectedItem:c=!1}=o;l&&(this._selectedItem=o),a&&(this._focusedItem=o),s.push(this._renderTreeItem(o,{path:n,itemType:r,hasFocusedItem:u,hasSelectedItem:c}))}),s):U}_selectItem(e){var s,o;this._selectedItem&&(this._selectedItem.selected=!1),this._focusedItem&&(this._focusedItem.focused=!1),this._selectedItem=e,e.selected=!0,this._focusedItem=e,e.focused=!0,this._selectedBranch&&(this._selectedBranch.hasSelectedItem=!1);let t=null;if((s=e.path)!=null&&s.length&&e.path.length>1&&(t=this._getItemByPath(e.path.slice(0,-1))),mo(e))this._selectedBranch=e,e.hasSelectedItem=!0,e.open=!e.open,e.open?(this._selectedBranch=e,e.hasSelectedItem=!0):t&&(this._selectedBranch=t,t.hasSelectedItem=!0);else if((o=e.path)!=null&&o.length&&e.path.length>1){const i=this._getItemByPath(e.path.slice(0,-1));i&&(this._selectedBranch=i,i.hasSelectedItem=!0)}else this._selectedBranch=e,e.hasSelectedItem=!0;this._emitSelectEvent(this._selectedItem,this._selectedItem.path.join("/")),this.requestUpdate()}_focusItem(e){var o,i;this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=e,e.focused=!0;const t=!!((o=e==null?void 0:e.subItems)!=null&&o.length);this._focusedBranch&&(this._focusedBranch.hasFocusedItem=!1);let s=null;(i=e.path)!=null&&i.length&&e.path.length>1&&(s=this._getItemByPath(e.path.slice(0,-1))),t?e.open?(this._focusedBranch=e,e.hasFocusedItem=!0):!e.open&&s&&(this._focusedBranch=s,s.hasFocusedItem=!0):s&&(this._focusedBranch=s,s.hasFocusedItem=!0)}_closeSubTreeRecursively(e){e.forEach(t=>{t.open=!1,t.subItems&&t.subItems.length>0&&this._closeSubTreeRecursively(t.subItems)})}_deselectItemsRecursively(e){e.forEach(t=>{t.selected&&(t.selected=!1),t.subItems&&t.subItems.length>0&&this._deselectItemsRecursively(t.subItems)})}_emitSelectEvent(e,t){const{icons:s,label:o,open:i,value:n}=e,r={icons:s,itemType:mo(e)?"branch":"leaf",label:o,open:i||!1,value:n||o,path:t};this.dispatchEvent(new CustomEvent("vsc-select",{bubbles:!0,composed:!0,detail:r})),this.dispatchEvent(new CustomEvent("vsc-tree-select",{detail:r}))}_focusPrevItem(){var t;if(!this._focusedItem)return void this._focusItem(this._data[0]);const{path:e}=this._focusedItem;if(e&&(e==null?void 0:e.length)>0){const s=e[e.length-1],o=e.length>1;if(s>0){const i=[...e];i[i.length-1]=s-1;const n=this._getItemByPath(i);let r=n;if(n!=null&&n.open&&((t=n.subItems)!=null&&t.length)){const{subItems:l}=n;r=l[l.length-1]}this._focusItem(r)}else if(o){const i=[...e];i.pop(),this._focusItem(this._getItemByPath(i))}}else this._focusItem(this._data[0])}_focusNextItem(){if(!this._focusedItem)return void this._focusItem(this._data[0]);const{path:e,open:t}=this._focusedItem;if(t&&Array.isArray(this._focusedItem.subItems)&&this._focusedItem.subItems.length>0)return void this._focusItem(this._focusedItem.subItems[0]);const s=[...e];s[s.length-1]+=1;let o=this._getItemByPath(s);o?this._focusItem(o):(s.pop(),s.length>0&&(s[s.length-1]+=1,o=this._getItemByPath(s),o&&this._focusItem(o)))}_handleClick(e){const t=e.composedPath().find(s=>s.tagName&&s.tagName.toUpperCase()==="LI");if(t){const s=(t.dataset.path||"").split("/").map(i=>Number(i)),o=this._getItemByPath(s);this._selectItem(o)}else this._focusedItem&&(this._focusedItem.focused=!1),this._focusedItem=null}_handleComponentKeyDown(e){const t=e.key;[" ","ArrowDown","ArrowUp","Enter","Escape"].includes(e.key)&&(e.stopPropagation(),e.preventDefault()),t==="Escape"&&(this._focusedItem=null),t==="ArrowUp"&&this._focusPrevItem(),t==="ArrowDown"&&this._focusNextItem(),t!=="Enter"&&t!==" "||this._focusedItem&&this._selectItem(this._focusedItem)}render(){const e=pe({multi:this.multiline,single:!this.multiline,wrapper:!0,"has-not-focused-item":!this._focusedItem,"selection-none":!this._selectedItem,"selection-single":this._selectedItem!==null});return E`
      <div @click=${this._handleClick} class=${e}>
        <ul>
          ${this._renderTree(this._data)}
        </ul>
      </div>
    `}};lt.styles=Of,mt([g({type:Array,reflect:!1})],lt.prototype,"data",null),mt([g({type:Number})],lt.prototype,"indent",void 0),mt([g({type:Boolean,reflect:!0})],lt.prototype,"arrows",void 0),mt([g({type:Boolean,reflect:!0})],lt.prototype,"multiline",void 0),mt([g({type:Number,reflect:!0})],lt.prototype,"tabindex",void 0),mt([g({type:Boolean,reflect:!0,attribute:"indent-guides"})],lt.prototype,"indentGuides",void 0),mt([Q()],lt.prototype,"_selectedItem",void 0),mt([Q()],lt.prototype,"_focusedItem",void 0),mt([Q()],lt.prototype,"_selectedBranch",void 0),mt([Q()],lt.prototype,"_focusedBranch",void 0),lt=mt([te("vscode-tree")],lt);const Rf={activityBar:{sub1:{visible:!0},sub2:{visible:!1}},leftPanel:{width:224,open:!0},bottomPanel:{height:200,open:!0},rightPanel:{width:224,open:!0},statusBar:{}},Bf={class:"flex flex-col w-full"},Tf={class:"h-[35px] bg-[#ff6500]"},zf={class:"h-[35px] bg-[#f4934e]"},Mf={class:"h-[35px] bg-indigo-500"},Df=Et({__name:"ActivityBar",setup(e){const t=je("layoutDetail");return(s,o)=>(ut(),Dt("header",Bf,[Ae("div",Tf,[Te(s.$slots,"main")]),us(Ae("div",zf,[Te(s.$slots,"sub1")],512),[[hs,ee(t).activityBar.sub1.visible]]),us(Ae("div",Mf,[Te(s.$slots,"sub2")],512),[[hs,ee(t).activityBar.sub2.visible]])]))}}),Rc=(e,t)=>{const s=e.__vccOpts||e;for(const[o,i]of t)s[o]=i;return s},Lf={},Ff={role:"status",class:"h-[22px] w-full flex flex-col text-sm bg-[#1e3e62]"};function Vf(e,t){return ut(),Dt("footer",Ff,[Te(e.$slots,"default")])}const Hf=Rc(Lf,[["render",Vf]]),gr=Et({__name:"ResizeHandle",props:{direction:{},position:{}},emits:["resize","resizeend"],setup(e,{emit:t}){const s=e,o=t,i=ct(()=>s.direction==="row"?{container:"w-0 h-full",handle:"h-full w-2 -left-1 cursor-col-resize"}:{container:"h-0 w-full",handle:"w-full h-2 -top-1 cursor-row-resize"});function n(r){const l=r.target;if(!l)return;l.setPointerCapture(r.pointerId);const a=new AbortController,u=s.direction==="row"?r.clientX:r.clientY,c=s.direction==="row"?s.position==="forward"?f=>{o("resize",f.clientX-u)}:f=>{o("resize",u-f.clientX)}:s.position==="forward"?f=>{o("resize",f.clientY-u)}:f=>{o("resize",u-f.clientY)};function d(f){a.abort(),l.releasePointerCapture(f.pointerId),o("resizeend")}l.addEventListener("pointermove",c,{signal:a.signal}),l.addEventListener("pointercancel",d,{signal:a.signal}),l.addEventListener("pointerleave",d,{signal:a.signal}),l.addEventListener("pointerout",d,{signal:a.signal}),l.addEventListener("pointerup",d,{signal:a.signal})}return(r,l)=>(ut(),Dt("div",{role:"handle-container",class:Bo(["relative",i.value.container])},[Ae("div",{class:Bo(["absolute touch-none transition-colors delay-150 ease-in hover:bg-sky-500/50",i.value.handle]),onPointerdown:n},null,34)],2))}});function br(e){const t=Ko(e.value);return{size:t,handleResize:s=>{const o=e.value-s;t.value=o>0?o:0},handleResizeEnd:()=>{e.value=t.value}}}const Nf={class:"h-full flex flex-row"},jf=Et({__name:"LeftPanel",setup(e){const t=je("layoutDetail"),{size:s,handleResize:o,handleResizeEnd:i}=br({get value(){return t.value.leftPanel.width},set value(n){t.value.leftPanel.width=n}});return(n,r)=>(ut(),Dt("div",Nf,[Ae("nav",{class:"w-[48px] bg-[#7b7b7d]",onClick:r[0]||(r[0]=Ja(l=>ee(t).leftPanel.open=!ee(t).leftPanel.open,["self"]))},[Te(n.$slots,"menu")]),us(Ae("section",{class:"flex-1 overflow-hidden bg-[#bbbbbb]",style:ro({width:`${ee(s)}px`})},[Te(n.$slots,"detail")],4),[[hs,ee(t).leftPanel.open]]),us(Pe(ee(gr),{direction:"row",position:"backward",onResize:ee(o),onResizeend:ee(i)},null,8,["onResize","onResizeend"]),[[hs,ee(t).leftPanel.open]])]))}}),Uf={class:"h-full flex flex-row"},qf=Et({__name:"RightPanel",setup(e){const t=je("layoutDetail"),{size:s,handleResize:o,handleResizeEnd:i}=br({get value(){return t.value.rightPanel.width},set value(n){t.value.rightPanel.width=n}});return(n,r)=>(ut(),Dt("div",Uf,[us(Pe(ee(gr),{direction:"row",position:"forward",onResize:ee(o),onResizeend:ee(i)},null,8,["onResize","onResizeend"]),[[hs,ee(t).rightPanel.open]]),us(Ae("section",{class:"flex-1 overflow-hidden bg-[#bbbbbb]",style:ro({width:`${ee(s)}px`})},[Te(n.$slots,"detail")],4),[[hs,ee(t).rightPanel.open]]),Ae("nav",{class:"w-[48px] bg-[#7b7b7d]",onClick:r[0]||(r[0]=Ja(l=>ee(t).rightPanel.open=!ee(t).rightPanel.open,["self"]))},[Te(n.$slots,"menu")])]))}}),Kf={},Wf={class:"bg-[#b6b6b680]"};function Gf(e,t){return ut(),Dt("main",Wf,[Te(e.$slots,"default")])}const Yf=Rc(Kf,[["render",Gf]]),Qf={class:"flex-1 overflow-hidden"},Xf=Et({__name:"BottomPanel",setup(e){const t=je("layoutDetail"),{size:s,handleResize:o,handleResizeEnd:i}=br({get value(){return t.value.bottomPanel.height},set value(n){t.value.bottomPanel.height=n}});return(n,r)=>(ut(),Dt("div",{class:"w-full flex flex-col bg-[#2f2f2f]",style:ro({height:`${ee(s)}px`})},[us(Pe(ee(gr),{direction:"column",position:"forward",onResize:ee(o),onResizeend:ee(i)},null,8,["onResize","onResizeend"]),[[hs,ee(t).bottomPanel.open]]),us(Ae("div",Qf,[Te(n.$slots,"default")],512),[[hs,ee(t).bottomPanel.open]])],4))}}),Jf={class:"flex flex-col h-dvh w-dvw select-none"},Zf={class:"flex-1 flex flex-row"},ev={class:"flex-1 flex flex-col"},tv=Et({__name:"RootLayout",props:{modelValue:{required:!0},modelModifiers:{}},emits:["update:modelValue"],setup(e){const t=ru(e,"modelValue");return Eo("layoutDetail",t),(s,o)=>(ut(),Dt("div",Jf,[Pe(Df,null,{main:Oe(()=>[Te(s.$slots,"activitybar-main")]),sub1:Oe(()=>[Te(s.$slots,"activitybar-sub1")]),sub2:Oe(()=>[Te(s.$slots,"activitybar-sub2")]),_:3}),Ae("div",Zf,[Pe(jf,null,{menu:Oe(()=>[Te(s.$slots,"leftpanel-menu")]),detail:Oe(()=>[Te(s.$slots,"leftpanel-detail")]),_:3}),Ae("div",ev,[Pe(Yf,{class:"flex-1"},{default:Oe(()=>[Te(s.$slots,"editorarea")]),_:3}),Pe(Xf,null,{default:Oe(()=>[Te(s.$slots,"bottompanel")]),_:3})]),Pe(qf,null,{detail:Oe(()=>[Te(s.$slots,"rightpanel-detail")]),menu:Oe(()=>[Te(s.$slots,"rightpanel-menu")]),_:3})]),Pe(Hf,null,{default:Oe(()=>[Te(s.$slots,"statusbar")]),_:3})]))}}),sv={class:"menu-wrapper"},ov=Et({__name:"App",setup(e){const t=Ko(structuredClone(Rf));return Ca(function(){window.addEventListener("beforeunload",function(o){const i="Changes you made may not be saved.";return o.preventDefault(),o.returnValue=i,i})}),(s,o)=>(ut(),wn(ee(tv),{modelValue:t.value,"onUpdate:modelValue":o[2]||(o[2]=i=>t.value=i)},{"activitybar-main":Oe(()=>o[3]||(o[3]=[])),"activitybar-sub1":Oe(()=>o[4]||(o[4]=[])),"activitybar-sub2":Oe(()=>o[5]||(o[5]=[])),"leftpanel-menu":Oe(()=>o[6]||(o[6]=[])),"leftpanel-detail":Oe(()=>o[7]||(o[7]=[])),editorarea:Oe(()=>[Ae("div",sv,[Ae("vscode-icon",{"action-icon":"",name:"menu",style:{color:"black"},title:"Menu",onClick:o[0]||(o[0]=i=>s.$refs.contextMenu.show=!s.$refs.contextMenu.show)}),Ae("vscode-context-menu",{ref:"contextMenu",data:[{label:"Command palette...",keybinding:"Ctrl+Shift+A",value:"menuitem1"},{separator:!0},{label:"Settings",keybinding:"Ctrl+Comma",value:"menuitem2"},{label:"Extensions",keybinding:"Ctrl+Shift+X",value:"menuitem3"}],onVscContextMenuSelect:o[1]||(o[1]=i=>{console.log("Selected:",i.detail.keybinding)})},null,544)]),o[8]||(o[8]=Ae("vscode-icon",{name:"account"},null,-1)),o[9]||(o[9]=Ae("vscode-icon",{name:"account",size:"32"},null,-1)),o[10]||(o[10]=Ae("vscode-icon",{name:"account",size:"48"},null,-1)),o[11]||(o[11]=Ae("vscode-icon",{name:"account",size:"64"},null,-1)),o[12]||(o[12]=Ae("vscode-badge",{variant:"counter"},"42",-1)),o[13]||(o[13]=Ae("div",{class:"codicon codicon-add"},null,-1))]),bottompanel:Oe(()=>o[14]||(o[14]=[])),"rightpanel-detail":Oe(()=>o[15]||(o[15]=[])),"rightpanel-menu":Oe(()=>o[16]||(o[16]=[])),statusbar:Oe(()=>o[17]||(o[17]=[])),_:1},8,["modelValue"]))}}),Ni=Xu(ov);Ni.use(lp());Ni.use(wp,{});Ni.use(np);Ni.mount("#app");
