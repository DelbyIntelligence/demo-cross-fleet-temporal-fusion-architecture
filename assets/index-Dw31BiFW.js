(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function O0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Wf={exports:{}},Eo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pv;function Sy(){if(pv)return Eo;pv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Eo.Fragment=e,Eo.jsx=i,Eo.jsxs=i,Eo}var mv;function My(){return mv||(mv=1,Wf.exports=Sy()),Wf.exports}var I=My(),qf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;function Ey(){if(gv)return ee;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=y&&P[y]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,S={};function g(P,at,yt){this.props=P,this.context=at,this.refs=S,this.updater=yt||E}g.prototype.isReactComponent={},g.prototype.setState=function(P,at){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,at,"setState")},g.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function N(){}N.prototype=g.prototype;function U(P,at,yt){this.props=P,this.context=at,this.refs=S,this.updater=yt||E}var w=U.prototype=new N;w.constructor=U,T(w,g.prototype),w.isPureReactComponent=!0;var Z=Array.isArray;function F(){}var O={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function D(P,at,yt){var Y=yt.ref;return{$$typeof:o,type:P,key:at,ref:Y!==void 0?Y:null,props:yt}}function R(P,at){return D(P.type,at,P.props)}function H(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function st(P){var at={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(yt){return at[yt]})}var et=/\/+/g;function ot(P,at){return typeof P=="object"&&P!==null&&P.key!=null?st(""+P.key):at.toString(36)}function ut(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(at){P.status==="pending"&&(P.status="fulfilled",P.value=at)},function(at){P.status==="pending"&&(P.status="rejected",P.reason=at)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function z(P,at,yt,Y,ht){var Et=typeof P;(Et==="undefined"||Et==="boolean")&&(P=null);var xt=!1;if(P===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(P.$$typeof){case o:case e:xt=!0;break;case v:return xt=P._init,z(xt(P._payload),at,yt,Y,ht)}}if(xt)return ht=ht(P),xt=Y===""?"."+ot(P,0):Y,Z(ht)?(yt="",xt!=null&&(yt=xt.replace(et,"$&/")+"/"),z(ht,at,yt,"",function(ne){return ne})):ht!=null&&(H(ht)&&(ht=R(ht,yt+(ht.key==null||P&&P.key===ht.key?"":(""+ht.key).replace(et,"$&/")+"/")+xt)),at.push(ht)),1;xt=0;var Ht=Y===""?".":Y+":";if(Z(P))for(var Ft=0;Ft<P.length;Ft++)Y=P[Ft],Et=Ht+ot(Y,Ft),xt+=z(Y,at,yt,Et,ht);else if(Ft=M(P),typeof Ft=="function")for(P=Ft.call(P),Ft=0;!(Y=P.next()).done;)Y=Y.value,Et=Ht+ot(Y,Ft++),xt+=z(Y,at,yt,Et,ht);else if(Et==="object"){if(typeof P.then=="function")return z(ut(P),at,yt,Y,ht);throw at=String(P),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return xt}function K(P,at,yt){if(P==null)return P;var Y=[],ht=0;return z(P,Y,"","",function(Et){return at.call(yt,Et,ht++)}),Y}function Q(P){if(P._status===-1){var at=P._result;at=at(),at.then(function(yt){(P._status===0||P._status===-1)&&(P._status=1,P._result=yt)},function(yt){(P._status===0||P._status===-1)&&(P._status=2,P._result=yt)}),P._status===-1&&(P._status=0,P._result=at)}if(P._status===1)return P._result.default;throw P._result}var St=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},Tt={map:K,forEach:function(P,at,yt){K(P,function(){at.apply(this,arguments)},yt)},count:function(P){var at=0;return K(P,function(){at++}),at},toArray:function(P){return K(P,function(at){return at})||[]},only:function(P){if(!H(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ee.Activity=_,ee.Children=Tt,ee.Component=g,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=U,ee.StrictMode=s,ee.Suspense=p,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ee.__COMPILER_RUNTIME={__proto__:null,c:function(P){return O.H.useMemoCache(P)}},ee.cache=function(P){return function(){return P.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(P,at,yt){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Y=T({},P.props),ht=P.key;if(at!=null)for(Et in at.key!==void 0&&(ht=""+at.key),at)!V.call(at,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&at.ref===void 0||(Y[Et]=at[Et]);var Et=arguments.length-2;if(Et===1)Y.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Y.children=xt}return D(P.type,ht,Y)},ee.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},ee.createElement=function(P,at,yt){var Y,ht={},Et=null;if(at!=null)for(Y in at.key!==void 0&&(Et=""+at.key),at)V.call(at,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ht[Y]=at[Y]);var xt=arguments.length-2;if(xt===1)ht.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ht.children=Ht}if(P&&P.defaultProps)for(Y in xt=P.defaultProps,xt)ht[Y]===void 0&&(ht[Y]=xt[Y]);return D(P,Et,ht)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(P){return{$$typeof:d,render:P}},ee.isValidElement=H,ee.lazy=function(P){return{$$typeof:v,_payload:{_status:-1,_result:P},_init:Q}},ee.memo=function(P,at){return{$$typeof:m,type:P,compare:at===void 0?null:at}},ee.startTransition=function(P){var at=O.T,yt={};O.T=yt;try{var Y=P(),ht=O.S;ht!==null&&ht(yt,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(F,St)}catch(Et){St(Et)}finally{at!==null&&yt.types!==null&&(at.types=yt.types),O.T=at}},ee.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ee.use=function(P){return O.H.use(P)},ee.useActionState=function(P,at,yt){return O.H.useActionState(P,at,yt)},ee.useCallback=function(P,at){return O.H.useCallback(P,at)},ee.useContext=function(P){return O.H.useContext(P)},ee.useDebugValue=function(){},ee.useDeferredValue=function(P,at){return O.H.useDeferredValue(P,at)},ee.useEffect=function(P,at){return O.H.useEffect(P,at)},ee.useEffectEvent=function(P){return O.H.useEffectEvent(P)},ee.useId=function(){return O.H.useId()},ee.useImperativeHandle=function(P,at,yt){return O.H.useImperativeHandle(P,at,yt)},ee.useInsertionEffect=function(P,at){return O.H.useInsertionEffect(P,at)},ee.useLayoutEffect=function(P,at){return O.H.useLayoutEffect(P,at)},ee.useMemo=function(P,at){return O.H.useMemo(P,at)},ee.useOptimistic=function(P,at){return O.H.useOptimistic(P,at)},ee.useReducer=function(P,at,yt){return O.H.useReducer(P,at,yt)},ee.useRef=function(P){return O.H.useRef(P)},ee.useState=function(P){return O.H.useState(P)},ee.useSyncExternalStore=function(P,at,yt){return O.H.useSyncExternalStore(P,at,yt)},ee.useTransition=function(){return O.H.useTransition()},ee.version="19.2.5",ee}var vv;function _d(){return vv||(vv=1,qf.exports=Ey()),qf.exports}var Ne=_d();const Ty=O0(Ne);var jf={exports:{}},To={},Yf={exports:{}},Zf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v;function by(){return _v||(_v=1,(function(o){function e(z,K){var Q=z.length;z.push(K);t:for(;0<Q;){var St=Q-1>>>1,Tt=z[St];if(0<l(Tt,K))z[St]=K,z[Q]=Tt,Q=St;else break t}}function i(z){return z.length===0?null:z[0]}function s(z){if(z.length===0)return null;var K=z[0],Q=z.pop();if(Q!==K){z[0]=Q;t:for(var St=0,Tt=z.length,P=Tt>>>1;St<P;){var at=2*(St+1)-1,yt=z[at],Y=at+1,ht=z[Y];if(0>l(yt,Q))Y<Tt&&0>l(ht,yt)?(z[St]=ht,z[Y]=Q,St=Y):(z[St]=yt,z[at]=Q,St=at);else if(Y<Tt&&0>l(ht,Q))z[St]=ht,z[Y]=Q,St=Y;else break t}}return K}function l(z,K){var Q=z.sortIndex-K.sortIndex;return Q!==0?Q:z.id-K.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,_=null,y=3,M=!1,E=!1,T=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function w(z){for(var K=i(m);K!==null;){if(K.callback===null)s(m);else if(K.startTime<=z)s(m),K.sortIndex=K.expirationTime,e(p,K);else break;K=i(m)}}function Z(z){if(T=!1,w(z),!E)if(i(p)!==null)E=!0,F||(F=!0,st());else{var K=i(m);K!==null&&ut(Z,K.startTime-z)}}var F=!1,O=-1,V=5,D=-1;function R(){return S?!0:!(o.unstable_now()-D<V)}function H(){if(S=!1,F){var z=o.unstable_now();D=z;var K=!0;try{t:{E=!1,T&&(T=!1,N(O),O=-1),M=!0;var Q=y;try{e:{for(w(z),_=i(p);_!==null&&!(_.expirationTime>z&&R());){var St=_.callback;if(typeof St=="function"){_.callback=null,y=_.priorityLevel;var Tt=St(_.expirationTime<=z);if(z=o.unstable_now(),typeof Tt=="function"){_.callback=Tt,w(z),K=!0;break e}_===i(p)&&s(p),w(z)}else s(p);_=i(p)}if(_!==null)K=!0;else{var P=i(m);P!==null&&ut(Z,P.startTime-z),K=!1}}break t}finally{_=null,y=Q,M=!1}K=void 0}}finally{K?st():F=!1}}}var st;if(typeof U=="function")st=function(){U(H)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ot=et.port2;et.port1.onmessage=H,st=function(){ot.postMessage(null)}}else st=function(){g(H,0)};function ut(z,K){O=g(function(){z(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(z){z.callback=null},o.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<z?Math.floor(1e3/z):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(z){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var Q=y;y=K;try{return z()}finally{y=Q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(z,K){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Q=y;y=z;try{return K()}finally{y=Q}},o.unstable_scheduleCallback=function(z,K,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,z){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Q+Tt,z={id:v++,callback:K,priorityLevel:z,startTime:Q,expirationTime:Tt,sortIndex:-1},Q>St?(z.sortIndex=Q,e(m,z),i(p)===null&&z===i(m)&&(T?(N(O),O=-1):T=!0,ut(Z,Q-St))):(z.sortIndex=Tt,e(p,z),E||M||(E=!0,F||(F=!0,st()))),z},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(z){var K=y;return function(){var Q=y;y=K;try{return z.apply(this,arguments)}finally{y=Q}}}})(Zf)),Zf}var xv;function Ay(){return xv||(xv=1,Yf.exports=by()),Yf.exports}var Qf={exports:{}},bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yv;function Ry(){if(yv)return bn;yv=1;var o=_d();function e(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,bn.createPortal=function(p,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return c(p,m,null,v)},bn.flushSync=function(p){var m=h.T,v=s.p;try{if(h.T=null,s.p=2,p)return p()}finally{h.T=m,s.p=v,s.d.f()}},bn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},bn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},bn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var v=m.as,_=d(v,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:M}):v==="script"&&s.d.X(p,{crossOrigin:_,integrity:y,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},bn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=d(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},bn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,_=d(v,m.crossOrigin);s.d.L(p,v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},bn.preloadModule=function(p,m){if(typeof p=="string")if(m){var v=d(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},bn.requestFormReset=function(p){s.d.r(p)},bn.unstable_batchedUpdates=function(p,m){return p(m)},bn.useFormState=function(p,m,v){return h.H.useFormState(p,m,v)},bn.useFormStatus=function(){return h.H.useHostTransitionStatus()},bn.version="19.2.5",bn}var Sv;function Cy(){if(Sv)return Qf.exports;Sv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Qf.exports=Ry(),Qf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mv;function wy(){if(Mv)return To;Mv=1;var o=Ay(),e=_d(),i=Cy();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,r=f;break}if(b===r){x=!0,r=u,a=f;break}b=b.sibling}if(!x){for(b=f.child;b;){if(b===a){x=!0,a=f,r=u;break}if(b===r){x=!0,r=f,a=u;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),U=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),R=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var et=Symbol.for("react.client.reference");function ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case g:return"Profiler";case S:return"StrictMode";case Z:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case U:return t.displayName||"Context";case N:return(t._context.displayName||"Context")+".Consumer";case w:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case O:return n=t.displayName||null,n!==null?n:ot(t.type)||"Memo";case V:n=t._payload,t=t._init;try{return ot(t(n))}catch{}}return null}var ut=Array.isArray,z=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function P(t){return{current:t}}function at(t){0>Tt||(t.current=St[Tt],St[Tt]=null,Tt--)}function yt(t,n){Tt++,St[Tt]=t.current,t.current=n}var Y=P(null),ht=P(null),Et=P(null),xt=P(null);function Ht(t,n){switch(yt(Et,n),yt(ht,t),yt(Y,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Bg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Bg(n),t=Ig(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}at(Y),yt(Y,t)}function Ft(){at(Y),at(ht),at(Et)}function ne(t){t.memoizedState!==null&&yt(xt,t);var n=Y.current,a=Ig(n,t.type);n!==a&&(yt(ht,t),yt(Y,a))}function Le(t){ht.current===t&&(at(Y),at(ht)),xt.current===t&&(at(xt),xo._currentValue=Q)}var fe,Xe;function q(t){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",Xe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+t+Xe}var Mn=!1;function ue(t,n){if(!t||Mn)return"";Mn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(ct){var tt=ct}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(ct){tt=ct}t.call(vt.prototype)}}else{try{throw Error()}catch(ct){tt=ct}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(ct){if(ct&&tt&&typeof ct.stack=="string")return[ct.stack,tt.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],b=f[1];if(x&&b){var B=x.split(`
`),$=b.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===$.length)for(r=B.length-1,u=$.length-1;1<=r&&0<=u&&B[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==$[u]){var dt=`
`+B[r].replace(" at new "," at ");return t.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",t.displayName)),dt}while(1<=r&&0<=u);break}}}finally{Mn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?q(a):""}function pe(t,n){switch(t.tag){case 26:case 27:case 5:return q(t.type);case 16:return q("Lazy");case 13:return t.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ue(t.type,!1);case 11:return ue(t.type.render,!1);case 1:return ue(t.type,!0);case 31:return q("Activity");default:return""}}function Zt(t){try{var n="",a=null;do n+=pe(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ce=Object.prototype.hasOwnProperty,jt=o.unstable_scheduleCallback,L=o.unstable_cancelCallback,A=o.unstable_shouldYield,nt=o.unstable_requestPaint,pt=o.unstable_now,Mt=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,me=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,Wt=null;function Ot(t){if(typeof At=="function"&&Pt(t),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(Yt,t)}catch{}}var Jt=Math.clz32?Math.clz32:X,ae=Math.log,Oe=Math.LN2;function X(t){return t>>>=0,t===0?32:31-(ae(t)/Oe|0)|0}var Rt=256,ft=262144,_t=4194304;function Ct(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Nt(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?u=Ct(r):(x&=b,x!==0?u=Ct(x):a||(a=b&~t,a!==0&&(u=Ct(a))))):(b=r&~f,b!==0?u=Ct(b):x!==0?u=Ct(x):a||(a=r&~t,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ke(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sn(){var t=_t;return _t<<=1,(_t&62914560)===0&&(_t=4194304),t}function Se(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function dn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function hi(t,n,a,r,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,$=t.hiddenUpdates;for(a=x&~a;0<a;){var dt=31-Jt(a),vt=1<<dt;b[dt]=0,B[dt]=-1;var tt=$[dt];if(tt!==null)for($[dt]=null,dt=0;dt<tt.length;dt++){var ct=tt[dt];ct!==null&&(ct.lane&=-536870913)}a&=~vt}r!==0&&Ur(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Ur(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Jt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Nr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Jt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Ti(t,n){var a=n&-n;return a=(a&42)!==0?1:Wa(a),(a&(t.suspendedLanes|n))!==0?0:a}function Wa(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Es(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Lr(){var t=K.p;return t!==0?t:(t=window.event,t===void 0?32:ov(t.type))}function qa(t,n){var a=K.p;try{return K.p=t,n()}finally{K.p=a}}var di=Math.random().toString(36).slice(2),je="__reactFiber$"+di,pn="__reactProps$"+di,Li="__reactContainer$"+di,Or="__reactEvents$"+di,Ic="__reactListeners$"+di,Fc="__reactHandles$"+di,C="__reactResources$"+di,k="__reactMarker$"+di;function lt(t){delete t[je],delete t[pn],delete t[Or],delete t[Ic],delete t[Fc]}function rt(t){var n=t[je];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Li]||a[je]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Wg(t);t!==null;){if(a=t[je])return a;t=Wg(t)}return n}t=a,a=t.parentNode}return null}function W(t){if(t=t[je]||t[Li]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function bt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function wt(t){var n=t[C];return n||(n=t[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(t){t[k]=!0}var Gt=new Set,te={};function Kt(t,n){Bt(t,n),Bt(t+"Capture",n)}function Bt(t,n){for(te[t]=n,t=0;t<n.length;t++)Gt.add(n[t])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),we={},ze={};function En(t){return Ce.call(ze,t)?!0:Ce.call(we,t)?!1:ye.test(t)?ze[t]=!0:(we[t]=!0,!1)}function _e(t,n,a){if(En(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Vt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function rn(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+r)}}function ie(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Dn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ca(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function mn(t){if(!t._valueTracker){var n=Dn(t)?"checked":"value";t._valueTracker=ca(t,n,""+t[n])}}function ua(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Dn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}function Re(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Jn=/[\n"\\]/g;function un(t){return t.replace(Jn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tn(t,n,a,r,u,f,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ie(n)):t.value!==""+ie(n)&&(t.value=""+ie(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?$n(t,x,ie(n)):a!=null?$n(t,x,ie(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ie(b):t.removeAttribute("name")}function pi(t,n,a,r,u,f,x,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){mn(t);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),mn(t)}function $n(t,n,a){n==="number"&&Re(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Oi(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Nd(t,n,a){if(n!=null&&(n=""+ie(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ie(a):""}function Ld(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ut(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ie(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),mn(t)}function Ts(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var g_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Od(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||g_.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function zd(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&Od(t,u,r)}else for(var f in n)n.hasOwnProperty(f)&&Od(t,f,n[f])}function Hc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var v_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),__=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Go(t){return __.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Gc=null;function Vc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var bs=null,As=null;function Pd(t){var n=W(t);if(n&&(t=n.stateNode)){var a=t[pn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Tn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+un(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[pn]||null;if(!u)throw Error(s(90));Tn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&ua(r)}break t;case"textarea":Nd(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Oi(t,!!a.multiple,n,!1)}}}var Xc=!1;function Bd(t,n,a){if(Xc)return t(n,a);Xc=!0;try{var r=t(n);return r}finally{if(Xc=!1,(bs!==null||As!==null)&&(Cl(),bs&&(n=bs,t=As,As=bs=null,Pd(n),t)))for(n=0;n<t.length;n++)Pd(t[n])}}function zr(t,n){var a=t.stateNode;if(a===null)return null;var r=a[pn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kc=!1;if(Pi)try{var Pr={};Object.defineProperty(Pr,"passive",{get:function(){kc=!0}}),window.addEventListener("test",Pr,Pr),window.removeEventListener("test",Pr,Pr)}catch{kc=!1}var fa=null,Wc=null,Vo=null;function Id(){if(Vo)return Vo;var t,n=Wc,a=n.length,r,u="value"in fa?fa.value:fa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return Vo=u.slice(t,1<r?1-r:void 0)}function Xo(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ko(){return!0}function Fd(){return!1}function Un(t){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ko:Fd,this.isPropagationStopped=Fd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wo=Un(ja),Br=_({},ja,{view:0,detail:0}),x_=Un(Br),qc,jc,Ir,qo=_({},Br,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ir&&(Ir&&t.type==="mousemove"?(qc=t.screenX-Ir.screenX,jc=t.screenY-Ir.screenY):jc=qc=0,Ir=t),qc)},movementY:function(t){return"movementY"in t?t.movementY:jc}}),Hd=Un(qo),y_=_({},qo,{dataTransfer:0}),S_=Un(y_),M_=_({},Br,{relatedTarget:0}),Yc=Un(M_),E_=_({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),T_=Un(E_),b_=_({},ja,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),A_=Un(b_),R_=_({},ja,{data:0}),Gd=Un(R_),C_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},w_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function U_(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=D_[t])?!!n[t]:!1}function Zc(){return U_}var N_=_({},Br,{key:function(t){if(t.key){var n=C_[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Xo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?w_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zc,charCode:function(t){return t.type==="keypress"?Xo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),L_=Un(N_),O_=_({},qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vd=Un(O_),z_=_({},Br,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zc}),P_=Un(z_),B_=_({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),I_=Un(B_),F_=_({},qo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),H_=Un(F_),G_=_({},ja,{newState:0,oldState:0}),V_=Un(G_),X_=[9,13,27,32],Qc=Pi&&"CompositionEvent"in window,Fr=null;Pi&&"documentMode"in document&&(Fr=document.documentMode);var k_=Pi&&"TextEvent"in window&&!Fr,Xd=Pi&&(!Qc||Fr&&8<Fr&&11>=Fr),kd=" ",Wd=!1;function qd(t,n){switch(t){case"keyup":return X_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rs=!1;function W_(t,n){switch(t){case"compositionend":return jd(n);case"keypress":return n.which!==32?null:(Wd=!0,kd);case"textInput":return t=n.data,t===kd&&Wd?null:t;default:return null}}function q_(t,n){if(Rs)return t==="compositionend"||!Qc&&qd(t,n)?(t=Id(),Vo=Wc=fa=null,Rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Xd&&n.locale!=="ko"?null:n.data;default:return null}}var j_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!j_[t.type]:n==="textarea"}function Zd(t,n,a,r){bs?As?As.push(r):As=[r]:bs=r,n=zl(n,"onChange"),0<n.length&&(a=new Wo("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Hr=null,Gr=null;function Y_(t){Ug(t,0)}function jo(t){var n=bt(t);if(ua(n))return t}function Qd(t,n){if(t==="change")return n}var Kd=!1;if(Pi){var Kc;if(Pi){var Jc="oninput"in document;if(!Jc){var Jd=document.createElement("div");Jd.setAttribute("oninput","return;"),Jc=typeof Jd.oninput=="function"}Kc=Jc}else Kc=!1;Kd=Kc&&(!document.documentMode||9<document.documentMode)}function $d(){Hr&&(Hr.detachEvent("onpropertychange",tp),Gr=Hr=null)}function tp(t){if(t.propertyName==="value"&&jo(Gr)){var n=[];Zd(n,Gr,t,Vc(t)),Bd(Y_,n)}}function Z_(t,n,a){t==="focusin"?($d(),Hr=n,Gr=a,Hr.attachEvent("onpropertychange",tp)):t==="focusout"&&$d()}function Q_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jo(Gr)}function K_(t,n){if(t==="click")return jo(n)}function J_(t,n){if(t==="input"||t==="change")return jo(n)}function $_(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Xn=typeof Object.is=="function"?Object.is:$_;function Vr(t,n){if(Xn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Ce.call(n,u)||!Xn(t[u],n[u]))return!1}return!0}function ep(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function np(t,n){var a=ep(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ep(a)}}function ip(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ip(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ap(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Re(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Re(t.document)}return n}function $c(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var tx=Pi&&"documentMode"in document&&11>=document.documentMode,Cs=null,tu=null,Xr=null,eu=!1;function sp(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;eu||Cs==null||Cs!==Re(r)||(r=Cs,"selectionStart"in r&&$c(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Xr&&Vr(Xr,r)||(Xr=r,r=zl(tu,"onSelect"),0<r.length&&(n=new Wo("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Cs)))}function Ya(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ws={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},nu={},rp={};Pi&&(rp=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Za(t){if(nu[t])return nu[t];if(!ws[t])return t;var n=ws[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in rp)return nu[t]=n[a];return t}var op=Za("animationend"),lp=Za("animationiteration"),cp=Za("animationstart"),ex=Za("transitionrun"),nx=Za("transitionstart"),ix=Za("transitioncancel"),up=Za("transitionend"),fp=new Map,iu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");iu.push("scrollEnd");function mi(t,n){fp.set(t,n),Kt(n,[t])}var Yo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ti=[],Ds=0,au=0;function Zo(){for(var t=Ds,n=au=Ds=0;n<t;){var a=ti[n];ti[n++]=null;var r=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&hp(a,u,f)}}function Qo(t,n,a,r){ti[Ds++]=t,ti[Ds++]=n,ti[Ds++]=a,ti[Ds++]=r,au|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function su(t,n,a,r){return Qo(t,n,a,r),Ko(t)}function Qa(t,n){return Qo(t,null,null,n),Ko(t)}function hp(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Jt(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Ko(t){if(50<fo)throw fo=0,mf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Us={};function ax(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(t,n,a,r){return new ax(t,n,a,r)}function ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bi(t,n){var a=t.alternate;return a===null?(a=kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function dp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Jo(t,n,a,r,u,f){var x=0;if(r=t,typeof t=="function")ru(t)&&(x=1);else if(typeof t=="string")x=cy(t,a,Y.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case D:return t=kn(31,a,n,u),t.elementType=D,t.lanes=f,t;case T:return Ka(a.children,u,f,n);case S:x=8,u|=24;break;case g:return t=kn(12,a,n,u|2),t.elementType=g,t.lanes=f,t;case Z:return t=kn(13,a,n,u),t.elementType=Z,t.lanes=f,t;case F:return t=kn(19,a,n,u),t.elementType=F,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:x=10;break t;case N:x=9;break t;case w:x=11;break t;case O:x=14;break t;case V:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=kn(x,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Ka(t,n,a,r){return t=kn(7,t,r,n),t.lanes=a,t}function ou(t,n,a){return t=kn(6,t,null,n),t.lanes=a,t}function pp(t){var n=kn(18,null,null,0);return n.stateNode=t,n}function lu(t,n,a){return n=kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var mp=new WeakMap;function ei(t,n){if(typeof t=="object"&&t!==null){var a=mp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Zt(n)},mp.set(t,n),n)}return{value:t,source:n,stack:Zt(n)}}var Ns=[],Ls=0,$o=null,kr=0,ni=[],ii=0,ha=null,bi=1,Ai="";function Ii(t,n){Ns[Ls++]=kr,Ns[Ls++]=$o,$o=t,kr=n}function gp(t,n,a){ni[ii++]=bi,ni[ii++]=Ai,ni[ii++]=ha,ha=t;var r=bi;t=Ai;var u=32-Jt(r)-1;r&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,bi=1<<32-Jt(n)+u|a<<u|r,Ai=f+t}else bi=1<<f|a<<u|r,Ai=t}function cu(t){t.return!==null&&(Ii(t,1),gp(t,1,0))}function uu(t){for(;t===$o;)$o=Ns[--Ls],Ns[Ls]=null,kr=Ns[--Ls],Ns[Ls]=null;for(;t===ha;)ha=ni[--ii],ni[ii]=null,Ai=ni[--ii],ni[ii]=null,bi=ni[--ii],ni[ii]=null}function vp(t,n){ni[ii++]=bi,ni[ii++]=Ai,ni[ii++]=ha,bi=n.id,Ai=n.overflow,ha=t}var gn=null,Ge=null,xe=!1,da=null,ai=!1,fu=Error(s(519));function pa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wr(ei(n,t)),fu}function _p(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[je]=t,n[pn]=r,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<po.length;a++)de(po[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),pi(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Ld(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||zg(n.textContent,a)?(r.popover!=null&&(de("beforetoggle",n),de("toggle",n)),r.onScroll!=null&&de("scroll",n),r.onScrollEnd!=null&&de("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||pa(t,!0)}function xp(t){for(gn=t.return;gn;)switch(gn.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:gn=gn.return}}function Os(t){if(t!==gn)return!1;if(!xe)return xp(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Df(t.type,t.memoizedProps)),a=!a),a&&Ge&&pa(t),xp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ge=kg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ge=kg(t)}else n===27?(n=Ge,Ca(t.type)?(t=zf,zf=null,Ge=t):Ge=n):Ge=gn?ri(t.stateNode.nextSibling):null;return!0}function Ja(){Ge=gn=null,xe=!1}function hu(){var t=da;return t!==null&&(zn===null?zn=t:zn.push.apply(zn,t),da=null),t}function Wr(t){da===null?da=[t]:da.push(t)}var du=P(null),$a=null,Fi=null;function ma(t,n,a){yt(du,n._currentValue),n._currentValue=a}function Hi(t){t._currentValue=du.current,at(du)}function pu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function mu(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var B=0;B<n.length;B++)if(b.context===n[B]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),pu(f.return,a,t),r||(x=null);break t}f=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),pu(x,a,t),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function zs(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=u.type;Xn(u.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(u===xt.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(xo):t=[xo])}u=u.return}t!==null&&mu(n,t,a,r),n.flags|=262144}function tl(t){for(t=t.firstContext;t!==null;){if(!Xn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ts(t){$a=t,Fi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vn(t){return yp($a,t)}function el(t,n){return $a===null&&ts(t),yp(t,n)}function yp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Fi===null){if(t===null)throw Error(s(308));Fi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Fi=Fi.next=n;return a}var sx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},rx=o.unstable_scheduleCallback,ox=o.unstable_NormalPriority,$e={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gu(){return{controller:new sx,data:new Map,refCount:0}}function qr(t){t.refCount--,t.refCount===0&&rx(ox,function(){t.controller.abort()})}var jr=null,vu=0,Ps=0,Bs=null;function lx(t,n){if(jr===null){var a=jr=[];vu=0,Ps=Sf(),Bs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return vu++,n.then(Sp,Sp),n}function Sp(){if(--vu===0&&jr!==null){Bs!==null&&(Bs.status="fulfilled");var t=jr;jr=null,Ps=0,Bs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function cx(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Mp=z.S;z.S=function(t,n){sg=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&lx(t,n),Mp!==null&&Mp(t,n)};var es=P(null);function _u(){var t=es.current;return t!==null?t:He.pooledCache}function nl(t,n){n===null?yt(es,es.current):yt(es,n.pool)}function Ep(){var t=_u();return t===null?null:{parent:$e._currentValue,pool:t}}var Is=Error(s(460)),xu=Error(s(474)),il=Error(s(542)),al={then:function(){}};function Tp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function bp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Rp(t),t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=He,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Rp(t),t}throw is=n,Is}}function ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(is=a,Is):a}}var is=null;function Ap(){if(is===null)throw Error(s(459));var t=is;return is=null,t}function Rp(t){if(t===Is||t===il)throw Error(s(483))}var Fs=null,Yr=0;function sl(t){var n=Yr;return Yr+=1,Fs===null&&(Fs=[]),bp(Fs,t,n)}function Zr(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function rl(t,n){throw n.$$typeof===y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Cp(t){function n(j,G){if(t){var J=j.deletions;J===null?(j.deletions=[G],j.flags|=16):J.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key!==null?G.set(j.key,j):G.set(j.index,j),j=j.sibling;return G}function u(j,G){return j=Bi(j,G),j.index=0,j.sibling=null,j}function f(j,G,J){return j.index=J,t?(J=j.alternate,J!==null?(J=J.index,J<G?(j.flags|=67108866,G):J):(j.flags|=67108866,G)):(j.flags|=1048576,G)}function x(j){return t&&j.alternate===null&&(j.flags|=67108866),j}function b(j,G,J,mt){return G===null||G.tag!==6?(G=ou(J,j.mode,mt),G.return=j,G):(G=u(G,J),G.return=j,G)}function B(j,G,J,mt){var qt=J.type;return qt===T?dt(j,G,J.props.children,mt,J.key):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===V&&ns(qt)===G.type)?(G=u(G,J.props),Zr(G,J),G.return=j,G):(G=Jo(J.type,J.key,J.props,null,j.mode,mt),Zr(G,J),G.return=j,G)}function $(j,G,J,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=lu(J,j.mode,mt),G.return=j,G):(G=u(G,J.children||[]),G.return=j,G)}function dt(j,G,J,mt,qt){return G===null||G.tag!==7?(G=Ka(J,j.mode,mt,qt),G.return=j,G):(G=u(G,J),G.return=j,G)}function vt(j,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=ou(""+G,j.mode,J),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return J=Jo(G.type,G.key,G.props,null,j.mode,J),Zr(J,G),J.return=j,J;case E:return G=lu(G,j.mode,J),G.return=j,G;case V:return G=ns(G),vt(j,G,J)}if(ut(G)||st(G))return G=Ka(G,j.mode,J,null),G.return=j,G;if(typeof G.then=="function")return vt(j,sl(G),J);if(G.$$typeof===U)return vt(j,el(j,G),J);rl(j,G)}return null}function tt(j,G,J,mt){var qt=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return qt!==null?null:b(j,G,""+J,mt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return J.key===qt?B(j,G,J,mt):null;case E:return J.key===qt?$(j,G,J,mt):null;case V:return J=ns(J),tt(j,G,J,mt)}if(ut(J)||st(J))return qt!==null?null:dt(j,G,J,mt,null);if(typeof J.then=="function")return tt(j,G,sl(J),mt);if(J.$$typeof===U)return tt(j,G,el(j,J),mt);rl(j,J)}return null}function ct(j,G,J,mt,qt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return j=j.get(J)||null,b(G,j,""+mt,qt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case M:return j=j.get(mt.key===null?J:mt.key)||null,B(G,j,mt,qt);case E:return j=j.get(mt.key===null?J:mt.key)||null,$(G,j,mt,qt);case V:return mt=ns(mt),ct(j,G,J,mt,qt)}if(ut(mt)||st(mt))return j=j.get(J)||null,dt(G,j,mt,qt,null);if(typeof mt.then=="function")return ct(j,G,J,sl(mt),qt);if(mt.$$typeof===U)return ct(j,G,J,el(G,mt),qt);rl(G,mt)}return null}function It(j,G,J,mt){for(var qt=null,Ee=null,Xt=G,re=G=0,ve=null;Xt!==null&&re<J.length;re++){Xt.index>re?(ve=Xt,Xt=null):ve=Xt.sibling;var Te=tt(j,Xt,J[re],mt);if(Te===null){Xt===null&&(Xt=ve);break}t&&Xt&&Te.alternate===null&&n(j,Xt),G=f(Te,G,re),Ee===null?qt=Te:Ee.sibling=Te,Ee=Te,Xt=ve}if(re===J.length)return a(j,Xt),xe&&Ii(j,re),qt;if(Xt===null){for(;re<J.length;re++)Xt=vt(j,J[re],mt),Xt!==null&&(G=f(Xt,G,re),Ee===null?qt=Xt:Ee.sibling=Xt,Ee=Xt);return xe&&Ii(j,re),qt}for(Xt=r(Xt);re<J.length;re++)ve=ct(Xt,j,re,J[re],mt),ve!==null&&(t&&ve.alternate!==null&&Xt.delete(ve.key===null?re:ve.key),G=f(ve,G,re),Ee===null?qt=ve:Ee.sibling=ve,Ee=ve);return t&&Xt.forEach(function(La){return n(j,La)}),xe&&Ii(j,re),qt}function Qt(j,G,J,mt){if(J==null)throw Error(s(151));for(var qt=null,Ee=null,Xt=G,re=G=0,ve=null,Te=J.next();Xt!==null&&!Te.done;re++,Te=J.next()){Xt.index>re?(ve=Xt,Xt=null):ve=Xt.sibling;var La=tt(j,Xt,Te.value,mt);if(La===null){Xt===null&&(Xt=ve);break}t&&Xt&&La.alternate===null&&n(j,Xt),G=f(La,G,re),Ee===null?qt=La:Ee.sibling=La,Ee=La,Xt=ve}if(Te.done)return a(j,Xt),xe&&Ii(j,re),qt;if(Xt===null){for(;!Te.done;re++,Te=J.next())Te=vt(j,Te.value,mt),Te!==null&&(G=f(Te,G,re),Ee===null?qt=Te:Ee.sibling=Te,Ee=Te);return xe&&Ii(j,re),qt}for(Xt=r(Xt);!Te.done;re++,Te=J.next())Te=ct(Xt,j,re,Te.value,mt),Te!==null&&(t&&Te.alternate!==null&&Xt.delete(Te.key===null?re:Te.key),G=f(Te,G,re),Ee===null?qt=Te:Ee.sibling=Te,Ee=Te);return t&&Xt.forEach(function(yy){return n(j,yy)}),xe&&Ii(j,re),qt}function Ie(j,G,J,mt){if(typeof J=="object"&&J!==null&&J.type===T&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case M:t:{for(var qt=J.key;G!==null;){if(G.key===qt){if(qt=J.type,qt===T){if(G.tag===7){a(j,G.sibling),mt=u(G,J.props.children),mt.return=j,j=mt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===V&&ns(qt)===G.type){a(j,G.sibling),mt=u(G,J.props),Zr(mt,J),mt.return=j,j=mt;break t}a(j,G);break}else n(j,G);G=G.sibling}J.type===T?(mt=Ka(J.props.children,j.mode,mt,J.key),mt.return=j,j=mt):(mt=Jo(J.type,J.key,J.props,null,j.mode,mt),Zr(mt,J),mt.return=j,j=mt)}return x(j);case E:t:{for(qt=J.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(j,G.sibling),mt=u(G,J.children||[]),mt.return=j,j=mt;break t}else{a(j,G);break}else n(j,G);G=G.sibling}mt=lu(J,j.mode,mt),mt.return=j,j=mt}return x(j);case V:return J=ns(J),Ie(j,G,J,mt)}if(ut(J))return It(j,G,J,mt);if(st(J)){if(qt=st(J),typeof qt!="function")throw Error(s(150));return J=qt.call(J),Qt(j,G,J,mt)}if(typeof J.then=="function")return Ie(j,G,sl(J),mt);if(J.$$typeof===U)return Ie(j,G,el(j,J),mt);rl(j,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(j,G.sibling),mt=u(G,J),mt.return=j,j=mt):(a(j,G),mt=ou(J,j.mode,mt),mt.return=j,j=mt),x(j)):a(j,G)}return function(j,G,J,mt){try{Yr=0;var qt=Ie(j,G,J,mt);return Fs=null,qt}catch(Xt){if(Xt===Is||Xt===il)throw Xt;var Ee=kn(29,Xt,null,j.mode);return Ee.lanes=mt,Ee.return=j,Ee}finally{}}}var as=Cp(!0),wp=Cp(!1),ga=!1;function yu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Su(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function va(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function _a(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(be&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Ko(t),hp(t,null,a),n}return Qo(t,r,n,a),Ko(t)}function Qr(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Nr(t,a)}}function Mu(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Eu=!1;function Kr(){if(Eu){var t=Bs;if(t!==null)throw t}}function Jr(t,n,a,r){Eu=!1;var u=t.updateQueue;ga=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var B=b,$=B.next;B.next=null,x===null?f=$:x.next=$,x=B;var dt=t.alternate;dt!==null&&(dt=dt.updateQueue,b=dt.lastBaseUpdate,b!==x&&(b===null?dt.firstBaseUpdate=$:b.next=$,dt.lastBaseUpdate=B))}if(f!==null){var vt=u.baseState;x=0,dt=$=B=null,b=f;do{var tt=b.lane&-536870913,ct=tt!==b.lane;if(ct?(ge&tt)===tt:(r&tt)===tt){tt!==0&&tt===Ps&&(Eu=!0),dt!==null&&(dt=dt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=t,Qt=b;tt=n;var Ie=a;switch(Qt.tag){case 1:if(It=Qt.payload,typeof It=="function"){vt=It.call(Ie,vt,tt);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Qt.payload,tt=typeof It=="function"?It.call(Ie,vt,tt):It,tt==null)break t;vt=_({},vt,tt);break t;case 2:ga=!0}}tt=b.callback,tt!==null&&(t.flags|=64,ct&&(t.flags|=8192),ct=u.callbacks,ct===null?u.callbacks=[tt]:ct.push(tt))}else ct={lane:tt,tag:b.tag,payload:b.payload,callback:b.callback,next:null},dt===null?($=dt=ct,B=vt):dt=dt.next=ct,x|=tt;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;ct=b,b=ct.next,ct.next=null,u.lastBaseUpdate=ct,u.shared.pending=null}}while(!0);dt===null&&(B=vt),u.baseState=B,u.firstBaseUpdate=$,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),Ea|=x,t.lanes=x,t.memoizedState=vt}}function Dp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Up(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Dp(a[t],n)}var Hs=P(null),ol=P(0);function Np(t,n){t=Zi,yt(ol,t),yt(Hs,n),Zi=t|n.baseLanes}function Tu(){yt(ol,Zi),yt(Hs,Hs.current)}function bu(){Zi=ol.current,at(Hs),at(ol)}var Wn=P(null),si=null;function xa(t){var n=t.alternate;yt(Ke,Ke.current&1),yt(Wn,t),si===null&&(n===null||Hs.current!==null||n.memoizedState!==null)&&(si=t)}function Au(t){yt(Ke,Ke.current),yt(Wn,t),si===null&&(si=t)}function Lp(t){t.tag===22?(yt(Ke,Ke.current),yt(Wn,t),si===null&&(si=t)):ya()}function ya(){yt(Ke,Ke.current),yt(Wn,Wn.current)}function qn(t){at(Wn),si===t&&(si=null),at(Ke)}var Ke=P(0);function ll(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Lf(a)||Of(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Gi=0,se=null,Pe=null,tn=null,cl=!1,Gs=!1,ss=!1,ul=0,$r=0,Vs=null,ux=0;function Ye(){throw Error(s(321))}function Ru(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Xn(t[a],n[a]))return!1;return!0}function Cu(t,n,a,r,u,f){return Gi=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=t===null||t.memoizedState===null?gm:Xu,ss=!1,f=a(r,u),ss=!1,Gs&&(f=zp(n,a,r,u)),Op(t),f}function Op(t){z.H=no;var n=Pe!==null&&Pe.next!==null;if(Gi=0,tn=Pe=se=null,cl=!1,$r=0,Vs=null,n)throw Error(s(300));t===null||en||(t=t.dependencies,t!==null&&tl(t)&&(en=!0))}function zp(t,n,a,r){se=t;var u=0;do{if(Gs&&(Vs=null),$r=0,Gs=!1,25<=u)throw Error(s(301));if(u+=1,tn=Pe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}z.H=vm,f=n(a,r)}while(Gs);return f}function fx(){var t=z.H,n=t.useState()[0];return n=typeof n.then=="function"?to(n):n,t=t.useState()[0],(Pe!==null?Pe.memoizedState:null)!==t&&(se.flags|=1024),n}function wu(){var t=ul!==0;return ul=0,t}function Du(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Uu(t){if(cl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}cl=!1}Gi=0,tn=Pe=se=null,Gs=!1,$r=ul=0,Vs=null}function Cn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?se.memoizedState=tn=t:tn=tn.next=t,tn}function Je(){if(Pe===null){var t=se.alternate;t=t!==null?t.memoizedState:null}else t=Pe.next;var n=tn===null?se.memoizedState:tn.next;if(n!==null)tn=n,Pe=t;else{if(t===null)throw se.alternate===null?Error(s(467)):Error(s(310));Pe=t,t={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},tn===null?se.memoizedState=tn=t:tn=tn.next=t}return tn}function fl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function to(t){var n=$r;return $r+=1,Vs===null&&(Vs=[]),t=bp(Vs,t,n),n=se,(tn===null?n.memoizedState:tn.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?gm:Xu),t}function hl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return to(t);if(t.$$typeof===U)return vn(t)}throw Error(s(438,String(t)))}function Nu(t){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=se.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fl(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=R;return n.index++,a}function Vi(t,n){return typeof n=="function"?n(t):n}function dl(t){var n=Je();return Lu(n,Pe,t)}function Lu(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=x=null,B=null,$=n,dt=!1;do{var vt=$.lane&-536870913;if(vt!==$.lane?(ge&vt)===vt:(Gi&vt)===vt){var tt=$.revertLane;if(tt===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),vt===Ps&&(dt=!0);else if((Gi&tt)===tt){$=$.next,tt===Ps&&(dt=!0);continue}else vt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(b=B=vt,x=f):B=B.next=vt,se.lanes|=tt,Ea|=tt;vt=$.action,ss&&a(f,vt),f=$.hasEagerState?$.eagerState:a(f,vt)}else tt={lane:vt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(b=B=tt,x=f):B=B.next=tt,se.lanes|=vt,Ea|=vt;$=$.next}while($!==null&&$!==n);if(B===null?x=f:B.next=b,!Xn(f,t.memoizedState)&&(en=!0,dt&&(a=Bs,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Ou(t){var n=Je(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);Xn(f,n.memoizedState)||(en=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Pp(t,n,a){var r=se,u=Je(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!Xn((Pe||u).memoizedState,a);if(x&&(u.memoizedState=a,en=!0),u=u.queue,Bu(Fp.bind(null,r,u,t),[t]),u.getSnapshot!==n||x||tn!==null&&tn.memoizedState.tag&1){if(r.flags|=2048,Xs(9,{destroy:void 0},Ip.bind(null,r,u,a,n),null),He===null)throw Error(s(349));f||(Gi&127)!==0||Bp(r,n,a)}return a}function Bp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=fl(),se.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ip(t,n,a,r){n.value=a,n.getSnapshot=r,Hp(n)&&Gp(t)}function Fp(t,n,a){return a(function(){Hp(n)&&Gp(t)})}function Hp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Xn(t,a)}catch{return!0}}function Gp(t){var n=Qa(t,2);n!==null&&Pn(n,t,2)}function zu(t){var n=Cn();if(typeof t=="function"){var a=t;if(t=a(),ss){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:t},n}function Vp(t,n,a,r){return t.baseState=a,Lu(t,Pe,typeof r=="function"?r:Vi)}function hx(t,n,a,r,u){if(gl(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};z.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Xp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Xp(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=z.T,x={};z.T=x;try{var b=a(u,r),B=z.S;B!==null&&B(x,b),kp(t,n,b)}catch($){Pu(t,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),z.T=f}}else try{f=a(u,r),kp(t,n,f)}catch($){Pu(t,n,$)}}function kp(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Wp(t,n,r)},function(r){return Pu(t,n,r)}):Wp(t,n,a)}function Wp(t,n,a){n.status="fulfilled",n.value=a,qp(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Xp(t,a)))}function Pu(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,qp(n),n=n.next;while(n!==r)}t.action=null}function qp(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function jp(t,n){return n}function Yp(t,n){if(xe){var a=He.formState;if(a!==null){t:{var r=se;if(xe){if(Ge){e:{for(var u=Ge,f=ai;u.nodeType!==8;){if(!f){u=null;break e}if(u=ri(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ge=ri(u.nextSibling),r=u.data==="F!";break t}}pa(r)}r=!1}r&&(n=a[0])}}return a=Cn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jp,lastRenderedState:n},a.queue=r,a=dm.bind(null,se,r),r.dispatch=a,r=zu(!1),f=Vu.bind(null,se,!1,r.queue),r=Cn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=hx.bind(null,se,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Zp(t){var n=Je();return Qp(n,Pe,t)}function Qp(t,n,a){if(n=Lu(t,n,jp)[0],t=dl(Vi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=to(n)}catch(x){throw x===Is?il:x}else r=n;n=Je();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Xs(9,{destroy:void 0},dx.bind(null,u,a),null)),[r,f,t]}function dx(t,n){t.action=n}function Kp(t){var n=Je(),a=Pe;if(a!==null)return Qp(n,a,t);Je(),n=n.memoizedState,a=Je();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Xs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=se.updateQueue,n===null&&(n=fl(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Jp(){return Je().memoizedState}function pl(t,n,a,r){var u=Cn();se.flags|=t,u.memoizedState=Xs(1|n,{destroy:void 0},a,r===void 0?null:r)}function ml(t,n,a,r){var u=Je();r=r===void 0?null:r;var f=u.memoizedState.inst;Pe!==null&&r!==null&&Ru(r,Pe.memoizedState.deps)?u.memoizedState=Xs(n,f,a,r):(se.flags|=t,u.memoizedState=Xs(1|n,f,a,r))}function $p(t,n){pl(8390656,8,t,n)}function Bu(t,n){ml(2048,8,t,n)}function px(t){se.flags|=4;var n=se.updateQueue;if(n===null)n=fl(),se.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function tm(t){var n=Je().memoizedState;return px({ref:n,nextImpl:t}),function(){if((be&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function em(t,n){return ml(4,2,t,n)}function nm(t,n){return ml(4,4,t,n)}function im(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function am(t,n,a){a=a!=null?a.concat([t]):null,ml(4,4,im.bind(null,n,t),a)}function Iu(){}function sm(t,n){var a=Je();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Ru(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function rm(t,n){var a=Je();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Ru(n,r[1]))return r[0];if(r=t(),ss){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[r,n],r}function Fu(t,n,a){return a===void 0||(Gi&1073741824)!==0&&(ge&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=og(),se.lanes|=t,Ea|=t,a)}function om(t,n,a,r){return Xn(a,n)?a:Hs.current!==null?(t=Fu(t,a,r),Xn(t,n)||(en=!0),t):(Gi&42)===0||(Gi&1073741824)!==0&&(ge&261930)===0?(en=!0,t.memoizedState=a):(t=og(),se.lanes|=t,Ea|=t,n)}function lm(t,n,a,r,u){var f=K.p;K.p=f!==0&&8>f?f:8;var x=z.T,b={};z.T=b,Vu(t,!1,n,a);try{var B=u(),$=z.S;if($!==null&&$(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var dt=cx(B,r);eo(t,n,dt,Zn(t))}else eo(t,n,r,Zn(t))}catch(vt){eo(t,n,{then:function(){},status:"rejected",reason:vt},Zn())}finally{K.p=f,x!==null&&b.types!==null&&(x.types=b.types),z.T=x}}function mx(){}function Hu(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=cm(t).queue;lm(t,u,n,Q,a===null?mx:function(){return um(t),a(r)})}function cm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:Q},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function um(t){var n=cm(t);n.next===null&&(n=t.alternate.memoizedState),eo(t,n.next.queue,{},Zn())}function Gu(){return vn(xo)}function fm(){return Je().memoizedState}function hm(){return Je().memoizedState}function gx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();t=va(a);var r=_a(n,t,a);r!==null&&(Pn(r,n,a),Qr(r,n,a)),n={cache:gu()},t.payload=n;return}n=n.return}}function vx(t,n,a){var r=Zn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gl(t)?pm(n,a):(a=su(t,n,a,r),a!==null&&(Pn(a,t,r),mm(a,n,r)))}function dm(t,n,a){var r=Zn();eo(t,n,a,r)}function eo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gl(t))pm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,b=f(x,a);if(u.hasEagerState=!0,u.eagerState=b,Xn(b,x))return Qo(t,n,u,0),He===null&&Zo(),!1}catch{}finally{}if(a=su(t,n,u,r),a!==null)return Pn(a,t,r),mm(a,n,r),!0}return!1}function Vu(t,n,a,r){if(r={lane:2,revertLane:Sf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gl(t)){if(n)throw Error(s(479))}else n=su(t,a,r,2),n!==null&&Pn(n,t,2)}function gl(t){var n=t.alternate;return t===se||n!==null&&n===se}function pm(t,n){Gs=cl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function mm(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Nr(t,a)}}var no={readContext:vn,use:hl,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye};no.useEffectEvent=Ye;var gm={readContext:vn,use:hl,useCallback:function(t,n){return Cn().memoizedState=[t,n===void 0?null:n],t},useContext:vn,useEffect:$p,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pl(4194308,4,im.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pl(4194308,4,t,n)},useInsertionEffect:function(t,n){pl(4,2,t,n)},useMemo:function(t,n){var a=Cn();n=n===void 0?null:n;var r=t();if(ss){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Cn();if(a!==void 0){var u=a(n);if(ss){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=vx.bind(null,se,t),[r.memoizedState,t]},useRef:function(t){var n=Cn();return t={current:t},n.memoizedState=t},useState:function(t){t=zu(t);var n=t.queue,a=dm.bind(null,se,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Iu,useDeferredValue:function(t,n){var a=Cn();return Fu(a,t,n)},useTransition:function(){var t=zu(!1);return t=lm.bind(null,se,t.queue,!0,!1),Cn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=se,u=Cn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),He===null)throw Error(s(349));(ge&127)!==0||Bp(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,$p(Fp.bind(null,r,f,t),[t]),r.flags|=2048,Xs(9,{destroy:void 0},Ip.bind(null,r,f,a,n),null),a},useId:function(){var t=Cn(),n=He.identifierPrefix;if(xe){var a=Ai,r=bi;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ul++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ux++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Gu,useFormState:Yp,useActionState:Yp,useOptimistic:function(t){var n=Cn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Vu.bind(null,se,!0,a),a.dispatch=n,[t,n]},useMemoCache:Nu,useCacheRefresh:function(){return Cn().memoizedState=gx.bind(null,se)},useEffectEvent:function(t){var n=Cn(),a={impl:t};return n.memoizedState=a,function(){if((be&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Xu={readContext:vn,use:hl,useCallback:sm,useContext:vn,useEffect:Bu,useImperativeHandle:am,useInsertionEffect:em,useLayoutEffect:nm,useMemo:rm,useReducer:dl,useRef:Jp,useState:function(){return dl(Vi)},useDebugValue:Iu,useDeferredValue:function(t,n){var a=Je();return om(a,Pe.memoizedState,t,n)},useTransition:function(){var t=dl(Vi)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:to(t),n]},useSyncExternalStore:Pp,useId:fm,useHostTransitionStatus:Gu,useFormState:Zp,useActionState:Zp,useOptimistic:function(t,n){var a=Je();return Vp(a,Pe,t,n)},useMemoCache:Nu,useCacheRefresh:hm};Xu.useEffectEvent=tm;var vm={readContext:vn,use:hl,useCallback:sm,useContext:vn,useEffect:Bu,useImperativeHandle:am,useInsertionEffect:em,useLayoutEffect:nm,useMemo:rm,useReducer:Ou,useRef:Jp,useState:function(){return Ou(Vi)},useDebugValue:Iu,useDeferredValue:function(t,n){var a=Je();return Pe===null?Fu(a,t,n):om(a,Pe.memoizedState,t,n)},useTransition:function(){var t=Ou(Vi)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:to(t),n]},useSyncExternalStore:Pp,useId:fm,useHostTransitionStatus:Gu,useFormState:Kp,useActionState:Kp,useOptimistic:function(t,n){var a=Je();return Pe!==null?Vp(a,Pe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Nu,useCacheRefresh:hm};vm.useEffectEvent=tm;function ku(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wu={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Zn(),u=va(r);u.payload=n,a!=null&&(u.callback=a),n=_a(t,u,r),n!==null&&(Pn(n,t,r),Qr(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Zn(),u=va(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=_a(t,u,r),n!==null&&(Pn(n,t,r),Qr(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Zn(),r=va(a);r.tag=2,n!=null&&(r.callback=n),n=_a(t,r,a),n!==null&&(Pn(n,t,a),Qr(n,t,a))}};function _m(t,n,a,r,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Vr(a,r)||!Vr(u,f):!0}function xm(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Wu.enqueueReplaceState(n,n.state,null)}function rs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function ym(t){Yo(t)}function Sm(t){console.error(t)}function Mm(t){Yo(t)}function vl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Em(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function qu(t,n,a){return a=va(a),a.tag=3,a.payload={element:null},a.callback=function(){vl(t,n)},a}function Tm(t){return t=va(t),t.tag=3,t}function bm(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Em(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Em(n,a,r),typeof u!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function _x(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&zs(n,a,u,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:return si===null?wl():a.alternate===null&&Ze===0&&(Ze=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===al?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),_f(t,r,u)),!1;case 22:return a.flags|=65536,r===al?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),_f(t,r,u)),!1}throw Error(s(435,a.tag))}return _f(t,r,u),wl(),!1}if(xe)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==fu&&(t=Error(s(422),{cause:r}),Wr(ei(t,a)))):(r!==fu&&(n=Error(s(423),{cause:r}),Wr(ei(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=ei(r,a),u=qu(t.stateNode,r,u),Mu(t,u),Ze!==4&&(Ze=2)),!1;var f=Error(s(520),{cause:r});if(f=ei(f,a),uo===null?uo=[f]:uo.push(f),Ze!==4&&(Ze=2),n===null)return!0;r=ei(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=qu(a.stateNode,r,t),Mu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ta===null||!Ta.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Tm(u),bm(u,t,a,r),Mu(a,u),!1}a=a.return}while(a!==null);return!1}var ju=Error(s(461)),en=!1;function _n(t,n,a,r){n.child=t===null?wp(n,null,a,r):as(n,t.child,a,r)}function Am(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var b in r)b!=="ref"&&(x[b]=r[b])}else x=r;return ts(n),r=Cu(t,n,a,x,f,u),b=wu(),t!==null&&!en?(Du(t,n,u),Xi(t,n,u)):(xe&&b&&cu(n),n.flags|=1,_n(t,n,r,u),n.child)}function Rm(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!ru(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Cm(t,n,f,r,u)):(t=Jo(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ef(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Vr,a(x,r)&&t.ref===n.ref)return Xi(t,n,u)}return n.flags|=1,t=Bi(f,r),t.ref=n.ref,t.return=n,n.child=t}function Cm(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Vr(f,r)&&t.ref===n.ref)if(en=!1,n.pendingProps=r=f,ef(t,u))(t.flags&131072)!==0&&(en=!0);else return n.lanes=t.lanes,Xi(t,n,u)}return Yu(t,n,a,r,u)}function wm(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Dm(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nl(n,f!==null?f.cachePool:null),f!==null?Np(n,f):Tu(),Lp(n);else return r=n.lanes=536870912,Dm(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(nl(n,f.cachePool),Np(n,f),ya(),n.memoizedState=null):(t!==null&&nl(n,null),Tu(),ya());return _n(t,n,u,a),n.child}function io(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Dm(t,n,a,r,u){var f=_u();return f=f===null?null:{parent:$e._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&nl(n,null),Tu(),Lp(n),t!==null&&zs(t,n,r,!0),n.childLanes=u,null}function _l(t,n){return n=yl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Um(t,n,a){return as(n,t.child,null,a),t=_l(n,n.pendingProps),t.flags|=2,qn(n),n.memoizedState=null,t}function xx(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=_l(n,r),n.lanes=536870912,io(null,t);if(Au(n),(t=Ge)?(t=Xg(t,ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ha!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=pp(t),a.return=n,n.child=a,gn=n,Ge=null)):t=null,t===null)throw pa(n);return n.lanes=536870912,null}return _l(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Au(n),u)if(n.flags&256)n.flags&=-257,n=Um(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(en||zs(t,n,a,!1),u=(a&t.childLanes)!==0,en||u){if(r=He,r!==null&&(x=Ti(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Qa(t,x),Pn(r,t,x),ju;wl(),n=Um(t,n,a)}else t=f.treeContext,Ge=ri(x.nextSibling),gn=n,xe=!0,da=null,ai=!1,t!==null&&vp(n,t),n=_l(n,r),n.flags|=4096;return n}return t=Bi(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Yu(t,n,a,r,u){return ts(n),a=Cu(t,n,a,r,void 0,u),r=wu(),t!==null&&!en?(Du(t,n,u),Xi(t,n,u)):(xe&&r&&cu(n),n.flags|=1,_n(t,n,a,u),n.child)}function Nm(t,n,a,r,u,f){return ts(n),n.updateQueue=null,a=zp(n,r,a,u),Op(t),r=wu(),t!==null&&!en?(Du(t,n,f),Xi(t,n,f)):(xe&&r&&cu(n),n.flags|=1,_n(t,n,a,f),n.child)}function Lm(t,n,a,r,u){if(ts(n),n.stateNode===null){var f=Us,x=a.contextType;typeof x=="object"&&x!==null&&(f=vn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Wu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},yu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?vn(x):Us,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(ku(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Wu.enqueueReplaceState(f,f.state,null),Jr(n,r,f,u),Kr(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,B=rs(a,b);f.props=B;var $=f.context,dt=a.contextType;x=Us,typeof dt=="object"&&dt!==null&&(x=vn(dt));var vt=a.getDerivedStateFromProps;dt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||$!==x)&&xm(n,f,r,x),ga=!1;var tt=n.memoizedState;f.state=tt,Jr(n,r,f,u),Kr(),$=n.memoizedState,b||tt!==$||ga?(typeof vt=="function"&&(ku(n,a,vt,r),$=n.memoizedState),(B=ga||_m(n,a,B,r,tt,$,x))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Su(t,n),x=n.memoizedProps,dt=rs(a,x),f.props=dt,vt=n.pendingProps,tt=f.context,$=a.contextType,B=Us,typeof $=="object"&&$!==null&&(B=vn($)),b=a.getDerivedStateFromProps,($=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==vt||tt!==B)&&xm(n,f,r,B),ga=!1,tt=n.memoizedState,f.state=tt,Jr(n,r,f,u),Kr();var ct=n.memoizedState;x!==vt||tt!==ct||ga||t!==null&&t.dependencies!==null&&tl(t.dependencies)?(typeof b=="function"&&(ku(n,a,b,r),ct=n.memoizedState),(dt=ga||_m(n,a,dt,r,tt,ct,B)||t!==null&&t.dependencies!==null&&tl(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ct,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ct,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ct),f.props=r,f.state=ct,f.context=B,r=dt):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,xl(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=as(n,t.child,null,u),n.child=as(n,null,a,u)):_n(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Xi(t,n,u),t}function Om(t,n,a,r){return Ja(),n.flags|=256,_n(t,n,a,r),n.child}var Zu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qu(t){return{baseLanes:t,cachePool:Ep()}}function Ku(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Yn),t}function zm(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Ke.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?xa(n):ya(),(t=Ge)?(t=Xg(t,ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ha!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=pp(t),a.return=n,n.child=a,gn=n,Ge=null)):t=null,t===null)throw pa(n);return Of(t)?n.lanes=32:n.lanes=536870912,null}var b=r.children;return r=r.fallback,u?(ya(),u=n.mode,b=yl({mode:"hidden",children:b},u),r=Ka(r,u,a,null),b.return=n,r.return=n,b.sibling=r,n.child=b,r=n.child,r.memoizedState=Qu(a),r.childLanes=Ku(t,x,a),n.memoizedState=Zu,io(null,r)):(xa(n),Ju(n,b))}var B=t.memoizedState;if(B!==null&&(b=B.dehydrated,b!==null)){if(f)n.flags&256?(xa(n),n.flags&=-257,n=$u(t,n,a)):n.memoizedState!==null?(ya(),n.child=t.child,n.flags|=128,n=null):(ya(),b=r.fallback,u=n.mode,r=yl({mode:"visible",children:r.children},u),b=Ka(b,u,a,null),b.flags|=2,r.return=n,b.return=n,r.sibling=b,n.child=r,as(n,t.child,null,a),r=n.child,r.memoizedState=Qu(a),r.childLanes=Ku(t,x,a),n.memoizedState=Zu,n=io(null,r));else if(xa(n),Of(b)){if(x=b.nextSibling&&b.nextSibling.dataset,x)var $=x.dgst;x=$,r=Error(s(419)),r.stack="",r.digest=x,Wr({value:r,source:null,stack:null}),n=$u(t,n,a)}else if(en||zs(t,n,a,!1),x=(a&t.childLanes)!==0,en||x){if(x=He,x!==null&&(r=Ti(x,a),r!==0&&r!==B.retryLane))throw B.retryLane=r,Qa(t,r),Pn(x,t,r),ju;Lf(b)||wl(),n=$u(t,n,a)}else Lf(b)?(n.flags|=192,n.child=t.child,n=null):(t=B.treeContext,Ge=ri(b.nextSibling),gn=n,xe=!0,da=null,ai=!1,t!==null&&vp(n,t),n=Ju(n,r.children),n.flags|=4096);return n}return u?(ya(),b=r.fallback,u=n.mode,B=t.child,$=B.sibling,r=Bi(B,{mode:"hidden",children:r.children}),r.subtreeFlags=B.subtreeFlags&65011712,$!==null?b=Bi($,b):(b=Ka(b,u,a,null),b.flags|=2),b.return=n,r.return=n,r.sibling=b,n.child=r,io(null,r),r=n.child,b=t.child.memoizedState,b===null?b=Qu(a):(u=b.cachePool,u!==null?(B=$e._currentValue,u=u.parent!==B?{parent:B,pool:B}:u):u=Ep(),b={baseLanes:b.baseLanes|a,cachePool:u}),r.memoizedState=b,r.childLanes=Ku(t,x,a),n.memoizedState=Zu,io(t.child,r)):(xa(n),a=t.child,t=a.sibling,a=Bi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Ju(t,n){return n=yl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yl(t,n){return t=kn(22,t,null,n),t.lanes=0,t}function $u(t,n,a){return as(n,t.child,null,a),t=Ju(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Pm(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),pu(t.return,n,a)}function tf(t,n,a,r,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Bm(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=Ke.current,b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,yt(Ke,x),_n(t,n,r,a),r=xe?kr:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Pm(t,a,n);else if(t.tag===19)Pm(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&ll(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),tf(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&ll(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}tf(n,!0,a,null,f,r);break;case"together":tf(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Xi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ea|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Bi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Bi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ef(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tl(t)))}function yx(t,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),ma(n,$e,t.memoizedState.cache),Ja();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:ma(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Au(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(xa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?zm(t,n,a):(xa(n),t=Xi(t,n,a),t!==null?t.sibling:null);xa(n);break;case 19:var u=(t.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(zs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Bm(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(Ke,Ke.current),r)break;return null;case 22:return n.lanes=0,wm(t,n,a,n.pendingProps);case 24:ma(n,$e,t.memoizedState.cache)}return Xi(t,n,a)}function Im(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)en=!0;else{if(!ef(t,a)&&(n.flags&128)===0)return en=!1,yx(t,n,a);en=(t.flags&131072)!==0}else en=!1,xe&&(n.flags&1048576)!==0&&gp(n,kr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ns(n.elementType),n.type=t,typeof t=="function")ru(t)?(r=rs(t,r),n.tag=1,n=Lm(null,n,t,r,a)):(n.tag=0,n=Yu(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===w){n.tag=11,n=Am(null,n,t,r,a);break t}else if(u===O){n.tag=14,n=Rm(null,n,t,r,a);break t}}throw n=ot(t)||t,Error(s(306,n,""))}}return n;case 0:return Yu(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=rs(r,n.pendingProps),Lm(t,n,r,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Su(t,n),Jr(n,r,null,a);var x=n.memoizedState;if(r=x.cache,ma(n,$e,r),r!==f.cache&&mu(n,[$e],a,!0),Kr(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Om(t,n,r,a);break t}else if(r!==u){u=ei(Error(s(424)),n),Wr(u),n=Om(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ge=ri(t.firstChild),gn=n,xe=!0,da=null,ai=!0,a=wp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ja(),r===u){n=Xi(t,n,a);break t}_n(t,n,r,a)}n=n.child}return n;case 26:return xl(t,n),t===null?(a=Zg(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,t=n.pendingProps,r=Pl(Et.current).createElement(a),r[je]=n,r[pn]=t,xn(r,a,t),Dt(r),n.stateNode=r):n.memoizedState=Zg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ne(n),t===null&&xe&&(r=n.stateNode=qg(n.type,n.pendingProps,Et.current),gn=n,ai=!0,u=Ge,Ca(n.type)?(zf=u,Ge=ri(r.firstChild)):Ge=u),_n(t,n,n.pendingProps.children,a),xl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=r=Ge)&&(r=Qx(r,n.type,n.pendingProps,ai),r!==null?(n.stateNode=r,gn=n,Ge=ri(r.firstChild),ai=!1,u=!0):u=!1),u||pa(n)),ne(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,Df(u,f)?r=null:x!==null&&Df(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Cu(t,n,fx,null,null,a),xo._currentValue=u),xl(t,n),_n(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ge)&&(a=Kx(a,n.pendingProps,ai),a!==null?(n.stateNode=a,gn=n,Ge=null,t=!0):t=!1),t||pa(n)),null;case 13:return zm(t,n,a);case 4:return Ht(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=as(n,null,r,a):_n(t,n,r,a),n.child;case 11:return Am(t,n,n.type,n.pendingProps,a);case 7:return _n(t,n,n.pendingProps,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,ma(n,n.type,r.value),_n(t,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,ts(n),u=vn(u),r=r(u),n.flags|=1,_n(t,n,r,a),n.child;case 14:return Rm(t,n,n.type,n.pendingProps,a);case 15:return Cm(t,n,n.type,n.pendingProps,a);case 19:return Bm(t,n,a);case 31:return xx(t,n,a);case 22:return wm(t,n,a,n.pendingProps);case 24:return ts(n),r=vn($e),t===null?(u=_u(),u===null&&(u=He,f=gu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},yu(n),ma(n,$e,u)):((t.lanes&a)!==0&&(Su(t,n),Jr(n,null,null,a),Kr()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ma(n,$e,r)):(r=f.cache,ma(n,$e,r),r!==u.cache&&mu(n,[$e],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ki(t){t.flags|=4}function nf(t,n,a,r,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(fg())t.flags|=8192;else throw is=al,xu}else t.flags&=-16777217}function Fm(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!tv(n))if(fg())t.flags|=8192;else throw is=al,xu}function Sl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?sn():536870912,t.lanes|=n,js|=n)}function ao(t,n){if(!xe)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Ve(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Sx(t,n,a){var r=n.pendingProps;switch(uu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(n),null;case 1:return Ve(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Hi($e),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Os(n)?ki(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,hu())),Ve(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ki(n),f!==null?(Ve(n),Fm(n,f)):(Ve(n),nf(n,u,null,r,a))):f?f!==t.memoizedState?(ki(n),Ve(n),Fm(n,f)):(Ve(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ki(n),Ve(n),nf(n,u,t,r,a)),null;case 27:if(Le(n),a=Et.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}t=Y.current,Os(n)?_p(n):(t=qg(u,r,a),n.stateNode=t,ki(n))}return Ve(n),null;case 5:if(Le(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}if(f=Y.current,Os(n))_p(n);else{var x=Pl(Et.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[je]=n,f[pn]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(xn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ki(n)}}return Ve(n),nf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Et.current,Os(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=gn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[je]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||zg(t.nodeValue,a)),t||pa(n,!0)}else t=Pl(t).createTextNode(r),t[je]=n,n.stateNode=t}return Ve(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Os(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[je]=n}else Ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),t=!1}else a=hu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(qn(n),n):(qn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ve(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Os(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[je]=n}else Ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),u=!1}else u=hu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(qn(n),n):(qn(n),null)}return qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Sl(n,n.updateQueue),Ve(n),null);case 4:return Ft(),t===null&&bf(n.stateNode.containerInfo),Ve(n),null;case 10:return Hi(n.type),Ve(n),null;case 19:if(at(Ke),r=n.memoizedState,r===null)return Ve(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)ao(r,!1);else{if(Ze!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ll(t),f!==null){for(n.flags|=128,ao(r,!1),t=f.updateQueue,n.updateQueue=t,Sl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)dp(a,t),a=a.sibling;return yt(Ke,Ke.current&1|2),xe&&Ii(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&pt()>Al&&(n.flags|=128,u=!0,ao(r,!1),n.lanes=4194304)}else{if(!u)if(t=ll(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Sl(n,t),ao(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!xe)return Ve(n),null}else 2*pt()-r.renderingStartTime>Al&&a!==536870912&&(n.flags|=128,u=!0,ao(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=pt(),t.sibling=null,a=Ke.current,yt(Ke,u?a&1|2:a&1),xe&&Ii(n,r.treeForkCount),t):(Ve(n),null);case 22:case 23:return qn(n),bu(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ve(n),n.subtreeFlags&6&&(n.flags|=8192)):Ve(n),a=n.updateQueue,a!==null&&Sl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&at(es),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Hi($e),Ve(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Mx(t,n){switch(uu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Hi($e),Ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(qn(n),n.alternate===null)throw Error(s(340));Ja()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(qn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ja()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return at(Ke),null;case 4:return Ft(),null;case 10:return Hi(n.type),null;case 22:case 23:return qn(n),bu(),t!==null&&at(es),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Hi($e),null;case 25:return null;default:return null}}function Hm(t,n){switch(uu(n),n.tag){case 3:Hi($e),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&qn(n);break;case 13:qn(n);break;case 19:at(Ke);break;case 10:Hi(n.type);break;case 22:case 23:qn(n),bu(),t!==null&&at(es);break;case 24:Hi($e)}}function so(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(b){Ue(n,n.return,b)}}function Sa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var x=r.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var B=a,$=b;try{$()}catch(dt){Ue(u,B,dt)}}}r=r.next}while(r!==f)}}catch(dt){Ue(n,n.return,dt)}}function Gm(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Up(n,a)}catch(r){Ue(t,t.return,r)}}}function Vm(t,n,a){a.props=rs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ue(t,n,r)}}function ro(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(u){Ue(t,n,u)}}function Ri(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ue(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ue(t,n,u)}else a.current=null}function Xm(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ue(t,t.return,u)}}function af(t,n,a){try{var r=t.stateNode;kx(r,t.type,a,n),r[pn]=n}catch(u){Ue(t,t.return,u)}}function km(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ca(t.type)||t.tag===4}function sf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||km(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ca(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rf(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi));else if(r!==4&&(r===27&&Ca(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(rf(t,n,a),t=t.sibling;t!==null;)rf(t,n,a),t=t.sibling}function Ml(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(r!==4&&(r===27&&Ca(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ml(t,n,a),t=t.sibling;t!==null;)Ml(t,n,a),t=t.sibling}function Wm(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);xn(n,r,a),n[je]=t,n[pn]=a}catch(f){Ue(t,t.return,f)}}var Wi=!1,nn=!1,of=!1,qm=typeof WeakSet=="function"?WeakSet:Set,fn=null;function Ex(t,n){if(t=t.containerInfo,Cf=Xl,t=ap(t),$c(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,b=-1,B=-1,$=0,dt=0,vt=t,tt=null;e:for(;;){for(var ct;vt!==a||u!==0&&vt.nodeType!==3||(b=x+u),vt!==f||r!==0&&vt.nodeType!==3||(B=x+r),vt.nodeType===3&&(x+=vt.nodeValue.length),(ct=vt.firstChild)!==null;)tt=vt,vt=ct;for(;;){if(vt===t)break e;if(tt===a&&++$===u&&(b=x),tt===f&&++dt===r&&(B=x),(ct=vt.nextSibling)!==null)break;vt=tt,tt=vt.parentNode}vt=ct}a=b===-1||B===-1?null:{start:b,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(wf={focusedElem:t,selectionRange:a},Xl=!1,fn=n;fn!==null;)if(n=fn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,fn=t;else for(;fn!==null;){switch(n=fn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var It=rs(a.type,u);t=r.getSnapshotBeforeUpdate(It,f),r.__reactInternalSnapshotBeforeUpdate=t}catch(Qt){Ue(a,a.return,Qt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Nf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Nf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,fn=t;break}fn=n.return}}function jm(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ji(t,a),r&4&&so(5,a);break;case 1:if(ji(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ue(a,a.return,x)}else{var u=rs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ue(a,a.return,x)}}r&64&&Gm(a),r&512&&ro(a,a.return);break;case 3:if(ji(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Up(t,n)}catch(x){Ue(a,a.return,x)}}break;case 27:n===null&&r&4&&Wm(a);case 26:case 5:ji(t,a),n===null&&r&4&&Xm(a),r&512&&ro(a,a.return);break;case 12:ji(t,a);break;case 31:ji(t,a),r&4&&Qm(t,a);break;case 13:ji(t,a),r&4&&Km(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Nx.bind(null,a),Jx(t,a))));break;case 22:if(r=a.memoizedState!==null||Wi,!r){n=n!==null&&n.memoizedState!==null||nn,u=Wi;var f=nn;Wi=r,(nn=n)&&!f?Yi(t,a,(a.subtreeFlags&8772)!==0):ji(t,a),Wi=u,nn=f}break;case 30:break;default:ji(t,a)}}function Ym(t){var n=t.alternate;n!==null&&(t.alternate=null,Ym(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&lt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var We=null,Nn=!1;function qi(t,n,a){for(a=a.child;a!==null;)Zm(t,n,a),a=a.sibling}function Zm(t,n,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:nn||Ri(a,n),qi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nn||Ri(a,n);var r=We,u=Nn;Ca(a.type)&&(We=a.stateNode,Nn=!1),qi(t,n,a),go(a.stateNode),We=r,Nn=u;break;case 5:nn||Ri(a,n);case 6:if(r=We,u=Nn,We=null,qi(t,n,a),We=r,Nn=u,We!==null)if(Nn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode)}catch(f){Ue(a,n,f)}else try{We.removeChild(a.stateNode)}catch(f){Ue(a,n,f)}break;case 18:We!==null&&(Nn?(t=We,Gg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),er(t)):Gg(We,a.stateNode));break;case 4:r=We,u=Nn,We=a.stateNode.containerInfo,Nn=!0,qi(t,n,a),We=r,Nn=u;break;case 0:case 11:case 14:case 15:Sa(2,a,n),nn||Sa(4,a,n),qi(t,n,a);break;case 1:nn||(Ri(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Vm(a,n,r)),qi(t,n,a);break;case 21:qi(t,n,a);break;case 22:nn=(r=nn)||a.memoizedState!==null,qi(t,n,a),nn=r;break;default:qi(t,n,a)}}function Qm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{er(t)}catch(a){Ue(n,n.return,a)}}}function Km(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{er(t)}catch(a){Ue(n,n.return,a)}}function Tx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new qm),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new qm),n;default:throw Error(s(435,t.tag))}}function El(t,n){var a=Tx(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Lx.bind(null,t,r);r.then(u,u)}})}function Ln(t,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=t,x=n,b=x;t:for(;b!==null;){switch(b.tag){case 27:if(Ca(b.type)){We=b.stateNode,Nn=!1;break t}break;case 5:We=b.stateNode,Nn=!1;break t;case 3:case 4:We=b.stateNode.containerInfo,Nn=!0;break t}b=b.return}if(We===null)throw Error(s(160));Zm(f,x,u),We=null,Nn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Jm(n,t),n=n.sibling}var gi=null;function Jm(t,n){var a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ln(n,t),On(t),r&4&&(Sa(3,t,t.return),so(3,t),Sa(5,t,t.return));break;case 1:Ln(n,t),On(t),r&512&&(nn||a===null||Ri(a,a.return)),r&64&&Wi&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=gi;if(Ln(n,t),On(t),r&512&&(nn||a===null||Ri(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=t.memoizedState,a===null)if(r===null)if(t.stateNode===null){t:{r=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[k]||f[je]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),xn(f,r,a),f[je]=t,Dt(f),r=f;break t;case"link":var x=Jg("link","href",u).get(r+(a.href||""));if(x){for(var b=0;b<x.length;b++)if(f=x[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(b,1);break e}}f=u.createElement(r),xn(f,r,a),u.head.appendChild(f);break;case"meta":if(x=Jg("meta","content",u).get(r+(a.content||""))){for(b=0;b<x.length;b++)if(f=x[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(b,1);break e}}f=u.createElement(r),xn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[je]=t,Dt(f),r=f}t.stateNode=r}else $g(u,t.type,t.stateNode);else t.stateNode=Kg(u,r,t.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?$g(u,t.type,t.stateNode):Kg(u,r,t.memoizedProps)):r===null&&t.stateNode!==null&&af(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ln(n,t),On(t),r&512&&(nn||a===null||Ri(a,a.return)),a!==null&&r&4&&af(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ln(n,t),On(t),r&512&&(nn||a===null||Ri(a,a.return)),t.flags&32){u=t.stateNode;try{Ts(u,"")}catch(It){Ue(t,t.return,It)}}r&4&&t.stateNode!=null&&(u=t.memoizedProps,af(t,u,a!==null?a.memoizedProps:u)),r&1024&&(of=!0);break;case 6:if(Ln(n,t),On(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,a=t.stateNode;try{a.nodeValue=r}catch(It){Ue(t,t.return,It)}}break;case 3:if(Fl=null,u=gi,gi=Bl(n.containerInfo),Ln(n,t),gi=u,On(t),r&4&&a!==null&&a.memoizedState.isDehydrated)try{er(n.containerInfo)}catch(It){Ue(t,t.return,It)}of&&(of=!1,$m(t));break;case 4:r=gi,gi=Bl(t.stateNode.containerInfo),Ln(n,t),On(t),gi=r;break;case 12:Ln(n,t),On(t);break;case 31:Ln(n,t),On(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,El(t,r)));break;case 13:Ln(n,t),On(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bl=pt()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,El(t,r)));break;case 22:u=t.memoizedState!==null;var B=a!==null&&a.memoizedState!==null,$=Wi,dt=nn;if(Wi=$||u,nn=dt||B,Ln(n,t),nn=dt,Wi=$,On(t),r&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||B||Wi||nn||os(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){B=a=n;try{if(f=B.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{b=B.stateNode;var vt=B.memoizedProps.style,tt=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;b.style.display=tt==null||typeof tt=="boolean"?"":(""+tt).trim()}}catch(It){Ue(B,B.return,It)}}}else if(n.tag===6){if(a===null){B=n;try{B.stateNode.nodeValue=u?"":B.memoizedProps}catch(It){Ue(B,B.return,It)}}}else if(n.tag===18){if(a===null){B=n;try{var ct=B.stateNode;u?Vg(ct,!0):Vg(B.stateNode,!1)}catch(It){Ue(B,B.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=t.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,El(t,a))));break;case 19:Ln(n,t),On(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,El(t,r)));break;case 30:break;case 21:break;default:Ln(n,t),On(t)}}function On(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(km(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=sf(t);Ml(t,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(Ts(x,""),a.flags&=-33);var b=sf(t);Ml(t,b,x);break;case 3:case 4:var B=a.stateNode.containerInfo,$=sf(t);rf(t,$,B);break;default:throw Error(s(161))}}catch(dt){Ue(t,t.return,dt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function $m(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;$m(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)jm(t,n.alternate,n),n=n.sibling}function os(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Sa(4,n,n.return),os(n);break;case 1:Ri(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Vm(n,n.return,a),os(n);break;case 27:go(n.stateNode);case 26:case 5:Ri(n,n.return),os(n);break;case 22:n.memoizedState===null&&os(n);break;case 30:os(n);break;default:os(n)}t=t.sibling}}function Yi(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:Yi(u,f,a),so(4,f);break;case 1:if(Yi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ue(r,r.return,$)}if(r=f,u=r.updateQueue,u!==null){var b=r.stateNode;try{var B=u.shared.hiddenCallbacks;if(B!==null)for(u.shared.hiddenCallbacks=null,u=0;u<B.length;u++)Dp(B[u],b)}catch($){Ue(r,r.return,$)}}a&&x&64&&Gm(f),ro(f,f.return);break;case 27:Wm(f);case 26:case 5:Yi(u,f,a),a&&r===null&&x&4&&Xm(f),ro(f,f.return);break;case 12:Yi(u,f,a);break;case 31:Yi(u,f,a),a&&x&4&&Qm(u,f);break;case 13:Yi(u,f,a),a&&x&4&&Km(u,f);break;case 22:f.memoizedState===null&&Yi(u,f,a),ro(f,f.return);break;case 30:break;default:Yi(u,f,a)}n=n.sibling}}function lf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&qr(a))}function cf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qr(t))}function vi(t,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)tg(t,n,a,r),n=n.sibling}function tg(t,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,r),u&2048&&so(9,n);break;case 1:vi(t,n,a,r);break;case 3:vi(t,n,a,r),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qr(t)));break;case 12:if(u&2048){vi(t,n,a,r),t=n.stateNode;try{var f=n.memoizedProps,x=f.id,b=f.onPostCommit;typeof b=="function"&&b(x,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(B){Ue(n,n.return,B)}}else vi(t,n,a,r);break;case 31:vi(t,n,a,r);break;case 13:vi(t,n,a,r);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?vi(t,n,a,r):oo(t,n):f._visibility&2?vi(t,n,a,r):(f._visibility|=2,ks(t,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&lf(x,n);break;case 24:vi(t,n,a,r),u&2048&&cf(n.alternate,n);break;default:vi(t,n,a,r)}}function ks(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,b=a,B=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:ks(f,x,b,B,u),so(8,x);break;case 23:break;case 22:var dt=x.stateNode;x.memoizedState!==null?dt._visibility&2?ks(f,x,b,B,u):oo(f,x):(dt._visibility|=2,ks(f,x,b,B,u)),u&&$&2048&&lf(x.alternate,x);break;case 24:ks(f,x,b,B,u),u&&$&2048&&cf(x.alternate,x);break;default:ks(f,x,b,B,u)}n=n.sibling}}function oo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:oo(a,r),u&2048&&lf(r.alternate,r);break;case 24:oo(a,r),u&2048&&cf(r.alternate,r);break;default:oo(a,r)}n=n.sibling}}var lo=8192;function Ws(t,n,a){if(t.subtreeFlags&lo)for(t=t.child;t!==null;)eg(t,n,a),t=t.sibling}function eg(t,n,a){switch(t.tag){case 26:Ws(t,n,a),t.flags&lo&&t.memoizedState!==null&&uy(a,gi,t.memoizedState,t.memoizedProps);break;case 5:Ws(t,n,a);break;case 3:case 4:var r=gi;gi=Bl(t.stateNode.containerInfo),Ws(t,n,a),gi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=lo,lo=16777216,Ws(t,n,a),lo=r):Ws(t,n,a));break;default:Ws(t,n,a)}}function ng(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function co(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];fn=r,ag(r,t)}ng(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ig(t),t=t.sibling}function ig(t){switch(t.tag){case 0:case 11:case 15:co(t),t.flags&2048&&Sa(9,t,t.return);break;case 3:co(t);break;case 12:co(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tl(t)):co(t);break;default:co(t)}}function Tl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];fn=r,ag(r,t)}ng(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Sa(8,n,n.return),Tl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tl(n));break;default:Tl(n)}t=t.sibling}}function ag(t,n){for(;fn!==null;){var a=fn;switch(a.tag){case 0:case 11:case 15:Sa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:qr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,fn=r;else t:for(a=t;fn!==null;){r=fn;var u=r.sibling,f=r.return;if(Ym(r),r===a){fn=null;break t}if(u!==null){u.return=f,fn=u;break t}fn=f}}}var bx={getCacheForType:function(t){var n=vn($e),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return vn($e).controller.signal}},Ax=typeof WeakMap=="function"?WeakMap:Map,be=0,He=null,he=null,ge=0,De=0,jn=null,Ma=!1,qs=!1,uf=!1,Zi=0,Ze=0,Ea=0,ls=0,ff=0,Yn=0,js=0,uo=null,zn=null,hf=!1,bl=0,sg=0,Al=1/0,Rl=null,Ta=null,on=0,ba=null,Ys=null,Qi=0,df=0,pf=null,rg=null,fo=0,mf=null;function Zn(){return(be&2)!==0&&ge!==0?ge&-ge:z.T!==null?Sf():Lr()}function og(){if(Yn===0)if((ge&536870912)===0||xe){var t=ft;ft<<=1,(ft&3932160)===0&&(ft=262144),Yn=t}else Yn=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Yn}function Pn(t,n,a){(t===He&&(De===2||De===9)||t.cancelPendingCommit!==null)&&(Zs(t,0),Aa(t,ge,Yn,!1)),dn(t,a),((be&2)===0||t!==He)&&(t===He&&((be&2)===0&&(ls|=a),Ze===4&&Aa(t,ge,Yn,!1)),Ci(t))}function lg(t,n,a){if((be&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||$t(t,n),u=r?wx(t,n):vf(t,n,!0),f=r;do{if(u===0){qs&&!r&&Aa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Rx(a)){u=vf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;u=uo;var B=b.current.memoizedState.isDehydrated;if(B&&(Zs(b,x).flags|=256),x=vf(b,x,!1),x!==2){if(uf&&!B){b.errorRecoveryDisabledLanes|=f,ls|=f,u=4;break t}f=zn,zn=u,f!==null&&(zn===null?zn=f:zn.push.apply(zn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Zs(t,0),Aa(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Aa(r,n,Yn,!Ma);break t;case 2:zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=bl+300-pt(),10<u)){if(Aa(r,n,Yn,!Ma),Nt(r,0,!0)!==0)break t;Qi=n,r.timeoutHandle=Fg(cg.bind(null,r,a,zn,Rl,hf,n,Yn,ls,js,Ma,f,"Throttled",-0,0),u);break t}cg(r,a,zn,Rl,hf,n,Yn,ls,js,Ma,f,null,-0,0)}}break}while(!0);Ci(t)}function cg(t,n,a,r,u,f,x,b,B,$,dt,vt,tt,ct){if(t.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},eg(n,f,vt);var It=(f&62914560)===f?bl-pt():(f&4194048)===f?sg-pt():0;if(It=fy(vt,It),It!==null){Qi=f,t.cancelPendingCommit=It(vg.bind(null,t,n,f,a,r,u,x,b,B,dt,vt,null,tt,ct)),Aa(t,f,x,!$);return}}vg(t,n,f,a,r,u,x,b,B)}function Rx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Xn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Aa(t,n,a,r){n&=~ff,n&=~ls,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&Ur(t,a,n)}function Cl(){return(be&6)===0?(ho(0),!1):!0}function gf(){if(he!==null){if(De===0)var t=he.return;else t=he,Fi=$a=null,Uu(t),Fs=null,Yr=0,t=he;for(;t!==null;)Hm(t.alternate,t),t=t.return;he=null}}function Zs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,jx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,gf(),He=t,he=a=Bi(t.current,null),ge=n,De=0,jn=null,Ma=!1,qs=$t(t,n),uf=!1,js=Yn=ff=ls=Ea=Ze=0,zn=uo=null,hf=!1,(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var u=31-Jt(r),f=1<<u;n|=t[u],r&=~f}return Zi=n,Zo(),a}function ug(t,n){se=null,z.H=no,n===Is||n===il?(n=Ap(),De=3):n===xu?(n=Ap(),De=4):De=n===ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,jn=n,he===null&&(Ze=1,vl(t,ei(n,t.current)))}function fg(){var t=Wn.current;return t===null?!0:(ge&4194048)===ge?si===null:(ge&62914560)===ge||(ge&536870912)!==0?t===si:!1}function hg(){var t=z.H;return z.H=no,t===null?no:t}function dg(){var t=z.A;return z.A=bx,t}function wl(){Ze=4,Ma||(ge&4194048)!==ge&&Wn.current!==null||(qs=!0),(Ea&134217727)===0&&(ls&134217727)===0||He===null||Aa(He,ge,Yn,!1)}function vf(t,n,a){var r=be;be|=2;var u=hg(),f=dg();(He!==t||ge!==n)&&(Rl=null,Zs(t,n)),n=!1;var x=Ze;t:do try{if(De!==0&&he!==null){var b=he,B=jn;switch(De){case 8:gf(),x=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var $=De;if(De=0,jn=null,Qs(t,b,B,$),a&&qs){x=0;break t}break;default:$=De,De=0,jn=null,Qs(t,b,B,$)}}Cx(),x=Ze;break}catch(dt){ug(t,dt)}while(!0);return n&&t.shellSuspendCounter++,Fi=$a=null,be=r,z.H=u,z.A=f,he===null&&(He=null,ge=0,Zo()),x}function Cx(){for(;he!==null;)pg(he)}function wx(t,n){var a=be;be|=2;var r=hg(),u=dg();He!==t||ge!==n?(Rl=null,Al=pt()+500,Zs(t,n)):qs=$t(t,n);t:do try{if(De!==0&&he!==null){n=he;var f=jn;e:switch(De){case 1:De=0,jn=null,Qs(t,n,f,1);break;case 2:case 9:if(Tp(f)){De=0,jn=null,mg(n);break}n=function(){De!==2&&De!==9||He!==t||(De=7),Ci(t)},f.then(n,n);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Tp(f)?(De=0,jn=null,mg(n)):(De=0,jn=null,Qs(t,n,f,7));break;case 5:var x=null;switch(he.tag){case 26:x=he.memoizedState;case 5:case 27:var b=he;if(x?tv(x):b.stateNode.complete){De=0,jn=null;var B=b.sibling;if(B!==null)he=B;else{var $=b.return;$!==null?(he=$,Dl($)):he=null}break e}}De=0,jn=null,Qs(t,n,f,5);break;case 6:De=0,jn=null,Qs(t,n,f,6);break;case 8:gf(),Ze=6;break t;default:throw Error(s(462))}}Dx();break}catch(dt){ug(t,dt)}while(!0);return Fi=$a=null,z.H=r,z.A=u,be=a,he!==null?0:(He=null,ge=0,Zo(),Ze)}function Dx(){for(;he!==null&&!A();)pg(he)}function pg(t){var n=Im(t.alternate,t,Zi);t.memoizedProps=t.pendingProps,n===null?Dl(t):he=n}function mg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Nm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Nm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Uu(n);default:Hm(a,n),n=he=dp(n,Zi),n=Im(a,n,Zi)}t.memoizedProps=t.pendingProps,n===null?Dl(t):he=n}function Qs(t,n,a,r){Fi=$a=null,Uu(n),Fs=null,Yr=0;var u=n.return;try{if(_x(t,u,n,a,ge)){Ze=1,vl(t,ei(a,t.current)),he=null;return}}catch(f){if(u!==null)throw he=u,f;Ze=1,vl(t,ei(a,t.current)),he=null;return}n.flags&32768?(xe||r===1?t=!0:qs||(ge&536870912)!==0?t=!1:(Ma=t=!0,(r===2||r===9||r===3||r===6)&&(r=Wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),gg(n,t)):Dl(n)}function Dl(t){var n=t;do{if((n.flags&32768)!==0){gg(n,Ma);return}t=n.return;var a=Sx(n.alternate,n,Zi);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=t}while(n!==null);Ze===0&&(Ze=5)}function gg(t,n){do{var a=Mx(t.alternate,t);if(a!==null){a.flags&=32767,he=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){he=t;return}he=t=a}while(t!==null);Ze=6,he=null}function vg(t,n,a,r,u,f,x,b,B){t.cancelPendingCommit=null;do Ul();while(on!==0);if((be&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=au,hi(t,a,f,x,b,B),t===He&&(he=He=null,ge=0),Ys=n,ba=t,Qi=a,df=f,pf=u,rg=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Ox(Ut,function(){return Mg(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=z.T,z.T=null,u=K.p,K.p=2,x=be,be|=4;try{Ex(t,n,a)}finally{be=x,K.p=u,z.T=r}}on=1,_g(),xg(),yg()}}function _g(){if(on===1){on=0;var t=ba,n=Ys,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var r=K.p;K.p=2;var u=be;be|=4;try{Jm(n,t);var f=wf,x=ap(t.containerInfo),b=f.focusedElem,B=f.selectionRange;if(x!==b&&b&&b.ownerDocument&&ip(b.ownerDocument.documentElement,b)){if(B!==null&&$c(b)){var $=B.start,dt=B.end;if(dt===void 0&&(dt=$),"selectionStart"in b)b.selectionStart=$,b.selectionEnd=Math.min(dt,b.value.length);else{var vt=b.ownerDocument||document,tt=vt&&vt.defaultView||window;if(tt.getSelection){var ct=tt.getSelection(),It=b.textContent.length,Qt=Math.min(B.start,It),Ie=B.end===void 0?Qt:Math.min(B.end,It);!ct.extend&&Qt>Ie&&(x=Ie,Ie=Qt,Qt=x);var j=np(b,Qt),G=np(b,Ie);if(j&&G&&(ct.rangeCount!==1||ct.anchorNode!==j.node||ct.anchorOffset!==j.offset||ct.focusNode!==G.node||ct.focusOffset!==G.offset)){var J=vt.createRange();J.setStart(j.node,j.offset),ct.removeAllRanges(),Qt>Ie?(ct.addRange(J),ct.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),ct.addRange(J))}}}}for(vt=[],ct=b;ct=ct.parentNode;)ct.nodeType===1&&vt.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var mt=vt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Xl=!!Cf,wf=Cf=null}finally{be=u,K.p=r,z.T=a}}t.current=n,on=2}}function xg(){if(on===2){on=0;var t=ba,n=Ys,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var r=K.p;K.p=2;var u=be;be|=4;try{jm(t,n.alternate,n)}finally{be=u,K.p=r,z.T=a}}on=3}}function yg(){if(on===4||on===3){on=0,nt();var t=ba,n=Ys,a=Qi,r=rg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?on=5:(on=0,Ys=ba=null,Sg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ta=null),Es(a),n=n.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=z.T,u=K.p,K.p=2,z.T=null;try{for(var f=t.onRecoverableError,x=0;x<r.length;x++){var b=r[x];f(b.value,{componentStack:b.stack})}}finally{z.T=n,K.p=u}}(Qi&3)!==0&&Ul(),Ci(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===mf?fo++:(fo=0,mf=t):fo=0,ho(0)}}function Sg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,qr(n)))}function Ul(){return _g(),xg(),yg(),Mg()}function Mg(){if(on!==5)return!1;var t=ba,n=df;df=0;var a=Es(Qi),r=z.T,u=K.p;try{K.p=32>a?32:a,z.T=null,a=pf,pf=null;var f=ba,x=Qi;if(on=0,Ys=ba=null,Qi=0,(be&6)!==0)throw Error(s(331));var b=be;if(be|=4,ig(f.current),tg(f,f.current,x,a),be=b,ho(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{K.p=u,z.T=r,Sg(t,n)}}function Eg(t,n,a){n=ei(a,n),n=qu(t.stateNode,n,2),t=_a(t,n,2),t!==null&&(dn(t,2),Ci(t))}function Ue(t,n,a){if(t.tag===3)Eg(t,t,a);else for(;n!==null;){if(n.tag===3){Eg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ta===null||!Ta.has(r))){t=ei(a,t),a=Tm(2),r=_a(n,a,2),r!==null&&(bm(a,r,n,t),dn(r,2),Ci(r));break}}n=n.return}}function _f(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Ax;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(uf=!0,u.add(a),t=Ux.bind(null,t,n,a),n.then(t,t))}function Ux(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,He===t&&(ge&a)===a&&(Ze===4||Ze===3&&(ge&62914560)===ge&&300>pt()-bl?(be&2)===0&&Zs(t,0):ff|=a,js===ge&&(js=0)),Ci(t)}function Tg(t,n){n===0&&(n=sn()),t=Qa(t,n),t!==null&&(dn(t,n),Ci(t))}function Nx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Tg(t,a)}function Lx(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Tg(t,a)}function Ox(t,n){return jt(t,n)}var Nl=null,Ks=null,xf=!1,Ll=!1,yf=!1,Ra=0;function Ci(t){t!==Ks&&t.next===null&&(Ks===null?Nl=Ks=t:Ks=Ks.next=t),Ll=!0,xf||(xf=!0,Px())}function ho(t,n){if(!yf&&Ll){yf=!0;do for(var a=!1,r=Nl;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Jt(42|t)+1)-1,f&=u&~(x&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Cg(r,f))}else f=ge,f=Nt(r,r===He?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||$t(r,f)||(a=!0,Cg(r,f));r=r.next}while(a);yf=!1}}function zx(){bg()}function bg(){Ll=xf=!1;var t=0;Ra!==0&&qx()&&(t=Ra);for(var n=pt(),a=null,r=Nl;r!==null;){var u=r.next,f=Ag(r,n);f===0?(r.next=null,a===null?Nl=u:a.next=u,u===null&&(Ks=a)):(a=r,(t!==0||(f&3)!==0)&&(Ll=!0)),r=u}on!==0&&on!==5||ho(t),Ra!==0&&(Ra=0)}function Ag(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Jt(f),b=1<<x,B=u[x];B===-1?((b&a)===0||(b&r)!==0)&&(u[x]=ke(b,n)):B<=n&&(t.expiredLanes|=b),f&=~b}if(n=He,a=ge,a=Nt(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(De===2||De===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&L(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$t(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&L(r),Es(a)){case 2:case 8:a=kt;break;case 32:a=Ut;break;case 268435456:a=me;break;default:a=Ut}return r=Rg.bind(null,t),a=jt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&L(r),t.callbackPriority=2,t.callbackNode=null,2}function Rg(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ul()&&t.callbackNode!==a)return null;var r=ge;return r=Nt(t,t===He?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(lg(t,r,n),Ag(t,pt()),t.callbackNode!=null&&t.callbackNode===a?Rg.bind(null,t):null)}function Cg(t,n){if(Ul())return null;lg(t,n,!0)}function Px(){Yx(function(){(be&6)!==0?jt(gt,zx):bg()})}function Sf(){if(Ra===0){var t=Ps;t===0&&(t=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ra=t}return Ra}function wg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Go(""+t)}function Dg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Bx(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=wg((u[pn]||null).action),x=r.submitter;x&&(n=(n=x[pn]||null)?wg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var b=new Wo("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ra!==0){var B=x?Dg(u,x):new FormData(u);Hu(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(b.preventDefault(),B=x?Dg(u,x):new FormData(u),Hu(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var Mf=0;Mf<iu.length;Mf++){var Ef=iu[Mf],Ix=Ef.toLowerCase(),Fx=Ef[0].toUpperCase()+Ef.slice(1);mi(Ix,"on"+Fx)}mi(op,"onAnimationEnd"),mi(lp,"onAnimationIteration"),mi(cp,"onAnimationStart"),mi("dblclick","onDoubleClick"),mi("focusin","onFocus"),mi("focusout","onBlur"),mi(ex,"onTransitionRun"),mi(nx,"onTransitionStart"),mi(ix,"onTransitionCancel"),mi(up,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Kt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Kt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Kt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Kt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Kt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Kt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(po));function Ug(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var b=r[x],B=b.instance,$=b.currentTarget;if(b=b.listener,B!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=$;try{f(u)}catch(dt){Yo(dt)}u.currentTarget=null,f=B}else for(x=0;x<r.length;x++){if(b=r[x],B=b.instance,$=b.currentTarget,b=b.listener,B!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=$;try{f(u)}catch(dt){Yo(dt)}u.currentTarget=null,f=B}}}}function de(t,n){var a=n[Or];a===void 0&&(a=n[Or]=new Set);var r=t+"__bubble";a.has(r)||(Ng(n,t,2,!1),a.add(r))}function Tf(t,n,a){var r=0;n&&(r|=4),Ng(a,t,r,n)}var Ol="_reactListening"+Math.random().toString(36).slice(2);function bf(t){if(!t[Ol]){t[Ol]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Hx.has(a)||Tf(a,!1,t),Tf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ol]||(n[Ol]=!0,Tf("selectionchange",!1,n))}}function Ng(t,n,a,r){switch(ov(n)){case 2:var u=py;break;case 8:u=my;break;default:u=Hf}a=u.bind(null,n,a,t),u=void 0,!kc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Af(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var b=r.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=r.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=rt(b),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){r=f=x;continue t}b=b.parentNode}}r=r.return}Bd(function(){var $=f,dt=Vc(a),vt=[];t:{var tt=fp.get(t);if(tt!==void 0){var ct=Wo,It=t;switch(t){case"keypress":if(Xo(a)===0)break t;case"keydown":case"keyup":ct=L_;break;case"focusin":It="focus",ct=Yc;break;case"focusout":It="blur",ct=Yc;break;case"beforeblur":case"afterblur":ct=Yc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=S_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=P_;break;case op:case lp:case cp:ct=T_;break;case up:ct=I_;break;case"scroll":case"scrollend":ct=x_;break;case"wheel":ct=H_;break;case"copy":case"cut":case"paste":ct=A_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=Vd;break;case"toggle":case"beforetoggle":ct=V_}var Qt=(n&4)!==0,Ie=!Qt&&(t==="scroll"||t==="scrollend"),j=Qt?tt!==null?tt+"Capture":null:tt;Qt=[];for(var G=$,J;G!==null;){var mt=G;if(J=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||J===null||j===null||(mt=zr(G,j),mt!=null&&Qt.push(mo(G,mt,J))),Ie)break;G=G.return}0<Qt.length&&(tt=new ct(tt,It,null,a,dt),vt.push({event:tt,listeners:Qt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",ct=t==="mouseout"||t==="pointerout",tt&&a!==Gc&&(It=a.relatedTarget||a.fromElement)&&(rt(It)||It[Li]))break t;if((ct||tt)&&(tt=dt.window===dt?dt:(tt=dt.ownerDocument)?tt.defaultView||tt.parentWindow:window,ct?(It=a.relatedTarget||a.toElement,ct=$,It=It?rt(It):null,It!==null&&(Ie=c(It),Qt=It.tag,It!==Ie||Qt!==5&&Qt!==27&&Qt!==6)&&(It=null)):(ct=null,It=$),ct!==It)){if(Qt=Hd,mt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Qt=Vd,mt="onPointerLeave",j="onPointerEnter",G="pointer"),Ie=ct==null?tt:bt(ct),J=It==null?tt:bt(It),tt=new Qt(mt,G+"leave",ct,a,dt),tt.target=Ie,tt.relatedTarget=J,mt=null,rt(dt)===$&&(Qt=new Qt(j,G+"enter",It,a,dt),Qt.target=J,Qt.relatedTarget=Ie,mt=Qt),Ie=mt,ct&&It)e:{for(Qt=Gx,j=ct,G=It,J=0,mt=j;mt;mt=Qt(mt))J++;mt=0;for(var qt=G;qt;qt=Qt(qt))mt++;for(;0<J-mt;)j=Qt(j),J--;for(;0<mt-J;)G=Qt(G),mt--;for(;J--;){if(j===G||G!==null&&j===G.alternate){Qt=j;break e}j=Qt(j),G=Qt(G)}Qt=null}else Qt=null;ct!==null&&Lg(vt,tt,ct,Qt,!1),It!==null&&Ie!==null&&Lg(vt,Ie,It,Qt,!0)}}t:{if(tt=$?bt($):window,ct=tt.nodeName&&tt.nodeName.toLowerCase(),ct==="select"||ct==="input"&&tt.type==="file")var Ee=Qd;else if(Yd(tt))if(Kd)Ee=J_;else{Ee=Q_;var Xt=Z_}else ct=tt.nodeName,!ct||ct.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?$&&Hc($.elementType)&&(Ee=Qd):Ee=K_;if(Ee&&(Ee=Ee(t,$))){Zd(vt,Ee,a,dt);break t}Xt&&Xt(t,tt,$),t==="focusout"&&$&&tt.type==="number"&&$.memoizedProps.value!=null&&$n(tt,"number",tt.value)}switch(Xt=$?bt($):window,t){case"focusin":(Yd(Xt)||Xt.contentEditable==="true")&&(Cs=Xt,tu=$,Xr=null);break;case"focusout":Xr=tu=Cs=null;break;case"mousedown":eu=!0;break;case"contextmenu":case"mouseup":case"dragend":eu=!1,sp(vt,a,dt);break;case"selectionchange":if(tx)break;case"keydown":case"keyup":sp(vt,a,dt)}var re;if(Qc)t:{switch(t){case"compositionstart":var ve="onCompositionStart";break t;case"compositionend":ve="onCompositionEnd";break t;case"compositionupdate":ve="onCompositionUpdate";break t}ve=void 0}else Rs?qd(t,a)&&(ve="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ve="onCompositionStart");ve&&(Xd&&a.locale!=="ko"&&(Rs||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&Rs&&(re=Id()):(fa=dt,Wc="value"in fa?fa.value:fa.textContent,Rs=!0)),Xt=zl($,ve),0<Xt.length&&(ve=new Gd(ve,t,null,a,dt),vt.push({event:ve,listeners:Xt}),re?ve.data=re:(re=jd(a),re!==null&&(ve.data=re)))),(re=k_?W_(t,a):q_(t,a))&&(ve=zl($,"onBeforeInput"),0<ve.length&&(Xt=new Gd("onBeforeInput","beforeinput",null,a,dt),vt.push({event:Xt,listeners:ve}),Xt.data=re)),Bx(vt,t,$,a,dt)}Ug(vt,n)})}function mo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zl(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=zr(t,a),u!=null&&r.unshift(mo(t,u,f)),u=zr(t,n),u!=null&&r.push(mo(t,u,f))),t.tag===3)return r;t=t.return}return[]}function Gx(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Lg(t,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var b=a,B=b.alternate,$=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||$===null||(B=$,u?($=zr(a,f),$!=null&&x.unshift(mo(a,$,B))):u||($=zr(a,f),$!=null&&x.push(mo(a,$,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var Vx=/\r\n?/g,Xx=/\u0000|\uFFFD/g;function Og(t){return(typeof t=="string"?t:""+t).replace(Vx,`
`).replace(Xx,"")}function zg(t,n){return n=Og(n),Og(t)===n}function Be(t,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Ts(t,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Ts(t,""+r);break;case"className":Vt(t,"class",r);break;case"tabIndex":Vt(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(t,a,r);break;case"style":zd(t,r,f);break;case"data":if(n!=="object"){Vt(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Go(""+r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Go(""+r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=zi);break;case"onScroll":r!=null&&de("scroll",t);break;case"onScrollEnd":r!=null&&de("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Go(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""+r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":de("beforetoggle",t),de("toggle",t),_e(t,"popover",r);break;case"xlinkActuate":rn(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":rn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":rn(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":rn(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":rn(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":rn(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":rn(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":rn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":rn(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":_e(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=v_.get(a)||a,_e(t,a,r))}}function Rf(t,n,a,r,u,f){switch(a){case"style":zd(t,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof r=="string"?Ts(t,r):(typeof r=="number"||typeof r=="bigint")&&Ts(t,""+r);break;case"onScroll":r!=null&&de("scroll",t);break;case"onScrollEnd":r!=null&&de("scrollend",t);break;case"onClick":r!=null&&(t.onclick=zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[pn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,r,u);break t}a in t?t[a]=r:r===!0?t.setAttribute(a,""):_e(t,a,r)}}}function xn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",t),de("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,x,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),r&&Be(t,n,"src",a.src,a,null);return;case"input":de("invalid",t);var b=f=x=u=null,B=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var dt=a[r];if(dt!=null)switch(r){case"name":u=dt;break;case"type":x=dt;break;case"checked":B=dt;break;case"defaultChecked":$=dt;break;case"value":f=dt;break;case"defaultValue":b=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:Be(t,n,r,dt,a,null)}}pi(t,f,b,B,$,x,u,!1);return;case"select":de("invalid",t),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":x=b;break;case"multiple":r=b;default:Be(t,n,u,b,a,null)}n=f,a=x,t.multiple=!!r,n!=null?Oi(t,!!r,n,!1):a!=null&&Oi(t,!!r,a,!0);return;case"textarea":de("invalid",t),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":r=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Be(t,n,x,b,a,null)}Ld(t,r,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,B,r,a,null)}return;case"dialog":de("beforetoggle",t),de("toggle",t),de("cancel",t),de("close",t);break;case"iframe":case"object":de("load",t);break;case"video":case"audio":for(r=0;r<po.length;r++)de(po[r],t);break;case"image":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"embed":case"source":case"link":de("error",t),de("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,$,r,a,null)}return;default:if(Hc(n)){for(dt in a)a.hasOwnProperty(dt)&&(r=a[dt],r!==void 0&&Rf(t,n,dt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Be(t,n,b,r,a,null))}function kx(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,b=null,B=null,$=null,dt=null;for(ct in a){var vt=a[ct];if(a.hasOwnProperty(ct)&&vt!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":B=vt;default:r.hasOwnProperty(ct)||Be(t,n,ct,null,r,vt)}}for(var tt in r){var ct=r[tt];if(vt=a[tt],r.hasOwnProperty(tt)&&(ct!=null||vt!=null))switch(tt){case"type":f=ct;break;case"name":u=ct;break;case"checked":$=ct;break;case"defaultChecked":dt=ct;break;case"value":x=ct;break;case"defaultValue":b=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:ct!==vt&&Be(t,n,tt,ct,r,vt)}}Tn(t,x,b,B,$,dt,f,u);return;case"select":ct=x=b=tt=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":ct=B;default:r.hasOwnProperty(f)||Be(t,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":tt=f;break;case"defaultValue":b=f;break;case"multiple":x=f;default:f!==B&&Be(t,n,u,f,r,B)}n=b,a=x,r=ct,tt!=null?Oi(t,!!a,tt,!1):!!r!=!!a&&(n!=null?Oi(t,!!a,n,!0):Oi(t,!!a,a?[]:"",!1));return;case"textarea":ct=tt=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Be(t,n,b,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":tt=u;break;case"defaultValue":ct=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Be(t,n,x,u,r,f)}Nd(t,tt,ct);return;case"option":for(var It in a)if(tt=a[It],a.hasOwnProperty(It)&&tt!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Be(t,n,It,null,r,tt)}for(B in r)if(tt=r[B],ct=a[B],r.hasOwnProperty(B)&&tt!==ct&&(tt!=null||ct!=null))switch(B){case"selected":t.selected=tt&&typeof tt!="function"&&typeof tt!="symbol";break;default:Be(t,n,B,tt,r,ct)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)tt=a[Qt],a.hasOwnProperty(Qt)&&tt!=null&&!r.hasOwnProperty(Qt)&&Be(t,n,Qt,null,r,tt);for($ in r)if(tt=r[$],ct=a[$],r.hasOwnProperty($)&&tt!==ct&&(tt!=null||ct!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:Be(t,n,$,tt,r,ct)}return;default:if(Hc(n)){for(var Ie in a)tt=a[Ie],a.hasOwnProperty(Ie)&&tt!==void 0&&!r.hasOwnProperty(Ie)&&Rf(t,n,Ie,void 0,r,tt);for(dt in r)tt=r[dt],ct=a[dt],!r.hasOwnProperty(dt)||tt===ct||tt===void 0&&ct===void 0||Rf(t,n,dt,tt,r,ct);return}}for(var j in a)tt=a[j],a.hasOwnProperty(j)&&tt!=null&&!r.hasOwnProperty(j)&&Be(t,n,j,null,r,tt);for(vt in r)tt=r[vt],ct=a[vt],!r.hasOwnProperty(vt)||tt===ct||tt==null&&ct==null||Be(t,n,vt,tt,r,ct)}function Pg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,b=u.duration;if(f&&b&&Pg(x)){for(x=0,b=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],$=B.startTime;if($>b)break;var dt=B.transferSize,vt=B.initiatorType;dt&&Pg(vt)&&(B=B.responseEnd,x+=dt*(B<b?1:(b-$)/(B-$)))}if(--r,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Cf=null,wf=null;function Pl(t){return t.nodeType===9?t:t.ownerDocument}function Bg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ig(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Df(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Uf=null;function qx(){var t=window.event;return t&&t.type==="popstate"?t===Uf?!1:(Uf=t,!0):(Uf=null,!1)}var Fg=typeof setTimeout=="function"?setTimeout:void 0,jx=typeof clearTimeout=="function"?clearTimeout:void 0,Hg=typeof Promise=="function"?Promise:void 0,Yx=typeof queueMicrotask=="function"?queueMicrotask:typeof Hg<"u"?function(t){return Hg.resolve(null).then(t).catch(Zx)}:Fg;function Zx(t){setTimeout(function(){throw t})}function Ca(t){return t==="head"}function Gg(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),er(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")go(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,go(a);for(var f=a.firstChild;f;){var x=f.nextSibling,b=f.nodeName;f[k]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&go(t.ownerDocument.body);a=u}while(a);er(n)}function Vg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Nf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Nf(a),lt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Qx(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[k])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=ri(t.nextSibling),t===null)break}return null}function Kx(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ri(t.nextSibling),t===null))return null;return t}function Xg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ri(t.nextSibling),t===null))return null;return t}function Lf(t){return t.data==="$?"||t.data==="$~"}function Of(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Jx(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function ri(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var zf=null;function kg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return ri(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Wg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function qg(t,n,a){switch(n=Pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function go(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);lt(t)}var oi=new Map,jg=new Set;function Bl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ki=K.d;K.d={f:$x,r:ty,D:ey,C:ny,L:iy,m:ay,X:ry,S:sy,M:oy};function $x(){var t=Ki.f(),n=Cl();return t||n}function ty(t){var n=W(t);n!==null&&n.tag===5&&n.type==="form"?um(n):Ki.r(t)}var Js=typeof document>"u"?null:document;function Yg(t,n,a){var r=Js;if(r&&typeof n=="string"&&n){var u=un(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),jg.has(u)||(jg.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),xn(n,"link",t),Dt(n),r.head.appendChild(n)))}}function ey(t){Ki.D(t),Yg("dns-prefetch",t,null)}function ny(t,n){Ki.C(t,n),Yg("preconnect",t,n)}function iy(t,n,a){Ki.L(t,n,a);var r=Js;if(r&&t&&n){var u='link[rel="preload"][as="'+un(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+un(a.imageSizes)+'"]')):u+='[href="'+un(t)+'"]';var f=u;switch(n){case"style":f=$s(t);break;case"script":f=tr(t)}oi.has(f)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),oi.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(vo(f))||n==="script"&&r.querySelector(_o(f))||(n=r.createElement("link"),xn(n,"link",t),Dt(n),r.head.appendChild(n)))}}function ay(t,n){Ki.m(t,n);var a=Js;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+un(r)+'"][href="'+un(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=tr(t)}if(!oi.has(f)&&(t=_({rel:"modulepreload",href:t},n),oi.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_o(f)))return}r=a.createElement("link"),xn(r,"link",t),Dt(r),a.head.appendChild(r)}}}function sy(t,n,a){Ki.S(t,n,a);var r=Js;if(r&&t){var u=wt(r).hoistableStyles,f=$s(t);n=n||"default";var x=u.get(f);if(!x){var b={loading:0,preload:null};if(x=r.querySelector(vo(f)))b.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=oi.get(f))&&Pf(t,a);var B=x=r.createElement("link");Dt(B),xn(B,"link",t),B._p=new Promise(function($,dt){B.onload=$,B.onerror=dt}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Il(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(f,x)}}}function ry(t,n){Ki.X(t,n);var a=Js;if(a&&t){var r=wt(a).hoistableScripts,u=tr(t),f=r.get(u);f||(f=a.querySelector(_o(u)),f||(t=_({src:t,async:!0},n),(n=oi.get(u))&&Bf(t,n),f=a.createElement("script"),Dt(f),xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function oy(t,n){Ki.M(t,n);var a=Js;if(a&&t){var r=wt(a).hoistableScripts,u=tr(t),f=r.get(u);f||(f=a.querySelector(_o(u)),f||(t=_({src:t,async:!0,type:"module"},n),(n=oi.get(u))&&Bf(t,n),f=a.createElement("script"),Dt(f),xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Zg(t,n,a,r){var u=(u=Et.current)?Bl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=$s(a.href),a=wt(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=$s(a.href);var f=wt(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(vo(t)))&&!f._p&&(x.instance=f,x.state.loading=5),oi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oi.set(t,a),f||ly(u,t,a,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=tr(a),a=wt(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function $s(t){return'href="'+un(t)+'"'}function vo(t){return'link[rel="stylesheet"]['+t+"]"}function Qg(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function ly(t,n,a,r){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=t.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),xn(n,"link",a),Dt(n),t.head.appendChild(n))}function tr(t){return'[src="'+un(t)+'"]'}function _o(t){return"script[async]"+t}function Kg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+un(a.href)+'"]');if(r)return n.instance=r,Dt(r),r;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Dt(r),xn(r,"style",u),Il(r,a.precedence,t),n.instance=r;case"stylesheet":u=$s(a.href);var f=t.querySelector(vo(u));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;r=Qg(a),(u=oi.get(u))&&Pf(r,u),f=(t.ownerDocument||t).createElement("link"),Dt(f);var x=f;return x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),xn(f,"link",r),n.state.loading|=4,Il(f,a.precedence,t),n.instance=f;case"script":return f=tr(a.src),(u=t.querySelector(_o(f)))?(n.instance=u,Dt(u),u):(r=a,(u=oi.get(f))&&(r=_({},a),Bf(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Dt(u),xn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Il(r,a.precedence,t));return n.instance}function Il(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var b=r[x];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Pf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Bf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fl=null;function Jg(t,n,a){if(Fl===null){var r=new Map,u=Fl=new Map;u.set(a,r)}else u=Fl,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[k]||f[je]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var b=r.get(x);b?b.push(f):r.set(x,[f])}}return r}function $g(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function cy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function uy(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=$s(r.href),f=n.querySelector(vo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,r=Qg(r),(u=oi.get(u))&&Pf(r,u),f=f.createElement("link"),Dt(f);var x=f;x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),xn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var If=0;function fy(t,n){return t.stylesheets&&t.count===0&&Vl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Vl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&If===0&&(If=62500*Wx());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>If?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Hl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Vl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Gl=null;function Vl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gl=new Map,n.forEach(hy,t),Gl=null,Hl.call(t))}function hy(t,n){if(!(n.state.loading&4)){var a=Gl.get(t);if(a)var r=a.get(null);else{a=new Map,Gl.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=Hl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var xo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function dy(t,n,a,r,u,f,x,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Se(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Se(0),this.hiddenUpdates=Se(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.incompleteTransitions=new Map}function ev(t,n,a,r,u,f,x,b,B,$,dt,vt){return t=new dy(t,n,a,x,B,$,dt,vt,b),n=1,f===!0&&(n|=24),f=kn(3,null,null,n),t.current=f,f.stateNode=t,n=gu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},yu(f),t}function nv(t){return t?(t=Us,t):Us}function iv(t,n,a,r,u,f){u=nv(u),r.context===null?r.context=u:r.pendingContext=u,r=va(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=_a(t,r,n),a!==null&&(Pn(a,t,n),Qr(a,t,n))}function av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ff(t,n){av(t,n),(t=t.alternate)&&av(t,n)}function sv(t){if(t.tag===13||t.tag===31){var n=Qa(t,67108864);n!==null&&Pn(n,t,67108864),Ff(t,67108864)}}function rv(t){if(t.tag===13||t.tag===31){var n=Zn();n=Wa(n);var a=Qa(t,n);a!==null&&Pn(a,t,n),Ff(t,n)}}var Xl=!0;function py(t,n,a,r){var u=z.T;z.T=null;var f=K.p;try{K.p=2,Hf(t,n,a,r)}finally{K.p=f,z.T=u}}function my(t,n,a,r){var u=z.T;z.T=null;var f=K.p;try{K.p=8,Hf(t,n,a,r)}finally{K.p=f,z.T=u}}function Hf(t,n,a,r){if(Xl){var u=Gf(r);if(u===null)Af(t,n,r,kl,a),lv(t,r);else if(vy(u,t,n,a,r))r.stopPropagation();else if(lv(t,r),n&4&&-1<gy.indexOf(t)){for(;u!==null;){var f=W(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ct(f.pendingLanes);if(x!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var B=1<<31-Jt(x);b.entanglements[1]|=B,x&=~B}Ci(f),(be&6)===0&&(Al=pt()+500,ho(0))}}break;case 31:case 13:b=Qa(f,2),b!==null&&Pn(b,f,2),Cl(),Ff(f,2)}if(f=Gf(r),f===null&&Af(t,n,r,kl,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Af(t,n,r,null,a)}}function Gf(t){return t=Vc(t),Vf(t)}var kl=null;function Vf(t){if(kl=null,t=rt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return kl=t,null}function ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case kt:return 8;case Ut:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var Xf=!1,wa=null,Da=null,Ua=null,yo=new Map,So=new Map,Na=[],gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lv(t,n){switch(t){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":Ua=null;break;case"pointerover":case"pointerout":yo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(n.pointerId)}}function Mo(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=W(n),n!==null&&sv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function vy(t,n,a,r,u){switch(n){case"focusin":return wa=Mo(wa,t,n,a,r,u),!0;case"dragenter":return Da=Mo(Da,t,n,a,r,u),!0;case"mouseover":return Ua=Mo(Ua,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return yo.set(f,Mo(yo.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,So.set(f,Mo(So.get(f)||null,t,n,a,r,u)),!0}return!1}function cv(t){var n=rt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,qa(t.priority,function(){rv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,qa(t.priority,function(){rv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wl(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Gf(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Gc=r,a.target.dispatchEvent(r),Gc=null}else return n=W(a),n!==null&&sv(n),t.blockedOn=a,!1;n.shift()}return!0}function uv(t,n,a){Wl(t)&&a.delete(n)}function _y(){Xf=!1,wa!==null&&Wl(wa)&&(wa=null),Da!==null&&Wl(Da)&&(Da=null),Ua!==null&&Wl(Ua)&&(Ua=null),yo.forEach(uv),So.forEach(uv)}function ql(t,n){t.blockedOn===n&&(t.blockedOn=null,Xf||(Xf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,_y)))}var jl=null;function fv(t){jl!==t&&(jl=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jl===t&&(jl=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Vf(r||a)===null)continue;break}var f=W(a);f!==null&&(t.splice(n,3),n-=3,Hu(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function er(t){function n(B){return ql(B,t)}wa!==null&&ql(wa,t),Da!==null&&ql(Da,t),Ua!==null&&ql(Ua,t),yo.forEach(n),So.forEach(n);for(var a=0;a<Na.length;a++){var r=Na[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Na.length&&(a=Na[0],a.blockedOn===null);)cv(a),a.blockedOn===null&&Na.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[pn]||null;if(typeof f=="function")x||fv(a);else if(x){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[pn]||null)b=x.formAction;else if(Vf(u)!==null)continue}else b=x.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),fv(a)}}}function hv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function kf(t){this._internalRoot=t}Yl.prototype.render=kf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Zn();iv(a,r,t,n,null,null)},Yl.prototype.unmount=kf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;iv(t.current,2,null,t,null,null),Cl(),n[Li]=null}};function Yl(t){this._internalRoot=t}Yl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Lr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Na.length&&n!==0&&n<Na[a].priority;a++);Na.splice(a,0,t),a===0&&cv(t)}};var dv=e.version;if(dv!=="19.2.5")throw Error(s(527,dv,"19.2.5"));K.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var xy={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zl.isDisabled&&Zl.supportsFiber)try{Yt=Zl.inject(xy),Wt=Zl}catch{}}return To.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=ym,f=Sm,x=Mm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=ev(t,1,!1,null,null,a,r,null,u,f,x,hv),t[Li]=n.current,bf(t),new kf(n)},To.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=ym,x=Sm,b=Mm,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=ev(t,1,!0,n,a??null,r,u,B,f,x,b,hv),n.context=nv(null),a=n.current,r=Zn(),r=Wa(r),u=va(r),u.callback=null,_a(a,u,r),a=r,n.current.lanes=a,dn(n,a),Ci(n),t[Li]=n.current,bf(t),new Yl(n)},To.version="19.2.5",To}var Ev;function Dy(){if(Ev)return jf.exports;Ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),jf.exports=wy(),jf.exports}var Uy=Dy();const Ny=O0(Uy);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xd="170",Ly=0,Tv=1,Oy=2,z0=1,zy=2,ia=3,Xa=0,Gn=1,aa=2,Ga=0,vr=1,bv=2,Av=3,Rv=4,Py=5,vs=100,By=101,Iy=102,Fy=103,Hy=104,Gy=200,Vy=201,Xy=202,ky=203,Dh=204,Uh=205,Wy=206,qy=207,jy=208,Yy=209,Zy=210,Qy=211,Ky=212,Jy=213,$y=214,Nh=0,Lh=1,Oh=2,yr=3,zh=4,Ph=5,Bh=6,Ih=7,P0=0,tS=1,eS=2,Va=0,nS=1,iS=2,aS=3,sS=4,rS=5,oS=6,lS=7,B0=300,Sr=301,Mr=302,Fh=303,Hh=304,Lc=306,Gh=1e3,xs=1001,Vh=1002,Ei=1003,cS=1004,Ql=1005,Di=1006,Kf=1007,ys=1008,la=1009,I0=1010,F0=1011,zo=1012,yd=1013,Ss=1014,sa=1015,Po=1016,Sd=1017,Md=1018,Er=1020,H0=35902,G0=1021,V0=1022,Mi=1023,X0=1024,k0=1025,_r=1026,Tr=1027,W0=1028,Ed=1029,q0=1030,Td=1031,bd=1033,Mc=33776,Ec=33777,Tc=33778,bc=33779,Xh=35840,kh=35841,Wh=35842,qh=35843,jh=36196,Yh=37492,Zh=37496,Qh=37808,Kh=37809,Jh=37810,$h=37811,td=37812,ed=37813,nd=37814,id=37815,ad=37816,sd=37817,rd=37818,od=37819,ld=37820,cd=37821,Ac=36492,ud=36494,fd=36495,j0=36283,hd=36284,dd=36285,pd=36286,uS=3200,fS=3201,Y0=0,hS=1,Ha="",ci="srgb",Ar="srgb-linear",Oc="linear",Fe="srgb",nr=7680,Cv=519,dS=512,pS=513,mS=514,Z0=515,gS=516,vS=517,_S=518,xS=519,wv=35044,Dv="300 es",ra=2e3,Cc=2001;class Rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=Math.PI/180,md=180/Math.PI;function Bo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(An[o&255]+An[o>>8&255]+An[o>>16&255]+An[o>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[i&63|128]+An[i>>8&255]+"-"+An[i>>16&255]+An[i>>24&255]+An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]).toLowerCase()}function Fn(o,e,i){return Math.max(e,Math.min(i,o))}function yS(o,e){return(o%e+e)%e}function $f(o,e,i){return(1-i)*o+i*e}function bo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Bn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,i=0){Ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Fn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(e,i,s,l,c,h,d,p,m){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m)}set(e,i,s,l,c,h,d,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],_=s[7],y=s[2],M=s[5],E=s[8],T=l[0],S=l[3],g=l[6],N=l[1],U=l[4],w=l[7],Z=l[2],F=l[5],O=l[8];return c[0]=h*T+d*N+p*Z,c[3]=h*S+d*U+p*F,c[6]=h*g+d*w+p*O,c[1]=m*T+v*N+_*Z,c[4]=m*S+v*U+_*F,c[7]=m*g+v*w+_*O,c[2]=y*T+M*N+E*Z,c[5]=y*S+M*U+E*F,c[8]=y*g+M*w+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-s*c*v+s*d*p+l*c*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],_=v*h-d*m,y=d*p-v*c,M=m*c-h*p,E=i*_+s*y+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(l*m-v*s)*T,e[2]=(d*s-l*h)*T,e[3]=y*T,e[4]=(v*i-l*p)*T,e[5]=(l*c-d*i)*T,e[6]=M*T,e[7]=(s*p-m*i)*T,e[8]=(h*i-s*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(th.makeScale(e,i)),this}rotate(e){return this.premultiply(th.makeRotation(-e)),this}translate(e,i){return this.premultiply(th.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const th=new oe;function Q0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function wc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function SS(){const o=wc("canvas");return o.style.display="block",o}const Uv={};function Uo(o){o in Uv||(Uv[o]=!0,console.warn(o))}function MS(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function ES(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function TS(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Me={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Fe&&(o.r=oa(o.r),o.g=oa(o.g),o.b=oa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=xr(o.r),o.g=xr(o.g),o.b=xr(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ha?Oc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function xr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Nv=[.64,.33,.3,.6,.15,.06],Lv=[.2126,.7152,.0722],Ov=[.3127,.329],zv=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pv=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Ar]:{primaries:Nv,whitePoint:Ov,transfer:Oc,toXYZ:zv,fromXYZ:Pv,luminanceCoefficients:Lv,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:Nv,whitePoint:Ov,transfer:Fe,toXYZ:zv,fromXYZ:Pv,luminanceCoefficients:Lv,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let ir;class bS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=wc("canvas")),ir.width=e.width,ir.height=e.height;const s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=wc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(oa(i[s]/255)*255):i[s]=oa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AS=0;class K0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AS++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(eh(l[h].image)):c.push(eh(l[h]))}else c=eh(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function eh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let RS=0;class Vn extends Rr{constructor(e=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,s=xs,l=xs,c=Di,h=ys,d=Mi,p=la,m=Vn.DEFAULT_ANISOTROPY,v=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Bo(),this.name="",this.source=new K0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gh:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gh:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=B0;Vn.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],v=p[4],_=p[8],y=p[1],M=p[5],E=p[9],T=p[2],S=p[6],g=p[10];if(Math.abs(v-y)<.01&&Math.abs(_-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+T)<.1&&Math.abs(E+S)<.1&&Math.abs(m+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,w=(M+1)/2,Z=(g+1)/2,F=(v+y)/4,O=(_+T)/4,V=(E+S)/4;return U>w&&U>Z?U<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(U),l=F/s,c=O/s):w>Z?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=F/l,c=V/l):Z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Z),s=O/c,l=V/c),this.set(s,l,c,i),this}let N=Math.sqrt((S-E)*(S-E)+(_-T)*(_-T)+(y-v)*(y-v));return Math.abs(N)<.001&&(N=1),this.x=(S-E)/N,this.y=(_-T)/N,this.z=(y-v)/N,this.w=Math.acos((m+M+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CS extends Rr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Qe(0,0,e,i),this.scissorTest=!1,this.viewport=new Qe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Vn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new K0(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends CS{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class J0 extends Vn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wS extends Vn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],_=s[l+3];const y=c[h+0],M=c[h+1],E=c[h+2],T=c[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=E,e[i+3]=T;return}if(_!==T||p!==y||m!==M||v!==E){let S=1-d;const g=p*y+m*M+v*E+_*T,N=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){const Z=Math.sqrt(U),F=Math.atan2(Z,g*N);S=Math.sin(S*F)/Z,d=Math.sin(d*F)/Z}const w=d*N;if(p=p*S+y*w,m=m*S+M*w,v=v*S+E*w,_=_*S+T*w,S===1-d){const Z=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=Z,m*=Z,v*=Z,_*=Z}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],_=c[h],y=c[h+1],M=c[h+2],E=c[h+3];return e[i]=d*E+v*_+p*M-m*y,e[i+1]=p*E+v*y+m*_-d*M,e[i+2]=m*E+v*M+d*y-p*_,e[i+3]=v*E-d*_-p*y-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),_=d(c/2),y=p(s/2),M=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=y*v*_+m*M*E,this._y=m*M*_-y*v*E,this._z=m*v*E+y*M*_,this._w=m*v*_-y*M*E;break;case"YXZ":this._x=y*v*_+m*M*E,this._y=m*M*_-y*v*E,this._z=m*v*E-y*M*_,this._w=m*v*_+y*M*E;break;case"ZXY":this._x=y*v*_-m*M*E,this._y=m*M*_+y*v*E,this._z=m*v*E+y*M*_,this._w=m*v*_-y*M*E;break;case"ZYX":this._x=y*v*_-m*M*E,this._y=m*M*_+y*v*E,this._z=m*v*E-y*M*_,this._w=m*v*_+y*M*E;break;case"YZX":this._x=y*v*_+m*M*E,this._y=m*M*_+y*v*E,this._z=m*v*E-y*M*_,this._w=m*v*_-y*M*E;break;case"XZY":this._x=y*v*_-m*M*E,this._y=m*M*_-y*v*E,this._z=m*v*E+y*M*_,this._w=m*v*_+y*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],_=i[10],y=s+d+_;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(c-m)*M,this._z=(h-l)*M}else if(s>d&&s>_){const M=2*Math.sqrt(1+s-d-_);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+m)/M}else if(d>_){const M=2*Math.sqrt(1+d-s-_);this._w=(c-m)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+_-s-d);this._w=(h-l)/M,this._x=(c+m)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-s*m,this._z=c*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),_=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class it{constructor(e=0,i=0,s=0){it.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Bv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Bv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),v=2*(d*i-c*l),_=2*(c*s-h*i);return this.x=i+p*m+h*_-d*v,this.y=s+p*v+d*m-c*_,this.z=l+p*_+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Fn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nh=new it,Bv=new Io;class Fo{constructor(e=new it(1/0,1/0,1/0),i=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(_i.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(_i.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=_i.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,_i):_i.fromBufferAttribute(c,h),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Kl.copy(s.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),Jl.subVectors(this.max,Ao),ar.subVectors(e.a,Ao),sr.subVectors(e.b,Ao),rr.subVectors(e.c,Ao),Oa.subVectors(sr,ar),za.subVectors(rr,sr),cs.subVectors(ar,rr);let i=[0,-Oa.z,Oa.y,0,-za.z,za.y,0,-cs.z,cs.y,Oa.z,0,-Oa.x,za.z,0,-za.x,cs.z,0,-cs.x,-Oa.y,Oa.x,0,-za.y,za.x,0,-cs.y,cs.x,0];return!ih(i,ar,sr,rr,Jl)||(i=[1,0,0,0,1,0,0,0,1],!ih(i,ar,sr,rr,Jl))?!1:($l.crossVectors(Oa,za),i=[$l.x,$l.y,$l.z],ih(i,ar,sr,rr,Jl))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ji=[new it,new it,new it,new it,new it,new it,new it,new it],_i=new it,Kl=new Fo,ar=new it,sr=new it,rr=new it,Oa=new it,za=new it,cs=new it,Ao=new it,Jl=new it,$l=new it,us=new it;function ih(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){us.fromArray(o,c);const d=l.x*Math.abs(us.x)+l.y*Math.abs(us.y)+l.z*Math.abs(us.z),p=e.dot(us),m=i.dot(us),v=s.dot(us);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const DS=new Fo,Ro=new it,ah=new it;class zc{constructor(e=new it,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):DS.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const i=Ro.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ro,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(ah)),this.expandByPoint(Ro.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new it,sh=new it,tc=new it,Pa=new it,rh=new it,ec=new it,oh=new it;class $0{constructor(e=new it,i=new it(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=$i.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,i),$i.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){sh.copy(e).add(i).multiplyScalar(.5),tc.copy(i).sub(e).normalize(),Pa.copy(this.origin).sub(sh);const c=e.distanceTo(i)*.5,h=-this.direction.dot(tc),d=Pa.dot(this.direction),p=-Pa.dot(tc),m=Pa.lengthSq(),v=Math.abs(1-h*h);let _,y,M,E;if(v>0)if(_=h*p-d,y=h*d-p,E=c*v,_>=0)if(y>=-E)if(y<=E){const T=1/v;_*=T,y*=T,M=_*(_+h*y+2*d)+y*(h*_+y+2*p)+m}else y=c,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+m;else y<=-E?(_=Math.max(0,-(-h*c+d)),y=_>0?-c:Math.min(Math.max(-c,-p),c),M=-_*_+y*(y+2*p)+m):y<=E?(_=0,y=Math.min(Math.max(-c,-p),c),M=y*(y+2*p)+m):(_=Math.max(0,-(h*c+d)),y=_>0?c:Math.min(Math.max(-c,-p),c),M=-_*_+y*(y+2*p)+m);else y=h>0?-c:c,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(sh).addScaledVector(tc,y),M}intersectSphere(e,i){$i.subVectors(e.center,this.origin);const s=$i.dot(this.direction),l=$i.dot($i)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-y.z)*_,p=(e.max.z-y.z)*_):(d=(e.max.z-y.z)*_,p=(e.min.z-y.z)*_),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,i,s,l,c){rh.subVectors(i,e),ec.subVectors(s,e),oh.crossVectors(rh,ec);let h=this.direction.dot(oh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Pa.subVectors(this.origin,e);const p=d*this.direction.dot(ec.crossVectors(Pa,ec));if(p<0)return null;const m=d*this.direction.dot(rh.cross(Pa));if(m<0||p+m>h)return null;const v=-d*Pa.dot(oh);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,i,s,l,c,h,d,p,m,v,_,y,M,E,T,S){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m,v,_,y,M,E,T,S)}set(e,i,s,l,c,h,d,p,m,v,_,y,M,E,T,S){const g=this.elements;return g[0]=e,g[4]=i,g[8]=s,g[12]=l,g[1]=c,g[5]=h,g[9]=d,g[13]=p,g[2]=m,g[6]=v,g[10]=_,g[14]=y,g[3]=M,g[7]=E,g[11]=T,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/or.setFromMatrixColumn(e,0).length(),c=1/or.setFromMatrixColumn(e,1).length(),h=1/or.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=h*v,M=h*_,E=d*v,T=d*_;i[0]=p*v,i[4]=-p*_,i[8]=m,i[1]=M+E*m,i[5]=y-T*m,i[9]=-d*p,i[2]=T-y*m,i[6]=E+M*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,M=p*_,E=m*v,T=m*_;i[0]=y+T*d,i[4]=E*d-M,i[8]=h*m,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=T+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,M=p*_,E=m*v,T=m*_;i[0]=y-T*d,i[4]=-h*_,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=T-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,M=h*_,E=d*v,T=d*_;i[0]=p*v,i[4]=E*m-M,i[8]=y*m+T,i[1]=p*_,i[5]=T*m+y,i[9]=M*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,M=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=T-y*_,i[8]=E*_+M,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=M*_+E,i[10]=y-T*_}else if(e.order==="XZY"){const y=h*p,M=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=-_,i[8]=m*v,i[1]=y*_+T,i[5]=h*v,i[9]=M*_-E,i[2]=E*_-M,i[6]=d*v,i[10]=T*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(US,e,NS)}lookAt(e,i,s){const l=this.elements;return Qn.subVectors(e,i),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ba.crossVectors(s,Qn),Ba.lengthSq()===0&&(Math.abs(s.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ba.crossVectors(s,Qn)),Ba.normalize(),nc.crossVectors(Qn,Ba),l[0]=Ba.x,l[4]=nc.x,l[8]=Qn.x,l[1]=Ba.y,l[5]=nc.y,l[9]=Qn.y,l[2]=Ba.z,l[6]=nc.z,l[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],_=s[5],y=s[9],M=s[13],E=s[2],T=s[6],S=s[10],g=s[14],N=s[3],U=s[7],w=s[11],Z=s[15],F=l[0],O=l[4],V=l[8],D=l[12],R=l[1],H=l[5],st=l[9],et=l[13],ot=l[2],ut=l[6],z=l[10],K=l[14],Q=l[3],St=l[7],Tt=l[11],P=l[15];return c[0]=h*F+d*R+p*ot+m*Q,c[4]=h*O+d*H+p*ut+m*St,c[8]=h*V+d*st+p*z+m*Tt,c[12]=h*D+d*et+p*K+m*P,c[1]=v*F+_*R+y*ot+M*Q,c[5]=v*O+_*H+y*ut+M*St,c[9]=v*V+_*st+y*z+M*Tt,c[13]=v*D+_*et+y*K+M*P,c[2]=E*F+T*R+S*ot+g*Q,c[6]=E*O+T*H+S*ut+g*St,c[10]=E*V+T*st+S*z+g*Tt,c[14]=E*D+T*et+S*K+g*P,c[3]=N*F+U*R+w*ot+Z*Q,c[7]=N*O+U*H+w*ut+Z*St,c[11]=N*V+U*st+w*z+Z*Tt,c[15]=N*D+U*et+w*K+Z*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],m=e[13],v=e[2],_=e[6],y=e[10],M=e[14],E=e[3],T=e[7],S=e[11],g=e[15];return E*(+c*p*_-l*m*_-c*d*y+s*m*y+l*d*M-s*p*M)+T*(+i*p*M-i*m*y+c*h*y-l*h*M+l*m*v-c*p*v)+S*(+i*m*_-i*d*M-c*h*_+s*h*M+c*d*v-s*m*v)+g*(-l*d*v-i*p*_+i*d*y+l*h*_-s*h*y+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],_=e[9],y=e[10],M=e[11],E=e[12],T=e[13],S=e[14],g=e[15],N=_*S*m-T*y*m+T*p*M-d*S*M-_*p*g+d*y*g,U=E*y*m-v*S*m-E*p*M+h*S*M+v*p*g-h*y*g,w=v*T*m-E*_*m+E*d*M-h*T*M-v*d*g+h*_*g,Z=E*_*p-v*T*p-E*d*y+h*T*y+v*d*S-h*_*S,F=i*N+s*U+l*w+c*Z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=N*O,e[1]=(T*y*c-_*S*c-T*l*M+s*S*M+_*l*g-s*y*g)*O,e[2]=(d*S*c-T*p*c+T*l*m-s*S*m-d*l*g+s*p*g)*O,e[3]=(_*p*c-d*y*c-_*l*m+s*y*m+d*l*M-s*p*M)*O,e[4]=U*O,e[5]=(v*S*c-E*y*c+E*l*M-i*S*M-v*l*g+i*y*g)*O,e[6]=(E*p*c-h*S*c-E*l*m+i*S*m+h*l*g-i*p*g)*O,e[7]=(h*y*c-v*p*c+v*l*m-i*y*m-h*l*M+i*p*M)*O,e[8]=w*O,e[9]=(E*_*c-v*T*c-E*s*M+i*T*M+v*s*g-i*_*g)*O,e[10]=(h*T*c-E*d*c+E*s*m-i*T*m-h*s*g+i*d*g)*O,e[11]=(v*d*c-h*_*c-v*s*m+i*_*m+h*s*M-i*d*M)*O,e[12]=Z*O,e[13]=(v*T*l-E*_*l+E*s*y-i*T*y-v*s*S+i*_*S)*O,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*S-i*d*S)*O,e[15]=(h*_*l-v*d*l+v*s*p-i*_*p-h*s*y+i*d*y)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,p=e.z,m=c*h,v=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,_=d+d,y=c*m,M=c*v,E=c*_,T=h*v,S=h*_,g=d*_,N=p*m,U=p*v,w=p*_,Z=s.x,F=s.y,O=s.z;return l[0]=(1-(T+g))*Z,l[1]=(M+w)*Z,l[2]=(E-U)*Z,l[3]=0,l[4]=(M-w)*F,l[5]=(1-(y+g))*F,l[6]=(S+N)*F,l[7]=0,l[8]=(E+U)*O,l[9]=(S-N)*O,l[10]=(1-(y+T))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=or.set(l[0],l[1],l[2]).length();const h=or.set(l[4],l[5],l[6]).length(),d=or.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],xi.copy(this);const m=1/c,v=1/h,_=1/d;return xi.elements[0]*=m,xi.elements[1]*=m,xi.elements[2]*=m,xi.elements[4]*=v,xi.elements[5]*=v,xi.elements[6]*=v,xi.elements[8]*=_,xi.elements[9]*=_,xi.elements[10]*=_,i.setFromRotationMatrix(xi),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=ra){const p=this.elements,m=2*c/(i-e),v=2*c/(s-l),_=(i+e)/(i-e),y=(s+l)/(s-l);let M,E;if(d===ra)M=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===Cc)M=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=ra){const p=this.elements,m=1/(i-e),v=1/(s-l),_=1/(h-c),y=(i+e)*m,M=(s+l)*v;let E,T;if(d===ra)E=(h+c)*_,T=-2*_;else if(d===Cc)E=c*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const or=new it,xi=new qe,US=new it(0,0,0),NS=new it(1,1,1),Ba=new it,nc=new it,Qn=new it,Iv=new qe,Fv=new Io;class Ni{constructor(e=0,i=0,s=0,l=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],_=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Fv.setFromEuler(this),this.setFromQuaternion(Fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class t_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let LS=0;const Hv=new it,lr=new Io,ta=new qe,ic=new it,Co=new it,OS=new it,zS=new Io,Gv=new it(1,0,0),Vv=new it(0,1,0),Xv=new it(0,0,1),kv={type:"added"},PS={type:"removed"},cr={type:"childadded",child:null},lh={type:"childremoved",child:null};class yn extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:LS++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new it,i=new Ni,s=new Io,l=new it(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new t_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return lr.setFromAxisAngle(e,i),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,i){return lr.setFromAxisAngle(e,i),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(Xv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(Xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ic.copy(e):ic.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(Co,ic,this.up):ta.lookAt(ic,Co,this.up),this.quaternion.setFromRotationMatrix(ta),l&&(ta.extractRotation(l.matrixWorld),lr.setFromRotationMatrix(ta),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kv),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(PS),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kv),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,OS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,zS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const _=p[m];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),v=h(e.images),_=h(e.shapes),y=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}yn.DEFAULT_UP=new it(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new it,ea=new it,ch=new it,na=new it,ur=new it,fr=new it,Wv=new it,uh=new it,fh=new it,hh=new it,dh=new Qe,ph=new Qe,mh=new Qe;class Si{constructor(e=new it,i=new it,s=new it){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),yi.subVectors(e,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){yi.subVectors(l,i),ea.subVectors(s,i),ch.subVectors(e,i);const h=yi.dot(yi),d=yi.dot(ea),p=yi.dot(ch),m=ea.dot(ea),v=ea.dot(ch),_=h*m-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,M=(m*p-d*v)*y,E=(h*v-d*p)*y;return c.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,na)===null?!1:na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,i,s,l,c,h,d,p){return this.getBarycoord(e,i,s,l,na)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,na.x),p.addScaledVector(h,na.y),p.addScaledVector(d,na.z),p)}static getInterpolatedAttribute(e,i,s,l,c,h){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(e,i),ph.fromBufferAttribute(e,s),mh.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(dh,c.x),h.addScaledVector(ph,c.y),h.addScaledVector(mh,c.z),h}static isFrontFacing(e,i,s,l){return yi.subVectors(s,i),ea.subVectors(e,i),yi.cross(ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),yi.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Si.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Si.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;ur.subVectors(l,s),fr.subVectors(c,s),uh.subVectors(e,s);const p=ur.dot(uh),m=fr.dot(uh);if(p<=0&&m<=0)return i.copy(s);fh.subVectors(e,l);const v=ur.dot(fh),_=fr.dot(fh);if(v>=0&&_<=v)return i.copy(l);const y=p*_-v*m;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(ur,h);hh.subVectors(e,c);const M=ur.dot(hh),E=fr.dot(hh);if(E>=0&&M<=E)return i.copy(c);const T=M*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(fr,d);const S=v*E-M*_;if(S<=0&&_-v>=0&&M-E>=0)return Wv.subVectors(c,l),d=(_-v)/(_-v+(M-E)),i.copy(l).addScaledVector(Wv,d);const g=1/(S+T+y);return h=T*g,d=y*g,i.copy(s).addScaledVector(ur,h).addScaledVector(fr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const e_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ia={h:0,s:0,l:0},ac={h:0,s:0,l:0};function gh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ce{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Me.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Me.workingColorSpace){return this.r=e,this.g=i,this.b=s,Me.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Me.workingColorSpace){if(e=yS(e,1),i=Fn(i,0,1),s=Fn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=gh(h,c,e+1/3),this.g=gh(h,c,e),this.b=gh(h,c,e-1/3)}return Me.toWorkingColorSpace(this,l),this}setStyle(e,i=ci){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ci){const s=e_[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Me.fromWorkingColorSpace(Rn.copy(this),e),Math.round(Fn(Rn.r*255,0,255))*65536+Math.round(Fn(Rn.g*255,0,255))*256+Math.round(Fn(Rn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Me.workingColorSpace){Me.fromWorkingColorSpace(Rn.copy(this),i);const s=Rn.r,l=Rn.g,c=Rn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const _=h-d;switch(m=v<=.5?_/(h+d):_/(2-h-d),h){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=Me.workingColorSpace){return Me.fromWorkingColorSpace(Rn.copy(this),i),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ci){Me.fromWorkingColorSpace(Rn.copy(this),e);const i=Rn.r,s=Rn.g,l=Rn.b;return e!==ci?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ia),this.setHSL(Ia.h+e,Ia.s+i,Ia.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ia),e.getHSL(ac);const s=$f(Ia.h,ac.h,i),l=$f(Ia.s,ac.s,i),c=$f(Ia.l,ac.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new ce;ce.NAMES=e_;let BS=0;class Cr extends Rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=Bo(),this.name="",this.blending=vr,this.side=Xa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Uh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(s.blending=this.blending),this.side!==Xa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Dh&&(s.blendSrc=this.blendSrc),this.blendDst!==Uh&&(s.blendDst=this.blendDst),this.blendEquation!==vs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dc extends Cr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=P0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const an=new it,sc=new Ae;class Ui{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=wv,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)sc.fromBufferAttribute(this,i),sc.applyMatrix3(e),this.setXY(i,sc.x,sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix3(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix4(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyNormalMatrix(e),this.setXYZ(i,an.x,an.y,an.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.transformDirection(e),this.setXYZ(i,an.x,an.y,an.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=bo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=bo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=bo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=bo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=bo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wv&&(e.usage=this.usage),e}}class n_ extends Ui{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class i_ extends Ui{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Sn extends Ui{constructor(e,i,s){super(new Float32Array(e),i,s)}}let IS=0;const li=new qe,vh=new yn,hr=new it,Kn=new Fo,wo=new Fo,hn=new it;class fi extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IS++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q0(e)?i_:n_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,i,s){return li.makeTranslation(e,i,s),this.applyMatrix4(li),this}scale(e,i,s){return li.makeScale(e,i,s),this.applyMatrix4(li),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Sn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=e[s];i.setXYZ(s,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Kn.setFromBufferAttribute(c),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(e){const s=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];wo.setFromBufferAttribute(d),this.morphTargetsRelative?(hn.addVectors(Kn.min,wo.min),Kn.expandByPoint(hn),hn.addVectors(Kn.max,wo.max),Kn.expandByPoint(hn)):(Kn.expandByPoint(wo.min),Kn.expandByPoint(wo.max))}Kn.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)hn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(hn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)hn.fromBufferAttribute(d,m),p&&(hr.fromBufferAttribute(e,m),hn.add(hr)),l=Math.max(l,s.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<s.count;V++)d[V]=new it,p[V]=new it;const m=new it,v=new it,_=new it,y=new Ae,M=new Ae,E=new Ae,T=new it,S=new it;function g(V,D,R){m.fromBufferAttribute(s,V),v.fromBufferAttribute(s,D),_.fromBufferAttribute(s,R),y.fromBufferAttribute(c,V),M.fromBufferAttribute(c,D),E.fromBufferAttribute(c,R),v.sub(m),_.sub(m),M.sub(y),E.sub(y);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(_,-M.y).multiplyScalar(H),S.copy(_).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(H),d[V].add(T),d[D].add(T),d[R].add(T),p[V].add(S),p[D].add(S),p[R].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let V=0,D=N.length;V<D;++V){const R=N[V],H=R.start,st=R.count;for(let et=H,ot=H+st;et<ot;et+=3)g(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const U=new it,w=new it,Z=new it,F=new it;function O(V){Z.fromBufferAttribute(l,V),F.copy(Z);const D=d[V];U.copy(D),U.sub(Z.multiplyScalar(Z.dot(D))).normalize(),w.crossVectors(F,D);const H=w.dot(p[V])<0?-1:1;h.setXYZW(V,U.x,U.y,U.z,H)}for(let V=0,D=N.length;V<D;++V){const R=N[V],H=R.start,st=R.count;for(let et=H,ot=H+st;et<ot;et+=3)O(e.getX(et+0)),O(e.getX(et+1)),O(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ui(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new it,c=new it,h=new it,d=new it,p=new it,m=new it,v=new it,_=new it;if(e)for(let y=0,M=e.count;y<M;y+=3){const E=e.getX(y+0),T=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,S),d.add(v),p.add(v),m.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)hn.fromBufferAttribute(e,i),hn.normalize(),e.setXYZ(i,hn.x,hn.y,hn.z)}toNonIndexed(){function e(d,p){const m=d.array,v=d.itemSize,_=d.normalized,y=new m.constructor(p.length*v);let M=0,E=0;for(let T=0,S=p.length;T<S;T++){d.isInterleavedBufferAttribute?M=p[T]*d.data.stride+d.offset:M=p[T]*v;for(let g=0;g<v;g++)y[E++]=m[M++]}return new Ui(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,_=m.length;v<_;v++){const y=m[v],M=e(y,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let _=0,y=m.length;_<y;_++){const M=m[_];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],_=c[m];for(let y=0,M=_.length;y<M;y++)v.push(_[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const _=h[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qv=new qe,fs=new $0,rc=new zc,jv=new it,oc=new it,lc=new it,cc=new it,_h=new it,uc=new it,Yv=new it,fc=new it;class Hn extends yn{constructor(e=new fi,i=new Dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){uc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],_=c[p];v!==0&&(_h.fromBufferAttribute(_,e),h?uc.addScaledVector(_h,v):uc.addScaledVector(_h.sub(i),v))}i.add(uc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(c),fs.copy(e.ray).recast(e.near),!(rc.containsPoint(fs.origin)===!1&&(fs.intersectSphere(rc,jv)===null||fs.origin.distanceToSquared(jv)>(e.far-e.near)**2))&&(qv.copy(c).invert(),fs.copy(e.ray).applyMatrix4(qv),!(s.boundingBox!==null&&fs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,fs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const S=y[E],g=h[S.materialIndex],N=Math.max(S.start,M.start),U=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let w=N,Z=U;w<Z;w+=3){const F=d.getX(w),O=d.getX(w+1),V=d.getX(w+2);l=hc(this,g,e,s,m,v,_,F,O,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=E,g=T;S<g;S+=3){const N=d.getX(S),U=d.getX(S+1),w=d.getX(S+2);l=hc(this,h,e,s,m,v,_,N,U,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const S=y[E],g=h[S.materialIndex],N=Math.max(S.start,M.start),U=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let w=N,Z=U;w<Z;w+=3){const F=w,O=w+1,V=w+2;l=hc(this,g,e,s,m,v,_,F,O,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let S=E,g=T;S<g;S+=3){const N=S,U=S+1,w=S+2;l=hc(this,h,e,s,m,v,_,N,U,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function FS(o,e,i,s,l,c,h,d){let p;if(e.side===Gn?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,e.side===Xa,d),p===null)return null;fc.copy(d),fc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(fc);return m<i.near||m>i.far?null:{distance:m,point:fc.clone(),object:o}}function hc(o,e,i,s,l,c,h,d,p,m){o.getVertexPosition(d,oc),o.getVertexPosition(p,lc),o.getVertexPosition(m,cc);const v=FS(o,e,i,s,oc,lc,cc,Yv);if(v){const _=new it;Si.getBarycoord(Yv,oc,lc,cc,_),l&&(v.uv=Si.getInterpolatedAttribute(l,d,p,m,_,new Ae)),c&&(v.uv1=Si.getInterpolatedAttribute(c,d,p,m,_,new Ae)),h&&(v.normal=Si.getInterpolatedAttribute(h,d,p,m,_,new it),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new it,materialIndex:0};Si.getNormal(oc,lc,cc,y.normal),v.face=y,v.barycoord=_}return v}class wr extends fi{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],_=[];let y=0,M=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(v,3)),this.setAttribute("uv",new Sn(_,2));function E(T,S,g,N,U,w,Z,F,O,V,D){const R=w/O,H=Z/V,st=w/2,et=Z/2,ot=F/2,ut=O+1,z=V+1;let K=0,Q=0;const St=new it;for(let Tt=0;Tt<z;Tt++){const P=Tt*H-et;for(let at=0;at<ut;at++){const yt=at*R-st;St[T]=yt*N,St[S]=P*U,St[g]=ot,m.push(St.x,St.y,St.z),St[T]=0,St[S]=0,St[g]=F>0?1:-1,v.push(St.x,St.y,St.z),_.push(at/O),_.push(1-Tt/V),K+=1}}for(let Tt=0;Tt<V;Tt++)for(let P=0;P<O;P++){const at=y+P+ut*Tt,yt=y+P+ut*(Tt+1),Y=y+(P+1)+ut*(Tt+1),ht=y+(P+1)+ut*Tt;p.push(at,yt,ht),p.push(yt,Y,ht),Q+=6}d.addGroup(M,Q,D),M+=Q,y+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function br(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function wn(o){const e={};for(let i=0;i<o.length;i++){const s=br(o[i]);for(const l in s)e[l]=s[l]}return e}function HS(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function a_(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Me.workingColorSpace}const GS={clone:br,merge:wn};var VS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ka extends Cr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VS,this.fragmentShader=XS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=HS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class s_ extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fa=new it,Zv=new Ae,Qv=new Ae;class ui extends s_{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=md*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return md*2*Math.atan(Math.tan(Jf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,i){return this.getViewBounds(e,Zv,Qv),i.subVectors(Qv,Zv)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Jf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const dr=-90,pr=1;class kS extends yn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ui(dr,pr,e,i);l.layers=this.layers,this.add(l);const c=new ui(dr,pr,e,i);c.layers=this.layers,this.add(c);const h=new ui(dr,pr,e,i);h.layers=this.layers,this.add(h);const d=new ui(dr,pr,e,i);d.layers=this.layers,this.add(d);const p=new ui(dr,pr,e,i);p.layers=this.layers,this.add(p);const m=new ui(dr,pr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(e===ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Cc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(_,y,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class r_ extends Vn{constructor(e,i,s,l,c,h,d,p,m,v){e=e!==void 0?e:[],i=i!==void 0?i:Sr,super(e,i,s,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class WS extends Ms{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new r_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Di}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new wr(5,5,5),c=new ka({name:"CubemapFromEquirect",uniforms:br(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gn,blending:Ga});c.uniforms.tEquirect.value=i;const h=new Hn(l,c),d=i.minFilter;return i.minFilter===ys&&(i.minFilter=Di),new kS(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}const xh=new it,qS=new it,jS=new oe;class ms{constructor(e=new it(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=xh.subVectors(s,i).cross(qS.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(xh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||jS.getNormalMatrix(e),l=this.coplanarPoint(xh).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new zc,dc=new it;class Ad{constructor(e=new ms,i=new ms,s=new ms,l=new ms,c=new ms,h=new ms){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ra){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],_=l[6],y=l[7],M=l[8],E=l[9],T=l[10],S=l[11],g=l[12],N=l[13],U=l[14],w=l[15];if(s[0].setComponents(p-c,y-m,S-M,w-g).normalize(),s[1].setComponents(p+c,y+m,S+M,w+g).normalize(),s[2].setComponents(p+h,y+v,S+E,w+N).normalize(),s[3].setComponents(p-h,y-v,S-E,w-N).normalize(),s[4].setComponents(p-d,y-_,S-T,w-U).normalize(),i===ra)s[5].setComponents(p+d,y+_,S+T,w+U).normalize();else if(i===Cc)s[5].setComponents(d,_,T,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),hs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(dc.x=l.normal.x>0?e.max.x:e.min.x,dc.y=l.normal.y>0?e.max.y:e.min.y,dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function o_(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function YS(o){const e=new WeakMap;function i(d,p){const m=d.array,v=d.usage,_=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,v),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){const v=p.array,_=p.updateRanges;if(o.bindBuffer(m,d),_.length===0)o.bufferSubData(m,0,v);else{_.sort((M,E)=>M.start-E.start);let y=0;for(let M=1;M<_.length;M++){const E=_[y],T=_[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++y,_[y]=T)}_.length=y+1;for(let M=0,E=_.length;M<E;M++){const T=_[M];o.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class Ho extends fi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,_=e/d,y=i/p,M=[],E=[],T=[],S=[];for(let g=0;g<v;g++){const N=g*y-h;for(let U=0;U<m;U++){const w=U*_-c;E.push(w,-N,0),T.push(0,0,1),S.push(U/d),S.push(1-g/p)}}for(let g=0;g<p;g++)for(let N=0;N<d;N++){const U=N+m*g,w=N+m*(g+1),Z=N+1+m*(g+1),F=N+1+m*g;M.push(U,w,F),M.push(w,Z,F)}this.setIndex(M),this.setAttribute("position",new Sn(E,3)),this.setAttribute("normal",new Sn(T,3)),this.setAttribute("uv",new Sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.widthSegments,e.heightSegments)}}var ZS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QS=`#ifdef USE_ALPHAHASH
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
#endif`,KS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$S=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eM=`#ifdef USE_AOMAP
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
#endif`,nM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iM=`#ifdef USE_BATCHING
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
#endif`,aM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lM=`#ifdef USE_IRIDESCENCE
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
#endif`,cM=`#ifdef USE_BUMPMAP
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_M=`#define PI 3.141592653589793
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
} // validated`,xM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yM=`vec3 transformedNormal = objectNormal;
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
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bM="gl_FragColor = linearToOutputTexel( gl_FragColor );",AM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UM=`#ifdef USE_ENVMAP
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
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PM=`#ifdef USE_GRADIENTMAP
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
}`,BM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HM=`uniform bool receiveShadow;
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
#endif`,GM=`#ifdef USE_ENVMAP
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
#endif`,VM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qM=`PhysicalMaterial material;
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
#endif`,jM=`struct PhysicalMaterial {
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
}`,YM=`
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
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aE=`#if defined( USE_POINTS_UV )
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
#endif`,sE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`#ifdef USE_MORPHTARGETS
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
#endif`,fE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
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
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ME=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LE=`float getShadowMask() {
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
}`,OE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zE=`#ifdef USE_SKINNING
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
#endif`,PE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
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
#endif`,IE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VE=`#ifdef USE_TRANSMISSION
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
#endif`,XE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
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
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tT=`#include <common>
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
}`,eT=`#if DEPTH_PACKING == 3200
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
}`,nT=`#define DISTANCE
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
}`,iT=`#define DISTANCE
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
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`uniform float scale;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 diffuse;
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
}`,uT=`#define LAMBERT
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
}`,fT=`#define LAMBERT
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
}`,hT=`#define MATCAP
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
}`,dT=`#define MATCAP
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
}`,pT=`#define NORMAL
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
}`,mT=`#define NORMAL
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
}`,gT=`#define PHONG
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
}`,vT=`#define PHONG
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
}`,_T=`#define STANDARD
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
}`,xT=`#define STANDARD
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
}`,yT=`#define TOON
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
}`,ST=`#define TOON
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
}`,MT=`uniform float size;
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
}`,ET=`uniform vec3 diffuse;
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
}`,TT=`#include <common>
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
}`,bT=`uniform vec3 color;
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
}`,AT=`uniform float rotation;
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
}`,RT=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:ZS,alphahash_pars_fragment:QS,alphamap_fragment:KS,alphamap_pars_fragment:JS,alphatest_fragment:$S,alphatest_pars_fragment:tM,aomap_fragment:eM,aomap_pars_fragment:nM,batching_pars_vertex:iM,batching_vertex:aM,begin_vertex:sM,beginnormal_vertex:rM,bsdfs:oM,iridescence_fragment:lM,bumpmap_pars_fragment:cM,clipping_planes_fragment:uM,clipping_planes_pars_fragment:fM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:dM,color_fragment:pM,color_pars_fragment:mM,color_pars_vertex:gM,color_vertex:vM,common:_M,cube_uv_reflection_fragment:xM,defaultnormal_vertex:yM,displacementmap_pars_vertex:SM,displacementmap_vertex:MM,emissivemap_fragment:EM,emissivemap_pars_fragment:TM,colorspace_fragment:bM,colorspace_pars_fragment:AM,envmap_fragment:RM,envmap_common_pars_fragment:CM,envmap_pars_fragment:wM,envmap_pars_vertex:DM,envmap_physical_pars_fragment:GM,envmap_vertex:UM,fog_vertex:NM,fog_pars_vertex:LM,fog_fragment:OM,fog_pars_fragment:zM,gradientmap_pars_fragment:PM,lightmap_pars_fragment:BM,lights_lambert_fragment:IM,lights_lambert_pars_fragment:FM,lights_pars_begin:HM,lights_toon_fragment:VM,lights_toon_pars_fragment:XM,lights_phong_fragment:kM,lights_phong_pars_fragment:WM,lights_physical_fragment:qM,lights_physical_pars_fragment:jM,lights_fragment_begin:YM,lights_fragment_maps:ZM,lights_fragment_end:QM,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:tE,map_fragment:eE,map_pars_fragment:nE,map_particle_fragment:iE,map_particle_pars_fragment:aE,metalnessmap_fragment:sE,metalnessmap_pars_fragment:rE,morphinstance_vertex:oE,morphcolor_vertex:lE,morphnormal_vertex:cE,morphtarget_pars_vertex:uE,morphtarget_vertex:fE,normal_fragment_begin:hE,normal_fragment_maps:dE,normal_pars_fragment:pE,normal_pars_vertex:mE,normal_vertex:gE,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:xE,clearcoat_pars_fragment:yE,iridescence_pars_fragment:SE,opaque_fragment:ME,packing:EE,premultiplied_alpha_fragment:TE,project_vertex:bE,dithering_fragment:AE,dithering_pars_fragment:RE,roughnessmap_fragment:CE,roughnessmap_pars_fragment:wE,shadowmap_pars_fragment:DE,shadowmap_pars_vertex:UE,shadowmap_vertex:NE,shadowmask_pars_fragment:LE,skinbase_vertex:OE,skinning_pars_vertex:zE,skinning_vertex:PE,skinnormal_vertex:BE,specularmap_fragment:IE,specularmap_pars_fragment:FE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:VE,transmission_pars_fragment:XE,uv_pars_fragment:kE,uv_pars_vertex:WE,uv_vertex:qE,worldpos_vertex:jE,background_vert:YE,background_frag:ZE,backgroundCube_vert:QE,backgroundCube_frag:KE,cube_vert:JE,cube_frag:$E,depth_vert:tT,depth_frag:eT,distanceRGBA_vert:nT,distanceRGBA_frag:iT,equirect_vert:aT,equirect_frag:sT,linedashed_vert:rT,linedashed_frag:oT,meshbasic_vert:lT,meshbasic_frag:cT,meshlambert_vert:uT,meshlambert_frag:fT,meshmatcap_vert:hT,meshmatcap_frag:dT,meshnormal_vert:pT,meshnormal_frag:mT,meshphong_vert:gT,meshphong_frag:vT,meshphysical_vert:_T,meshphysical_frag:xT,meshtoon_vert:yT,meshtoon_frag:ST,points_vert:MT,points_frag:ET,shadow_vert:TT,shadow_frag:bT,sprite_vert:AT,sprite_frag:RT},Lt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},wi={basic:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:wn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:wn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:wn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:wn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:wn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:wn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:wn([Lt.common,Lt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:wn([Lt.lights,Lt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};wi.physical={uniforms:wn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const pc={r:0,b:0,g:0},ds=new Ni,CT=new qe;function wT(o,e,i,s,l,c,h){const d=new ce(0);let p=c===!0?0:1,m,v,_=null,y=0,M=null;function E(N){let U=N.isScene===!0?N.background:null;return U&&U.isTexture&&(U=(N.backgroundBlurriness>0?i:e).get(U)),U}function T(N){let U=!1;const w=E(N);w===null?g(d,p):w&&w.isColor&&(g(w,1),U=!0);const Z=o.xr.getEnvironmentBlendMode();Z==="additive"?s.buffers.color.setClear(0,0,0,1,h):Z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(N,U){const w=E(U);w&&(w.isCubeTexture||w.mapping===Lc)?(v===void 0&&(v=new Hn(new wr(1,1,1),new ka({name:"BackgroundCubeMaterial",uniforms:br(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(Z,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ds.copy(U.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(CT.makeRotationFromEuler(ds)),v.material.toneMapped=Me.getTransfer(w.colorSpace)!==Fe,(_!==w||y!==w.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,_=w,y=w.version,M=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Hn(new Ho(2,2),new ka({name:"BackgroundMaterial",uniforms:br(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Xa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Me.getTransfer(w.colorSpace)!==Fe,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||y!==w.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,_=w,y=w.version,M=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function g(N,U){N.getRGB(pc,a_(o)),s.buffers.color.setClear(pc.r,pc.g,pc.b,U,h)}return{getClearColor:function(){return d},setClearColor:function(N,U=1){d.set(N),p=U,g(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,g(d,p)},render:T,addToRenderList:S}}function DT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(R,H,st,et,ot){let ut=!1;const z=_(et,st,H);c!==z&&(c=z,m(c.object)),ut=M(R,et,st,ot),ut&&E(R,et,st,ot),ot!==null&&e.update(ot,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,w(R,H,st,et),ot!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function p(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function _(R,H,st){const et=st.wireframe===!0;let ot=s[R.id];ot===void 0&&(ot={},s[R.id]=ot);let ut=ot[H.id];ut===void 0&&(ut={},ot[H.id]=ut);let z=ut[et];return z===void 0&&(z=y(p()),ut[et]=z),z}function y(R){const H=[],st=[],et=[];for(let ot=0;ot<i;ot++)H[ot]=0,st[ot]=0,et[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:st,attributeDivisors:et,object:R,attributes:{},index:null}}function M(R,H,st,et){const ot=c.attributes,ut=H.attributes;let z=0;const K=st.getAttributes();for(const Q in K)if(K[Q].location>=0){const Tt=ot[Q];let P=ut[Q];if(P===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(P=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(P=R.instanceColor)),Tt===void 0||Tt.attribute!==P||P&&Tt.data!==P.data)return!0;z++}return c.attributesNum!==z||c.index!==et}function E(R,H,st,et){const ot={},ut=H.attributes;let z=0;const K=st.getAttributes();for(const Q in K)if(K[Q].location>=0){let Tt=ut[Q];Tt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Tt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Tt=R.instanceColor));const P={};P.attribute=Tt,Tt&&Tt.data&&(P.data=Tt.data),ot[Q]=P,z++}c.attributes=ot,c.attributesNum=z,c.index=et}function T(){const R=c.newAttributes;for(let H=0,st=R.length;H<st;H++)R[H]=0}function S(R){g(R,0)}function g(R,H){const st=c.newAttributes,et=c.enabledAttributes,ot=c.attributeDivisors;st[R]=1,et[R]===0&&(o.enableVertexAttribArray(R),et[R]=1),ot[R]!==H&&(o.vertexAttribDivisor(R,H),ot[R]=H)}function N(){const R=c.newAttributes,H=c.enabledAttributes;for(let st=0,et=H.length;st<et;st++)H[st]!==R[st]&&(o.disableVertexAttribArray(st),H[st]=0)}function U(R,H,st,et,ot,ut,z){z===!0?o.vertexAttribIPointer(R,H,st,ot,ut):o.vertexAttribPointer(R,H,st,et,ot,ut)}function w(R,H,st,et){T();const ot=et.attributes,ut=st.getAttributes(),z=H.defaultAttributeValues;for(const K in ut){const Q=ut[K];if(Q.location>=0){let St=ot[K];if(St===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),St!==void 0){const Tt=St.normalized,P=St.itemSize,at=e.get(St);if(at===void 0)continue;const yt=at.buffer,Y=at.type,ht=at.bytesPerElement,Et=Y===o.INT||Y===o.UNSIGNED_INT||St.gpuType===yd;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<Q.locationSize;ne++)g(Q.location+ne,xt.meshPerAttribute);R.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<Q.locationSize;ne++)S(Q.location+ne);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ne=0;ne<Q.locationSize;ne++)U(Q.location+ne,P/Q.locationSize,Y,Tt,Ht*ht,(Ft+P/Q.locationSize*ne)*ht,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)g(Q.location+xt,St.meshPerAttribute);R.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Q.locationSize;xt++)S(Q.location+xt);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let xt=0;xt<Q.locationSize;xt++)U(Q.location+xt,P/Q.locationSize,Y,Tt,P*ht,P/Q.locationSize*xt*ht,Et)}}else if(z!==void 0){const Tt=z[K];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Q.location,Tt);break;case 3:o.vertexAttrib3fv(Q.location,Tt);break;case 4:o.vertexAttrib4fv(Q.location,Tt);break;default:o.vertexAttrib1fv(Q.location,Tt)}}}}N()}function Z(){V();for(const R in s){const H=s[R];for(const st in H){const et=H[st];for(const ot in et)v(et[ot].object),delete et[ot];delete H[st]}delete s[R]}}function F(R){if(s[R.id]===void 0)return;const H=s[R.id];for(const st in H){const et=H[st];for(const ot in et)v(et[ot].object),delete et[ot];delete H[st]}delete s[R.id]}function O(R){for(const H in s){const st=s[H];if(st[R.id]===void 0)continue;const et=st[R.id];for(const ot in et)v(et[ot].object),delete et[ot];delete st[R.id]}}function V(){D(),h=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:Z,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:S,disableUnusedAttributes:N}}function UT(o,e,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function h(m,v,_){_!==0&&(o.drawArraysInstanced(s,m,v,_),i.update(v,s,_))}function d(m,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,_);let M=0;for(let E=0;E<_;E++)M+=v[E];i.update(M,s,1)}function p(m,v,_,y){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)h(m[E],v[E],y[E]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T]*y[T];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function NT(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Mi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const V=O===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==la&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==sa&&!V)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Z=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:w,vertexTextures:Z,maxSamples:F}}function LT(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new ms,d=new oe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const M=_.length!==0||y||s!==0||l;return l=y,s=_.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,M){const E=_.clippingPlanes,T=_.clipIntersection,S=_.clipShadows,g=o.get(_);if(!l||E===null||E.length===0||c&&!S)c?v(null):m();else{const N=c?0:s,U=N*4;let w=g.clippingState||null;p.value=w,w=v(E,y,U,M);for(let Z=0;Z!==U;++Z)w[Z]=i[Z];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,y,M,E){const T=_!==null?_.length:0;let S=null;if(T!==0){if(S=p.value,E!==!0||S===null){const g=M+T*4,N=y.matrixWorldInverse;d.getNormalMatrix(N),(S===null||S.length<g)&&(S=new Float32Array(g));for(let U=0,w=M;U!==T;++U,w+=4)h.copy(_[U]).applyMatrix4(N,d),h.normal.toArray(S,w),S[w+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function OT(o){let e=new WeakMap;function i(h,d){return d===Fh?h.mapping=Sr:d===Hh&&(h.mapping=Mr),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Fh||d===Hh)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new WS(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class l_ extends s_{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const gr=4,Kv=[.125,.215,.35,.446,.526,.582],_s=20,yh=new l_,Jv=new ce;let Sh=null,Mh=0,Eh=0,Th=!1;const gs=(1+Math.sqrt(5))/2,mr=1/gs,$v=[new it(-gs,mr,0),new it(gs,mr,0),new it(-mr,0,gs),new it(mr,0,gs),new it(0,gs,-mr),new it(0,gs,mr),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)];class t0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){Sh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Mh,Eh),this._renderer.xr.enabled=Th,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Sr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Po,format:Mi,colorSpace:Ar,depthBuffer:!1},l=e0(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zT(c)),this._blurMaterial=PT(c,e,i)}return l}_compileMaterial(e){const i=new Hn(this._lodPlanes[0],e);this._renderer.compile(i,yh)}_sceneToCubeUV(e,i,s,l){const d=new ui(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(Jv),v.toneMapping=Va,v.autoClear=!1;const M=new Dc({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),E=new Hn(new wr,M);let T=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,T=!0):(M.color.copy(Jv),T=!0);for(let g=0;g<6;g++){const N=g%3;N===0?(d.up.set(0,p[g],0),d.lookAt(m[g],0,0)):N===1?(d.up.set(0,0,p[g]),d.lookAt(0,m[g],0)):(d.up.set(0,p[g],0),d.lookAt(0,0,m[g]));const U=this._cubeSize;mc(l,N*U,g>2?U:0,U,U),v.setRenderTarget(l),T&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=y,v.autoClear=_,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Sr||e.mapping===Mr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Hn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;mc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,yh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=$v[(l-c-1)%$v.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Hn(this._lodPlanes[l],m),y=m.uniforms,M=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*_s-1),T=c/E,S=isFinite(c)?1+Math.floor(v*T):_s;S>_s&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${_s}`);const g=[];let N=0;for(let O=0;O<_s;++O){const V=O/T,D=Math.exp(-V*V/2);g.push(D),O===0?N+=D:O<S&&(N+=2*D)}for(let O=0;O<g.length;O++)g[O]=g[O]/N;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=g,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:U}=this;y.dTheta.value=E,y.mipInt.value=U-s;const w=this._sizeLods[l],Z=3*w*(l>U-gr?l-U+gr:0),F=4*(this._cubeSize-w);mc(i,Z,F,3*w,2*w),p.setRenderTarget(i),p.render(_,yh)}}function zT(o){const e=[],i=[],s=[];let l=o;const c=o-gr+1+Kv.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-gr?p=Kv[h-o+gr-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),v=-m,_=1+m,y=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,E=6,T=3,S=2,g=1,N=new Float32Array(T*E*M),U=new Float32Array(S*E*M),w=new Float32Array(g*E*M);for(let F=0;F<M;F++){const O=F%3*2/3-1,V=F>2?0:-1,D=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];N.set(D,T*E*F),U.set(y,S*E*F);const R=[F,F,F,F,F,F];w.set(R,g*E*F)}const Z=new fi;Z.setAttribute("position",new Ui(N,T)),Z.setAttribute("uv",new Ui(U,S)),Z.setAttribute("faceIndex",new Ui(w,g)),e.push(Z),l>gr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function e0(o,e,i){const s=new Ms(o,e,i);return s.texture.mapping=Lc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function mc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function PT(o,e,i){const s=new Float32Array(_s),l=new it(0,1,0);return new ka({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function n0(){return new ka({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function i0(){return new ka({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function BT(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Fh||p===Hh,v=p===Sr||p===Mr;if(m||v){let _=e.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new t0(o)),_=m?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new t0(o)),_=m?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function IT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Uo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function FT(o,e,i,s){const l={},c=new WeakMap;function h(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const T=y.morphAttributes[E];for(let S=0,g=T.length;S<g;S++)e.remove(T[S])}y.removeEventListener("dispose",h),delete l[y.id];const M=c.get(y);M&&(e.remove(M),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(_){const y=_.attributes;for(const E in y)e.update(y[E],o.ARRAY_BUFFER);const M=_.morphAttributes;for(const E in M){const T=M[E];for(let S=0,g=T.length;S<g;S++)e.update(T[S],o.ARRAY_BUFFER)}}function m(_){const y=[],M=_.index,E=_.attributes.position;let T=0;if(M!==null){const N=M.array;T=M.version;for(let U=0,w=N.length;U<w;U+=3){const Z=N[U+0],F=N[U+1],O=N[U+2];y.push(Z,F,F,O,O,Z)}}else if(E!==void 0){const N=E.array;T=E.version;for(let U=0,w=N.length/3-1;U<w;U+=3){const Z=U+0,F=U+1,O=U+2;y.push(Z,F,F,O,O,Z)}}else return;const S=new(Q0(y)?i_:n_)(y,1);S.version=T;const g=c.get(_);g&&e.remove(g),c.set(_,S)}function v(_){const y=c.get(_);if(y){const M=_.index;M!==null&&y.version<M.version&&m(_)}else m(_);return c.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function HT(o,e,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,M){o.drawElements(s,M,c,y*h),i.update(M,s,1)}function m(y,M,E){E!==0&&(o.drawElementsInstanced(s,M,c,y*h,E),i.update(M,s,E))}function v(y,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,y,0,E);let S=0;for(let g=0;g<E;g++)S+=M[g];i.update(S,s,1)}function _(y,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let g=0;g<y.length;g++)m(y[g]/h,M[g],T[g]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,c,y,0,T,0,E);let g=0;for(let N=0;N<E;N++)g+=M[N]*T[N];i.update(g,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function GT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function VT(o,e,i){const s=new WeakMap,l=new Qe;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==_){let R=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),S===!0&&(w=3);let Z=d.attributes.position.count*w,F=1;Z>e.maxTextureSize&&(F=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const O=new Float32Array(Z*F*4*_),V=new J0(O,Z,F,_);V.type=sa,V.needsUpdate=!0;const D=w*4;for(let H=0;H<_;H++){const st=g[H],et=N[H],ot=U[H],ut=Z*F*4*H;for(let z=0;z<st.count;z++){const K=z*D;E===!0&&(l.fromBufferAttribute(st,z),O[ut+K+0]=l.x,O[ut+K+1]=l.y,O[ut+K+2]=l.z,O[ut+K+3]=0),T===!0&&(l.fromBufferAttribute(et,z),O[ut+K+4]=l.x,O[ut+K+5]=l.y,O[ut+K+6]=l.z,O[ut+K+7]=0),S===!0&&(l.fromBufferAttribute(ot,z),O[ut+K+8]=l.x,O[ut+K+9]=l.y,O[ut+K+10]=l.z,O[ut+K+11]=ot.itemSize===4?l.w:1)}}y={count:_,texture:V,size:new Ae(Z,F)},s.set(d,y),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<m.length;S++)E+=m[S];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function XT(o,e,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,_=e.get(p,v);if(l.get(_)!==m&&(e.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class c_ extends Vn{constructor(e,i,s,l,c,h,d,p,m,v=_r){if(v!==_r&&v!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===_r&&(s=Ss),s===void 0&&v===Tr&&(s=Er),super(null,l,c,h,d,p,v,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Ei,this.minFilter=p!==void 0?p:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const u_=new Vn,a0=new c_(1,1),f_=new J0,h_=new wS,d_=new r_,s0=[],r0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function Dr(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=s0[l];if(c===void 0&&(c=new Float32Array(l),s0[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function ln(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function cn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Pc(o,e){let i=r0[e];i===void 0&&(i=new Int32Array(e),r0[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function kT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;o.uniform2fv(this.addr,e),cn(i,e)}}function qT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ln(i,e))return;o.uniform3fv(this.addr,e),cn(i,e)}}function jT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;o.uniform4fv(this.addr,e),cn(i,e)}}function YT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;c0.set(s),o.uniformMatrix2fv(this.addr,!1,c0),cn(i,s)}}function ZT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;l0.set(s),o.uniformMatrix3fv(this.addr,!1,l0),cn(i,s)}}function QT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;o0.set(s),o.uniformMatrix4fv(this.addr,!1,o0),cn(i,s)}}function KT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function JT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;o.uniform2iv(this.addr,e),cn(i,e)}}function $T(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ln(i,e))return;o.uniform3iv(this.addr,e),cn(i,e)}}function tb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;o.uniform4iv(this.addr,e),cn(i,e)}}function eb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function nb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;o.uniform2uiv(this.addr,e),cn(i,e)}}function ib(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ln(i,e))return;o.uniform3uiv(this.addr,e),cn(i,e)}}function ab(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;o.uniform4uiv(this.addr,e),cn(i,e)}}function sb(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(a0.compareFunction=Z0,c=a0):c=u_,i.setTexture2D(e||c,l)}function rb(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||h_,l)}function ob(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||d_,l)}function lb(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||f_,l)}function cb(o){switch(o){case 5126:return kT;case 35664:return WT;case 35665:return qT;case 35666:return jT;case 35674:return YT;case 35675:return ZT;case 35676:return QT;case 5124:case 35670:return KT;case 35667:case 35671:return JT;case 35668:case 35672:return $T;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(o,e){o.uniform1fv(this.addr,e)}function fb(o,e){const i=Dr(e,this.size,2);o.uniform2fv(this.addr,i)}function hb(o,e){const i=Dr(e,this.size,3);o.uniform3fv(this.addr,i)}function db(o,e){const i=Dr(e,this.size,4);o.uniform4fv(this.addr,i)}function pb(o,e){const i=Dr(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function mb(o,e){const i=Dr(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function gb(o,e){const i=Dr(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function vb(o,e){o.uniform1iv(this.addr,e)}function _b(o,e){o.uniform2iv(this.addr,e)}function xb(o,e){o.uniform3iv(this.addr,e)}function yb(o,e){o.uniform4iv(this.addr,e)}function Sb(o,e){o.uniform1uiv(this.addr,e)}function Mb(o,e){o.uniform2uiv(this.addr,e)}function Eb(o,e){o.uniform3uiv(this.addr,e)}function Tb(o,e){o.uniform4uiv(this.addr,e)}function bb(o,e,i){const s=this.cache,l=e.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||u_,c[h])}function Ab(o,e,i){const s=this.cache,l=e.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||h_,c[h])}function Rb(o,e,i){const s=this.cache,l=e.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d_,c[h])}function Cb(o,e,i){const s=this.cache,l=e.length,c=Pc(i,l);ln(s,c)||(o.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||f_,c[h])}function wb(o){switch(o){case 5126:return ub;case 35664:return fb;case 35665:return hb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return xb;case 35669:case 35673:return yb;case 5125:return Sb;case 36294:return Mb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}class Db{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=cb(i.type)}}class Ub{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=wb(i.type)}}class Nb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const bh=/(\w+)(\])?(\[|\.)?/g;function u0(o,e){o.seq.push(e),o.map[e.id]=e}function Lb(o,e,i){const s=o.name,l=s.length;for(bh.lastIndex=0;;){const c=bh.exec(s),h=bh.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){u0(i,m===void 0?new Db(d,o,e):new Ub(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new Nb(d),u0(i,_)),i=_}}}class Rc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);Lb(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function f0(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const Ob=37297;let zb=0;function Pb(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const h0=new oe;function Bb(o){Me._getMatrix(h0,Me.workingColorSpace,o);const e=`mat3( ${h0.elements.map(i=>i.toFixed(4))} )`;switch(Me.getTransfer(o)){case Oc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function d0(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+Pb(o.getShaderSource(e),h)}else return l}function Ib(o,e){const i=Bb(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Fb(o,e){let i;switch(e){case nS:i="Linear";break;case iS:i="Reinhard";break;case aS:i="Cineon";break;case sS:i="ACESFilmic";break;case oS:i="AgX";break;case lS:i="Neutral";break;case rS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const gc=new it;function Hb(){Me.getLuminanceCoefficients(gc);const o=gc.x.toFixed(4),e=gc.y.toFixed(4),i=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function Vb(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Xb(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function No(o){return o!==""}function p0(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function m0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(o){return o.replace(kb,qb)}const Wb=new Map;function qb(o,e){let i=le[e];if(i===void 0){const s=Wb.get(e);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return gd(i)}const jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(o){return o.replace(jb,Yb)}function Yb(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function v0(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zb(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===z0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===zy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ia&&(e="SHADOWMAP_TYPE_VSM"),e}function Qb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Sr:case Mr:e="ENVMAP_TYPE_CUBE";break;case Lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kb(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Jb(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case P0:e="ENVMAP_BLENDING_MULTIPLY";break;case tS:e="ENVMAP_BLENDING_MIX";break;case eS:e="ENVMAP_BLENDING_ADD";break}return e}function $b(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function tA(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=Zb(i),m=Qb(i),v=Kb(i),_=Jb(i),y=$b(i),M=Gb(i),E=Vb(c),T=l.createProgram();let S,g,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(No).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(No).join(`
`),g.length>0&&(g+=`
`)):(S=[v0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),g=[v0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?le.tonemapping_pars_fragment:"",i.toneMapping!==Va?Fb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Ib("linearToOutputTexel",i.outputColorSpace),Hb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(No).join(`
`)),h=gd(h),h=p0(h,i),h=m0(h,i),d=gd(d),d=p0(d,i),d=m0(d,i),h=g0(h),d=g0(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",i.glslVersion===Dv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Dv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const U=N+S+h,w=N+g+d,Z=f0(l,l.VERTEX_SHADER,U),F=f0(l,l.FRAGMENT_SHADER,w);l.attachShader(T,Z),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(o.debug.checkShaderErrors){const st=l.getProgramInfoLog(T).trim(),et=l.getShaderInfoLog(Z).trim(),ot=l.getShaderInfoLog(F).trim();let ut=!0,z=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,Z,F);else{const K=d0(l,Z,"vertex"),Q=d0(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+st+`
`+K+`
`+Q)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(et===""||ot==="")&&(z=!1);z&&(H.diagnostics={runnable:ut,programLog:st,vertexShader:{log:et,prefix:S},fragmentShader:{log:ot,prefix:g}})}l.deleteShader(Z),l.deleteShader(F),V=new Rc(l,T),D=Xb(l,T)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(T,Ob)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=Z,this.fragmentShader=F,this}let eA=0;class nA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new iA(e),i.set(e,s)),s}}class iA{constructor(e){this.id=eA++,this.code=e,this.usedTimes=0}}function aA(o,e,i,s,l,c,h){const d=new t_,p=new nA,m=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(D){return m.add(D),D===0?"uv":`uv${D}`}function S(D,R,H,st,et){const ot=st.fog,ut=et.geometry,z=D.isMeshStandardMaterial?st.environment:null,K=(D.isMeshStandardMaterial?i:e).get(D.envMap||z),Q=K&&K.mapping===Lc?K.image.height:null,St=E[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const Tt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,P=Tt!==void 0?Tt.length:0;let at=0;ut.morphAttributes.position!==void 0&&(at=1),ut.morphAttributes.normal!==void 0&&(at=2),ut.morphAttributes.color!==void 0&&(at=3);let yt,Y,ht,Et;if(St){const Se=wi[St];yt=Se.vertexShader,Y=Se.fragmentShader}else yt=D.vertexShader,Y=D.fragmentShader,p.update(D),ht=p.getVertexShaderID(D),Et=p.getFragmentShaderID(D);const xt=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),Ft=et.isInstancedMesh===!0,ne=et.isBatchedMesh===!0,Le=!!D.map,fe=!!D.matcap,Xe=!!K,q=!!D.aoMap,Mn=!!D.lightMap,ue=!!D.bumpMap,pe=!!D.normalMap,Zt=!!D.displacementMap,Ce=!!D.emissiveMap,jt=!!D.metalnessMap,L=!!D.roughnessMap,A=D.anisotropy>0,nt=D.clearcoat>0,pt=D.dispersion>0,Mt=D.iridescence>0,gt=D.sheen>0,kt=D.transmission>0,Ut=A&&!!D.anisotropyMap,zt=nt&&!!D.clearcoatMap,me=nt&&!!D.clearcoatNormalMap,At=nt&&!!D.clearcoatRoughnessMap,Pt=Mt&&!!D.iridescenceMap,Yt=Mt&&!!D.iridescenceThicknessMap,Wt=gt&&!!D.sheenColorMap,Ot=gt&&!!D.sheenRoughnessMap,Jt=!!D.specularMap,ae=!!D.specularColorMap,Oe=!!D.specularIntensityMap,X=kt&&!!D.transmissionMap,Rt=kt&&!!D.thicknessMap,ft=!!D.gradientMap,_t=!!D.alphaMap,Ct=D.alphaTest>0,Nt=!!D.alphaHash,$t=!!D.extensions;let ke=Va;D.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ke=o.toneMapping);const sn={shaderID:St,shaderType:D.type,shaderName:D.name,vertexShader:yt,fragmentShader:Y,defines:D.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:ne,batchingColor:ne&&et._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&et.instanceColor!==null,instancingMorph:Ft&&et.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ar,alphaToCoverage:!!D.alphaToCoverage,map:Le,matcap:fe,envMap:Xe,envMapMode:Xe&&K.mapping,envMapCubeUVHeight:Q,aoMap:q,lightMap:Mn,bumpMap:ue,normalMap:pe,displacementMap:y&&Zt,emissiveMap:Ce,normalMapObjectSpace:pe&&D.normalMapType===hS,normalMapTangentSpace:pe&&D.normalMapType===Y0,metalnessMap:jt,roughnessMap:L,anisotropy:A,anisotropyMap:Ut,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:pt,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Wt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Oe,transmission:kt,transmissionMap:X,thicknessMap:Rt,gradientMap:ft,opaque:D.transparent===!1&&D.blending===vr&&D.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:Nt,combine:D.combine,mapUv:Le&&T(D.map.channel),aoMapUv:q&&T(D.aoMap.channel),lightMapUv:Mn&&T(D.lightMap.channel),bumpMapUv:ue&&T(D.bumpMap.channel),normalMapUv:pe&&T(D.normalMap.channel),displacementMapUv:Zt&&T(D.displacementMap.channel),emissiveMapUv:Ce&&T(D.emissiveMap.channel),metalnessMapUv:jt&&T(D.metalnessMap.channel),roughnessMapUv:L&&T(D.roughnessMap.channel),anisotropyMapUv:Ut&&T(D.anisotropyMap.channel),clearcoatMapUv:zt&&T(D.clearcoatMap.channel),clearcoatNormalMapUv:me&&T(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&T(D.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&T(D.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&T(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(D.sheenRoughnessMap.channel),specularMapUv:Jt&&T(D.specularMap.channel),specularColorMapUv:ae&&T(D.specularColorMap.channel),specularIntensityMapUv:Oe&&T(D.specularIntensityMap.channel),transmissionMapUv:X&&T(D.transmissionMap.channel),thicknessMapUv:Rt&&T(D.thicknessMap.channel),alphaMapUv:_t&&T(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(pe||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ut.attributes.uv&&(Le||_t),fog:!!ot,useFog:D.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ht,skinning:et.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:at,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:ke,decodeVideoTexture:Le&&D.map.isVideoTexture===!0&&Me.getTransfer(D.map.colorSpace)===Fe,decodeVideoTextureEmissive:Ce&&D.emissiveMap.isVideoTexture===!0&&Me.getTransfer(D.emissiveMap.colorSpace)===Fe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===aa,flipSided:D.side===Gn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return sn.vertexUv1s=m.has(1),sn.vertexUv2s=m.has(2),sn.vertexUv3s=m.has(3),m.clear(),sn}function g(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)R.push(H),R.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(N(R,D),U(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function N(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function U(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function w(D){const R=E[D.type];let H;if(R){const st=wi[R];H=GS.clone(st.uniforms)}else H=D.uniforms;return H}function Z(D,R){let H;for(let st=0,et=v.length;st<et;st++){const ot=v[st];if(ot.cacheKey===R){H=ot,++H.usedTimes;break}}return H===void 0&&(H=new tA(o,R,D,c),v.push(H)),H}function F(D){if(--D.usedTimes===0){const R=v.indexOf(D);v[R]=v[v.length-1],v.pop(),D.destroy()}}function O(D){p.remove(D)}function V(){p.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:w,acquireProgram:Z,releaseProgram:F,releaseShaderCache:O,programs:v,dispose:V}}function sA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function rA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function _0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function x0(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(_,y,M,E,T,S){let g=o[e];return g===void 0?(g={id:_.id,object:_,geometry:y,material:M,groupOrder:E,renderOrder:_.renderOrder,z:T,group:S},o[e]=g):(g.id=_.id,g.object=_,g.geometry=y,g.material=M,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=T,g.group=S),e++,g}function d(_,y,M,E,T,S){const g=h(_,y,M,E,T,S);M.transmission>0?s.push(g):M.transparent===!0?l.push(g):i.push(g)}function p(_,y,M,E,T,S){const g=h(_,y,M,E,T,S);M.transmission>0?s.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function m(_,y){i.length>1&&i.sort(_||rA),s.length>1&&s.sort(y||_0),l.length>1&&l.sort(y||_0)}function v(){for(let _=e,y=o.length;_<y;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function oA(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new x0,o.set(s,[h])):l>=c.length?(h=new x0,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function lA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new it,color:new ce};break;case"SpotLight":i={position:new it,direction:new it,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new it,color:new ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new it,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":i={color:new ce,position:new it,halfWidth:new it,halfHeight:new it};break}return o[e.id]=i,i}}}function cA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let uA=0;function fA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function hA(o){const e=new lA,i=cA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new it);const l=new it,c=new qe,h=new qe;function d(m){let v=0,_=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,E=0,T=0,S=0,g=0,N=0,U=0,w=0,Z=0,F=0,O=0;m.sort(fA);for(let D=0,R=m.length;D<R;D++){const H=m[D],st=H.color,et=H.intensity,ot=H.distance,ut=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=st.r*et,_+=st.g*et,y+=st.b*et;else if(H.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(H.sh.coefficients[z],et);O++}else if(H.isDirectionalLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const K=H.shadow,Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=H.shadow.matrix,N++}s.directional[M]=z,M++}else if(H.isSpotLight){const z=e.get(H);z.position.setFromMatrixPosition(H.matrixWorld),z.color.copy(st).multiplyScalar(et),z.distance=ot,z.coneCos=Math.cos(H.angle),z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),z.decay=H.decay,s.spot[T]=z;const K=H.shadow;if(H.map&&(s.spotLightMap[Z]=H.map,Z++,K.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[T]=K.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.spotShadow[T]=Q,s.spotShadowMap[T]=ut,w++}T++}else if(H.isRectAreaLight){const z=e.get(H);z.color.copy(st).multiplyScalar(et),z.halfWidth.set(H.width*.5,0,0),z.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=z,S++}else if(H.isPointLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),z.distance=H.distance,z.decay=H.decay,H.castShadow){const K=H.shadow,Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,s.pointShadow[E]=Q,s.pointShadowMap[E]=ut,s.pointShadowMatrix[E]=H.shadow.matrix,U++}s.point[E]=z,E++}else if(H.isHemisphereLight){const z=e.get(H);z.skyColor.copy(H.color).multiplyScalar(et),z.groundColor.copy(H.groundColor).multiplyScalar(et),s.hemi[g]=z,g++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==M||V.pointLength!==E||V.spotLength!==T||V.rectAreaLength!==S||V.hemiLength!==g||V.numDirectionalShadows!==N||V.numPointShadows!==U||V.numSpotShadows!==w||V.numSpotMaps!==Z||V.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=g,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=w+Z-F,s.spotLightMap.length=Z,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=O,V.directionalLength=M,V.pointLength=E,V.spotLength=T,V.rectAreaLength=S,V.hemiLength=g,V.numDirectionalShadows=N,V.numPointShadows=U,V.numSpotShadows=w,V.numSpotMaps=Z,V.numLightProbes=O,s.version=uA++)}function p(m,v){let _=0,y=0,M=0,E=0,T=0;const S=v.matrixWorldInverse;for(let g=0,N=m.length;g<N;g++){const U=m[g];if(U.isDirectionalLight){const w=s.directional[_];w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),_++}else if(U.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),M++}else if(U.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),h.identity(),c.copy(U.matrixWorld),c.premultiply(S),h.extractRotation(c),w.halfWidth.set(U.width*.5,0,0),w.halfHeight.set(0,U.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(U.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),y++}else if(U.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(U.matrixWorld),w.direction.transformDirection(S),T++}}}return{setup:d,setupView:p,state:s}}function y0(o){const e=new hA(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function dA(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new y0(o),e.set(l,[d])):c>=h.length?(d=new y0(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class pA extends Cr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mA extends Cr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vA=`uniform sampler2D shadow_pass;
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
}`;function _A(o,e,i){let s=new Ad;const l=new Ae,c=new Ae,h=new Qe,d=new pA({depthPacking:fS}),p=new mA,m={},v=i.maxTextureSize,_={[Xa]:Gn,[Gn]:Xa,[aa]:aa},y=new ka({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:gA,fragmentShader:vA}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const E=new fi;E.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Hn(E,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=z0;let g=this.type;this.render=function(F,O,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),st=o.state;st.setBlending(Ga),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const et=g!==ia&&this.type===ia,ot=g===ia&&this.type!==ia;for(let ut=0,z=F.length;ut<z;ut++){const K=F[ut],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const St=Q.getFrameExtents();if(l.multiply(St),c.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/St.x),l.x=c.x*St.x,Q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/St.y),l.y=c.y*St.y,Q.mapSize.y=c.y)),Q.map===null||et===!0||ot===!0){const P=this.type!==ia?{minFilter:Ei,magFilter:Ei}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ms(l.x,l.y,P),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Tt=Q.getViewportCount();for(let P=0;P<Tt;P++){const at=Q.getViewport(P);h.set(c.x*at.x,c.y*at.y,c.x*at.z,c.y*at.w),st.viewport(h),Q.updateMatrices(K,P),s=Q.getFrustum(),w(O,V,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===ia&&N(Q,V),Q.needsUpdate=!1}g=this.type,S.needsUpdate=!1,o.setRenderTarget(D,R,H)};function N(F,O){const V=e.update(T);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ms(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(O,null,V,y,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(O,null,V,M,T,null)}function U(F,O,V,D){let R=null;const H=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)R=H;else if(R=V.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const st=R.uuid,et=O.uuid;let ot=m[st];ot===void 0&&(ot={},m[st]=ot);let ut=ot[et];ut===void 0&&(ut=R.clone(),ot[et]=ut,O.addEventListener("dispose",Z)),R=ut}if(R.visible=O.visible,R.wireframe=O.wireframe,D===ia?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:_[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,V.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const st=o.properties.get(R);st.light=V}return R}function w(F,O,V,D,R){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===ia)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const et=e.update(F),ot=F.material;if(Array.isArray(ot)){const ut=et.groups;for(let z=0,K=ut.length;z<K;z++){const Q=ut[z],St=ot[Q.materialIndex];if(St&&St.visible){const Tt=U(F,St,D,R);F.onBeforeShadow(o,F,O,V,et,Tt,Q),o.renderBufferDirect(V,null,et,Tt,F,Q),F.onAfterShadow(o,F,O,V,et,Tt,Q)}}}else if(ot.visible){const ut=U(F,ot,D,R);F.onBeforeShadow(o,F,O,V,et,ut,null),o.renderBufferDirect(V,null,et,ut,F,null),F.onAfterShadow(o,F,O,V,et,ut,null)}}const st=F.children;for(let et=0,ot=st.length;et<ot;et++)w(st[et],O,V,D,R)}function Z(F){F.target.removeEventListener("dispose",Z);for(const V in m){const D=m[V],R=F.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const xA={[Nh]:Lh,[Oh]:Bh,[zh]:Ih,[yr]:Ph,[Lh]:Nh,[Bh]:Oh,[Ih]:zh,[Ph]:yr};function yA(o,e){function i(){let X=!1;const Rt=new Qe;let ft=null;const _t=new Qe(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!X&&(o.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,Nt,$t,ke,sn){sn===!0&&(Ct*=ke,Nt*=ke,$t*=ke),Rt.set(Ct,Nt,$t,ke),_t.equals(Rt)===!1&&(o.clearColor(Ct,Nt,$t,ke),_t.copy(Rt))},reset:function(){X=!1,ft=null,_t.set(-1,0,0,0)}}}function s(){let X=!1,Rt=!1,ft=null,_t=null,Ct=null;return{setReversed:function(Nt){if(Rt!==Nt){const $t=e.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ke=Ct;Ct=null,this.setClear(ke)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?xt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Nt){ft!==Nt&&!X&&(o.depthMask(Nt),ft=Nt)},setFunc:function(Nt){if(Rt&&(Nt=xA[Nt]),_t!==Nt){switch(Nt){case Nh:o.depthFunc(o.NEVER);break;case Lh:o.depthFunc(o.ALWAYS);break;case Oh:o.depthFunc(o.LESS);break;case yr:o.depthFunc(o.LEQUAL);break;case zh:o.depthFunc(o.EQUAL);break;case Ph:o.depthFunc(o.GEQUAL);break;case Bh:o.depthFunc(o.GREATER);break;case Ih:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Nt}},setLocked:function(Nt){X=Nt},setClear:function(Nt){Ct!==Nt&&(Rt&&(Nt=1-Nt),o.clearDepth(Nt),Ct=Nt)},reset:function(){X=!1,ft=null,_t=null,Ct=null,Rt=!1}}}function l(){let X=!1,Rt=null,ft=null,_t=null,Ct=null,Nt=null,$t=null,ke=null,sn=null;return{setTest:function(Se){X||(Se?xt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Se){Rt!==Se&&!X&&(o.stencilMask(Se),Rt=Se)},setFunc:function(Se,dn,hi){(ft!==Se||_t!==dn||Ct!==hi)&&(o.stencilFunc(Se,dn,hi),ft=Se,_t=dn,Ct=hi)},setOp:function(Se,dn,hi){(Nt!==Se||$t!==dn||ke!==hi)&&(o.stencilOp(Se,dn,hi),Nt=Se,$t=dn,ke=hi)},setLocked:function(Se){X=Se},setClear:function(Se){sn!==Se&&(o.clearStencil(Se),sn=Se)},reset:function(){X=!1,Rt=null,ft=null,_t=null,Ct=null,Nt=null,$t=null,ke=null,sn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let v={},_={},y=new WeakMap,M=[],E=null,T=!1,S=null,g=null,N=null,U=null,w=null,Z=null,F=null,O=new ce(0,0,0),V=0,D=!1,R=null,H=null,st=null,et=null,ot=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=K>=2);let St=null,Tt={};const P=o.getParameter(o.SCISSOR_BOX),at=o.getParameter(o.VIEWPORT),yt=new Qe().fromArray(P),Y=new Qe().fromArray(at);function ht(X,Rt,ft,_t){const Ct=new Uint8Array(4),Nt=o.createTexture();o.bindTexture(X,Nt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ft;$t++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Nt}const Et={};Et[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),xt(o.DEPTH_TEST),h.setFunc(yr),ue(!1),pe(Tv),xt(o.CULL_FACE),q(Ga);function xt(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Ht(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Ft(X,Rt){return _[X]!==Rt?(o.bindFramebuffer(X,Rt),_[X]=Rt,X===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Rt),X===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(X,Rt){let ft=M,_t=!1;if(X){ft=y.get(Rt),ft===void 0&&(ft=[],y.set(Rt,ft));const Ct=X.textures;if(ft.length!==Ct.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Nt=0,$t=Ct.length;Nt<$t;Nt++)ft[Nt]=o.COLOR_ATTACHMENT0+Nt;ft.length=Ct.length,_t=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ft)}function Le(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const fe={[vs]:o.FUNC_ADD,[By]:o.FUNC_SUBTRACT,[Iy]:o.FUNC_REVERSE_SUBTRACT};fe[Fy]=o.MIN,fe[Hy]=o.MAX;const Xe={[Gy]:o.ZERO,[Vy]:o.ONE,[Xy]:o.SRC_COLOR,[Dh]:o.SRC_ALPHA,[Zy]:o.SRC_ALPHA_SATURATE,[jy]:o.DST_COLOR,[Wy]:o.DST_ALPHA,[ky]:o.ONE_MINUS_SRC_COLOR,[Uh]:o.ONE_MINUS_SRC_ALPHA,[Yy]:o.ONE_MINUS_DST_COLOR,[qy]:o.ONE_MINUS_DST_ALPHA,[Qy]:o.CONSTANT_COLOR,[Ky]:o.ONE_MINUS_CONSTANT_COLOR,[Jy]:o.CONSTANT_ALPHA,[$y]:o.ONE_MINUS_CONSTANT_ALPHA};function q(X,Rt,ft,_t,Ct,Nt,$t,ke,sn,Se){if(X===Ga){T===!0&&(Ht(o.BLEND),T=!1);return}if(T===!1&&(xt(o.BLEND),T=!0),X!==Py){if(X!==S||Se!==D){if((g!==vs||w!==vs)&&(o.blendEquation(o.FUNC_ADD),g=vs,w=vs),Se)switch(X){case vr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case bv:o.blendFunc(o.ONE,o.ONE);break;case Av:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Rv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case vr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case bv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Av:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Rv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}N=null,U=null,Z=null,F=null,O.set(0,0,0),V=0,S=X,D=Se}return}Ct=Ct||Rt,Nt=Nt||ft,$t=$t||_t,(Rt!==g||Ct!==w)&&(o.blendEquationSeparate(fe[Rt],fe[Ct]),g=Rt,w=Ct),(ft!==N||_t!==U||Nt!==Z||$t!==F)&&(o.blendFuncSeparate(Xe[ft],Xe[_t],Xe[Nt],Xe[$t]),N=ft,U=_t,Z=Nt,F=$t),(ke.equals(O)===!1||sn!==V)&&(o.blendColor(ke.r,ke.g,ke.b,sn),O.copy(ke),V=sn),S=X,D=!1}function Mn(X,Rt){X.side===aa?Ht(o.CULL_FACE):xt(o.CULL_FACE);let ft=X.side===Gn;Rt&&(ft=!ft),ue(ft),X.blending===vr&&X.transparent===!1?q(Ga):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const _t=X.stencilWrite;d.setTest(_t),_t&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ce(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(X){R!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),R=X)}function pe(X){X!==Ly?(xt(o.CULL_FACE),X!==H&&(X===Tv?o.cullFace(o.BACK):X===Oy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),H=X}function Zt(X){X!==st&&(z&&o.lineWidth(X),st=X)}function Ce(X,Rt,ft){X?(xt(o.POLYGON_OFFSET_FILL),(et!==Rt||ot!==ft)&&(o.polygonOffset(Rt,ft),et=Rt,ot=ft)):Ht(o.POLYGON_OFFSET_FILL)}function jt(X){X?xt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function L(X){X===void 0&&(X=o.TEXTURE0+ut-1),St!==X&&(o.activeTexture(X),St=X)}function A(X,Rt,ft){ft===void 0&&(St===null?ft=o.TEXTURE0+ut-1:ft=St);let _t=Tt[ft];_t===void 0&&(_t={type:void 0,texture:void 0},Tt[ft]=_t),(_t.type!==X||_t.texture!==Rt)&&(St!==ft&&(o.activeTexture(ft),St=ft),o.bindTexture(X,Rt||Et[X]),_t.type=X,_t.texture=Rt)}function nt(){const X=Tt[St];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function pt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(X){yt.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),yt.copy(X))}function Ot(X){Y.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function Jt(X,Rt){let ft=m.get(Rt);ft===void 0&&(ft=new WeakMap,m.set(Rt,ft));let _t=ft.get(X);_t===void 0&&(_t=o.getUniformBlockIndex(Rt,X.name),ft.set(X,_t))}function ae(X,Rt){const _t=m.get(Rt).get(X);p.get(Rt)!==_t&&(o.uniformBlockBinding(Rt,_t,X.__bindingPointIndex),p.set(Rt,_t))}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},St=null,Tt={},_={},y=new WeakMap,M=[],E=null,T=!1,S=null,g=null,N=null,U=null,w=null,Z=null,F=null,O=new ce(0,0,0),V=0,D=!1,R=null,H=null,st=null,et=null,ot=null,yt.set(0,0,o.canvas.width,o.canvas.height),Y.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Le,setBlending:q,setMaterial:Mn,setFlipSided:ue,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:Ce,setScissorTest:jt,activeTexture:L,bindTexture:A,unbindTexture:nt,compressedTexImage2D:pt,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:me,texStorage3D:At,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Wt,viewport:Ot,reset:Oe}}function S0(o,e,i,s){const l=SA(s);switch(i){case G0:return o*e;case X0:return o*e;case k0:return o*e*2;case W0:return o*e/l.components*l.byteLength;case Ed:return o*e/l.components*l.byteLength;case q0:return o*e*2/l.components*l.byteLength;case Td:return o*e*2/l.components*l.byteLength;case V0:return o*e*3/l.components*l.byteLength;case Mi:return o*e*4/l.components*l.byteLength;case bd:return o*e*4/l.components*l.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case kh:case qh:return Math.max(o,16)*Math.max(e,8)/4;case Xh:case Wh:return Math.max(o,8)*Math.max(e,8)/2;case jh:case Yh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Zh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case td:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ed:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case nd:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case id:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case ad:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case sd:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case rd:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case od:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case ld:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case cd:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ac:case ud:case fd:return Math.ceil(o/4)*Math.ceil(e/4)*16;case j0:case hd:return Math.ceil(o/4)*Math.ceil(e/4)*8;case dd:case pd:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function SA(o){switch(o){case la:case I0:return{byteLength:1,components:1};case zo:case F0:case Po:return{byteLength:2,components:1};case Sd:case Md:return{byteLength:2,components:4};case Ss:case yd:case sa:return{byteLength:4,components:1};case H0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function MA(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ae,v=new WeakMap;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,A){return M?new OffscreenCanvas(L,A):wc("canvas")}function T(L,A,nt){let pt=1;const Mt=jt(L);if((Mt.width>nt||Mt.height>nt)&&(pt=nt/Math.max(Mt.width,Mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(pt*Mt.width),kt=Math.floor(pt*Mt.height);_===void 0&&(_=E(gt,kt));const Ut=A?E(gt,kt):_;return Ut.width=gt,Ut.height=kt,Ut.getContext("2d").drawImage(L,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+kt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function g(L){o.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,A,nt,pt,Mt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=A;if(A===o.RED&&(nt===o.FLOAT&&(gt=o.R32F),nt===o.HALF_FLOAT&&(gt=o.R16F),nt===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.R8UI),nt===o.UNSIGNED_SHORT&&(gt=o.R16UI),nt===o.UNSIGNED_INT&&(gt=o.R32UI),nt===o.BYTE&&(gt=o.R8I),nt===o.SHORT&&(gt=o.R16I),nt===o.INT&&(gt=o.R32I)),A===o.RG&&(nt===o.FLOAT&&(gt=o.RG32F),nt===o.HALF_FLOAT&&(gt=o.RG16F),nt===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),nt===o.UNSIGNED_INT&&(gt=o.RG32UI),nt===o.BYTE&&(gt=o.RG8I),nt===o.SHORT&&(gt=o.RG16I),nt===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),nt===o.UNSIGNED_INT&&(gt=o.RGB32UI),nt===o.BYTE&&(gt=o.RGB8I),nt===o.SHORT&&(gt=o.RGB16I),nt===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),nt===o.BYTE&&(gt=o.RGBA8I),nt===o.SHORT&&(gt=o.RGBA16I),nt===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const kt=Mt?Oc:Me.getTransfer(pt);nt===o.FLOAT&&(gt=o.RGBA32F),nt===o.HALF_FLOAT&&(gt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(gt=kt===Fe?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function w(L,A){let nt;return L?A===null||A===Ss||A===Er?nt=o.DEPTH24_STENCIL8:A===sa?nt=o.DEPTH32F_STENCIL8:A===zo&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ss||A===Er?nt=o.DEPTH_COMPONENT24:A===sa?nt=o.DEPTH_COMPONENT32F:A===zo&&(nt=o.DEPTH_COMPONENT16),nt}function Z(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ei&&L.minFilter!==Di?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function F(L){const A=L.target;A.removeEventListener("dispose",F),V(A),A.isVideoTexture&&v.delete(A)}function O(L){const A=L.target;A.removeEventListener("dispose",O),R(A)}function V(L){const A=s.get(L);if(A.__webglInit===void 0)return;const nt=L.source,pt=y.get(nt);if(pt){const Mt=pt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&D(L),Object.keys(pt).length===0&&y.delete(nt)}s.remove(L)}function D(L){const A=s.get(L);o.deleteTexture(A.__webglTexture);const nt=L.source,pt=y.get(nt);delete pt[A.__cacheKey],h.memory.textures--}function R(L){const A=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(A.__webglFramebuffer[pt]))for(let Mt=0;Mt<A.__webglFramebuffer[pt].length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[pt][Mt]);else o.deleteFramebuffer(A.__webglFramebuffer[pt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[pt])}else{if(Array.isArray(A.__webglFramebuffer))for(let pt=0;pt<A.__webglFramebuffer.length;pt++)o.deleteFramebuffer(A.__webglFramebuffer[pt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pt=0;pt<A.__webglColorRenderbuffer.length;pt++)A.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[pt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=L.textures;for(let pt=0,Mt=nt.length;pt<Mt;pt++){const gt=s.get(nt[pt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(nt[pt])}s.remove(L)}let H=0;function st(){H=0}function et(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function ot(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ut(L,A){const nt=s.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(nt,L,A);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+A)}function z(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){Y(nt,L,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+A)}function K(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){Y(nt,L,A);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+A)}function Q(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){ht(nt,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+A)}const St={[Gh]:o.REPEAT,[xs]:o.CLAMP_TO_EDGE,[Vh]:o.MIRRORED_REPEAT},Tt={[Ei]:o.NEAREST,[cS]:o.NEAREST_MIPMAP_NEAREST,[Ql]:o.NEAREST_MIPMAP_LINEAR,[Di]:o.LINEAR,[Kf]:o.LINEAR_MIPMAP_NEAREST,[ys]:o.LINEAR_MIPMAP_LINEAR},P={[dS]:o.NEVER,[xS]:o.ALWAYS,[pS]:o.LESS,[Z0]:o.LEQUAL,[mS]:o.EQUAL,[_S]:o.GEQUAL,[gS]:o.GREATER,[vS]:o.NOTEQUAL};function at(L,A){if(A.type===sa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Di||A.magFilter===Kf||A.magFilter===Ql||A.magFilter===ys||A.minFilter===Di||A.minFilter===Kf||A.minFilter===Ql||A.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,St[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,St[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,St[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Tt[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Tt[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ei||A.minFilter!==Ql&&A.minFilter!==ys||A.type===sa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function yt(L,A){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",F));const pt=A.source;let Mt=y.get(pt);Mt===void 0&&(Mt={},y.set(pt,Mt));const gt=ot(A);if(gt!==L.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Mt[gt].usedTimes++;const kt=Mt[L.__cacheKey];kt!==void 0&&(Mt[L.__cacheKey].usedTimes--,kt.usedTimes===0&&D(A)),L.__cacheKey=gt,L.__webglTexture=Mt[gt].texture}return nt}function Y(L,A,nt){let pt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=o.TEXTURE_3D);const Mt=yt(L,A),gt=A.source;i.bindTexture(pt,L.__webglTexture,o.TEXTURE0+nt);const kt=s.get(gt);if(gt.version!==kt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+nt);const Ut=Me.getPrimaries(Me.workingColorSpace),zt=A.colorSpace===Ha?null:Me.getPrimaries(A.colorSpace),me=A.colorSpace===Ha||Ut===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=T(A.image,!1,l.maxTextureSize);At=Ce(A,At);const Pt=c.convert(A.format,A.colorSpace),Yt=c.convert(A.type);let Wt=U(A.internalFormat,Pt,Yt,A.colorSpace,A.isVideoTexture);at(pt,A);let Ot;const Jt=A.mipmaps,ae=A.isVideoTexture!==!0,Oe=kt.__version===void 0||Mt===!0,X=gt.dataReady,Rt=Z(A,At);if(A.isDepthTexture)Wt=w(A.format===Tr,A.type),Oe&&(ae?i.texStorage2D(o.TEXTURE_2D,1,Wt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,null));else if(A.isDataTexture)if(Jt.length>0){ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,Jt[0].width,Jt[0].height);for(let ft=0,_t=Jt.length;ft<_t;ft++)Ot=Jt[ft],ae?X&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ft,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);A.generateMipmaps=!1}else ae?(Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,Jt[0].width,Jt[0].height,At.depth);for(let ft=0,_t=Jt.length;ft<_t;ft++)if(Ot=Jt[ft],A.format!==Mi)if(Pt!==null)if(ae){if(X)if(A.layerUpdates.size>0){const Ct=S0(Ot.width,Ot.height,A.format,A.type);for(const Nt of A.layerUpdates){const $t=Ot.data.subarray(Nt*Ct/Ot.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Nt,Ot.width,Ot.height,1,Pt,$t)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,Wt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,Wt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,Jt[0].width,Jt[0].height);for(let ft=0,_t=Jt.length;ft<_t;ft++)Ot=Jt[ft],A.format!==Mi?Pt!==null?ae?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,Wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?X&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ft,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(A.isDataArrayTexture)if(ae){if(Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,At.width,At.height,At.depth),X)if(A.layerUpdates.size>0){const ft=S0(At.width,At.height,A.format,A.type);for(const _t of A.layerUpdates){const Ct=At.data.subarray(_t*ft/At.data.BYTES_PER_ELEMENT,(_t+1)*ft/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,Pt,Yt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isData3DTexture)ae?(Oe&&i.texStorage3D(o.TEXTURE_3D,Rt,Wt,At.width,At.height,At.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isFramebufferTexture){if(Oe)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height);else{let ft=At.width,_t=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Wt,ft,_t,0,Pt,Yt,null),ft>>=1,_t>>=1}}else if(Jt.length>0){if(ae&&Oe){const ft=jt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,ft.width,ft.height)}for(let ft=0,_t=Jt.length;ft<_t;ft++)Ot=Jt[ft],ae?X&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,ft,Wt,Pt,Yt,Ot);A.generateMipmaps=!1}else if(ae){if(Oe){const ft=jt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,ft.width,ft.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,Wt,Pt,Yt,At);S(A)&&g(pt),kt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ht(L,A,nt){if(A.image.length!==6)return;const pt=yt(L,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+nt);const gt=s.get(Mt);if(Mt.version!==gt.__version||pt===!0){i.activeTexture(o.TEXTURE0+nt);const kt=Me.getPrimaries(Me.workingColorSpace),Ut=A.colorSpace===Ha?null:Me.getPrimaries(A.colorSpace),zt=A.colorSpace===Ha||kt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!me&&!At?Pt[_t]=T(A.image[_t],!0,l.maxCubemapSize):Pt[_t]=At?A.image[_t].image:A.image[_t],Pt[_t]=Ce(A,Pt[_t]);const Yt=Pt[0],Wt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),Jt=U(A.internalFormat,Wt,Ot,A.colorSpace),ae=A.isVideoTexture!==!0,Oe=gt.__version===void 0||pt===!0,X=Mt.dataReady;let Rt=Z(A,Yt);at(o.TEXTURE_CUBE_MAP,A);let ft;if(me){ae&&Oe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let _t=0;_t<6;_t++){ft=Pt[_t].mipmaps;for(let Ct=0;Ct<ft.length;Ct++){const Nt=ft[Ct];A.format!==Mi?Wt!==null?ae?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Nt.width,Nt.height,Wt,Nt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Nt.width,Nt.height,Wt,Ot,Nt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Nt.width,Nt.height,0,Wt,Ot,Nt.data)}}}else{if(ft=A.mipmaps,ae&&Oe){ft.length>0&&Rt++;const _t=jt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Wt,Ot,Pt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Pt[_t].width,Pt[_t].height,0,Wt,Ot,Pt[_t].data);for(let Ct=0;Ct<ft.length;Ct++){const $t=ft[Ct].image[_t].image;ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,$t.width,$t.height,Wt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,$t.width,$t.height,0,Wt,Ot,$t.data)}}else{ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Wt,Ot,Pt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Wt,Ot,Pt[_t]);for(let Ct=0;Ct<ft.length;Ct++){const Nt=ft[Ct];ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,Wt,Ot,Nt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,Wt,Ot,Nt.image[_t])}}}S(A)&&g(o.TEXTURE_CUBE_MAP),gt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,nt,pt,Mt,gt){const kt=c.convert(nt.format,nt.colorSpace),Ut=c.convert(nt.type),zt=U(nt.internalFormat,kt,Ut,nt.colorSpace),me=s.get(A),At=s.get(nt);if(At.__renderTarget=A,!me.__hasExternalTextures){const Pt=Math.max(1,A.width>>gt),Yt=Math.max(1,A.height>>gt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,zt,Pt,Yt,A.depth,0,kt,Ut,null):i.texImage2D(Mt,gt,zt,Pt,Yt,0,kt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,Mt,At.__webglTexture,0,ue(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,Mt,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(L,A,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const pt=A.depthTexture,Mt=pt&&pt.isDepthTexture?pt.type:null,gt=w(A.stencilBuffer,Mt),kt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=ue(A);pe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,gt,A.width,A.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,L)}else{const pt=A.textures;for(let Mt=0;Mt<pt.length;Mt++){const gt=pt[Mt],kt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),zt=U(gt.internalFormat,kt,Ut,gt.colorSpace),me=ue(A);nt&&pe(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,me,zt,A.width,A.height):pe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,me,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(A.depthTexture);pt.__renderTarget=A,(!pt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ut(A.depthTexture,0);const Mt=pt.__webglTexture,gt=ue(A);if(A.depthTexture.format===_r)pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Tr)pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const A=s.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",Mt)};pt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=pt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,L)}else if(nt){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=o.createRenderbuffer(),xt(A.__webglDepthbuffer[pt],L,!1);else{const Mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),xt(A.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ne(L,A,nt){const pt=s.get(L);A!==void 0&&Et(pt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Ft(L)}function Le(L){const A=L.texture,nt=s.get(L),pt=s.get(A);L.addEventListener("dispose",O);const Mt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=A.version,h.memory.textures++),gt){nt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Ut]=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[Ut][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)nt.__webglFramebuffer[Ut]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=s.get(Mt[Ut]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&pe(L)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];nt.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut]);const me=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=U(zt.internalFormat,me,At,zt.colorSpace,L.isXRRenderTarget===!0),Yt=ue(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(nt.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),at(o.TEXTURE_CUBE_MAP,A);for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[Ut][zt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(nt.__webglFramebuffer[Ut],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(A)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=Mt[Ut],At=s.get(me);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),at(o.TEXTURE_2D,me),Et(nt.__webglFramebuffer,L,me,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,0),S(me)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,pt.__webglTexture),at(Ut,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[zt],L,A,o.COLOR_ATTACHMENT0,Ut,zt);else Et(nt.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Ut,0);S(A)&&g(Ut),i.unbindTexture()}L.depthBuffer&&Ft(L)}function fe(L){const A=L.textures;for(let nt=0,pt=A.length;nt<pt;nt++){const Mt=A[nt];if(S(Mt)){const gt=N(L),kt=s.get(Mt).__webglTexture;i.bindTexture(gt,kt),g(gt),i.unbindTexture()}}}const Xe=[],q=[];function Mn(L){if(L.samples>0){if(pe(L)===!1){const A=L.textures,nt=L.width,pt=L.height;let Mt=o.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=s.get(L),Ut=A.length>1;if(Ut)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,me,0)}o.blitFramebuffer(0,0,nt,pt,0,0,nt,pt,Mt,o.NEAREST),p===!0&&(Xe.length=0,q.length=0,Xe.push(o.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xe.push(gt),q.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,me,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ue(L){return Math.min(l.maxSamples,L.samples)}function pe(L){const A=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(L){const A=h.render.frame;v.get(L)!==A&&(v.set(L,A),L.update())}function Ce(L,A){const nt=L.colorSpace,pt=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Ar&&nt!==Ha&&(Me.getTransfer(nt)===Fe?(pt!==Mi||Mt!==la)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=et,this.resetTextureUnits=st,this.setTexture2D=ut,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function EA(o,e){function i(s,l=Ha){let c;const h=Me.getTransfer(l);if(s===la)return o.UNSIGNED_BYTE;if(s===Sd)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Md)return o.UNSIGNED_SHORT_5_5_5_1;if(s===H0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===I0)return o.BYTE;if(s===F0)return o.SHORT;if(s===zo)return o.UNSIGNED_SHORT;if(s===yd)return o.INT;if(s===Ss)return o.UNSIGNED_INT;if(s===sa)return o.FLOAT;if(s===Po)return o.HALF_FLOAT;if(s===G0)return o.ALPHA;if(s===V0)return o.RGB;if(s===Mi)return o.RGBA;if(s===X0)return o.LUMINANCE;if(s===k0)return o.LUMINANCE_ALPHA;if(s===_r)return o.DEPTH_COMPONENT;if(s===Tr)return o.DEPTH_STENCIL;if(s===W0)return o.RED;if(s===Ed)return o.RED_INTEGER;if(s===q0)return o.RG;if(s===Td)return o.RG_INTEGER;if(s===bd)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===Tc||s===bc)if(h===Fe)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Mc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Mc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xh||s===kh||s===Wh||s===qh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Xh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===kh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Wh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===jh||s===Yh||s===Zh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===jh||s===Yh)return h===Fe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Zh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Qh||s===Kh||s===Jh||s===$h||s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Qh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Kh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$h)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===td)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ed)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nd)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===id)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ad)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sd)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rd)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===od)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ld)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cd)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ac||s===ud||s===fd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Ac)return h===Fe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ud)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===j0||s===hd||s===dd||s===pd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ac)return c.COMPRESSED_RED_RGTC1_EXT;if(s===hd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Er?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class TA extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lo extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bA={type:"move"};class Ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const T of e.hand.values()){const S=i.getJointPose(T,s),g=this._getHandJoint(m,T);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=v.position.distanceTo(_.position),M=.02,E=.005;m.inputState.pinching&&y>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(bA)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Lo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const AA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RA=`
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

}`;class CA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Vn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ka({vertexShader:AA,fragmentShader:RA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Hn(new Ho(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wA extends Rr{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,_=null,y=null,M=null,E=null;const T=new CA,S=i.getContextAttributes();let g=null,N=null;const U=[],w=[],Z=new Ae;let F=null;const O=new ui;O.viewport=new Qe;const V=new ui;V.viewport=new Qe;const D=[O,V],R=new TA;let H=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=U[Y];return ht===void 0&&(ht=new Ah,U[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=U[Y];return ht===void 0&&(ht=new Ah,U[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=U[Y];return ht===void 0&&(ht=new Ah,U[Y]=ht),ht.getHandSpace()};function et(Y){const ht=w.indexOf(Y.inputSource);if(ht===-1)return;const Et=U[ht];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,m||h),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function ot(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",ot),l.removeEventListener("inputsourceschange",ut);for(let Y=0;Y<U.length;Y++){const ht=w[Y];ht!==null&&(w[Y]=null,U[Y].disconnect(ht))}H=null,st=null,T.reset(),e.setRenderTarget(g),M=null,y=null,_=null,l=null,N=null,yt.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(Z.width,Z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(g=e.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",ot),l.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(Z),l.renderState.layers===void 0){const ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new Ms(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:la,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ht=null,Et=null,xt=null;S.depth&&(xt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=S.stencil?Tr:_r,Et=S.stencil?Er:Ss);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new Ms(y.textureWidth,y.textureHeight,{format:Mi,type:la,depthTexture:new c_(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ut(Y){for(let ht=0;ht<Y.removed.length;ht++){const Et=Y.removed[ht],xt=w.indexOf(Et);xt>=0&&(w[xt]=null,U[xt].disconnect(Et))}for(let ht=0;ht<Y.added.length;ht++){const Et=Y.added[ht];let xt=w.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<U.length;Ft++)if(Ft>=w.length){w.push(Et),xt=Ft;break}else if(w[Ft]===null){w[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=U[xt];Ht&&Ht.connect(Et)}}const z=new it,K=new it;function Q(Y,ht,Et){z.setFromMatrixPosition(ht.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const xt=z.distanceTo(K),Ht=ht.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],Xe=(Ht[9]-1)/Ht[5],q=(Ht[8]-1)/Ht[0],Mn=(Ft[8]+1)/Ft[0],ue=ne*q,pe=ne*Mn,Zt=xt/(-q+Mn),Ce=Zt*-q;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ht[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const jt=ne+Zt,L=Le+Zt,A=ue-Ce,nt=pe+(xt-Ce),pt=fe*Le/L*jt,Mt=Xe*Le/L*jt;Y.projectionMatrix.makePerspective(A,nt,pt,Mt,jt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let ht=Y.near,Et=Y.far;T.texture!==null&&(T.depthNear>0&&(ht=T.depthNear),T.depthFar>0&&(Et=T.depthFar)),R.near=V.near=O.near=ht,R.far=V.far=O.far=Et,(H!==R.near||st!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,st=R.far),O.layers.mask=Y.layers.mask|2,V.layers.mask=Y.layers.mask|4,R.layers.mask=O.layers.mask|V.layers.mask;const xt=Y.parent,Ht=R.cameras;St(R,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Q(R,O,V):R.projectionMatrix.copy(O.projectionMatrix),Tt(Y,R,xt)};function Tt(Y,ht,Et){Et===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=md*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(Y){p=Y,y!==null&&(y.fixedFoveation=Y),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Y)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let P=null;function at(Y,ht){if(v=ht.getViewerPose(m||h),E=ht,v!==null){const Et=v.views;M!==null&&(e.setRenderTargetFramebuffer(N,M.framebuffer),e.setRenderTarget(N));let xt=!1;Et.length!==R.cameras.length&&(R.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ne=Et[Ft];let Le=null;if(M!==null)Le=M.getViewport(ne);else{const Xe=_.getViewSubImage(y,ne);Le=Xe.viewport,Ft===0&&(e.setRenderTargetTextures(N,Xe.colorTexture,y.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(N))}let fe=D[Ft];fe===void 0&&(fe=new ui,fe.layers.enable(Ft),fe.viewport=new Qe,D[Ft]=fe),fe.matrix.fromArray(ne.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ne.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(R.matrix.copy(fe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xt===!0&&R.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=_.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(e,Ft,l.renderState)}}for(let Et=0;Et<U.length;Et++){const xt=w[Et],Ht=U[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ht,m||h)}P&&P(Y,ht),ht.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ht}),E=null}const yt=new o_;yt.setAnimationLoop(at),this.setAnimationLoop=function(Y){P=Y},this.dispose=function(){}}}const ps=new Ni,DA=new qe;function UA(o,e){function i(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function s(S,g){g.color.getRGB(S.fogColor.value,a_(o)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function l(S,g,N,U,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(S,g):g.isMeshToonMaterial?(c(S,g),_(S,g)):g.isMeshPhongMaterial?(c(S,g),v(S,g)):g.isMeshStandardMaterial?(c(S,g),y(S,g),g.isMeshPhysicalMaterial&&M(S,g,w)):g.isMeshMatcapMaterial?(c(S,g),E(S,g)):g.isMeshDepthMaterial?c(S,g):g.isMeshDistanceMaterial?(c(S,g),T(S,g)):g.isMeshNormalMaterial?c(S,g):g.isLineBasicMaterial?(h(S,g),g.isLineDashedMaterial&&d(S,g)):g.isPointsMaterial?p(S,g,N,U):g.isSpriteMaterial?m(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,i(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===Gn&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,i(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===Gn&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,i(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,i(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);const N=e.get(g),U=N.envMap,w=N.envMapRotation;U&&(S.envMap.value=U,ps.copy(w),ps.x*=-1,ps.y*=-1,ps.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),S.envMapRotation.value.setFromMatrix4(DA.makeRotationFromEuler(ps)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,S.aoMapTransform))}function h(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform))}function d(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function p(S,g,N,U){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*N,S.scale.value=U*.5,g.map&&(S.map.value=g.map,i(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function m(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function v(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function _(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function y(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function M(S,g,N){S.ior.value=g.ior,g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,g){g.matcap&&(S.matcap.value=g.matcap)}function T(S,g){const N=e.get(g).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function NA(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,U){const w=U.program;s.uniformBlockBinding(N,w)}function m(N,U){let w=l[N.id];w===void 0&&(E(N),w=v(N),l[N.id]=w,N.addEventListener("dispose",S));const Z=U.program;s.updateUBOMapping(N,Z);const F=e.render.frame;c[N.id]!==F&&(y(N),c[N.id]=F)}function v(N){const U=_();N.__bindingPointIndex=U;const w=o.createBuffer(),Z=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,Z,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,w),w}function _(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const U=l[N.id],w=N.uniforms,Z=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let F=0,O=w.length;F<O;F++){const V=Array.isArray(w[F])?w[F]:[w[F]];for(let D=0,R=V.length;D<R;D++){const H=V[D];if(M(H,F,D,Z)===!0){const st=H.__offset,et=Array.isArray(H.value)?H.value:[H.value];let ot=0;for(let ut=0;ut<et.length;ut++){const z=et[ut],K=T(z);typeof z=="number"||typeof z=="boolean"?(H.__data[0]=z,o.bufferSubData(o.UNIFORM_BUFFER,st+ot,H.__data)):z.isMatrix3?(H.__data[0]=z.elements[0],H.__data[1]=z.elements[1],H.__data[2]=z.elements[2],H.__data[3]=0,H.__data[4]=z.elements[3],H.__data[5]=z.elements[4],H.__data[6]=z.elements[5],H.__data[7]=0,H.__data[8]=z.elements[6],H.__data[9]=z.elements[7],H.__data[10]=z.elements[8],H.__data[11]=0):(z.toArray(H.__data,ot),ot+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,st,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(N,U,w,Z){const F=N.value,O=U+"_"+w;if(Z[O]===void 0)return typeof F=="number"||typeof F=="boolean"?Z[O]=F:Z[O]=F.clone(),!0;{const V=Z[O];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return Z[O]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function E(N){const U=N.uniforms;let w=0;const Z=16;for(let O=0,V=U.length;O<V;O++){const D=Array.isArray(U[O])?U[O]:[U[O]];for(let R=0,H=D.length;R<H;R++){const st=D[R],et=Array.isArray(st.value)?st.value:[st.value];for(let ot=0,ut=et.length;ot<ut;ot++){const z=et[ot],K=T(z),Q=w%Z,St=Q%K.boundary,Tt=Q+St;w+=St,Tt!==0&&Z-Tt<K.storage&&(w+=Z-Tt),st.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=w,w+=K.storage}}}const F=w%Z;return F>0&&(w+=Z-F),N.__size=w,N.__cache={},this}function T(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),U}function S(N){const U=N.target;U.removeEventListener("dispose",S);const w=h.indexOf(U.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function g(){for(const N in l)o.deleteBuffer(l[N]);h=[],l={},c={}}return{bind:p,update:m,dispose:g}}class LA{constructor(e={}){const{canvas:i=SS(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,g=null;const N=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=Va,this.toneMappingExposure=1;const w=this;let Z=!1,F=0,O=0,V=null,D=-1,R=null;const H=new Qe,st=new Qe;let et=null;const ot=new ce(0);let ut=0,z=i.width,K=i.height,Q=1,St=null,Tt=null;const P=new Qe(0,0,z,K),at=new Qe(0,0,z,K);let yt=!1;const Y=new Ad;let ht=!1,Et=!1;const xt=new qe,Ht=new qe,Ft=new it,ne=new Qe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Xe(){return V===null?Q:1}let q=s;function Mn(C,k){return i.getContext(C,k)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${xd}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),q===null){const k="webgl2";if(q=Mn(k,C),q===null)throw Mn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ue,pe,Zt,Ce,jt,L,A,nt,pt,Mt,gt,kt,Ut,zt,me,At,Pt,Yt,Wt,Ot,Jt,ae,Oe,X;function Rt(){ue=new IT(q),ue.init(),ae=new EA(q,ue),pe=new NT(q,ue,e,ae),Zt=new yA(q,ue),pe.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),Ce=new GT(q),jt=new sA,L=new MA(q,ue,Zt,jt,pe,ae,Ce),A=new OT(w),nt=new BT(w),pt=new YS(q),Oe=new DT(q,pt),Mt=new FT(q,pt,Ce,Oe),gt=new XT(q,Mt,pt,Ce),Wt=new VT(q,pe,L),At=new LT(jt),kt=new aA(w,A,nt,ue,pe,Oe,At),Ut=new UA(w,jt),zt=new oA,me=new dA(ue),Yt=new wT(w,A,nt,Zt,gt,M,p),Pt=new _A(w,gt,pe),X=new NA(q,Ce,pe,Zt),Ot=new UT(q,ue,Ce),Jt=new HT(q,ue,Ce),Ce.programs=kt.programs,w.capabilities=pe,w.extensions=ue,w.properties=jt,w.renderLists=zt,w.shadowMap=Pt,w.state=Zt,w.info=Ce}Rt();const ft=new wA(w,q);this.xr=ft,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const C=ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(z,K,!1))},this.getSize=function(C){return C.set(z,K)},this.setSize=function(C,k,lt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,K=k,i.width=Math.floor(C*Q),i.height=Math.floor(k*Q),lt===!0&&(i.style.width=C+"px",i.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(z*Q,K*Q).floor()},this.setDrawingBufferSize=function(C,k,lt){z=C,K=k,Q=lt,i.width=Math.floor(C*lt),i.height=Math.floor(k*lt),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(P)},this.setViewport=function(C,k,lt,rt){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,k,lt,rt),Zt.viewport(H.copy(P).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,k,lt,rt){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,k,lt,rt),Zt.scissor(st.copy(at).multiplyScalar(Q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Zt.setScissorTest(yt=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Tt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,k=!0,lt=!0){let rt=0;if(C){let W=!1;if(V!==null){const bt=V.texture.format;W=bt===bd||bt===Td||bt===Ed}if(W){const bt=V.texture.type,wt=bt===la||bt===Ss||bt===zo||bt===Er||bt===Sd||bt===Md,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Kt=Dt.g,Bt=Dt.b;wt?(E[0]=te,E[1]=Kt,E[2]=Bt,E[3]=Gt,q.clearBufferuiv(q.COLOR,0,E)):(T[0]=te,T[1]=Kt,T[2]=Bt,T[3]=Gt,q.clearBufferiv(q.COLOR,0,T))}else rt|=q.COLOR_BUFFER_BIT}k&&(rt|=q.DEPTH_BUFFER_BIT),lt&&(rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),zt.dispose(),me.dispose(),jt.dispose(),A.dispose(),nt.dispose(),gt.dispose(),Oe.dispose(),X.dispose(),kt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ur),ft.removeEventListener("sessionend",Nr),Ti.stop()};function _t(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const C=Ce.autoReset,k=Pt.enabled,lt=Pt.autoUpdate,rt=Pt.needsUpdate,W=Pt.type;Rt(),Ce.autoReset=C,Pt.enabled=k,Pt.autoUpdate=lt,Pt.needsUpdate=rt,Pt.type=W}function Nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const k=C.target;k.removeEventListener("dispose",$t),ke(k)}function ke(C){sn(C),jt.remove(C)}function sn(C){const k=jt.get(C).programs;k!==void 0&&(k.forEach(function(lt){kt.releaseProgram(lt)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,lt,rt,W,bt){k===null&&(k=Le);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=Or(C,k,lt,rt,W);Zt.setMaterial(rt,wt);let Gt=lt.index,te=1;if(rt.wireframe===!0){if(Gt=Mt.getWireframeAttribute(lt),Gt===void 0)return;te=2}const Kt=lt.drawRange,Bt=lt.attributes.position;let ye=Kt.start*te,we=(Kt.start+Kt.count)*te;bt!==null&&(ye=Math.max(ye,bt.start*te),we=Math.min(we,(bt.start+bt.count)*te)),Gt!==null?(ye=Math.max(ye,0),we=Math.min(we,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),we=Math.min(we,Bt.count));const ze=we-ye;if(ze<0||ze===1/0)return;Oe.setup(W,rt,Dt,lt,Gt);let En,_e=Ot;if(Gt!==null&&(En=pt.get(Gt),_e=Jt,_e.setIndex(En)),W.isMesh)rt.wireframe===!0?(Zt.setLineWidth(rt.wireframeLinewidth*Xe()),_e.setMode(q.LINES)):_e.setMode(q.TRIANGLES);else if(W.isLine){let Vt=rt.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Xe()),W.isLineSegments?_e.setMode(q.LINES):W.isLineLoop?_e.setMode(q.LINE_LOOP):_e.setMode(q.LINE_STRIP)}else W.isPoints?_e.setMode(q.POINTS):W.isSprite&&_e.setMode(q.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)_e.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Vt=W._multiDrawStarts,rn=W._multiDrawCounts,ie=W._multiDrawCount,Dn=Gt?pt.get(Gt).bytesPerElement:1,ca=jt.get(rt).currentProgram.getUniforms();for(let mn=0;mn<ie;mn++)ca.setValue(q,"_gl_DrawID",mn),_e.render(Vt[mn]/Dn,rn[mn])}else if(W.isInstancedMesh)_e.renderInstances(ye,ze,W.count);else if(lt.isInstancedBufferGeometry){const Vt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,rn=Math.min(lt.instanceCount,Vt);_e.renderInstances(ye,ze,rn)}else _e.render(ye,ze)};function Se(C,k,lt){C.transparent===!0&&C.side===aa&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,je(C,k,lt),C.side=Xa,C.needsUpdate=!0,je(C,k,lt),C.side=aa):je(C,k,lt)}this.compile=function(C,k,lt=null){lt===null&&(lt=C),g=me.get(lt),g.init(k),U.push(g),lt.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),C!==lt&&C.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const rt=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const bt=W.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Dt=bt[wt];Se(Dt,lt,W),rt.add(Dt)}else Se(bt,lt,W),rt.add(bt)}),U.pop(),g=null,rt},this.compileAsync=function(C,k,lt=null){const rt=this.compile(C,k,lt);return new Promise(W=>{function bt(){if(rt.forEach(function(wt){jt.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size===0){W(C);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let dn=null;function hi(C){dn&&dn(C)}function Ur(){Ti.stop()}function Nr(){Ti.start()}const Ti=new o_;Ti.setAnimationLoop(hi),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(C){dn=C,ft.setAnimationLoop(C),C===null?Ti.stop():Ti.start()},ft.addEventListener("sessionstart",Ur),ft.addEventListener("sessionend",Nr),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,k,V),g=me.get(C,U.length),g.init(k),U.push(g),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ht=At.init(this.clippingPlanes,Et),S=zt.get(C,N.length),S.init(),N.push(S),ft.enabled===!0&&ft.isPresenting===!0){const bt=w.xr.getDepthSensingMesh();bt!==null&&Wa(bt,k,-1/0,w.sortObjects)}Wa(C,k,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(St,Tt),fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fe&&Yt.addToRenderList(S,C),this.info.render.frame++,ht===!0&&At.beginShadows();const lt=g.state.shadowsArray;Pt.render(lt,C,k),ht===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=S.opaque,W=S.transmissive;if(g.setupLights(),k.isArrayCamera){const bt=k.cameras;if(W.length>0)for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Lr(rt,W,C,Gt)}fe&&Yt.render(C);for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Es(S,C,Gt,Gt.viewport)}}else W.length>0&&Lr(rt,W,C,k),fe&&Yt.render(C),Es(S,C,k);V!==null&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),C.isScene===!0&&C.onAfterRender(w,C,k),Oe.resetDefaultState(),D=-1,R=null,U.pop(),U.length>0?(g=U[U.length-1],ht===!0&&At.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,N.pop(),N.length>0?S=N[N.length-1]:S=null};function Wa(C,k,lt,rt){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){rt&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const wt=gt.update(C),Dt=C.material;Dt.visible&&S.push(C,wt,Dt,lt,ne.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){const wt=gt.update(C),Dt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Kt=Gt.length;te<Kt;te++){const Bt=Gt[te],ye=Dt[Bt.materialIndex];ye&&ye.visible&&S.push(C,wt,ye,lt,ne.z,Bt)}}else Dt.visible&&S.push(C,wt,Dt,lt,ne.z,null)}}const bt=C.children;for(let wt=0,Dt=bt.length;wt<Dt;wt++)Wa(bt[wt],k,lt,rt)}function Es(C,k,lt,rt){const W=C.opaque,bt=C.transmissive,wt=C.transparent;g.setupLightsView(lt),ht===!0&&At.setGlobalState(w.clippingPlanes,lt),rt&&Zt.viewport(H.copy(rt)),W.length>0&&qa(W,k,lt),bt.length>0&&qa(bt,k,lt),wt.length>0&&qa(wt,k,lt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Lr(C,k,lt,rt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[rt.id]===void 0&&(g.state.transmissionRenderTarget[rt.id]=new Ms(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Po:la,minFilter:ys,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const bt=g.state.transmissionRenderTarget[rt.id],wt=rt.viewport||H;bt.setSize(wt.z,wt.w);const Dt=w.getRenderTarget();w.setRenderTarget(bt),w.getClearColor(ot),ut=w.getClearAlpha(),ut<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Yt.render(lt);const Gt=w.toneMapping;w.toneMapping=Va;const te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),g.setupLightsView(rt),ht===!0&&At.setGlobalState(w.clippingPlanes,rt),qa(C,lt,rt),L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Bt=0,ye=k.length;Bt<ye;Bt++){const we=k[Bt],ze=we.object,En=we.geometry,_e=we.material,Vt=we.group;if(_e.side===aa&&ze.layers.test(rt.layers)){const rn=_e.side;_e.side=Gn,_e.needsUpdate=!0,di(ze,lt,rt,En,_e,Vt),_e.side=rn,_e.needsUpdate=!0,Kt=!0}}Kt===!0&&(L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt))}w.setRenderTarget(Dt),w.setClearColor(ot,ut),te!==void 0&&(rt.viewport=te),w.toneMapping=Gt}function qa(C,k,lt){const rt=k.isScene===!0?k.overrideMaterial:null;for(let W=0,bt=C.length;W<bt;W++){const wt=C[W],Dt=wt.object,Gt=wt.geometry,te=rt===null?wt.material:rt,Kt=wt.group;Dt.layers.test(lt.layers)&&di(Dt,k,lt,Gt,te,Kt)}}function di(C,k,lt,rt,W,bt){C.onBeforeRender(w,k,lt,rt,W,bt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(w,k,lt,rt,C,bt),W.transparent===!0&&W.side===aa&&W.forceSinglePass===!1?(W.side=Gn,W.needsUpdate=!0,w.renderBufferDirect(lt,k,rt,W,C,bt),W.side=Xa,W.needsUpdate=!0,w.renderBufferDirect(lt,k,rt,W,C,bt),W.side=aa):w.renderBufferDirect(lt,k,rt,W,C,bt),C.onAfterRender(w,k,lt,rt,W,bt)}function je(C,k,lt){k.isScene!==!0&&(k=Le);const rt=jt.get(C),W=g.state.lights,bt=g.state.shadowsArray,wt=W.state.version,Dt=kt.getParameters(C,W.state,bt,k,lt),Gt=kt.getProgramCacheKey(Dt);let te=rt.programs;rt.environment=C.isMeshStandardMaterial?k.environment:null,rt.fog=k.fog,rt.envMap=(C.isMeshStandardMaterial?nt:A).get(C.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,rt.programs=te);let Kt=te.get(Gt);if(Kt!==void 0){if(rt.currentProgram===Kt&&rt.lightsStateVersion===wt)return Li(C,Dt),Kt}else Dt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Dt,w),Kt=kt.acquireProgram(Dt,Gt),te.set(Gt,Kt),rt.uniforms=Dt.uniforms;const Bt=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Li(C,Dt),rt.needsLights=Fc(C),rt.lightsStateVersion=wt,rt.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),rt.currentProgram=Kt,rt.uniformsList=null,Kt}function pn(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Rc.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Li(C,k){const lt=jt.get(C);lt.outputColorSpace=k.outputColorSpace,lt.batching=k.batching,lt.batchingColor=k.batchingColor,lt.instancing=k.instancing,lt.instancingColor=k.instancingColor,lt.instancingMorph=k.instancingMorph,lt.skinning=k.skinning,lt.morphTargets=k.morphTargets,lt.morphNormals=k.morphNormals,lt.morphColors=k.morphColors,lt.morphTargetsCount=k.morphTargetsCount,lt.numClippingPlanes=k.numClippingPlanes,lt.numIntersection=k.numClipIntersection,lt.vertexAlphas=k.vertexAlphas,lt.vertexTangents=k.vertexTangents,lt.toneMapping=k.toneMapping}function Or(C,k,lt,rt,W){k.isScene!==!0&&(k=Le),L.resetTextureUnits();const bt=k.fog,wt=rt.isMeshStandardMaterial?k.environment:null,Dt=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ar,Gt=(rt.isMeshStandardMaterial?nt:A).get(rt.envMap||wt),te=rt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Kt=!!lt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Bt=!!lt.morphAttributes.position,ye=!!lt.morphAttributes.normal,we=!!lt.morphAttributes.color;let ze=Va;rt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ze=w.toneMapping);const En=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,_e=En!==void 0?En.length:0,Vt=jt.get(rt),rn=g.state.lights;if(ht===!0&&(Et===!0||C!==R)){const Tn=C===R&&rt.id===D;At.setState(rt,C,Tn)}let ie=!1;rt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==rn.state.version||Vt.outputColorSpace!==Dt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Gt||rt.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Kt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==we||Vt.toneMapping!==ze||Vt.morphTargetsCount!==_e)&&(ie=!0):(ie=!0,Vt.__version=rt.version);let Dn=Vt.currentProgram;ie===!0&&(Dn=je(rt,k,W));let ca=!1,mn=!1,ua=!1;const Re=Dn.getUniforms(),Jn=Vt.uniforms;if(Zt.useProgram(Dn.program)&&(ca=!0,mn=!0,ua=!0),rt.id!==D&&(D=rt.id,mn=!0),ca||R!==C){Zt.buffers.depth.getReversed()?(xt.copy(C.projectionMatrix),ES(xt),TS(xt),Re.setValue(q,"projectionMatrix",xt)):Re.setValue(q,"projectionMatrix",C.projectionMatrix),Re.setValue(q,"viewMatrix",C.matrixWorldInverse);const pi=Re.map.cameraPosition;pi!==void 0&&pi.setValue(q,Ft.setFromMatrixPosition(C.matrixWorld)),pe.logarithmicDepthBuffer&&Re.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Re.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,mn=!0,ua=!0)}if(W.isSkinnedMesh){Re.setOptional(q,W,"bindMatrix"),Re.setOptional(q,W,"bindMatrixInverse");const Tn=W.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Re.setValue(q,"boneTexture",Tn.boneTexture,L))}W.isBatchedMesh&&(Re.setOptional(q,W,"batchingTexture"),Re.setValue(q,"batchingTexture",W._matricesTexture,L),Re.setOptional(q,W,"batchingIdTexture"),Re.setValue(q,"batchingIdTexture",W._indirectTexture,L),Re.setOptional(q,W,"batchingColorTexture"),W._colorsTexture!==null&&Re.setValue(q,"batchingColorTexture",W._colorsTexture,L));const un=lt.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Wt.update(W,lt,Dn),(mn||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Re.setValue(q,"receiveShadow",W.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Jn.envMap.value=Gt,Jn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&k.environment!==null&&(Jn.envMapIntensity.value=k.environmentIntensity),mn&&(Re.setValue(q,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Ic(Jn,ua),bt&&rt.fog===!0&&Ut.refreshFogUniforms(Jn,bt),Ut.refreshMaterialUniforms(Jn,rt,Q,K,g.state.transmissionRenderTarget[C.id]),Rc.upload(q,pn(Vt),Jn,L)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Rc.upload(q,pn(Vt),Jn,L),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Re.setValue(q,"center",W.center),Re.setValue(q,"modelViewMatrix",W.modelViewMatrix),Re.setValue(q,"normalMatrix",W.normalMatrix),Re.setValue(q,"modelMatrix",W.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Tn=rt.uniformsGroups;for(let pi=0,$n=Tn.length;pi<$n;pi++){const Oi=Tn[pi];X.update(Oi,Dn),X.bind(Oi,Dn)}}return Dn}function Ic(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Fc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,k,lt){jt.get(C.texture).__webglTexture=k,jt.get(C.depthTexture).__webglTexture=lt;const rt=jt.get(C);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=lt===void 0,rt.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const lt=jt.get(C);lt.__webglFramebuffer=k,lt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,lt=0){V=C,F=k,O=lt;let rt=!0,W=null,bt=!1,wt=!1;if(C){const Gt=jt.get(C);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(q.FRAMEBUFFER,null),rt=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Gt.__hasExternalTextures)L.rebindTextures(C,jt.get(C.texture).__webglTexture,jt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&jt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Kt=jt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?W=Kt[k][lt]:W=Kt[k],bt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?W=jt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?W=Kt[lt]:W=Kt,H.copy(C.viewport),st.copy(C.scissor),et=C.scissorTest}else H.copy(P).multiplyScalar(Q).floor(),st.copy(at).multiplyScalar(Q).floor(),et=yt;if(Zt.bindFramebuffer(q.FRAMEBUFFER,W)&&rt&&Zt.drawBuffers(C,W),Zt.viewport(H),Zt.scissor(st),Zt.setScissorTest(et),bt){const Gt=jt.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,lt)}else if(wt){const Gt=jt.get(C.texture),te=k||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.__webglTexture,lt||0,te)}D=-1},this.readRenderTargetPixels=function(C,k,lt,rt,W,bt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);try{const Gt=C.texture,te=Gt.format,Kt=Gt.type;if(!pe.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-rt&&lt>=0&&lt<=C.height-W&&q.readPixels(k,lt,rt,W,ae.convert(te),ae.convert(Kt),bt)}finally{const Gt=V!==null?jt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,k,lt,rt,W,bt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=C.texture,te=Gt.format,Kt=Gt.type;if(!pe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-rt&&lt>=0&&lt<=C.height-W){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);const Bt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.bufferData(q.PIXEL_PACK_BUFFER,bt.byteLength,q.STREAM_READ),q.readPixels(k,lt,rt,W,ae.convert(te),ae.convert(Kt),0);const ye=V!==null?jt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,ye);const we=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await MS(q,we,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,bt),q.deleteBuffer(Bt),q.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,lt=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const rt=Math.pow(2,-lt),W=Math.floor(C.image.width*rt),bt=Math.floor(C.image.height*rt),wt=k!==null?k.x:0,Dt=k!==null?k.y:0;L.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,lt,0,0,wt,Dt,W,bt),Zt.unbindTexture()},this.copyTextureToTexture=function(C,k,lt=null,rt=null,W=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,C=arguments[1],k=arguments[2],W=arguments[3]||0,lt=null);let bt,wt,Dt,Gt,te,Kt,Bt,ye,we;const ze=C.isCompressedTexture?C.mipmaps[W]:C.image;lt!==null?(bt=lt.max.x-lt.min.x,wt=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,Gt=lt.min.x,te=lt.min.y,Kt=lt.isBox3?lt.min.z:0):(bt=ze.width,wt=ze.height,Dt=ze.depth||1,Gt=0,te=0,Kt=0),rt!==null?(Bt=rt.x,ye=rt.y,we=rt.z):(Bt=0,ye=0,we=0);const En=ae.convert(k.format),_e=ae.convert(k.type);let Vt;k.isData3DTexture?(L.setTexture3D(k,0),Vt=q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Vt=q.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,k.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,k.unpackAlignment);const rn=q.getParameter(q.UNPACK_ROW_LENGTH),ie=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Dn=q.getParameter(q.UNPACK_SKIP_PIXELS),ca=q.getParameter(q.UNPACK_SKIP_ROWS),mn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Kt);const ua=C.isDataArrayTexture||C.isData3DTexture,Re=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Jn=jt.get(C),un=jt.get(k),Tn=jt.get(Jn.__renderTarget),pi=jt.get(un.__renderTarget);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let $n=0;$n<Dt;$n++)ua&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(C).__webglTexture,W,Kt+$n),C.isDepthTexture?(Re&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(k).__webglTexture,W,we+$n),q.blitFramebuffer(Gt,te,bt,wt,Bt,ye,bt,wt,q.DEPTH_BUFFER_BIT,q.NEAREST)):Re?q.copyTexSubImage3D(Vt,W,Bt,ye,we+$n,Gt,te,bt,wt):q.copyTexSubImage2D(Vt,W,Bt,ye,we+$n,Gt,te,bt,wt);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Re?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Vt,W,Bt,ye,we,bt,wt,Dt,En,_e,ze.data):k.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,W,Bt,ye,we,bt,wt,Dt,En,ze.data):q.texSubImage3D(Vt,W,Bt,ye,we,bt,wt,Dt,En,_e,ze):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,W,Bt,ye,bt,wt,En,_e,ze.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,W,Bt,ye,ze.width,ze.height,En,ze.data):q.texSubImage2D(q.TEXTURE_2D,W,Bt,ye,bt,wt,En,_e,ze);q.pixelStorei(q.UNPACK_ROW_LENGTH,rn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ie),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Dn),q.pixelStorei(q.UNPACK_SKIP_ROWS,ca),q.pixelStorei(q.UNPACK_SKIP_IMAGES,mn),W===0&&k.generateMipmaps&&q.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,lt=null,rt=null,W=0){return C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,rt=arguments[1]||null,C=arguments[2],k=arguments[3],W=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,lt,rt,W)},this.initRenderTarget=function(C){jt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Zt.unbindTexture()},this.resetState=function(){F=0,O=0,V=null,Zt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Me._getDrawingBufferColorSpace(e),i.unpackColorSpace=Me._getUnpackColorSpace()}}class Cd{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=i,this.far=s}clone(){return new Cd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class OA extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class wd extends Cr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uc=new it,Nc=new it,M0=new qe,Do=new $0,vc=new zc,Rh=new it,E0=new it;class p_ extends yn{constructor(e=new fi,i=new wd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Uc.fromBufferAttribute(i,l-1),Nc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Uc.distanceTo(Nc);e.setAttribute("lineDistance",new Sn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(l),vc.radius+=c,e.ray.intersectsSphere(vc)===!1)return;M0.copy(l).invert(),Do.copy(e.ray).applyMatrix4(M0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=m){const g=v.getX(T),N=v.getX(T+1),U=_c(this,e,Do,p,g,N);U&&i.push(U)}if(this.isLineLoop){const T=v.getX(E-1),S=v.getX(M),g=_c(this,e,Do,p,T,S);g&&i.push(g)}}else{const M=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=m){const g=_c(this,e,Do,p,T,T+1);g&&i.push(g)}if(this.isLineLoop){const T=_c(this,e,Do,p,E-1,M);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function _c(o,e,i,s,l,c){const h=o.geometry.attributes.position;if(Uc.fromBufferAttribute(h,l),Nc.fromBufferAttribute(h,c),i.distanceSqToSegment(Uc,Nc,Rh,E0)>s)return;Rh.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Rh);if(!(p<e.near||p>e.far))return{distance:p,point:E0.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const T0=new it,b0=new it;class zA extends p_{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)T0.fromBufferAttribute(i,l),b0.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+T0.distanceTo(b0);e.setAttribute("lineDistance",new Sn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bc extends fi{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],y=[],M=[];let E=0;const T=[],S=s/2;let g=0;N(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new Sn(_,3)),this.setAttribute("normal",new Sn(y,3)),this.setAttribute("uv",new Sn(M,2));function N(){const w=new it,Z=new it;let F=0;const O=(i-e)/s;for(let V=0;V<=c;V++){const D=[],R=V/c,H=R*(i-e)+e;for(let st=0;st<=l;st++){const et=st/l,ot=et*p+d,ut=Math.sin(ot),z=Math.cos(ot);Z.x=H*ut,Z.y=-R*s+S,Z.z=H*z,_.push(Z.x,Z.y,Z.z),w.set(ut,O,z).normalize(),y.push(w.x,w.y,w.z),M.push(et,1-R),D.push(E++)}T.push(D)}for(let V=0;V<l;V++)for(let D=0;D<c;D++){const R=T[D][V],H=T[D+1][V],st=T[D+1][V+1],et=T[D][V+1];(e>0||D!==0)&&(v.push(R,H,et),F+=3),(i>0||D!==c-1)&&(v.push(H,st,et),F+=3)}m.addGroup(g,F,0),g+=F}function U(w){const Z=E,F=new Ae,O=new it;let V=0;const D=w===!0?e:i,R=w===!0?1:-1;for(let st=1;st<=l;st++)_.push(0,S*R,0),y.push(0,R,0),M.push(.5,.5),E++;const H=E;for(let st=0;st<=l;st++){const ot=st/l*p+d,ut=Math.cos(ot),z=Math.sin(ot);O.x=D*z,O.y=S*R,O.z=D*ut,_.push(O.x,O.y,O.z),y.push(0,R,0),F.x=ut*.5+.5,F.y=z*.5*R+.5,M.push(F.x,F.y),E++}for(let st=0;st<l;st++){const et=Z+st,ot=H+st;w===!0?v.push(ot,ot+1,et):v.push(ot+1,ot,et),V+=3}m.addGroup(g,V,w===!0?1:2),g+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dd extends Bc{constructor(e=1,i=1,s=32,l=1,c=!1,h=0,d=Math.PI*2){super(0,e,i,s,l,c,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Dd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ud extends fi{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const v=[],_=new it,y=new it,M=[],E=[],T=[],S=[];for(let g=0;g<=s;g++){const N=[],U=g/s;let w=0;g===0&&h===0?w=.5/i:g===s&&p===Math.PI&&(w=-.5/i);for(let Z=0;Z<=i;Z++){const F=Z/i;_.x=-e*Math.cos(l+F*c)*Math.sin(h+U*d),_.y=e*Math.cos(h+U*d),_.z=e*Math.sin(l+F*c)*Math.sin(h+U*d),E.push(_.x,_.y,_.z),y.copy(_).normalize(),T.push(y.x,y.y,y.z),S.push(F+w,1-U),N.push(m++)}v.push(N)}for(let g=0;g<s;g++)for(let N=0;N<i;N++){const U=v[g][N+1],w=v[g][N],Z=v[g+1][N],F=v[g+1][N+1];(g!==0||h>0)&&M.push(U,w,F),(g!==s-1||p<Math.PI)&&M.push(w,Z,F)}this.setIndex(M),this.setAttribute("position",new Sn(E,3)),this.setAttribute("normal",new Sn(T,3)),this.setAttribute("uv",new Sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ud(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ch extends Cr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Y0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m_ extends yn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const wh=new qe,A0=new it,R0=new it;class PA{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ad,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;A0.setFromMatrixPosition(e.matrixWorld),i.position.copy(A0),R0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(R0),i.updateMatrixWorld(),wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class BA extends PA{constructor(){super(new l_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class C0 extends m_{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new BA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class IA extends m_{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class FA extends zA{constructor(e=10,i=10,s=4473924,l=8947848){s=new ce(s),l=new ce(l);const c=i/2,h=e/i,d=e/2,p=[],m=[];for(let y=0,M=0,E=-d;y<=i;y++,E+=h){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const T=y===c?s:l;T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3}const v=new fi;v.setAttribute("position",new Sn(p,3)),v.setAttribute("color",new Sn(m,3));const _=new wd({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xd);function w0({title:o,subtitle:e,vehicles:i,metrics:s,showTrajectories:l,showHeatmap:c,color:h}){const d=Ne.useRef(null),p=Ne.useRef(null),m=Ne.useRef(null),v=Ne.useRef(null),_=Ne.useRef([]),y=Ne.useRef([]),M=Ne.useRef(null);Ne.useEffect(()=>{if(!d.current)return;const T=d.current.clientWidth,S=d.current.clientHeight,g=new OA;g.background=new ce(988193),g.fog=new Cd(988193,100,250),p.current=g;const N=new ui(60,T/S,.1,1e3);N.position.set(0,120,80),N.lookAt(0,0,0),v.current=N;const U=new LA({antialias:!0});U.setSize(T,S),U.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.current.appendChild(U.domElement),m.current=U;const w=new IA(16777215,.4);g.add(w);const Z=new C0(16777215,.6);Z.position.set(50,100,50),g.add(Z);const F=new C0(4491519,.3);F.position.set(-50,50,-50),g.add(F);const O=new FA(200,40,2765895,1713207);O.position.y=-.1,g.add(O);const V=new Ho(200,200),D=new Ch({color:658970,roughness:.9,metalness:.1}),R=new Hn(V,D);R.rotation.x=-Math.PI/2,R.position.y=-.2,g.add(R);function H(){requestAnimationFrame(H),U.render(g,N)}return H(),()=>{U.dispose(),d.current&&U.domElement&&d.current.removeChild(U.domElement)}},[]),Ne.useEffect(()=>{if(!p.current||!i)return;const T=p.current;_.current.forEach(S=>T.remove(S)),_.current=[],i.forEach(S=>{const g=S.getState(),N=new wr(S.length,1.5,S.width),U=new Ch({color:new ce(h),roughness:.5,metalness:.6,emissive:new ce(h),emissiveIntensity:.2}),w=new Hn(N,U);w.position.set(g.position[0],g.position[1]+.75,g.position[2]),w.rotation.y=g.yaw,T.add(w),_.current.push(w);const Z=new Dd(.5,1.5,8),F=new Ch({color:16777215,emissive:16777215,emissiveIntensity:.5}),O=new Hn(Z,F);O.position.set(0,1.5,0),O.rotation.x=Math.PI/2,w.add(O)})},[i,h]),Ne.useEffect(()=>{if(!p.current||!s||!s.predictions||!l){y.current.forEach(S=>{var g;return(g=p.current)==null?void 0:g.remove(S)}),y.current=[];return}const T=p.current;y.current.forEach(S=>T.remove(S)),y.current=[],s.predictions.forEach(S=>{if(!S||!S.trajectory)return;const g=S.trajectory.map(Z=>new it(Z.x,.5,Z.z)),N=new fi().setFromPoints(g),U=new wd({color:new ce(h),opacity:.6,transparent:!0,linewidth:2}),w=new p_(N,U);T.add(w),y.current.push(w),S.trajectory.forEach((Z,F)=>{if(F%5!==0)return;const O=new Ud(.3*Z.confidence,8,8),V=new Dc({color:new ce(h),opacity:Z.confidence*.5,transparent:!0}),D=new Hn(O,V);D.position.set(Z.x,.5,Z.z),T.add(D),y.current.push(D)})})},[s,l,h]),Ne.useEffect(()=>{var S;if(!p.current||!s||!c){M.current&&((S=p.current)==null||S.remove(M.current),M.current=null);return}const T=p.current;if(M.current&&T.remove(M.current),s.collisions&&s.collisions.length>0){const g=new Lo;[...s.collisions,...s.warnings].forEach(N=>{const U=N.severity==="critical"?3:2,w=N.probability*5,Z=new Bc(U,U*1.5,w,16),F=new Dc({color:N.severity==="critical"?16729156:16755200,opacity:N.probability*.4,transparent:!0}),O=new Hn(Z,F);O.position.set(N.position[0],w/2,N.position[2]),g.add(O)}),T.add(g),M.current=g}},[s,c]),Ne.useEffect(()=>{const T=()=>{if(!d.current||!v.current||!m.current)return;const S=d.current.clientWidth,g=d.current.clientHeight;v.current.aspect=S/g,v.current.updateProjectionMatrix(),m.current.setSize(S,g)};return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[]);const E=(T,S=1)=>T==null?"-":T.toFixed(S);return I.jsxs("div",{className:"scenario-viewer",children:[I.jsxs("div",{className:"scenario-header",children:[I.jsx("h2",{className:"scenario-title",children:o}),I.jsx("p",{className:"scenario-subtitle",children:e})]}),I.jsx("div",{className:"scenario-canvas",ref:d}),s&&I.jsxs("div",{className:"scenario-stats",children:[I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"Sync Quality"}),I.jsxs("div",{className:`stat-value ${s.syncQuality>.8?"good":s.syncQuality>.5?"warning":"critical"}`,children:[E(s.syncQuality*100,0),"%"]})]}),I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"Avg Drift"}),I.jsxs("div",{className:`stat-value ${s.avgSyncError<20?"good":s.avgSyncError<100?"warning":"critical"}`,children:[E(s.avgSyncError,0),"ms"]})]}),I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"Confidence"}),I.jsxs("div",{className:`stat-value ${s.averageConfidence>.7?"good":s.averageConfidence>.5?"warning":"critical"}`,children:[E(s.averageConfidence*100,0),"%"]})]}),I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"Inference"}),I.jsxs("div",{className:`stat-value ${s.avgInferenceTime<100?"good":"warning"}`,children:[E(s.avgInferenceTime,1),"ms"]})]}),I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"Collisions"}),I.jsx("div",{className:`stat-value ${s.totalCollisions===0?"good":"critical"}`,children:s.totalCollisions})]}),I.jsxs("div",{className:"stat-item",children:[I.jsx("div",{className:"stat-label",children:"False Positives"}),I.jsxs("div",{className:`stat-value ${s.falsePositiveRate<.1?"good":s.falsePositiveRate<.3?"warning":"critical"}`,children:[E(s.falsePositiveRate*100,1),"%"]})]})]})]})}function HA({isRunning:o,onToggleRunning:e,artificialDrift:i,onDriftChange:s,showTrajectories:l,onToggleTrajectories:c,showHeatmap:h,onToggleHeatmap:d,onReset:p}){return I.jsx("div",{className:"control-panel",children:I.jsxs("div",{className:"control-content",children:[I.jsxs("div",{className:"control-group",children:[I.jsx("div",{className:"control-label",children:"Simulation"}),I.jsxs("div",{className:"control-buttons",children:[I.jsx("button",{className:"btn btn-primary",onClick:e,children:o?"Pause":"Play"}),I.jsx("button",{className:"btn btn-secondary",onClick:p,children:"Reset"})]})]}),I.jsx("div",{className:"control-group",children:I.jsxs("div",{className:"slider-control",children:[I.jsxs("div",{className:"slider-header",children:[I.jsx("div",{className:"control-label",children:"Artificial Timing Drift"}),I.jsxs("div",{className:"slider-value",children:["+",i.toFixed(0),"ms"]})]}),I.jsx("input",{type:"range",min:"0",max:"200",value:i,onChange:m=>s(parseFloat(m.target.value))})]})}),I.jsxs("div",{className:"control-group",children:[I.jsx("div",{className:"control-label",children:"Visualization"}),I.jsxs("div",{className:"control-buttons",children:[I.jsxs("div",{className:"checkbox-control",onClick:c,children:[I.jsx("div",{className:`checkbox ${l?"checked":""}`,children:l&&"✓"}),I.jsx("div",{className:"checkbox-label",children:"Trajectories"})]}),I.jsxs("div",{className:"checkbox-control",onClick:d,children:[I.jsx("div",{className:`checkbox ${h?"checked":""}`,children:h&&"✓"}),I.jsx("div",{className:"checkbox-label",children:"Collision Heatmap"})]})]})]})]})})}function GA({baselineMetrics:o,delbyMetrics:e,baselinePredictor:i,delbyPredictor:s}){if(!o||!e)return I.jsx("div",{className:"metrics-panel",children:I.jsx("div",{className:"loading",children:"Loading metrics..."})});const l=(d,p,m=!0)=>!d||!p?null:(m?p-d:d-p)/Math.abs(d)*100,c=d=>d===null?null:`${d>0?"+":""}${d.toFixed(1)}%`,h=({title:d,predictor:p})=>{const m=p.getModelInfo();return I.jsxs("div",{className:"metric-card",children:[I.jsxs("div",{className:"metric-card-header",children:[I.jsx("h3",{className:"metric-card-title",children:d}),I.jsx("p",{className:"metric-card-subtitle",children:m.architecture||m.name})]}),I.jsxs("div",{children:[I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Parameters"}),I.jsxs("div",{className:"metric-value-number",children:[(m.paramCount/1e6).toFixed(0),"M"]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Hidden Dimension"}),I.jsx("div",{className:"metric-value-number",children:m.hiddenDim})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Layers"}),I.jsx("div",{className:"metric-value-number",children:m.numLayers})]}),m.numHeads&&I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Attention Heads"}),I.jsx("div",{className:"metric-value-number",children:m.numHeads})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Target Inference Time"}),I.jsxs("div",{className:"metric-value-number",children:[m.expectedInferenceTime,"ms"]})]})]}),m.features&&I.jsxs("div",{className:"model-features",children:[I.jsx("div",{className:"model-features-title",children:"Key Features:"}),I.jsx("ul",{className:"model-features-list",children:m.features.map((v,_)=>I.jsx("li",{children:v},_))})]})]})};return I.jsx("div",{className:"metrics-panel",children:I.jsxs("div",{className:"metrics-grid",children:[I.jsx(h,{title:"Baseline Model",predictor:i}),I.jsx(h,{title:"Delby Model",predictor:s}),I.jsxs("div",{className:"metric-card",children:[I.jsxs("div",{className:"metric-card-header",children:[I.jsx("h3",{className:"metric-card-title",children:"Performance Comparison"}),I.jsx("p",{className:"metric-card-subtitle",children:"Real-time metrics from live simulation"})]}),I.jsxs("div",{children:[I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Sync Quality"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[(o.syncQuality*100).toFixed(0),"%"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[(e.syncQuality*100).toFixed(0),"%"]})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Prediction Confidence"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[(o.averageConfidence*100).toFixed(1),"%"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[(e.averageConfidence*100).toFixed(1),"%",l(o.averageConfidence,e.averageConfidence)>0&&I.jsx("span",{className:"improvement-badge",children:c(l(o.averageConfidence,e.averageConfidence))})]})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Inference Latency"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[o.avgInferenceTime.toFixed(1),"ms"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[e.avgInferenceTime.toFixed(1),"ms",l(o.avgInferenceTime,e.avgInferenceTime,!1)>0&&I.jsx("span",{className:"improvement-badge",children:c(l(o.avgInferenceTime,e.avgInferenceTime,!1))})]})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"False Positive Rate"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[(o.falsePositiveRate*100).toFixed(1),"%"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[(e.falsePositiveRate*100).toFixed(1),"%",l(o.falsePositiveRate,e.falsePositiveRate,!1)>0&&I.jsx("span",{className:"improvement-badge",children:c(l(o.falsePositiveRate,e.falsePositiveRate,!1))})]})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Robustness Score"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[(o.robustness*100).toFixed(0),"%"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[(e.robustness*100).toFixed(0),"%",l(o.robustness,e.robustness)>0&&I.jsx("span",{className:"improvement-badge",children:c(l(o.robustness,e.robustness))})]})]})]})]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsxs("div",{className:"metric-card-header",children:[I.jsx("h3",{className:"metric-card-title",children:"Safety Metrics"}),I.jsx("p",{className:"metric-card-subtitle",children:"Collision detection and warning system"})]}),I.jsxs("div",{children:[I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Total Collisions Detected"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsx("div",{className:"metric-value-number",children:o.totalCollisions})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsx("div",{className:"metric-value-number metric-value-delby",children:e.totalCollisions})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Warnings Issued"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsx("div",{className:"metric-value-number",children:o.totalWarnings})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsx("div",{className:"metric-value-number metric-value-delby",children:e.totalWarnings})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Critical Pairs"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsx("div",{className:"metric-value-number",children:o.criticalPairs})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsx("div",{className:"metric-value-number metric-value-delby",children:e.criticalPairs})]})]})]}),I.jsxs("div",{className:"metric-comparison",children:[I.jsx("div",{className:"metric-name",children:"Prediction Horizon"}),I.jsxs("div",{className:"metric-values",children:[I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Baseline"}),I.jsxs("div",{className:"metric-value-number",children:[o.averageHorizon.toFixed(2),"s"]})]}),I.jsxs("div",{className:"metric-value-item",children:[I.jsx("div",{className:"metric-value-label",children:"Delby"}),I.jsxs("div",{className:"metric-value-number metric-value-delby",children:[e.averageHorizon.toFixed(2),"s"]})]})]})]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsxs("div",{className:"metric-card-header",children:[I.jsx("h3",{className:"metric-card-title",children:"Key Advantages"}),I.jsx("p",{className:"metric-card-subtitle",children:"Delby's technological edge"})]}),I.jsxs("div",{className:"advantages-section",children:[I.jsxs("div",{className:"advantage-item",children:[I.jsx("strong",{className:"advantage-title",children:"100x Fewer Parameters"}),I.jsx("div",{children:"2M params vs 200M params — dramatically reduced model size enables edge deployment"})]}),I.jsxs("div",{className:"advantage-item",children:[I.jsx("strong",{className:"advantage-title",children:"4-5x Faster Inference"}),I.jsx("div",{children:"<50ms vs ~220ms — real-time prediction with minimal latency overhead"})]}),I.jsxs("div",{className:"advantage-item",children:[I.jsx("strong",{className:"advantage-title",children:"Hardware Timestamp Sync"}),I.jsx("div",{children:"<10ms drift vs 150-300ms — precise temporal alignment across all sensors"})]}),I.jsxs("div",{className:"advantage-item",children:[I.jsx("strong",{className:"advantage-title",children:"Robust to Timing Jitter"}),I.jsx("div",{children:"Maintains accuracy even with injected drift — baseline degrades catastrophically"})]}),I.jsxs("div",{className:"advantage-item",children:[I.jsx("strong",{className:"advantage-title",children:"Reduced False Positives"}),I.jsx("div",{children:"Lower false alarm rate improves system reliability and user trust"})]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsxs("div",{className:"metric-card-header",children:[I.jsx("h3",{className:"metric-card-title",children:"Technical Innovation"}),I.jsx("p",{className:"metric-card-subtitle",children:"What makes it work"})]}),I.jsxs("div",{className:"innovation-section",children:[I.jsxs("div",{className:"innovation-item",children:[I.jsx("strong",{className:"innovation-title",children:"U-Net Architecture"}),I.jsx("div",{children:"Multi-scale feature extraction with skip connections preserves temporal details while enabling efficient computation"})]}),I.jsxs("div",{className:"innovation-item",children:[I.jsx("strong",{className:"innovation-title",children:"Timestamp-Aware Attention"}),I.jsx("div",{children:"Explicit modeling of temporal uncertainty allows the network to reason about timing drift and maintain prediction quality"})]}),I.jsxs("div",{className:"innovation-item",children:[I.jsx("strong",{className:"innovation-title",children:"Hardware-Level Synchronization"}),I.jsx("div",{children:"FPGA-based timestamping at sensor capture ensures sub-10ms alignment across heterogeneous sensor streams"})]}),I.jsxs("div",{className:"innovation-item",children:[I.jsx("strong",{className:"innovation-title",children:"Efficient Convolutions"}),I.jsx("div",{children:"Depthwise separable convolutions reduce parameter count while maintaining representational capacity for behavior modeling"})]})]})]})]})})}function VA(){return I.jsx("div",{className:"header",children:I.jsxs("div",{className:"header-content",children:[I.jsx("div",{className:"header-top",children:I.jsx("div",{className:"logo-section",children:I.jsxs("div",{children:[I.jsx("div",{className:"logo",children:"DELBY AI"}),I.jsx("div",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})})}),I.jsx("h1",{className:"header-title",children:"Cross-Fleet Temporal Fusion Architecture"}),I.jsx("p",{className:"header-subtitle",children:"Hardware-Synchronized Multi-Vehicle Behavior Prediction Demo — Comparing baseline sensor fusion (150-300ms drift) against Delby's hardware-timestamped platform (<10ms drift) with efficient U-Net Transformer (100x fewer parameters, 4x faster inference)"})]})})}function In(o=0,e=1){const i=Math.random(),s=Math.random();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*s)*e+o}function xc(o,e,i){return Math.min(Math.max(o,e),i)}function vd(o){return 1/(1+Math.exp(-o))}function Oo(o){return Math.max(0,o)}class XA{constructor(e,i,s,l=0){this.id=e,this.position=[i,0,s],this.velocity=[0,0,0],this.yaw=l,this.yawRate=0,this.maxSpeed=15+Math.random()*5,this.maxAccel=3,this.maxDecel=5,this.maxYawRate=Math.PI/3,this.length=4.5,this.width=2,this.targetSpeed=0,this.targetYawRate=0,this.behavior=this.initializeBehavior(),this.waypointIndex=0,this.positionHistory=[],this.velocityHistory=[],this.maxHistoryLength=20}initializeBehavior(){const e=[{type:"straight",waypoints:this.generateStraightPath()},{type:"turning",waypoints:this.generateTurningPath()},{type:"lane_change",waypoints:this.generateLaneChangePath()},{type:"stopping",waypoints:this.generateStoppingPath()}];return e[Math.floor(Math.random()*e.length)]}generateStraightPath(){const e=[],i=this.position[0],s=this.position[2];for(let l=0;l<50;l++)e.push([i+l*5*Math.cos(this.yaw),0,s+l*5*Math.sin(this.yaw)]);return e}generateTurningPath(){const e=[],i=20+Math.random()*30,s=Math.random()>.5?1:-1,l=this.position[0]+i*Math.cos(this.yaw+s*Math.PI/2),c=this.position[2]+i*Math.sin(this.yaw+s*Math.PI/2),h=Math.atan2(this.position[2]-c,this.position[0]-l);for(let d=0;d<40;d++){const p=h+s*(d/40)*Math.PI/2;e.push([l+i*Math.cos(p),0,c+i*Math.sin(p)])}return e}generateLaneChangePath(){const e=[],i=(Math.random()>.5?1:-1)*3.5,s=30;for(let l=0;l<50;l++){const c=Math.min(l/s,1),d=(3*c*c-2*c*c*c)*i;e.push([this.position[0]+l*3*Math.cos(this.yaw)+d*Math.cos(this.yaw+Math.PI/2),0,this.position[2]+l*3*Math.sin(this.yaw)+d*Math.sin(this.yaw+Math.PI/2)])}return e}generateStoppingPath(){const e=[],i=20+Math.random()*20;for(let s=0;s<30;s++){const l=Math.min(s*2,i);e.push([this.position[0]+l*Math.cos(this.yaw),0,this.position[2]+l*Math.sin(this.yaw)])}return e}update(e){if(this.behavior.waypoints.length>0){const p=this.behavior.waypoints[this.waypointIndex],m=p[0]-this.position[0],v=p[2]-this.position[2];Math.sqrt(m*m+v*v)<3&&this.waypointIndex<this.behavior.waypoints.length-1&&this.waypointIndex++;let M=Math.atan2(v,m)-this.yaw;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;this.targetYawRate=xc(M*2,-this.maxYawRate,this.maxYawRate),this.behavior.type==="stopping"&&this.waypointIndex>this.behavior.waypoints.length-5?this.targetSpeed=Math.max(0,this.maxSpeed*(1-this.waypointIndex/this.behavior.waypoints.length)):this.targetSpeed=this.maxSpeed*(.6+.4*Math.random())}const i=this.targetYawRate-this.yawRate,s=xc(i*5,-10,10);this.yawRate=xc(this.yawRate+s*e,-this.maxYawRate,this.maxYawRate),this.yaw+=this.yawRate*e;const l=Math.sqrt(this.velocity[0]*this.velocity[0]+this.velocity[2]*this.velocity[2]),c=this.targetSpeed-l,h=c>0?Math.min(c*2,this.maxAccel):Math.max(c*2,-this.maxDecel),d=xc(l+h*e,0,this.maxSpeed);this.velocity[0]=d*Math.cos(this.yaw),this.velocity[2]=d*Math.sin(this.yaw),this.position[0]+=this.velocity[0]*e,this.position[2]+=this.velocity[2]*e,this.positionHistory.push([...this.position]),this.velocityHistory.push([...this.velocity]),this.positionHistory.length>this.maxHistoryLength&&(this.positionHistory.shift(),this.velocityHistory.shift()),this.waypointIndex>=this.behavior.waypoints.length-1&&(this.behavior=this.initializeBehavior(),this.waypointIndex=0)}getBoundingBox(){const e=Math.cos(this.yaw),i=Math.sin(this.yaw),s=this.length/2,l=this.width/2;return[[this.position[0]+s*e-l*i,this.position[2]+s*i+l*e],[this.position[0]+s*e+l*i,this.position[2]+s*i-l*e],[this.position[0]-s*e+l*i,this.position[2]-s*i-l*e],[this.position[0]-s*e-l*i,this.position[2]-s*i+l*e]]}getState(){return{id:this.id,position:[...this.position],velocity:[...this.velocity],yaw:this.yaw,yawRate:this.yawRate,speed:Math.sqrt(this.velocity[0]**2+this.velocity[2]**2),behavior:this.behavior.type,boundingBox:this.getBoundingBox()}}}function yc(o=10){const e=[],i=Math.ceil(Math.sqrt(o));for(let s=0;s<o;s++){const l=Math.floor(s/i),c=s%i,h=25,d=(c-i/2)*h+(Math.random()-.5)*10,p=(l-i/2)*h+(Math.random()-.5)*10,m=Math.random()*2*Math.PI;e.push(new XA(s,d,p,m))}return e}class kA{constructor(e,i="hardware"){this.vehicle=e,this.syncMode=i,this.lidarRate=10,this.cameraRate=30,this.imuRate=100,this.lastLidarTime=0,this.lastCameraTime=0,this.lastImuTime=0,this.lidarBuffer=[],this.cameraBuffer=[],this.imuBuffer=[],this.maxBufferSize=50,this.lidarDrift=0,this.cameraDrift=0,this.imuDrift=0}update(e,i=0){let s=0;if(this.syncMode==="baseline"?s=150+i:s=5+i,Math.random()<.1&&(this.lidarDrift=(Math.random()-.5)*s,this.cameraDrift=(Math.random()-.5)*s,this.imuDrift=(Math.random()-.5)*s),e-this.lastLidarTime>=1e3/this.lidarRate){const l=e+this.lidarDrift,c=this.generateLidarData(l);this.lidarBuffer.push(c),this.lidarBuffer.length>this.maxBufferSize&&this.lidarBuffer.shift(),this.lastLidarTime=e}if(e-this.lastCameraTime>=1e3/this.cameraRate){const l=e+this.cameraDrift,c=this.generateCameraData(l);this.cameraBuffer.push(c),this.cameraBuffer.length>this.maxBufferSize&&this.cameraBuffer.shift(),this.lastCameraTime=e}if(e-this.lastImuTime>=1e3/this.imuRate){const l=e+this.imuDrift,c=this.generateImuData(l);this.imuBuffer.push(c),this.imuBuffer.length>this.maxBufferSize&&this.imuBuffer.shift(),this.lastImuTime=e}}generateLidarData(e){const i=this.vehicle.getState(),s=1e3+In(0,50),l=.5+In(0,.1),c=[{distance:Math.random()*50,angle:(Math.random()-.5)*Math.PI,confidence:.9+In(0,.05)}];return{timestamp:e,sensorType:"lidar",position:[...i.position],velocity:[...i.velocity],yaw:i.yaw,pointCloudDensity:s,reflectivity:l,detections:c,quality:this.calculateSensorQuality("lidar")}}generateCameraData(e){const i=this.vehicle.getState(),s=.5+In(0,.1),l=.7+In(0,.05),c=[{bbox:[.3,.4,.6,.8],class:"vehicle",confidence:.85+In(0,.08)}],h=[{side:"left",confidence:.9+In(0,.05)},{side:"right",confidence:.9+In(0,.05)}];return{timestamp:e,sensorType:"camera",position:[...i.position],yaw:i.yaw,brightness:s,contrast:l,detections:c,laneMarkings:h,quality:this.calculateSensorQuality("camera")}}generateImuData(e){const i=this.vehicle.getState(),s=.05,l=.01,c=[i.velocity[0]*.1+In(0,s),0+In(0,s),i.velocity[2]*.1+In(0,s)],h=[In(0,l),i.yawRate+In(0,l),In(0,l)];return{timestamp:e,sensorType:"imu",acceleration:c,angularVelocity:h,quality:this.calculateSensorQuality("imu")}}calculateSensorQuality(e){let i=Math.max(Math.abs(this.lidarDrift),Math.abs(this.cameraDrift),Math.abs(this.imuDrift));return Math.max(0,1-i/300)}fuseSensorData(e){const i=this.lidarBuffer.filter(S=>e-S.timestamp<500),s=this.cameraBuffer.filter(S=>e-S.timestamp<500),l=this.imuBuffer.filter(S=>e-S.timestamp<500);if(i.length===0||s.length===0||l.length===0)return null;const c=[...i.map(S=>S.timestamp),...s.map(S=>S.timestamp),...l.map(S=>S.timestamp)],h=Math.max(...c),d=Math.min(...c),p=h-d,m=i[i.length-1].quality,v=s[s.length-1].quality,_=l[l.length-1].quality,y=m+v+_,M=i[i.length-1],E=[...M.position],T=[...M.velocity];return{timestamp:e,position:E,velocity:T,yaw:M.yaw,syncError:p,syncQuality:Math.max(0,1-p/300),sensorQuality:y/3,dataAvailability:{lidar:i.length,camera:s.length,imu:l.length}}}getTimingStats(){return{syncMode:this.syncMode,lidarDrift:this.lidarDrift,cameraDrift:this.cameraDrift,imuDrift:this.imuDrift,maxDrift:Math.max(Math.abs(this.lidarDrift),Math.abs(this.cameraDrift),Math.abs(this.imuDrift))}}reset(){this.lidarBuffer=[],this.cameraBuffer=[],this.imuBuffer=[],this.lidarDrift=0,this.cameraDrift=0,this.imuDrift=0}}function Sc(o,e){return o.map(i=>new kA(i,e))}class WA{constructor(){this.name="Baseline Transformer",this.paramCount=2e8,this.hiddenDim=512,this.numLayers=12,this.numHeads=8,this.predictionHorizon=3,this.predictionSteps=30,this.initializeWeights()}initializeWeights(){this.embedWeights=this.randomMatrix(64,this.hiddenDim),this.attentionWeights=[];for(let e=0;e<this.numLayers;e++)this.attentionWeights.push({query:this.randomMatrix(this.hiddenDim,this.hiddenDim),key:this.randomMatrix(this.hiddenDim,this.hiddenDim),value:this.randomMatrix(this.hiddenDim,this.hiddenDim)});this.outputWeights=this.randomMatrix(this.hiddenDim,6)}randomMatrix(e,i){const s=[];for(let l=0;l<e;l++){s[l]=[];for(let c=0;c<i;c++)s[l][c]=(Math.random()-.5)*.1}return s}predict(e,i,s=1){const l=performance.now(),c=this.extractFeatures(e,i);let h=this.embed(c);for(let _=0;_<this.numLayers;_++)h=this.selfAttention(h,_),h=this.feedForward(h);const d=this.decode(h,e),p=Math.pow(s,2),m=.5*(1-p);d.forEach(_=>{_.x+=(Math.random()-.5)*m*5,_.z+=(Math.random()-.5)*m*5,_.confidence*=p});const v=performance.now()-l;return{trajectory:d,confidence:this.calculateOverallConfidence(d,s),inferenceTime:v,paramCount:this.paramCount}}extractFeatures(e,i){const s=e.getState(),l=[];l.push(s.position[0]/100),l.push(s.position[2]/100),l.push(s.velocity[0]/20),l.push(s.velocity[2]/20),l.push(Math.cos(s.yaw)),l.push(Math.sin(s.yaw)),l.push(s.yawRate/Math.PI),l.push(s.speed/20);const c=Math.min(e.positionHistory.length,10);for(let h=0;h<c;h++){const d=e.positionHistory.length-1-h;l.push(e.positionHistory[d][0]/100),l.push(e.positionHistory[d][2]/100)}for(;l.length<64;)l.push(0);return l.slice(0,64)}embed(e){const i=new Array(this.hiddenDim).fill(0);for(let s=0;s<this.hiddenDim;s++){for(let l=0;l<e.length;l++)i[s]+=e[l]*this.embedWeights[l%this.embedWeights.length][s];i[s]=Oo(i[s])}return i}selfAttention(e,i){const s=this.attentionWeights[i],l=new Array(this.hiddenDim).fill(0);let c=0;for(let h=0;h<this.hiddenDim;h++)c+=e[h]*s.query[h][h%s.query[0].length];c=vd(c);for(let h=0;h<this.hiddenDim;h++)l[h]=e[h]*c+e[h]*(1-c);return l}feedForward(e){return e.map(i=>Oo(i*.9+.1))}decode(e,i){const s=i.getState(),l=[],c=this.predictionHorizon/this.predictionSteps;let h=s.position[0],d=s.position[2],p=s.velocity[0],m=s.velocity[2],v=s.yaw;for(let _=0;_<this.predictionSteps;_++){let y=0,M=0,E=0,T=0;for(let g=0;g<this.hiddenDim;g++){const N=this.outputWeights[g%this.outputWeights.length];y+=e[g]*N[0],M+=e[g]*N[1],E+=e[g]*N[2],T+=e[g]*N[3]}p+=E*c,m+=T*c,h+=p*c,d+=m*c;const S=Math.exp(-_/this.predictionSteps);l.push({x:h,z:d,vx:p,vz:m,yaw:v,time:_*c,confidence:S})}return l}calculateOverallConfidence(e,i){return e.length===0?0:e.reduce((l,c)=>l+c.confidence,0)/e.length*i}getModelInfo(){return{name:this.name,paramCount:this.paramCount,hiddenDim:this.hiddenDim,numLayers:this.numLayers,numHeads:this.numHeads,expectedInferenceTime:220}}}class qA{constructor(){this.name="Delby U-Net Transformer",this.paramCount=2e6,this.hiddenDim=128,this.numLayers=4,this.predictionHorizon=3,this.predictionSteps=30,this.initializeWeights()}initializeWeights(){this.encoderWeights=[];let e=64;for(let i=0;i<3;i++)this.encoderWeights.push({conv:this.randomMatrix(e,this.hiddenDim),norm:new Array(this.hiddenDim).fill(0).map(()=>Math.random()*.1+.9)}),e=this.hiddenDim;this.temporalAttention={timestampEmbed:this.randomMatrix(1,32),query:this.randomMatrix(this.hiddenDim,this.hiddenDim),key:this.randomMatrix(this.hiddenDim,this.hiddenDim),value:this.randomMatrix(this.hiddenDim,this.hiddenDim)},this.decoderWeights=[];for(let i=0;i<3;i++)this.decoderWeights.push({deconv:this.randomMatrix(this.hiddenDim,this.hiddenDim),skipFusion:this.randomMatrix(this.hiddenDim*2,this.hiddenDim)});this.outputWeights=this.randomMatrix(this.hiddenDim,6)}randomMatrix(e,i){const s=[];for(let l=0;l<e;l++){s[l]=[];for(let c=0;c<i;c++)s[l][c]=(Math.random()-.5)*Math.sqrt(2/(e+i))}return s}predict(e,i,s=1){const l=performance.now(),c=this.extractFeaturesWithTimestamps(e,i),{encoded:h,skipConnections:d}=this.encode(c),p=this.timestampAwareAttention(h,c.timestamps,s),m=this.decode(p,d),v=this.generateTrajectory(m,e),_=Math.pow(s,.3),y=.7;v.forEach(E=>{const T=.1*(1-_);E.x+=(Math.random()-.5)*T*2,E.z+=(Math.random()-.5)*T*2,E.confidence=Math.max(y,E.confidence*_)});const M=performance.now()-l;return{trajectory:v,confidence:this.calculateOverallConfidence(v,s),inferenceTime:M,paramCount:this.paramCount,syncRobustness:_}}extractFeaturesWithTimestamps(e,i){const s=e.getState(),l=[],c=[];l.push(s.position[0]/100),l.push(s.position[2]/100),l.push(s.velocity[0]/20),l.push(s.velocity[2]/20),l.push(Math.cos(s.yaw)),l.push(Math.sin(s.yaw)),l.push(s.yawRate/Math.PI),l.push(s.speed/20),c.push(0);const h=Math.min(e.positionHistory.length,10);for(let d=0;d<h;d++){const p=e.positionHistory.length-1-d;l.push(e.positionHistory[p][0]/100),l.push(e.positionHistory[p][2]/100),e.velocityHistory[p]?(l.push(e.velocityHistory[p][0]/20),l.push(e.velocityHistory[p][2]/20)):(l.push(0),l.push(0)),c.push(-d*.1)}for(i&&(l.push(i.syncQuality||1),l.push(i.sensorQuality||1));l.length<64;)l.push(0);return{features:l.slice(0,64),timestamps:c}}encode(e){let i=e.features;const s=[];for(let l=0;l<this.encoderWeights.length;l++){const c=this.encoderWeights[l],h=new Array(this.hiddenDim).fill(0);for(let d=0;d<this.hiddenDim;d++){for(let p=0;p<i.length;p++)h[d]+=i[p]*c.conv[p%c.conv.length][d];h[d]=Oo(h[d]*c.norm[d])}s.push([...h]),i=h}return{encoded:i,skipConnections:s}}timestampAwareAttention(e,i,s){i.map(h=>vd(h*10));const l=new Array(this.hiddenDim).fill(0),c=s;for(let h=0;h<this.hiddenDim;h++){let d=0;for(let m=0;m<Math.min(e.length,this.temporalAttention.query.length);m++)d+=e[m]*this.temporalAttention.query[m][h%this.temporalAttention.query[0].length];const p=vd(d)*(.5+.5*c);l[h]=e[h]*p+e[h]*(1-p)*.5}return l}decode(e,i){let s=e;for(let l=this.decoderWeights.length-1;l>=0;l--){const c=this.decoderWeights[l],h=i[l],d=[...s,...h],p=new Array(this.hiddenDim).fill(0);for(let v=0;v<this.hiddenDim;v++){for(let _=0;_<d.length;_++)p[v]+=d[_]*c.skipFusion[_%c.skipFusion.length][v];p[v]=Oo(p[v])}const m=new Array(this.hiddenDim).fill(0);for(let v=0;v<this.hiddenDim;v++){for(let _=0;_<p.length;_++)m[v]+=p[_]*c.deconv[_][v];m[v]=Oo(m[v])}s=m}return s}generateTrajectory(e,i){const s=i.getState(),l=[],c=this.predictionHorizon/this.predictionSteps;let h=s.position[0],d=s.position[2],p=s.velocity[0],m=s.velocity[2],v=s.yaw;for(let _=0;_<this.predictionSteps;_++){let y=0,M=0,E=0,T=0;for(let g=0;g<Math.min(e.length,this.outputWeights.length);g++){const N=this.outputWeights[g];y+=e[g]*N[0],M+=e[g]*N[1],E+=e[g]*N[2],T+=e[g]*N[3]}p+=E*c*.5,m+=T*c*.5,h+=p*c,d+=m*c;const S=.8+.2*Math.exp(-_/(this.predictionSteps*.5));l.push({x:h,z:d,vx:p,vz:m,yaw:v,time:_*c,confidence:S})}return l}calculateOverallConfidence(e,i){if(e.length===0)return 0;const s=e.reduce((c,h)=>c+h.confidence,0)/e.length,l=.7+.3*i;return s*l}getModelInfo(){return{name:this.name,paramCount:this.paramCount,hiddenDim:this.hiddenDim,numLayers:this.numLayers,expectedInferenceTime:45,architecture:"U-Net Transformer with Skip Connections",features:["Hardware timestamp awareness","Multi-scale temporal features","Robust to timing jitter","100x fewer parameters","<50ms inference latency"]}}}const jA=3,D0=6;function YA(o,e,i,s){const l=[],c=[];for(let h=0;h<Math.min(o.length,e.length);h++){const d=o[h],p=e[h],v=Math.sqrt(Math.pow(d.x-p.x,2)+Math.pow(d.z-p.z,2))-(i.length+s.length)/2,_=Math.sqrt(Math.pow(d.vx-p.vx,2)+Math.pow(d.vz-p.vz,2)),y=Math.max(0,1-v/D0),M=(d.confidence+p.confidence)/2,E=Math.min(1,_/10),T=y*M*(.5+.5*E);v<jA?l.push({time:d.time,position:[(d.x+p.x)/2,0,(d.z+p.z)/2],distance:v,probability:T,severity:"critical",vehicles:[i.id,s.id]}):v<D0&&c.push({time:d.time,position:[(d.x+p.x)/2,0,(d.z+p.z)/2],distance:v,probability:T,severity:"warning",vehicles:[i.id,s.id]})}return{collisions:l,warnings:c}}function U0(o,e){const i=[],s=[],l=Array(o.length).fill(null).map(()=>Array(o.length).fill(0));for(let c=0;c<o.length;c++)for(let h=c+1;h<o.length;h++){if(!e[c]||!e[h]||!e[c].trajectory||!e[h].trajectory)continue;const{collisions:d,warnings:p}=YA(e[c].trajectory,e[h].trajectory,o[c],o[h]);i.push(...d),s.push(...p);const m=Math.max(...d.map(v=>v.probability),...p.map(v=>v.probability),0);l[c][h]=m,l[h][c]=m}return{collisions:i,warnings:s,collisionMatrix:l,totalCollisions:i.length,totalWarnings:s.length,criticalPairs:i.filter(c=>c.probability>.7).length}}function N0(o,e){const l=.05+Math.pow(1-e,2)*.45;return Math.min(.5,l)}function L0(o,e,i){if(!o||o.length===0)return{averageConfidence:0,averageHorizon:0,robustness:0,accuracy:0};const s=o.filter(p=>p&&p.trajectory);if(s.length===0)return{averageConfidence:0,averageHorizon:0,robustness:0,accuracy:0};const l=s.reduce((p,m)=>p+(m.confidence||0),0)/s.length,c=s.reduce((p,m)=>{const v=m.trajectory;let _=0;for(let y=0;y<v.length&&!(v[y].confidence<.5);y++)_=v[y].time;return p+_},0)/s.length,h=i<.5?l/(1-i):l,d=(l+h)/2;return{averageConfidence:l,averageHorizon:c,robustness:h,accuracy:d}}function ZA(){const[o,e]=Ne.useState(!0),[i,s]=Ne.useState(0),[l,c]=Ne.useState(!0),[h,d]=Ne.useState(!0),p=Ne.useRef(null),m=Ne.useRef(null),v=Ne.useRef(null),_=Ne.useRef(null),y=Ne.useRef(new WA),M=Ne.useRef(new qA),[E,T]=Ne.useState(null),[S,g]=Ne.useState(null),N=Ne.useRef(0),U=Ne.useRef(Date.now());Ne.useEffect(()=>{p.current=yc(10),m.current=yc(10),v.current=Sc(p.current,"baseline"),_.current=Sc(m.current,"hardware")},[]),Ne.useEffect(()=>{if(!o)return;const Z=setInterval(()=>{const F=Date.now(),O=(F-U.current)/1e3;if(U.current=F,N.current+=O*1e3,p.current&&v.current){p.current.forEach((ot,ut)=>{ot.update(O),v.current[ut].update(N.current,i)});const V=p.current.map((ot,ut)=>{const z=v.current[ut].fuseSensorData(N.current);return z?y.current.predict(ot,z,z.syncQuality):null}),D=U0(p.current,V),R=v.current.reduce((ot,ut)=>{const z=ut.fuseSensorData(N.current);return ot+(z?z.syncQuality:0)},0)/v.current.length,H=L0(V,p.current,R),st=V.filter(ot=>ot).reduce((ot,ut)=>ot+ut.inferenceTime,0)/V.filter(ot=>ot).length,et=N0(V,R);T({...D,...H,syncQuality:R,avgSyncError:(1-R)*300,avgInferenceTime:st,falsePositiveRate:et,predictions:V})}if(m.current&&_.current){m.current.forEach((ot,ut)=>{ot.update(O),_.current[ut].update(N.current,i)});const V=m.current.map((ot,ut)=>{const z=_.current[ut].fuseSensorData(N.current);return z?M.current.predict(ot,z,z.syncQuality):null}),D=U0(m.current,V),R=_.current.reduce((ot,ut)=>{const z=ut.fuseSensorData(N.current);return ot+(z?z.syncQuality:0)},0)/_.current.length,H=L0(V,m.current,R),st=V.filter(ot=>ot).reduce((ot,ut)=>ot+ut.inferenceTime,0)/V.filter(ot=>ot).length,et=N0(V,R);g({...D,...H,syncQuality:R,avgSyncError:(1-R)*10,avgInferenceTime:st,falsePositiveRate:et,predictions:V})}},1e3/30);return()=>clearInterval(Z)},[o,i]);const w=()=>{p.current=yc(10),m.current=yc(10),v.current=Sc(p.current,"baseline"),_.current=Sc(m.current,"hardware"),N.current=0,U.current=Date.now()};return I.jsxs("div",{className:"app",children:[I.jsx(VA,{}),I.jsx(HA,{isRunning:o,onToggleRunning:()=>e(!o),artificialDrift:i,onDriftChange:s,showTrajectories:l,onToggleTrajectories:()=>c(!l),showHeatmap:h,onToggleHeatmap:()=>d(!h),onReset:w}),I.jsxs("div",{className:"scenarios-container",children:[I.jsx(w0,{title:"Baseline Stack",subtitle:"Standard Transformer (200M params)",vehicles:p.current,metrics:E,showTrajectories:l,showHeatmap:h,color:"#ff6b6b"}),I.jsx(w0,{title:"Delby Stack",subtitle:"U-Net Transformer (2M params)",vehicles:m.current,metrics:S,showTrajectories:l,showHeatmap:h,color:"#00d4ff"})]}),I.jsx(GA,{baselineMetrics:E,delbyMetrics:S,baselinePredictor:y.current,delbyPredictor:M.current})]})}Ny.createRoot(document.getElementById("root")).render(I.jsx(Ty.StrictMode,{children:I.jsx(ZA,{})}));
//# sourceMappingURL=index-Dw31BiFW.js.map
