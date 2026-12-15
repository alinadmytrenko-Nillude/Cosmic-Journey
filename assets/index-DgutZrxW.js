(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var ip={exports:{}},Cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yx;function SE(){if(yx)return Cl;yx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var f=null;if(u!==void 0&&(f=""+u),l.key!==void 0&&(f=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:u}}return Cl.Fragment=t,Cl.jsx=i,Cl.jsxs=i,Cl}var Sx;function ME(){return Sx||(Sx=1,ip.exports=SE()),ip.exports}var Se=ME(),ap={exports:{}},Dl={},sp={exports:{}},rp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mx;function EE(){return Mx||(Mx=1,(function(r){function t(W,k){var nt=W.length;W.push(k);t:for(;0<nt;){var mt=nt-1>>>1,Mt=W[mt];if(0<l(Mt,k))W[mt]=k,W[nt]=Mt,nt=mt;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var k=W[0],nt=W.pop();if(nt!==k){W[0]=nt;t:for(var mt=0,Mt=W.length,Dt=Mt>>>1;mt<Dt;){var Bt=2*(mt+1)-1,de=W[Bt],H=Bt+1,ht=W[H];if(0>l(de,nt))H<Mt&&0>l(ht,de)?(W[mt]=ht,W[H]=nt,mt=H):(W[mt]=de,W[Bt]=nt,mt=Bt);else if(H<Mt&&0>l(ht,nt))W[mt]=ht,W[H]=nt,mt=H;else break t}}return k}function l(W,k){var nt=W.sortIndex-k.sortIndex;return nt!==0?nt:W.id-k.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var f=Date,d=f.now();r.unstable_now=function(){return f.now()-d}}var p=[],m=[],_=1,g=null,v=3,y=!1,E=!1,C=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function A(W){for(var k=i(m);k!==null;){if(k.callback===null)s(m);else if(k.startTime<=W)s(m),k.sortIndex=k.expirationTime,t(p,k);else break;k=i(m)}}function O(W){if(C=!1,A(W),!E)if(i(p)!==null)E=!0,N||(N=!0,Q());else{var k=i(m);k!==null&&K(O,k.startTime-W)}}var N=!1,U=-1,b=5,z=-1;function F(){return M?!0:!(r.unstable_now()-z<b)}function B(){if(M=!1,N){var W=r.unstable_now();z=W;var k=!0;try{t:{E=!1,C&&(C=!1,D(U),U=-1),y=!0;var nt=v;try{e:{for(A(W),g=i(p);g!==null&&!(g.expirationTime>W&&F());){var mt=g.callback;if(typeof mt=="function"){g.callback=null,v=g.priorityLevel;var Mt=mt(g.expirationTime<=W);if(W=r.unstable_now(),typeof Mt=="function"){g.callback=Mt,A(W),k=!0;break e}g===i(p)&&s(p),A(W)}else s(p);g=i(p)}if(g!==null)k=!0;else{var Dt=i(m);Dt!==null&&K(O,Dt.startTime-W),k=!1}}break t}finally{g=null,v=nt,y=!1}k=void 0}}finally{k?Q():N=!1}}}var Q;if(typeof L=="function")Q=function(){L(B)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=B,Q=function(){gt.postMessage(null)}}else Q=function(){S(B,0)};function K(W,k){U=S(function(){W(r.unstable_now())},k)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(W){W.callback=null},r.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<W?Math.floor(1e3/W):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_next=function(W){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var nt=v;v=k;try{return W()}finally{v=nt}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(W,k){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var nt=v;v=W;try{return k()}finally{v=nt}},r.unstable_scheduleCallback=function(W,k,nt){var mt=r.unstable_now();switch(typeof nt=="object"&&nt!==null?(nt=nt.delay,nt=typeof nt=="number"&&0<nt?mt+nt:mt):nt=mt,W){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=nt+Mt,W={id:_++,callback:k,priorityLevel:W,startTime:nt,expirationTime:Mt,sortIndex:-1},nt>mt?(W.sortIndex=nt,t(m,W),i(p)===null&&W===i(m)&&(C?(D(U),U=-1):C=!0,K(O,nt-mt))):(W.sortIndex=Mt,t(p,W),E||y||(E=!0,N||(N=!0,Q()))),W},r.unstable_shouldYield=F,r.unstable_wrapCallback=function(W){var k=v;return function(){var nt=v;v=k;try{return W.apply(this,arguments)}finally{v=nt}}}})(rp)),rp}var Ex;function bE(){return Ex||(Ex=1,sp.exports=EE()),sp.exports}var op={exports:{}},xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bx;function TE(){if(bx)return xe;bx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(H){return H===null||typeof H!="object"?null:(H=y&&H[y]||H["@@iterator"],typeof H=="function"?H:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function D(H,ht,$){this.props=H,this.context=ht,this.refs=S,this.updater=$||C}D.prototype.isReactComponent={},D.prototype.setState=function(H,ht){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,ht,"setState")},D.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function L(){}L.prototype=D.prototype;function A(H,ht,$){this.props=H,this.context=ht,this.refs=S,this.updater=$||C}var O=A.prototype=new L;O.constructor=A,M(O,D.prototype),O.isPureReactComponent=!0;var N=Array.isArray;function U(){}var b={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function F(H,ht,$){var ct=$.ref;return{$$typeof:r,type:H,key:ht,ref:ct!==void 0?ct:null,props:$}}function B(H,ht){return F(H.type,ht,H.props)}function Q(H){return typeof H=="object"&&H!==null&&H.$$typeof===r}function ut(H){var ht={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function($){return ht[$]})}var gt=/\/+/g;function K(H,ht){return typeof H=="object"&&H!==null&&H.key!=null?ut(""+H.key):ht.toString(36)}function W(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(U,U):(H.status="pending",H.then(function(ht){H.status==="pending"&&(H.status="fulfilled",H.value=ht)},function(ht){H.status==="pending"&&(H.status="rejected",H.reason=ht)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function k(H,ht,$,ct,pt){var Nt=typeof H;(Nt==="undefined"||Nt==="boolean")&&(H=null);var Pt=!1;if(H===null)Pt=!0;else switch(Nt){case"bigint":case"string":case"number":Pt=!0;break;case"object":switch(H.$$typeof){case r:case t:Pt=!0;break;case _:return Pt=H._init,k(Pt(H._payload),ht,$,ct,pt)}}if(Pt)return pt=pt(H),Pt=ct===""?"."+K(H,0):ct,N(pt)?($="",Pt!=null&&($=Pt.replace(gt,"$&/")+"/"),k(pt,ht,$,"",function(te){return te})):pt!=null&&(Q(pt)&&(pt=B(pt,$+(pt.key==null||H&&H.key===pt.key?"":(""+pt.key).replace(gt,"$&/")+"/")+Pt)),ht.push(pt)),1;Pt=0;var xt=ct===""?".":ct+":";if(N(H))for(var Lt=0;Lt<H.length;Lt++)ct=H[Lt],Nt=xt+K(ct,Lt),Pt+=k(ct,ht,$,Nt,pt);else if(Lt=E(H),typeof Lt=="function")for(H=Lt.call(H),Lt=0;!(ct=H.next()).done;)ct=ct.value,Nt=xt+K(ct,Lt++),Pt+=k(ct,ht,$,Nt,pt);else if(Nt==="object"){if(typeof H.then=="function")return k(W(H),ht,$,ct,pt);throw ht=String(H),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return Pt}function nt(H,ht,$){if(H==null)return H;var ct=[],pt=0;return k(H,ct,"","",function(Nt){return ht.call($,Nt,pt++)}),ct}function mt(H){if(H._status===-1){var ht=H._result,$=ht();$.then(function(ct){(H._status===0||H._status===-1)&&(H._status=1,H._result=ct,$.status===void 0&&($.status="fulfilled",$.value=ct))},function(ct){(H._status===0||H._status===-1)&&(H._status=2,H._result=ct,$.status===void 0&&($.status="rejected",$.reason=ct))}),H._status===-1&&(H._status=0,H._result=$)}if(H._status===1)return H._result.default;throw H._result}var Mt=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Dt(H){var ht=b.T,$={};$.types=ht!==null?ht.types:null,b.T=$;try{var ct=H(),pt=b.S;pt!==null&&pt($,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(U,Mt)}catch(Nt){Mt(Nt)}finally{ht!==null&&$.types!==null&&(ht.types=$.types),b.T=ht}}function Bt(H){var ht=b.T;if(ht!==null){var $=ht.types;$===null?ht.types=[H]:$.indexOf(H)===-1&&$.push(H)}else Dt(Bt.bind(null,H))}var de={map:nt,forEach:function(H,ht,$){nt(H,function(){ht.apply(this,arguments)},$)},count:function(H){var ht=0;return nt(H,function(){ht++}),ht},toArray:function(H){return nt(H,function(ht){return ht})||[]},only:function(H){if(!Q(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return xe.Activity=g,xe.Children=de,xe.Component=D,xe.Fragment=i,xe.Profiler=l,xe.PureComponent=A,xe.StrictMode=s,xe.Suspense=p,xe.ViewTransition=v,xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,xe.__COMPILER_RUNTIME={__proto__:null,c:function(H){return b.H.useMemoCache(H)}},xe.addTransitionType=Bt,xe.cache=function(H){return function(){return H.apply(null,arguments)}},xe.cacheSignal=function(){return null},xe.cloneElement=function(H,ht,$){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var ct=M({},H.props),pt=H.key;if(ht!=null)for(Nt in ht.key!==void 0&&(pt=""+ht.key),ht)!z.call(ht,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&ht.ref===void 0||(ct[Nt]=ht[Nt]);var Nt=arguments.length-2;if(Nt===1)ct.children=$;else if(1<Nt){for(var Pt=Array(Nt),xt=0;xt<Nt;xt++)Pt[xt]=arguments[xt+2];ct.children=Pt}return F(H.type,pt,ct)},xe.createContext=function(H){return H={$$typeof:f,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:u,_context:H},H},xe.createElement=function(H,ht,$){var ct,pt={},Nt=null;if(ht!=null)for(ct in ht.key!==void 0&&(Nt=""+ht.key),ht)z.call(ht,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(pt[ct]=ht[ct]);var Pt=arguments.length-2;if(Pt===1)pt.children=$;else if(1<Pt){for(var xt=Array(Pt),Lt=0;Lt<Pt;Lt++)xt[Lt]=arguments[Lt+2];pt.children=xt}if(H&&H.defaultProps)for(ct in Pt=H.defaultProps,Pt)pt[ct]===void 0&&(pt[ct]=Pt[ct]);return F(H,Nt,pt)},xe.createRef=function(){return{current:null}},xe.forwardRef=function(H){return{$$typeof:d,render:H}},xe.isValidElement=Q,xe.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:mt}},xe.memo=function(H,ht){return{$$typeof:m,type:H,compare:ht===void 0?null:ht}},xe.startTransition=Dt,xe.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},xe.use=function(H){return b.H.use(H)},xe.useActionState=function(H,ht,$){return b.H.useActionState(H,ht,$)},xe.useCallback=function(H,ht){return b.H.useCallback(H,ht)},xe.useContext=function(H){return b.H.useContext(H)},xe.useDebugValue=function(){},xe.useDeferredValue=function(H,ht){return b.H.useDeferredValue(H,ht)},xe.useEffect=function(H,ht){return b.H.useEffect(H,ht)},xe.useEffectEvent=function(H){return b.H.useEffectEvent(H)},xe.useId=function(){return b.H.useId()},xe.useImperativeHandle=function(H,ht,$){return b.H.useImperativeHandle(H,ht,$)},xe.useInsertionEffect=function(H,ht){return b.H.useInsertionEffect(H,ht)},xe.useLayoutEffect=function(H,ht){return b.H.useLayoutEffect(H,ht)},xe.useMemo=function(H,ht){return b.H.useMemo(H,ht)},xe.useOptimistic=function(H,ht){return b.H.useOptimistic(H,ht)},xe.useReducer=function(H,ht,$){return b.H.useReducer(H,ht,$)},xe.useRef=function(H){return b.H.useRef(H)},xe.useState=function(H){return b.H.useState(H)},xe.useSyncExternalStore=function(H,ht,$){return b.H.useSyncExternalStore(H,ht,$)},xe.useTransition=function(){return b.H.useTransition()},xe.version="19.3.1",xe}var Tx;function Wm(){return Tx||(Tx=1,op.exports=TE()),op.exports}var lp={exports:{}},kn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ax;function AE(){if(Ax)return kn;Ax=1;var r=Wm();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function d(_,g,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===f?f:""+y,children:_,containerInfo:g,implementation:v}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,kn.browser=function(_){return{$$typeof:u,_reason:_}},kn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,v)},kn.flushSync=function(_){var g=p.T,v=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=v,s.d.f()}},kn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},kn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},kn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:y,integrity:E,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},kn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},kn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},kn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},kn.requestFormReset=function(_){s.d.r(_)},kn.unstable_batchedUpdates=function(_,g){return _(g)},kn.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},kn.useFormStatus=function(){return p.H.useHostTransitionStatus()},kn.version="19.3.1",kn}var wx;function wE(){if(wx)return lp.exports;wx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),lp.exports=AE(),lp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rx;function RE(){if(Rx)return Dl;Rx=1;var r=bE(),t=Wm(),i=wE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var c=a.return;if(c===null)break;var h=c.alternate;if(h===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===a)return p(c),e;if(h===o)return p(c),n;h=h.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=h;else{for(var x=!1,w=c.child;w;){if(w===a){x=!0,a=c,o=h;break}if(w===o){x=!0,o=c,a=h;break}w=w.sibling}if(!x){for(w=h.child;w;){if(w===a){x=!0,a=h,o=c;break}if(w===o){x=!0,o=h,a=c;break}w=w.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,c,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,c,h)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,c,h))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=v(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,o))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,D=null;function L(e,n,a){return e===a?!0:e===n?(S=e,!0):!1}function A(e,n,a){return e===a?(D=e,!1):e===n?(D!==null&&(S=e),!0):!1}function O(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function N(e,n,a){for(var o=0,c=e;c;c=a(c))o++;c=0;for(var h=n;h;h=a(h))c++;for(;0<o-c;)e=a(e),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var U=Object.assign,b=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),K=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Dt=Symbol.for("react.activity"),Bt=Symbol.for("react.legacy_hidden"),de=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),$=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var pt=Symbol.for("react.client.reference");function Nt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case B:return"Fragment";case ut:return"Profiler";case Q:return"StrictMode";case k:return"Suspense";case nt:return"SuspenseList";case Dt:return"Activity";case H:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case K:return e.displayName||"Context";case gt:return(e._context.displayName||"Context")+".Consumer";case W:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mt:return n=e.displayName||null,n!==null?n:Nt(e.type)||"Memo";case Mt:n=e._payload,e=e._init;try{return Nt(e(n))}catch{}}return null}var Pt=Array.isArray,xt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},bt=[],At=-1;function Et(e){return{current:e}}function Rt(e){0>At||(e.current=bt[At],bt[At]=null,At--)}function Tt(e,n){At++,bt[At]=e.current,e.current=n}var ee=Et(null),jt=Et(null),ue=Et(null),ce=Et(null);function V(e,n){switch(Tt(ue,n),Tt(jt,e),Tt(ee,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?C_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=C_(n),e=D_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Rt(ee),Tt(ee,e)}function Ce(){Rt(ee),Rt(jt),Rt(ue)}function _e(e){var n=e.memoizedState;n!==null&&($r._currentValue=n.memoizedState,Tt(ce,e)),n=ee.current;var a=D_(n,e.type);n!==a&&(Tt(jt,e),Tt(ee,a))}function P(e){jt.current===e&&(Rt(ee),Rt(jt)),ce.current===e&&(Rt(ce),$r._currentValue=te)}var T,tt;function it(e){if(T===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);T=n&&n[1]||"",tt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+T+e+tt}var ft=!1;function Ut(e,n){if(!e||ft)return"";ft=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ht){var Z=Ht}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(Ht){Z=Ht}_t=!1;try{var st=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new e}finally{_t&&(st!==void 0?Object.defineProperty(e.prototype,"props",st):delete e.prototype.props)}}}else{try{throw Error()}catch(Ht){Z=Ht}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ht){if(Ht&&Z&&typeof Ht.stack=="string")return[Ht.stack,Z.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),x=h[0],w=h[1];if(x&&w){var I=x.split(`
`),j=w.split(`
`);for(c=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;if(o===I.length||c===j.length)for(o=I.length-1,c=j.length-1;1<=o&&0<=c&&I[o]!==j[c];)c--;for(;1<=o&&0<=c;o--,c--)if(I[o]!==j[c]){if(o!==1||c!==1)do if(o--,c--,0>c||I[o]!==j[c]){var lt=`
`+I[o].replace(" at new "," at ");return e.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",e.displayName)),lt}while(1<=o&&0<=c);break}}}finally{ft=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?it(a):""}function zt(e,n){switch(e.tag){case 26:case 27:case 5:return it(e.type);case 16:return it("Lazy");case 13:return e.child!==n&&n!==null?it("Suspense Fallback"):it("Suspense");case 19:return it("SuspenseList");case 0:case 15:return Ut(e.type,!1);case 11:return Ut(e.type.render,!1);case 1:return Ut(e.type,!0);case 31:return it("Activity");case 30:return it("ViewTransition");default:return""}}function dt(e){try{var n="",a=null;do n+=zt(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var yt=Object.prototype.hasOwnProperty,It=r.unstable_scheduleCallback,re=r.unstable_cancelCallback,Vt=r.unstable_shouldYield,Gt=r.unstable_requestPaint,Kt=r.unstable_now,he=r.unstable_getCurrentPriorityLevel,ye=r.unstable_ImmediatePriority,q=r.unstable_UserBlockingPriority,Ot=r.unstable_NormalPriority,St=r.unstable_LowPriority,Ft=r.unstable_IdlePriority,qt=r.log,wt=r.unstable_setDisableYieldValue,ne=null,kt=null;function Ge(e){if(typeof qt=="function"&&wt(e),kt&&typeof kt.setStrictMode=="function")try{kt.setStrictMode(ne,e)}catch{}}var Ae=Math.clz32?Math.clz32:Uf,Ri=Math.log,Ci=Math.LN2;function Uf(e){return e>>>=0,e===0?32:31-(Ri(e)/Ci|0)|0}var mr=256,Ns=262144,qa=4194304;function ba(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Us(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var c=0,h=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var w=o&134217727;return w!==0?(o=w&~h,o!==0?c=ba(o):(x&=w,x!==0?c=ba(x):a||(a=w&~e,a!==0&&(c=ba(a))))):(w=o&~h,w!==0?c=ba(w):x!==0?c=ba(x):a||(a=o&~e,a!==0&&(c=ba(a)))),c===0?0:n!==0&&n!==c&&(n&h)===0&&(h=c&-c,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:c}function Za(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function na(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-Ae(a),c=1<<o;n|=e[o],a&=~c}return n}function Oo(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Po(){var e=qa;return qa<<=1,(qa&62914560)===0&&(qa=4194304),e}function gr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ia(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ou(e,n,a,o,c,h){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,I=e.expirationTimes,j=e.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Ae(a),_t=1<<lt;w[lt]=0,I[lt]=-1;var Z=j[lt];if(Z!==null)for(j[lt]=null,lt=0;lt<Z.length;lt++){var st=Z[lt];st!==null&&(st.lane&=-536870913)}a&=~_t}o!==0&&Ls(e,o,0),h!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=h&~(x&~n))}function Ls(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Ae(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function zo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Ae(a),c=1<<o;c&n|e[o]&n&&(e[o]|=n),a&=~c}}function Io(e,n){var a=n&-n;return a=(a&42)!==0?1:Bo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Bo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lu(){var e=Lt.p;return e!==0?e:(e=window.event,e===void 0?32:dx(e.type))}function uu(e,n){var a=Lt.p;try{return Lt.p=e,n()}finally{Lt.p=a}}var R=Math.random().toString(36).slice(2),Y="__reactFiber$"+R,rt="__reactProps$"+R,at="__reactContainer$"+R,ot="__reactEvents$"+R,Wt="__reactListeners$"+R,Qt="__reactHandles$"+R,Xt="__reactResources$"+R,$t="__reactMarker$"+R,se="__reactLoad$"+R;function ge(e){delete e[Y],delete e[rt],delete e[Wt],delete e[Qt]}function ve(e){var n;if(n=e[Y])return n;for(var a=e.parentNode;a;){if(n=a[at]||a[Y]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=q_(e);e!==null;){if(a=e[Y])return a;e=q_(e)}return n}e=a,a=e.parentNode}return null}function ae(e){if(e=e[Y]||e[at]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Be(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Je(e){var n=e[Xt];return n||(n=e[Xt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Te(e){e[$t]=!0}function ke(e){e[se]=void 0}var Cn=new Set,Zt={};function mn(e,n){we(e,n),we(e+"Capture",n)}function we(e,n){for(Zt[e]=n,e=0;e<n.length;e++)Cn.add(n[e])}var si=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),di={},Xi={};function Ka(e){return yt.call(Xi,e)?!0:yt.call(di,e)?!1:si.test(e)?Xi[e]=!0:(di[e]=!0,!1)}var oe=!1;function sn(){var e=oe;return oe=!1,e}function pi(e,n,a){if(Ka(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Ve(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function On(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function En(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ho(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function GS(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,h=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,h.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Lf(e){if(!e._valueTracker){var n=Ho(e)?"checked":"value";e._valueTracker=GS(e,n,""+e[n])}}function v0(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Ho(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var VS=/[\n"\\]/g;function Di(e){return e.replace(VS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Of(e,n,a,o,c,h,x,w){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+En(n)):e.value!==""+En(n)&&(e.value=""+En(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?Pf(e,En(e.value)):Pf(e,En(n)):a!=null?Pf(e,En(a)):o!=null&&e.removeAttribute("value"),c==null&&h!=null&&(e.defaultChecked=!!h),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+En(w):e.removeAttribute("name")}function _0(e,n,a,o,c,h,x,w){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){Lf(e);return}a=a!=null?""+En(a):"",n=n!=null?""+En(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=w?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),Lf(e)}function Pf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function vr(e,n,a,o){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&o&&(e[a].defaultSelected=!0)}else{for(a=""+En(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function x0(e,n,a){if(n!=null&&(n=""+En(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+En(a):""}function y0(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Pt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=En(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Lf(e)}function _r(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var XS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function S0(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||XS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function M0(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",oe=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(S0(e,c,o),oe=!0)}else for(var h in n)n.hasOwnProperty(h)&&S0(e,h,n[h])}function zf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),WS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cu(e){return WS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function aa(){}var If=null;function Bf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xr=null,yr=null;function E0(e){var n=ae(e);if(n&&(e=n.stateNode)){var a=e[rt]||null;t:switch(e=n.stateNode,n.type){case"input":if(Of(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var c=o[rt]||null;if(!c)throw Error(s(90));Of(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&v0(o)}break t;case"textarea":x0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&vr(e,!!a.multiple,n,!1)}}}var Ff=!1;function b0(e,n,a){if(Ff)return e(n,a);Ff=!0;try{var o=e(n);return o}finally{if(Ff=!1,(xr!==null||yr!==null)&&(cc(),xr&&(n=xr,e=yr,yr=xr=null,E0(n),e)))for(n=0;n<e.length;n++)E0(e[n])}}function Go(e,n){var a=e.stateNode;if(a===null)return null;var o=a[rt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hf=!1;if(Ta)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){Hf=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{Hf=!1}var Qa=null,Gf=null,fu=null;function T0(){if(fu)return fu;var e,n=Gf,a=n.length,o,c="value"in Qa?Qa.value:Qa.textContent,h=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(o=1;o<=x&&n[a-o]===c[h-o];o++);return fu=c.slice(e,1<o?1-o:void 0)}function hu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function du(){return!0}function A0(){return!1}function jn(e){function n(a,o,c,h,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=h,this.target=x,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(h):h[w]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?du:A0,this.isPropagationStopped=A0,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=du)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=du)},persist:function(){},isPersistent:du}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pu=jn(Ja),Xo=U({},Ja,{view:0,detail:0}),YS=jn(Xo),Vf,Xf,ko,mu=U({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ko&&(ko&&e.type==="mousemove"?(Vf=e.screenX-ko.screenX,Xf=e.screenY-ko.screenY):Xf=Vf=0,ko=e),Vf)},movementY:function(e){return"movementY"in e?e.movementY:Xf}}),w0=jn(mu),qS=U({},mu,{dataTransfer:0}),ZS=jn(qS),KS=U({},Xo,{relatedTarget:0}),kf=jn(KS),QS=U({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),JS=jn(QS),jS=U({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$S=jn(jS),tM=U({},Ja,{data:0}),R0=jn(tM),eM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function aM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=iM[e])?!!n[e]:!1}function Wf(){return aM}var sM=U({},Xo,{key:function(e){if(e.key){var n=eM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=hu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wf,charCode:function(e){return e.type==="keypress"?hu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rM=jn(sM),oM=U({},mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),C0=jn(oM),lM=U({},Ja,{submitter:0}),uM=jn(lM),cM=U({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wf}),fM=jn(cM),hM=U({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),dM=jn(hM),pM=U({},mu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mM=jn(pM),gM=U({},Ja,{newState:0,oldState:0,source:0}),vM=jn(gM),_M=[9,13,27,32],Yf=Ta&&"CompositionEvent"in window,Wo=null;Ta&&"documentMode"in document&&(Wo=document.documentMode);var xM=Ta&&"TextEvent"in window&&!Wo,D0=Ta&&(!Yf||Wo&&8<Wo&&11>=Wo),N0=" ",U0=!1;function L0(e,n){switch(e){case"keyup":return _M.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function O0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Sr=!1;function yM(e,n){switch(e){case"compositionend":return O0(n);case"keypress":return n.which!==32?null:(U0=!0,N0);case"textInput":return e=n.data,e===N0&&U0?null:e;default:return null}}function SM(e,n){if(Sr)return e==="compositionend"||!Yf&&L0(e,n)?(e=T0(),fu=Gf=Qa=null,Sr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return D0&&n.locale!=="ko"?null:n.data;default:return null}}var MM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function P0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!MM[e.type]:n==="textarea"}function z0(e,n,a,o){xr?yr?yr.push(o):yr=[o]:xr=o,n=gc(n,"onChange"),0<n.length&&(a=new pu("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Yo=null,qo=null;function EM(e){E_(e,0)}function gu(e){var n=Be(e);if(v0(n))return e}function I0(e,n){if(e==="change")return n}var B0=!1;if(Ta){var qf;if(Ta){var Zf="oninput"in document;if(!Zf){var F0=document.createElement("div");F0.setAttribute("oninput","return;"),Zf=typeof F0.oninput=="function"}qf=Zf}else qf=!1;B0=qf&&(!document.documentMode||9<document.documentMode)}function H0(){Yo&&(Yo.detachEvent("onpropertychange",G0),qo=Yo=null)}function G0(e){if(e.propertyName==="value"&&gu(qo)){var n=[];z0(n,qo,e,Bf(e)),b0(EM,n)}}function bM(e,n,a){e==="focusin"?(H0(),Yo=n,qo=a,Yo.attachEvent("onpropertychange",G0)):e==="focusout"&&H0()}function TM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gu(qo)}function AM(e,n){if(e==="click")return gu(n)}function wM(e,n){if(e==="input"||e==="change")return gu(n)}function RM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var mi=typeof Object.is=="function"?Object.is:RM;function Zo(e,n){if(mi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!yt.call(n,c)||!mi(e[c],n[c]))return!1}return!0}function Kf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function V0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function X0(e,n){var a=V0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=V0(a)}}function k0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?k0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function W0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Kf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Kf(e.document)}return n}function Qf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var CM=Ta&&"documentMode"in document&&11>=document.documentMode,Mr=null,Jf=null,Ko=null,jf=!1;function Y0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;jf||Mr==null||Mr!==Kf(o)||(o=Mr,"selectionStart"in o&&Qf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Ko&&Zo(Ko,o)||(Ko=o,o=gc(Jf,"onSelect"),0<o.length&&(n=new pu("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Mr)))}function Os(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Er={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},$f={},q0={};Ta&&(q0=document.createElement("div").style,"AnimationEvent"in window||(delete Er.animationend.animation,delete Er.animationiteration.animation,delete Er.animationstart.animation),"TransitionEvent"in window||delete Er.transitionend.transition);function Ps(e){if($f[e])return $f[e];if(!Er[e])return e;var n=Er[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in q0)return $f[e]=n[a];return e}var Z0=Ps("animationend"),K0=Ps("animationiteration"),Q0=Ps("animationstart"),DM=Ps("transitionrun"),NM=Ps("transitionstart"),UM=Ps("transitioncancel"),J0=Ps("transitionend"),j0=new Map,th="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");th.push("scrollEnd");function ki(e,n){j0.set(e,n),mn(n,[e])}var LM=0;function Aa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Zi.identifierPrefix;var a=LM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function $0(e){if(e==null||typeof e=="string")return e;var n=null,a=Xr;if(a!==null)for(var o=0;o<a.length;o++){var c=e[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function wa(e,n){return e=$0(e),n=$0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var vu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ni=[],br=0,eh=0;function _u(){for(var e=br,n=eh=br=0;n<e;){var a=Ni[n];Ni[n++]=null;var o=Ni[n];Ni[n++]=null;var c=Ni[n];Ni[n++]=null;var h=Ni[n];if(Ni[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}h!==0&&tg(a,c,h)}}function xu(e,n,a,o){Ni[br++]=e,Ni[br++]=n,Ni[br++]=a,Ni[br++]=o,eh|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function nh(e,n,a,o){return xu(e,n,a,o),yu(e)}function zs(e,n){return xu(e,null,null,n),yu(e)}function tg(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var c=!1,h=e.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(c=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,c&&n!==null&&(c=31-Ae(a),e=h.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=a|536870912),h):null}function yu(e){if(50<vl)throw vl=0,uc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Tr={};function OM(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(e,n,a,o){return new OM(e,n,a,o)}function ih(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ra(e,n){var a=e.alternate;return a===null?(a=ri(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function eg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Su(e,n,a,o,c,h){var x=0;if(o=e,typeof o=="function")ih(o)&&(x=1);else if(typeof o=="string")x=lE(e,a,ee.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case Dt:return e=ri(31,a,n,c),e.elementType=Dt,e.lanes=h,e;case B:return Is(a.children,c,h,n);case Q:x=8,c|=24;break;case ut:return e=ri(12,a,n,c|2),e.elementType=ut,e.lanes=h,e;case k:return e=ri(13,a,n,c),e.elementType=k,e.lanes=h,e;case nt:return e=ri(19,a,n,c),e.elementType=nt,e.lanes=h,e;case Bt:case H:return e=c|32,e=ri(30,a,n,e),e.elementType=H,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case K:x=10;break t;case gt:x=9;break t;case W:x=11;break t;case mt:x=14;break t;case Mt:x=16,o=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=ri(x,a,n,c),n.elementType=e,n.type=o,n.lanes=h,n}function Is(e,n,a,o){return e=ri(7,e,o,n),e.lanes=a,e}function ah(e,n,a){return e=ri(6,e,null,n),e.lanes=a,e}function ng(e){var n=ri(18,null,null,0);return n.stateNode=e,n}function sh(e,n,a){return n=ri(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var ig=new WeakMap;function Ui(e,n){if(typeof e=="object"&&e!==null){var a=ig.get(e);return a!==void 0?a:(n={value:e,source:n,stack:dt(n)},ig.set(e,n),n)}return{value:e,source:n,stack:dt(n)}}var Ar=[],wr=0,Mu=null,Qo=0,Li=[],Oi=0,ja=null,sa=1,ra="";function Ca(e,n){Ar[wr++]=Qo,Ar[wr++]=Mu,Mu=e,Qo=n}function ag(e,n,a){Li[Oi++]=sa,Li[Oi++]=ra,Li[Oi++]=ja,ja=e;var o=sa;e=ra;var c=32-Ae(o)-1;o&=~(1<<c),a+=1;var h=32-Ae(n)+c;if(30<h){var x=c-c%5;h=(o&(1<<x)-1).toString(32),o>>=x,c-=x,sa=1<<32-Ae(n)+c|a<<c|o,ra=h+e}else sa=1<<h|a<<c|o,ra=e}function Eu(e){e.return!==null&&(Ca(e,1),ag(e,1,0))}function rh(e){for(;e===Mu;)Mu=Ar[--wr],Ar[wr]=null,Qo=Ar[--wr],Ar[wr]=null;for(;e===ja;)ja=Li[--Oi],Li[Oi]=null,ra=Li[--Oi],Li[Oi]=null,sa=Li[--Oi],Li[Oi]=null}function sg(e,n){Li[Oi++]=sa,Li[Oi++]=ra,Li[Oi++]=ja,sa=n.id,ra=n.overflow,ja=e}var Pn=null,en=null,De=!1,$a=null,Pi=!1,oh=Error(s(519));function ts(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jo(Ui(n,e)),oh}function rg(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Y]=e,n[rt]=o,a){case"dialog":Le("cancel",n),Le("close",n);break;case"iframe":case"object":case"embed":Le("load",n);break;case"video":case"audio":for(a=0;a<xl.length;a++)Le(xl[a],n);break;case"source":Le("error",n);break;case"img":case"image":case"link":Le("error",n),Le("load",n);break;case"details":Le("toggle",n);break;case"input":Le("invalid",n),_0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Le("invalid",n);break;case"textarea":Le("invalid",n),y0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||w_(n.textContent,a)?(o.popover!=null&&(Le("beforetoggle",n),Le("toggle",n)),o.onScroll!=null&&Le("scroll",n),o.onScrollEnd!=null&&Le("scrollend",n),o.onClick!=null&&(n.onclick=aa),n=!0):n=!1,n||ts(e,!0)}function bu(e){for(Pn=e.return;Pn;)switch(Pn.tag){case 5:case 31:case 13:Pi=!1;return;case 27:case 3:Pi=!0;return;default:Pn=Pn.return}}function Rr(e){if(e!==Pn)return!1;if(!De)return bu(e),De=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Id(e.type,e.memoizedProps)),a=!a),a&&en&&ts(e),bu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=Y_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=Y_(e)}else n===27?(n=en,gs(e.type)?(e=Yd,Yd=null,en=e):en=n):en=Pn?Ii(e.stateNode.nextSibling):null;return!0}function Bs(){en=Pn=null,De=!1}function lh(){var e=$a;return e!==null&&(ui===null?ui=e:ui.push.apply(ui,e),$a=null),e}function Jo(e){$a===null?$a=[e]:$a.push(e)}var uh=Et(null),Fs=null,Da=null;function es(e,n,a){Tt(uh,n._currentValue),n._currentValue=a}function Na(e){e._currentValue=uh.current,Rt(uh)}function Tu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function ch(e,n,a,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var h=c.dependencies;if(h!==null){var x=c.child;h=h.firstContext;t:for(;h!==null;){var w=h;h=c;for(var I=0;I<n.length;I++)if(w.context===n[I]){h.lanes|=a,w=h.alternate,w!==null&&(w.lanes|=a),Tu(h.return,a,e),o||(x=null);break t}h=w.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,h=x.alternate,h!==null&&(h.lanes|=a),Tu(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Tu(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hs(e,n,a,o){e=null;for(var c=n,h=!1;c!==null;){if(!h){if((c.flags&524288)!==0)h=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var w=c.type;mi(c.pendingProps.value,x.value)||(e!==null?e.push(w):e=[w])}}else if(c===ce.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push($r):e=[$r])}c=c.return}return e!==null&&ch(n,e,a,o),n.flags|=262144,e!==null}function Au(e){for(e=e.firstContext;e!==null;){if(!mi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Gs(e){Fs=e,Da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fn(e){return og(Fs,e)}function wu(e,n){return Fs===null&&Gs(e),og(e,n)}function og(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Da===null){if(e===null)throw Error(s(308));Da=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Da=Da.next=n;return a}var PM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},zM=r.unstable_scheduleCallback,IM=r.unstable_NormalPriority,bn={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fh(){return{controller:new PM,data:new Map,refCount:0}}function jo(e){e.refCount--,e.refCount===0&&zM(IM,function(){e.controller.abort()})}function lg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var $o=null;function BM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var tl=null,hh=0,Vs=0,Cr=null;function FM(e,n){if(tl===null){var a=tl=[];hh=0,Vs=Rd(),Cr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return hh++,n.then(ug,ug),n}function ug(){if(--hh===0&&($o=null,tl!==null)){Cr!==null&&(Cr.status="fulfilled");var e=tl;tl=null,Vs=0,Cr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function HM(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var cg=xt.S;xt.S=function(e,n){if(n_=Kt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&FM(e,n),$o!==null)for(var a=qr;a!==null;)lg(a,$o),a=a.next;if(a=e.types,a!==null){for(var o=qr;o!==null;)lg(o,a),o=o.next;if(Vs!==0){o=$o,o===null&&(o=$o=[]);for(var c=0;c<a.length;c++){var h=a[c];o.indexOf(h)===-1&&o.push(h)}}}cg!==null&&cg(e,n)};var Xs=Et(null);function dh(){var e=Xs.current;return e!==null?e:tn.pooledCache}function Ru(e,n){n===null?Tt(Xs,Xs.current):Tt(Xs,n.pool)}function fg(){var e=dh();return e===null?null:{parent:bn._currentValue,pool:e}}var Dr=Error(s(460)),ph=Error(s(474)),Cu=Error(s(542)),Du={then:function(){}};function hg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function dg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(aa,aa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,mg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(aa,aa);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,mg(e),e}throw Ws=n,Dr}}function ks(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ws=a,Dr):a}}var Ws=null;function pg(){if(Ws===null)throw Error(s(459));var e=Ws;return Ws=null,e}function mg(e){if(e===Dr||e===Cu)throw Error(s(483))}var Nr=null,el=0;function Nu(e){var n=el;return el+=1,Nr===null&&(Nr=[]),dg(Nr,e,n)}function ns(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Uu(e,n){throw n.$$typeof===b?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function gg(e){function n(J,X){if(e){var et=J.deletions;et===null?(J.deletions=[X],J.flags|=16):et.push(X)}}function a(J,X){if(!e)return null;for(;X!==null;)n(J,X),X=X.sibling;return null}function o(J){for(var X=new Map;J!==null;)J.key===null?X.set(J.index,J):X.set(J.key,J),J=J.sibling;return X}function c(J,X){return J=Ra(J,X),J.index=0,J.sibling=null,J}function h(J,X,et){return J.index=et,e?(et=J.alternate,et!==null?(et=et.index,et<X?(J.flags|=2,X):et):(J.flags|=134217730,X)):(J.flags|=1048576,X)}function x(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function w(J,X,et,vt){return X===null||X.tag!==6?(X=ah(et,J.mode,vt),X.return=J,X):(X=c(X,et),X.return=J,X)}function I(J,X,et,vt){var Jt=et.type;return Jt===B?(J=lt(J,X,et.props.children,vt,et.key),ns(J,et),J):X!==null&&(X.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===Mt&&ks(Jt)===X.type)?(X=c(X,et.props),ns(X,et),X.return=J,X):(X=Su(et.type,et.key,et.props,null,J.mode,vt),ns(X,et),X.return=J,X)}function j(J,X,et,vt){return X===null||X.tag!==4||X.stateNode.containerInfo!==et.containerInfo||X.stateNode.implementation!==et.implementation?(X=sh(et,J.mode,vt),X.return=J,X):(X=c(X,et.children||[]),X.return=J,X)}function lt(J,X,et,vt,Jt){return X===null||X.tag!==7?(X=Is(et,J.mode,vt,Jt),X.return=J,X):(X=c(X,et),X.return=J,X)}function _t(J,X,et){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=ah(""+X,J.mode,et),X.return=J,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case z:return et=Su(X.type,X.key,X.props,null,J.mode,et),ns(et,X),et.return=J,et;case F:return X=sh(X,J.mode,et),X.return=J,X;case Mt:return X=ks(X),_t(J,X,et)}if(Pt(X)||ct(X))return X=Is(X,J.mode,et,null),X.return=J,X;if(typeof X.then=="function")return _t(J,Nu(X),et);if(X.$$typeof===K)return _t(J,wu(J,X),et);Uu(J,X)}return null}function Z(J,X,et,vt){var Jt=X!==null?X.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Jt!==null?null:w(J,X,""+et,vt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case z:return et.key===Jt?I(J,X,et,vt):null;case F:return et.key===Jt?j(J,X,et,vt):null;case Mt:return et=ks(et),Z(J,X,et,vt)}if(Pt(et)||ct(et))return Jt!==null?null:lt(J,X,et,vt,null);if(typeof et.then=="function")return Z(J,X,Nu(et),vt);if(et.$$typeof===K)return Z(J,X,wu(J,et),vt);Uu(J,et)}return null}function st(J,X,et,vt,Jt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return J=J.get(et)||null,w(X,J,""+vt,Jt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case z:return J=J.get(vt.key===null?et:vt.key)||null,I(X,J,vt,Jt);case F:return J=J.get(vt.key===null?et:vt.key)||null,j(X,J,vt,Jt);case Mt:return vt=ks(vt),st(J,X,et,vt,Jt)}if(Pt(vt)||ct(vt))return J=J.get(et)||null,lt(X,J,vt,Jt,null);if(typeof vt.then=="function")return st(J,X,et,Nu(vt),Jt);if(vt.$$typeof===K)return st(J,X,et,wu(X,vt),Jt);Uu(X,vt)}return null}function Ht(J,X,et,vt){for(var Jt=null,Pe=null,fe=X,pe=X=0,wn=null;fe!==null&&pe<et.length;pe++){fe.index>pe?(wn=fe,fe=null):wn=fe.sibling;var Fe=Z(J,fe,et[pe],vt);if(Fe===null){fe===null&&(fe=wn);break}e&&fe&&Fe.alternate===null&&n(J,fe),X=h(Fe,X,pe),Pe===null?Jt=Fe:Pe.sibling=Fe,Pe=Fe,fe=wn}if(pe===et.length)return a(J,fe),De&&Ca(J,pe),Jt;if(fe===null){for(;pe<et.length;pe++)fe=_t(J,et[pe],vt),fe!==null&&(X=h(fe,X,pe),Pe===null?Jt=fe:Pe.sibling=fe,Pe=fe);return De&&Ca(J,pe),Jt}for(fe=o(fe);pe<et.length;pe++)wn=st(fe,J,pe,et[pe],vt),wn!==null&&(e&&(Fe=wn.alternate,Fe!==null&&fe.delete(Fe.key===null?pe:Fe.key)),X=h(wn,X,pe),Pe===null?Jt=wn:Pe.sibling=wn,Pe=wn);return e&&fe.forEach(function(Ss){return n(J,Ss)}),De&&Ca(J,pe),Jt}function ie(J,X,et,vt){if(et==null)throw Error(s(151));for(var Jt=null,Pe=null,fe=X,pe=X=0,wn=null,Fe=et.next();fe!==null&&!Fe.done;pe++,Fe=et.next()){fe.index>pe?(wn=fe,fe=null):wn=fe.sibling;var Ss=Z(J,fe,Fe.value,vt);if(Ss===null){fe===null&&(fe=wn);break}e&&fe&&Ss.alternate===null&&n(J,fe),X=h(Ss,X,pe),Pe===null?Jt=Ss:Pe.sibling=Ss,Pe=Ss,fe=wn}if(Fe.done)return a(J,fe),De&&Ca(J,pe),Jt;if(fe===null){for(;!Fe.done;pe++,Fe=et.next())Fe=_t(J,Fe.value,vt),Fe!==null&&(X=h(Fe,X,pe),Pe===null?Jt=Fe:Pe.sibling=Fe,Pe=Fe);return De&&Ca(J,pe),Jt}for(fe=o(fe);!Fe.done;pe++,Fe=et.next())Fe=st(fe,J,pe,Fe.value,vt),Fe!==null&&(e&&(wn=Fe.alternate,wn!==null&&fe.delete(wn.key===null?pe:wn.key)),X=h(Fe,X,pe),Pe===null?Jt=Fe:Pe.sibling=Fe,Pe=Fe);return e&&fe.forEach(function(yE){return n(J,yE)}),De&&Ca(J,pe),Jt}function be(J,X,et,vt){if(typeof et=="object"&&et!==null&&et.type===B&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case z:t:{for(var Jt=et.key;X!==null;){if(X.key===Jt){if(Jt=et.type,Jt===B){if(X.tag===7){a(J,X.sibling),vt=c(X,et.props.children),ns(vt,et),vt.return=J,J=vt;break t}}else if(X.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===Mt&&ks(Jt)===X.type){a(J,X.sibling),vt=c(X,et.props),ns(vt,et),vt.return=J,J=vt;break t}a(J,X);break}else n(J,X);X=X.sibling}et.type===B?(vt=Is(et.props.children,J.mode,vt,et.key),ns(vt,et),vt.return=J,J=vt):(vt=Su(et.type,et.key,et.props,null,J.mode,vt),ns(vt,et),vt.return=J,J=vt)}return x(J);case F:t:{for(Jt=et.key;X!==null;){if(X.key===Jt)if(X.tag===4&&X.stateNode.containerInfo===et.containerInfo&&X.stateNode.implementation===et.implementation){a(J,X.sibling),vt=c(X,et.children||[]),vt.return=J,J=vt;break t}else{a(J,X);break}else n(J,X);X=X.sibling}vt=sh(et,J.mode,vt),vt.return=J,J=vt}return x(J);case Mt:return et=ks(et),be(J,X,et,vt)}if(Pt(et))return Ht(J,X,et,vt);if(ct(et)){if(Jt=ct(et),typeof Jt!="function")throw Error(s(150));return et=Jt.call(et),ie(J,X,et,vt)}if(typeof et.then=="function")return be(J,X,Nu(et),vt);if(et.$$typeof===K)return be(J,X,wu(J,et),vt);Uu(J,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,X!==null&&X.tag===6?(a(J,X.sibling),vt=c(X,et),vt.return=J,J=vt):(a(J,X),vt=ah(et,J.mode,vt),vt.return=J,J=vt),x(J)):a(J,X)}return function(J,X,et,vt){try{el=0;var Jt=be(J,X,et,vt);return Nr=null,Jt}catch(fe){if(fe===Dr||fe===Cu)throw fe;var Pe=ri(29,fe,null,J.mode);return Pe.lanes=vt,Pe.return=J,Pe}finally{}}}var Ys=gg(!0),vg=gg(!1),is=!1;function mh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function as(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ss(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Xe&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=yu(e),tg(e,null,a),n}return xu(e,o,n,a),yu(e)}function nl(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,zo(e,a)}}function vh(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?c=h=x:h=h.next=x,a=a.next}while(a!==null);h===null?c=h=n:h=h.next=n}else c=h=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var _h=!1;function il(){if(_h){var e=Cr;if(e!==null)throw e}}function al(e,n,a,o){_h=!1;var c=e.updateQueue;is=!1;var h=c.firstBaseUpdate,x=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var I=w,j=I.next;I.next=null,x===null?h=j:x.next=j,x=I;var lt=e.alternate;lt!==null&&(lt=lt.updateQueue,w=lt.lastBaseUpdate,w!==x&&(w===null?lt.firstBaseUpdate=j:w.next=j,lt.lastBaseUpdate=I))}if(h!==null){var _t=c.baseState;x=0,lt=j=I=null,w=h;do{var Z=w.lane&-536870913,st=Z!==w.lane;if(st?(Oe&Z)===Z:(o&Z)===Z){Z!==0&&Z===Vs&&(_h=!0),lt!==null&&(lt=lt.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var Ht=e,ie=w;Z=n;var be=a;switch(ie.tag){case 1:if(Ht=ie.payload,typeof Ht=="function"){_t=Ht.call(be,_t,Z);break t}_t=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=ie.payload,Z=typeof Ht=="function"?Ht.call(be,_t,Z):Ht,Z==null)break t;_t=U({},_t,Z);break t;case 2:is=!0}}Z=w.callback,Z!==null&&(e.flags|=64,st&&(e.flags|=8192),st=c.callbacks,st===null?c.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:w.tag,payload:w.payload,callback:w.callback,next:null},lt===null?(j=lt=st,I=_t):lt=lt.next=st,x|=Z;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;st=w,w=st.next,st.next=null,c.lastBaseUpdate=st,c.shared.pending=null}}while(!0);lt===null&&(I=_t),c.baseState=I,c.firstBaseUpdate=j,c.lastBaseUpdate=lt,h===null&&(c.shared.lanes=0),hs|=x,e.lanes=x,e.memoizedState=_t}}function _g(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function xg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)_g(a[e],n)}var rs=Et(null),Lu=Et(0);function yg(e,n){e=za,Tt(Lu,e),Tt(rs,n),za=e|n.baseLanes}function xh(){Tt(Lu,za),Tt(rs,rs.current)}function yh(){za=Lu.current,Rt(rs),Rt(Lu)}var Hn=Et(null),qn=null;function os(e){var n=e.alternate;Tt(Gn,Gn.current&1),Tt(Hn,e),qn===null&&(n===null||rs.current!==null||n.memoizedState!==null)&&(qn=e)}function Sh(e){Tt(Gn,Gn.current),Tt(Hn,e),qn===null&&(qn=e)}function Sg(e){e.tag===22?(Tt(Gn,Gn.current),Tt(Hn,e),qn===null&&(qn=e)):ls()}function ls(){Tt(Gn,Gn.current),Tt(Hn,Hn.current)}function gi(e){Rt(Hn),qn===e&&(qn=null),Rt(Gn)}var Gn=Et(0);function sl(e,n){Tt(Hn,Hn.current),Tt(Gn,n)}function Mh(e){Rt(Gn),Rt(Hn),qn===e&&(qn=null)}function Ou(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||kd(a)||Wd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ua=0,Ee=null,je=null,Tn=null,Pu=!1,Ur=!1,qs=!1,zu=0,rl=0,Lr=null,GM=0;function fn(){throw Error(s(321))}function Eh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!mi(e[a],n[a]))return!1;return!0}function bh(e,n,a,o,c,h){return Ua=h,Ee=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xt.H=e===null||e.memoizedState===null?av:sv,qs=!1,h=a(o,c),qs=!1,Ur&&(h=Eg(n,a,o,c)),Mg(e),h}function Mg(e){xt.H=Xu;var n=je!==null&&je.next!==null;if(Ua=0,Tn=je=Ee=null,Pu=!1,rl=0,Lr=null,n)throw Error(s(300));e===null||An||(e=e.dependencies,e!==null&&Au(e)&&(An=!0))}function Eg(e,n,a,o){Ee=e;var c=0;do{if(Ur&&(Lr=null),rl=0,Ur=!1,25<=c)throw Error(s(301));if(c+=1,Tn=je=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}xt.H=KM,h=n(a,o)}while(Ur);return h}function VM(){var e=xt.H,n=e.useState()[0];return n=typeof n.then=="function"?ol(n):n,e=e.useState()[0],(je!==null?je.memoizedState:null)!==e&&(Ee.flags|=1024),n}function Th(){var e=zu!==0;return zu=0,e}function Ah(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function wh(e){if(Pu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Pu=!1}Ua=0,Tn=je=Ee=null,Ur=!1,rl=zu=0,Lr=null}function $n(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?Ee.memoizedState=Tn=e:Tn=Tn.next=e,Tn}function gn(){if(je===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var n=Tn===null?Ee.memoizedState:Tn.next;if(n!==null)Tn=n,je=e;else{if(e===null)throw Ee.alternate===null?Error(s(467)):Error(s(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},Tn===null?Ee.memoizedState=Tn=e:Tn=Tn.next=e}return Tn}function Iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(e){var n=rl;return rl+=1,Lr===null&&(Lr=[]),e=dg(Lr,e,n),n=Ee,(Tn===null?n.memoizedState:Tn.next)===null&&(n=n.alternate,xt.H=n===null||n.memoizedState===null?av:sv),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ol(e);if(e.$$typeof===ht)return;if(e.$$typeof===K)return Fn(e)}throw Error(s(438,String(e)))}function Rh(e){var n=null,a=Ee.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Ee.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Iu(),Ee.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=de;return n.index++,a}function La(e,n){return typeof n=="function"?n(e):n}function Fu(e){var n=gn();return Ch(n,je,e)}function Ch(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=e.baseQueue,h=o.pending;if(h!==null){if(c!==null){var x=c.next;c.next=h.next,h.next=x}n.baseQueue=c=h,o.pending=null}if(h=e.baseState,c===null)e.memoizedState=h;else{n=c.next;var w=x=null,I=null,j=n,lt=!1;do{var _t=j.lane&-536870913;if(_t!==j.lane?(Oe&_t)===_t:(Ua&_t)===_t){var Z=j.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),_t===Vs&&(lt=!0);else if((Ua&Z)===Z){j=j.next,Z===Vs&&(lt=!0);continue}else _t={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(w=I=_t,x=h):I=I.next=_t,Ee.lanes|=Z,hs|=Z;_t=j.action,qs&&a(h,_t),h=j.hasEagerState?j.eagerState:a(h,_t)}else Z={lane:_t,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(w=I=Z,x=h):I=I.next=Z,Ee.lanes|=_t,hs|=_t;j=j.next}while(j!==null&&j!==n);if(I===null?x=h:I.next=w,!mi(h,e.memoizedState)&&(An=!0,lt&&(a=Cr,a!==null)))throw a;e.memoizedState=h,e.baseState=x,e.baseQueue=I,o.lastRenderedState=h}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Dh(e){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,c=a.pending,h=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do h=e(h,x.action),x=x.next;while(x!==c);mi(h,n.memoizedState)||(An=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function bg(e,n,a){var o=Ee,c=gn(),h=De;if(h){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!mi((je||c).memoizedState,a);if(x&&(c.memoizedState=a,An=!0),c=c.queue,Lh(wg.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||x||Tn!==null&&(Tn.memoizedState.tag&1)!==0,Or(e?9:8,{destroy:void 0},Ag.bind(null,o,c,a,n),null),e){if(o.flags|=2048,tn===null)throw Error(s(349));h||(Ua&127)!==0||Tg(o,n,a)}return a}function Tg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Ee.updateQueue,n===null?(n=Iu(),Ee.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Ag(e,n,a,o){n.value=a,n.getSnapshot=o,Rg(n)&&Cg(e)}function wg(e,n,a){return a(function(){Rg(n)&&Cg(e)})}function Rg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!mi(e,a)}catch{return!0}}function Cg(e){var n=zs(e,2);n!==null&&ci(n,e,2)}function Nh(e){var n=$n();if(typeof e=="function"){var a=e;if(e=a(),qs){Ge(!0);try{a()}finally{Ge(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:e},n}function Dg(e,n,a,o){return e.baseState=a,Ch(e,je,typeof o=="function"?o:La)}function XM(e,n,a,o,c){if(Vu(e))throw Error(s(485));if(e=n.action,e!==null){var h={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){h.listeners.push(x)}};xt.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,Ng(n,h)):(h.next=a.next,n.pending=a.next=h)}}function Ng(e,n){var a=n.action,o=n.payload,c=e.state;if(n.isTransition){var h=xt.T,x={};x.types=h!==null?h.types:null,xt.T=x;try{var w=a(c,o),I=xt.S;I!==null&&I(x,w),Ug(e,n,w)}catch(j){Uh(e,n,j)}finally{h!==null&&x.types!==null&&(h.types=x.types),xt.T=h}}else try{h=a(c,o),Ug(e,n,h)}catch(j){Uh(e,n,j)}}function Ug(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Lg(e,n,o)},function(o){return Uh(e,n,o)}):Lg(e,n,a)}function Lg(e,n,a){n.status="fulfilled",n.value=a,Og(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Ng(e,a)))}function Uh(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Og(n),n=n.next;while(n!==o)}e.action=null}function Og(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Pg(e,n){return n}function zg(e,n){if(De){var a=tn.formState;if(a!==null){t:{var o=Ee;if(De){if(en){e:{for(var c=en,h=Pi;c.nodeType!==8;){if(!h){c=null;break e}if(c=Ii(c.nextSibling),c===null){c=null;break e}}h=c.data,c=h==="F!"||h==="F"?c:null}if(c){en=Ii(c.nextSibling),o=c.data==="F!";break t}}ts(o)}o=!1}o&&(n=a[0])}}return a=$n(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pg,lastRenderedState:n},a.queue=o,a=ev.bind(null,Ee,o),o.dispatch=a,o=Nh(!1),h=Bh.bind(null,Ee,!1,o.queue),o=$n(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,a=XM.bind(null,Ee,c,h,a),c.dispatch=a,o.memoizedState=e,[n,a,!1]}function Ig(e){var n=gn();return Bg(n,je,e)}function Bg(e,n,a){if(n=Ch(e,n,Pg)[0],e=Fu(La)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=ol(n)}catch(x){throw x===Dr?Cu:x}else o=n;n=gn();var c=n.queue,h=c.dispatch;return a!==n.memoizedState&&(Ee.flags|=2048,Or(9,{destroy:void 0},kM.bind(null,c,a),null)),[o,h,e]}function kM(e,n){e.action=n}function Fg(e){var n=gn(),a=je;if(a!==null)return Bg(n,a,e);gn(),n=n.memoizedState,a=gn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Or(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Ee.updateQueue,n===null&&(n=Iu(),Ee.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Hg(){return gn().memoizedState}function Hu(e,n,a,o){var c=$n();Ee.flags|=e,c.memoizedState=Or(1|n,{destroy:void 0},a,o===void 0?null:o)}function Gu(e,n,a,o){var c=gn();o=o===void 0?null:o;var h=c.memoizedState.inst;je!==null&&o!==null&&Eh(o,je.memoizedState.deps)?c.memoizedState=Or(n,h,a,o):(Ee.flags|=e,c.memoizedState=Or(1|n,h,a,o))}function Gg(e,n){Hu(8390656,8,e,n)}function Lh(e,n){Gu(2048,8,e,n)}function WM(e){Ee.flags|=4;var n=Ee.updateQueue;if(n===null)n=Iu(),Ee.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Vg(e){var n=gn().memoizedState;return WM({ref:n,nextImpl:e}),function(){if((Xe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Xg(e,n){return Gu(4,2,e,n)}function kg(e,n){return Gu(4,4,e,n)}function Wg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Yg(e,n,a){a=a!=null?a.concat([e]):null,Gu(4,4,Wg.bind(null,n,e),a)}function Oh(){}function qg(e,n){var a=gn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Eh(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Zg(e,n){var a=gn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Eh(n,o[1]))return o[0];if(o=e(),qs){Ge(!0);try{e()}finally{Ge(!1)}}return a.memoizedState=[o,n],o}function Ph(e,n,a){return a===void 0||(Ua&1073741824)!==0&&(Oe&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=a_(),Ee.lanes|=e,hs|=e,a)}function Kg(e,n,a,o){return mi(a,n)?a:rs.current!==null?(e=Ph(e,a,o),mi(e,n)||(An=!0),e):(Ua&106)===0||(Ua&1073741824)!==0&&(Oe&261930)===0?(An=!0,e.memoizedState=a):(e=a_(),Ee.lanes|=e,hs|=e,n)}function Qg(e,n,a,o,c){var h=Lt.p;Lt.p=h!==0&&8>h?h:8;var x=xt.T,w={};w.types=x!==null?x.types:null,xt.T=w,Bh(e,!1,n,a);try{var I=c(),j=xt.S;if(j!==null&&j(w,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=HM(I,o);ll(e,n,lt,yi(e))}else ll(e,n,o,yi(e))}catch(_t){ll(e,n,{then:function(){},status:"rejected",reason:_t},yi())}finally{Lt.p=h,x!==null&&w.types!==null&&(x.types=w.types),xt.T=x}}function YM(){}function zh(e,n,a,o){if(e.tag!==5)throw Error(s(476));var c=Jg(e).queue;Qg(e,c,n,te,a===null?YM:function(){return jg(e),a(o)})}function Jg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:te},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function jg(e){var n=Jg(e);n.next===null&&(n=e.alternate.memoizedState),ll(e,n.next.queue,{},yi())}function Ih(){return Fn($r)}function $g(){return gn().memoizedState}function tv(){return gn().memoizedState}function qM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=yi();e=as(a);var o=ss(n,e,a);o!==null&&(ci(o,n,a),nl(o,n,a)),n={cache:fh()},e.payload=n;return}n=n.return}}function ZM(e,n,a){var o=yi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Vu(e)?nv(n,a):(a=nh(e,n,a,o),a!==null&&(ci(a,e,o),iv(a,n,o)))}function ev(e,n,a){var o=yi();ll(e,n,a,o)}function ll(e,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Vu(e))nv(n,c);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var x=n.lastRenderedState,w=h(x,a);if(c.hasEagerState=!0,c.eagerState=w,mi(w,x))return xu(e,n,c,0),tn===null&&_u(),!1}catch{}finally{}if(a=nh(e,n,c,o),a!==null)return ci(a,e,o),iv(a,n,o),!0}return!1}function Bh(e,n,a,o){if(o={lane:2,revertLane:Rd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Vu(e)){if(n)throw Error(s(479))}else n=nh(e,a,o,2),n!==null&&ci(n,e,2)}function Vu(e){var n=e.alternate;return e===Ee||n!==null&&n===Ee}function nv(e,n){Ur=Pu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function iv(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,zo(e,a)}}var Xu={readContext:Fn,use:Bu,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},av={readContext:Fn,use:Bu,useCallback:function(e,n){return $n().memoizedState=[e,n===void 0?null:n],e},useContext:Fn,useEffect:Gg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Hu(4194308,4,Wg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Hu(4194308,4,e,n)},useInsertionEffect:function(e,n){Hu(4,2,e,n)},useMemo:function(e,n){var a=$n();n=n===void 0?null:n;var o=e();if(qs){Ge(!0);try{e()}finally{Ge(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=$n();if(a!==void 0){var c=a(n);if(qs){Ge(!0);try{a(n)}finally{Ge(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=ZM.bind(null,Ee,e),[o.memoizedState,e]},useRef:function(e){var n=$n();return e={current:e},n.memoizedState=e},useState:function(e){e=Nh(e);var n=e.queue,a=ev.bind(null,Ee,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Oh,useDeferredValue:function(e,n){var a=$n();return Ph(a,e,n)},useTransition:function(){var e=Nh(!1);return e=Qg.bind(null,Ee,e.queue,!0,!1),$n().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Ee,c=$n();if(De){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(Oe&127)!==0||Tg(o,n,a)}c.memoizedState=a;var h={value:a,getSnapshot:n};return c.queue=h,Gg(wg.bind(null,o,h,e),[e]),o.flags|=2048,Or(9,{destroy:void 0},Ag.bind(null,o,h,a,n),null),a},useId:function(){var e=$n(),n=tn.identifierPrefix;if(De){var a=ra,o=sa;a=(o&~(1<<32-Ae(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=zu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=GM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Ih,useFormState:zg,useActionState:zg,useOptimistic:function(e){var n=$n();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Bh.bind(null,Ee,!0,a),a.dispatch=n,[e,n]},useMemoCache:Rh,useCacheRefresh:function(){return $n().memoizedState=qM.bind(null,Ee)},useEffectEvent:function(e){var n=$n(),a={impl:e};return n.memoizedState=a,function(){if((Xe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},sv={readContext:Fn,use:Bu,useCallback:qg,useContext:Fn,useEffect:Lh,useImperativeHandle:Yg,useInsertionEffect:Xg,useLayoutEffect:kg,useMemo:Zg,useReducer:Fu,useRef:Hg,useState:function(){return Fu(La)},useDebugValue:Oh,useDeferredValue:function(e,n){var a=gn();return Kg(a,je.memoizedState,e,n)},useTransition:function(){var e=Fu(La)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:ol(e),n]},useSyncExternalStore:bg,useId:$g,useHostTransitionStatus:Ih,useFormState:Ig,useActionState:Ig,useOptimistic:function(e,n){var a=gn();return Dg(a,je,e,n)},useMemoCache:Rh,useCacheRefresh:tv,useEffectEvent:Vg},KM={readContext:Fn,use:Bu,useCallback:qg,useContext:Fn,useEffect:Lh,useImperativeHandle:Yg,useInsertionEffect:Xg,useLayoutEffect:kg,useMemo:Zg,useReducer:Dh,useRef:Hg,useState:function(){return Dh(La)},useDebugValue:Oh,useDeferredValue:function(e,n){var a=gn();return je===null?Ph(a,e,n):Kg(a,je.memoizedState,e,n)},useTransition:function(){var e=Dh(La)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:ol(e),n]},useSyncExternalStore:bg,useId:$g,useHostTransitionStatus:Ih,useFormState:Fg,useActionState:Fg,useOptimistic:function(e,n){var a=gn();return je!==null?Dg(a,je,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Rh,useCacheRefresh:tv,useEffectEvent:Vg};function Fh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:U({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Hh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=yi(),c=as(o);c.payload=n,a!=null&&(c.callback=a),n=ss(e,c,o),n!==null&&(ci(n,e,o),nl(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=yi(),c=as(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ss(e,c,o),n!==null&&(ci(n,e,o),nl(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=yi(),o=as(a);o.tag=2,n!=null&&(o.callback=n),n=ss(e,o,a),n!==null&&(ci(n,e,a),nl(n,e,a))}};function rv(e,n,a,o,c,h,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,h,x):n.prototype&&n.prototype.isPureReactComponent?!Zo(a,o)||!Zo(c,h):!0}function ov(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Hh.enqueueReplaceState(n,n.state,null)}function Zs(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=U({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function lv(e){vu(e)}function uv(e){console.error(e)}function cv(e){vu(e)}function ku(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function fv(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Gh(e,n,a){return a=as(a),a.tag=3,a.payload={element:null},a.callback=function(){ku(e,n)},a}function hv(e){return e=as(e),e.tag=3,e}function dv(e,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var h=o.value;e.payload=function(){return c(h)},e.callback=function(){fv(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){fv(n,a,o),typeof c!="function"&&(ds===null?ds=new Set([this]):ds.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function QM(e,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=Hn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return qn===null?fc():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Du?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Td(e,o,c)),!1;case 22:return a.flags|=65536,o===Du?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Td(e,o,c)),!1}throw Error(s(435,a.tag))}return Td(e,o,c),fc(),!1}if(De)return n=Hn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==oh&&(e=Error(s(422),{cause:o}),Jo(Ui(e,a)))):(o!==oh&&(n=Error(s(423),{cause:o}),Jo(Ui(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Ui(o,a),c=Gh(e.stateNode,o,c),vh(e,c),hn!==4&&(hn=2)),!1;var h=Error(s(520),{cause:o});if(h=Ui(h,a),gl===null?gl=[h]:gl.push(h),hn!==4&&(hn=2),n===null)return!0;o=Ui(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Gh(a.stateNode,o,e),vh(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(ds===null||!ds.has(h))))return a.flags|=65536,c&=-c,a.lanes|=c,c=hv(c),dv(c,e,a,o),vh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Vh=Error(s(461)),An=!1;function Dn(e,n,a,o){n.child=e===null?vg(n,null,a,o):Ys(n,e.child,a,o)}function pv(e,n,a,o,c){a=a.render;var h=n.ref;if("ref"in o){var x={};for(var w in o)w!=="ref"&&(x[w]=o[w])}else x=o;return Gs(n),o=bh(e,n,a,x,h,c),w=Th(),e!==null&&!An?(Ah(e,n,c),Oa(e,n,c)):(De&&w&&Eu(n),n.flags|=1,Dn(e,n,o,c),n.child)}function mv(e,n,a,o,c){if(e===null){var h=a.type;return typeof h=="function"&&!ih(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,gv(e,n,h,o,c)):(e=Su(a.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!Qh(e,c)){var x=h.memoizedProps;if(a=a.compare,a=a!==null?a:Zo,a(x,o)&&e.ref===n.ref)return Oa(e,n,c)}return n.flags|=1,e=Ra(h,o),e.ref=n.ref,e.return=n,n.child=e}function gv(e,n,a,o,c){if(e!==null){var h=e.memoizedProps;if(Zo(h,o)&&e.ref===n.ref)if(An=!1,n.pendingProps=o=h,Qh(e,c))(e.flags&131072)!==0&&(An=!0);else return n.lanes=e.lanes,Oa(e,n,c)}return Xh(e,n,a,o,c)}function vv(e,n,a,o){var c=o.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~h}else o=0,n.child=null;return _v(e,n,h,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ru(n,h!==null?h.cachePool:null),h!==null?yg(n,h):xh(),Sg(n);else return o=n.lanes=536870912,_v(e,n,h!==null?h.baseLanes|a:a,a,o)}else h!==null?(Ru(n,h.cachePool),yg(n,h),ls(),n.memoizedState=null):(e!==null&&Ru(n,null),xh(),ls());return Dn(e,n,c,a),n.child}function ul(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _v(e,n,a,o,c){var h=dh();return h=h===null?null:{parent:bn._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},e!==null&&Ru(n,null),xh(),Sg(n),e!==null&&Hs(e,n,o,!0),n.childLanes=c,null}function Wu(e,n){return n=Yu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function xv(e,n,a){return Ys(n,e.child,null,a),e=Wu(n,n.pendingProps),e.flags|=2,gi(n),n.memoizedState=null,e}function JM(e,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(De){if(o.mode==="hidden")return e=Wu(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ul(null,e);if(Sh(n),(e=en)?(e=W_(e,Pi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ja!==null?{id:sa,overflow:ra}:null,retryLane:536870912,hydrationErrors:null},a=ng(e),a.return=n,n.child=a,Pn=n,en=null)):e=null,e===null)throw ts(n);return n.lanes=536870912,null}return Wu(n,o)}var h=e.memoizedState;if(h!==null){var x=h.dehydrated;if(Sh(n),c)if(n.flags&256)n.flags&=-257,n=xv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(An||Hs(e,n,a,!1),c=(a&e.childLanes)!==0,An||c){if(rs.current===null){if(o=tn,o!==null&&(x=Io(o,a),x!==0&&x!==h.retryLane))throw h.retryLane=x,zs(e,x),ci(o,e,x),Vh;fc()}n=xv(e,n,a)}else e=h.treeContext,en=Ii(x.nextSibling),Pn=n,De=!0,$a=null,Pi=!1,e!==null&&sg(n,e),n=Wu(n,o),n.flags|=134221824;return n}return e=Ra(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Pr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Xh(e,n,a,o,c){return Gs(n),a=bh(e,n,a,o,void 0,c),o=Th(),e!==null&&!An?(Ah(e,n,c),Oa(e,n,c)):(De&&o&&Eu(n),n.flags|=1,Dn(e,n,a,c),n.child)}function yv(e,n,a,o,c,h){return Gs(n),n.updateQueue=null,a=Eg(n,o,a,c),Mg(e),o=Th(),e!==null&&!An?(Ah(e,n,h),Oa(e,n,h)):(De&&o&&Eu(n),n.flags|=1,Dn(e,n,a,h),n.child)}function Sv(e,n,a,o,c){if(Gs(n),n.stateNode===null){var h=Tr,x=a.contextType;typeof x=="object"&&x!==null&&(h=Fn(x)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Hh,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},mh(n),x=a.contextType,h.context=typeof x=="object"&&x!==null?Fn(x):Tr,h.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Fh(n,a,x,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(x=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),x!==h.state&&Hh.enqueueReplaceState(h,h.state,null),al(n,o,h,c),il(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){h=n.stateNode;var w=n.memoizedProps,I=Zs(a,w);h.props=I;var j=h.context,lt=a.contextType;x=Tr,typeof lt=="object"&&lt!==null&&(x=Fn(lt));var _t=a.getDerivedStateFromProps;lt=typeof _t=="function"||typeof h.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,lt||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w||j!==x)&&ov(n,h,o,x),is=!1;var Z=n.memoizedState;h.state=Z,al(n,o,h,c),il(),j=n.memoizedState,w||Z!==j||is?(typeof _t=="function"&&(Fh(n,a,_t,o),j=n.memoizedState),(I=is||rv(n,a,I,o,Z,j,x))?(lt||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=j),h.props=o,h.state=j,h.context=x,o=I):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,gh(e,n),x=n.memoizedProps,lt=Zs(a,x),h.props=lt,_t=n.pendingProps,Z=h.context,j=a.contextType,I=Tr,typeof j=="object"&&j!==null&&(I=Fn(j)),w=a.getDerivedStateFromProps,(j=typeof w=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(x!==_t||Z!==I)&&ov(n,h,o,I),is=!1,Z=n.memoizedState,h.state=Z,al(n,o,h,c),il();var st=n.memoizedState;x!==_t||Z!==st||is||e!==null&&e.dependencies!==null&&Au(e.dependencies)?(typeof w=="function"&&(Fh(n,a,w,o),st=n.memoizedState),(lt=is||rv(n,a,lt,o,Z,st,I)||e!==null&&e.dependencies!==null&&Au(e.dependencies))?(j||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,st,I),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,st,I)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=st),h.props=o,h.state=st,h.context=I,o=lt):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),o=!1)}return h=o,Pr(e,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&o?(n.child=Ys(n,e.child,null,c),n.child=Ys(n,null,a,c)):Dn(e,n,a,c),n.memoizedState=h.state,e=n.child):e=Oa(e,n,c),e}function Mv(e,n,a,o){return Bs(),n.flags|=256,Dn(e,n,a,o),n.child}var kh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wh(e){return{baseLanes:e,cachePool:fg()}}function Yh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=xi),e}function Ev(e,n,a){var o=n.pendingProps,c=!1,h=(n.flags&128)!==0,x;if((x=h)||(x=e!==null&&e.memoizedState===null?!1:(Gn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(De){if(c?os(n):ls(),(e=en)?(e=W_(e,Pi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ja!==null?{id:sa,overflow:ra}:null,retryLane:536870912,hydrationErrors:null},a=ng(e),a.return=n,n.child=a,Pn=n,en=null)):e=null,e===null)throw ts(n);return Wd(e)?n.lanes=32:n.lanes=536870912,null}return h=o.children,o=o.fallback,c?(ls(),c=n.mode,h=Yu({mode:"hidden",children:h},c),o=Is(o,c,a,null),h.return=n,o.return=n,h.sibling=o,n.child=h,o=n.child,o.memoizedState=Wh(a),o.childLanes=Yh(e,x,a),n.memoizedState=kh,ul(null,o)):(os(n),qh(n,h))}var w=e.memoizedState;if(w!==null){var I=w.dehydrated;if(I!==null)return jM(e,n,h,x,o,I,w,a)}return c?(ls(),c=o.fallback,h=n.mode,w=e.child,I=w.sibling,o=Ra(w,{mode:"hidden",children:o.children}),o.subtreeFlags=w.subtreeFlags&1206910976,I!==null?c=Ra(I,c):(c=Is(c,h,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,ul(null,o),o=n.child,c=e.child.memoizedState,c===null?c=Wh(a):(h=c.cachePool,h!==null?(w=bn._currentValue,h=h.parent!==w?{parent:w,pool:w}:h):h=fg(),c={baseLanes:c.baseLanes|a,cachePool:h}),o.memoizedState=c,o.childLanes=Yh(e,x,a),n.memoizedState=kh,ul(e.child,o)):(os(n),a=e.child,e=a.sibling,a=Ra(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function qh(e,n){return n=Yu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Yu(e,n){return e=ri(22,e,null,n),e.lanes=0,e}function qu(e,n,a){return Ys(n,e.child,null,a),e=qh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function jM(e,n,a,o,c,h,x,w){if(a)return n.flags&256?(os(n),n.flags&=-257,qu(e,n,w)):n.memoizedState!==null?(ls(),n.child=e.child,n.flags|=128,null):(ls(),h=c.fallback,x=n.mode,c=Yu({mode:"visible",children:c.children},x),h=Is(h,x,w,null),h.flags|=2,c.return=n,h.return=n,c.sibling=h,n.child=c,Ys(n,e.child,null,w),c=n.child,c.memoizedState=Wh(w),c.childLanes=Yh(e,o,w),n.memoizedState=kh,ul(null,c));if(os(n),Wd(h)){if(o=h.nextSibling&&h.nextSibling.dataset,o)var I=o.dgst;return o=I,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,Jo({value:c,source:null,stack:null})),qu(e,n,w)}if(An||Hs(e,n,w,!1),o=(w&e.childLanes)!==0,An||o){if(rs.current!==null)return qu(e,n,w);if(o=tn,o!==null&&(c=Io(o,w),c!==0&&c!==x.retryLane))throw x.retryLane=c,zs(e,c),ci(o,e,c),Vh;return kd(h)||fc(),qu(e,n,w)}return kd(h)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,en=Ii(h.nextSibling),Pn=n,De=!0,$a=null,Pi=!1,e!==null&&sg(n,e),n=qh(n,c.children),n.flags|=134221824,n)}function bv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Tu(e.return,n,a)}function Tv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Ou(a)===null&&(n=e),e=e.sibling}return n}function Zu(e,n,a,o,c,h){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:h}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=h)}function Zh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Kh(e,n,a){var o=n.pendingProps,c=o.revealOrder,h=o.tail;o=o.children;var x=Gn.current;if(n.flags&128)return sl(n,x),null;var w=(x&2)!==0;if(w?(x=x&1|2,n.flags|=128):x&=1,sl(n,x),c==="backwards"&&e!==null?(Zh(e),Dn(e,n,o,a),Zh(e)):Dn(e,n,o,a),o=De?Qo:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bv(e,a,n);else if(e.tag===19)bv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Tv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Zh(n)),Zu(n,!0,c,null,h,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Ou(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Zu(n,!0,a,null,h,o);break;case"together":Zu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Tv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Zu(n,!1,c,a,h,o)}return n.child}function Av(e,n,a){var o=n.pendingProps;return es(n,n.type,o.value),Dn(e,n,o.children,a),n.child}function Oa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),hs|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ra(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ra(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Qh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Au(e)))}function $M(e,n,a){switch(n.tag){case 3:V(n,n.stateNode.containerInfo),es(n,bn,e.memoizedState.cache),Bs();break;case 27:case 5:_e(n);break;case 4:V(n,n.stateNode.containerInfo);break;case 10:es(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Sh(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return os(n),n.flags|=128,null;o=Hs(e,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?Ev(e,n,a):(os(n),e=Oa(e,n,a),e!==null?e.sibling:null)}os(n);break;case 19:if(n.flags&128)return Kh(e,n,a);if(c=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Hs(e,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return Kh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),sl(n,Gn.current),o)break;return null;case 22:return n.lanes=0,vv(e,n,a,n.pendingProps);case 24:es(n,bn,e.memoizedState.cache)}return Oa(e,n,a)}function wv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)An=!0;else{if(!Qh(e,a)&&(n.flags&128)===0)return An=!1,$M(e,n,a);An=(e.flags&131072)!==0}else An=!1,De&&(n.flags&1048576)!==0&&ag(n,Qo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=ks(n.elementType),n.type=e,typeof e=="function")ih(e)?(o=Zs(e,o),n.tag=1,n=Sv(null,n,e,o,a)):(n.tag=0,n=Xh(null,n,e,o,a));else{if(e!=null){var c=e.$$typeof;if(c===W){n.tag=11,n=pv(null,n,e,o,a);break t}else if(c===mt){n.tag=14,n=mv(null,n,e,o,a);break t}else if(c===K){n.tag=10,n.type=e,n=Av(null,n,a);break t}}throw n=Nt(e)||e,Error(s(306,n,""))}}return n;case 0:return Xh(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=Zs(o,n.pendingProps),Sv(e,n,o,c,a);case 3:t:{if(V(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var h=n.memoizedState;c=h.element,gh(e,n),al(n,o,null,a);var x=n.memoizedState;if(o=x.cache,es(n,bn,o),o!==h.cache&&ch(n,[bn],a,!0),il(),o=x.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=Mv(e,n,o,a);break t}else if(o!==c){c=Ui(Error(s(424)),n),Jo(c),n=Mv(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Ii(e.firstChild),Pn=n,De=!0,$a=null,Pi=!0,a=vg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Bs(),o===c){n=Oa(e,n,a);break t}Dn(e,n,o,a)}n=n.child}return n;case 26:return Pr(e,n),e===null?(a=j_(n.type,null,n.pendingProps,null))?n.memoizedState=a:De||(n.stateNode=N_(n.type,n.pendingProps,ue.current,n)):n.memoizedState=j_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return _e(n),e===null&&De&&(o=n.stateNode=Z_(n.type,n.pendingProps,ue.current),Pn=n,Pi=!0,c=en,gs(n.type)?(Yd=c,en=Ii(o.firstChild)):en=c),Dn(e,n,n.pendingProps.children,a),Pr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&De&&((c=o=en)&&(o=q1(o,n.type,n.pendingProps,Pi),o!==null?(n.stateNode=o,Pn=n,en=Ii(o.firstChild),Pi=!1,c=!0):c=!1),c||ts(n)),_e(n),c=n.type,h=n.pendingProps,x=e!==null?e.memoizedProps:null,o=h.children,Id(c,h)?o=null:x!==null&&Id(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=bh(e,n,VM,null,null,a),$r._currentValue=c),Pr(e,n),Dn(e,n,o,a),n.child;case 6:return e===null&&De&&((e=a=en)&&(a=Z1(a,n.pendingProps,Pi),a!==null?(n.stateNode=a,Pn=n,en=null,e=!0):e=!1),e||ts(n)),null;case 13:return Ev(e,n,a);case 4:return V(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Ys(n,null,o,a):Dn(e,n,o,a),n.child;case 11:return pv(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Pr(e,n),Dn(e,n,o,a),n.child;case 8:return Dn(e,n,n.pendingProps.children,a),n.child;case 12:return Dn(e,n,n.pendingProps.children,a),n.child;case 10:return Av(e,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,Gs(n),c=Fn(c),o=o(c),n.flags|=1,Dn(e,n,o,a),n.child;case 14:return mv(e,n,n.type,n.pendingProps,a);case 15:return gv(e,n,n.type,n.pendingProps,a);case 19:return Kh(e,n,a);case 31:return JM(e,n,a);case 22:return vv(e,n,a,n.pendingProps);case 24:return Gs(n),o=Fn(bn),e===null?(c=dh(),c===null&&(c=tn,h=fh(),c.pooledCache=h,h.refCount++,h!==null&&(c.pooledCacheLanes|=a),c=h),n.memoizedState={parent:o,cache:c},mh(n),es(n,bn,c)):((e.lanes&a)!==0&&(gh(e,n),al(n,null,null,a),il()),c=e.memoizedState,h=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),es(n,bn,o)):(o=h.cache,es(n,bn,o),o!==c.cache&&ch(n,[bn],a,!0))),Dn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:De&&Eu(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:Pr(e,n),Dn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Pa(e){e.flags|=4}function Jh(e,n,a,o,c){var h;if((h=(e.mode&32)!==0)&&(h=a===null?nx(n,o):nx(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),h){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(l_())e.flags|=8192;else throw Ws=Du,ph}else e.flags&=-16777217}function Rv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ix(n))if(l_())e.flags|=8192;else throw Ws=Du,ph}function Ku(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Po():536870912,e.lanes|=n,Hr|=n)}function cl(e,n){if(!De)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function nn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function t1(e,n,a){var o=n.pendingProps;switch(rh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Na(bn),Ce(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Rr(n)?Pa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,lh())),nn(n),null;case 26:var c=n.type,h=n.memoizedState;return e===null?(Pa(n),h!==null?(nn(n),Rv(n,h)):(nn(n),Jh(n,c,null,o,a))):h?h!==e.memoizedState?(Pa(n),nn(n),Rv(n,h)):(nn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Pa(n),nn(n),Jh(n,c,e,o,a)),null;case 27:if(P(n),a=ue.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Pa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}e=ee.current,Rr(n)?rg(n):(e=Z_(c,o,a),n.stateNode=e,Pa(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(P(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Pa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}if(h=ee.current,Rr(n))rg(n);else{var x=Sl(ue.current);switch(h){case 1:h=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:h=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":h=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":h=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":h=x.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}h[Y]=n,h[rt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)h.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=h;t:switch(Xn(h,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Pa(n)}}return nn(n),n.subtreeFlags&=-33554433,Jh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Pa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=ue.current,Rr(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,c=Pn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[Y]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||w_(e.nodeValue,a)),e||ts(n,!0)}else e=Sl(e).createTextNode(o),e[Y]=n,n.stateNode=e}return nn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Rr(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Y]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),e=!1}else a=lh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(gi(n),n):(gi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return nn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Rr(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Y]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),c=!1}else c=lh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(gi(n),n):(gi(n),null)}return gi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==c&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ku(n,n.updateQueue),nn(n),null);case 4:return Ce(),e===null&&Ud(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return Na(n.type),nn(n),null;case 19:if(Mh(n),o=n.memoizedState,o===null)return nn(n),null;if(c=(n.flags&128)!==0,h=o.rendering,h===null)if(c)cl(o,!1);else{if(hn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=Ou(e),h!==null){for(n.flags|=128,cl(o,!1),e=h.updateQueue,n.updateQueue=e,Ku(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)eg(a,e),a=a.sibling;return sl(n,Gn.current&1|2),De&&Ca(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&Kt()>oc&&(n.flags|=128,c=!0,cl(o,!1),n.lanes=4194304)}else{if(!c)if(e=Ou(h),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Ku(n,e),cl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!h.alternate&&!De)return nn(n),null}else 2*Kt()-o.renderingStartTime>oc&&a!==536870912&&(n.flags|=128,c=!0,cl(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(e=o.last,e!==null?e.sibling=h:n.child=h,o.last=h)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Kt(),e.sibling=null,h=Gn.current,h=c?h&1|2:h&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||De?sl(n,h):(a=h,Tt(Hn,n),Tt(Gn,a),qn===null&&(qn=n)),De&&Ca(n,o.treeForkCount),e}return nn(n),null;case 22:case 23:return gi(n),yh(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&Ku(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Rt(Xs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Na(bn),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(s(156,n.tag))}function e1(e,n){switch(rh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Na(bn),Ce(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return P(n),null;case 31:if(n.memoizedState!==null){if(gi(n),n.alternate===null)throw Error(s(340));Bs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(gi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Bs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Mh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Ce(),null;case 10:return Na(n.type),null;case 22:case 23:return gi(n),yh(),e!==null&&Rt(Xs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Na(bn),null;case 25:return null;default:return null}}function Cv(e,n){switch(rh(n),n.tag){case 3:Na(bn),Ce();break;case 26:case 27:case 5:P(n);break;case 4:Ce();break;case 31:n.memoizedState!==null&&gi(n);break;case 13:gi(n);break;case 19:Mh(n);break;case 10:Na(n.type);break;case 22:case 23:gi(n),yh(),e!==null&&Rt(Xs);break;case 24:Na(bn)}}function fl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&e)===e){o=void 0;var h=a.create,x=a.inst;o=h(),x.destroy=o}a=a.next}while(a!==c)}}catch(w){qe(n,n.return,w)}}function us(e,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var h=c.next;o=h;do{if((o.tag&e)===e){var x=o.inst,w=x.destroy;if(w!==void 0){x.destroy=void 0,c=n;var I=a,j=w;try{j()}catch(lt){qe(c,I,lt)}}}o=o.next}while(o!==h)}}catch(lt){qe(n,n.return,lt)}}function Dv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{xg(n,a)}catch(o){qe(e,e.return,o)}}}function Nv(e,n,a){a.props=Zs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){qe(e,n,o)}}function oa(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,h=Aa(e.memoizedProps,c);(c.ref===null||c.ref.name!==h)&&(c.ref=B_(h)),o=c.ref;break;case 7:if(e.stateNode===null){var x=new Si(e);g(e.child,!1,W1,x,void 0,void 0),e.stateNode=x}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(w){qe(e,n,w)}}function Vn(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){qe(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){qe(e,n,c)}else a.current=null}function Qu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)k_(e.stateNode,n[a])}function Uv(e){for(var n=e.return;n!==null&&($h(n)&&k_(e.stateNode,n.stateNode),!jh(n));)n=n.return}function hl(e){for(var n=e.return;n!==null&&($h(n)&&Y1(e.stateNode,n.stateNode),!jh(n));)n=n.return}function jh(e){return e.tag===5||e.tag===3||e.tag===27}function $h(e){return e&&e.tag===7&&e.stateNode!==null}function td(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){qe(e,e.return,c)}}function ed(e,n,a){try{var o=e.stateNode;w1(o,e.type,a,n),o[rt]=n}catch(c){qe(e,e.return,c)}}function Lv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&gs(e.type)||e.tag===4}function nd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Lv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&gs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function id(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=aa)),Qu(e,o),oe=!0;else if(c!==4&&(c===27&&(Qu(e,o),o=null,gs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(id(e,n,a,o),e=e.sibling;e!==null;)id(e,n,a,o),e=e.sibling}function Ju(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Qu(e,o),oe=!0;else if(c!==4&&(c===27&&(Qu(e,o),o=null,gs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Ju(e,n,a,o),e=e.sibling;e!==null;)Ju(e,n,a,o),e=e.sibling}function Ov(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Xn(n,o,a),n[Y]=e,n[rt]=a}catch(h){qe(e,e.return,h)}}var ju=!1,vi=null;function Pv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ju=!0)}var la=null;function zv(){var e=la;return la=null,e}var oi=0;function zr(e,n,a,o,c){return oi=0,Iv(e.child,n,a,o,c)}function Iv(e,n,a,o,c){for(var h=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(o!==null){var w=Hd(x);o.push(w),w.view&&(h=!0)}else h||Hd(x).view&&(h=!0);ju=!0,z_(x,oi===0?n:n+"_"+oi,a),oi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Iv(e.child,n,a,o,c)&&(h=!0));e=e.sibling}return h}function ua(e,n){for(;e!==null;)e.tag===5?I_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ua(e.child,n)),e=e.sibling}function $u(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&($u(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=wa(n.default,n.share),n!=="none"&&(zr(e,a,n,null,!1)||ua(e.child,!1))}e=e.sibling}}function ad(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,c=Aa(o,a),h=wa(o.default,a.paired?o.share:o.enter);h!=="none"?zr(e,c,h,null,!1)?($u(e),a.paired||n||kr(e,o.onEnter)):ua(e.child,!1):$u(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ad(e,n),e=e.sibling;else $u(e)}function sd(e){if(vi!==null&&vi.size!==0){var n=vi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var h=wa(a.default,a.share);if(h!=="none"&&(zr(e,o,h,null,!1)?(h=e.stateNode,c.paired=h,h.paired=c,kr(e,a.onShare)):ua(e.child,!1)),n.delete(o),n.size===0)break}}}sd(e)}e=e.sibling}}}function rd(e){if(e.tag===30){var n=e.memoizedProps,a=Aa(n,e.stateNode),o=vi!==null?vi.get(a):void 0,c=wa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(zr(e,a,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,vi.delete(a),kr(e,n.onShare)):kr(e,n.onExit):ua(e.child,!1)),vi!==null&&sd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rd(e),e=e.sibling;else vi!==null&&sd(e)}function Bv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Aa(n,e.stateNode);n=wa(n.default,n.update),e.flags&=-5,n!=="none"&&zr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Bv(e);e=e.sibling}}function od(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ua(e.child,!1))}od(e)}e=e.sibling}}function tc(e){if(e.tag===30)e.stateNode.paired=null,ua(e.child,!1),od(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)tc(e),e=e.sibling;else od(e)}function Fv(e){for(e=e.child;e!==null;)e.tag===30?ua(e.child,!1):(e.subtreeFlags&33554432)!==0&&Fv(e),e=e.sibling}function ld(e,n,a,o,c,h,x){for(var w=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(h!==null&&oi<h.length){var j=h[oi],lt=Hd(I);(j.view||lt.view)&&(w=!0);var _t;if(_t=(e.flags&4)===0)if(lt.clip)_t=!0;else{_t=j.rect;var Z=lt.rect;_t=_t.y!==Z.y||_t.x!==Z.x||_t.height!==Z.height||_t.width!==Z.width}_t&&(e.flags|=4),lt.abs?lt=!j.abs:(j=j.rect,lt=lt.rect,lt=j.height!==lt.height||j.width!==lt.width),lt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&z_(I,oi===0?a:a+"_"+oi,c),w&&(e.flags&4)!==0||(la===null&&(la=[]),la.push(I,oi===0?o:o+"_"+oi,n.memoizedProps)),oi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:ld(e,n.child,a,o,c,h,x)&&(w=!0));n=n.sibling}return w}function Hv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,c=Aa(a,o),h=wa(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,o=e;var w=e.child;oi=0,c=ld(o,w,c,c,h,x,!1),(e.flags&4)!==0&&c&&kr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Hv(e);e=e.sibling}}var zn=!1,We=!1,ca=!1,ud=!1,Gv=typeof WeakSet=="function"?WeakSet:Set,In=null,fa=!1,dl=!1,ec=!1,cd=!1;function n1(e,n,a){if(e=e.containerInfo,Pd=to,e=W0(e),Qf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var w=0,I=-1,j=-1,lt=0,_t=0,Z=e,st=null;e:for(;;){for(var Ht;Z!==o||h!==0&&Z.nodeType!==3||(I=w+h),Z!==x||c!==0&&Z.nodeType!==3||(j=w+c),Z.nodeType===3&&(w+=Z.nodeValue.length),(Ht=Z.firstChild)!==null;)st=Z,Z=Ht;for(;;){if(Z===e)break e;if(st===o&&++lt===h&&(I=w),st===x&&++_t===c&&(j=w),(Ht=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=Ht}o=I===-1||j===-1?null:{start:I,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(zd={focusedElem:e,selectionRange:o},to=!1,a=(a&335544064)===a,In=n,n=a?9270:1024;In!==null;){if(e=In,a&&(o=e.deletions,o!==null))for(h=0;h<o.length;h++)a&&rd(o[h]);if(e.alternate===null&&(e.flags&2)!==0)a&&Pv(e),nc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&rd(o),nc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Pv(e),nc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,In=o):(a&&Bv(e),nc(a))}}vi=null}function nc(e){for(;In!==null;){var n=In,a=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var h=n.stateNode;try{var x=Zs(n.type,c);a=h.getSnapshotBeforeUpdate(x,o),h.__reactInternalSnapshotBeforeUpdate=a}catch(w){qe(n,n.return,w)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Xd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Xd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Aa(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=wa(c.default,c.update),c!=="none"&&zr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,In=o;break}In=n.return}}function Vv(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ha(e,a),o&4&&fl(5,a);break;case 1:if(ha(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){qe(a,a.return,x)}else{var c=Zs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){qe(a,a.return,x)}}o&64&&Dv(a),o&512&&oa(a,a.return);break;case 3:if(ha(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{xg(e,n)}catch(x){qe(a,a.return,x)}}break;case 27:n===null&&o&4&&Ov(a);case 26:case 5:ha(e,a),n===null&&o&4&&td(a),o&512&&oa(a,a.return);break;case 12:ha(e,a);break;case 31:ha(e,a),o&4&&Yv(e,a);break;case 13:ha(e,a),o&4&&qv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=p1.bind(null,a),K1(e,a))));break;case 22:if(o=a.memoizedState!==null||zn,!o){var h=n!==null&&n.memoizedState!==null||We;n=zn,c=We,zn=o,(We=h)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),qi(e,a,o)):ha(e,a),zn=n,We=c}break;case 30:ha(e,a),o&512&&oa(a,a.return);break;case 7:o&512&&oa(a,a.return);default:ha(e,a)}}function fd(e,n){for(e=e.child;e!==null;)Xv(e,n),e=e.sibling}function Xv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,h=e.memoizedProps.style,x=h!=null&&h.hasOwnProperty("display")?h.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(I){qe(e,e.return,I)}hd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,oe=!0}catch(I){qe(e,e.return,I)}break;case 18:try{var w=e.stateNode;n?P_(w,!0):P_(e.stateNode,!1)}catch(I){qe(e,e.return,I)}break;case 22:case 23:e.memoizedState===null&&fd(e,n);break;default:fd(e,n)}}function hd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:Xv(a,o);break t;case 22:a.memoizedState===null&&hd(a,o);break t;default:hd(a,o)}}e=e.sibling}}function kv(e){var n=e.alternate;n!==null&&(e.alternate=null,kv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ge(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var rn=null,li=!1;function Wi(e,n,a){for(a=a.child;a!==null;)Wv(e,n,a),a=a.sibling}function Wv(e,n,a){if(kt&&typeof kt.onCommitFiberUnmount=="function")try{kt.onCommitFiberUnmount(ne,a)}catch{}switch(a.tag){case 26:We||Vn(a,n),Wi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!We&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:We||Vn(a,n),hl(a);var o=rn,c=li;gs(a.type)&&(rn=a.stateNode,li=!1),Wi(e,n,a),K_(a.stateNode,a.type,a.memoizedProps),rn=o,li=c;break;case 5:We||Vn(a,n),hl(a);case 6:if(a.tag===6&&hl(a),o=rn,c=li,rn=null,Wi(e,n,a),rn=o,li=c,rn!==null)if(li)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),oe=!0}catch(h){qe(a,n,h)}else try{rn.removeChild(a.stateNode),oe=!0}catch(h){qe(a,n,h)}break;case 18:rn!==null&&(li?(e=rn,O_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),eo(e)):O_(rn,a.stateNode));break;case 4:o=rn,c=li,rn=a.stateNode.containerInfo,li=!0,Wi(e,n,a),rn=o,li=c;break;case 0:case 11:case 14:case 15:us(2,a,n),We||us(4,a,n),Wi(e,n,a);break;case 1:We||(Vn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Nv(a,n,o)),Wi(e,n,a);break;case 21:Wi(e,n,a);break;case 22:We=(o=We)||a.memoizedState!==null,Wi(e,n,a),We=o;break;case 30:Vn(a,n),Wi(e,n,a);break;case 7:We||Vn(a,n),Wi(e,n,a);break;default:Wi(e,n,a)}}function Yv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{eo(e)}catch(a){qe(n,n.return,a)}}}function qv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{eo(e)}catch(a){qe(n,n.return,a)}}function i1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Gv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Gv),n;default:throw Error(s(435,e.tag))}}function ic(e,n){var a=i1(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=m1.bind(null,e,o);o.then(c,c)}})}function ti(e,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c],x=e,w=n,I=w;t:for(;I!==null;){switch(I.tag){case 27:if(gs(I.type)){rn=I.stateNode,li=!1;break t}break;case 5:rn=I.stateNode,li=!1;break t;case 3:case 4:rn=I.stateNode.containerInfo,li=!0;break t}I=I.return}if(rn===null)throw Error(s(160));Wv(x,w,h),rn=null,li=!1,x=h.alternate,x!==null&&(x.return=null),h.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Zv(n,e,a),n=n.sibling}var Yi=null;function Zv(e,n,a){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var h=0;h<o.length;h++){var x=o[h];x.ref.impl=x.nextImpl}ti(n,e,a),ei(e),c&4&&(us(3,e,e.return),fl(3,e),us(5,e,e.return));break;case 1:ti(n,e,a),ei(e),c&512&&(We||o===null||Vn(o,o.return)),c&64&&zn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(h=Yi,ti(n,e,a),ei(e),c&512&&(We||o===null||Vn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(zn)e.stateNode=N_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=h.ownerDocument||h;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[$t]||o[Y]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Xn(o,n,a),o[Y]=e,Te(o),n=o;break t;case"link":if(h=ex("link","href",c).get(n+(a.href||""))){for(x=0;x<h.length;x++)if(o=h[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){h.splice(x,1);break e}}o=c.createElement(n),Xn(o,n,a),c.head.appendChild(o);break;case"meta":if(h=ex("meta","content",c).get(n+(a.content||""))){for(x=0;x<h.length;x++)if(o=h[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){h.splice(x,1);break e}}o=c.createElement(n),Xn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[Y]=e,Te(o),n=o}e.stateNode=n}else zn||Qd(h,e.type,e.stateNode);else e.stateNode=tx(h,a,e.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||We||n.parentNode.removeChild(n)):c.count--,a===null?zn||Qd(h,e.type,e.stateNode):tx(h,a,e.memoizedProps)):a===null&&e.stateNode!==null&&ed(e,e.memoizedProps,o.memoizedProps);break;case 27:ti(n,e,a),ei(e),c&512&&(We||o===null||Vn(o,o.return)),o!==null&&c&4&&ed(e,e.memoizedProps,o.memoizedProps);break;case 5:if(h=ca,ca=!1,ti(n,e,a),ca=h,ei(e),c&512&&(We||o===null||Vn(o,o.return)),e.flags&32){n=e.stateNode;try{_r(n,""),oe=!0}catch(lt){qe(e,e.return,lt)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,ed(e,n,o!==null?o.memoizedProps:n)),c&1024&&(ud=!0);break;case 6:if(ti(n,e,a),ei(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,oe=!0}catch(lt){qe(e,e.return,lt)}}break;case 3:if(oe=!1,_c=null,h=Yi,Yi=Ml(n.containerInfo),ti(n,e,a),Yi=h,ei(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{eo(n.containerInfo)}catch(lt){qe(e,e.return,lt)}ud&&(ud=!1,Kv(e)),oe=!1;break;case 4:c=ca,ca=zn,o=sn(),h=Yi,Yi=Ml(e.stateNode.containerInfo),ti(n,e,a),ei(e),Yi=h,oe&&dl&&(ec=!0),oe=o,ca=c;break;case 12:ti(n,e,a),ei(e);break;case 31:ti(n,e,a),ei(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 13:ti(n,e,a),ei(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(rc=Kt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 22:h=e.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var w=zn,I=We,j=ca;zn=w||h,ca=j||h,We=I||x,ti(n,e,a),We=I,ca=j,zn=w,ei(e),c&8192&&(n=e.stateNode,n._visibility=h?n._visibility&-2:n._visibility|1,!h||o===null||x||zn||We||(n=x||We,a=zn,o=We,zn=h||zn,We=n,cs(e,2),zn=a,We=o),!h&&ca||fd(e,h)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ic(e,a))));break;case 19:ti(n,e,a),ei(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 30:c&512&&(We||o===null||Vn(o,o.return)),c=sn(),h=dl,x=(a&335544064)===a,w=e.memoizedProps,dl=x&&wa(w.default,w.update)!=="none",ti(n,e,a),ei(e),x&&o!==null&&oe&&(e.flags|=4),dl=h,oe=c;break;case 21:break;case 7:c&512&&(We||o===null||Vn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:ti(n,e,a),ei(e)}}function ei(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Lv(o)){a=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if($h(c)){var h=c.stateNode;o===null?o=[h]:o.push(h)}if(jh(c))break;c=c.return}var x=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var w=a.stateNode,I=nd(e);Ju(e,I,w,x);break;case 5:var j=a.stateNode;a.flags&32&&(_r(j,""),a.flags&=-33);var lt=nd(e);Ju(e,lt,j,x);break;case 3:case 4:var _t=a.stateNode.containerInfo,Z=nd(e);id(e,Z,_t,x);break;default:throw Error(s(161))}}catch(st){qe(e,e.return,st)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Kv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Kv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,to=!0,n.reset(),to=!1),e=e.sibling}}function Ir(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Qv(n,e),n=n.sibling;else Hv(n)}function Qv(e,n){var a=e.alternate;if(a===null)ad(e,!1);else switch(e.tag){case 3:if(cd=fa=!1,zv(),Ir(n,e),!fa&&!ec){if(e=la,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var c=e[o+1];I_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),cd=!0}la=null;break;case 5:Ir(n,e);break;case 4:o=fa,fa=!1,Ir(n,e),fa&&(ec=!0),fa=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?ad(e,!1):Ir(n,e));break;case 30:o=fa,c=zv(),fa=!1,Ir(n,e),fa&&(e.flags|=4);var h=e.memoizedProps,x=e.stateNode;n=Aa(h,x),x=Aa(a.memoizedProps,x);var w=wa(h.default,h.update);w==="none"?n=!1:(h=a.memoizedState,a.memoizedState=null,a=e.child,oi=0,n=ld(e,a,n,x,w,h,!0),oi!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(kr(e,e.memoizedProps.onUpdate),la=c):c!==null&&(c.push.apply(c,la),la=c),fa=(e.flags&32)!==0?!0:o;break;default:Ir(n,e)}}function ha(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Vv(e,n.alternate,n),n=n.sibling}function cs(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:us(4,a,a.return),cs(a,o);break;case 1:Vn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Nv(a,a.return,c),cs(a,o);break;case 27:(o&2)!==0&&K_(a.stateNode,a.type,a.memoizedProps);case 5:Vn(a,a.return),a.tag!==5&&a.tag!==27||hl(a),cs(a,o);break;case 6:hl(a);break;case 26:Vn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||We||c.parentNode.removeChild(c),cs(a,o);break;case 22:a.memoizedState===null&&cs(a,o);break;case 30:Vn(a,a.return),cs(a,o);break;case 7:Vn(a,a.return);default:cs(a,o)}e=e.sibling}}function qi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=e,h=n,x=h.flags,w=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:qi(c,h,a),fl(4,h);break;case 1:if(qi(c,h,a),o=h,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){qe(o,o.return,lt)}if(o=h,c=o.updateQueue,c!==null){var I=o.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)_g(j[c],I)}catch(lt){qe(o,o.return,lt)}}w&&x&64&&Dv(h),oa(h,h.return);break;case 27:(a&2)!==0&&Ov(h);case 5:h.tag!==5&&h.tag!==27||Uv(h),qi(c,h,a),w&&o===null&&x&4&&td(h),oa(h,h.return);break;case 6:Uv(h);break;case 26:I=h.stateNode,h.memoizedState!==null||I===null||zn||Qd(Ml(I.ownerDocument),h.type,I),qi(c,h,a),w&&o===null&&x&4&&td(h),oa(h,h.return);break;case 12:qi(c,h,a);break;case 31:qi(c,h,a),w&&x&4&&Yv(c,h);break;case 13:qi(c,h,a),w&&x&4&&qv(c,h);break;case 22:h.memoizedState===null&&qi(c,h,a),oa(h,h.return);break;case 30:qi(c,h,a),oa(h,h.return);break;case 7:oa(h,h.return);default:qi(c,h,a)}n=n.sibling}}function dd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&jo(a))}function pd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&jo(e))}function zi(e,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Jv(e,n,a,o),n=n.sibling;else c&&Fv(n)}function Jv(e,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&tc(n);var h=n.flags;switch(n.tag){case 0:case 11:case 15:zi(e,n,a,o),h&2048&&fl(9,n);break;case 1:zi(e,n,a,o);break;case 3:zi(e,n,a,o),c&&cd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,n.alternate!==null&&(h=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==h&&(n.refCount++,h!=null&&jo(h)));break;case 12:if(h&2048){zi(e,n,a,o),h=n.stateNode;try{var x=n.memoizedProps,w=x.id,I=x.onPostCommit;typeof I=="function"&&I(w,n.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(j){qe(n,n.return,j)}}else zi(e,n,a,o);break;case 31:zi(e,n,a,o);break;case 13:zi(e,n,a,o);break;case 23:break;case 22:x=n.stateNode,w=n.alternate,n.memoizedState!==null?(c&&w!==null&&w.memoizedState===null&&tc(w),x._visibility&2?zi(e,n,a,o):pl(e,n)):(c&&w!==null&&w.memoizedState!==null&&tc(n),x._visibility&2?zi(e,n,a,o):(x._visibility|=2,Br(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),h&2048&&dd(w,n);break;case 24:zi(e,n,a,o),h&2048&&pd(n.alternate,n);break;case 30:c&&(h=n.alternate,h!==null&&(ua(h.child,!0),ua(n.child,!0))),zi(e,n,a,o);break;default:zi(e,n,a,o)}}function Br(e,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,x=n,w=a,I=o,j=x.flags;switch(x.tag){case 0:case 11:case 15:Br(h,x,w,I,c),fl(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Br(h,x,w,I,c):pl(h,x):(lt._visibility|=2,Br(h,x,w,I,c)),c&&j&2048&&dd(x.alternate,x);break;case 24:Br(h,x,w,I,c),c&&j&2048&&pd(x.alternate,x);break;default:Br(h,x,w,I,c)}n=n.sibling}}function pl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,c=o.flags;switch(o.tag){case 22:pl(a,o),c&2048&&dd(o.alternate,o);break;case 24:pl(a,o),c&2048&&pd(o.alternate,o);break;default:pl(a,o)}n=n.sibling}}var Ks=8192;function Qs(e,n,a){if(e.subtreeFlags&Ks)for(e=e.child;e!==null;)jv(e,n,a),e=e.sibling}function jv(e,n,a){switch(e.tag){case 26:Qs(e,n,a),e.flags&Ks&&(e.memoizedState!==null?uE(a,Yi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&sx(a,e)));break;case 5:Qs(e,n,a),e.flags&Ks&&(e=e.stateNode,(n&335544128)===n&&sx(a,e));break;case 3:case 4:var o=Yi;Yi=Ml(e.stateNode.containerInfo),Qs(e,n,a),Yi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Ks,Ks=16777216,Qs(e,n,a),Ks=o):Qs(e,n,a));break;case 30:if((e.flags&Ks)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,vi===null&&(vi=new Map),vi.set(o,c)}Qs(e,n,a);break;default:Qs(e,n,a)}}function $v(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ml(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,e_(o,e)}$v(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)t_(e),e=e.sibling}function t_(e){switch(e.tag){case 0:case 11:case 15:ml(e),e.flags&2048&&us(9,e,e.return);break;case 3:ml(e);break;case 12:ml(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ac(e)):ml(e);break;default:ml(e)}}function ac(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,e_(o,e)}$v(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:us(8,n,n.return),ac(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ac(n));break;default:ac(n)}e=e.sibling}}function e_(e,n){for(;In!==null;){var a=In;switch(a.tag){case 0:case 11:case 15:us(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:jo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,In=o;else t:for(a=e;In!==null;){o=In;var c=o.sibling,h=o.return;if(kv(o),o===a){In=null;break t}if(c!==null){c.return=h,In=c;break t}In=h}}}var a1={getCacheForType:function(e){var n=Fn(bn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Fn(bn).controller.signal}},s1=typeof WeakMap=="function"?WeakMap:Map,Xe=0,tn=null,Ue=null,Oe=0,Ye=0,_i=null,fs=!1,Fr=!1,md=!1,za=0,hn=0,hs=0,Js=0,sc=0,xi=0,Hr=0,gl=null,ui=null,gd=!1,rc=0,n_=0,oc=1/0,lc=null,ds=null,ln=0,Zi=null,js=null,da=0,vd=0,_d=null,i_=null,Gr=null,Vr=null,Xr=null,vl=0,uc=null;function yi(){return(Xe&2)!==0&&Oe!==0?Oe&-Oe:xt.T!==null?Rd():lu()}function a_(){if(xi===0)if((Oe&536870912)===0||De){var e=Ns;Ns<<=1,(Ns&3932160)===0&&(Ns=262144),xi=e}else xi=536870912;return e=Hn.current,e!==null&&(e.flags|=32),xi}function kr(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=B_(Aa(e.memoizedProps,a))),Vr===null&&(Vr=[]),Vr.push(n.bind(null,o))}}function ci(e,n,a){(e===tn&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(Wr(e,0),ps(e,Oe,xi,!1)),ia(e,a),((Xe&2)===0||e!==tn)&&(e===tn&&((Xe&2)===0&&(Js|=a),hn===4&&ps(e,Oe,xi,!1)),pa(e))}function s_(e,n,a){if((Xe&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Za(e,n),c=o?l1(e,n):yd(e,n,!0),h=o;do{if(c===0){Fr&&!o&&ps(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!r1(a)){c=yd(e,n,!1),h=!1;continue}if(c===2){if(h=n,e.errorRecoveryDisabledLanes&h)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var w=e;c=gl;var I=w.current.memoizedState.isDehydrated;if(I&&(Wr(w,x).flags|=256),x=yd(w,x,!1),x!==2&&x!==6){if(md&&!I){w.errorRecoveryDisabledLanes|=h,Js|=h,c=4;break t}h=ui,ui=c,h!==null&&(ui===null?ui=h:ui.push.apply(ui,h))}c=x}if(h=!1,c!==2)continue}}if(c===1){Wr(e,0),ps(e,n,0,!0);break}t:{switch(o=e,h=c,h){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ps(o,n,xi,!fs);break t;case 2:ui=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=rc+300-Kt(),10<c)){if(ps(o,n,xi,!fs),Us(o,0,!0)!==0)break t;da=n,o.timeoutHandle=Fd(r_.bind(null,o,a,ui,lc,gd,n,xi,Js,Hr,fs,h,"Throttled",-0,0),c);break t}r_(o,a,ui,lc,gd,n,xi,Js,Hr,fs,h,null,-0,0)}}break}while(!0);pa(e)}function r_(e,n,a,o,c,h,x,w,I,j,lt,_t,Z,st){e.timeoutHandle=-1;var Ht=n.subtreeFlags,ie=(h&335544064)===h;if(_t=null,(ie||Ht&8192||(Ht&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:aa},vi=null,jv(n,h,_t),ie&&(Ht=_t,ie=e.containerInfo,ie=(ie.nodeType===9?ie:ie.ownerDocument).__reactViewTransition,ie!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=Tl.bind(Ht),ie.finished.then(Ht,Ht))),Ht=(h&62914560)===h?rc-Kt():(h&4194048)===h?n_-Kt():0,Ht=cE(_t,Ht),Ht!==null)){da=h,e.cancelPendingCommit=Ht(p_.bind(null,e,n,h,a,o,c,x,w,I,j,lt,_t,null,Z,st)),ps(e,h,x,!j);return}p_(e,n,h,a,o,c,x,w,I,j,lt,_t)}function r1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],h=c.getSnapshot;c=c.value;try{if(!mi(h(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ps(e,n,a,o){n=na(e,n),n&=~sc,n&=~Js,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var h=31-Ae(c),x=1<<h;o[h]=-1,c&=~x}a!==0&&Ls(e,a,n)}function cc(){return(Xe&6)===0?(_l(0),!1):!0}function xd(){if(Ue!==null){if(Ye===0)var e=Ue.return;else e=Ue,Da=Fs=null,wh(e),Nr=null,el=0,e=Ue;for(;e!==null;)Cv(e.alternate,e),e=e.return;Ue=null}}function Wr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,D1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),da=0,xd(),tn=e,Ue=a=Ra(e.current,null),Oe=n,Ye=0,_i=null,fs=!1,Fr=Za(e,n),md=!1,Hr=xi=sc=Js=hs=hn=0,ui=gl=null,gd=!1,za=na(e,n),_u(),a}function o_(e,n){Ee=null,xt.H=Xu,n===Dr||n===Cu?(n=pg(),Ye=3):n===ph?(n=pg(),Ye=4):Ye=n===Vh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,_i=n,Ue===null&&(hn=1,ku(e,Ui(n,e.current)))}function l_(){var e=Hn.current;return e===null?!0:(Oe&4194048)===Oe?qn===null:(Oe&62914560)===Oe||(Oe&536870912)!==0?e===qn:!1}function u_(){var e=xt.H;return xt.H=Xu,e===null?Xu:e}function c_(){var e=xt.A;return xt.A=a1,e}function fc(){hn=4,fs||(Oe&4194048)!==Oe&&Hn.current!==null||(Fr=!0),(hs&134217727)===0&&(Js&134217727)===0||tn===null||ps(tn,Oe,xi,!1)}function yd(e,n,a){var o=Xe;Xe|=2;var c=u_(),h=c_();(tn!==e||Oe!==n)&&(lc=null,Wr(e,n)),n=!1;var x=hn;t:do try{if(Ye!==0&&Ue!==null){var w=Ue,I=_i;switch(Ye){case 8:xd(),x=6;break t;case 3:case 2:case 9:case 6:Hn.current===null&&(n=!0);var j=Ye;if(Ye=0,_i=null,Yr(e,w,I,j),a&&Fr){x=0;break t}break;default:j=Ye,Ye=0,_i=null,Yr(e,w,I,j)}}o1(),x=hn;break}catch(lt){o_(e,lt)}while(!0);return n&&e.shellSuspendCounter++,Da=Fs=null,Xe=o,xt.H=c,xt.A=h,Ue===null&&(tn=null,Oe=0,_u()),x}function o1(){for(;Ue!==null;)f_(Ue)}function l1(e,n){var a=Xe;Xe|=2;var o=u_(),c=c_();tn!==e||Oe!==n?(lc=null,oc=Kt()+500,Wr(e,n)):Fr=Za(e,n);t:do try{if(Ye!==0&&Ue!==null){n=Ue;var h=_i;e:switch(Ye){case 1:Ye=0,_i=null,Yr(e,n,h,1);break;case 2:case 9:if(hg(h)){Ye=0,_i=null,h_(n);break}n=function(){Ye!==2&&Ye!==9||tn!==e||(Ye=7),pa(e)},h.then(n,n);break t;case 3:Ye=7;break t;case 4:Ye=5;break t;case 7:hg(h)?(Ye=0,_i=null,h_(n)):(Ye=0,_i=null,Yr(e,n,h,7));break;case 5:var x=null;switch(Ue.tag){case 26:x=Ue.memoizedState;case 5:case 27:var w=Ue;if(x?ix(x):w.stateNode.complete){Ye=0,_i=null;var I=w.sibling;if(I!==null)Ue=I;else{var j=w.return;j!==null?(Ue=j,hc(j)):Ue=null}break e}}Ye=0,_i=null,Yr(e,n,h,5);break;case 6:Ye=0,_i=null,Yr(e,n,h,6);break;case 8:xd(),hn=6;break t;default:throw Error(s(462))}}u1();break}catch(lt){o_(e,lt)}while(!0);return Da=Fs=null,xt.H=o,xt.A=c,Xe=a,Ue!==null?0:(tn=null,Oe=0,_u(),hn)}function u1(){for(;Ue!==null&&!Vt();)f_(Ue)}function f_(e){var n=wv(e.alternate,e,za);e.memoizedProps=e.pendingProps,n===null?hc(e):Ue=n}function h_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=yv(a,n,n.pendingProps,n.type,void 0,Oe);break;case 11:n=yv(a,n,n.pendingProps,n.type.render,n.ref,Oe);break;case 5:wh(n);var o=n;o===Pn&&(De?(bu(o),o.tag===5&&o.stateNode!=null&&(en=o.stateNode)):(bu(o),De=!0));default:Cv(a,n),n=Ue=eg(n,za),n=wv(a,n,za)}e.memoizedProps=e.pendingProps,n===null?hc(e):Ue=n}function Yr(e,n,a,o){Da=Fs=null,wh(n),Nr=null,el=0;var c=n.return;try{if(QM(e,c,n,a,Oe)){hn=1,ku(e,Ui(a,e.current)),Ue=null;return}}catch(h){if(c!==null)throw Ue=c,h;hn=1,ku(e,Ui(a,e.current)),Ue=null;return}n.flags&32768?(De||o===1?e=!0:Fr||(Oe&536870912)!==0?e=!1:(fs=e=!0,(o===2||o===9||o===3||o===6)&&(o=Hn.current,o!==null&&o.tag===13&&(o.flags|=16384))),d_(n,e)):hc(n)}function hc(e){var n=e;do{if((n.flags&32768)!==0){d_(n,fs);return}e=n.return;var a=t1(n.alternate,n,za);if(a!==null){Ue=a;return}if(n=n.sibling,n!==null){Ue=n;return}Ue=n=e}while(n!==null);hn===0&&(hn=5)}function d_(e,n){do{var a=e1(e.alternate,e);if(a!==null){a.flags&=32767,Ue=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ue=e;return}Ue=e=a}while(e!==null);hn=6,Ue=null}function p_(e,n,a,o,c,h,x,w,I,j,lt,_t){e.cancelPendingCommit=null;do dc();while(ln!==0);if((Xe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===tn&&(Ue=tn=null,Oe=0),js=n,Zi=e,da=a,_d=c,i_=o,c1(e,n,a,x,w,I,_t)}}function c1(e,n,a,o,c,h,x){var w=n.lanes|n.childLanes;if(vd=w,w|=eh,ou(e,a,w,o,c,h),Vr=null,(a&335544064)===a?(Xr=BM(e),o=10262):(Xr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,g1(Ot,function(){return bd(),null})):(e.callbackNode=null,e.callbackPriority=0),ju=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=xt.T,xt.T=null,c=Lt.p,Lt.p=2,h=Xe,Xe|=4;try{n1(e,n,a)}finally{Xe=h,Lt.p=c,xt.T=o}}ln=1,ju?Gr=z1(x,e.containerInfo,Xr,Sd,Md,h1,Ed,bd,f1):(Sd(),Md(),Ed())}function f1(e){if(ln!==0){var n=Zi.onRecoverableError;n(e,{componentStack:null})}}function h1(){ln===3&&(ln=0,Qv(js,Zi),ln=4)}function Sd(){if(ln===1){ln=0;var e=Zi,n=js,a=da,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=xt.T,xt.T=null;var c=Lt.p;Lt.p=2;var h=Xe;Xe|=4;try{dl=ec=!1,Zv(n,e,a),a=zd;var x=W0(e.containerInfo),w=a.focusedElem,I=a.selectionRange;if(x!==w&&w&&w.ownerDocument&&k0(w.ownerDocument.documentElement,w)){if(I!==null&&Qf(w)){var j=I.start,lt=I.end;if(lt===void 0&&(lt=j),"selectionStart"in w)w.selectionStart=j,w.selectionEnd=Math.min(lt,w.value.length);else{var _t=w.ownerDocument||document,Z=_t&&_t.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),Ht=w.textContent.length,ie=Math.min(I.start,Ht),be=I.end===void 0?ie:Math.min(I.end,Ht);!st.extend&&ie>be&&(x=be,be=ie,ie=x);var J=X0(w,ie),X=X0(w,be);if(J&&X&&(st.rangeCount!==1||st.anchorNode!==J.node||st.anchorOffset!==J.offset||st.focusNode!==X.node||st.focusOffset!==X.offset)){var et=_t.createRange();et.setStart(J.node,J.offset),st.removeAllRanges(),ie>be?(st.addRange(et),st.extend(X.node,X.offset)):(et.setEnd(X.node,X.offset),st.addRange(et))}}}}for(_t=[],st=w;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<_t.length;w++){var vt=_t[w];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}to=!!Pd,zd=Pd=null}finally{Xe=h,Lt.p=c,xt.T=o}}e.current=n,ln=2}}function Md(){if(ln===2){ln=0;var e=Zi,n=js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=xt.T,xt.T=null;var o=Lt.p;Lt.p=2;var c=Xe;Xe|=4;try{Vv(e,n.alternate,n)}finally{Xe=c,Lt.p=o,xt.T=a}}ln=3}}function Ed(){if(ln===4||ln===3){ln=0;var e=Gr;Gr=null,Gt();var n=Zi,a=js,o=da,c=i_,h=(o&335544064)===o?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?ln=5:(ln=0,js=Zi=null,m_(n,n.pendingLanes)),h=n.pendingLanes,h===0&&(ds=null),Fo(o),a=a.stateNode,kt&&typeof kt.onCommitFiberRoot=="function")try{kt.onCommitFiberRoot(ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=xt.T,h=Lt.p,Lt.p=2,xt.T=null;try{for(var x=n.onRecoverableError,w=0;w<c.length;w++){var I=c[w];x(I.value,{componentStack:I.stack})}}finally{xt.T=a,Lt.p=h}}if(c=Vr,x=Xr,Xr=null,c!==null&&(Vr=null,x===null&&(x=[]),e!==null))for(I=0;I<c.length;I++)a=(0,c[I])(x),a!==void 0&&e.finished.finally(a);(da&3)!==0&&dc(),pa(n),h=n.pendingLanes,(o&261930)!==0&&(h&42)!==0?n===uc?vl++:(vl=0,uc=n):(vl=0,uc=null),_l(0)}}function m_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,jo(n)))}function dc(){return Gr!==null&&(Gr.skipTransition(),Gr=null),Sd(),Md(),Ed(),bd()}function bd(){if(ln!==5)return!1;var e=Zi,n=vd;vd=0;var a=Fo(da),o=xt.T,c=Lt.p;try{Lt.p=32>a?32:a,xt.T=null,a=_d,_d=null;var h=Zi,x=da;if(ln=0,js=Zi=null,da=0,(Xe&6)!==0)throw Error(s(331));var w=Xe;if(Xe|=4,t_(h.current),Jv(h,h.current,x,a),Xe=w,_l(0,!1),kt&&typeof kt.onPostCommitFiberRoot=="function")try{kt.onPostCommitFiberRoot(ne,h)}catch{}return!0}finally{Lt.p=c,xt.T=o,m_(e,n)}}function g_(e,n,a){n=Ui(a,n),n=Gh(e.stateNode,n,2),e=ss(e,n,2),e!==null&&(ia(e,2),pa(e))}function qe(e,n,a){if(e.tag===3)g_(e,e,a);else for(;n!==null;){if(n.tag===3){g_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ds===null||!ds.has(o))){e=Ui(a,e),a=hv(2),o=ss(n,a,2),o!==null&&(dv(a,o,n,e),ia(o,2),pa(o));break}}n=n.return}}function Td(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new s1;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(md=!0,c.add(a),e=d1.bind(null,e,n,a),n.then(e,e))}function d1(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,tn===e&&(Oe&a)===a&&((hn===4||hn===3&&(Oe&62914560)===Oe&&300>Kt()-rc)&&(Xe&2)===0?Wr(e,0):sc|=a,Hr===Oe&&(Hr=0)),pa(e)}function v_(e,n){n===0&&(n=Po()),e=zs(e,n),e!==null&&(ia(e,n),pa(e))}function p1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),v_(e,a)}function m1(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),v_(e,a)}function g1(e,n){return It(e,n)}var qr=null,Zr=null,Ad=!1,pc=!1,wd=!1,ms=0;function pa(e){e!==Zr&&e.next===null&&(Zr===null?qr=Zr=e:Zr=Zr.next=e),pc=!0,Ad||(Ad=!0,_1())}function _l(e,n){if(!wd&&pc){wd=!0;do for(var a=!1,o=qr;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var h=0;else{var x=o.suspendedLanes,w=o.pingedLanes;h=(1<<31-Ae(42|e)+1)-1,h&=c&~(x&~w),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,S_(o,h))}else h=Oe,h=Us(o,o===tn?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||Za(o,h)||(a=!0,S_(o,h));o=o.next}while(a);wd=!1}}function v1(){__()}function __(){pc=Ad=!1;var e=0;ms!==0&&C1()&&(e=ms);for(var n=Kt(),a=null,o=qr;o!==null;){var c=o.next,h=x_(o,n);h===0?(o.next=null,a===null?qr=c:a.next=c,c===null&&(Zr=a)):(a=o,(e!==0||(h&3)!==0)&&(pc=!0)),o=c}ln!==0&&ln!==5||_l(e),ms!==0&&(ms=0)}function x_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var x=31-Ae(h),w=1<<x,I=c[x];I===-1?((w&a)===0||(w&o)!==0)&&(c[x]=Oo(w,n)):I<=n&&(e.expiredLanes|=w),h&=~w}if(n=tn,a=Oe,a=Us(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&re(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Za(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&re(o),Fo(a)){case 2:case 8:a=q;break;case 32:a=Ot;break;case 268435456:a=Ft;break;default:a=Ot}return o=y_.bind(null,e),a=It(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&re(o),e.callbackPriority=2,e.callbackNode=null,2}function y_(e,n){if(ln!==0&&ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(dc()&&e.callbackNode!==a)return null;var o=Oe;return o=Us(e,e===tn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(s_(e,o,n),x_(e,Kt()),e.callbackNode!=null&&e.callbackNode===a?y_.bind(null,e):null)}function S_(e,n){if(dc())return null;s_(e,n,!0)}function _1(){N1(function(){(Xe&6)!==0?It(ye,v1):__()})}function Rd(){if(ms===0){var e=Vs;e===0&&(e=mr,mr<<=1,(mr&261888)===0&&(mr=256)),ms=e}return ms}function M_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cu(e)}function x1(e,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var h=M_((c[rt]||null).action),x=o.submitter;x&&(n=(n=x[rt]||null)?M_(n.formAction):x.getAttribute("formAction"),n!==null&&(h=n,x=null));var w=new pu("action","action",null,o,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(ms!==0){var I=new FormData(c,x);zh(a,{pending:!0,data:I,method:c.method,action:h},null,I)}}else typeof h=="function"&&(w.preventDefault(),I=new FormData(c,x),zh(a,{pending:!0,data:I,method:c.method,action:h},h,I))},currentTarget:c}]})}}for(var Cd=0;Cd<th.length;Cd++){var Dd=th[Cd],y1=Dd.toLowerCase(),S1=Dd[0].toUpperCase()+Dd.slice(1);ki(y1,"on"+S1)}ki(Z0,"onAnimationEnd"),ki(K0,"onAnimationIteration"),ki(Q0,"onAnimationStart"),ki("dblclick","onDoubleClick"),ki("focusin","onFocus"),ki("focusout","onBlur"),ki(DM,"onTransitionRun"),ki(NM,"onTransitionStart"),ki(UM,"onTransitionCancel"),ki(J0,"onTransitionEnd"),we("onMouseEnter",["mouseout","mouseover"]),we("onMouseLeave",["mouseout","mouseover"]),we("onPointerEnter",["pointerout","pointerover"]),we("onPointerLeave",["pointerout","pointerover"]),mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xl));function E_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],c=o.event;o=o.listeners;t:{var h=void 0;if(n)for(var x=o.length-1;0<=x;x--){var w=o[x],I=w.instance,j=w.currentTarget;if(w=w.listener,I!==h&&c.isPropagationStopped())break t;h=w,c.currentTarget=j;try{h(c)}catch(lt){vu(lt)}c.currentTarget=null,h=I}else for(x=0;x<o.length;x++){if(w=o[x],I=w.instance,j=w.currentTarget,w=w.listener,I!==h&&c.isPropagationStopped())break t;h=w,c.currentTarget=j;try{h(c)}catch(lt){vu(lt)}c.currentTarget=null,h=I}}}}function Le(e,n){var a=n[ot];a===void 0&&(a=n[ot]=new Set);var o=e+"__bubble";a.has(o)||(b_(n,e,2,!1),a.add(o))}function Nd(e,n,a){var o=0;n&&(o|=4),b_(a,e,o,n)}var mc="_reactListening"+Math.random().toString(36).slice(2);function Ud(e){if(!e[mc]){e[mc]=!0,Cn.forEach(function(a){a!=="selectionchange"&&(M1.has(a)||Nd(a,!1,e),Nd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[mc]||(n[mc]=!0,Nd("selectionchange",!1,n))}}function b_(e,n,a,o){switch(dx(n)){case 2:var c=pE;break;case 8:c=mE;break;default:c=jd}a=c.bind(null,n,a,e),c=void 0,!Hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Ld(e,n,a,o,c){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var w=o.stateNode.containerInfo;if(w===c)break;if(x===4)for(x=o.return;x!==null;){var I=x.tag;if((I===3||I===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;w!==null;){if(x=ve(w),x===null)return;if(I=x.tag,I===5||I===6||I===26||I===27){o=h=x;continue t}w=w.parentNode}}o=o.return}b0(function(){var j=h,lt=Bf(a),_t=[];t:{var Z=j0.get(e);if(Z!==void 0){var st=pu,Ht=e;switch(e){case"keypress":if(hu(a)===0)break t;case"keydown":case"keyup":st=rM;break;case"focusin":Ht="focus",st=kf;break;case"focusout":Ht="blur",st=kf;break;case"beforeblur":case"afterblur":st=kf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=w0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=ZS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=fM;break;case Z0:case K0:case Q0:st=JS;break;case J0:st=dM;break;case"scroll":case"scrollend":st=YS;break;case"wheel":st=mM;break;case"copy":case"cut":case"paste":st=$S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=C0;break;case"submit":st=uM;break;case"toggle":case"beforetoggle":st=vM}var ie=(n&4)!==0,be=!ie&&(e==="scroll"||e==="scrollend"),J=ie?Z!==null?Z+"Capture":null:Z;ie=[];for(var X=j,et;X!==null;){var vt=X;if(et=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||et===null||J===null||(vt=Go(X,J),vt!=null&&ie.push(yl(X,vt,et))),be)break;X=X.return}0<ie.length&&(Z=new st(Z,Ht,null,a,lt),_t.push({event:Z,listeners:ie}))}}if((n&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",Z=e==="mouseout"||e==="pointerout",st&&a!==If&&(Ht=a.relatedTarget||a.fromElement)&&(ve(Ht)||Ht[at]))break t;(Z||st)&&(Ht=lt.window===lt?lt:(st=lt.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=j,st=st?ve(st):null,st!==null&&(be=u(st),ie=st.tag,st!==be||ie!==5&&ie!==27&&ie!==6)&&(st=null)):(Z=null,st=j),Z!==st&&(ie=w0,vt="onMouseLeave",J="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(ie=C0,vt="onPointerLeave",J="onPointerEnter",X="pointer"),be=Z==null?Ht:Be(Z),et=st==null?Ht:Be(st),Ht=new ie(vt,X+"leave",Z,a,lt),Ht.target=be,Ht.relatedTarget=et,vt=null,ve(lt)===j&&(ie=new ie(J,X+"enter",st,a,lt),ie.target=et,ie.relatedTarget=be,vt=ie),be=vt,ie=Z&&st?N(Z,st,E1):null,Z!==null&&T_(_t,Ht,Z,ie,!1),st!==null&&be!==null&&T_(_t,be,st,ie,!0)))}t:{if(Z=j?Be(j):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var Jt=I0;else if(P0(Z))if(B0)Jt=wM;else{Jt=TM;var Pe=bM}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?j&&zf(j.elementType)&&(Jt=I0):Jt=AM;if(Jt&&(Jt=Jt(e,j))){z0(_t,Jt,a,lt);break t}Pe&&Pe(e,Z,j)}switch(Pe=j?Be(j):window,e){case"focusin":(P0(Pe)||Pe.contentEditable==="true")&&(Mr=Pe,Jf=j,Ko=null);break;case"focusout":Ko=Jf=Mr=null;break;case"mousedown":jf=!0;break;case"contextmenu":case"mouseup":case"dragend":jf=!1,Y0(_t,a,lt);break;case"selectionchange":if(CM)break;case"keydown":case"keyup":Y0(_t,a,lt)}var fe;if(Yf)t:{switch(e){case"compositionstart":var pe="onCompositionStart";break t;case"compositionend":pe="onCompositionEnd";break t;case"compositionupdate":pe="onCompositionUpdate";break t}pe=void 0}else Sr?L0(e,a)&&(pe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(pe="onCompositionStart");pe&&(D0&&a.locale!=="ko"&&(Sr||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&Sr&&(fe=T0()):(Qa=lt,Gf="value"in Qa?Qa.value:Qa.textContent,Sr=!0)),Pe=gc(j,pe),0<Pe.length&&(pe=new R0(pe,e,null,a,lt),_t.push({event:pe,listeners:Pe}),fe?pe.data=fe:(fe=O0(a),fe!==null&&(pe.data=fe)))),(fe=xM?yM(e,a):SM(e,a))&&(pe=gc(j,"onBeforeInput"),0<pe.length&&(Pe=new R0("onBeforeInput","beforeinput",null,a,lt),_t.push({event:Pe,listeners:pe}),Pe.data=fe)),x1(_t,e,j,a,lt)}E_(_t,n)})}function yl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function gc(e,n){for(var a=n+"Capture",o=[];e!==null;){var c=e,h=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||h===null||(c=Go(e,a),c!=null&&o.unshift(yl(e,c,h)),c=Go(e,n),c!=null&&o.push(yl(e,c,h))),e.tag===3)return o;e=e.return}return[]}function E1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function T_(e,n,a,o,c){for(var h=n._reactName,x=[];a!==null&&a!==o;){var w=a,I=w.alternate,j=w.stateNode;if(w=w.tag,I!==null&&I===o)break;w!==5&&w!==26&&w!==27||j===null||(I=j,c?(j=Go(a,h),j!=null&&x.unshift(yl(a,j,I))):c||(j=Go(a,h),j!=null&&x.push(yl(a,j,I)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var b1=/\r\n?/g,T1=/\u0000|\uFFFD/g;function A_(e){return(typeof e=="string"?e:""+e).replace(b1,`
`).replace(T1,"")}function w_(e,n){return n=A_(n),A_(e)===n}function Ze(e,n,a,o,c,h){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||_r(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&_r(e,""+o);else return;break;case"className":Ve(e,"class",o);break;case"tabIndex":Ve(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ve(e,a,o);break;case"style":M0(e,o,h);return;case"data":if(n!=="object"){Ve(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=cu(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Ze(e,n,"name",c.name,c,null),Ze(e,n,"formEncType",c.formEncType,c,null),Ze(e,n,"formMethod",c.formMethod,c,null),Ze(e,n,"formTarget",c.formTarget,c,null)):(Ze(e,n,"encType",c.encType,c,null),Ze(e,n,"method",c.method,c,null),Ze(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=cu(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=aa);return;case"onScroll":o!=null&&Le("scroll",e);return;case"onScrollEnd":o!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=cu(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Le("beforetoggle",e),Le("toggle",e),pi(e,"popover",o);break;case"xlinkActuate":On(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":On(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":On(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":On(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":On(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":On(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":On(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":On(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":On(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":pi(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=kS.get(a)||a,pi(e,a,o);else return}oe=!0}function Od(e,n,a,o,c,h){switch(a){case"style":M0(e,o,h);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(h!=null?h.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")_r(e,o);else if(typeof o=="number"||typeof o=="bigint")_r(e,""+o);else return;break;case"onScroll":o!=null&&Le("scroll",e);return;case"onScrollEnd":o!=null&&Le("scrollend",e);return;case"onClick":o!=null&&(e.onclick=aa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zt.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),h=a.slice(2,c?a.length-7:void 0),n=e[rt]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(h,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(h,o,c);break t}oe=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):pi(e,a,o)}return}oe=!0}function Xn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var o=!1,c=!1,h;for(h in a)if(a.hasOwnProperty(h)){var x=a[h];if(x!=null)switch(h){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ze(e,n,h,x,a,null)}}c&&Ze(e,n,"srcSet",a.srcSet,a,null),o&&Ze(e,n,"src",a.src,a,null);return;case"input":Le("invalid",e);var w=h=x=c=null,I=null,j=null;for(o in a)if(a.hasOwnProperty(o)){var lt=a[o];if(lt!=null)switch(o){case"name":c=lt;break;case"type":x=lt;break;case"checked":I=lt;break;case"defaultChecked":j=lt;break;case"value":h=lt;break;case"defaultValue":w=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ze(e,n,o,lt,a,null)}}_0(e,h,w,I,j,x,c,!1);return;case"select":Le("invalid",e),o=x=h=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":h=w;break;case"defaultValue":x=w;break;case"multiple":o=w;default:Ze(e,n,c,w,a,null)}n=h,a=x,e.multiple=!!o,n!=null?vr(e,!!o,n,!1):a!=null&&vr(e,!!o,a,!0);return;case"textarea":Le("invalid",e),h=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(w=a[x],w!=null))switch(x){case"value":o=w;break;case"defaultValue":c=w;break;case"children":h=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:Ze(e,n,x,w,a,null)}y0(e,o,c,h);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Ze(e,n,I,o,a,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(o=0;o<xl.length;o++)Le(xl[o],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(o=a[j],o!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ze(e,n,j,o,a,null)}return;default:if(zf(n)){for(lt in a)a.hasOwnProperty(lt)&&(o=a[lt],o!==void 0&&Od(e,n,lt,o,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(o=a[w],o!=null&&Ze(e,n,w,o,a,null))}var A1={};function w1(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,h=null,x=null,w=null,I=null,j=null,lt=null;for(st in a){var _t=a[st];if(a.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=_t;default:o.hasOwnProperty(st)||Ze(e,n,st,null,o,_t)}}for(var Z in o){var st=o[Z];if(_t=a[Z],o.hasOwnProperty(Z)&&(st!=null||_t!=null))switch(Z){case"type":st!==_t&&(oe=!0),h=st;break;case"name":st!==_t&&(oe=!0),c=st;break;case"checked":st!==_t&&(oe=!0),j=st;break;case"defaultChecked":st!==_t&&(oe=!0),lt=st;break;case"value":st!==_t&&(oe=!0),x=st;break;case"defaultValue":st!==_t&&(oe=!0),w=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==_t&&Ze(e,n,Z,st,o,_t)}}Of(e,x,w,I,j,lt,h,c);return;case"select":st=x=w=Z=null;for(h in a)if(I=a[h],a.hasOwnProperty(h)&&I!=null)switch(h){case"value":break;case"multiple":st=I;default:o.hasOwnProperty(h)||Ze(e,n,h,null,o,I)}for(c in o)if(h=o[c],I=a[c],o.hasOwnProperty(c)&&(h!=null||I!=null))switch(c){case"value":h!==I&&(oe=!0),Z=h;break;case"defaultValue":h!==I&&(oe=!0),w=h;break;case"multiple":h!==I&&(oe=!0),x=h;default:h!==I&&Ze(e,n,c,h,o,I)}n=w,a=x,o=st,Z!=null?vr(e,!!a,Z,!1):!!o!=!!a&&(n!=null?vr(e,!!a,n,!0):vr(e,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Ze(e,n,w,null,o,c)}for(x in o)if(c=o[x],h=a[x],o.hasOwnProperty(x)&&(c!=null||h!=null))switch(x){case"value":c!==h&&(oe=!0),Z=c;break;case"defaultValue":c!==h&&(oe=!0),st=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==h&&Ze(e,n,x,c,o,h)}x0(e,Z,st);return;case"option":for(var Ht in a)if(Z=a[Ht],a.hasOwnProperty(Ht)&&Z!=null&&!o.hasOwnProperty(Ht))switch(Ht){case"selected":e.selected=!1;break;default:Ze(e,n,Ht,null,o,Z)}for(I in o)if(Z=o[I],st=a[I],o.hasOwnProperty(I)&&Z!==st&&(Z!=null||st!=null))switch(I){case"selected":Z!==st&&(oe=!0),e.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Ze(e,n,I,Z,o,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ie in a)Z=a[ie],a.hasOwnProperty(ie)&&Z!=null&&!o.hasOwnProperty(ie)&&Ze(e,n,ie,null,o,Z);for(j in o)if(Z=o[j],st=a[j],o.hasOwnProperty(j)&&Z!==st&&(Z!=null||st!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:Ze(e,n,j,Z,o,st)}return;default:if(zf(n)){for(var be in a)Z=a[be],a.hasOwnProperty(be)&&Z!==void 0&&!o.hasOwnProperty(be)&&Od(e,n,be,void 0,o,Z);for(lt in o)Z=o[lt],st=a[lt],!o.hasOwnProperty(lt)||Z===st||Z===void 0&&st===void 0||Od(e,n,lt,Z,o,st);return}}for(var J in a)Z=a[J],a.hasOwnProperty(J)&&Z!=null&&!o.hasOwnProperty(J)&&Ze(e,n,J,null,o,Z);for(_t in o)Z=o[_t],st=a[_t],!o.hasOwnProperty(_t)||Z===st||Z==null&&st==null||Ze(e,n,_t,Z,o,st)}function R_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function R1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],h=c.transferSize,x=c.initiatorType,w=c.duration;if(h&&w&&R_(x)){for(x=0,w=c.responseEnd,o+=1;o<a.length;o++){var I=a[o],j=I.startTime;if(j>w)break;var lt=I.transferSize,_t=I.initiatorType;lt&&R_(_t)&&(I=I.responseEnd,x+=lt*(I<w?1:(w-j)/(I-j)))}if(--o,n+=8*(h+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pd=null,zd=null;function Sl(e){return e.nodeType===9?e:e.ownerDocument}function C_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function D_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function N_(e,n,a,o){return a=Sl(a).createElement(e),a[Y]=o,a[rt]=n,Xn(a,e,n),Te(a),a}function Id(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Bd=null;function C1(){var e=window.event;return e&&e.type==="popstate"?e===Bd?!1:(Bd=e,!0):(Bd=null,!1)}var Fd=typeof setTimeout=="function"?setTimeout:void 0,D1=typeof clearTimeout=="function"?clearTimeout:void 0,U_=typeof Promise=="function"?Promise:void 0,L_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Fd,N1=typeof queueMicrotask=="function"?queueMicrotask:typeof U_<"u"?function(e){return U_.resolve(null).then(e).catch(U1)}:Fd;function U1(e){setTimeout(function(){throw e})}function gs(e){return e==="head"}function O_(e,n){var a=n,o=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(c),eo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")qd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,qd(a);for(var h=a.firstChild;h;){var x=h.nextSibling,w=h.nodeName;h[$t]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=x}}else a==="body"&&qd(e.ownerDocument.body);a=c}while(a);eo(n)}function P_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function z_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var h=n[c];0<h.width&&0<h.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function I_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function L1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Hd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return L1(n,a,e)}function O1(e){return e.documentElement.clientHeight}function P1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function z1(e,n,a,o,c,h,x,w,I){var j=n.nodeType===9?n:n.ownerDocument;try{var lt=j.startViewTransition({update:function(){var Z=j.defaultView,st=Z.navigation&&Z.navigation.transition,Ht=j.fonts.status;o();var ie=[];if(Ht==="loaded"&&(O1(j),j.fonts.status==="loading"&&ie.push(j.fonts.ready)),Ht=ie.length,e!==null)for(var be=e.suspenseyImages,J=0,X=0;X<be.length;X++){var et=be[X];if(!et.complete){var vt=et.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<Z.innerHeight&&vt.left<Z.innerWidth){if(J+=ax(et),J>xc){ie.length=Ht;break}et=new Promise(P1.bind(et)),ie.push(et)}}}if(0<ie.length)return Z=Promise.race([Promise.all(ie),new Promise(function(Jt){return setTimeout(Jt,500)})]).then(c,c),(st?Promise.allSettled([st.finished,Z]):Z).then(h,h);if(c(),st)return st.finished.then(h,h);h()},types:a});j.__reactViewTransition=lt;var _t=[];return lt.ready.then(function(){for(var Z=j.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var Ht=Z[st],ie=Ht.effect,be=ie.pseudoElement;if(be!=null&&be.startsWith("::view-transition")){_t.push(Ht),Ht=ie.getKeyframes();for(var J=be=void 0,X=!0,et=0;et<Ht.length;et++){var vt=Ht[et],Jt=vt.width;if(be===void 0)be=Jt;else if(be!==Jt){X=!1;break}if(Jt=vt.height,J===void 0)J=Jt;else if(J!==Jt){X=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}X&&be!==void 0&&J!==void 0&&(ie.setKeyframes(Ht),X=getComputedStyle(ie.target,ie.pseudoElement),X.width!==be||X.height!==J)&&(X=Ht[0],X.width=be,X.height=J,X=Ht[Ht.length-1],X.width=be,X.height=J,ie.setKeyframes(Ht))}}x()},function(Z){j.__reactViewTransition===lt&&(j.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&I(Z)}finally{o(),c(),x()}}),lt.finished.finally(function(){for(var Z=0;Z<_t.length;Z++)_t[Z].cancel();j.__reactViewTransition===lt&&(j.__reactViewTransition=null),w()}),lt}catch{return o(),c(),x(),null}}function $s(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}$s.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},$s.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var h=a[c].effect;h!==null&&h.target===e&&h.pseudoElement===n&&o.push(a[c])}return o},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function B_(e){return{name:e,group:new $s("group",e),imagePair:new $s("image-pair",e),old:new $s("old",e),new:new $s("new",e)}}function Si(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Si.prototype.addEventListener=function(e,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(H_(h,e,n,a)===-1){var x=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(I){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),o!==null&&(c=x.removeEventListener.bind(x,e,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Kr(a),h.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:c}),g(this._fragmentFiber.child,!1,I1,e,w,o)}this._eventListeners=h}};function I1(e,n,a,o){return M(e).addEventListener(n,a,o),!1}Si.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=H_(o,e,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var h=c.cleanup;c=Kr(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,B1,e,a,c),o.splice(n,1),h!==null&&h()}};function B1(e,n,a,o){return M(e).removeEventListener(n,a,o),!1}function Kr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function F_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function H_(e,n,a,o){if(e.length===0)return-1;o=F_(o);for(var c=0;c<e.length;c++){var h=e[c];if(h.type===n&&h.listener===a&&F_(h.optionsOrUseCapture)===o)return c}return-1}Si.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var h=a[c];o.addEventListener(h.type,h.attachedListener,Kr(h.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(c=0;c<a.length;c++)h=a[c],o.removeEventListener(h.type,h.attachedListener,Kr(h.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Si.prototype.focus=function(e){g(this._fragmentFiber.child,!0,G_,e,void 0,void 0)};function G_(e,n){return e.tag===6?!1:(e=M(e),Q1(e,n))}Si.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!G_(n[a],e);a--);};function Gd(e,n){return n.push(e),!1}Si.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=Sl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,F1,e,void 0,void 0))};function F1(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Si.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,H1,e,void 0,void 0)};function H1(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}Si.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,G1,e,void 0,void 0);for(var a=n=0;a<Ki.length;a++){var o=Ki[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Ki[n++]=o}Ki.length=n}};function G1(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Ki=[],Vd=!1;function V1(e,n,a){Ki.push({fragmentInstance:e,observer:n,instance:a}),Vd||(Vd=!0,J1(function(){Vd=!1;var o=Ki;Ki=[];for(var c=0;c<o.length;c++){var h=o[c];h.observer.unobserve(h.instance)}}))}Si.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,X1,e,void 0,void 0),e};function X1(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}Si.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},Si.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Gd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var h=y(this._fragmentFiber)?n.parentElement:o;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=h.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),w=c.compareDocumentPosition(e),I=x&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=o&&h&&x&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||h&&c===e||I||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!h&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||k1(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function k1(e,n,a,o,c){var h=ve(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===n||h.alternate===n)){a=!0;break t}h=h.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=c.ownerDocument,c===h||c===h.documentElement||c===h.body;t:{for(h=n,n=v(n);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==n&&h.alternate!==n)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!h)&&!(n=h===a)&&(n=N(a,h,O),n===null?n=!1:(g(n,!0,L,h,a),h=S,S=null,n=h!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!h)&&!(n=h===o)&&(n=N(o,h,O),n===null?n=!1:(g(n,!0,A,h,o),h=S,D=S=null,n=h!==null)),n):!1}function V_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Si.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Gd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=M(o),V_(e,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=M(c),V_(c,a)):M(c).scrollIntoView(e),o+=a?-1:1}};function W1(e,n){return e=M(e),X_(e,n),!1}function X_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function k_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.addEventListener(c.type,c.attachedListener,Kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){for(var x=0,w=0;w<Ki.length;w++){var I=Ki[w];(I.fragmentInstance!==n||I.observer!==h||I.instance!==e)&&(Ki[x++]=I)}Ki.length=x,h.observe(e)}),X_(e,n))}function Y1(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.removeEventListener(c.type,c.attachedListener,Kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){typeof h.rootMargin=="string"?V1(n,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Xd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Xd(a),ge(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function q1(e,n,a,o){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[$t])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Ii(e.nextSibling),e===null)break}return null}function Z1(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ii(e.nextSibling),e===null))return null;return e}function W_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ii(e.nextSibling),e===null))return null;return e}function kd(e){return e.data==="$?"||e.data==="$~"}function Wd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function K1(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ii(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Yd=null;function Y_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ii(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function q_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Q1(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function J1(e){L_(function(){L_(function(n){return e(n)})})}function Z_(e,n,a){switch(n=Sl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function K_(e,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&Ze(e,n,o,null,A1,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===aa&&(e.onclick=null),ge(e)}function qd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ge(e)}var Bi=new Map,Q_=new Set;function Ml(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ia=Lt.d;Lt.d={f:j1,r:$1,D:tE,C:eE,L:nE,m:iE,X:sE,S:aE,M:rE};function j1(){var e=Ia.f(),n=cc();return e||n}function $1(e){var n=ae(e);n!==null&&n.tag===5&&n.type==="form"?jg(n):Ia.r(e)}var Qr=typeof document>"u"?null:document;function J_(e,n,a){var o=Qr;if(o&&typeof n=="string"&&n){var c=Di(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Q_.has(c)||(Q_.add(c),e={rel:e,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Xn(n,"link",e),Te(n),o.head.appendChild(n)))}}function tE(e){Ia.D(e),J_("dns-prefetch",e,null)}function eE(e,n){Ia.C(e,n),J_("preconnect",e,n)}function nE(e,n,a){Ia.L(e,n,a);var o=Qr;if(o&&e&&n){var c='link[rel="preload"][as="'+Di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Di(a.imageSizes)+'"]')):c+='[href="'+Di(e)+'"]';var h=c;switch(n){case"style":h=Jr(e);break;case"script":h=jr(e)}if(!(Bi.has(h)||(e=U({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Bi.set(h,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(El(h))||n==="script"&&o.querySelector(bl(h))))){var x=o.createElement("link");Xn(x,"link",e),n==="style"&&(x[se]=!0,x.onload=x.onerror=function(){ke(x)}),Te(x),o.head.appendChild(x)}}}function iE(e,n){Ia.m(e,n);var a=Qr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Di(o)+'"][href="'+Di(e)+'"]',h=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=jr(e)}if(!Bi.has(h)&&(e=U({rel:"modulepreload",href:e},n),Bi.set(h,e),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(bl(h)))return}o=a.createElement("link"),Xn(o,"link",e),Te(o),a.head.appendChild(o)}}}function aE(e,n,a){Ia.S(e,n,a);var o=Qr;if(o&&e){var c=Je(o).hoistableStyles,h=Jr(e);n=n||"default";var x=c.get(h);if(!x){var w={loading:0,preload:null};if(x=o.querySelector(El(h)))w.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Bi.get(h))&&Zd(e,a);var I=x=o.createElement("link");Te(I),Xn(I,"link",e),I._p=new Promise(function(j,lt){I.onload=j,I.onerror=lt}),I.addEventListener("load",function(){w.loading|=1}),I.addEventListener("error",function(){w.loading|=2}),w.loading|=4,vc(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:w},c.set(h,x)}}}function sE(e,n){Ia.X(e,n);var a=Qr;if(a&&e){var o=Je(a).hoistableScripts,c=jr(e),h=o.get(c);h||(h=a.querySelector(bl(c)),h||(e=U({src:e,async:!0},n),(n=Bi.get(c))&&Kd(e,n),h=a.createElement("script"),Te(h),Xn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(c,h))}}function rE(e,n){Ia.M(e,n);var a=Qr;if(a&&e){var o=Je(a).hoistableScripts,c=jr(e),h=o.get(c);h||(h=a.querySelector(bl(c)),h||(e=U({src:e,async:!0,type:"module"},n),(n=Bi.get(c))&&Kd(e,n),h=a.createElement("script"),Te(h),Xn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(c,h))}}function j_(e,n,a,o){var c=(c=ue.current)?Ml(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Jr(a.href),n=Je(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Jr(a.href);var h=Je(c).hoistableStyles,x=h.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,x),(h=c.querySelector(El(e)))?h._p||(x.instance=h,x.state.loading=5):(h=Bi.get(e),h||(h={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Bi.set(e,h)),oE(c,e,h,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=jr(a),n=Je(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Jr(e){return'href="'+Di(e)+'"'}function El(e){return'link[rel="stylesheet"]['+e+"]"}function $_(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function oE(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[se]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[se]=!0,n.onload=n.onerror=ke.bind(null,n),Xn(n,"link",a),Te(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function jr(e){return'[src="'+Di(e)+'"]'}function bl(e){return"script[async]"+e}function tx(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Di(a.href)+'"]');if(o)return n.instance=o,Te(o),o;var c=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Te(o),Xn(o,"style",c),vc(o,a.precedence,e),n.instance=o;case"stylesheet":c=Jr(a.href);var h=e.querySelector(El(c));if(h)return n.state.loading|=4,n.instance=h,Te(h),h;o=$_(a),(c=Bi.get(c))&&Zd(o,c),h=(e.ownerDocument||e).createElement("link"),Te(h);var x=h;return x._p=new Promise(function(w,I){x.onload=w,x.onerror=I}),Xn(h,"link",o),n.state.loading|=4,vc(h,a.precedence,e),n.instance=h;case"script":return h=jr(a.src),(c=e.querySelector(bl(h)))?(n.instance=c,Te(c),c):(o=a,(c=Bi.get(h))&&(o=U({},a),Kd(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),Te(c),Xn(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,vc(o,a.precedence,e));return n.instance}function vc(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,h=c,x=0;x<o.length;x++){var w=o[x];if(w.dataset.precedence===n)h=w;else if(h!==c)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Zd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Kd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var _c=null;function ex(e,n,a){if(_c===null){var o=new Map,c=_c=new Map;c.set(a,o)}else c=_c,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var h=a[c];if(!(h[$t]||h[Y]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var x=h.getAttribute(n)||"";x=e+x;var w=o.get(x);w?w.push(h):o.set(x,[h])}}return o}function Qd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function lE(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function nx(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ix(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ax(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function sx(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=ax(n),e.suspenseyImages.push(n)),e=fE.bind(e),n.decode().then(e,e))}function uE(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Jr(o.href),h=n.querySelector(El(c));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Tl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=h,Te(h);return}h=n.ownerDocument||n,o=$_(o),(c=Bi.get(c))&&Zd(o,c),h=h.createElement("link"),Te(h);var x=h;x._p=new Promise(function(w,I){x.onload=w,x.onerror=I}),Xn(h,"link",o),a.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Tl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var xc=0;function cE(e,n){return e.stylesheets&&e.count===0&&Sc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Sc(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&xc===0&&(xc=62500*R1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Sc(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>xc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function rx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Sc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Tl(){this.count--,rx(this)}function fE(){this.imgCount--,rx(this)}var yc=null;function Sc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,yc=new Map,n.forEach(hE,e),yc=null,Tl.call(e))}function hE(e,n){if(!(n.state.loading&4)){var a=yc.get(e);if(a)var o=a.get(null);else{a=new Map,yc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<c.length;h++){var x=c[h];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),h=a.get(x)||o,h===o&&a.set(null,c),a.set(x,c),this.count++,o=Tl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),h?h.parentNode.insertBefore(c,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var $r={$$typeof:K,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function dE(e,n,a,o,c,h,x,w,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gr(0),this.hiddenUpdates=gr(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=h,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function ox(e,n,a,o,c,h,x,w,I,j,lt,_t){return e=new dE(e,n,a,x,I,j,lt,_t,w),n=1,h===!0&&(n|=24),h=ri(3,null,null,n),e.current=h,h.stateNode=e,n=fh(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},mh(h),e}function lx(e){return e?(e=Tr,e):Tr}function ux(e,n,a,o,c,h){c=lx(c),o.context===null?o.context=c:o.pendingContext=c,o=as(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=ss(e,o,n),a!==null&&(ci(a,e,n),nl(a,e,n))}function cx(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Jd(e,n){cx(e,n),(e=e.alternate)&&cx(e,n)}function fx(e){if(e.tag===13||e.tag===31){var n=zs(e,67108864);n!==null&&ci(n,e,67108864),Jd(e,67108864)}}function hx(e){if(e.tag===13||e.tag===31){var n=yi();n=Bo(n);var a=zs(e,n);a!==null&&ci(a,e,n),Jd(e,n)}}var to=!0;function pE(e,n,a,o){var c=xt.T;xt.T=null;var h=Lt.p;try{Lt.p=2,jd(e,n,a,o)}finally{Lt.p=h,xt.T=c}}function mE(e,n,a,o){var c=xt.T;xt.T=null;var h=Lt.p;try{Lt.p=8,jd(e,n,a,o)}finally{Lt.p=h,xt.T=c}}function jd(e,n,a,o){if(to){var c=$d(o);if(c===null)Ld(e,n,o,Mc,a),px(e,o);else if(vE(c,e,n,a,o))o.stopPropagation();else if(px(e,o),n&4&&-1<gE.indexOf(e)){for(;c!==null;){var h=ae(c);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var x=ba(h.pendingLanes);if(x!==0){var w=h;for(w.pendingLanes|=2,w.entangledLanes|=2;x;){var I=1<<31-Ae(x);w.entanglements[1]|=I,x&=~I}pa(h),(Xe&6)===0&&(oc=Kt()+500,_l(0))}}break;case 31:case 13:w=zs(h,2),w!==null&&ci(w,h,2),cc(),Jd(h,2)}if(h=$d(o),h===null&&Ld(e,n,o,Mc,a),h===c)break;c=h}c!==null&&o.stopPropagation()}else Ld(e,n,o,null,a)}}function $d(e){return e=Bf(e),tp(e)}var Mc=null;function tp(e){if(Mc=null,e=ve(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Mc=e,null}function dx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(he()){case ye:return 2;case q:return 8;case Ot:case St:return 32;case Ft:return 268435456;default:return 32}default:return 32}}var ep=!1,vs=null,_s=null,xs=null,Al=new Map,wl=new Map,ys=[],gE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function px(e,n){switch(e){case"focusin":case"focusout":vs=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":xs=null;break;case"pointerover":case"pointerout":Al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":wl.delete(n.pointerId)}}function Rl(e,n,a,o,c,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[c]},n!==null&&(n=ae(n),n!==null&&fx(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function vE(e,n,a,o,c){switch(n){case"focusin":return vs=Rl(vs,e,n,a,o,c),!0;case"dragenter":return _s=Rl(_s,e,n,a,o,c),!0;case"mouseover":return xs=Rl(xs,e,n,a,o,c),!0;case"pointerover":var h=c.pointerId;return Al.set(h,Rl(Al.get(h)||null,e,n,a,o,c)),!0;case"gotpointercapture":return h=c.pointerId,wl.set(h,Rl(wl.get(h)||null,e,n,a,o,c)),!0}return!1}function mx(e){var n=ve(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,uu(e.priority,function(){hx(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,uu(e.priority,function(){hx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ec(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=$d(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);If=o,a.target.dispatchEvent(o),If=null}else return n=ae(a),n!==null&&fx(n),e.blockedOn=a,!1;n.shift()}return!0}function gx(e,n,a){Ec(e)&&a.delete(n)}function _E(){ep=!1,vs!==null&&Ec(vs)&&(vs=null),_s!==null&&Ec(_s)&&(_s=null),xs!==null&&Ec(xs)&&(xs=null),Al.forEach(gx),wl.forEach(gx)}function bc(e,n){e.blockedOn===n&&(e.blockedOn=null,ep||(ep=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,_E)))}var Tc=null;function vx(e){Tc!==e&&(Tc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Tc===e&&(Tc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(tp(o||a)===null)continue;break}var h=ae(a);h!==null&&(e.splice(n,3),n-=3,zh(h,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function eo(e){function n(I){return bc(I,e)}vs!==null&&bc(vs,e),_s!==null&&bc(_s,e),xs!==null&&bc(xs,e),Al.forEach(n),wl.forEach(n);for(var a=0;a<ys.length;a++){var o=ys[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<ys.length&&(a=ys[0],a.blockedOn===null);)mx(a),a.blockedOn===null&&ys.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],h=a[o+1],x=c[rt]||null;if(typeof h=="function")x||vx(a);else if(x){var w=null;if(h&&h.hasAttribute("formAction")){if(c=h,x=h[rt]||null)w=x.formAction;else if(tp(c)!==null)continue}else w=x.action;typeof w=="function"?a[o+1]=w:(a.splice(o,3),o-=3),vx(a)}}}function _x(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function np(e){this._internalRoot=e}Ac.prototype.render=np.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=yi();ux(a,o,e,n,null,null)},Ac.prototype.unmount=np.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ux(e.current,2,null,e,null,null),cc(),n[at]=null}};function Ac(e){this._internalRoot=e}Ac.prototype.unstable_scheduleHydration=function(e){if(e){var n=lu();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ys.length&&n!==0&&n<ys[a].priority;a++);ys.splice(a,0,e),a===0&&mx(e)}};var xx=t.version;if(xx!=="19.3.1")throw Error(s(527,xx,"19.3.1"));Lt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var xE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wc.isDisabled&&wc.supportsFiber)try{ne=wc.inject(xE),kt=wc}catch{}}return Dl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",c=lv,h=uv,x=cv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=ox(e,1,!1,null,null,a,o,null,c,h,x,_x),e[at]=n.current,Ud(e),new np(n)},Dl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,c="",h=lv,x=uv,w=cv,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=ox(e,1,!0,n,a??null,o,c,I,h,x,w,_x),n.context=lx(null),a=n.current,o=yi(),o=Bo(o),c=as(o),c.callback=null,ss(a,c,o),a=o,n.current.lanes=a,ia(n,a),pa(n),e[at]=n.current,Ud(e),new Ac(n)},Dl.version="19.3.1",Dl}var Cx;function CE(){if(Cx)return ap.exports;Cx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),ap.exports=RE(),ap.exports}var DE=CE(),Wn=Wm();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ym="185",NE=0,Dx=1,UE=2,rf=1,LE=2,Vl=3,Ai=0,yn=1,Gi=2,xa=0,Eo=1,on=2,Nx=3,Ux=4,OE=5,sr=100,PE=101,zE=102,IE=103,BE=104,FE=200,HE=201,GE=202,VE=203,Kp=204,Qp=205,XE=206,kE=207,WE=208,YE=209,qE=210,ZE=211,KE=212,QE=213,JE=214,Jp=0,jp=1,$p=2,Ao=3,tm=4,em=5,nm=6,im=7,qy=0,jE=1,$E=2,ya=0,Zy=1,Ky=2,Qy=3,qm=4,Jy=5,jy=6,$y=7,tS=300,ur=301,wo=302,up=303,cp=304,bf=306,am=1e3,Xa=1001,sm=1002,Yn=1003,tb=1004,Rc=1005,Qn=1006,fp=1007,or=1008,Ti=1009,eS=1010,nS=1011,Ql=1012,Zm=1013,Ma=1014,ta=1015,wi=1016,Km=1017,Qm=1018,Jl=1020,iS=35902,aS=35899,sS=1021,rS=1022,ea=1023,Ya=1026,lr=1027,Jm=1028,jm=1029,cr=1030,$m=1031,t0=1033,of=33776,lf=33777,uf=33778,cf=33779,rm=35840,om=35841,lm=35842,um=35843,cm=36196,fm=37492,hm=37496,dm=37488,pm=37489,mf=37490,mm=37491,gm=37808,vm=37809,_m=37810,xm=37811,ym=37812,Sm=37813,Mm=37814,Em=37815,bm=37816,Tm=37817,Am=37818,wm=37819,Rm=37820,Cm=37821,Dm=36492,Nm=36494,Um=36495,Lm=36283,Om=36284,gf=36285,Pm=36286,eb=3200,zm=0,nb=1,Rs="",Hi="srgb",vf="srgb-linear",_f="linear",Ke="srgb",no=7680,Lx=519,ib=512,ab=513,sb=514,e0=515,rb=516,ob=517,n0=518,lb=519,Im=35044,Ox="300 es",_a=2e3,jl=2001;function ub(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function xf(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cb(){const r=xf("canvas");return r.style.display="block",r}const Px={};function yf(...r){const t="THREE."+r.shift();console.log(t,...r)}function oS(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function me(...r){r=oS(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...r)}}function ze(...r){r=oS(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...r)}}function bo(...r){const t=r.join(" ");t in Px||(Px[t]=!0,me(...r))}function fb(r,t,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const hb={[Jp]:jp,[$p]:nm,[tm]:im,[Ao]:em,[jp]:Jp,[nm]:$p,[im]:tm,[em]:Ao};class hr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,f=l.length;u<f;u++)l[u].call(this,t);t.target=null}}}const Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zx=1234567;const Wl=Math.PI/180,$l=180/Math.PI;function Sa(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Zn[r&255]+Zn[r>>8&255]+Zn[r>>16&255]+Zn[r>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[i&63|128]+Zn[i>>8&255]+"-"+Zn[i>>16&255]+Zn[i>>24&255]+Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]).toLowerCase()}function Ne(r,t,i){return Math.max(t,Math.min(i,r))}function i0(r,t){return(r%t+t)%t}function db(r,t,i,s,l){return s+(r-t)*(l-s)/(i-t)}function pb(r,t,i){return r!==t?(i-r)/(t-r):0}function Yl(r,t,i){return(1-i)*r+i*t}function mb(r,t,i,s){return Yl(r,t,1-Math.exp(-i*s))}function gb(r,t=1){return t-Math.abs(i0(r,t*2)-t)}function vb(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*(3-2*r))}function _b(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*r*(r*(r*6-15)+10))}function xb(r,t){return r+Math.floor(Math.random()*(t-r+1))}function yb(r,t){return r+Math.random()*(t-r)}function Sb(r){return r*(.5-Math.random())}function Mb(r){r!==void 0&&(zx=r);let t=zx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eb(r){return r*Wl}function bb(r){return r*$l}function Tb(r){return(r&r-1)===0&&r!==0}function Ab(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wb(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Rb(r,t,i,s,l){const u=Math.cos,f=Math.sin,d=u(i/2),p=f(i/2),m=u((t+s)/2),_=f((t+s)/2),g=u((t-s)/2),v=f((t-s)/2),y=u((s-t)/2),E=f((s-t)/2);switch(l){case"XYX":r.set(d*_,p*g,p*v,d*m);break;case"YZY":r.set(p*v,d*_,p*g,d*m);break;case"ZXZ":r.set(p*g,p*v,d*_,d*m);break;case"XZX":r.set(d*_,p*E,p*y,d*m);break;case"YXY":r.set(p*y,d*_,p*E,d*m);break;case"ZYZ":r.set(p*E,p*y,d*_,d*m);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function $i(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const fi={DEG2RAD:Wl,RAD2DEG:$l,generateUUID:Sa,clamp:Ne,euclideanModulo:i0,mapLinear:db,inverseLerp:pb,lerp:Yl,damp:mb,pingpong:gb,smoothstep:vb,smootherstep:_b,randInt:xb,randFloat:yb,randFloatSpread:Sb,seededRandom:Mb,degToRad:Eb,radToDeg:bb,isPowerOfTwo:Tb,ceilPowerOfTwo:Ab,floorPowerOfTwo:wb,setQuaternionFromProperEuler:Rb,normalize:Qe,denormalize:$i},h0=class h0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ne(this.x,t.x,i.x),this.y=Ne(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ne(this.x,t,i),this.y=Ne(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ne(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,f=this.y-t.y;return this.x=u*s-f*l+t.x,this.y=u*l+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};h0.prototype.isVector2=!0;let Ct=h0;class ka{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,f,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],v=u[f+0],y=u[f+1],E=u[f+2],C=u[f+3];if(g!==C||p!==v||m!==y||_!==E){let M=p*v+m*y+_*E+g*C;M<0&&(v=-v,y=-y,E=-E,C=-C,M=-M);let S=1-d;if(M<.9995){const D=Math.acos(M),L=Math.sin(D);S=Math.sin(S*D)/L,d=Math.sin(d*D)/L,p=p*S+v*d,m=m*S+y*d,_=_*S+E*d,g=g*S+C*d}else{p=p*S+v*d,m=m*S+y*d,_=_*S+E*d,g=g*S+C*d;const D=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=D,m*=D,_*=D,g*=D}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,u,f){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=u[f],v=u[f+1],y=u[f+2],E=u[f+3];return t[i]=d*E+_*g+p*y-m*v,t[i+1]=p*E+_*v+m*g-d*y,t[i+2]=m*E+_*y+d*v-p*g,t[i+3]=_*E-d*g-p*v-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(u/2),v=p(s/2),y=p(l/2),E=p(u/2);switch(f){case"XYZ":this._x=v*_*g+m*y*E,this._y=m*y*g-v*_*E,this._z=m*_*E+v*y*g,this._w=m*_*g-v*y*E;break;case"YXZ":this._x=v*_*g+m*y*E,this._y=m*y*g-v*_*E,this._z=m*_*E-v*y*g,this._w=m*_*g+v*y*E;break;case"ZXY":this._x=v*_*g-m*y*E,this._y=m*y*g+v*_*E,this._z=m*_*E+v*y*g,this._w=m*_*g-v*y*E;break;case"ZYX":this._x=v*_*g-m*y*E,this._y=m*y*g+v*_*E,this._z=m*_*E-v*y*g,this._w=m*_*g+v*y*E;break;case"YZX":this._x=v*_*g+m*y*E,this._y=m*y*g+v*_*E,this._z=m*_*E-v*y*g,this._w=m*_*g-v*y*E;break;case"XZY":this._x=v*_*g-m*y*E,this._y=m*y*g-v*_*E,this._z=m*_*E+v*y*g,this._w=m*_*g+v*y*E;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],f=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=s+d+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(_-p)*y,this._y=(u-m)*y,this._z=(f-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(_-p)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(u+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(u-m)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(f-l)/y,this._x=(u+m)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,f=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+f*d+l*m-u*p,this._y=l*_+f*p+u*d-s*m,this._z=u*_+f*m+s*p-l*d,this._w=f*_-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,f=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,u=-u,f=-f,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+f*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+f*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const d0=class d0{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ix.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ix.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,f=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*f,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*f,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*l-d*s),_=2*(d*i-u*l),g=2*(u*s-f*i);return this.x=i+p*m+f*g-d*_,this.y=s+p*_+d*m-u*g,this.z=l+p*g+u*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ne(this.x,t.x,i.x),this.y=Ne(this.y,t.y,i.y),this.z=Ne(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ne(this.x,t,i),this.y=Ne(this.y,t,i),this.z=Ne(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,f=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*f-s*p,this.z=s*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return hp.copy(this).projectOnVector(t),this.sub(hp)}reflect(t){return this.sub(hp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ne(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};d0.prototype.isVector3=!0;let G=d0;const hp=new G,Ix=new ka,p0=class p0{constructor(t,i,s,l,u,f,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,f,d,p,m)}set(t,i,s,l,u,f,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,f=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],v=s[2],y=s[5],E=s[8],C=l[0],M=l[3],S=l[6],D=l[1],L=l[4],A=l[7],O=l[2],N=l[5],U=l[8];return u[0]=f*C+d*D+p*O,u[3]=f*M+d*L+p*N,u[6]=f*S+d*A+p*U,u[1]=m*C+_*D+g*O,u[4]=m*M+_*L+g*N,u[7]=m*S+_*A+g*U,u[2]=v*C+y*D+E*O,u[5]=v*M+y*L+E*N,u[8]=v*S+y*A+E*U,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*d*m-s*u*_+s*d*p+l*u*m-l*f*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*f-d*m,v=d*p-_*u,y=m*u-f*p,E=i*g+s*v+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=g*C,t[1]=(l*m-_*s)*C,t[2]=(d*s-l*f)*C,t[3]=v*C,t[4]=(_*i-l*p)*C,t[5]=(l*u-d*i)*C,t[6]=y*C,t[7]=(s*p-m*i)*C,t[8]=(f*i-s*u)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,f,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*f+m*d)+f+t,-l*m,l*p,-l*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dp.makeScale(t,i)),this}rotate(t){return bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dp.makeRotation(-t)),this}translate(t,i){return bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};p0.prototype.isMatrix3=!0;let Me=p0;const dp=new Me,Bx=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fx=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cb(){const r={enabled:!0,workingColorSpace:vf,spaces:{},convert:function(l,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===Ke&&(l.r=Wa(l.r),l.g=Wa(l.g),l.b=Wa(l.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Ke&&(l.r=To(l.r),l.g=To(l.g),l.b=To(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Rs?_f:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,f){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,u)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[vf]:{primaries:t,whitePoint:s,transfer:_f,toXYZ:Bx,fromXYZ:Fx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Hi},outputColorSpaceConfig:{drawingBufferColorSpace:Hi}},[Hi]:{primaries:t,whitePoint:s,transfer:Ke,toXYZ:Bx,fromXYZ:Fx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Hi}}}),r}const Ie=Cb();function Wa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function To(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let io;class Db{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{io===void 0&&(io=xf("canvas")),io.width=t.width,io.height=t.height;const l=io.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=io}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=xf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let f=0;f<u.length;f++)u[f]=Wa(u[f]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Wa(i[s]/255)*255):i[s]=Wa(i[s]);return{data:i,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nb=0;class a0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Sa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?u.push(pp(l[f].image)):u.push(pp(l[f]))}else u=pp(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function pp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Db.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}let Ub=0;const mp=new G;class Jn extends hr{constructor(t=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=Xa,l=Xa,u=Qn,f=or,d=ea,p=Ti,m=Jn.DEFAULT_ANISOTROPY,_=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Sa(),this.name="",this.source=new a0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){me(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){me(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case am:t.x=t.x-Math.floor(t.x);break;case Xa:t.x=t.x<0?0:1;break;case sm:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case am:t.y=t.y-Math.floor(t.y);break;case Xa:t.y=t.y<0?0:1;break;case sm:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=tS;Jn.DEFAULT_ANISOTROPY=1;const m0=class m0{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*u,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*u,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*u,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],y=p[5],E=p[9],C=p[2],M=p[6],S=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-C)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+C)<.1&&Math.abs(E+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,A=(y+1)/2,O=(S+1)/2,N=(_+v)/4,U=(g+C)/4,b=(E+M)/4;return L>A&&L>O?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=N/s,u=U/s):A>O?A<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(A),s=N/l,u=b/l):O<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(O),s=U/u,l=b/u),this.set(s,l,u,i),this}let D=Math.sqrt((M-E)*(M-E)+(g-C)*(g-C)+(v-_)*(v-_));return Math.abs(D)<.001&&(D=1),this.x=(M-E)/D,this.y=(g-C)/D,this.z=(v-_)/D,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ne(this.x,t.x,i.x),this.y=Ne(this.y,t.y,i.y),this.z=Ne(this.z,t.z,i.z),this.w=Ne(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ne(this.x,t,i),this.y=Ne(this.y,t,i),this.z=Ne(this.z,t,i),this.w=Ne(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};m0.prototype.isVector4=!0;let un=m0;class Lb extends hr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new un(0,0,t,i),this.scissorTest=!1,this.viewport=new un(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:s.depth},u=new Jn(l),f=s.count;for(let d=0;d<f;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new a0(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends Lb{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class lS extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ob extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ef=class Ef{constructor(t,i,s,l,u,f,d,p,m,_,g,v,y,E,C,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,f,d,p,m,_,g,v,y,E,C,M)}set(t,i,s,l,u,f,d,p,m,_,g,v,y,E,C,M){const S=this.elements;return S[0]=t,S[4]=i,S[8]=s,S[12]=l,S[1]=u,S[5]=f,S[9]=d,S[13]=p,S[2]=m,S[6]=_,S[10]=g,S[14]=v,S[3]=y,S[7]=E,S[11]=C,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ef().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/ao.setFromMatrixColumn(t,0).length(),u=1/ao.setFromMatrixColumn(t,1).length(),f=1/ao.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,f=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=f*_,y=f*g,E=d*_,C=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=y+E*m,i[5]=v-C*m,i[9]=-d*p,i[2]=C-v*m,i[6]=E+y*m,i[10]=f*p}else if(t.order==="YXZ"){const v=p*_,y=p*g,E=m*_,C=m*g;i[0]=v+C*d,i[4]=E*d-y,i[8]=f*m,i[1]=f*g,i[5]=f*_,i[9]=-d,i[2]=y*d-E,i[6]=C+v*d,i[10]=f*p}else if(t.order==="ZXY"){const v=p*_,y=p*g,E=m*_,C=m*g;i[0]=v-C*d,i[4]=-f*g,i[8]=E+y*d,i[1]=y+E*d,i[5]=f*_,i[9]=C-v*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const v=f*_,y=f*g,E=d*_,C=d*g;i[0]=p*_,i[4]=E*m-y,i[8]=v*m+C,i[1]=p*g,i[5]=C*m+v,i[9]=y*m-E,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const v=f*p,y=f*m,E=d*p,C=d*m;i[0]=p*_,i[4]=C-v*g,i[8]=E*g+y,i[1]=g,i[5]=f*_,i[9]=-d*_,i[2]=-m*_,i[6]=y*g+E,i[10]=v-C*g}else if(t.order==="XZY"){const v=f*p,y=f*m,E=d*p,C=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+C,i[5]=f*_,i[9]=y*g-E,i[2]=E*g-y,i[6]=d*_,i[10]=C*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pb,t,zb)}lookAt(t,i,s){const l=this.elements;return Mi.subVectors(t,i),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Ms.crossVectors(s,Mi),Ms.lengthSq()===0&&(Math.abs(s.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Ms.crossVectors(s,Mi)),Ms.normalize(),Cc.crossVectors(Mi,Ms),l[0]=Ms.x,l[4]=Cc.x,l[8]=Mi.x,l[1]=Ms.y,l[5]=Cc.y,l[9]=Mi.y,l[2]=Ms.z,l[6]=Cc.z,l[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,f=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],v=s[9],y=s[13],E=s[2],C=s[6],M=s[10],S=s[14],D=s[3],L=s[7],A=s[11],O=s[15],N=l[0],U=l[4],b=l[8],z=l[12],F=l[1],B=l[5],Q=l[9],ut=l[13],gt=l[2],K=l[6],W=l[10],k=l[14],nt=l[3],mt=l[7],Mt=l[11],Dt=l[15];return u[0]=f*N+d*F+p*gt+m*nt,u[4]=f*U+d*B+p*K+m*mt,u[8]=f*b+d*Q+p*W+m*Mt,u[12]=f*z+d*ut+p*k+m*Dt,u[1]=_*N+g*F+v*gt+y*nt,u[5]=_*U+g*B+v*K+y*mt,u[9]=_*b+g*Q+v*W+y*Mt,u[13]=_*z+g*ut+v*k+y*Dt,u[2]=E*N+C*F+M*gt+S*nt,u[6]=E*U+C*B+M*K+S*mt,u[10]=E*b+C*Q+M*W+S*Mt,u[14]=E*z+C*ut+M*k+S*Dt,u[3]=D*N+L*F+A*gt+O*nt,u[7]=D*U+L*B+A*K+O*mt,u[11]=D*b+L*Q+A*W+O*Mt,u[15]=D*z+L*ut+A*k+O*Dt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],f=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],y=t[14],E=t[3],C=t[7],M=t[11],S=t[15],D=p*y-m*v,L=d*y-m*g,A=d*v-p*g,O=f*y-m*_,N=f*v-p*_,U=f*g-d*_;return i*(C*D-M*L+S*A)-s*(E*D-M*O+S*N)+l*(E*L-C*O+S*U)-u*(E*A-C*N+M*U)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],f=t[5],d=t[9],p=t[2],m=t[6],_=t[10];return i*(f*_-d*m)-s*(u*_-d*p)+l*(u*m-f*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],y=t[11],E=t[12],C=t[13],M=t[14],S=t[15],D=i*d-s*f,L=i*p-l*f,A=i*m-u*f,O=s*p-l*d,N=s*m-u*d,U=l*m-u*p,b=_*C-g*E,z=_*M-v*E,F=_*S-y*E,B=g*M-v*C,Q=g*S-y*C,ut=v*S-y*M,gt=D*ut-L*Q+A*B+O*F-N*z+U*b;if(gt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/gt;return t[0]=(d*ut-p*Q+m*B)*K,t[1]=(l*Q-s*ut-u*B)*K,t[2]=(C*U-M*N+S*O)*K,t[3]=(v*N-g*U-y*O)*K,t[4]=(p*F-f*ut-m*z)*K,t[5]=(i*ut-l*F+u*z)*K,t[6]=(M*A-E*U-S*L)*K,t[7]=(_*U-v*A+y*L)*K,t[8]=(f*Q-d*F+m*b)*K,t[9]=(s*F-i*Q-u*b)*K,t[10]=(E*N-C*A+S*D)*K,t[11]=(g*A-_*N-y*D)*K,t[12]=(d*z-f*B-p*b)*K,t[13]=(i*B-s*z+l*b)*K,t[14]=(C*L-E*O-M*D)*K,t[15]=(_*O-g*L+v*D)*K,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,f=t.x,d=t.y,p=t.z,m=u*f,_=u*d;return this.set(m*f+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*f,0,m*p-l*d,_*p+l*f,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,f){return this.set(1,s,u,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,f=i._y,d=i._z,p=i._w,m=u+u,_=f+f,g=d+d,v=u*m,y=u*_,E=u*g,C=f*_,M=f*g,S=d*g,D=p*m,L=p*_,A=p*g,O=s.x,N=s.y,U=s.z;return l[0]=(1-(C+S))*O,l[1]=(y+A)*O,l[2]=(E-L)*O,l[3]=0,l[4]=(y-A)*N,l[5]=(1-(v+S))*N,l[6]=(M+D)*N,l[7]=0,l[8]=(E+L)*U,l[9]=(M-D)*U,l[10]=(1-(v+C))*U,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let f=ao.set(l[0],l[1],l[2]).length();const d=ao.set(l[4],l[5],l[6]).length(),p=ao.set(l[8],l[9],l[10]).length();u<0&&(f=-f),Qi.copy(this);const m=1/f,_=1/d,g=1/p;return Qi.elements[0]*=m,Qi.elements[1]*=m,Qi.elements[2]*=m,Qi.elements[4]*=_,Qi.elements[5]*=_,Qi.elements[6]*=_,Qi.elements[8]*=g,Qi.elements[9]*=g,Qi.elements[10]*=g,i.setFromRotationMatrix(Qi),s.x=f,s.y=d,s.z=p,this}makePerspective(t,i,s,l,u,f,d=_a,p=!1){const m=this.elements,_=2*u/(i-t),g=2*u/(s-l),v=(i+t)/(i-t),y=(s+l)/(s-l);let E,C;if(p)E=u/(f-u),C=f*u/(f-u);else if(d===_a)E=-(f+u)/(f-u),C=-2*f*u/(f-u);else if(d===jl)E=-f/(f-u),C=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,f,d=_a,p=!1){const m=this.elements,_=2/(i-t),g=2/(s-l),v=-(i+t)/(i-t),y=-(s+l)/(s-l);let E,C;if(p)E=1/(f-u),C=f/(f-u);else if(d===_a)E=-2/(f-u),C=-(f+u)/(f-u);else if(d===jl)E=-1/(f-u),C=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=E,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Ef.prototype.isMatrix4=!0;let $e=Ef;const ao=new G,Qi=new $e,Pb=new G(0,0,0),zb=new G(1,1,1),Ms=new G,Cc=new G,Mi=new G,Hx=new $e,Gx=new ka;class Ds{constructor(t=0,i=0,s=0,l=Ds.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],f=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],v=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ne(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,y),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Hx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Gx.setFromEuler(this),this.setFromQuaternion(Gx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ds.DEFAULT_ORDER="XYZ";class uS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ib=0;const Vx=new G,so=new ka,Ba=new $e,Dc=new G,Nl=new G,Bb=new G,Fb=new ka,Xx=new G(1,0,0),kx=new G(0,1,0),Wx=new G(0,0,1),Yx={type:"added"},Hb={type:"removed"},ro={type:"childadded",child:null},gp={type:"childremoved",child:null};class Nn extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const t=new G,i=new Ds,s=new ka,l=new G(1,1,1);function u(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new Me}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return so.setFromAxisAngle(t,i),this.quaternion.multiply(so),this}rotateOnWorldAxis(t,i){return so.setFromAxisAngle(t,i),this.quaternion.premultiply(so),this}rotateX(t){return this.rotateOnAxis(Xx,t)}rotateY(t){return this.rotateOnAxis(kx,t)}rotateZ(t){return this.rotateOnAxis(Wx,t)}translateOnAxis(t,i){return Vx.copy(t).applyQuaternion(this.quaternion),this.position.add(Vx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Xx,t)}translateY(t){return this.translateOnAxis(kx,t)}translateZ(t){return this.translateOnAxis(Wx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ba.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Dc.copy(t):Dc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ba.lookAt(Nl,Dc,this.up):Ba.lookAt(Dc,Nl,this.up),this.quaternion.setFromRotationMatrix(Ba),l&&(Ba.extractRotation(l.matrixWorld),so.setFromRotationMatrix(Ba),this.quaternion.premultiply(so.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yx),ro.child=t,this.dispatchEvent(ro),ro.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Hb),gp.child=t,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ba.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ba.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ba),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yx),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,t,Bb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,Fb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),y=f(t.animations),E=f(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function f(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Nn.DEFAULT_UP=new G(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _n extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gb={type:"move"};class vp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const C of t.hand.values()){const M=i.getJointPose(C,s),S=this._getHandJoint(m,C);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),y=.02,E=.005;m.inputState.pinching&&v>y+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=y-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Gb)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new _n;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const cS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function _p(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ie.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ie.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ie.workingColorSpace){if(t=i0(t,1),i=Ne(i,0,1),s=Ne(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,f=2*s-u;this.r=_p(f,u,t+1/3),this.g=_p(f,u,t),this.b=_p(f,u,t-1/3)}return Ie.colorSpaceToWorking(this,l),this}setStyle(t,i=Hi){function s(u){u!==void 0&&parseFloat(u)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:me("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Hi){const s=cS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wa(t.r),this.g=Wa(t.g),this.b=Wa(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hi){return Ie.workingToColorSpace(Kn.copy(this),t),Math.round(Ne(Kn.r*255,0,255))*65536+Math.round(Ne(Kn.g*255,0,255))*256+Math.round(Ne(Kn.b*255,0,255))}getHexString(t=Hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ie.workingColorSpace){Ie.workingToColorSpace(Kn.copy(this),i);const s=Kn.r,l=Kn.g,u=Kn.b,f=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const _=(d+f)/2;if(d===f)p=0,m=0;else{const g=f-d;switch(m=_<=.5?g/(f+d):g/(2-f-d),f){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Ie.workingColorSpace){return Ie.workingToColorSpace(Kn.copy(this),i),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Hi){Ie.workingToColorSpace(Kn.copy(this),t);const i=Kn.r,s=Kn.g,l=Kn.b;return t!==Hi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+i,Es.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Es),t.getHSL(Nc);const s=Yl(Es.h,Nc.h,i),l=Yl(Es.s,Nc.s,i),u=Yl(Es.l,Nc.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kn=new le;le.NAMES=cS;class Tf{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(t),this.density=i}clone(){return new Tf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vb extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ji=new G,Fa=new G,xp=new G,Ha=new G,oo=new G,lo=new G,qx=new G,yp=new G,Sp=new G,Mp=new G,Ep=new un,bp=new un,Tp=new un;class Vi{constructor(t=new G,i=new G,s=new G){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ji.subVectors(t,i),l.cross(Ji);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){Ji.subVectors(l,i),Fa.subVectors(s,i),xp.subVectors(t,i);const f=Ji.dot(Ji),d=Ji.dot(Fa),p=Ji.dot(xp),m=Fa.dot(Fa),_=Fa.dot(xp),g=f*m-d*d;if(g===0)return u.set(0,0,0),null;const v=1/g,y=(m*p-d*_)*v,E=(f*_-d*p)*v;return u.set(1-y-E,E,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ha)===null?!1:Ha.x>=0&&Ha.y>=0&&Ha.x+Ha.y<=1}static getInterpolation(t,i,s,l,u,f,d,p){return this.getBarycoord(t,i,s,l,Ha)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ha.x),p.addScaledVector(f,Ha.y),p.addScaledVector(d,Ha.z),p)}static getInterpolatedAttribute(t,i,s,l,u,f){return Ep.setScalar(0),bp.setScalar(0),Tp.setScalar(0),Ep.fromBufferAttribute(t,i),bp.fromBufferAttribute(t,s),Tp.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(Ep,u.x),f.addScaledVector(bp,u.y),f.addScaledVector(Tp,u.z),f}static isFrontFacing(t,i,s,l){return Ji.subVectors(s,i),Fa.subVectors(t,i),Ji.cross(Fa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),Ji.cross(Fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Vi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return Vi.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return Vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let f,d;oo.subVectors(l,s),lo.subVectors(u,s),yp.subVectors(t,s);const p=oo.dot(yp),m=lo.dot(yp);if(p<=0&&m<=0)return i.copy(s);Sp.subVectors(t,l);const _=oo.dot(Sp),g=lo.dot(Sp);if(_>=0&&g<=_)return i.copy(l);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(s).addScaledVector(oo,f);Mp.subVectors(t,u);const y=oo.dot(Mp),E=lo.dot(Mp);if(E>=0&&y<=E)return i.copy(u);const C=y*m-p*E;if(C<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(lo,d);const M=_*E-y*g;if(M<=0&&g-_>=0&&y-E>=0)return qx.subVectors(u,l),d=(g-_)/(g-_+(y-E)),i.copy(l).addScaledVector(qx,d);const S=1/(M+C+v);return f=C*S,d=v*S,i.copy(s).addScaledVector(oo,f).addScaledVector(lo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class dr{constructor(t=new G(1/0,1/0,1/0),i=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ji.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ji.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ji.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=u.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,ji):ji.fromBufferAttribute(u,f),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Uc.copy(s.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}const l=t.children;for(let u=0,f=l.length;u<f;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ul),Lc.subVectors(this.max,Ul),uo.subVectors(t.a,Ul),co.subVectors(t.b,Ul),fo.subVectors(t.c,Ul),bs.subVectors(co,uo),Ts.subVectors(fo,co),tr.subVectors(uo,fo);let i=[0,-bs.z,bs.y,0,-Ts.z,Ts.y,0,-tr.z,tr.y,bs.z,0,-bs.x,Ts.z,0,-Ts.x,tr.z,0,-tr.x,-bs.y,bs.x,0,-Ts.y,Ts.x,0,-tr.y,tr.x,0];return!Ap(i,uo,co,fo,Lc)||(i=[1,0,0,0,1,0,0,0,1],!Ap(i,uo,co,fo,Lc))?!1:(Oc.crossVectors(bs,Ts),i=[Oc.x,Oc.y,Oc.z],Ap(i,uo,co,fo,Lc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ga),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ga=[new G,new G,new G,new G,new G,new G,new G,new G],ji=new G,Uc=new dr,uo=new G,co=new G,fo=new G,bs=new G,Ts=new G,tr=new G,Ul=new G,Lc=new G,Oc=new G,er=new G;function Ap(r,t,i,s,l){for(let u=0,f=r.length-3;u<=f;u+=3){er.fromArray(r,u);const d=l.x*Math.abs(er.x)+l.y*Math.abs(er.y)+l.z*Math.abs(er.z),p=t.dot(er),m=i.dot(er),_=s.dot(er);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const Rn=new G,Pc=new Ct;let Xb=0;class pn extends hr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xb++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Im,this.updateRanges=[],this.gpuType=ta,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Pc.fromBufferAttribute(this,i),Pc.applyMatrix3(t),this.setXY(i,Pc.x,Pc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix3(t),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix4(t),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyNormalMatrix(t),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.transformDirection(t),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Qe(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=$i(i,this.array)),i}setX(t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=$i(i,this.array)),i}setY(t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=$i(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=$i(i,this.array)),i}setW(t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array),l=Qe(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array),l=Qe(l,this.array),u=Qe(u,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Im&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class fS extends pn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class hS extends pn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class an extends pn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const kb=new dr,Ll=new G,wp=new G;class Uo{constructor(t=new G,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):kb.setFromPoints(t).getCenter(s);let l=0;for(let u=0,f=t.length;u<f;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ll.subVectors(t,this.center);const i=Ll.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ll,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ll.copy(t.center).add(wp)),this.expandByPoint(Ll.copy(t.center).sub(wp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wb=0;const Fi=new $e,Rp=new Nn,ho=new G,Ei=new dr,Ol=new dr,Bn=new G;class Mn extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=Sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ub(t)?hS:fS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new Me().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,i,s){return Fi.makeTranslation(t,i,s),this.applyMatrix4(Fi),this}scale(t,i,s){return Fi.makeScale(t,i,s),this.applyMatrix4(Fi),this}lookAt(t){return Rp.lookAt(t),Rp.updateMatrix(),this.applyMatrix4(Rp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const f=t[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new an(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ei.setFromBufferAttribute(u),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const s=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),i)for(let u=0,f=i.length;u<f;u++){const d=i[u];Ol.setFromBufferAttribute(d),this.morphTargetsRelative?(Bn.addVectors(Ei.min,Ol.min),Ei.expandByPoint(Bn),Bn.addVectors(Ei.max,Ol.max),Ei.expandByPoint(Bn)):(Ei.expandByPoint(Ol.min),Ei.expandByPoint(Ol.max))}Ei.getCenter(s);let l=0;for(let u=0,f=t.count;u<f;u++)Bn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(Bn));if(i)for(let u=0,f=i.length;u<f;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Bn.fromBufferAttribute(d,m),p&&(ho.fromBufferAttribute(t,m),Bn.add(ho)),l=Math.max(l,s.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new pn(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));const d=[],p=[];for(let b=0;b<s.count;b++)d[b]=new G,p[b]=new G;const m=new G,_=new G,g=new G,v=new Ct,y=new Ct,E=new Ct,C=new G,M=new G;function S(b,z,F){m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,z),g.fromBufferAttribute(s,F),v.fromBufferAttribute(u,b),y.fromBufferAttribute(u,z),E.fromBufferAttribute(u,F),_.sub(m),g.sub(m),y.sub(v),E.sub(v);const B=1/(y.x*E.y-E.x*y.y);isFinite(B)&&(C.copy(_).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(B),M.copy(g).multiplyScalar(y.x).addScaledVector(_,-E.x).multiplyScalar(B),d[b].add(C),d[z].add(C),d[F].add(C),p[b].add(M),p[z].add(M),p[F].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let b=0,z=D.length;b<z;++b){const F=D[b],B=F.start,Q=F.count;for(let ut=B,gt=B+Q;ut<gt;ut+=3)S(t.getX(ut+0),t.getX(ut+1),t.getX(ut+2))}const L=new G,A=new G,O=new G,N=new G;function U(b){O.fromBufferAttribute(l,b),N.copy(O);const z=d[b];L.copy(z),L.sub(O.multiplyScalar(O.dot(z))).normalize(),A.crossVectors(N,z);const B=A.dot(p[b])<0?-1:1;f.setXYZW(b,L.x,L.y,L.z,B)}for(let b=0,z=D.length;b<z;++b){const F=D[b],B=F.start,Q=F.count;for(let ut=B,gt=B+Q;ut<gt;ut+=3)U(t.getX(ut+0)),U(t.getX(ut+1)),U(t.getX(ut+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new pn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,y=s.count;v<y;v++)s.setXYZ(v,0,0,0);const l=new G,u=new G,f=new G,d=new G,p=new G,m=new G,_=new G,g=new G;if(t)for(let v=0,y=t.count;v<y;v+=3){const E=t.getX(v+0),C=t.getX(v+1),M=t.getX(v+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,M),_.subVectors(f,u),g.subVectors(l,u),_.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let v=0,y=i.count;v<y;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,u),g.subVectors(l,u),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Bn.fromBufferAttribute(t,i),Bn.normalize(),t.setXYZ(i,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let y=0,E=0;for(let C=0,M=p.length;C<M;C++){d.isInterleavedBufferAttribute?y=p[C]*d.data.stride+d.offset:y=p[C]*_;for(let S=0;S<_;S++)v[E++]=m[y++]}return new pn(v,_,g)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Mn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],y=t(v,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const y=m[g];_.push(y.toJSON(t.data))}_.length>0&&(l[p]=_,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,y=g.length;v<y;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yb{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Im,this.updateRanges=[],this.version=0,this.uuid=Sa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ni=new G;class Sf{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)ni.fromBufferAttribute(this,i),ni.applyMatrix4(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ni.fromBufferAttribute(this,i),ni.applyNormalMatrix(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ni.fromBufferAttribute(this,i),ni.transformDirection(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Qe(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=$i(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=$i(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=$i(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=$i(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array),l=Qe(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t=t*this.data.stride+this.offset,this.normalized&&(i=Qe(i,this.array),s=Qe(s,this.array),l=Qe(l,this.array),u=Qe(u,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=u,this}clone(t){if(t===void 0){yf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new pn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let qb=0;class pr extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=Sa(),this.name="",this.type="Material",this.blending=Eo,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kp,this.blendDst=Qp,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){me(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){me(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Eo&&(s.blending=this.blending),this.side!==Ai&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kp&&(s.blendSrc=this.blendSrc),this.blendDst!==Qp&&(s.blendDst=this.blendDst),this.blendEquation!==sr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==no&&(s.stencilFail=this.stencilFail),this.stencilZFail!==no&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==no&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const f=[];for(const d in u){const p=u[d];delete p.metadata,f.push(p)}return f}if(i){const u=l(t.textures),f=l(t.images);u.length>0&&(s.textures=u),f.length>0&&(s.images=f)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ct().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dS extends pr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let po;const Pl=new G,mo=new G,go=new G,vo=new Ct,zl=new Ct,pS=new $e,zc=new G,Il=new G,Ic=new G,Zx=new Ct,Cp=new Ct,Kx=new Ct;class Zb extends Nn{constructor(t=new dS){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new Mn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Yb(i,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new Sf(s,3,0,!1)),po.setAttribute("uv",new Sf(s,2,3,!1))}this.geometry=po,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,i){t.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),pS.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const f=this.center;Bc(zc.set(-.5,-.5,0),go,f,mo,l,u),Bc(Il.set(.5,-.5,0),go,f,mo,l,u),Bc(Ic.set(.5,.5,0),go,f,mo,l,u),Zx.set(0,0),Cp.set(1,0),Kx.set(1,1);let d=t.ray.intersectTriangle(zc,Il,Ic,!1,Pl);if(d===null&&(Bc(Il.set(-.5,.5,0),go,f,mo,l,u),Cp.set(0,1),d=t.ray.intersectTriangle(zc,Ic,Il,!1,Pl),d===null))return;const p=t.ray.origin.distanceTo(Pl);p<t.near||p>t.far||i.push({distance:p,point:Pl.clone(),uv:Vi.getInterpolation(Pl,zc,Il,Ic,Zx,Cp,Kx,new Ct),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bc(r,t,i,s,l,u){vo.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(zl.x=u*vo.x-l*vo.y,zl.y=l*vo.x+u*vo.y):zl.copy(vo),r.copy(t),r.x+=zl.x,r.y+=zl.y,r.applyMatrix4(pS)}const Va=new G,Dp=new G,Fc=new G,As=new G,Np=new G,Hc=new G,Up=new G;class mS{constructor(t=new G,i=new G(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Va)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Va.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Va.copy(this.origin).addScaledVector(this.direction,i),Va.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Dp.copy(t).add(i).multiplyScalar(.5),Fc.copy(i).sub(t).normalize(),As.copy(this.origin).sub(Dp);const u=t.distanceTo(i)*.5,f=-this.direction.dot(Fc),d=As.dot(this.direction),p=-As.dot(Fc),m=As.lengthSq(),_=Math.abs(1-f*f);let g,v,y,E;if(_>0)if(g=f*p-d,v=f*d-p,E=u*_,g>=0)if(v>=-E)if(v<=E){const C=1/_;g*=C,v*=C,y=g*(g+f*v+2*d)+v*(f*g+v+2*p)+m}else v=u,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;else v<=-E?(g=Math.max(0,-(-f*u+d)),v=g>0?-u:Math.min(Math.max(-u,-p),u),y=-g*g+v*(v+2*p)+m):v<=E?(g=0,v=Math.min(Math.max(-u,-p),u),y=v*(v+2*p)+m):(g=Math.max(0,-(f*u+d)),v=g>0?u:Math.min(Math.max(-u,-p),u),y=-g*g+v*(v+2*p)+m);else v=f>0?-u:u,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Dp).addScaledVector(Fc,v),y}intersectSphere(t,i){Va.subVectors(t.center,this.origin);const s=Va.dot(this.direction),l=Va.dot(Va)-s*s,u=t.radius*t.radius;if(l>u)return null;const f=Math.sqrt(u-l),d=s-f,p=s+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,f,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(t.min.x-v.x)*m,l=(t.max.x-v.x)*m):(s=(t.max.x-v.x)*m,l=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),s>f||u>l||((u>s||isNaN(s))&&(s=u),(f<l||isNaN(l))&&(l=f),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Va)!==null}intersectTriangle(t,i,s,l,u){Np.subVectors(i,t),Hc.subVectors(s,t),Up.crossVectors(Np,Hc);let f=this.direction.dot(Up),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;As.subVectors(this.origin,t);const p=d*this.direction.dot(Hc.crossVectors(As,Hc));if(p<0)return null;const m=d*this.direction.dot(Np.cross(As));if(m<0||p+m>f)return null;const _=-d*As.dot(Up);return _<0?null:this.at(_/f,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dn extends pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=qy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qx=new $e,nr=new mS,Gc=new Uo,Jx=new G,Vc=new G,Xc=new G,kc=new G,Lp=new G,Wc=new G,jx=new G,Yc=new G;class He extends Nn{constructor(t=new Mn,i=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=l.length;u<f;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){Wc.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(Lp.fromBufferAttribute(g,t),f?Wc.addScaledVector(Lp,_):Wc.addScaledVector(Lp.sub(i),_))}i.add(Wc)}return i}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Gc.copy(s.boundingSphere),Gc.applyMatrix4(u),nr.copy(t.ray).recast(t.near),!(Gc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Gc,Jx)===null||nr.origin.distanceToSquared(Jx)>(t.far-t.near)**2))&&(Qx.copy(u).invert(),nr.copy(t.ray).applyMatrix4(Qx),!(s.boundingBox!==null&&nr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,nr)))}_computeIntersections(t,i,s){let l;const u=this.geometry,f=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,y=u.drawRange;if(d!==null)if(Array.isArray(f))for(let E=0,C=v.length;E<C;E++){const M=v[E],S=f[M.materialIndex],D=Math.max(M.start,y.start),L=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let A=D,O=L;A<O;A+=3){const N=d.getX(A),U=d.getX(A+1),b=d.getX(A+2);l=qc(this,S,t,s,m,_,g,N,U,b),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),C=Math.min(d.count,y.start+y.count);for(let M=E,S=C;M<S;M+=3){const D=d.getX(M),L=d.getX(M+1),A=d.getX(M+2);l=qc(this,f,t,s,m,_,g,D,L,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,C=v.length;E<C;E++){const M=v[E],S=f[M.materialIndex],D=Math.max(M.start,y.start),L=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let A=D,O=L;A<O;A+=3){const N=A,U=A+1,b=A+2;l=qc(this,S,t,s,m,_,g,N,U,b),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),C=Math.min(p.count,y.start+y.count);for(let M=E,S=C;M<S;M+=3){const D=M,L=M+1,A=M+2;l=qc(this,f,t,s,m,_,g,D,L,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function Kb(r,t,i,s,l,u,f,d){let p;if(t.side===yn?p=s.intersectTriangle(f,u,l,!0,d):p=s.intersectTriangle(l,u,f,t.side===Ai,d),p===null)return null;Yc.copy(d),Yc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(Yc);return m<i.near||m>i.far?null:{distance:m,point:Yc.clone(),object:r}}function qc(r,t,i,s,l,u,f,d,p,m){r.getVertexPosition(d,Vc),r.getVertexPosition(p,Xc),r.getVertexPosition(m,kc);const _=Kb(r,t,i,s,Vc,Xc,kc,jx);if(_){const g=new G;Vi.getBarycoord(jx,Vc,Xc,kc,g),l&&(_.uv=Vi.getInterpolatedAttribute(l,d,p,m,g,new Ct)),u&&(_.uv1=Vi.getInterpolatedAttribute(u,d,p,m,g,new Ct)),f&&(_.normal=Vi.getInterpolatedAttribute(f,d,p,m,g,new G),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new G,materialIndex:0};Vi.getNormal(Vc,Xc,kc,v.normal),_.face=v,_.barycoord=g}return _}class gS extends Jn{constructor(t=null,i=1,s=1,l,u,f,d,p,m=Yn,_=Yn,g,v){super(null,f,d,p,m,_,l,u,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $x extends pn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _o=new $e,ty=new $e,Zc=[],ey=new dr,Qb=new $e,Bl=new He,Fl=new Uo;class Op extends He{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new $x(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,Qb)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new dr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,_o),ey.copy(t.boundingBox).applyMatrix4(_o),this.boundingBox.union(ey)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Uo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,_o),Fl.copy(t.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Fl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,f=t*u+1;for(let d=0;d<s.length;d++)s[d]=l[f+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(Bl.geometry=this.geometry,Bl.material=this.material,Bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(s),t.ray.intersectsSphere(Fl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,_o),ty.multiplyMatrices(s,_o),Bl.matrixWorld=ty,Bl.raycast(t,Zc);for(let f=0,d=Zc.length;f<d;f++){const p=Zc[f];p.instanceId=u,p.object=this,i.push(p)}Zc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new $x(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new gS(new Float32Array(l*this.count),l,this.count,Jm,ta));const u=this.morphTexture.source.data.data;let f=0;for(let m=0;m<s.length;m++)f+=s[m];const d=this.geometry.morphTargetsRelative?1:1-f,p=l*t;return u[p]=d,u.set(s,p+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pp=new G,Jb=new G,jb=new Me;class ar{constructor(t=new G(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Pp.subVectors(s,i).cross(Jb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Pp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const f=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(f<0||f>1)?null:i.copy(t.start).addScaledVector(l,f)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||jb.getNormalMatrix(t),l=this.coplanarPoint(Pp).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new Uo,$b=new Ct(.5,.5),Kc=new G;class s0{constructor(t=new ar,i=new ar,s=new ar,l=new ar,u=new ar,f=new ar){this.planes=[t,i,s,l,u,f]}set(t,i,s,l,u,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=_a,s=!1){const l=this.planes,u=t.elements,f=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],v=u[6],y=u[7],E=u[8],C=u[9],M=u[10],S=u[11],D=u[12],L=u[13],A=u[14],O=u[15];if(l[0].setComponents(m-f,y-_,S-E,O-D).normalize(),l[1].setComponents(m+f,y+_,S+E,O+D).normalize(),l[2].setComponents(m+d,y+g,S+C,O+L).normalize(),l[3].setComponents(m-d,y-g,S-C,O-L).normalize(),s)l[4].setComponents(p,v,M,A).normalize(),l[5].setComponents(m-p,y-v,S-M,O-A).normalize();else if(l[4].setComponents(m-p,y-v,S-M,O-A).normalize(),i===_a)l[5].setComponents(m+p,y+v,S+M,O+A).normalize();else if(i===jl)l[5].setComponents(p,v,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);const i=$b.distanceTo(t.center);return ir.radius=.7071067811865476+i,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Kc.x=l.normal.x>0?t.max.x:t.min.x,Kc.y=l.normal.y>0?t.max.y:t.min.y,Kc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tT extends pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ny=new $e,Bm=new mS,Qc=new Uo,Jc=new G;class Af extends Nn{constructor(t=new Mn,i=new tT){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Qc.copy(s.boundingSphere),Qc.applyMatrix4(l),Qc.radius+=u,t.ray.intersectsSphere(Qc)===!1)return;ny.copy(l).invert(),Bm.copy(t.ray).applyMatrix4(ny);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const v=Math.max(0,f.start),y=Math.min(m.count,f.start+f.count);for(let E=v,C=y;E<C;E++){const M=m.getX(E);Jc.fromBufferAttribute(g,M),iy(Jc,M,p,l,t,i,this)}}else{const v=Math.max(0,f.start),y=Math.min(g.count,f.start+f.count);for(let E=v,C=y;E<C;E++)Jc.fromBufferAttribute(g,E),iy(Jc,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=l.length;u<f;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function iy(r,t,i,s,l,u,f){const d=Bm.distanceSqToPoint(r);if(d<i){const p=new G;Bm.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class vS extends Jn{constructor(t=[],i=ur,s,l,u,f,d,p,m,_){super(t,i,s,l,u,f,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class eT extends Jn{constructor(t,i,s,l,u,f,d,p,m){super(t,i,s,l,u,f,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ro extends Jn{constructor(t,i,s=Ma,l,u,f,d=Yn,p=Yn,m,_=Ya,g=1){if(_!==Ya&&_!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,u,f,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new a0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class nT extends Ro{constructor(t,i=Ma,s=ur,l,u,f=Yn,d=Yn,p,m=Ya){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,s,l,u,f,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class _S extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class au extends Mn{constructor(t=1,i=1,s=1,l=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:f};const d=this;l=Math.floor(l),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],_=[],g=[];let v=0,y=0;E("z","y","x",-1,-1,s,i,t,f,u,0),E("z","y","x",1,-1,s,i,-t,f,u,1),E("x","z","y",1,1,t,s,i,l,f,2),E("x","z","y",1,-1,t,s,-i,l,f,3),E("x","y","z",1,-1,t,i,s,l,u,4),E("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(g,2));function E(C,M,S,D,L,A,O,N,U,b,z){const F=A/U,B=O/b,Q=A/2,ut=O/2,gt=N/2,K=U+1,W=b+1;let k=0,nt=0;const mt=new G;for(let Mt=0;Mt<W;Mt++){const Dt=Mt*B-ut;for(let Bt=0;Bt<K;Bt++){const de=Bt*F-Q;mt[C]=de*D,mt[M]=Dt*L,mt[S]=gt,m.push(mt.x,mt.y,mt.z),mt[C]=0,mt[M]=0,mt[S]=N>0?1:-1,_.push(mt.x,mt.y,mt.z),g.push(Bt/U),g.push(1-Mt/b),k+=1}}for(let Mt=0;Mt<b;Mt++)for(let Dt=0;Dt<U;Dt++){const Bt=v+Dt+K*Mt,de=v+Dt+K*(Mt+1),H=v+(Dt+1)+K*(Mt+1),ht=v+(Dt+1)+K*Mt;p.push(Bt,de,ht),p.push(de,H,ht),nt+=6}d.addGroup(y,nt,z),y+=nt,v+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class r0 extends Mn{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const u=[],f=[];d(l),m(s),_(),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(u.slice(),3)),this.setAttribute("uv",new an(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(D){const L=new G,A=new G,O=new G;for(let N=0;N<i.length;N+=3)y(i[N+0],L),y(i[N+1],A),y(i[N+2],O),p(L,A,O,D)}function p(D,L,A,O){const N=O+1,U=[];for(let b=0;b<=N;b++){U[b]=[];const z=D.clone().lerp(A,b/N),F=L.clone().lerp(A,b/N),B=N-b;for(let Q=0;Q<=B;Q++)Q===0&&b===N?U[b][Q]=z:U[b][Q]=z.clone().lerp(F,Q/B)}for(let b=0;b<N;b++)for(let z=0;z<2*(N-b)-1;z++){const F=Math.floor(z/2);z%2===0?(v(U[b][F+1]),v(U[b+1][F]),v(U[b][F])):(v(U[b][F+1]),v(U[b+1][F+1]),v(U[b+1][F]))}}function m(D){const L=new G;for(let A=0;A<u.length;A+=3)L.x=u[A+0],L.y=u[A+1],L.z=u[A+2],L.normalize().multiplyScalar(D),u[A+0]=L.x,u[A+1]=L.y,u[A+2]=L.z}function _(){const D=new G;for(let L=0;L<u.length;L+=3){D.x=u[L+0],D.y=u[L+1],D.z=u[L+2];const A=M(D)/2/Math.PI+.5,O=S(D)/Math.PI+.5;f.push(A,1-O)}E(),g()}function g(){for(let D=0;D<f.length;D+=6){const L=f[D+0],A=f[D+2],O=f[D+4],N=Math.max(L,A,O),U=Math.min(L,A,O);N>.9&&U<.1&&(L<.2&&(f[D+0]+=1),A<.2&&(f[D+2]+=1),O<.2&&(f[D+4]+=1))}}function v(D){u.push(D.x,D.y,D.z)}function y(D,L){const A=D*3;L.x=t[A+0],L.y=t[A+1],L.z=t[A+2]}function E(){const D=new G,L=new G,A=new G,O=new G,N=new Ct,U=new Ct,b=new Ct;for(let z=0,F=0;z<u.length;z+=9,F+=6){D.set(u[z+0],u[z+1],u[z+2]),L.set(u[z+3],u[z+4],u[z+5]),A.set(u[z+6],u[z+7],u[z+8]),N.set(f[F+0],f[F+1]),U.set(f[F+2],f[F+3]),b.set(f[F+4],f[F+5]),O.copy(D).add(L).add(A).divideScalar(3);const B=M(O);C(N,F+0,D,B),C(U,F+2,L,B),C(b,F+4,A,B)}}function C(D,L,A,O){O<0&&D.x===1&&(f[L]=D.x-1),A.x===0&&A.z===0&&(f[L]=O/2/Math.PI+.5)}function M(D){return Math.atan2(D.z,-D.x)}function S(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.vertices,t.indices,t.radius,t.detail)}}class Ea{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let f=1;f<=t;f++)s=this.getPoint(f/t),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const u=s.length;let f;i?f=i:f=t*s[u-1];let d=0,p=u-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-f,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===f)return l/(u-1);const _=s[l],v=s[l+1]-_,y=(f-_)/v;return(l+y)/(u-1)}getTangent(t,i){let l=t-1e-4,u=t+1e-4;l<0&&(l=0),u>1&&(u=1);const f=this.getPoint(l),d=this.getPoint(u),p=i||(f.isVector2?new Ct:new G);return p.copy(d).sub(f).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new G,l=[],u=[],f=[],d=new G,p=new $e;for(let y=0;y<=t;y++){const E=y/t;l[y]=this.getTangentAt(E,new G)}u[0]=new G,f[0]=new G;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),v=Math.abs(l[0].z);_<=m&&(m=_,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),v<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],d),f[0].crossVectors(l[0],u[0]);for(let y=1;y<=t;y++){if(u[y]=u[y-1].clone(),f[y]=f[y-1].clone(),d.crossVectors(l[y-1],l[y]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Ne(l[y-1].dot(l[y]),-1,1));u[y].applyMatrix4(p.makeRotationAxis(d,E))}f[y].crossVectors(l[y],u[y])}if(i===!0){let y=Math.acos(Ne(u[0].dot(u[t]),-1,1));y/=t,l[0].dot(d.crossVectors(u[0],u[t]))>0&&(y=-y);for(let E=1;E<=t;E++)u[E].applyMatrix4(p.makeRotationAxis(l[E],y*E)),f[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class o0 extends Ea{constructor(t=0,i=0,s=1,l=1,u=0,f=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=f,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new Ct){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const f=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(f?u=0:u=l),this.aClockwise===!0&&!f&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+t*u;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),v=p-this.aX,y=m-this.aY;p=v*_-y*g+this.aX,m=v*g+y*_+this.aY}return s.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iT extends o0{constructor(t,i,s,l,u,f){super(t,i,s,s,l,u,f),this.isArcCurve=!0,this.type="ArcCurve"}}function l0(){let r=0,t=0,i=0,s=0;function l(u,f,d,p){r=u,t=d,i=-3*u+3*f-2*d-p,s=2*u-2*f+d+p}return{initCatmullRom:function(u,f,d,p,m){l(f,d,m*(d-u),m*(p-f))},initNonuniformCatmullRom:function(u,f,d,p,m,_,g){let v=(f-u)/m-(d-u)/(m+_)+(d-f)/_,y=(d-f)/_-(p-f)/(_+g)+(p-d)/g;v*=_,y*=_,l(f,d,v,y)},calc:function(u){const f=u*u,d=f*u;return r+t*u+i*f+s*d}}}const ay=new G,sy=new G,zp=new l0,Ip=new l0,Bp=new l0;class aT extends Ea{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new G){const s=i,l=this.points,u=l.length,f=(u-(this.closed?0:1))*t;let d=Math.floor(f),p=f-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:p===0&&d===u-1&&(d=u-2,p=1);let m,_;this.closed||d>0?m=l[(d-1)%u]:(sy.subVectors(l[0],l[1]).add(l[0]),m=sy);const g=l[d%u],v=l[(d+1)%u];if(this.closed||d+2<u?_=l[(d+2)%u]:(ay.subVectors(l[u-1],l[u-2]).add(l[u-1]),_=ay),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(g),y),C=Math.pow(g.distanceToSquared(v),y),M=Math.pow(v.distanceToSquared(_),y);C<1e-4&&(C=1),E<1e-4&&(E=C),M<1e-4&&(M=C),zp.initNonuniformCatmullRom(m.x,g.x,v.x,_.x,E,C,M),Ip.initNonuniformCatmullRom(m.y,g.y,v.y,_.y,E,C,M),Bp.initNonuniformCatmullRom(m.z,g.z,v.z,_.z,E,C,M)}else this.curveType==="catmullrom"&&(zp.initCatmullRom(m.x,g.x,v.x,_.x,this.tension),Ip.initCatmullRom(m.y,g.y,v.y,_.y,this.tension),Bp.initCatmullRom(m.z,g.z,v.z,_.z,this.tension));return s.set(zp.calc(p),Ip.calc(p),Bp.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new G().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ry(r,t,i,s,l){const u=(s-t)*.5,f=(l-i)*.5,d=r*r,p=r*d;return(2*i-2*s+u+f)*p+(-3*i+3*s-2*u-f)*d+u*r+i}function sT(r,t){const i=1-r;return i*i*t}function rT(r,t){return 2*(1-r)*r*t}function oT(r,t){return r*r*t}function ql(r,t,i,s){return sT(r,t)+rT(r,i)+oT(r,s)}function lT(r,t){const i=1-r;return i*i*i*t}function uT(r,t){const i=1-r;return 3*i*i*r*t}function cT(r,t){return 3*(1-r)*r*r*t}function fT(r,t){return r*r*r*t}function Zl(r,t,i,s,l){return lT(r,t)+uT(r,i)+cT(r,s)+fT(r,l)}class xS extends Ea{constructor(t=new Ct,i=new Ct,s=new Ct,l=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new Ct){const s=i,l=this.v0,u=this.v1,f=this.v2,d=this.v3;return s.set(Zl(t,l.x,u.x,f.x,d.x),Zl(t,l.y,u.y,f.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hT extends Ea{constructor(t=new G,i=new G,s=new G,l=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new G){const s=i,l=this.v0,u=this.v1,f=this.v2,d=this.v3;return s.set(Zl(t,l.x,u.x,f.x,d.x),Zl(t,l.y,u.y,f.y,d.y),Zl(t,l.z,u.z,f.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yS extends Ea{constructor(t=new Ct,i=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Ct){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Ct){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dT extends Ea{constructor(t=new G,i=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new G){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new G){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class SS extends Ea{constructor(t=new Ct,i=new Ct,s=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Ct){const s=i,l=this.v0,u=this.v1,f=this.v2;return s.set(ql(t,l.x,u.x,f.x),ql(t,l.y,u.y,f.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pT extends Ea{constructor(t=new G,i=new G,s=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new G){const s=i,l=this.v0,u=this.v1,f=this.v2;return s.set(ql(t,l.x,u.x,f.x),ql(t,l.y,u.y,f.y),ql(t,l.z,u.z,f.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class MS extends Ea{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Ct){const s=i,l=this.points,u=(l.length-1)*t,f=Math.floor(u),d=u-f,p=l[f===0?f:f-1],m=l[f],_=l[f>l.length-2?l.length-1:f+1],g=l[f>l.length-3?l.length-1:f+2];return s.set(ry(d,p.x,m.x,_.x,g.x),ry(d,p.y,m.y,_.y,g.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new Ct().fromArray(l))}return this}}var Fm=Object.freeze({__proto__:null,ArcCurve:iT,CatmullRomCurve3:aT,CubicBezierCurve:xS,CubicBezierCurve3:hT,EllipseCurve:o0,LineCurve:yS,LineCurve3:dT,QuadraticBezierCurve:SS,QuadraticBezierCurve3:pT,SplineCurve:MS});class mT extends Ea{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fm[s](i,t))}return this}getPoint(t,i){const s=t*this.getLength(),l=this.getCurveLengths();let u=0;for(;u<l.length;){if(l[u]>=s){const f=l[u]-s,d=this.curves[u],p=d.getLength(),m=p===0?0:1-f/p;return d.getPointAt(m,i)}u++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return this.autoClose&&i.push(i[0]),i}getPoints(t=12){const i=[];let s;for(let l=0,u=this.curves;l<u.length;l++){const f=u[l],d=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,p=f.getPoints(d);for(let m=0;m<p.length;m++){const _=p[m];s&&s.equals(_)||(i.push(_),s=_)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){const l=t.curves[i];this.curves.push(l.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];t.curves.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){const l=t.curves[i];this.curves.push(new Fm[l.type]().fromJSON(l))}return this}}class oy extends mT{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){const s=new yS(this.currentPoint.clone(),new Ct(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,l){const u=new SS(this.currentPoint.clone(),new Ct(t,i),new Ct(s,l));return this.curves.push(u),this.currentPoint.set(s,l),this}bezierCurveTo(t,i,s,l,u,f){const d=new xS(this.currentPoint.clone(),new Ct(t,i),new Ct(s,l),new Ct(u,f));return this.curves.push(d),this.currentPoint.set(u,f),this}splineThru(t){const i=[this.currentPoint.clone()].concat(t),s=new MS(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,l,u,f){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+d,i+p,s,l,u,f),this}absarc(t,i,s,l,u,f){return this.absellipse(t,i,s,s,l,u,f),this}ellipse(t,i,s,l,u,f,d,p){const m=this.currentPoint.x,_=this.currentPoint.y;return this.absellipse(t+m,i+_,s,l,u,f,d,p),this}absellipse(t,i,s,l,u,f,d,p){const m=new o0(t,i,s,l,u,f,d,p);if(this.curves.length>0){const g=m.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(m);const _=m.getPoint(1);return this.currentPoint.copy(_),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ff extends oy{constructor(t){super(t),this.uuid=Sa(),this.type="Shape",this.holes=[]}getPointsHoles(t){const i=[];for(let s=0,l=this.holes.length;s<l;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){const l=t.holes[i];this.holes.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){const l=this.holes[i];t.holes.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){const l=t.holes[i];this.holes.push(new oy().fromJSON(l))}return this}}function gT(r,t,i=2){const s=t&&t.length,l=s?t[0]*i:r.length;let u=ES(r,0,l,i,!0);const f=[];if(!u||u.next===u.prev)return f;let d,p,m;if(s&&(u=ST(r,t,u,i)),r.length>80*i){d=r[0],p=r[1];let _=d,g=p;for(let v=i;v<l;v+=i){const y=r[v],E=r[v+1];y<d&&(d=y),E<p&&(p=E),y>_&&(_=y),E>g&&(g=E)}m=Math.max(_-d,g-p),m=m!==0?32767/m:0}return tu(u,f,i,d,p,m,0),f}function ES(r,t,i,s,l){let u;if(l===UT(r,t,i,s)>0)for(let f=t;f<i;f+=s)u=ly(f/s|0,r[f],r[f+1],u);else for(let f=i-s;f>=t;f-=s)u=ly(f/s|0,r[f],r[f+1],u);return u&&Co(u,u.next)&&(nu(u),u=u.next),u}function fr(r,t){if(!r)return r;t||(t=r);let i=r,s;do if(s=!1,!i.steiner&&(Co(i,i.next)||cn(i.prev,i,i.next)===0)){if(nu(i),i=t=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==t);return t}function tu(r,t,i,s,l,u,f){if(!r)return;!f&&u&&AT(r,s,l,u);let d=r;for(;r.prev!==r.next;){const p=r.prev,m=r.next;if(u?_T(r,s,l,u):vT(r)){t.push(p.i,r.i,m.i),nu(r),r=m.next,d=m.next;continue}if(r=m,r===d){f?f===1?(r=xT(fr(r),t),tu(r,t,i,s,l,u,2)):f===2&&yT(r,t,i,s,l,u):tu(fr(r),t,i,s,l,u,1);break}}}function vT(r){const t=r.prev,i=r,s=r.next;if(cn(t,i,s)>=0)return!1;const l=t.x,u=i.x,f=s.x,d=t.y,p=i.y,m=s.y,_=Math.min(l,u,f),g=Math.min(d,p,m),v=Math.max(l,u,f),y=Math.max(d,p,m);let E=s.next;for(;E!==t;){if(E.x>=_&&E.x<=v&&E.y>=g&&E.y<=y&&Xl(l,d,u,p,f,m,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function _T(r,t,i,s){const l=r.prev,u=r,f=r.next;if(cn(l,u,f)>=0)return!1;const d=l.x,p=u.x,m=f.x,_=l.y,g=u.y,v=f.y,y=Math.min(d,p,m),E=Math.min(_,g,v),C=Math.max(d,p,m),M=Math.max(_,g,v),S=Hm(y,E,t,i,s),D=Hm(C,M,t,i,s);let L=r.prevZ,A=r.nextZ;for(;L&&L.z>=S&&A&&A.z<=D;){if(L.x>=y&&L.x<=C&&L.y>=E&&L.y<=M&&L!==l&&L!==f&&Xl(d,_,p,g,m,v,L.x,L.y)&&cn(L.prev,L,L.next)>=0||(L=L.prevZ,A.x>=y&&A.x<=C&&A.y>=E&&A.y<=M&&A!==l&&A!==f&&Xl(d,_,p,g,m,v,A.x,A.y)&&cn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;L&&L.z>=S;){if(L.x>=y&&L.x<=C&&L.y>=E&&L.y<=M&&L!==l&&L!==f&&Xl(d,_,p,g,m,v,L.x,L.y)&&cn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;A&&A.z<=D;){if(A.x>=y&&A.x<=C&&A.y>=E&&A.y<=M&&A!==l&&A!==f&&Xl(d,_,p,g,m,v,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function xT(r,t){let i=r;do{const s=i.prev,l=i.next.next;!Co(s,l)&&TS(s,i,i.next,l)&&eu(s,l)&&eu(l,s)&&(t.push(s.i,i.i,l.i),nu(i),nu(i.next),i=r=l),i=i.next}while(i!==r);return fr(i)}function yT(r,t,i,s,l,u){let f=r;do{let d=f.next.next;for(;d!==f.prev;){if(f.i!==d.i&&CT(f,d)){let p=AS(f,d);f=fr(f,f.next),p=fr(p,p.next),tu(f,t,i,s,l,u,0),tu(p,t,i,s,l,u,0);return}d=d.next}f=f.next}while(f!==r)}function ST(r,t,i,s){const l=[];for(let u=0,f=t.length;u<f;u++){const d=t[u]*s,p=u<f-1?t[u+1]*s:r.length,m=ES(r,d,p,s,!1);m===m.next&&(m.steiner=!0),l.push(RT(m))}l.sort(MT);for(let u=0;u<l.length;u++)i=ET(l[u],i);return i}function MT(r,t){let i=r.x-t.x;if(i===0&&(i=r.y-t.y,i===0)){const s=(r.next.y-r.y)/(r.next.x-r.x),l=(t.next.y-t.y)/(t.next.x-t.x);i=s-l}return i}function ET(r,t){const i=bT(r,t);if(!i)return t;const s=AS(i,r);return fr(s,s.next),fr(i,i.next)}function bT(r,t){let i=t;const s=r.x,l=r.y;let u=-1/0,f;if(Co(r,i))return i;do{if(Co(r,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const g=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(g<=s&&g>u&&(u=g,f=i.x<i.next.x?i:i.next,g===s))return f}i=i.next}while(i!==t);if(!f)return null;const d=f,p=f.x,m=f.y;let _=1/0;i=f;do{if(s>=i.x&&i.x>=p&&s!==i.x&&bS(l<m?s:u,l,p,m,l<m?u:s,l,i.x,i.y)){const g=Math.abs(l-i.y)/(s-i.x);eu(i,r)&&(g<_||g===_&&(i.x>f.x||i.x===f.x&&TT(f,i)))&&(f=i,_=g)}i=i.next}while(i!==d);return f}function TT(r,t){return cn(r.prev,r,t.prev)<0&&cn(t.next,r,r.next)<0}function AT(r,t,i,s){let l=r;do l.z===0&&(l.z=Hm(l.x,l.y,t,i,s)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==r);l.prevZ.nextZ=null,l.prevZ=null,wT(l)}function wT(r){let t,i=1;do{let s=r,l;r=null;let u=null;for(t=0;s;){t++;let f=s,d=0;for(let m=0;m<i&&(d++,f=f.nextZ,!!f);m++);let p=i;for(;d>0||p>0&&f;)d!==0&&(p===0||!f||s.z<=f.z)?(l=s,s=s.nextZ,d--):(l=f,f=f.nextZ,p--),u?u.nextZ=l:r=l,l.prevZ=u,u=l;s=f}u.nextZ=null,i*=2}while(t>1);return r}function Hm(r,t,i,s,l){return r=(r-i)*l|0,t=(t-s)*l|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function RT(r){let t=r,i=r;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==r);return i}function bS(r,t,i,s,l,u,f,d){return(l-f)*(t-d)>=(r-f)*(u-d)&&(r-f)*(s-d)>=(i-f)*(t-d)&&(i-f)*(u-d)>=(l-f)*(s-d)}function Xl(r,t,i,s,l,u,f,d){return!(r===f&&t===d)&&bS(r,t,i,s,l,u,f,d)}function CT(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!DT(r,t)&&(eu(r,t)&&eu(t,r)&&NT(r,t)&&(cn(r.prev,r,t.prev)||cn(r,t.prev,t))||Co(r,t)&&cn(r.prev,r,r.next)>0&&cn(t.prev,t,t.next)>0)}function cn(r,t,i){return(t.y-r.y)*(i.x-t.x)-(t.x-r.x)*(i.y-t.y)}function Co(r,t){return r.x===t.x&&r.y===t.y}function TS(r,t,i,s){const l=$c(cn(r,t,i)),u=$c(cn(r,t,s)),f=$c(cn(i,s,r)),d=$c(cn(i,s,t));return!!(l!==u&&f!==d||l===0&&jc(r,i,t)||u===0&&jc(r,s,t)||f===0&&jc(i,r,s)||d===0&&jc(i,t,s))}function jc(r,t,i){return t.x<=Math.max(r.x,i.x)&&t.x>=Math.min(r.x,i.x)&&t.y<=Math.max(r.y,i.y)&&t.y>=Math.min(r.y,i.y)}function $c(r){return r>0?1:r<0?-1:0}function DT(r,t){let i=r;do{if(i.i!==r.i&&i.next.i!==r.i&&i.i!==t.i&&i.next.i!==t.i&&TS(i,i.next,r,t))return!0;i=i.next}while(i!==r);return!1}function eu(r,t){return cn(r.prev,r,r.next)<0?cn(r,t,r.next)>=0&&cn(r,r.prev,t)>=0:cn(r,t,r.prev)<0||cn(r,r.next,t)<0}function NT(r,t){let i=r,s=!1;const l=(r.x+t.x)/2,u=(r.y+t.y)/2;do i.y>u!=i.next.y>u&&i.next.y!==i.y&&l<(i.next.x-i.x)*(u-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==r);return s}function AS(r,t){const i=Gm(r.i,r.x,r.y),s=Gm(t.i,t.x,t.y),l=r.next,u=t.prev;return r.next=t,t.prev=r,i.next=l,l.prev=i,s.next=i,i.prev=s,u.next=s,s.prev=u,s}function ly(r,t,i,s){const l=Gm(r,t,i);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function nu(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Gm(r,t,i){return{i:r,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function UT(r,t,i,s){let l=0;for(let u=t,f=i-s;u<i;u+=s)l+=(r[f]-r[u])*(r[u+1]+r[f+1]),f=u;return l}class LT{static triangulate(t,i,s=2){return gT(t,i,s)}}class Mo{static area(t){const i=t.length;let s=0;for(let l=i-1,u=0;u<i;l=u++)s+=t[l].x*t[u].y-t[u].x*t[l].y;return s*.5}static isClockWise(t){return Mo.area(t)<0}static triangulateShape(t,i){const s=[],l=[],u=[];uy(t),cy(s,t);let f=t.length;i.forEach(uy);for(let p=0;p<i.length;p++)l.push(f),f+=i[p].length,cy(s,i[p]);const d=LT.triangulate(s,l);for(let p=0;p<d.length;p+=3)u.push(d.slice(p,p+3));return u}}function uy(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function cy(r,t){for(let i=0;i<t.length;i++)r.push(t[i].x),r.push(t[i].y)}class Kl extends Mn{constructor(t=new ff([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];const s=this,l=[],u=[];for(let d=0,p=t.length;d<p;d++){const m=t[d];f(m)}this.setAttribute("position",new an(l,3)),this.setAttribute("uv",new an(u,2)),this.computeVertexNormals();function f(d){const p=[],m=i.curveSegments!==void 0?i.curveSegments:12,_=i.steps!==void 0?i.steps:1,g=i.depth!==void 0?i.depth:1;let v=i.bevelEnabled!==void 0?i.bevelEnabled:!0,y=i.bevelThickness!==void 0?i.bevelThickness:.2,E=i.bevelSize!==void 0?i.bevelSize:y-.1,C=i.bevelOffset!==void 0?i.bevelOffset:0,M=i.bevelSegments!==void 0?i.bevelSegments:3;const S=i.extrudePath,D=i.UVGenerator!==void 0?i.UVGenerator:OT;let L,A=!1,O,N,U,b;if(S){L=S.getSpacedPoints(_),A=!0,v=!1;const bt=S.isCatmullRomCurve3?S.closed:!1;O=S.computeFrenetFrames(_,bt),N=new G,U=new G,b=new G}v||(M=0,y=0,E=0,C=0);const z=d.extractPoints(m);let F=z.shape;const B=z.holes;if(!Mo.isClockWise(F)){F=F.reverse();for(let bt=0,At=B.length;bt<At;bt++){const Et=B[bt];Mo.isClockWise(Et)&&(B[bt]=Et.reverse())}}function ut(bt){const Et=10000000000000001e-36;let Rt=bt[0];for(let Tt=1;Tt<=bt.length;Tt++){const ee=Tt%bt.length,jt=bt[ee],ue=jt.x-Rt.x,ce=jt.y-Rt.y,V=ue*ue+ce*ce,Ce=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Rt.x),Math.abs(Rt.y)),_e=Et*Ce*Ce;if(V<=_e){bt.splice(ee,1),Tt--;continue}Rt=jt}}ut(F),B.forEach(ut);const gt=B.length,K=F;for(let bt=0;bt<gt;bt++){const At=B[bt];F=F.concat(At)}function W(bt,At,Et){return At||ze("ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(At,Et)}const k=F.length;function nt(bt,At,Et){let Rt,Tt,ee;const jt=bt.x-At.x,ue=bt.y-At.y,ce=Et.x-bt.x,V=Et.y-bt.y,Ce=jt*jt+ue*ue,_e=jt*V-ue*ce;if(Math.abs(_e)>Number.EPSILON){const P=Math.sqrt(Ce),T=Math.sqrt(ce*ce+V*V),tt=At.x-ue/P,it=At.y+jt/P,ft=Et.x-V/T,Ut=Et.y+ce/T,zt=((ft-tt)*V-(Ut-it)*ce)/(jt*V-ue*ce);Rt=tt+jt*zt-bt.x,Tt=it+ue*zt-bt.y;const dt=Rt*Rt+Tt*Tt;if(dt<=2)return new Ct(Rt,Tt);ee=Math.sqrt(dt/2)}else{let P=!1;jt>Number.EPSILON?ce>Number.EPSILON&&(P=!0):jt<-Number.EPSILON?ce<-Number.EPSILON&&(P=!0):Math.sign(ue)===Math.sign(V)&&(P=!0),P?(Rt=-ue,Tt=jt,ee=Math.sqrt(Ce)):(Rt=jt,Tt=ue,ee=Math.sqrt(Ce/2))}return new Ct(Rt/ee,Tt/ee)}const mt=[];for(let bt=0,At=K.length,Et=At-1,Rt=bt+1;bt<At;bt++,Et++,Rt++)Et===At&&(Et=0),Rt===At&&(Rt=0),mt[bt]=nt(K[bt],K[Et],K[Rt]);const Mt=[];let Dt,Bt=mt.concat();for(let bt=0,At=gt;bt<At;bt++){const Et=B[bt];Dt=[];for(let Rt=0,Tt=Et.length,ee=Tt-1,jt=Rt+1;Rt<Tt;Rt++,ee++,jt++)ee===Tt&&(ee=0),jt===Tt&&(jt=0),Dt[Rt]=nt(Et[Rt],Et[ee],Et[jt]);Mt.push(Dt),Bt=Bt.concat(Dt)}let de;if(M===0)de=Mo.triangulateShape(K,B);else{const bt=[],At=[];for(let Et=0;Et<M;Et++){const Rt=Et/M,Tt=y*Math.cos(Rt*Math.PI/2),ee=E*Math.sin(Rt*Math.PI/2)+C;for(let jt=0,ue=K.length;jt<ue;jt++){const ce=W(K[jt],mt[jt],ee);Nt(ce.x,ce.y,-Tt),Rt===0&&bt.push(ce)}for(let jt=0,ue=gt;jt<ue;jt++){const ce=B[jt];Dt=Mt[jt];const V=[];for(let Ce=0,_e=ce.length;Ce<_e;Ce++){const P=W(ce[Ce],Dt[Ce],ee);Nt(P.x,P.y,-Tt),Rt===0&&V.push(P)}Rt===0&&At.push(V)}}de=Mo.triangulateShape(bt,At)}const H=de.length,ht=E+C;for(let bt=0;bt<k;bt++){const At=v?W(F[bt],Bt[bt],ht):F[bt];A?(U.copy(O.normals[0]).multiplyScalar(At.x),N.copy(O.binormals[0]).multiplyScalar(At.y),b.copy(L[0]).add(U).add(N),Nt(b.x,b.y,b.z)):Nt(At.x,At.y,0)}for(let bt=1;bt<=_;bt++)for(let At=0;At<k;At++){const Et=v?W(F[At],Bt[At],ht):F[At];A?(U.copy(O.normals[bt]).multiplyScalar(Et.x),N.copy(O.binormals[bt]).multiplyScalar(Et.y),b.copy(L[bt]).add(U).add(N),Nt(b.x,b.y,b.z)):Nt(Et.x,Et.y,g/_*bt)}for(let bt=M-1;bt>=0;bt--){const At=bt/M,Et=y*Math.cos(At*Math.PI/2),Rt=E*Math.sin(At*Math.PI/2)+C;for(let Tt=0,ee=K.length;Tt<ee;Tt++){const jt=W(K[Tt],mt[Tt],Rt);Nt(jt.x,jt.y,g+Et)}for(let Tt=0,ee=B.length;Tt<ee;Tt++){const jt=B[Tt];Dt=Mt[Tt];for(let ue=0,ce=jt.length;ue<ce;ue++){const V=W(jt[ue],Dt[ue],Rt);A?Nt(V.x,V.y+L[_-1].y,L[_-1].x+Et):Nt(V.x,V.y,g+Et)}}}$(),ct();function $(){const bt=l.length/3;if(v){let At=0,Et=k*At;for(let Rt=0;Rt<H;Rt++){const Tt=de[Rt];Pt(Tt[2]+Et,Tt[1]+Et,Tt[0]+Et)}At=_+M*2,Et=k*At;for(let Rt=0;Rt<H;Rt++){const Tt=de[Rt];Pt(Tt[0]+Et,Tt[1]+Et,Tt[2]+Et)}}else{for(let At=0;At<H;At++){const Et=de[At];Pt(Et[2],Et[1],Et[0])}for(let At=0;At<H;At++){const Et=de[At];Pt(Et[0]+k*_,Et[1]+k*_,Et[2]+k*_)}}s.addGroup(bt,l.length/3-bt,0)}function ct(){const bt=l.length/3;let At=0;pt(K,At),At+=K.length;for(let Et=0,Rt=B.length;Et<Rt;Et++){const Tt=B[Et];pt(Tt,At),At+=Tt.length}s.addGroup(bt,l.length/3-bt,1)}function pt(bt,At){let Et=bt.length;for(;--Et>=0;){const Rt=Et;let Tt=Et-1;Tt<0&&(Tt=bt.length-1);for(let ee=0,jt=_+M*2;ee<jt;ee++){const ue=k*ee,ce=k*(ee+1),V=At+Rt+ue,Ce=At+Tt+ue,_e=At+Tt+ce,P=At+Rt+ce;xt(V,Ce,_e,P)}}}function Nt(bt,At,Et){p.push(bt),p.push(At),p.push(Et)}function Pt(bt,At,Et){Lt(bt),Lt(At),Lt(Et);const Rt=l.length/3,Tt=D.generateTopUV(s,l,Rt-3,Rt-2,Rt-1);te(Tt[0]),te(Tt[1]),te(Tt[2])}function xt(bt,At,Et,Rt){Lt(bt),Lt(At),Lt(Rt),Lt(At),Lt(Et),Lt(Rt);const Tt=l.length/3,ee=D.generateSideWallUV(s,l,Tt-6,Tt-3,Tt-2,Tt-1);te(ee[0]),te(ee[1]),te(ee[3]),te(ee[1]),te(ee[2]),te(ee[3])}function Lt(bt){l.push(p[bt*3+0]),l.push(p[bt*3+1]),l.push(p[bt*3+2])}function te(bt){u.push(bt.x),u.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return PT(i,s,t)}static fromJSON(t,i){const s=[];for(let u=0,f=t.shapes.length;u<f;u++){const d=i[t.shapes[u]];s.push(d)}const l=t.options.extrudePath;return l!==void 0&&(t.options.extrudePath=new Fm[l.type]().fromJSON(l)),new Kl(s,t.options)}}const OT={generateTopUV:function(r,t,i,s,l){const u=t[i*3],f=t[i*3+1],d=t[s*3],p=t[s*3+1],m=t[l*3],_=t[l*3+1];return[new Ct(u,f),new Ct(d,p),new Ct(m,_)]},generateSideWallUV:function(r,t,i,s,l,u){const f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],_=t[s*3+1],g=t[s*3+2],v=t[l*3],y=t[l*3+1],E=t[l*3+2],C=t[u*3],M=t[u*3+1],S=t[u*3+2];return Math.abs(d-_)<Math.abs(f-m)?[new Ct(f,1-p),new Ct(m,1-g),new Ct(v,1-E),new Ct(C,1-S)]:[new Ct(d,1-p),new Ct(_,1-g),new Ct(y,1-E),new Ct(M,1-S)]}};function PT(r,t,i){if(i.shapes=[],Array.isArray(r))for(let s=0,l=r.length;s<l;s++){const u=r[s];i.shapes.push(u.uuid)}else i.shapes.push(r.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}class u0 extends r0{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],u=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,u,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new u0(t.radius,t.detail)}}class wf extends Mn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,f=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=t/d,v=i/p,y=[],E=[],C=[],M=[];for(let S=0;S<_;S++){const D=S*v-f;for(let L=0;L<m;L++){const A=L*g-u;E.push(A,-D,0),C.push(0,0,1),M.push(L/d),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let D=0;D<d;D++){const L=D+m*S,A=D+m*(S+1),O=D+1+m*(S+1),N=D+1+m*S;y.push(L,A,N),y.push(A,O,N)}this.setIndex(y),this.setAttribute("position",new an(E,3)),this.setAttribute("normal",new an(C,3)),this.setAttribute("uv",new an(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.width,t.height,t.widthSegments,t.heightSegments)}}class su extends Mn{constructor(t=.5,i=1,s=32,l=1,u=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:f},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],_=[];let g=t;const v=(i-t)/l,y=new G,E=new Ct;for(let C=0;C<=l;C++){for(let M=0;M<=s;M++){const S=u+M/s*f;y.x=g*Math.cos(S),y.y=g*Math.sin(S),p.push(y.x,y.y,y.z),m.push(0,0,1),E.x=(y.x/i+1)/2,E.y=(y.y/i+1)/2,_.push(E.x,E.y)}g+=v}for(let C=0;C<l;C++){const M=C*(s+1);for(let S=0;S<s;S++){const D=S+M,L=D,A=D+s+1,O=D+s+2,N=D+1;d.push(L,A,N),d.push(A,O,N)}}this.setIndex(d),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new su(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Sn extends Mn{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+d,Math.PI);let m=0;const _=[],g=new G,v=new G,y=[],E=[],C=[],M=[];for(let S=0;S<=s;S++){const D=[],L=S/s,A=f+L*d,O=t*Math.cos(A),N=Math.sqrt(t*t-O*O);let U=0;S===0&&f===0?U=.5/i:S===s&&p===Math.PI&&(U=-.5/i);for(let b=0;b<=i;b++){const z=b/i,F=l+z*u;g.x=-N*Math.cos(F),g.y=O,g.z=N*Math.sin(F),E.push(g.x,g.y,g.z),v.copy(g).normalize(),C.push(v.x,v.y,v.z),M.push(z+U,1-L),D.push(m++)}_.push(D)}for(let S=0;S<s;S++)for(let D=0;D<i;D++){const L=_[S][D+1],A=_[S][D],O=_[S+1][D],N=_[S+1][D+1];(S!==0||f>0)&&y.push(L,A,N),(S!==s-1||p<Math.PI)&&y.push(A,O,N)}this.setIndex(y),this.setAttribute("position",new an(E,3)),this.setAttribute("normal",new an(C,3)),this.setAttribute("uv",new an(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rf extends Mn{constructor(t=1,i=.4,s=12,l=48,u=Math.PI*2,f=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:f,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],_=[],g=[],v=new G,y=new G,E=new G;for(let C=0;C<=s;C++){const M=f+C/s*d;for(let S=0;S<=l;S++){const D=S/l*u;y.x=(t+i*Math.cos(M))*Math.cos(D),y.y=(t+i*Math.cos(M))*Math.sin(D),y.z=i*Math.sin(M),m.push(y.x,y.y,y.z),v.x=t*Math.cos(D),v.y=t*Math.sin(D),E.subVectors(y,v).normalize(),_.push(E.x,E.y,E.z),g.push(S/l),g.push(C/s)}}for(let C=1;C<=s;C++)for(let M=1;M<=l;M++){const S=(l+1)*C+M-1,D=(l+1)*(C-1)+M-1,L=(l+1)*(C-1)+M,A=(l+1)*C+M;p.push(S,D,A),p.push(D,L,A)}this.setIndex(p),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}function Do(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];if(fy(l))l.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(fy(l[0])){const u=[];for(let f=0,d=l.length;f<d;f++)u[f]=l[f].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function ii(r){const t={};for(let i=0;i<r.length;i++){const s=Do(r[i]);for(const l in s)t[l]=s[l]}return t}function fy(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function zT(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function wS(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const Mf={clone:Do,merge:ii};var IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=BT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Do(t.uniforms),this.uniformsGroups=zT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new le().setHex(l.value);break;case"v2":this.uniforms[s].value=new Ct().fromArray(l.value);break;case"v3":this.uniforms[s].value=new G().fromArray(l.value);break;case"v4":this.uniforms[s].value=new un().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Me().fromArray(l.value);break;case"m4":this.uniforms[s].value=new $e().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class FT extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ai extends pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zm,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class HT extends ai{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class GT extends pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class VT extends pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class c0 extends Nn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Fp=new $e,hy=new G,dy=new G;class RS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new s0,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;hy.setFromMatrixPosition(t.matrixWorld),i.position.copy(hy),dy.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(dy),i.updateMatrixWorld(),Fp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fp,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===jl||i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Fp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tf=new G,ef=new ka,ma=new G;class CS extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=_a,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tf,ef,ma),ma.x===1&&ma.y===1&&ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,ef,ma.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(tf,ef,ma),ma.x===1&&ma.y===1&&ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,ef,ma.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ws=new G,py=new Ct,my=new Ct;class bi extends CS{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,i){return this.getViewBounds(t,py,my),i.subVectors(my,py)}setViewOffset(t,i,s,l,u,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Wl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*l/p,i-=f.offsetY*s/m,l*=f.width/p,s*=f.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class XT extends RS{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}}class iu extends c0{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new XT}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Cf extends CS{constructor(t=-1,i=1,s=1,l=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,f=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,f,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class kT extends RS{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class WT extends c0{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new kT}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class YT extends c0{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const xo=-90,yo=1;class qT extends Nn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new bi(xo,yo,t,i);l.layers=this.layers,this.add(l);const u=new bi(xo,yo,t,i);u.layers=this.layers,this.add(u);const f=new bi(xo,yo,t,i);f.layers=this.layers,this.add(f);const d=new bi(xo,yo,t,i);d.layers=this.layers,this.add(d);const p=new bi(xo,yo,t,i);p.layers=this.layers,this.add(p);const m=new bi(xo,yo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,f,d,p]=i;for(const m of i)this.remove(m);if(t===_a)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===jl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,f,d,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.generateMipmaps=C,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(g,v,y),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ZT extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class KT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=QT.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function QT(){this._document.hidden===!1&&this.reset()}const g0=class g0{constructor(t,i,s,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let s=0;s<4;s++)this.elements[s]=t[s+i];return this}set(t,i,s,l){const u=this.elements;return u[0]=t,u[2]=i,u[1]=s,u[3]=l,this}};g0.prototype.isMatrix2=!0;let gy=g0;function vy(r,t,i,s){const l=JT(s);switch(i){case sS:return r*t;case Jm:return r*t/l.components*l.byteLength;case jm:return r*t/l.components*l.byteLength;case cr:return r*t*2/l.components*l.byteLength;case $m:return r*t*2/l.components*l.byteLength;case rS:return r*t*3/l.components*l.byteLength;case ea:return r*t*4/l.components*l.byteLength;case t0:return r*t*4/l.components*l.byteLength;case of:case lf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case uf:case cf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case om:case um:return Math.max(r,16)*Math.max(t,8)/4;case rm:case lm:return Math.max(r,8)*Math.max(t,8)/2;case cm:case fm:case dm:case pm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case hm:case mf:case mm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vm:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case _m:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case xm:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ym:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Sm:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Mm:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Em:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bm:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Tm:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Am:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case wm:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Rm:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Cm:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Dm:case Nm:case Um:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Lm:case Om:return Math.ceil(r/4)*Math.ceil(t/4)*8;case gf:case Pm:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function JT(r){switch(r){case Ti:case eS:return{byteLength:1,components:1};case Ql:case nS:case wi:return{byteLength:2,components:1};case Km:case Qm:return{byteLength:2,components:4};case Ma:case Zm:case ta:return{byteLength:4,components:1};case iS:case aS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ym}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ym);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function DS(){let r=null,t=!1,i=null,s=null;function l(u,f){i(u,f),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function jT(r){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=r.createBuffer();r.bindBuffer(p,v),r.bufferData(p,m,_),d.onUploadCallback();let y;if(m instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=r.SHORT;else if(m instanceof Uint32Array)y=r.UNSIGNED_INT;else if(m instanceof Int32Array)y=r.INT;else if(m instanceof Int8Array)y=r.BYTE;else if(m instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,_);else{g.sort((y,E)=>y.start-E.start);let v=0;for(let y=1;y<g.length;y++){const E=g[v],C=g[y];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++v,g[v]=C)}g.length=v+1;for(let y=0,E=g.length;y<E;y++){const C=g[y];r.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:f}}var $T=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tA=`#ifdef USE_ALPHAHASH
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
#endif`,eA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sA=`#ifdef USE_AOMAP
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
#endif`,rA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oA=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hA=`#ifdef USE_IRIDESCENCE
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
#endif`,dA=`#ifdef USE_BUMPMAP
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
#endif`,pA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_A=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,SA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,MA=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,EA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bA=`vec3 transformedNormal = objectNormal;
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
#endif`,TA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CA="gl_FragColor = linearToOutputTexel( gl_FragColor );",DA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,UA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,LA=`#ifdef USE_ENVMAP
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
#endif`,OA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HA=`#ifdef USE_GRADIENTMAP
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
}`,GA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kA=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,WA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,YA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,JA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jA=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$A=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,t3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e3=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,n3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u3=`#if defined( USE_POINTS_UV )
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
#endif`,c3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m3=`#ifdef USE_MORPHTARGETS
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
#endif`,g3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,x3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M3=`#ifdef USE_NORMALMAP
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
#endif`,E3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,C3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,B3=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,F3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H3=`#ifdef USE_SKINNING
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
#endif`,G3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V3=`#ifdef USE_SKINNING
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
#endif`,X3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q3=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z3=`#ifdef USE_TRANSMISSION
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
#endif`,K3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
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
}`,r2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,l2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,v2=`#define MATCAP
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
}`,_2=`#define MATCAP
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
}`,x2=`#define NORMAL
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
}`,y2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,S2=`#define PHONG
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
}`,M2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E2=`#define STANDARD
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
}`,b2=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,T2=`#define TOON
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
}`,A2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,w2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,D2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,N2=`uniform float rotation;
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
}`,U2=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:$T,alphahash_pars_fragment:tA,alphamap_fragment:eA,alphamap_pars_fragment:nA,alphatest_fragment:iA,alphatest_pars_fragment:aA,aomap_fragment:sA,aomap_pars_fragment:rA,batching_pars_vertex:oA,batching_vertex:lA,begin_vertex:uA,beginnormal_vertex:cA,bsdfs:fA,iridescence_fragment:hA,bumpmap_pars_fragment:dA,clipping_planes_fragment:pA,clipping_planes_pars_fragment:mA,clipping_planes_pars_vertex:gA,clipping_planes_vertex:vA,color_fragment:_A,color_pars_fragment:xA,color_pars_vertex:yA,color_vertex:SA,common:MA,cube_uv_reflection_fragment:EA,defaultnormal_vertex:bA,displacementmap_pars_vertex:TA,displacementmap_vertex:AA,emissivemap_fragment:wA,emissivemap_pars_fragment:RA,colorspace_fragment:CA,colorspace_pars_fragment:DA,envmap_fragment:NA,envmap_common_pars_fragment:UA,envmap_pars_fragment:LA,envmap_pars_vertex:OA,envmap_physical_pars_fragment:WA,envmap_vertex:PA,fog_vertex:zA,fog_pars_vertex:IA,fog_fragment:BA,fog_pars_fragment:FA,gradientmap_pars_fragment:HA,lightmap_pars_fragment:GA,lights_lambert_fragment:VA,lights_lambert_pars_fragment:XA,lights_pars_begin:kA,lights_toon_fragment:YA,lights_toon_pars_fragment:qA,lights_phong_fragment:ZA,lights_phong_pars_fragment:KA,lights_physical_fragment:QA,lights_physical_pars_fragment:JA,lights_fragment_begin:jA,lights_fragment_maps:$A,lights_fragment_end:t3,lightprobes_pars_fragment:e3,logdepthbuf_fragment:n3,logdepthbuf_pars_fragment:i3,logdepthbuf_pars_vertex:a3,logdepthbuf_vertex:s3,map_fragment:r3,map_pars_fragment:o3,map_particle_fragment:l3,map_particle_pars_fragment:u3,metalnessmap_fragment:c3,metalnessmap_pars_fragment:f3,morphinstance_vertex:h3,morphcolor_vertex:d3,morphnormal_vertex:p3,morphtarget_pars_vertex:m3,morphtarget_vertex:g3,normal_fragment_begin:v3,normal_fragment_maps:_3,normal_pars_fragment:x3,normal_pars_vertex:y3,normal_vertex:S3,normalmap_pars_fragment:M3,clearcoat_normal_fragment_begin:E3,clearcoat_normal_fragment_maps:b3,clearcoat_pars_fragment:T3,iridescence_pars_fragment:A3,opaque_fragment:w3,packing:R3,premultiplied_alpha_fragment:C3,project_vertex:D3,dithering_fragment:N3,dithering_pars_fragment:U3,roughnessmap_fragment:L3,roughnessmap_pars_fragment:O3,shadowmap_pars_fragment:P3,shadowmap_pars_vertex:z3,shadowmap_vertex:I3,shadowmask_pars_fragment:B3,skinbase_vertex:F3,skinning_pars_vertex:H3,skinning_vertex:G3,skinnormal_vertex:V3,specularmap_fragment:X3,specularmap_pars_fragment:k3,tonemapping_fragment:W3,tonemapping_pars_fragment:Y3,transmission_fragment:q3,transmission_pars_fragment:Z3,uv_pars_fragment:K3,uv_pars_vertex:Q3,uv_vertex:J3,worldpos_vertex:j3,background_vert:$3,background_frag:t2,backgroundCube_vert:e2,backgroundCube_frag:n2,cube_vert:i2,cube_frag:a2,depth_vert:s2,depth_frag:r2,distance_vert:o2,distance_frag:l2,equirect_vert:u2,equirect_frag:c2,linedashed_vert:f2,linedashed_frag:h2,meshbasic_vert:d2,meshbasic_frag:p2,meshlambert_vert:m2,meshlambert_frag:g2,meshmatcap_vert:v2,meshmatcap_frag:_2,meshnormal_vert:x2,meshnormal_frag:y2,meshphong_vert:S2,meshphong_frag:M2,meshphysical_vert:E2,meshphysical_frag:b2,meshtoon_vert:T2,meshtoon_frag:A2,points_vert:w2,points_frag:R2,shadow_vert:C2,shadow_frag:D2,sprite_vert:N2,sprite_frag:U2},Yt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},va={basic:{uniforms:ii([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:ii([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:ii([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:ii([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:ii([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new le(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:ii([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:ii([Yt.points,Yt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:ii([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:ii([Yt.common,Yt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:ii([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:ii([Yt.sprite,Yt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:ii([Yt.common,Yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:ii([Yt.lights,Yt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};va.physical={uniforms:ii([va.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const nf={r:0,b:0,g:0},L2=new $e,NS=new Me;NS.set(-1,0,0,0,1,0,0,0,1);function O2(r,t,i,s,l,u){const f=new le(0);let d=l===!0?0:1,p,m,_=null,g=0,v=null;function y(D){let L=D.isScene===!0?D.background:null;if(L&&L.isTexture){const A=D.backgroundBlurriness>0;L=t.get(L,A)}return L}function E(D){let L=!1;const A=y(D);A===null?M(f,d):A&&A.isColor&&(M(A,1),L=!0);const O=r.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(r.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function C(D,L){const A=y(L);A&&(A.isCubeTexture||A.mapping===bf)?(m===void 0&&(m=new He(new au(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Do(va.backgroundCube.uniforms),vertexShader:va.backgroundCube.vertexShader,fragmentShader:va.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=A,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(L.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(NS),m.material.toneMapped=Ie.getTransfer(A.colorSpace)!==Ke,(_!==A||g!==A.version||v!==r.toneMapping)&&(m.material.needsUpdate=!0,_=A,g=A.version,v=r.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(p===void 0&&(p=new He(new wf(2,2),new xn({name:"BackgroundMaterial",uniforms:Do(va.background.uniforms),vertexShader:va.background.vertexShader,fragmentShader:va.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=A,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=Ie.getTransfer(A.colorSpace)!==Ke,A.matrixAutoUpdate===!0&&A.updateMatrix(),p.material.uniforms.uvTransform.value.copy(A.matrix),(_!==A||g!==A.version||v!==r.toneMapping)&&(p.material.needsUpdate=!0,_=A,g=A.version,v=r.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function M(D,L){D.getRGB(nf,wS(r)),i.buffers.color.setClear(nf.r,nf.g,nf.b,L,u)}function S(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(D,L=1){f.set(D),d=L,M(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,M(f,d)},render:E,addToRenderList:C,dispose:S}}function P2(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=v(null);let u=l,f=!1;function d(B,Q,ut,gt,K){let W=!1;const k=g(B,gt,ut,Q);u!==k&&(u=k,m(u.object)),W=y(B,gt,ut,K),W&&E(B,gt,ut,K),K!==null&&t.update(K,r.ELEMENT_ARRAY_BUFFER),(W||f)&&(f=!1,A(B,Q,ut,gt),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function p(){return r.createVertexArray()}function m(B){return r.bindVertexArray(B)}function _(B){return r.deleteVertexArray(B)}function g(B,Q,ut,gt){const K=gt.wireframe===!0;let W=s[Q.id];W===void 0&&(W={},s[Q.id]=W);const k=B.isInstancedMesh===!0?B.id:0;let nt=W[k];nt===void 0&&(nt={},W[k]=nt);let mt=nt[ut.id];mt===void 0&&(mt={},nt[ut.id]=mt);let Mt=mt[K];return Mt===void 0&&(Mt=v(p()),mt[K]=Mt),Mt}function v(B){const Q=[],ut=[],gt=[];for(let K=0;K<i;K++)Q[K]=0,ut[K]=0,gt[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ut,attributeDivisors:gt,object:B,attributes:{},index:null}}function y(B,Q,ut,gt){const K=u.attributes,W=Q.attributes;let k=0;const nt=ut.getAttributes();for(const mt in nt)if(nt[mt].location>=0){const Dt=K[mt];let Bt=W[mt];if(Bt===void 0&&(mt==="instanceMatrix"&&B.instanceMatrix&&(Bt=B.instanceMatrix),mt==="instanceColor"&&B.instanceColor&&(Bt=B.instanceColor)),Dt===void 0||Dt.attribute!==Bt||Bt&&Dt.data!==Bt.data)return!0;k++}return u.attributesNum!==k||u.index!==gt}function E(B,Q,ut,gt){const K={},W=Q.attributes;let k=0;const nt=ut.getAttributes();for(const mt in nt)if(nt[mt].location>=0){let Dt=W[mt];Dt===void 0&&(mt==="instanceMatrix"&&B.instanceMatrix&&(Dt=B.instanceMatrix),mt==="instanceColor"&&B.instanceColor&&(Dt=B.instanceColor));const Bt={};Bt.attribute=Dt,Dt&&Dt.data&&(Bt.data=Dt.data),K[mt]=Bt,k++}u.attributes=K,u.attributesNum=k,u.index=gt}function C(){const B=u.newAttributes;for(let Q=0,ut=B.length;Q<ut;Q++)B[Q]=0}function M(B){S(B,0)}function S(B,Q){const ut=u.newAttributes,gt=u.enabledAttributes,K=u.attributeDivisors;ut[B]=1,gt[B]===0&&(r.enableVertexAttribArray(B),gt[B]=1),K[B]!==Q&&(r.vertexAttribDivisor(B,Q),K[B]=Q)}function D(){const B=u.newAttributes,Q=u.enabledAttributes;for(let ut=0,gt=Q.length;ut<gt;ut++)Q[ut]!==B[ut]&&(r.disableVertexAttribArray(ut),Q[ut]=0)}function L(B,Q,ut,gt,K,W,k){k===!0?r.vertexAttribIPointer(B,Q,ut,K,W):r.vertexAttribPointer(B,Q,ut,gt,K,W)}function A(B,Q,ut,gt){C();const K=gt.attributes,W=ut.getAttributes(),k=Q.defaultAttributeValues;for(const nt in W){const mt=W[nt];if(mt.location>=0){let Mt=K[nt];if(Mt===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(Mt=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(Mt=B.instanceColor)),Mt!==void 0){const Dt=Mt.normalized,Bt=Mt.itemSize,de=t.get(Mt);if(de===void 0)continue;const H=de.buffer,ht=de.type,$=de.bytesPerElement,ct=ht===r.INT||ht===r.UNSIGNED_INT||Mt.gpuType===Zm;if(Mt.isInterleavedBufferAttribute){const pt=Mt.data,Nt=pt.stride,Pt=Mt.offset;if(pt.isInstancedInterleavedBuffer){for(let xt=0;xt<mt.locationSize;xt++)S(mt.location+xt,pt.meshPerAttribute);B.isInstancedMesh!==!0&&gt._maxInstanceCount===void 0&&(gt._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let xt=0;xt<mt.locationSize;xt++)M(mt.location+xt);r.bindBuffer(r.ARRAY_BUFFER,H);for(let xt=0;xt<mt.locationSize;xt++)L(mt.location+xt,Bt/mt.locationSize,ht,Dt,Nt*$,(Pt+Bt/mt.locationSize*xt)*$,ct)}else{if(Mt.isInstancedBufferAttribute){for(let pt=0;pt<mt.locationSize;pt++)S(mt.location+pt,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&gt._maxInstanceCount===void 0&&(gt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let pt=0;pt<mt.locationSize;pt++)M(mt.location+pt);r.bindBuffer(r.ARRAY_BUFFER,H);for(let pt=0;pt<mt.locationSize;pt++)L(mt.location+pt,Bt/mt.locationSize,ht,Dt,Bt*$,Bt/mt.locationSize*pt*$,ct)}}else if(k!==void 0){const Dt=k[nt];if(Dt!==void 0)switch(Dt.length){case 2:r.vertexAttrib2fv(mt.location,Dt);break;case 3:r.vertexAttrib3fv(mt.location,Dt);break;case 4:r.vertexAttrib4fv(mt.location,Dt);break;default:r.vertexAttrib1fv(mt.location,Dt)}}}}D()}function O(){z();for(const B in s){const Q=s[B];for(const ut in Q){const gt=Q[ut];for(const K in gt){const W=gt[K];for(const k in W)_(W[k].object),delete W[k];delete gt[K]}}delete s[B]}}function N(B){if(s[B.id]===void 0)return;const Q=s[B.id];for(const ut in Q){const gt=Q[ut];for(const K in gt){const W=gt[K];for(const k in W)_(W[k].object),delete W[k];delete gt[K]}}delete s[B.id]}function U(B){for(const Q in s){const ut=s[Q];for(const gt in ut){const K=ut[gt];if(K[B.id]===void 0)continue;const W=K[B.id];for(const k in W)_(W[k].object),delete W[k];delete K[B.id]}}}function b(B){for(const Q in s){const ut=s[Q],gt=B.isInstancedMesh===!0?B.id:0,K=ut[gt];if(K!==void 0){for(const W in K){const k=K[W];for(const nt in k)_(k[nt].object),delete k[nt];delete K[W]}delete ut[gt],Object.keys(ut).length===0&&delete s[Q]}}}function z(){F(),f=!0,u!==l&&(u=l,m(u.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:F,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfObject:b,releaseStatesOfProgram:U,initAttributes:C,enableAttribute:M,disableUnusedAttributes:D}}function z2(r,t,i){let s;function l(p){s=p}function u(p,m){r.drawArrays(s,p,m),i.update(m,s,1)}function f(p,m,_){_!==0&&(r.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let v=0;for(let y=0;y<_;y++)v+=m[y];i.update(v,s,1)}this.setMode=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function I2(r,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(U){return!(U!==ea&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const b=U===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Ti&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ta&&!b)}function p(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(me("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&v===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),D=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:D,maxVaryings:L,maxFragmentUniforms:A,maxSamples:O,samples:N}}function B2(r){const t=this;let i=null,s=0,l=!1,u=!1;const f=new ar,d=new Me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||s!==0||l;return l=v,s=g.length,y},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,y){const E=g.clippingPlanes,C=g.clipIntersection,M=g.clipShadows,S=r.get(g);if(!l||E===null||E.length===0||u&&!M)u?_(null):m();else{const D=u?0:s,L=D*4;let A=S.clippingState||null;p.value=A,A=_(E,v,L,y);for(let O=0;O!==L;++O)A[O]=i[O];S.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=D}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,v,y,E){const C=g!==null?g.length:0;let M=null;if(C!==0){if(M=p.value,E!==!0||M===null){const S=y+C*4,D=v.matrixWorldInverse;d.getNormalMatrix(D),(M===null||M.length<S)&&(M=new Float32Array(S));for(let L=0,A=y;L!==C;++L,A+=4)f.copy(g[L]).applyMatrix4(D,d),f.normal.toArray(M,A),M[A+3]=f.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,M}}const Cs=4,_y=[.125,.215,.35,.446,.526,.582],rr=20,F2=256,Hl=new Cf,xy=new le;let Hp=null,Gp=0,Vp=0,Xp=!1;const H2=new G;class yy{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:f=256,position:d=H2}=u;Hp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Vp=this._renderer.getActiveMipmapLevel(),Xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ey(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=My(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hp,Gp,Vp),this._renderer.xr.enabled=Xp,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===ur||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Vp=this._renderer.getActiveMipmapLevel(),Xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:wi,format:ea,colorSpace:vf,depthBuffer:!1},l=Sy(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sy(t,i,s);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=G2(u)),this._blurMaterial=X2(u,t,i),this._ggxMaterial=V2(u,t,i)}return l}_compileMaterial(t){const i=new He(new Mn,t);this._renderer.compile(i,Hl)}_sceneToCubeUV(t,i,s,l,u){const p=new bi(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(xy),g.toneMapping=ya,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new au,new dn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,M=C.material;let S=!1;const D=t.background;D?D.isColor&&(M.color.copy(D),t.background=null,S=!0):(M.color.copy(xy),S=!0);for(let L=0;L<6;L++){const A=L%3;A===0?(p.up.set(0,m[L],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[L],u.y,u.z)):A===1?(p.up.set(0,0,m[L]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[L],u.z)):(p.up.set(0,m[L],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[L]));const O=this._cubeSize;So(l,A*O,L>2?O:0,O,O),g.setRenderTarget(l),S&&g.render(C,p),g.render(t,p)}g.toneMapping=y,g.autoClear=v,t.background=D}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===ur||t.mapping===wo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ey()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=My());const u=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=u;const d=u.uniforms;d.envMap.value=t;const p=this._cubeSize;So(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,Hl)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(t,u-1,u);i.autoClear=s}_applyGGXFilter(t,i,s){const l=this._renderer,u=this._pingPongRenderTarget,f=this._ggxMaterial,d=this._lodMeshes[s];d.material=f;const p=f.uniforms,m=s/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),g=Math.sqrt(m*m-_*_),v=0+m*1.25,y=g*v,{_lodMax:E}=this,C=this._sizeLods[s],M=3*C*(s>E-Cs?s-E+Cs:0),S=4*(this._cubeSize-C);p.envMap.value=t.texture,p.roughness.value=y,p.mipInt.value=E-i,So(u,M,S,3*C,2*C),l.setRenderTarget(u),l.render(d,Hl),p.envMap.value=u.texture,p.roughness.value=0,p.mipInt.value=E-s,So(t,M,S,3*C,2*C),l.setRenderTarget(t),l.render(d,Hl)}_blur(t,i,s,l,u){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,l,"latitudinal",u),this._halfBlur(f,t,s,s,l,"longitudinal",u)}_halfBlur(t,i,s,l,u,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&ze("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[l];g.material=m;const v=m.uniforms,y=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*rr-1),C=u/E,M=isFinite(u)?1+Math.floor(_*C):rr;M>rr&&me(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${rr}`);const S=[];let D=0;for(let U=0;U<rr;++U){const b=U/C,z=Math.exp(-b*b/2);S.push(z),U===0?D+=z:U<M&&(D+=2*z)}for(let U=0;U<S.length;U++)S[U]=S[U]/D;v.envMap.value=t.texture,v.samples.value=M,v.weights.value=S,v.latitudinal.value=f==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:L}=this;v.dTheta.value=E,v.mipInt.value=L-s;const A=this._sizeLods[l],O=3*A*(l>L-Cs?l-L+Cs:0),N=4*(this._cubeSize-A);So(i,O,N,3*A,2*A),p.setRenderTarget(i),p.render(g,Hl)}}function G2(r){const t=[],i=[],s=[];let l=r;const u=r-Cs+1+_y.length;for(let f=0;f<u;f++){const d=Math.pow(2,l);t.push(d);let p=1/d;f>r-Cs?p=_y[f-r+Cs-1]:f===0&&(p=0),i.push(p);const m=1/(d-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,E=6,C=3,M=2,S=1,D=new Float32Array(C*E*y),L=new Float32Array(M*E*y),A=new Float32Array(S*E*y);for(let N=0;N<y;N++){const U=N%3*2/3-1,b=N>2?0:-1,z=[U,b,0,U+2/3,b,0,U+2/3,b+1,0,U,b,0,U+2/3,b+1,0,U,b+1,0];D.set(z,C*E*N),L.set(v,M*E*N);const F=[N,N,N,N,N,N];A.set(F,S*E*N)}const O=new Mn;O.setAttribute("position",new pn(D,C)),O.setAttribute("uv",new pn(L,M)),O.setAttribute("faceIndex",new pn(A,S)),s.push(new He(O,null)),l>Cs&&l--}return{lodMeshes:s,sizeLods:t,sigmas:i}}function Sy(r,t,i){const s=new hi(r,t,i);return s.texture.mapping=bf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function So(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function V2(r,t,i){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:F2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Df(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function X2(r,t,i){const s=new Float32Array(rr),l=new G(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Df(),fragmentShader:`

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
		`,blending:xa,depthTest:!1,depthWrite:!1})}function My(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:xa,depthTest:!1,depthWrite:!1})}function Ey(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xa,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}class US extends hi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new vS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new au(5,5,5),u=new xn({name:"CubemapFromEquirect",uniforms:Do(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:yn,blending:xa});u.uniforms.tEquirect.value=i;const f=new He(l,u),d=i.minFilter;return i.minFilter===or&&(i.minFilter=Qn),new qT(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,l);t.setRenderTarget(u)}}function k2(r){let t=new WeakMap,i=new WeakMap,s=null;function l(v,y=!1){return v==null?null:y?f(v):u(v)}function u(v){if(v&&v.isTexture){const y=v.mapping;if(y===up||y===cp)if(t.has(v)){const E=t.get(v).texture;return d(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const C=new US(E.height);return C.fromEquirectangularTexture(r,v),t.set(v,C),v.addEventListener("dispose",m),d(C.texture,v.mapping)}else return null}}return v}function f(v){if(v&&v.isTexture){const y=v.mapping,E=y===up||y===cp,C=y===ur||y===wo;if(E||C){let M=i.get(v);const S=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return s===null&&(s=new yy(r)),M=E?s.fromEquirectangular(v,M):s.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),M.texture;if(M!==void 0)return M.texture;{const D=v.image;return E&&D&&D.height>0||C&&D&&p(D)?(s===null&&(s=new yy(r)),M=E?s.fromEquirectangular(v):s.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),v.addEventListener("dispose",_),M.texture):null}}}return v}function d(v,y){return y===up?v.mapping=ur:y===cp&&(v.mapping=wo),v}function p(v){let y=0;const E=6;for(let C=0;C<E;C++)v[C]!==void 0&&y++;return y===E}function m(v){const y=v.target;y.removeEventListener("dispose",m);const E=t.get(y);E!==void 0&&(t.delete(y),E.dispose())}function _(v){const y=v.target;y.removeEventListener("dispose",_);const E=i.get(y);E!==void 0&&(i.delete(y),E.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function W2(r){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=r.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&bo("WebGLRenderer: "+s+" extension not supported."),l}}}function Y2(r,t,i,s){const l={},u=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const E in v.attributes)t.remove(v.attributes[E]);v.removeEventListener("dispose",f),delete l[v.id];const y=u.get(v);y&&(t.remove(y),u.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(g,v){return l[v.id]===!0||(v.addEventListener("dispose",f),l[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const y in v)t.update(v[y],r.ARRAY_BUFFER)}function m(g){const v=[],y=g.index,E=g.attributes.position;let C=0;if(E===void 0)return;if(y!==null){const D=y.array;C=y.version;for(let L=0,A=D.length;L<A;L+=3){const O=D[L+0],N=D[L+1],U=D[L+2];v.push(O,N,N,U,U,O)}}else{const D=E.array;C=E.version;for(let L=0,A=D.length/3-1;L<A;L+=3){const O=L+0,N=L+1,U=L+2;v.push(O,N,N,U,U,O)}}const M=new(E.count>=65535?hS:fS)(v,1);M.version=C;const S=u.get(g);S&&t.remove(S),u.set(g,M)}function _(g){const v=u.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&m(g)}else m(g);return u.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function q2(r,t,i){let s;function l(g){s=g}let u,f;function d(g){u=g.type,f=g.bytesPerElement}function p(g,v){r.drawElements(s,v,u,g*f),i.update(v,s,1)}function m(g,v,y){y!==0&&(r.drawElementsInstanced(s,v,u,g*f,y),i.update(v,s,y))}function _(g,v,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,u,g,0,y);let C=0;for(let M=0;M<y;M++)C+=v[M];i.update(C,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function Z2(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,f,d){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=d*(u/3);break;case r.LINES:i.lines+=d*(u/2);break;case r.LINE_STRIP:i.lines+=d*(u-1);break;case r.LINE_LOOP:i.lines+=d*u;break;case r.POINTS:i.points+=d*u;break;default:ze("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function K2(r,t,i){const s=new WeakMap,l=new un;function u(f,d,p){const m=f.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let F=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",F)};var y=F;v!==void 0&&v.texture.dispose();const E=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),C===!0&&(A=2),M===!0&&(A=3);let O=d.attributes.position.count*A,N=1;O>t.maxTextureSize&&(N=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const U=new Float32Array(O*N*4*g),b=new lS(U,O,N,g);b.type=ta,b.needsUpdate=!0;const z=A*4;for(let B=0;B<g;B++){const Q=S[B],ut=D[B],gt=L[B],K=O*N*4*B;for(let W=0;W<Q.count;W++){const k=W*z;E===!0&&(l.fromBufferAttribute(Q,W),U[K+k+0]=l.x,U[K+k+1]=l.y,U[K+k+2]=l.z,U[K+k+3]=0),C===!0&&(l.fromBufferAttribute(ut,W),U[K+k+4]=l.x,U[K+k+5]=l.y,U[K+k+6]=l.z,U[K+k+7]=0),M===!0&&(l.fromBufferAttribute(gt,W),U[K+k+8]=l.x,U[K+k+9]=l.y,U[K+k+10]=l.z,U[K+k+11]=gt.itemSize===4?l.w:1)}}v={count:g,texture:b,size:new Ct(O,N)},s.set(d,v),d.addEventListener("dispose",F)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const C=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",C),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:u}}function Q2(r,t,i,s,l){let u=new WeakMap;function f(m){const _=l.render.frame,g=m.geometry,v=t.get(m,g);if(u.get(v)!==_&&(t.update(v),u.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const y=m.skeleton;u.get(y)!==_&&(y.update(),u.set(y,_))}return v}function d(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:d}}const J2={[Zy]:"LINEAR_TONE_MAPPING",[Ky]:"REINHARD_TONE_MAPPING",[Qy]:"CINEON_TONE_MAPPING",[qm]:"ACES_FILMIC_TONE_MAPPING",[jy]:"AGX_TONE_MAPPING",[$y]:"NEUTRAL_TONE_MAPPING",[Jy]:"CUSTOM_TONE_MAPPING"};function j2(r,t,i,s,l,u){const f=new hi(t,i,{type:r,depthBuffer:l,stencilBuffer:u,samples:s?4:0,depthTexture:l?new Ro(t,i):void 0}),d=new hi(t,i,{type:wi,depthBuffer:!1,stencilBuffer:!1}),p=new Mn;p.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new an([0,2,0,0,2,0],2));const m=new FT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new He(p,m),g=new Cf(-1,1,1,-1,0,1);let v=null,y=null,E=!1,C,M=null,S=[],D=!1;this.setSize=function(L,A){f.setSize(L,A),d.setSize(L,A);for(let O=0;O<S.length;O++){const N=S[O];N.setSize&&N.setSize(L,A)}},this.setEffects=function(L){S=L,D=S.length>0&&S[0].isRenderPass===!0;const A=f.width,O=f.height;for(let N=0;N<S.length;N++){const U=S[N];U.setSize&&U.setSize(A,O)}},this.begin=function(L,A){if(E||L.toneMapping===ya&&S.length===0)return!1;if(M=A,A!==null){const O=A.width,N=A.height;(f.width!==O||f.height!==N)&&this.setSize(O,N)}return D===!1&&L.setRenderTarget(f),C=L.toneMapping,L.toneMapping=ya,!0},this.hasRenderPass=function(){return D},this.end=function(L,A){L.toneMapping=C,E=!0;let O=f,N=d;for(let U=0;U<S.length;U++){const b=S[U];if(b.enabled!==!1&&(b.render(L,N,O,A),b.needsSwap!==!1)){const z=O;O=N,N=z}}if(v!==L.outputColorSpace||y!==L.toneMapping){v=L.outputColorSpace,y=L.toneMapping,m.defines={},Ie.getTransfer(v)===Ke&&(m.defines.SRGB_TRANSFER="");const U=J2[y];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=O.texture,L.setRenderTarget(M),L.render(_,g),M=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){f.depthTexture&&f.depthTexture.dispose(),f.dispose(),d.dispose(),p.dispose(),m.dispose()}}const LS=new Jn,Vm=new Ro(1,1),OS=new lS,PS=new Ob,zS=new vS,by=[],Ty=[],Ay=new Float32Array(16),wy=new Float32Array(9),Ry=new Float32Array(4);function Lo(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let u=by[l];if(u===void 0&&(u=new Float32Array(l),by[l]=u),t!==0){s.toArray(u,0);for(let f=1,d=0;f!==t;++f)d+=i,r[f].toArray(u,d)}return u}function Un(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Ln(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Nf(r,t){let i=Ty[t];i===void 0&&(i=new Int32Array(t),Ty[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function $2(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function tw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Un(i,t))return;r.uniform2fv(this.addr,t),Ln(i,t)}}function ew(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Un(i,t))return;r.uniform3fv(this.addr,t),Ln(i,t)}}function nw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Un(i,t))return;r.uniform4fv(this.addr,t),Ln(i,t)}}function iw(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Un(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ln(i,t)}else{if(Un(i,s))return;Ry.set(s),r.uniformMatrix2fv(this.addr,!1,Ry),Ln(i,s)}}function aw(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Un(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ln(i,t)}else{if(Un(i,s))return;wy.set(s),r.uniformMatrix3fv(this.addr,!1,wy),Ln(i,s)}}function sw(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Un(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ln(i,t)}else{if(Un(i,s))return;Ay.set(s),r.uniformMatrix4fv(this.addr,!1,Ay),Ln(i,s)}}function rw(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function ow(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Un(i,t))return;r.uniform2iv(this.addr,t),Ln(i,t)}}function lw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Un(i,t))return;r.uniform3iv(this.addr,t),Ln(i,t)}}function uw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Un(i,t))return;r.uniform4iv(this.addr,t),Ln(i,t)}}function cw(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function fw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Un(i,t))return;r.uniform2uiv(this.addr,t),Ln(i,t)}}function hw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Un(i,t))return;r.uniform3uiv(this.addr,t),Ln(i,t)}}function dw(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Un(i,t))return;r.uniform4uiv(this.addr,t),Ln(i,t)}}function pw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?(Vm.compareFunction=i.isReversedDepthBuffer()?n0:e0,u=Vm):u=LS,i.setTexture2D(t||u,l)}function mw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||PS,l)}function gw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||zS,l)}function vw(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||OS,l)}function _w(r){switch(r){case 5126:return $2;case 35664:return tw;case 35665:return ew;case 35666:return nw;case 35674:return iw;case 35675:return aw;case 35676:return sw;case 5124:case 35670:return rw;case 35667:case 35671:return ow;case 35668:case 35672:return lw;case 35669:case 35673:return uw;case 5125:return cw;case 36294:return fw;case 36295:return hw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return vw}}function xw(r,t){r.uniform1fv(this.addr,t)}function yw(r,t){const i=Lo(t,this.size,2);r.uniform2fv(this.addr,i)}function Sw(r,t){const i=Lo(t,this.size,3);r.uniform3fv(this.addr,i)}function Mw(r,t){const i=Lo(t,this.size,4);r.uniform4fv(this.addr,i)}function Ew(r,t){const i=Lo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function bw(r,t){const i=Lo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function Tw(r,t){const i=Lo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function Aw(r,t){r.uniform1iv(this.addr,t)}function ww(r,t){r.uniform2iv(this.addr,t)}function Rw(r,t){r.uniform3iv(this.addr,t)}function Cw(r,t){r.uniform4iv(this.addr,t)}function Dw(r,t){r.uniform1uiv(this.addr,t)}function Nw(r,t){r.uniform2uiv(this.addr,t)}function Uw(r,t){r.uniform3uiv(this.addr,t)}function Lw(r,t){r.uniform4uiv(this.addr,t)}function Ow(r,t,i){const s=this.cache,l=t.length,u=Nf(i,l);Un(s,u)||(r.uniform1iv(this.addr,u),Ln(s,u));let f;this.type===r.SAMPLER_2D_SHADOW?f=Vm:f=LS;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||f,u[d])}function Pw(r,t,i){const s=this.cache,l=t.length,u=Nf(i,l);Un(s,u)||(r.uniform1iv(this.addr,u),Ln(s,u));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||PS,u[f])}function zw(r,t,i){const s=this.cache,l=t.length,u=Nf(i,l);Un(s,u)||(r.uniform1iv(this.addr,u),Ln(s,u));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||zS,u[f])}function Iw(r,t,i){const s=this.cache,l=t.length,u=Nf(i,l);Un(s,u)||(r.uniform1iv(this.addr,u),Ln(s,u));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||OS,u[f])}function Bw(r){switch(r){case 5126:return xw;case 35664:return yw;case 35665:return Sw;case 35666:return Mw;case 35674:return Ew;case 35675:return bw;case 35676:return Tw;case 5124:case 35670:return Aw;case 35667:case 35671:return ww;case 35668:case 35672:return Rw;case 35669:case 35673:return Cw;case 5125:return Dw;case 36294:return Nw;case 36295:return Uw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ow;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Iw}}class Fw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=_w(i.type)}}class Hw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Bw(i.type)}}class Gw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,f=l.length;u!==f;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const kp=/(\w+)(\])?(\[|\.)?/g;function Cy(r,t){r.seq.push(t),r.map[t.id]=t}function Vw(r,t,i){const s=r.name,l=s.length;for(kp.lastIndex=0;;){const u=kp.exec(s),f=kp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===l){Cy(i,m===void 0?new Fw(d,r,t):new Hw(d,r,t));break}else{let g=i.map[d];g===void 0&&(g=new Gw(d),Cy(i,g)),i=g}}}class hf{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const d=t.getActiveUniform(i,f),p=t.getUniformLocation(i,d.name);Vw(d,p,this)}const l=[],u=[];for(const f of this.seq)f.type===t.SAMPLER_2D_SHADOW||f.type===t.SAMPLER_CUBE_SHADOW||f.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(f):u.push(f);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,f=i.length;u!==f;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const f=t[l];f.id in i&&s.push(f)}return s}}function Dy(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const Xw=37297;let kw=0;function Ww(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let f=l;f<u;f++){const d=f+1;s.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return s.join(`
`)}const Ny=new Me;function Yw(r){Ie._getMatrix(Ny,Ie.workingColorSpace,r);const t=`mat3( ${Ny.elements.map(i=>i.toFixed(4))} )`;switch(Ie.getTransfer(r)){case _f:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Uy(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),u=(r.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+Ww(r.getShaderSource(t),d)}else return u}function qw(r,t){const i=Yw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const Zw={[Zy]:"Linear",[Ky]:"Reinhard",[Qy]:"Cineon",[qm]:"ACESFilmic",[jy]:"AgX",[$y]:"Neutral",[Jy]:"Custom"};function Kw(r,t){const i=Zw[t];return i===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const af=new G;function Qw(){Ie.getLuminanceCoefficients(af);const r=af.x.toFixed(4),t=af.y.toFixed(4),i=af.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function jw(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function $w(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(t,l),f=u.name;let d=1;u.type===r.FLOAT_MAT2&&(d=2),u.type===r.FLOAT_MAT3&&(d=3),u.type===r.FLOAT_MAT4&&(d=4),i[f]={type:u.type,location:r.getAttribLocation(t,f),locationSize:d}}return i}function kl(r){return r!==""}function Ly(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oy(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xm(r){return r.replace(tR,nR)}const eR=new Map;function nR(r,t){let i=Re[t];if(i===void 0){const s=eR.get(t);if(s!==void 0)i=Re[s],me('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Xm(i)}const iR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Py(r){return r.replace(iR,aR)}function aR(r,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function zy(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const sR={[rf]:"SHADOWMAP_TYPE_PCF",[Vl]:"SHADOWMAP_TYPE_VSM"};function rR(r){return sR[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const oR={[ur]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE",[bf]:"ENVMAP_TYPE_CUBE_UV"};function lR(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":oR[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const uR={[wo]:"ENVMAP_MODE_REFRACTION"};function cR(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":uR[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fR={[qy]:"ENVMAP_BLENDING_MULTIPLY",[jE]:"ENVMAP_BLENDING_MIX",[$E]:"ENVMAP_BLENDING_ADD"};function hR(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":fR[r.combine]||"ENVMAP_BLENDING_NONE"}function dR(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function pR(r,t,i,s){const l=r.getContext(),u=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=rR(i),m=lR(i),_=cR(i),g=hR(i),v=dR(i),y=Jw(i),E=jw(u),C=l.createProgram();let M,S,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(kl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(kl).join(`
`),S.length>0&&(S+=`
`)):(M=[zy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),S=[zy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ya?"#define TONE_MAPPING":"",i.toneMapping!==ya?Re.tonemapping_pars_fragment:"",i.toneMapping!==ya?Kw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,qw("linearToOutputTexel",i.outputColorSpace),Qw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(kl).join(`
`)),f=Xm(f),f=Ly(f,i),f=Oy(f,i),d=Xm(d),d=Ly(d,i),d=Oy(d,i),f=Py(f),d=Py(d),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===Ox?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ox?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=D+M+f,A=D+S+d,O=Dy(l,l.VERTEX_SHADER,L),N=Dy(l,l.FRAGMENT_SHADER,A);l.attachShader(C,O),l.attachShader(C,N),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function U(B){if(r.debug.checkShaderErrors){const Q=l.getProgramInfoLog(C)||"",ut=l.getShaderInfoLog(O)||"",gt=l.getShaderInfoLog(N)||"",K=Q.trim(),W=ut.trim(),k=gt.trim();let nt=!0,mt=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(nt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,C,O,N);else{const Mt=Uy(l,O,"vertex"),Dt=Uy(l,N,"fragment");ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+Mt+`
`+Dt)}else K!==""?me("WebGLProgram: Program Info Log:",K):(W===""||k==="")&&(mt=!1);mt&&(B.diagnostics={runnable:nt,programLog:K,vertexShader:{log:W,prefix:M},fragmentShader:{log:k,prefix:S}})}l.deleteShader(O),l.deleteShader(N),b=new hf(l,C),z=$w(l,C)}let b;this.getUniforms=function(){return b===void 0&&U(this),b};let z;this.getAttributes=function(){return z===void 0&&U(this),z};let F=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=l.getProgramParameter(C,Xw)),F},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=kw++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=O,this.fragmentShader=N,this}let mR=0;class gR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new vR(t),i.set(t,s)),s}}class vR{constructor(t){this.id=mR++,this.code=t,this.usedTimes=0}}function _R(r){return r===cr||r===mf||r===gf}function xR(r,t,i,s,l,u){const f=new uS,d=new gR,p=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer;let v=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return p.add(b),b===0?"uv":`uv${b}`}function C(b,z,F,B,Q,ut){const gt=B.fog,K=Q.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,nt=t.get(b.envMap||W,k),mt=nt&&nt.mapping===bf?nt.image.height:null,Mt=y[b.type];b.precision!==null&&(v=s.getMaxPrecision(b.precision),v!==b.precision&&me("WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));const Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Bt=Dt!==void 0?Dt.length:0;let de=0;K.morphAttributes.position!==void 0&&(de=1),K.morphAttributes.normal!==void 0&&(de=2),K.morphAttributes.color!==void 0&&(de=3);let H,ht,$,ct;if(Mt){const kt=va[Mt];H=kt.vertexShader,ht=kt.fragmentShader}else{H=b.vertexShader,ht=b.fragmentShader;const kt=d.getVertexShaderStage(b),Ge=d.getFragmentShaderStage(b);d.update(b,kt,Ge),$=kt.id,ct=Ge.id}const pt=r.getRenderTarget(),Nt=r.state.buffers.depth.getReversed(),Pt=Q.isInstancedMesh===!0,xt=Q.isBatchedMesh===!0,Lt=!!b.map,te=!!b.matcap,bt=!!nt,At=!!b.aoMap,Et=!!b.lightMap,Rt=!!b.bumpMap&&b.wireframe===!1,Tt=!!b.normalMap,ee=!!b.displacementMap,jt=!!b.emissiveMap,ue=!!b.metalnessMap,ce=!!b.roughnessMap,V=b.anisotropy>0,Ce=b.clearcoat>0,_e=b.dispersion>0,P=b.iridescence>0,T=b.sheen>0,tt=b.transmission>0,it=V&&!!b.anisotropyMap,ft=Ce&&!!b.clearcoatMap,Ut=Ce&&!!b.clearcoatNormalMap,zt=Ce&&!!b.clearcoatRoughnessMap,dt=P&&!!b.iridescenceMap,yt=P&&!!b.iridescenceThicknessMap,It=T&&!!b.sheenColorMap,re=T&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Gt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,he=tt&&!!b.transmissionMap,ye=tt&&!!b.thicknessMap,q=!!b.gradientMap,Ot=!!b.alphaMap,St=b.alphaTest>0,Ft=!!b.alphaHash,qt=!!b.extensions;let wt=ya;b.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(wt=r.toneMapping);const ne={shaderID:Mt,shaderType:b.type,shaderName:b.name,vertexShader:H,fragmentShader:ht,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:xt,batchingColor:xt&&Q._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&Q.instanceColor!==null,instancingMorph:Pt&&Q.morphTexture!==null,outputColorSpace:pt===null?r.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Lt,matcap:te,envMap:bt,envMapMode:bt&&nt.mapping,envMapCubeUVHeight:mt,aoMap:At,lightMap:Et,bumpMap:Rt,normalMap:Tt,displacementMap:ee,emissiveMap:jt,normalMapObjectSpace:Tt&&b.normalMapType===nb,normalMapTangentSpace:Tt&&b.normalMapType===zm,packedNormalMap:Tt&&b.normalMapType===zm&&_R(b.normalMap.format),metalnessMap:ue,roughnessMap:ce,anisotropy:V,anisotropyMap:it,clearcoat:Ce,clearcoatMap:ft,clearcoatNormalMap:Ut,clearcoatRoughnessMap:zt,dispersion:_e,iridescence:P,iridescenceMap:dt,iridescenceThicknessMap:yt,sheen:T,sheenColorMap:It,sheenRoughnessMap:re,specularMap:Vt,specularColorMap:Gt,specularIntensityMap:Kt,transmission:tt,transmissionMap:he,thicknessMap:ye,gradientMap:q,opaque:b.transparent===!1&&b.blending===Eo&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:St,alphaHash:Ft,combine:b.combine,mapUv:Lt&&E(b.map.channel),aoMapUv:At&&E(b.aoMap.channel),lightMapUv:Et&&E(b.lightMap.channel),bumpMapUv:Rt&&E(b.bumpMap.channel),normalMapUv:Tt&&E(b.normalMap.channel),displacementMapUv:ee&&E(b.displacementMap.channel),emissiveMapUv:jt&&E(b.emissiveMap.channel),metalnessMapUv:ue&&E(b.metalnessMap.channel),roughnessMapUv:ce&&E(b.roughnessMap.channel),anisotropyMapUv:it&&E(b.anisotropyMap.channel),clearcoatMapUv:ft&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:It&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&E(b.sheenRoughnessMap.channel),specularMapUv:Vt&&E(b.specularMap.channel),specularColorMapUv:Gt&&E(b.specularColorMap.channel),specularIntensityMapUv:Kt&&E(b.specularIntensityMap.channel),transmissionMapUv:he&&E(b.transmissionMap.channel),thicknessMapUv:ye&&E(b.thicknessMap.channel),alphaMapUv:Ot&&E(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Tt||V),vertexNormals:!!K.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!K.attributes.uv&&(Lt||Ot),fog:!!gt,useFog:b.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||K.attributes.normal===void 0&&Tt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Nt,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:de,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numLightProbeGrids:ut.length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:wt,decodeVideoTexture:Lt&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===Ke,decodeVideoTextureEmissive:jt&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===Ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=p.has(1),ne.vertexUv2s=p.has(2),ne.vertexUv3s=p.has(3),p.clear(),ne}function M(b){const z=[];if(b.shaderID?z.push(b.shaderID):(z.push(b.customVertexShaderID),z.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)z.push(F),z.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(S(z,b),D(z,b),z.push(r.outputColorSpace)),z.push(b.customProgramCacheKey),z.join()}function S(b,z){b.push(z.precision),b.push(z.outputColorSpace),b.push(z.envMapMode),b.push(z.envMapCubeUVHeight),b.push(z.mapUv),b.push(z.alphaMapUv),b.push(z.lightMapUv),b.push(z.aoMapUv),b.push(z.bumpMapUv),b.push(z.normalMapUv),b.push(z.displacementMapUv),b.push(z.emissiveMapUv),b.push(z.metalnessMapUv),b.push(z.roughnessMapUv),b.push(z.anisotropyMapUv),b.push(z.clearcoatMapUv),b.push(z.clearcoatNormalMapUv),b.push(z.clearcoatRoughnessMapUv),b.push(z.iridescenceMapUv),b.push(z.iridescenceThicknessMapUv),b.push(z.sheenColorMapUv),b.push(z.sheenRoughnessMapUv),b.push(z.specularMapUv),b.push(z.specularColorMapUv),b.push(z.specularIntensityMapUv),b.push(z.transmissionMapUv),b.push(z.thicknessMapUv),b.push(z.combine),b.push(z.fogExp2),b.push(z.sizeAttenuation),b.push(z.morphTargetsCount),b.push(z.morphAttributeCount),b.push(z.numDirLights),b.push(z.numPointLights),b.push(z.numSpotLights),b.push(z.numSpotLightMaps),b.push(z.numHemiLights),b.push(z.numRectAreaLights),b.push(z.numDirLightShadows),b.push(z.numPointLightShadows),b.push(z.numSpotLightShadows),b.push(z.numSpotLightShadowsWithMaps),b.push(z.numLightProbes),b.push(z.shadowMapType),b.push(z.toneMapping),b.push(z.numClippingPlanes),b.push(z.numClipIntersection),b.push(z.depthPacking)}function D(b,z){f.disableAll(),z.instancing&&f.enable(0),z.instancingColor&&f.enable(1),z.instancingMorph&&f.enable(2),z.matcap&&f.enable(3),z.envMap&&f.enable(4),z.normalMapObjectSpace&&f.enable(5),z.normalMapTangentSpace&&f.enable(6),z.clearcoat&&f.enable(7),z.iridescence&&f.enable(8),z.alphaTest&&f.enable(9),z.vertexColors&&f.enable(10),z.vertexAlphas&&f.enable(11),z.vertexUv1s&&f.enable(12),z.vertexUv2s&&f.enable(13),z.vertexUv3s&&f.enable(14),z.vertexTangents&&f.enable(15),z.anisotropy&&f.enable(16),z.alphaHash&&f.enable(17),z.batching&&f.enable(18),z.dispersion&&f.enable(19),z.batchingColor&&f.enable(20),z.gradientMap&&f.enable(21),z.packedNormalMap&&f.enable(22),z.vertexNormals&&f.enable(23),b.push(f.mask),f.disableAll(),z.fog&&f.enable(0),z.useFog&&f.enable(1),z.flatShading&&f.enable(2),z.logarithmicDepthBuffer&&f.enable(3),z.reversedDepthBuffer&&f.enable(4),z.skinning&&f.enable(5),z.morphTargets&&f.enable(6),z.morphNormals&&f.enable(7),z.morphColors&&f.enable(8),z.premultipliedAlpha&&f.enable(9),z.shadowMapEnabled&&f.enable(10),z.doubleSided&&f.enable(11),z.flipSided&&f.enable(12),z.useDepthPacking&&f.enable(13),z.dithering&&f.enable(14),z.transmission&&f.enable(15),z.sheen&&f.enable(16),z.opaque&&f.enable(17),z.pointsUvs&&f.enable(18),z.decodeVideoTexture&&f.enable(19),z.decodeVideoTextureEmissive&&f.enable(20),z.alphaToCoverage&&f.enable(21),z.numLightProbeGrids>0&&f.enable(22),z.hasPositionAttribute&&f.enable(23),b.push(f.mask)}function L(b){const z=y[b.type];let F;if(z){const B=va[z];F=Mf.clone(B.uniforms)}else F=b.uniforms;return F}function A(b,z){let F=_.get(z);return F!==void 0?++F.usedTimes:(F=new pR(r,z,b,l),m.push(F),_.set(z,F)),F}function O(b){if(--b.usedTimes===0){const z=m.indexOf(b);m[z]=m[m.length-1],m.pop(),_.delete(b.cacheKey),b.destroy()}}function N(b){d.remove(b)}function U(){d.dispose()}return{getParameters:C,getProgramCacheKey:M,getUniforms:L,acquireProgram:A,releaseProgram:O,releaseShaderCache:N,programs:m,dispose:U}}function yR(){let r=new WeakMap;function t(f){return r.has(f)}function i(f){let d=r.get(f);return d===void 0&&(d={},r.set(f,d)),d}function s(f){r.delete(f)}function l(f,d,p){r.get(f)[d]=p}function u(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function SR(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Iy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function By(){const r=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function f(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function d(v,y,E,C,M,S){let D=r[t];return D===void 0?(D={id:v.id,object:v,geometry:y,material:E,materialVariant:f(v),groupOrder:C,renderOrder:v.renderOrder,z:M,group:S},r[t]=D):(D.id=v.id,D.object=v,D.geometry=y,D.material=E,D.materialVariant=f(v),D.groupOrder=C,D.renderOrder=v.renderOrder,D.z=M,D.group=S),t++,D}function p(v,y,E,C,M,S){const D=d(v,y,E,C,M,S);E.transmission>0?s.push(D):E.transparent===!0?l.push(D):i.push(D)}function m(v,y,E,C,M,S){const D=d(v,y,E,C,M,S);E.transmission>0?s.unshift(D):E.transparent===!0?l.unshift(D):i.unshift(D)}function _(v,y,E){i.length>1&&i.sort(v||SR),s.length>1&&s.sort(y||Iy),l.length>1&&l.sort(y||Iy),E&&(i.reverse(),s.reverse(),l.reverse())}function g(){for(let v=t,y=r.length;v<y;v++){const E=r[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:g,sort:_}}function MR(){let r=new WeakMap;function t(s,l){const u=r.get(s);let f;return u===void 0?(f=new By,r.set(s,[f])):l>=u.length?(f=new By,u.push(f)):f=u[l],f}function i(){r=new WeakMap}return{get:t,dispose:i}}function ER(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new G,color:new le};break;case"SpotLight":i={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=i,i}}}function bR(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let TR=0;function AR(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wR(r){const t=new ER,i=bR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new G);const l=new G,u=new $e,f=new $e;function d(m){let _=0,g=0,v=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let y=0,E=0,C=0,M=0,S=0,D=0,L=0,A=0,O=0,N=0,U=0;m.sort(AR);for(let z=0,F=m.length;z<F;z++){const B=m[z],Q=B.color,ut=B.intensity,gt=B.distance;let K=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===cr?K=B.shadow.map.texture:K=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)_+=Q.r*ut,g+=Q.g*ut,v+=Q.b*ut;else if(B.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(B.sh.coefficients[W],ut);U++}else if(B.isDirectionalLight){const W=t.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const k=B.shadow,nt=i.get(B);nt.shadowIntensity=k.intensity,nt.shadowBias=k.bias,nt.shadowNormalBias=k.normalBias,nt.shadowRadius=k.radius,nt.shadowMapSize=k.mapSize,s.directionalShadow[y]=nt,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=B.shadow.matrix,D++}s.directional[y]=W,y++}else if(B.isSpotLight){const W=t.get(B);W.position.setFromMatrixPosition(B.matrixWorld),W.color.copy(Q).multiplyScalar(ut),W.distance=gt,W.coneCos=Math.cos(B.angle),W.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),W.decay=B.decay,s.spot[C]=W;const k=B.shadow;if(B.map&&(s.spotLightMap[O]=B.map,O++,k.updateMatrices(B),B.castShadow&&N++),s.spotLightMatrix[C]=k.matrix,B.castShadow){const nt=i.get(B);nt.shadowIntensity=k.intensity,nt.shadowBias=k.bias,nt.shadowNormalBias=k.normalBias,nt.shadowRadius=k.radius,nt.shadowMapSize=k.mapSize,s.spotShadow[C]=nt,s.spotShadowMap[C]=K,A++}C++}else if(B.isRectAreaLight){const W=t.get(B);W.color.copy(Q).multiplyScalar(ut),W.halfWidth.set(B.width*.5,0,0),W.halfHeight.set(0,B.height*.5,0),s.rectArea[M]=W,M++}else if(B.isPointLight){const W=t.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),W.distance=B.distance,W.decay=B.decay,B.castShadow){const k=B.shadow,nt=i.get(B);nt.shadowIntensity=k.intensity,nt.shadowBias=k.bias,nt.shadowNormalBias=k.normalBias,nt.shadowRadius=k.radius,nt.shadowMapSize=k.mapSize,nt.shadowCameraNear=k.camera.near,nt.shadowCameraFar=k.camera.far,s.pointShadow[E]=nt,s.pointShadowMap[E]=K,s.pointShadowMatrix[E]=B.shadow.matrix,L++}s.point[E]=W,E++}else if(B.isHemisphereLight){const W=t.get(B);W.skyColor.copy(B.color).multiplyScalar(ut),W.groundColor.copy(B.groundColor).multiplyScalar(ut),s.hemi[S]=W,S++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Yt.LTC_FLOAT_1,s.rectAreaLTC2=Yt.LTC_FLOAT_2):(s.rectAreaLTC1=Yt.LTC_HALF_1,s.rectAreaLTC2=Yt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const b=s.hash;(b.directionalLength!==y||b.pointLength!==E||b.spotLength!==C||b.rectAreaLength!==M||b.hemiLength!==S||b.numDirectionalShadows!==D||b.numPointShadows!==L||b.numSpotShadows!==A||b.numSpotMaps!==O||b.numLightProbes!==U)&&(s.directional.length=y,s.spot.length=C,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=A+O-N,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=U,b.directionalLength=y,b.pointLength=E,b.spotLength=C,b.rectAreaLength=M,b.hemiLength=S,b.numDirectionalShadows=D,b.numPointShadows=L,b.numSpotShadows=A,b.numSpotMaps=O,b.numLightProbes=U,s.version=TR++)}function p(m,_){let g=0,v=0,y=0,E=0,C=0;const M=_.matrixWorldInverse;for(let S=0,D=m.length;S<D;S++){const L=m[S];if(L.isDirectionalLight){const A=s.directional[g];A.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),g++}else if(L.isSpotLight){const A=s.spot[y];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),y++}else if(L.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(M),f.identity(),u.copy(L.matrixWorld),u.premultiply(M),f.extractRotation(u),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),A.halfWidth.applyMatrix4(f),A.halfHeight.applyMatrix4(f),E++}else if(L.isPointLight){const A=s.point[v];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(M),v++}else if(L.isHemisphereLight){const A=s.hemi[C];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(M),C++}}}return{setup:d,setupView:p,state:s}}function Fy(r){const t=new wR(r),i=[],s=[],l=[];function u(v){g.camera=v,i.length=0,s.length=0,l.length=0}function f(v){i.push(v)}function d(v){s.push(v)}function p(v){l.push(v)}function m(){t.setup(i)}function _(v){t.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:m,setupLightsView:_,pushLight:f,pushShadow:d,pushLightProbeGrid:p}}function RR(r){let t=new WeakMap;function i(l,u=0){const f=t.get(l);let d;return f===void 0?(d=new Fy(r),t.set(l,[d])):u>=f.length?(d=new Fy(r),f.push(d)):d=f[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const CR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,NR=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],UR=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Hy=new $e,Gl=new G,Wp=new G;function LR(r,t,i){let s=new s0;const l=new Ct,u=new Ct,f=new un,d=new GT,p=new VT,m={},_=i.maxTextureSize,g={[Ai]:yn,[yn]:Ai,[Gi]:Gi},v=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:CR,fragmentShader:DR}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const E=new Mn;E.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new He(E,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let S=this.type;this.render=function(N,U,b){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||N.length===0)return;this.type===LE&&(me("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=rf);const z=r.getRenderTarget(),F=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),Q=r.state;Q.setBlending(xa),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ut=S!==this.type;ut&&U.traverse(function(gt){gt.material&&(Array.isArray(gt.material)?gt.material.forEach(K=>K.needsUpdate=!0):gt.material.needsUpdate=!0)});for(let gt=0,K=N.length;gt<K;gt++){const W=N[gt],k=W.shadow;if(k===void 0){me("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const nt=k.getFrameExtents();l.multiply(nt),u.copy(k.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/nt.x),l.x=u.x*nt.x,k.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/nt.y),l.y=u.y*nt.y,k.mapSize.y=u.y));const mt=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=mt,k.map===null||ut===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Vl){if(W.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new hi(l.x,l.y,{format:cr,type:wi,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Ro(l.x,l.y,ta),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Ya,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn}else W.isPointLight?(k.map=new US(l.x),k.map.depthTexture=new nT(l.x,Ma)):(k.map=new hi(l.x,l.y),k.map.depthTexture=new Ro(l.x,l.y,Ma)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Ya,this.type===rf?(k.map.depthTexture.compareFunction=mt?n0:e0,k.map.depthTexture.minFilter=Qn,k.map.depthTexture.magFilter=Qn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn);k.camera.updateProjectionMatrix()}const Mt=k.map.isWebGLCubeRenderTarget?6:1;for(let Dt=0;Dt<Mt;Dt++){if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,Dt),r.clear();else{Dt===0&&(r.setRenderTarget(k.map),r.clear());const Bt=k.getViewport(Dt);f.set(u.x*Bt.x,u.y*Bt.y,u.x*Bt.z,u.y*Bt.w),Q.viewport(f)}if(W.isPointLight){const Bt=k.camera,de=k.matrix,H=W.distance||Bt.far;H!==Bt.far&&(Bt.far=H,Bt.updateProjectionMatrix()),Gl.setFromMatrixPosition(W.matrixWorld),Bt.position.copy(Gl),Wp.copy(Bt.position),Wp.add(NR[Dt]),Bt.up.copy(UR[Dt]),Bt.lookAt(Wp),Bt.updateMatrixWorld(),de.makeTranslation(-Gl.x,-Gl.y,-Gl.z),Hy.multiplyMatrices(Bt.projectionMatrix,Bt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hy,Bt.coordinateSystem,Bt.reversedDepth)}else k.updateMatrices(W);s=k.getFrustum(),A(U,b,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Vl&&D(k,b),k.needsUpdate=!1}S=this.type,M.needsUpdate=!1,r.setRenderTarget(z,F,B)};function D(N,U){const b=t.update(C);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new hi(l.x,l.y,{format:cr,type:wi})),v.uniforms.shadow_pass.value=N.map.depthTexture,v.uniforms.resolution.value=N.mapSize,v.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(U,null,b,v,C,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value=N.mapSize,y.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(U,null,b,y,C,null)}function L(N,U,b,z){let F=null;const B=b.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(B!==void 0)F=B;else if(F=b.isPointLight===!0?p:d,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const Q=F.uuid,ut=U.uuid;let gt=m[Q];gt===void 0&&(gt={},m[Q]=gt);let K=gt[ut];K===void 0&&(K=F.clone(),gt[ut]=K,U.addEventListener("dispose",O)),F=K}if(F.visible=U.visible,F.wireframe=U.wireframe,z===Vl?F.side=U.shadowSide!==null?U.shadowSide:U.side:F.side=U.shadowSide!==null?U.shadowSide:g[U.side],F.alphaMap=U.alphaMap,F.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,F.map=U.map,F.clipShadows=U.clipShadows,F.clippingPlanes=U.clippingPlanes,F.clipIntersection=U.clipIntersection,F.displacementMap=U.displacementMap,F.displacementScale=U.displacementScale,F.displacementBias=U.displacementBias,F.wireframeLinewidth=U.wireframeLinewidth,F.linewidth=U.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const Q=r.properties.get(F);Q.light=b}return F}function A(N,U,b,z,F){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&F===Vl)&&(!N.frustumCulled||s.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,N.matrixWorld);const ut=t.update(N),gt=N.material;if(Array.isArray(gt)){const K=ut.groups;for(let W=0,k=K.length;W<k;W++){const nt=K[W],mt=gt[nt.materialIndex];if(mt&&mt.visible){const Mt=L(N,mt,z,F);N.onBeforeShadow(r,N,U,b,ut,Mt,nt),r.renderBufferDirect(b,null,ut,Mt,N,nt),N.onAfterShadow(r,N,U,b,ut,Mt,nt)}}}else if(gt.visible){const K=L(N,gt,z,F);N.onBeforeShadow(r,N,U,b,ut,K,null),r.renderBufferDirect(b,null,ut,K,N,null),N.onAfterShadow(r,N,U,b,ut,K,null)}}const Q=N.children;for(let ut=0,gt=Q.length;ut<gt;ut++)A(Q[ut],U,b,z,F)}function O(N){N.target.removeEventListener("dispose",O);for(const b in m){const z=m[b],F=N.target.uuid;F in z&&(z[F].dispose(),delete z[F])}}}function OR(r,t){function i(){let q=!1;const Ot=new un;let St=null;const Ft=new un(0,0,0,0);return{setMask:function(qt){St!==qt&&!q&&(r.colorMask(qt,qt,qt,qt),St=qt)},setLocked:function(qt){q=qt},setClear:function(qt,wt,ne,kt,Ge){Ge===!0&&(qt*=kt,wt*=kt,ne*=kt),Ot.set(qt,wt,ne,kt),Ft.equals(Ot)===!1&&(r.clearColor(qt,wt,ne,kt),Ft.copy(Ot))},reset:function(){q=!1,St=null,Ft.set(-1,0,0,0)}}}function s(){let q=!1,Ot=!1,St=null,Ft=null,qt=null;return{setReversed:function(wt){if(Ot!==wt){const ne=t.get("EXT_clip_control");wt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Ot=wt;const kt=qt;qt=null,this.setClear(kt)}},getReversed:function(){return Ot},setTest:function(wt){wt?pt(r.DEPTH_TEST):Nt(r.DEPTH_TEST)},setMask:function(wt){St!==wt&&!q&&(r.depthMask(wt),St=wt)},setFunc:function(wt){if(Ot&&(wt=hb[wt]),Ft!==wt){switch(wt){case Jp:r.depthFunc(r.NEVER);break;case jp:r.depthFunc(r.ALWAYS);break;case $p:r.depthFunc(r.LESS);break;case Ao:r.depthFunc(r.LEQUAL);break;case tm:r.depthFunc(r.EQUAL);break;case em:r.depthFunc(r.GEQUAL);break;case nm:r.depthFunc(r.GREATER);break;case im:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ft=wt}},setLocked:function(wt){q=wt},setClear:function(wt){qt!==wt&&(qt=wt,Ot&&(wt=1-wt),r.clearDepth(wt))},reset:function(){q=!1,St=null,Ft=null,qt=null,Ot=!1}}}function l(){let q=!1,Ot=null,St=null,Ft=null,qt=null,wt=null,ne=null,kt=null,Ge=null;return{setTest:function(Ae){q||(Ae?pt(r.STENCIL_TEST):Nt(r.STENCIL_TEST))},setMask:function(Ae){Ot!==Ae&&!q&&(r.stencilMask(Ae),Ot=Ae)},setFunc:function(Ae,Ri,Ci){(St!==Ae||Ft!==Ri||qt!==Ci)&&(r.stencilFunc(Ae,Ri,Ci),St=Ae,Ft=Ri,qt=Ci)},setOp:function(Ae,Ri,Ci){(wt!==Ae||ne!==Ri||kt!==Ci)&&(r.stencilOp(Ae,Ri,Ci),wt=Ae,ne=Ri,kt=Ci)},setLocked:function(Ae){q=Ae},setClear:function(Ae){Ge!==Ae&&(r.clearStencil(Ae),Ge=Ae)},reset:function(){q=!1,Ot=null,St=null,Ft=null,qt=null,wt=null,ne=null,kt=null,Ge=null}}}const u=new i,f=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},v={},y=new WeakMap,E=[],C=null,M=!1,S=null,D=null,L=null,A=null,O=null,N=null,U=null,b=new le(0,0,0),z=0,F=!1,B=null,Q=null,ut=null,gt=null,K=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,nt=0;const mt=r.getParameter(r.VERSION);mt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(mt)[1]),k=nt>=1):mt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),k=nt>=2);let Mt=null,Dt={};const Bt=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),H=new un().fromArray(Bt),ht=new un().fromArray(de);function $(q,Ot,St,Ft){const qt=new Uint8Array(4),wt=r.createTexture();r.bindTexture(q,wt),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<St;ne++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Ot,0,r.RGBA,1,1,Ft,0,r.RGBA,r.UNSIGNED_BYTE,qt):r.texImage2D(Ot+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,qt);return wt}const ct={};ct[r.TEXTURE_2D]=$(r.TEXTURE_2D,r.TEXTURE_2D,1),ct[r.TEXTURE_CUBE_MAP]=$(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[r.TEXTURE_2D_ARRAY]=$(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ct[r.TEXTURE_3D]=$(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),d.setClear(0),pt(r.DEPTH_TEST),f.setFunc(Ao),Rt(!1),Tt(Dx),pt(r.CULL_FACE),At(xa);function pt(q){_[q]!==!0&&(r.enable(q),_[q]=!0)}function Nt(q){_[q]!==!1&&(r.disable(q),_[q]=!1)}function Pt(q,Ot){return v[q]!==Ot?(r.bindFramebuffer(q,Ot),v[q]=Ot,q===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=Ot),q===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=Ot),!0):!1}function xt(q,Ot){let St=E,Ft=!1;if(q){St=y.get(Ot),St===void 0&&(St=[],y.set(Ot,St));const qt=q.textures;if(St.length!==qt.length||St[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,ne=qt.length;wt<ne;wt++)St[wt]=r.COLOR_ATTACHMENT0+wt;St.length=qt.length,Ft=!0}}else St[0]!==r.BACK&&(St[0]=r.BACK,Ft=!0);Ft&&r.drawBuffers(St)}function Lt(q){return C!==q?(r.useProgram(q),C=q,!0):!1}const te={[sr]:r.FUNC_ADD,[PE]:r.FUNC_SUBTRACT,[zE]:r.FUNC_REVERSE_SUBTRACT};te[IE]=r.MIN,te[BE]=r.MAX;const bt={[FE]:r.ZERO,[HE]:r.ONE,[GE]:r.SRC_COLOR,[Kp]:r.SRC_ALPHA,[qE]:r.SRC_ALPHA_SATURATE,[WE]:r.DST_COLOR,[XE]:r.DST_ALPHA,[VE]:r.ONE_MINUS_SRC_COLOR,[Qp]:r.ONE_MINUS_SRC_ALPHA,[YE]:r.ONE_MINUS_DST_COLOR,[kE]:r.ONE_MINUS_DST_ALPHA,[ZE]:r.CONSTANT_COLOR,[KE]:r.ONE_MINUS_CONSTANT_COLOR,[QE]:r.CONSTANT_ALPHA,[JE]:r.ONE_MINUS_CONSTANT_ALPHA};function At(q,Ot,St,Ft,qt,wt,ne,kt,Ge,Ae){if(q===xa){M===!0&&(Nt(r.BLEND),M=!1);return}if(M===!1&&(pt(r.BLEND),M=!0),q!==OE){if(q!==S||Ae!==F){if((D!==sr||O!==sr)&&(r.blendEquation(r.FUNC_ADD),D=sr,O=sr),Ae)switch(q){case Eo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case on:r.blendFunc(r.ONE,r.ONE);break;case Nx:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ux:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ze("WebGLState: Invalid blending: ",q);break}else switch(q){case Eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case on:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nx:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ux:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",q);break}L=null,A=null,N=null,U=null,b.set(0,0,0),z=0,S=q,F=Ae}return}qt=qt||Ot,wt=wt||St,ne=ne||Ft,(Ot!==D||qt!==O)&&(r.blendEquationSeparate(te[Ot],te[qt]),D=Ot,O=qt),(St!==L||Ft!==A||wt!==N||ne!==U)&&(r.blendFuncSeparate(bt[St],bt[Ft],bt[wt],bt[ne]),L=St,A=Ft,N=wt,U=ne),(kt.equals(b)===!1||Ge!==z)&&(r.blendColor(kt.r,kt.g,kt.b,Ge),b.copy(kt),z=Ge),S=q,F=!1}function Et(q,Ot){q.side===Gi?Nt(r.CULL_FACE):pt(r.CULL_FACE);let St=q.side===yn;Ot&&(St=!St),Rt(St),q.blending===Eo&&q.transparent===!1?At(xa):At(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),f.setFunc(q.depthFunc),f.setTest(q.depthTest),f.setMask(q.depthWrite),u.setMask(q.colorWrite);const Ft=q.stencilWrite;d.setTest(Ft),Ft&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),jt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?pt(r.SAMPLE_ALPHA_TO_COVERAGE):Nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(q){B!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),B=q)}function Tt(q){q!==NE?(pt(r.CULL_FACE),q!==Q&&(q===Dx?r.cullFace(r.BACK):q===UE?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Nt(r.CULL_FACE),Q=q}function ee(q){q!==ut&&(k&&r.lineWidth(q),ut=q)}function jt(q,Ot,St){q?(pt(r.POLYGON_OFFSET_FILL),(gt!==Ot||K!==St)&&(gt=Ot,K=St,f.getReversed()&&(Ot=-Ot),r.polygonOffset(Ot,St))):Nt(r.POLYGON_OFFSET_FILL)}function ue(q){q?pt(r.SCISSOR_TEST):Nt(r.SCISSOR_TEST)}function ce(q){q===void 0&&(q=r.TEXTURE0+W-1),Mt!==q&&(r.activeTexture(q),Mt=q)}function V(q,Ot,St){St===void 0&&(Mt===null?St=r.TEXTURE0+W-1:St=Mt);let Ft=Dt[St];Ft===void 0&&(Ft={type:void 0,texture:void 0},Dt[St]=Ft),(Ft.type!==q||Ft.texture!==Ot)&&(Mt!==St&&(r.activeTexture(St),Mt=St),r.bindTexture(q,Ot||ct[q]),Ft.type=q,Ft.texture=Ot)}function Ce(){const q=Dt[Mt];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function _e(){try{r.compressedTexImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function T(){try{r.texSubImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function tt(){try{r.texSubImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function it(){try{r.compressedTexSubImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function ft(){try{r.compressedTexSubImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function Ut(){try{r.texStorage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function zt(){try{r.texStorage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function dt(){try{r.texImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function yt(){try{r.texImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function It(q){return g[q]!==void 0?g[q]:r.getParameter(q)}function re(q,Ot){g[q]!==Ot&&(r.pixelStorei(q,Ot),g[q]=Ot)}function Vt(q){H.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),H.copy(q))}function Gt(q){ht.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),ht.copy(q))}function Kt(q,Ot){let St=m.get(Ot);St===void 0&&(St=new WeakMap,m.set(Ot,St));let Ft=St.get(q);Ft===void 0&&(Ft=r.getUniformBlockIndex(Ot,q.name),St.set(q,Ft))}function he(q,Ot){const Ft=m.get(Ot).get(q);p.get(Ot)!==Ft&&(r.uniformBlockBinding(Ot,Ft,q.__bindingPointIndex),p.set(Ot,Ft))}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),_={},g={},Mt=null,Dt={},v={},y=new WeakMap,E=[],C=null,M=!1,S=null,D=null,L=null,A=null,O=null,N=null,U=null,b=new le(0,0,0),z=0,F=!1,B=null,Q=null,ut=null,gt=null,K=null,H.set(0,0,r.canvas.width,r.canvas.height),ht.set(0,0,r.canvas.width,r.canvas.height),u.reset(),f.reset(),d.reset()}return{buffers:{color:u,depth:f,stencil:d},enable:pt,disable:Nt,bindFramebuffer:Pt,drawBuffers:xt,useProgram:Lt,setBlending:At,setMaterial:Et,setFlipSided:Rt,setCullFace:Tt,setLineWidth:ee,setPolygonOffset:jt,setScissorTest:ue,activeTexture:ce,bindTexture:V,unbindTexture:Ce,compressedTexImage2D:_e,compressedTexImage3D:P,texImage2D:dt,texImage3D:yt,pixelStorei:re,getParameter:It,updateUBOMapping:Kt,uniformBlockBinding:he,texStorage2D:Ut,texStorage3D:zt,texSubImage2D:T,texSubImage3D:tt,compressedTexSubImage2D:it,compressedTexSubImage3D:ft,scissor:Vt,viewport:Gt,reset:ye}}function PR(r,t,i,s,l,u,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ct,_=new WeakMap,g=new Set;let v;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(P,T){return E?new OffscreenCanvas(P,T):xf("canvas")}function M(P,T,tt){let it=1;const ft=_e(P);if((ft.width>tt||ft.height>tt)&&(it=tt/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ut=Math.floor(it*ft.width),zt=Math.floor(it*ft.height);v===void 0&&(v=C(Ut,zt));const dt=T?C(Ut,zt):v;return dt.width=Ut,dt.height=zt,dt.getContext("2d").drawImage(P,0,0,Ut,zt),me("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ut+"x"+zt+")."),dt}else return"data"in P&&me("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function S(P){return P.generateMipmaps}function D(P){r.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(P,T,tt,it,ft,Ut=!1){if(P!==null){if(r[P]!==void 0)return r[P];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let zt;it&&(zt=t.get("EXT_texture_norm16"),zt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===r.RED&&(tt===r.FLOAT&&(dt=r.R32F),tt===r.HALF_FLOAT&&(dt=r.R16F),tt===r.UNSIGNED_BYTE&&(dt=r.R8),tt===r.UNSIGNED_SHORT&&zt&&(dt=zt.R16_EXT),tt===r.SHORT&&zt&&(dt=zt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.R8UI),tt===r.UNSIGNED_SHORT&&(dt=r.R16UI),tt===r.UNSIGNED_INT&&(dt=r.R32UI),tt===r.BYTE&&(dt=r.R8I),tt===r.SHORT&&(dt=r.R16I),tt===r.INT&&(dt=r.R32I)),T===r.RG&&(tt===r.FLOAT&&(dt=r.RG32F),tt===r.HALF_FLOAT&&(dt=r.RG16F),tt===r.UNSIGNED_BYTE&&(dt=r.RG8),tt===r.UNSIGNED_SHORT&&zt&&(dt=zt.RG16_EXT),tt===r.SHORT&&zt&&(dt=zt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RG8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RG16UI),tt===r.UNSIGNED_INT&&(dt=r.RG32UI),tt===r.BYTE&&(dt=r.RG8I),tt===r.SHORT&&(dt=r.RG16I),tt===r.INT&&(dt=r.RG32I)),T===r.RGB_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RGB8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RGB16UI),tt===r.UNSIGNED_INT&&(dt=r.RGB32UI),tt===r.BYTE&&(dt=r.RGB8I),tt===r.SHORT&&(dt=r.RGB16I),tt===r.INT&&(dt=r.RGB32I)),T===r.RGBA_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RGBA8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RGBA16UI),tt===r.UNSIGNED_INT&&(dt=r.RGBA32UI),tt===r.BYTE&&(dt=r.RGBA8I),tt===r.SHORT&&(dt=r.RGBA16I),tt===r.INT&&(dt=r.RGBA32I)),T===r.RGB&&(tt===r.UNSIGNED_SHORT&&zt&&(dt=zt.RGB16_EXT),tt===r.SHORT&&zt&&(dt=zt.RGB16_SNORM_EXT),tt===r.UNSIGNED_INT_5_9_9_9_REV&&(dt=r.RGB9_E5),tt===r.UNSIGNED_INT_10F_11F_11F_REV&&(dt=r.R11F_G11F_B10F)),T===r.RGBA){const yt=Ut?_f:Ie.getTransfer(ft);tt===r.FLOAT&&(dt=r.RGBA32F),tt===r.HALF_FLOAT&&(dt=r.RGBA16F),tt===r.UNSIGNED_BYTE&&(dt=yt===Ke?r.SRGB8_ALPHA8:r.RGBA8),tt===r.UNSIGNED_SHORT&&zt&&(dt=zt.RGBA16_EXT),tt===r.SHORT&&zt&&(dt=zt.RGBA16_SNORM_EXT),tt===r.UNSIGNED_SHORT_4_4_4_4&&(dt=r.RGBA4),tt===r.UNSIGNED_SHORT_5_5_5_1&&(dt=r.RGB5_A1)}return(dt===r.R16F||dt===r.R32F||dt===r.RG16F||dt===r.RG32F||dt===r.RGBA16F||dt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function O(P,T){let tt;return P?T===null||T===Ma||T===Jl?tt=r.DEPTH24_STENCIL8:T===ta?tt=r.DEPTH32F_STENCIL8:T===Ql&&(tt=r.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ma||T===Jl?tt=r.DEPTH_COMPONENT24:T===ta?tt=r.DEPTH_COMPONENT32F:T===Ql&&(tt=r.DEPTH_COMPONENT16),tt}function N(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yn&&P.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function U(P){const T=P.target;T.removeEventListener("dispose",U),z(T),T.isVideoTexture&&_.delete(T),T.isHTMLTexture&&g.delete(T)}function b(P){const T=P.target;T.removeEventListener("dispose",b),B(T)}function z(P){const T=s.get(P);if(T.__webglInit===void 0)return;const tt=P.source,it=y.get(tt);if(it){const ft=it[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&F(P),Object.keys(it).length===0&&y.delete(tt)}s.remove(P)}function F(P){const T=s.get(P);r.deleteTexture(T.__webglTexture);const tt=P.source,it=y.get(tt);delete it[T.__cacheKey],f.memory.textures--}function B(P){const T=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)r.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else r.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)r.deleteFramebuffer(T.__webglFramebuffer[it]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=P.textures;for(let it=0,ft=tt.length;it<ft;it++){const Ut=s.get(tt[it]);Ut.__webglTexture&&(r.deleteTexture(Ut.__webglTexture),f.memory.textures--),s.remove(tt[it])}s.remove(P)}let Q=0;function ut(){Q=0}function gt(){return Q}function K(P){Q=P}function W(){const P=Q;return P>=l.maxTextures&&me("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),Q+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function nt(P,T){const tt=s.get(P);if(P.isVideoTexture&&V(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&tt.__version!==P.version){const it=P.image;if(it===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(tt,P,T);return}}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,tt.__webglTexture,r.TEXTURE0+T)}function mt(P,T){const tt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){Nt(tt,P,T);return}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,tt.__webglTexture,r.TEXTURE0+T)}function Mt(P,T){const tt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){Nt(tt,P,T);return}i.bindTexture(r.TEXTURE_3D,tt.__webglTexture,r.TEXTURE0+T)}function Dt(P,T){const tt=s.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&tt.__version!==P.version){Pt(tt,P,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture,r.TEXTURE0+T)}const Bt={[am]:r.REPEAT,[Xa]:r.CLAMP_TO_EDGE,[sm]:r.MIRRORED_REPEAT},de={[Yn]:r.NEAREST,[tb]:r.NEAREST_MIPMAP_NEAREST,[Rc]:r.NEAREST_MIPMAP_LINEAR,[Qn]:r.LINEAR,[fp]:r.LINEAR_MIPMAP_NEAREST,[or]:r.LINEAR_MIPMAP_LINEAR},H={[ib]:r.NEVER,[lb]:r.ALWAYS,[ab]:r.LESS,[e0]:r.LEQUAL,[sb]:r.EQUAL,[n0]:r.GEQUAL,[rb]:r.GREATER,[ob]:r.NOTEQUAL};function ht(P,T){if(T.type===ta&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===fp||T.magFilter===Rc||T.magFilter===or||T.minFilter===Qn||T.minFilter===fp||T.minFilter===Rc||T.minFilter===or)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Bt[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Bt[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Bt[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,de[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,de[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yn||T.minFilter!==Rc&&T.minFilter!==or||T.type===ta&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function $(P,T){let tt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U));const it=T.source;let ft=y.get(it);ft===void 0&&(ft={},y.set(it,ft));const Ut=k(T);if(Ut!==P.__cacheKey){ft[Ut]===void 0&&(ft[Ut]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,tt=!0),ft[Ut].usedTimes++;const zt=ft[P.__cacheKey];zt!==void 0&&(ft[P.__cacheKey].usedTimes--,zt.usedTimes===0&&F(T)),P.__cacheKey=Ut,P.__webglTexture=ft[Ut].texture}return tt}function ct(P,T,tt){return Math.floor(Math.floor(P/tt)/T)}function pt(P,T,tt,it){const Ut=P.updateRanges;if(Ut.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,tt,it,T.data);else{Ut.sort((re,Vt)=>re.start-Vt.start);let zt=0;for(let re=1;re<Ut.length;re++){const Vt=Ut[zt],Gt=Ut[re],Kt=Vt.start+Vt.count,he=ct(Gt.start,T.width,4),ye=ct(Vt.start,T.width,4);Gt.start<=Kt+1&&he===ye&&ct(Gt.start+Gt.count-1,T.width,4)===he?Vt.count=Math.max(Vt.count,Gt.start+Gt.count-Vt.start):(++zt,Ut[zt]=Gt)}Ut.length=zt+1;const dt=i.getParameter(r.UNPACK_ROW_LENGTH),yt=i.getParameter(r.UNPACK_SKIP_PIXELS),It=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let re=0,Vt=Ut.length;re<Vt;re++){const Gt=Ut[re],Kt=Math.floor(Gt.start/4),he=Math.ceil(Gt.count/4),ye=Kt%T.width,q=Math.floor(Kt/T.width),Ot=he,St=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(r.UNPACK_SKIP_ROWS,q),i.texSubImage2D(r.TEXTURE_2D,0,ye,q,Ot,St,tt,it,T.data)}P.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,dt),i.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(r.UNPACK_SKIP_ROWS,It)}}function Nt(P,T,tt){let it=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=r.TEXTURE_3D);const ft=$(P,T),Ut=T.source;i.bindTexture(it,P.__webglTexture,r.TEXTURE0+tt);const zt=s.get(Ut);if(Ut.version!==zt.__version||ft===!0){if(i.activeTexture(r.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const St=Ie.getPrimaries(Ie.workingColorSpace),Ft=T.colorSpace===Rs?null:Ie.getPrimaries(T.colorSpace),qt=T.colorSpace===Rs||St===Ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=M(T.image,!1,l.maxTextureSize);yt=Ce(T,yt);const It=u.convert(T.format,T.colorSpace),re=u.convert(T.type);let Vt=A(T.internalFormat,It,re,T.normalized,T.colorSpace,T.isVideoTexture);ht(it,T);let Gt;const Kt=T.mipmaps,he=T.isVideoTexture!==!0,ye=zt.__version===void 0||ft===!0,q=Ut.dataReady,Ot=N(T,yt);if(T.isDepthTexture)Vt=O(T.format===lr,T.type),ye&&(he?i.texStorage2D(r.TEXTURE_2D,1,Vt,yt.width,yt.height):i.texImage2D(r.TEXTURE_2D,0,Vt,yt.width,yt.height,0,It,re,null));else if(T.isDataTexture)if(Kt.length>0){he&&ye&&i.texStorage2D(r.TEXTURE_2D,Ot,Vt,Kt[0].width,Kt[0].height);for(let St=0,Ft=Kt.length;St<Ft;St++)Gt=Kt[St],he?q&&i.texSubImage2D(r.TEXTURE_2D,St,0,0,Gt.width,Gt.height,It,re,Gt.data):i.texImage2D(r.TEXTURE_2D,St,Vt,Gt.width,Gt.height,0,It,re,Gt.data);T.generateMipmaps=!1}else he?(ye&&i.texStorage2D(r.TEXTURE_2D,Ot,Vt,yt.width,yt.height),q&&pt(T,yt,It,re)):i.texImage2D(r.TEXTURE_2D,0,Vt,yt.width,yt.height,0,It,re,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ot,Vt,Kt[0].width,Kt[0].height,yt.depth);for(let St=0,Ft=Kt.length;St<Ft;St++)if(Gt=Kt[St],T.format!==ea)if(It!==null)if(he){if(q)if(T.layerUpdates.size>0){const qt=vy(Gt.width,Gt.height,T.format,T.type);for(const wt of T.layerUpdates){const ne=Gt.data.subarray(wt*qt/Gt.data.BYTES_PER_ELEMENT,(wt+1)*qt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,St,0,0,wt,Gt.width,Gt.height,1,It,ne)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,St,0,0,0,Gt.width,Gt.height,yt.depth,It,Gt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,St,Vt,Gt.width,Gt.height,yt.depth,0,Gt.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?q&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,St,0,0,0,Gt.width,Gt.height,yt.depth,It,re,Gt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,St,Vt,Gt.width,Gt.height,yt.depth,0,It,re,Gt.data)}else{he&&ye&&i.texStorage2D(r.TEXTURE_2D,Ot,Vt,Kt[0].width,Kt[0].height);for(let St=0,Ft=Kt.length;St<Ft;St++)Gt=Kt[St],T.format!==ea?It!==null?he?q&&i.compressedTexSubImage2D(r.TEXTURE_2D,St,0,0,Gt.width,Gt.height,It,Gt.data):i.compressedTexImage2D(r.TEXTURE_2D,St,Vt,Gt.width,Gt.height,0,Gt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?q&&i.texSubImage2D(r.TEXTURE_2D,St,0,0,Gt.width,Gt.height,It,re,Gt.data):i.texImage2D(r.TEXTURE_2D,St,Vt,Gt.width,Gt.height,0,It,re,Gt.data)}else if(T.isDataArrayTexture)if(he){if(ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ot,Vt,yt.width,yt.height,yt.depth),q)if(T.layerUpdates.size>0){const St=vy(yt.width,yt.height,T.format,T.type);for(const Ft of T.layerUpdates){const qt=yt.data.subarray(Ft*St/yt.data.BYTES_PER_ELEMENT,(Ft+1)*St/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ft,yt.width,yt.height,1,It,re,qt)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,It,re,yt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Vt,yt.width,yt.height,yt.depth,0,It,re,yt.data);else if(T.isData3DTexture)he?(ye&&i.texStorage3D(r.TEXTURE_3D,Ot,Vt,yt.width,yt.height,yt.depth),q&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,It,re,yt.data)):i.texImage3D(r.TEXTURE_3D,0,Vt,yt.width,yt.height,yt.depth,0,It,re,yt.data);else if(T.isFramebufferTexture){if(ye)if(he)i.texStorage2D(r.TEXTURE_2D,Ot,Vt,yt.width,yt.height);else{let St=yt.width,Ft=yt.height;for(let qt=0;qt<Ot;qt++)i.texImage2D(r.TEXTURE_2D,qt,Vt,St,Ft,0,It,re,null),St>>=1,Ft>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){const St=r.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),yt.parentNode!==St){St.appendChild(yt),g.add(T),St.onpaint=Ft=>{const qt=Ft.changedElements;for(const wt of g)qt.includes(wt.image)&&(wt.needsUpdate=!0)},St.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,yt);else{const qt=r.RGBA,wt=r.RGBA,ne=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,qt,wt,ne,yt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Kt.length>0){if(he&&ye){const St=_e(Kt[0]);i.texStorage2D(r.TEXTURE_2D,Ot,Vt,St.width,St.height)}for(let St=0,Ft=Kt.length;St<Ft;St++)Gt=Kt[St],he?q&&i.texSubImage2D(r.TEXTURE_2D,St,0,0,It,re,Gt):i.texImage2D(r.TEXTURE_2D,St,Vt,It,re,Gt);T.generateMipmaps=!1}else if(he){if(ye){const St=_e(yt);i.texStorage2D(r.TEXTURE_2D,Ot,Vt,St.width,St.height)}q&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,It,re,yt)}else i.texImage2D(r.TEXTURE_2D,0,Vt,It,re,yt);S(T)&&D(it),zt.__version=Ut.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pt(P,T,tt){if(T.image.length!==6)return;const it=$(P,T),ft=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+tt);const Ut=s.get(ft);if(ft.version!==Ut.__version||it===!0){i.activeTexture(r.TEXTURE0+tt);const zt=Ie.getPrimaries(Ie.workingColorSpace),dt=T.colorSpace===Rs?null:Ie.getPrimaries(T.colorSpace),yt=T.colorSpace===Rs||zt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const It=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,Vt=[];for(let wt=0;wt<6;wt++)!It&&!re?Vt[wt]=M(T.image[wt],!0,l.maxCubemapSize):Vt[wt]=re?T.image[wt].image:T.image[wt],Vt[wt]=Ce(T,Vt[wt]);const Gt=Vt[0],Kt=u.convert(T.format,T.colorSpace),he=u.convert(T.type),ye=A(T.internalFormat,Kt,he,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,Ot=Ut.__version===void 0||it===!0,St=ft.dataReady;let Ft=N(T,Gt);ht(r.TEXTURE_CUBE_MAP,T);let qt;if(It){q&&Ot&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,ye,Gt.width,Gt.height);for(let wt=0;wt<6;wt++){qt=Vt[wt].mipmaps;for(let ne=0;ne<qt.length;ne++){const kt=qt[ne];T.format!==ea?Kt!==null?q?St&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,kt.width,kt.height,Kt,kt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,ye,kt.width,kt.height,0,kt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?St&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,kt.width,kt.height,Kt,he,kt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,ye,kt.width,kt.height,0,Kt,he,kt.data)}}}else{if(qt=T.mipmaps,q&&Ot){qt.length>0&&Ft++;const wt=_e(Vt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,ye,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(re){q?St&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Vt[wt].width,Vt[wt].height,Kt,he,Vt[wt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ye,Vt[wt].width,Vt[wt].height,0,Kt,he,Vt[wt].data);for(let ne=0;ne<qt.length;ne++){const Ge=qt[ne].image[wt].image;q?St&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,Ge.width,Ge.height,Kt,he,Ge.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,ye,Ge.width,Ge.height,0,Kt,he,Ge.data)}}else{q?St&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Kt,he,Vt[wt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ye,Kt,he,Vt[wt]);for(let ne=0;ne<qt.length;ne++){const kt=qt[ne];q?St&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,Kt,he,kt.image[wt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,ye,Kt,he,kt.image[wt])}}}S(T)&&D(r.TEXTURE_CUBE_MAP),Ut.__version=ft.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xt(P,T,tt,it,ft,Ut){const zt=u.convert(tt.format,tt.colorSpace),dt=u.convert(tt.type),yt=A(tt.internalFormat,zt,dt,tt.normalized,tt.colorSpace),It=s.get(T),re=s.get(tt);if(re.__renderTarget=T,!It.__hasExternalTextures){const Vt=Math.max(1,T.width>>Ut),Gt=Math.max(1,T.height>>Ut);ft===r.TEXTURE_3D||ft===r.TEXTURE_2D_ARRAY?i.texImage3D(ft,Ut,yt,Vt,Gt,T.depth,0,zt,dt,null):i.texImage2D(ft,Ut,yt,Vt,Gt,0,zt,dt,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,ft,re.__webglTexture,0,ue(T)):(ft===r.TEXTURE_2D||ft>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,ft,re.__webglTexture,Ut),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(P,T,tt){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const it=T.depthTexture,ft=it&&it.isDepthTexture?it.type:null,Ut=O(T.stencilBuffer,ft),zt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ce(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(T),Ut,T.width,T.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(T),Ut,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ut,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,zt,r.RENDERBUFFER,P)}else{const it=T.textures;for(let ft=0;ft<it.length;ft++){const Ut=it[ft],zt=u.convert(Ut.format,Ut.colorSpace),dt=u.convert(Ut.type),yt=A(Ut.internalFormat,zt,dt,Ut.normalized,Ut.colorSpace);ce(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(T),yt,T.width,T.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(T),yt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,yt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function te(P,T,tt){const it=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ft=s.get(T.depthTexture);if(ft.__renderTarget=T,(!ft.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),it){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,T.depthTexture.addEventListener("dispose",U)),ft.__webglTexture===void 0){ft.__webglTexture=r.createTexture(),i.bindTexture(r.TEXTURE_CUBE_MAP,ft.__webglTexture),ht(r.TEXTURE_CUBE_MAP,T.depthTexture);const It=u.convert(T.depthTexture.format),re=u.convert(T.depthTexture.type);let Vt;T.depthTexture.format===Ya?Vt=r.DEPTH_COMPONENT24:T.depthTexture.format===lr&&(Vt=r.DEPTH24_STENCIL8);for(let Gt=0;Gt<6;Gt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Vt,T.width,T.height,0,It,re,null)}}else nt(T.depthTexture,0);const Ut=ft.__webglTexture,zt=ue(T),dt=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+tt:r.TEXTURE_2D,yt=T.depthTexture.format===lr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ya)ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,yt,dt,Ut,0,zt):r.framebufferTexture2D(r.FRAMEBUFFER,yt,dt,Ut,0);else if(T.depthTexture.format===lr)ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,yt,dt,Ut,0,zt):r.framebufferTexture2D(r.FRAMEBUFFER,yt,dt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(P){const T=s.get(P),tt=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=it}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let it=0;it<6;it++)te(T.__webglFramebuffer[it],P,it);else{const it=P.texture.mipmaps;it&&it.length>0?te(T.__webglFramebuffer[0],P,0):te(T.__webglFramebuffer,P,0)}else if(tt){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=r.createRenderbuffer(),Lt(T.__webglDepthbuffer[it],P,!1);else{const ft=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=T.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,Ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,Ut)}}else{const it=P.texture.mipmaps;if(it&&it.length>0?i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Lt(T.__webglDepthbuffer,P,!1);else{const ft=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,Ut)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function At(P,T,tt){const it=s.get(P);T!==void 0&&xt(it.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),tt!==void 0&&bt(P)}function Et(P){const T=P.texture,tt=s.get(P),it=s.get(T);P.addEventListener("dispose",b);const ft=P.textures,Ut=P.isWebGLCubeRenderTarget===!0,zt=ft.length>1;if(zt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=T.version,f.memory.textures++),Ut){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)tt.__webglFramebuffer[dt][yt]=r.createFramebuffer()}else tt.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=r.createFramebuffer()}else tt.__webglFramebuffer=r.createFramebuffer();if(zt)for(let dt=0,yt=ft.length;dt<yt;dt++){const It=s.get(ft[dt]);It.__webglTexture===void 0&&(It.__webglTexture=r.createTexture(),f.memory.textures++)}if(P.samples>0&&ce(P)===!1){tt.__webglMultisampledFramebuffer=r.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){const yt=ft[dt];tt.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);const It=u.convert(yt.format,yt.colorSpace),re=u.convert(yt.type),Vt=A(yt.internalFormat,It,re,yt.normalized,yt.colorSpace,P.isXRRenderTarget===!0),Gt=ue(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Gt,Vt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(tt.__webglDepthRenderbuffer=r.createRenderbuffer(),Lt(tt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ut){i.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),ht(r.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)xt(tt.__webglFramebuffer[dt][yt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else xt(tt.__webglFramebuffer[dt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(T)&&D(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(zt){for(let dt=0,yt=ft.length;dt<yt;dt++){const It=ft[dt],re=s.get(It);let Vt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Vt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Vt,re.__webglTexture),ht(Vt,It),xt(tt.__webglFramebuffer,P,It,r.COLOR_ATTACHMENT0+dt,Vt,0),S(It)&&D(Vt)}i.unbindTexture()}else{let dt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(dt,it.__webglTexture),ht(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)xt(tt.__webglFramebuffer[yt],P,T,r.COLOR_ATTACHMENT0,dt,yt);else xt(tt.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,dt,0);S(T)&&D(dt),i.unbindTexture()}P.depthBuffer&&bt(P)}function Rt(P){const T=P.textures;for(let tt=0,it=T.length;tt<it;tt++){const ft=T[tt];if(S(ft)){const Ut=L(P),zt=s.get(ft).__webglTexture;i.bindTexture(Ut,zt),D(Ut),i.unbindTexture()}}}const Tt=[],ee=[];function jt(P){if(P.samples>0){if(ce(P)===!1){const T=P.textures,tt=P.width,it=P.height;let ft=r.COLOR_BUFFER_BIT;const Ut=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=s.get(P),dt=T.length>1;if(dt)for(let It=0;It<T.length;It++)i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const yt=P.texture.mipmaps;yt&&yt.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const re=s.get(T[It]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,tt,it,0,0,tt,it,ft,r.NEAREST),p===!0&&(Tt.length=0,ee.length=0,Tt.push(r.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Tt.push(Ut),ee.push(Ut),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ee)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Tt))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<T.length;It++){i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const re=s.get(T[It]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,re,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ue(P){return Math.min(l.maxSamples,P.samples)}function ce(P){const T=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function V(P){const T=f.render.frame;_.get(P)!==T&&(_.set(P,T),P.update())}function Ce(P,T){const tt=P.colorSpace,it=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||tt!==vf&&tt!==Rs&&(Ie.getTransfer(tt)===Ke?(it!==ea||ft!==Ti)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",tt)),T}function _e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=W,this.resetTextureUnits=ut,this.getTextureUnits=gt,this.setTextureUnits=K,this.setTexture2D=nt,this.setTexture2DArray=mt,this.setTexture3D=Mt,this.setTextureCube=Dt,this.rebindTextures=At,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ce,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function zR(r,t){function i(s,l=Rs){let u;const f=Ie.getTransfer(l);if(s===Ti)return r.UNSIGNED_BYTE;if(s===Km)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Qm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===iS)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===aS)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===eS)return r.BYTE;if(s===nS)return r.SHORT;if(s===Ql)return r.UNSIGNED_SHORT;if(s===Zm)return r.INT;if(s===Ma)return r.UNSIGNED_INT;if(s===ta)return r.FLOAT;if(s===wi)return r.HALF_FLOAT;if(s===sS)return r.ALPHA;if(s===rS)return r.RGB;if(s===ea)return r.RGBA;if(s===Ya)return r.DEPTH_COMPONENT;if(s===lr)return r.DEPTH_STENCIL;if(s===Jm)return r.RED;if(s===jm)return r.RED_INTEGER;if(s===cr)return r.RG;if(s===$m)return r.RG_INTEGER;if(s===t0)return r.RGBA_INTEGER;if(s===of||s===lf||s===uf||s===cf)if(f===Ke)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===of)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===lf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===uf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===cf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===of)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===lf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===uf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===cf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rm||s===om||s===lm||s===um)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===rm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===om)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lm)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===um)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cm||s===fm||s===hm||s===dm||s===pm||s===mf||s===mm)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===cm||s===fm)return f===Ke?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===hm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===dm)return u.COMPRESSED_R11_EAC;if(s===pm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===mf)return u.COMPRESSED_RG11_EAC;if(s===mm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===gm||s===vm||s===_m||s===xm||s===ym||s===Sm||s===Mm||s===Em||s===bm||s===Tm||s===Am||s===wm||s===Rm||s===Cm)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===gm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===vm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===_m)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ym)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Mm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Em)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===bm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Am)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Rm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Cm)return f===Ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Dm||s===Nm||s===Um)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Dm)return f===Ke?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Nm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Um)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Lm||s===Om||s===gf||s===Pm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Lm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Om)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Jl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const IR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BR=`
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

}`;class FR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new _S(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new xn({vertexShader:IR,fragmentShader:BR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new wf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HR extends hr{constructor(t,i){super();const s=this;let l=null,u=1,f=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,y=null,E=null;const C=typeof XRWebGLBinding<"u",M=new FR,S={},D=i.getContextAttributes();let L=null,A=null;const O=[],N=[],U=new Ct;let b=null;const z=new bi;z.viewport=new un;const F=new bi;F.viewport=new un;const B=[z,F],Q=new ZT;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=O[$];return ct===void 0&&(ct=new vp,O[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=O[$];return ct===void 0&&(ct=new vp,O[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=O[$];return ct===void 0&&(ct=new vp,O[$]=ct),ct.getHandSpace()};function K($){const ct=N.indexOf($.inputSource);if(ct===-1)return;const pt=O[ct];pt!==void 0&&(pt.update($.inputSource,$.frame,m||f),pt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",k);for(let $=0;$<O.length;$++){const ct=N[$];ct!==null&&(N[$]=null,O[$].disconnect(ct))}ut=null,gt=null,M.reset();for(const $ in S)delete S[$];t.setRenderTarget(L),y=null,v=null,g=null,l=null,A=null,ht.stop(),s.isPresenting=!1,t.setPixelRatio(b),t.setSize(U.width,U.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){u=$,s.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,s.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(L=t.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",W),l.addEventListener("inputsourceschange",k),D.xrCompatible!==!0&&await i.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(U),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Nt=null,Pt=null;D.depth&&(Pt=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=D.stencil?lr:Ya,Nt=D.stencil?Jl:Ma);const xt={colorFormat:i.RGBA8,depthFormat:Pt,scaleFactor:u};g=this.getBinding(),v=g.createProjectionLayer(xt),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),A=new hi(v.textureWidth,v.textureHeight,{format:ea,type:Ti,depthTexture:new Ro(v.textureWidth,v.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const pt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new hi(y.framebufferWidth,y.framebufferHeight,{format:ea,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(d),ht.setContext(l),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function k($){for(let ct=0;ct<$.removed.length;ct++){const pt=$.removed[ct],Nt=N.indexOf(pt);Nt>=0&&(N[Nt]=null,O[Nt].disconnect(pt))}for(let ct=0;ct<$.added.length;ct++){const pt=$.added[ct];let Nt=N.indexOf(pt);if(Nt===-1){for(let xt=0;xt<O.length;xt++)if(xt>=N.length){N.push(pt),Nt=xt;break}else if(N[xt]===null){N[xt]=pt,Nt=xt;break}if(Nt===-1)break}const Pt=O[Nt];Pt&&Pt.connect(pt)}}const nt=new G,mt=new G;function Mt($,ct,pt){nt.setFromMatrixPosition(ct.matrixWorld),mt.setFromMatrixPosition(pt.matrixWorld);const Nt=nt.distanceTo(mt),Pt=ct.projectionMatrix.elements,xt=pt.projectionMatrix.elements,Lt=Pt[14]/(Pt[10]-1),te=Pt[14]/(Pt[10]+1),bt=(Pt[9]+1)/Pt[5],At=(Pt[9]-1)/Pt[5],Et=(Pt[8]-1)/Pt[0],Rt=(xt[8]+1)/xt[0],Tt=Lt*Et,ee=Lt*Rt,jt=Nt/(-Et+Rt),ue=jt*-Et;if(ct.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(jt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const ce=Lt+jt,V=te+jt,Ce=Tt-ue,_e=ee+(Nt-ue),P=bt*te/V*ce,T=At*te/V*ce;$.projectionMatrix.makePerspective(Ce,_e,P,T,ce,V),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Dt($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let ct=$.near,pt=$.far;M.texture!==null&&(M.depthNear>0&&(ct=M.depthNear),M.depthFar>0&&(pt=M.depthFar)),Q.near=F.near=z.near=ct,Q.far=F.far=z.far=pt,(ut!==Q.near||gt!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ut=Q.near,gt=Q.far),Q.layers.mask=$.layers.mask|6,z.layers.mask=Q.layers.mask&-5,F.layers.mask=Q.layers.mask&-3;const Nt=$.parent,Pt=Q.cameras;Dt(Q,Nt);for(let xt=0;xt<Pt.length;xt++)Dt(Pt[xt],Nt);Pt.length===2?Mt(Q,z,F):Q.projectionMatrix.copy(z.projectionMatrix),Bt($,Q,Nt)};function Bt($,ct,pt){pt===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$l*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(v===null&&y===null))return p},this.setFoveation=function($){p=$,v!==null&&(v.fixedFoveation=$),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function($){return S[$]};let de=null;function H($,ct){if(_=ct.getViewerPose(m||f),E=ct,_!==null){const pt=_.views;y!==null&&(t.setRenderTargetFramebuffer(A,y.framebuffer),t.setRenderTarget(A));let Nt=!1;pt.length!==Q.cameras.length&&(Q.cameras.length=0,Nt=!0);for(let te=0;te<pt.length;te++){const bt=pt[te];let At=null;if(y!==null)At=y.getViewport(bt);else{const Rt=g.getViewSubImage(v,bt);At=Rt.viewport,te===0&&(t.setRenderTargetTextures(A,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(A))}let Et=B[te];Et===void 0&&(Et=new bi,Et.layers.enable(te),Et.viewport=new un,B[te]=Et),Et.matrix.fromArray(bt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(bt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(At.x,At.y,At.width,At.height),te===0&&(Q.matrix.copy(Et.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Nt===!0&&Q.cameras.push(Et)}const Pt=l.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const te=g.getDepthInformation(pt[0]);te&&te.isValid&&te.texture&&M.init(te,l.renderState)}if(Pt&&Pt.includes("camera-access")&&C){t.state.unbindTexture(),g=s.getBinding();for(let te=0;te<pt.length;te++){const bt=pt[te].camera;if(bt){let At=S[bt];At||(At=new _S,S[bt]=At);const Et=g.getCameraImage(bt);At.sourceTexture=Et}}}}for(let pt=0;pt<O.length;pt++){const Nt=N[pt],Pt=O[pt];Nt!==null&&Pt!==void 0&&Pt.update(Nt,ct,m||f)}de&&de($,ct),ct.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ct}),E=null}const ht=new DS;ht.setAnimationLoop(H),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}}const GR=new $e,IS=new Me;IS.set(-1,0,0,0,1,0,0,0,1);function VR(r,t){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,wS(r)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,D,L,A){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?u(M,S):S.isMeshLambertMaterial?(u(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(u(M,S),g(M,S)):S.isMeshPhongMaterial?(u(M,S),_(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(u(M,S),v(M,S),S.isMeshPhysicalMaterial&&y(M,S,A)):S.isMeshMatcapMaterial?(u(M,S),E(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),C(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(f(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?p(M,S,D,L):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===yn&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===yn&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const D=t.get(S),L=D.envMap,A=D.envMapRotation;L&&(M.envMap.value=L,M.envMapRotation.value.setFromMatrix4(GR.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(IS),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function f(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,D,L){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*D,M.scale.value=L*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function v(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,D){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===yn&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function C(M,S){const D=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function XR(r,t,i,s){let l={},u={},f=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(A,O){const N=O.program;s.uniformBlockBinding(A,N)}function m(A,O){let N=l[A.id];N===void 0&&(M(A),N=_(A),l[A.id]=N,A.addEventListener("dispose",D));const U=O.program;s.updateUBOMapping(A,U);const b=t.render.frame;u[A.id]!==b&&(v(A),u[A.id]=b)}function _(A){const O=g();A.__bindingPointIndex=O;const N=r.createBuffer(),U=A.__size,b=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,U,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,O,N),N}function g(){for(let A=0;A<d;A++)if(f.indexOf(A)===-1)return f.push(A),A;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(A){const O=l[A.id],N=A.uniforms,U=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,O);for(let b=0,z=N.length;b<z;b++){const F=N[b];if(Array.isArray(F))for(let B=0,Q=F.length;B<Q;B++)y(F[B],b,B,U);else y(F,b,0,U)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(A,O,N,U){if(C(A,O,N,U)===!0){const b=A.__offset,z=A.value;if(Array.isArray(z)){let F=0;for(let B=0;B<z.length;B++){const Q=z[B],ut=S(Q);E(Q,A.__data,F),typeof Q!="number"&&typeof Q!="boolean"&&!Q.isMatrix3&&!ArrayBuffer.isView(Q)&&(F+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}}else E(z,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,A.__data)}}function E(A,O,N){typeof A=="number"||typeof A=="boolean"?O[0]=A:A.isMatrix3?(O[0]=A.elements[0],O[1]=A.elements[1],O[2]=A.elements[2],O[3]=0,O[4]=A.elements[3],O[5]=A.elements[4],O[6]=A.elements[5],O[7]=0,O[8]=A.elements[6],O[9]=A.elements[7],O[10]=A.elements[8],O[11]=0):ArrayBuffer.isView(A)?O.set(new A.constructor(A.buffer,A.byteOffset,O.length)):A.toArray(O,N)}function C(A,O,N,U){const b=A.value,z=O+"_"+N;if(U[z]===void 0)return typeof b=="number"||typeof b=="boolean"?U[z]=b:ArrayBuffer.isView(b)?U[z]=b.slice():U[z]=b.clone(),!0;{const F=U[z];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return U[z]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(F.equals(b)===!1)return F.copy(b),!0}}return!1}function M(A){const O=A.uniforms;let N=0;const U=16;for(let z=0,F=O.length;z<F;z++){const B=Array.isArray(O[z])?O[z]:[O[z]];for(let Q=0,ut=B.length;Q<ut;Q++){const gt=B[Q],K=Array.isArray(gt.value)?gt.value:[gt.value];for(let W=0,k=K.length;W<k;W++){const nt=K[W],mt=S(nt),Mt=N%U,Dt=Mt%mt.boundary,Bt=Mt+Dt;N+=Dt,Bt!==0&&U-Bt<mt.storage&&(N+=U-Bt),gt.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),gt.__offset=N,N+=mt.storage}}}const b=N%U;return b>0&&(N+=U-b),A.__size=N,A.__cache={},this}function S(A){const O={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(O.boundary=4,O.storage=4):A.isVector2?(O.boundary=8,O.storage=8):A.isVector3||A.isColor?(O.boundary=16,O.storage=12):A.isVector4?(O.boundary=16,O.storage=16):A.isMatrix3?(O.boundary=48,O.storage=48):A.isMatrix4?(O.boundary=64,O.storage=64):A.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(O.boundary=16,O.storage=A.byteLength):me("WebGLRenderer: Unsupported uniform value type.",A),O}function D(A){const O=A.target;O.removeEventListener("dispose",D);const N=f.indexOf(O.__bindingPointIndex);f.splice(N,1),r.deleteBuffer(l[O.id]),delete l[O.id],delete u[O.id]}function L(){for(const A in l)r.deleteBuffer(l[A]);f=[],l={},u={}}return{bind:p,update:m,dispose:L}}const kR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ga=null;function WR(){return ga===null&&(ga=new gS(kR,16,16,cr,wi),ga.name="DFG_LUT",ga.minFilter=Qn,ga.magFilter=Qn,ga.wrapS=Xa,ga.wrapT=Xa,ga.generateMipmaps=!1,ga.needsUpdate=!0),ga}class YR{constructor(t={}){const{canvas:i=cb(),context:s=null,depth:l=!0,stencil:u=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:y=Ti}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=f;const C=y,M=new Set([t0,$m,jm]),S=new Set([Ti,Ma,Ql,Jl,Km,Qm]),D=new Uint32Array(4),L=new Int32Array(4),A=new G;let O=null,N=null;const U=[],b=[];let z=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ya,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let B=!1,Q=null,ut=null,gt=null,K=null;this._outputColorSpace=Hi;let W=0,k=0,nt=null,mt=-1,Mt=null;const Dt=new un,Bt=new un;let de=null;const H=new le(0);let ht=0,$=i.width,ct=i.height,pt=1,Nt=null,Pt=null;const xt=new un(0,0,$,ct),Lt=new un(0,0,$,ct);let te=!1;const bt=new s0;let At=!1,Et=!1;const Rt=new $e,Tt=new G,ee=new un,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ce(){return nt===null?pt:1}let V=s;function Ce(R,Y){return i.getContext(R,Y)}try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ym}`),i.addEventListener("webglcontextlost",Ge,!1),i.addEventListener("webglcontextrestored",Ae,!1),i.addEventListener("webglcontextcreationerror",Ri,!1),V===null){const Y="webgl2";if(V=Ce(Y,R),V===null)throw Ce(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(R){throw ze("WebGLRenderer: "+R.message),R}let _e,P,T,tt,it,ft,Ut,zt,dt,yt,It,re,Vt,Gt,Kt,he,ye,q,Ot,St,Ft,qt,wt;function ne(){_e=new W2(V),_e.init(),Ft=new zR(V,_e),P=new I2(V,_e,t,Ft),T=new OR(V,_e),P.reversedDepthBuffer&&v&&T.buffers.depth.setReversed(!0),ut=V.createFramebuffer(),gt=V.createFramebuffer(),K=V.createFramebuffer(),tt=new Z2(V),it=new yR,ft=new PR(V,_e,T,it,P,Ft,tt),Ut=new k2(F),zt=new jT(V),qt=new P2(V,zt),dt=new Y2(V,zt,tt,qt),yt=new Q2(V,dt,zt,qt,tt),q=new K2(V,P,ft),Kt=new B2(it),It=new xR(F,Ut,_e,P,qt,Kt),re=new VR(F,it),Vt=new MR,Gt=new RR(_e),ye=new O2(F,Ut,T,yt,E,p),he=new LR(F,yt,P),wt=new XR(V,tt,P,T),Ot=new z2(V,_e,tt),St=new q2(V,_e,tt),tt.programs=It.programs,F.capabilities=P,F.extensions=_e,F.properties=it,F.renderLists=Vt,F.shadowMap=he,F.state=T,F.info=tt}ne(),C!==Ti&&(z=new j2(C,i.width,i.height,d,l,u));const kt=new HR(F,V);this.xr=kt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=_e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=_e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R!==void 0&&(pt=R,this.setSize($,ct,!1))},this.getSize=function(R){return R.set($,ct)},this.setSize=function(R,Y,rt=!0){if(kt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,ct=Y,i.width=Math.floor(R*pt),i.height=Math.floor(Y*pt),rt===!0&&(i.style.width=R+"px",i.style.height=Y+"px"),z!==null&&z.setSize(i.width,i.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set($*pt,ct*pt).floor()},this.setDrawingBufferSize=function(R,Y,rt){$=R,ct=Y,pt=rt,i.width=Math.floor(R*rt),i.height=Math.floor(Y*rt),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(C===Ti){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Dt)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,Y,rt,at){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,Y,rt,at),T.viewport(Dt.copy(xt).multiplyScalar(pt).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,Y,rt,at){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,Y,rt,at),T.scissor(Bt.copy(Lt).multiplyScalar(pt).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){T.setScissorTest(te=R)},this.setOpaqueSort=function(R){Nt=R},this.setTransparentSort=function(R){Pt=R},this.getClearColor=function(R){return R.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,rt=!0){let at=0;if(R){let ot=!1;if(nt!==null){const Wt=nt.texture.format;ot=M.has(Wt)}if(ot){const Wt=nt.texture.type,Qt=S.has(Wt),Xt=ye.getClearColor(),$t=ye.getClearAlpha(),se=Xt.r,ge=Xt.g,ve=Xt.b;Qt?(D[0]=se,D[1]=ge,D[2]=ve,D[3]=$t,V.clearBufferuiv(V.COLOR,0,D)):(L[0]=se,L[1]=ge,L[2]=ve,L[3]=$t,V.clearBufferiv(V.COLOR,0,L))}else at|=V.COLOR_BUFFER_BIT}Y&&(at|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(at|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&V.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Q=R},this.dispose=function(){i.removeEventListener("webglcontextlost",Ge,!1),i.removeEventListener("webglcontextrestored",Ae,!1),i.removeEventListener("webglcontextcreationerror",Ri,!1),ye.dispose(),Vt.dispose(),Gt.dispose(),it.dispose(),Ut.dispose(),yt.dispose(),qt.dispose(),wt.dispose(),It.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Us),kt.removeEventListener("sessionend",Za),na.stop()};function Ge(R){R.preventDefault(),yf("WebGLRenderer: Context Lost."),B=!0}function Ae(){yf("WebGLRenderer: Context Restored."),B=!1;const R=tt.autoReset,Y=he.enabled,rt=he.autoUpdate,at=he.needsUpdate,ot=he.type;ne(),tt.autoReset=R,he.enabled=Y,he.autoUpdate=rt,he.needsUpdate=at,he.type=ot}function Ri(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ci(R){const Y=R.target;Y.removeEventListener("dispose",Ci),Uf(Y)}function Uf(R){mr(R),it.remove(R)}function mr(R){const Y=it.get(R).programs;Y!==void 0&&(Y.forEach(function(rt){It.releaseProgram(rt)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,rt,at,ot,Wt){Y===null&&(Y=jt);const Qt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Xt=Fo(R,Y,rt,at,ot);T.setMaterial(at,Qt);let $t=rt.index,se=1;if(at.wireframe===!0){if($t=dt.getWireframeAttribute(rt),$t===void 0)return;se=2}const ge=rt.drawRange,ve=rt.attributes.position;let ae=ge.start*se,Be=(ge.start+ge.count)*se;Wt!==null&&(ae=Math.max(ae,Wt.start*se),Be=Math.min(Be,(Wt.start+Wt.count)*se)),$t!==null?(ae=Math.max(ae,0),Be=Math.min(Be,$t.count)):ve!=null&&(ae=Math.max(ae,0),Be=Math.min(Be,ve.count));const Je=Be-ae;if(Je<0||Je===1/0)return;qt.setup(ot,at,Xt,rt,$t);let Te,ke=Ot;if($t!==null&&(Te=zt.get($t),ke=St,ke.setIndex(Te)),ot.isMesh)at.wireframe===!0?(T.setLineWidth(at.wireframeLinewidth*ce()),ke.setMode(V.LINES)):ke.setMode(V.TRIANGLES);else if(ot.isLine){let Cn=at.linewidth;Cn===void 0&&(Cn=1),T.setLineWidth(Cn*ce()),ot.isLineSegments?ke.setMode(V.LINES):ot.isLineLoop?ke.setMode(V.LINE_LOOP):ke.setMode(V.LINE_STRIP)}else ot.isPoints?ke.setMode(V.POINTS):ot.isSprite&&ke.setMode(V.TRIANGLES);if(ot.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ke.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const Cn=ot._multiDrawStarts,Zt=ot._multiDrawCounts,mn=ot._multiDrawCount,we=$t?zt.get($t).bytesPerElement:1,si=it.get(at).currentProgram.getUniforms();for(let di=0;di<mn;di++)si.setValue(V,"_gl_DrawID",di),ke.render(Cn[di]/we,Zt[di])}else if(ot.isInstancedMesh)ke.renderInstances(ae,Je,ot.count);else if(rt.isInstancedBufferGeometry){const Cn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Zt=Math.min(rt.instanceCount,Cn);ke.renderInstances(ae,Je,Zt)}else ke.render(ae,Je)};function Ns(R,Y,rt){R.transparent===!0&&R.side===Gi&&R.forceSinglePass===!1?(R.side=yn,R.needsUpdate=!0,Ls(R,Y,rt),R.side=Ai,R.needsUpdate=!0,Ls(R,Y,rt),R.side=Gi):Ls(R,Y,rt)}this.compile=function(R,Y,rt=null){rt===null&&(rt=R),N=Gt.get(rt),N.init(Y),b.push(N),rt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(N.pushLight(ot),ot.castShadow&&N.pushShadow(ot))}),R!==rt&&R.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(N.pushLight(ot),ot.castShadow&&N.pushShadow(ot))}),N.setupLights();const at=new Set;return R.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Wt=ot.material;if(Wt)if(Array.isArray(Wt))for(let Qt=0;Qt<Wt.length;Qt++){const Xt=Wt[Qt];Ns(Xt,rt,ot),at.add(Xt)}else Ns(Wt,rt,ot),at.add(Wt)}),N=b.pop(),at},this.compileAsync=function(R,Y,rt=null){const at=this.compile(R,Y,rt);return new Promise(ot=>{function Wt(){if(at.forEach(function(Qt){it.get(Qt).currentProgram.isReady()&&at.delete(Qt)}),at.size===0){ot(R);return}setTimeout(Wt,10)}_e.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let qa=null;function ba(R){qa&&qa(R)}function Us(){na.stop()}function Za(){na.start()}const na=new DS;na.setAnimationLoop(ba),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(R){qa=R,kt.setAnimationLoop(R),R===null?na.stop():na.start()},kt.addEventListener("sessionstart",Us),kt.addEventListener("sessionend",Za),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;Q!==null&&Q.renderStart(R,Y);const rt=kt.enabled===!0&&kt.isPresenting===!0,at=z!==null&&(nt===null||rt)&&z.begin(F,nt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(Y),Y=kt.getCamera()),R.isScene===!0&&R.onBeforeRender(F,R,Y,nt),N=Gt.get(R,b.length),N.init(Y),N.state.textureUnits=ft.getTextureUnits(),b.push(N),Rt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),bt.setFromProjectionMatrix(Rt,_a,Y.reversedDepth),Et=this.localClippingEnabled,At=Kt.init(this.clippingPlanes,Et),O=Vt.get(R,U.length),O.init(),U.push(O),kt.enabled===!0&&kt.isPresenting===!0){const Qt=F.xr.getDepthSensingMesh();Qt!==null&&Oo(Qt,Y,-1/0,F.sortObjects)}Oo(R,Y,0,F.sortObjects),O.finish(),F.sortObjects===!0&&O.sort(Nt,Pt,Y.reversedDepth),ue=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,ue&&ye.addToRenderList(O,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),At===!0&&Kt.beginShadows();const ot=N.state.shadowsArray;if(he.render(ot,R,Y),At===!0&&Kt.endShadows(),(at&&z.hasRenderPass())===!1){const Qt=O.opaque,Xt=O.transmissive;if(N.setupLights(),Y.isArrayCamera){const $t=Y.cameras;if(Xt.length>0)for(let se=0,ge=$t.length;se<ge;se++){const ve=$t[se];gr(Qt,Xt,R,ve)}ue&&ye.render(R);for(let se=0,ge=$t.length;se<ge;se++){const ve=$t[se];Po(O,R,ve,ve.viewport)}}else Xt.length>0&&gr(Qt,Xt,R,Y),ue&&ye.render(R),Po(O,R,Y)}nt!==null&&k===0&&(ft.updateMultisampleRenderTarget(nt),ft.updateRenderTargetMipmap(nt)),at&&z.end(F),R.isScene===!0&&R.onAfterRender(F,R,Y),qt.resetDefaultState(),mt=-1,Mt=null,b.pop(),b.length>0?(N=b[b.length-1],ft.setTextureUnits(N.state.textureUnits),At===!0&&Kt.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,U.pop(),U.length>0?O=U[U.length-1]:O=null,Q!==null&&Q.renderEnd()};function Oo(R,Y,rt,at){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLightProbeGrid)N.pushLightProbeGrid(R);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||bt.intersectsSprite(R)){at&&ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);const Qt=yt.update(R),Xt=R.material;Xt.visible&&O.push(R,Qt,Xt,rt,ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||bt.intersectsObject(R))){const Qt=yt.update(R),Xt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ee.copy(R.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),ee.copy(Qt.boundingSphere.center)),ee.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Xt)){const $t=Qt.groups;for(let se=0,ge=$t.length;se<ge;se++){const ve=$t[se],ae=Xt[ve.materialIndex];ae&&ae.visible&&O.push(R,Qt,ae,rt,ee.z,ve)}}else Xt.visible&&O.push(R,Qt,Xt,rt,ee.z,null)}}const Wt=R.children;for(let Qt=0,Xt=Wt.length;Qt<Xt;Qt++)Oo(Wt[Qt],Y,rt,at)}function Po(R,Y,rt,at){const{opaque:ot,transmissive:Wt,transparent:Qt}=R;N.setupLightsView(rt),At===!0&&Kt.setGlobalState(F.clippingPlanes,rt),at&&T.viewport(Dt.copy(at)),ot.length>0&&ia(ot,Y,rt),Wt.length>0&&ia(Wt,Y,rt),Qt.length>0&&ia(Qt,Y,rt),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function gr(R,Y,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[at.id]===void 0){const ae=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[at.id]=new hi(1,1,{generateMipmaps:!0,type:ae?wi:Ti,minFilter:or,samples:Math.max(4,P.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}const Wt=N.state.transmissionRenderTarget[at.id],Qt=at.viewport||Dt;Wt.setSize(Qt.z*F.transmissionResolutionScale,Qt.w*F.transmissionResolutionScale);const Xt=F.getRenderTarget(),$t=F.getActiveCubeFace(),se=F.getActiveMipmapLevel();F.setRenderTarget(Wt),F.getClearColor(H),ht=F.getClearAlpha(),ht<1&&F.setClearColor(16777215,.5),F.clear(),ue&&ye.render(rt);const ge=F.toneMapping;F.toneMapping=ya;const ve=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),N.setupLightsView(at),At===!0&&Kt.setGlobalState(F.clippingPlanes,at),ia(R,rt,at),ft.updateMultisampleRenderTarget(Wt),ft.updateRenderTargetMipmap(Wt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Be=0,Je=Y.length;Be<Je;Be++){const Te=Y[Be],{object:ke,geometry:Cn,material:Zt,group:mn}=Te;if(Zt.side===Gi&&ke.layers.test(at.layers)){const we=Zt.side;Zt.side=yn,Zt.needsUpdate=!0,ou(ke,rt,at,Cn,Zt,mn),Zt.side=we,Zt.needsUpdate=!0,ae=!0}}ae===!0&&(ft.updateMultisampleRenderTarget(Wt),ft.updateRenderTargetMipmap(Wt))}F.setRenderTarget(Xt,$t,se),F.setClearColor(H,ht),ve!==void 0&&(at.viewport=ve),F.toneMapping=ge}function ia(R,Y,rt){const at=Y.isScene===!0?Y.overrideMaterial:null;for(let ot=0,Wt=R.length;ot<Wt;ot++){const Qt=R[ot],{object:Xt,geometry:$t,group:se}=Qt;let ge=Qt.material;ge.allowOverride===!0&&at!==null&&(ge=at),Xt.layers.test(rt.layers)&&ou(Xt,Y,rt,$t,ge,se)}}function ou(R,Y,rt,at,ot,Wt){R.onBeforeRender(F,Y,rt,at,ot,Wt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ot.onBeforeRender(F,Y,rt,at,R,Wt),ot.transparent===!0&&ot.side===Gi&&ot.forceSinglePass===!1?(ot.side=yn,ot.needsUpdate=!0,F.renderBufferDirect(rt,Y,at,ot,R,Wt),ot.side=Ai,ot.needsUpdate=!0,F.renderBufferDirect(rt,Y,at,ot,R,Wt),ot.side=Gi):F.renderBufferDirect(rt,Y,at,ot,R,Wt),R.onAfterRender(F,Y,rt,at,ot,Wt)}function Ls(R,Y,rt){Y.isScene!==!0&&(Y=jt);const at=it.get(R),ot=N.state.lights,Wt=N.state.shadowsArray,Qt=ot.state.version,Xt=It.getParameters(R,ot.state,Wt,Y,rt,N.state.lightProbeGridArray),$t=It.getProgramCacheKey(Xt);let se=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,at.fog=Y.fog;const ge=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=Ut.get(R.envMap||at.environment,ge),at.envMapRotation=at.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",Ci),se=new Map,at.programs=se);let ve=se.get($t);if(ve!==void 0){if(at.currentProgram===ve&&at.lightsStateVersion===Qt)return Io(R,Xt),ve}else Xt.uniforms=It.getUniforms(R),Q!==null&&R.isNodeMaterial&&Q.build(R,rt,Xt),R.onBeforeCompile(Xt,F),ve=It.acquireProgram(Xt,$t),se.set($t,ve),at.uniforms=Xt.uniforms;const ae=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ae.clippingPlanes=Kt.uniform),Io(R,Xt),at.needsLights=uu(R),at.lightsStateVersion=Qt,at.needsLights&&(ae.ambientLightColor.value=ot.state.ambient,ae.lightProbe.value=ot.state.probe,ae.directionalLights.value=ot.state.directional,ae.directionalLightShadows.value=ot.state.directionalShadow,ae.spotLights.value=ot.state.spot,ae.spotLightShadows.value=ot.state.spotShadow,ae.rectAreaLights.value=ot.state.rectArea,ae.ltc_1.value=ot.state.rectAreaLTC1,ae.ltc_2.value=ot.state.rectAreaLTC2,ae.pointLights.value=ot.state.point,ae.pointLightShadows.value=ot.state.pointShadow,ae.hemisphereLights.value=ot.state.hemi,ae.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ae.spotLightMatrix.value=ot.state.spotLightMatrix,ae.spotLightMap.value=ot.state.spotLightMap,ae.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.lightProbeGrid=N.state.lightProbeGridArray.length>0,at.currentProgram=ve,at.uniformsList=null,ve}function zo(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=hf.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Io(R,Y){const rt=it.get(R);rt.outputColorSpace=Y.outputColorSpace,rt.batching=Y.batching,rt.batchingColor=Y.batchingColor,rt.instancing=Y.instancing,rt.instancingColor=Y.instancingColor,rt.instancingMorph=Y.instancingMorph,rt.skinning=Y.skinning,rt.morphTargets=Y.morphTargets,rt.morphNormals=Y.morphNormals,rt.morphColors=Y.morphColors,rt.morphTargetsCount=Y.morphTargetsCount,rt.numClippingPlanes=Y.numClippingPlanes,rt.numIntersection=Y.numClipIntersection,rt.vertexAlphas=Y.vertexAlphas,rt.vertexTangents=Y.vertexTangents,rt.toneMapping=Y.toneMapping}function Bo(R,Y){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;A.setFromMatrixPosition(Y.matrixWorld);for(let rt=0,at=R.length;rt<at;rt++){const ot=R[rt];if(ot.texture!==null&&ot.boundingBox.containsPoint(A))return ot}return null}function Fo(R,Y,rt,at,ot){Y.isScene!==!0&&(Y=jt),ft.resetTextureUnits();const Wt=Y.fog,Qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Y.environment:null,Xt=nt===null?F.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ie.workingColorSpace,$t=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,se=Ut.get(at.envMap||Qt,$t),ge=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ve=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ae=!!rt.morphAttributes.position,Be=!!rt.morphAttributes.normal,Je=!!rt.morphAttributes.color;let Te=ya;at.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Te=F.toneMapping);const ke=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Cn=ke!==void 0?ke.length:0,Zt=it.get(at),mn=N.state.lights;if(At===!0&&(Et===!0||R!==Mt)){const Ve=R===Mt&&at.id===mt;Kt.setState(at,R,Ve)}let we=!1;at.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==mn.state.version||Zt.outputColorSpace!==Xt||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==se||at.fog===!0&&Zt.fog!==Wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Kt.numPlanes||Zt.numIntersection!==Kt.numIntersection)||Zt.vertexAlphas!==ge||Zt.vertexTangents!==ve||Zt.morphTargets!==ae||Zt.morphNormals!==Be||Zt.morphColors!==Je||Zt.toneMapping!==Te||Zt.morphTargetsCount!==Cn||!!Zt.lightProbeGrid!=N.state.lightProbeGridArray.length>0)&&(we=!0):(we=!0,Zt.__version=at.version);let si=Zt.currentProgram;we===!0&&(si=Ls(at,Y,ot),Q&&at.isNodeMaterial&&Q.onUpdateProgram(at,si,Zt));let di=!1,Xi=!1,Ka=!1;const oe=si.getUniforms(),sn=Zt.uniforms;if(T.useProgram(si.program)&&(di=!0,Xi=!0,Ka=!0),at.id!==mt&&(mt=at.id,Xi=!0),Zt.needsLights){const Ve=Bo(N.state.lightProbeGridArray,ot);Zt.lightProbeGrid!==Ve&&(Zt.lightProbeGrid=Ve,Xi=!0)}if(di||Mt!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),oe.setValue(V,"projectionMatrix",R.projectionMatrix),oe.setValue(V,"viewMatrix",R.matrixWorldInverse);const On=oe.map.cameraPosition;On!==void 0&&On.setValue(V,Tt.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&oe.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&oe.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),Mt!==R&&(Mt=R,Xi=!0,Ka=!0)}if(Zt.needsLights&&(mn.state.directionalShadowMap.length>0&&oe.setValue(V,"directionalShadowMap",mn.state.directionalShadowMap,ft),mn.state.spotShadowMap.length>0&&oe.setValue(V,"spotShadowMap",mn.state.spotShadowMap,ft),mn.state.pointShadowMap.length>0&&oe.setValue(V,"pointShadowMap",mn.state.pointShadowMap,ft)),ot.isSkinnedMesh){oe.setOptional(V,ot,"bindMatrix"),oe.setOptional(V,ot,"bindMatrixInverse");const Ve=ot.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),oe.setValue(V,"boneTexture",Ve.boneTexture,ft))}ot.isBatchedMesh&&(oe.setOptional(V,ot,"batchingTexture"),oe.setValue(V,"batchingTexture",ot._matricesTexture,ft),oe.setOptional(V,ot,"batchingIdTexture"),oe.setValue(V,"batchingIdTexture",ot._indirectTexture,ft),oe.setOptional(V,ot,"batchingColorTexture"),ot._colorsTexture!==null&&oe.setValue(V,"batchingColorTexture",ot._colorsTexture,ft));const pi=rt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&q.update(ot,rt,si),(Xi||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,oe.setValue(V,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Y.environment!==null&&(sn.envMapIntensity.value=Y.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=WR()),Xi){if(oe.setValue(V,"toneMappingExposure",F.toneMappingExposure),Zt.needsLights&&lu(sn,Ka),Wt&&at.fog===!0&&re.refreshFogUniforms(sn,Wt),re.refreshMaterialUniforms(sn,at,pt,ct,N.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.lightProbeGrid){const Ve=Zt.lightProbeGrid;sn.probesSH.value=Ve.texture,sn.probesMin.value.copy(Ve.boundingBox.min),sn.probesMax.value.copy(Ve.boundingBox.max),sn.probesResolution.value.copy(Ve.resolution)}hf.upload(V,zo(Zt),sn,ft)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(hf.upload(V,zo(Zt),sn,ft),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&oe.setValue(V,"center",ot.center),oe.setValue(V,"modelViewMatrix",ot.modelViewMatrix),oe.setValue(V,"normalMatrix",ot.normalMatrix),oe.setValue(V,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){const Ve=at.uniformsGroups;for(let On=0,En=Ve.length;On<En;On++){const Ho=Ve[On];wt.update(Ho,si),wt.bind(Ho,si)}}return si}function lu(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function uu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(R,Y,rt){const at=it.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=Y,it.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:rt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const rt=it.get(R);rt.__webglFramebuffer=Y,rt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,rt=0){nt=R,W=Y,k=rt;let at=null,ot=!1,Wt=!1;if(R){const Xt=it.get(R);if(Xt.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(V.FRAMEBUFFER,Xt.__webglFramebuffer),Dt.copy(R.viewport),Bt.copy(R.scissor),de=R.scissorTest,T.viewport(Dt),T.scissor(Bt),T.setScissorTest(de),mt=-1;return}else if(Xt.__webglFramebuffer===void 0)ft.setupRenderTarget(R);else if(Xt.__hasExternalTextures)ft.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ge=R.depthTexture;if(Xt.__boundDepthTexture!==ge){if(ge!==null&&it.has(ge)&&(R.width!==ge.image.width||R.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Wt=!0);const se=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[Y])?at=se[Y][rt]:at=se[Y],ot=!0):R.samples>0&&ft.useMultisampledRTT(R)===!1?at=it.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?at=se[rt]:at=se,Dt.copy(R.viewport),Bt.copy(R.scissor),de=R.scissorTest}else Dt.copy(xt).multiplyScalar(pt).floor(),Bt.copy(Lt).multiplyScalar(pt).floor(),de=te;if(rt!==0&&(at=ut),T.bindFramebuffer(V.FRAMEBUFFER,at)&&T.drawBuffers(R,at),T.viewport(Dt),T.scissor(Bt),T.setScissorTest(de),ot){const Xt=it.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xt.__webglTexture,rt)}else if(Wt){const Xt=Y;for(let $t=0;$t<R.textures.length;$t++){const se=it.get(R.textures[$t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$t,se.__webglTexture,rt,Xt)}}else if(R!==null&&rt!==0){const Xt=it.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xt.__webglTexture,rt)}mt=-1},this.readRenderTargetPixels=function(R,Y,rt,at,ot,Wt,Qt,Xt=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&($t=$t[Qt]),$t){T.bindFramebuffer(V.FRAMEBUFFER,$t);try{const se=R.textures[Xt],ge=se.format,ve=se.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Xt),!P.textureFormatReadable(ge)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(ve)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-at&&rt>=0&&rt<=R.height-ot&&V.readPixels(Y,rt,at,ot,Ft.convert(ge),Ft.convert(ve),Wt)}finally{const se=nt!==null?it.get(nt).__webglFramebuffer:null;T.bindFramebuffer(V.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(R,Y,rt,at,ot,Wt,Qt,Xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&($t=$t[Qt]),$t)if(Y>=0&&Y<=R.width-at&&rt>=0&&rt<=R.height-ot){T.bindFramebuffer(V.FRAMEBUFFER,$t);const se=R.textures[Xt],ge=se.format,ve=se.type;if(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Xt),!P.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.bufferData(V.PIXEL_PACK_BUFFER,Wt.byteLength,V.STREAM_READ),V.readPixels(Y,rt,at,ot,Ft.convert(ge),Ft.convert(ve),0);const Be=nt!==null?it.get(nt).__webglFramebuffer:null;T.bindFramebuffer(V.FRAMEBUFFER,Be);const Je=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fb(V,Je,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Wt),V.deleteBuffer(ae),V.deleteSync(Je),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,rt=0){const at=Math.pow(2,-rt),ot=Math.floor(R.image.width*at),Wt=Math.floor(R.image.height*at),Qt=Y!==null?Y.x:0,Xt=Y!==null?Y.y:0;ft.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,Qt,Xt,ot,Wt),T.unbindTexture()},this.copyTextureToTexture=function(R,Y,rt=null,at=null,ot=0,Wt=0){let Qt,Xt,$t,se,ge,ve,ae,Be,Je;const Te=R.isCompressedTexture?R.mipmaps[Wt]:R.image;if(rt!==null)Qt=rt.max.x-rt.min.x,Xt=rt.max.y-rt.min.y,$t=rt.isBox3?rt.max.z-rt.min.z:1,se=rt.min.x,ge=rt.min.y,ve=rt.isBox3?rt.min.z:0;else{const sn=Math.pow(2,-ot);Qt=Math.floor(Te.width*sn),Xt=Math.floor(Te.height*sn),R.isDataArrayTexture?$t=Te.depth:R.isData3DTexture?$t=Math.floor(Te.depth*sn):$t=1,se=0,ge=0,ve=0}at!==null?(ae=at.x,Be=at.y,Je=at.z):(ae=0,Be=0,Je=0);const ke=Ft.convert(Y.format),Cn=Ft.convert(Y.type);let Zt;Y.isData3DTexture?(ft.setTexture3D(Y,0),Zt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ft.setTexture2DArray(Y,0),Zt=V.TEXTURE_2D_ARRAY):(ft.setTexture2D(Y,0),Zt=V.TEXTURE_2D),T.activeTexture(V.TEXTURE0),T.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),T.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),T.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);const mn=T.getParameter(V.UNPACK_ROW_LENGTH),we=T.getParameter(V.UNPACK_IMAGE_HEIGHT),si=T.getParameter(V.UNPACK_SKIP_PIXELS),di=T.getParameter(V.UNPACK_SKIP_ROWS),Xi=T.getParameter(V.UNPACK_SKIP_IMAGES);T.pixelStorei(V.UNPACK_ROW_LENGTH,Te.width),T.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te.height),T.pixelStorei(V.UNPACK_SKIP_PIXELS,se),T.pixelStorei(V.UNPACK_SKIP_ROWS,ge),T.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);const Ka=R.isDataArrayTexture||R.isData3DTexture,oe=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const sn=it.get(R),pi=it.get(Y),Ve=it.get(sn.__renderTarget),On=it.get(pi.__renderTarget);T.bindFramebuffer(V.READ_FRAMEBUFFER,Ve.__webglFramebuffer),T.bindFramebuffer(V.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let En=0;En<$t;En++)Ka&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.get(R).__webglTexture,ot,ve+En),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.get(Y).__webglTexture,Wt,Je+En)),V.blitFramebuffer(se,ge,Qt,Xt,ae,Be,Qt,Xt,V.DEPTH_BUFFER_BIT,V.NEAREST);T.bindFramebuffer(V.READ_FRAMEBUFFER,null),T.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ot!==0||R.isRenderTargetTexture||it.has(R)){const sn=it.get(R),pi=it.get(Y);T.bindFramebuffer(V.READ_FRAMEBUFFER,gt),T.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let Ve=0;Ve<$t;Ve++)Ka?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,sn.__webglTexture,ot,ve+Ve):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,sn.__webglTexture,ot),oe?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pi.__webglTexture,Wt,Je+Ve):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pi.__webglTexture,Wt),ot!==0?V.blitFramebuffer(se,ge,Qt,Xt,ae,Be,Qt,Xt,V.COLOR_BUFFER_BIT,V.NEAREST):oe?V.copyTexSubImage3D(Zt,Wt,ae,Be,Je+Ve,se,ge,Qt,Xt):V.copyTexSubImage2D(Zt,Wt,ae,Be,se,ge,Qt,Xt);T.bindFramebuffer(V.READ_FRAMEBUFFER,null),T.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else oe?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Zt,Wt,ae,Be,Je,Qt,Xt,$t,ke,Cn,Te.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,Wt,ae,Be,Je,Qt,Xt,$t,ke,Te.data):V.texSubImage3D(Zt,Wt,ae,Be,Je,Qt,Xt,$t,ke,Cn,Te):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Wt,ae,Be,Qt,Xt,ke,Cn,Te.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Wt,ae,Be,Te.width,Te.height,ke,Te.data):V.texSubImage2D(V.TEXTURE_2D,Wt,ae,Be,Qt,Xt,ke,Cn,Te);T.pixelStorei(V.UNPACK_ROW_LENGTH,mn),T.pixelStorei(V.UNPACK_IMAGE_HEIGHT,we),T.pixelStorei(V.UNPACK_SKIP_PIXELS,si),T.pixelStorei(V.UNPACK_SKIP_ROWS,di),T.pixelStorei(V.UNPACK_SKIP_IMAGES,Xi),Wt===0&&Y.generateMipmaps&&V.generateMipmap(Zt),T.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&ft.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ft.setTextureCube(R,0):R.isData3DTexture?ft.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ft.setTexture2DArray(R,0):ft.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){W=0,k=0,nt=null,T.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ie._getUnpackColorSpace()}}const df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ru{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qR=new Cf(-1,1,1,-1,0,1);class ZR extends Mn{constructor(){super(),this.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new an([0,2,0,0,2,0],2))}}const KR=new ZR;class BS{constructor(t){this._mesh=new He(KR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class QR extends ru{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof xn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mf.clone(t.uniforms),this.material=new xn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new BS(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gy extends ru{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),u=t.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let f,d;this.inverse?(f=0,d=1):(f=1,d=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,f,4294967295),u.buffers.stencil.setClear(d),u.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class JR extends ru{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class jR{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new Ct);this._width=s.width,this._height=s.height,i=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new QR(df),this.copyPass.material.blending=xa,this.timer=new KT}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const f=this.passes[l];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),f.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),f.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Gy!==void 0&&(f instanceof Gy?s=!0:f instanceof JR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $R extends ru{constructor(t,i,s=null,l=null,u=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let u,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(u=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),t.autoClear=l}}const tC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class No extends ru{constructor(t,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(u,f,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const g=new hi(u,f,{type:wi});g.texture.name="UnrealBloomPass.h"+_,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const v=new hi(u,f,{type:wi});v.texture.name="UnrealBloomPass.v"+_,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),u=Math.round(u/2),f=Math.round(f/2)}const d=tC;this.highPassUniforms=Mf.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new Ct(1/u,1/f),u=Math.round(u/2),f=Math.round(f/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mf.clone(df.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:df.vertexShader,fragmentShader:df.fragmentShader,premultipliedAlpha:!0,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new BS(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new Ct(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,u){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const f=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),u&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=No.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=No.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=f}_getSeparableBlurMaterial(t){const i=[],s=t/3;for(let l=0;l<t;l++)i.push(.39894*Math.exp(-.5*l*l/(s*s))/s);return new xn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new xn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}No.BlurDirectionX=new Ct(1,0);No.BlurDirectionY=new Ct(0,1);function eC(r){const t=new Vb;t.fog=new Tf(264474,18e-5);const i=new bi(60,window.innerWidth/window.innerHeight,3,1e5);i.position.set(0,0,0),i.rotation.order="YXZ";const s=new YR({canvas:r,antialias:!0,alpha:!1,powerPreference:"high-performance"});s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.setClearColor(132369,1),s.toneMapping=qm,s.toneMappingExposure=1;const l=new jR(s),u=new $R(t,i);l.addPass(u);const f=new No(new Ct(window.innerWidth,window.innerHeight),.8,.4,.2);l.addPass(f);const d=()=>{const p=window.innerWidth,m=window.innerHeight;s.setSize(p,m),l.setSize(p,m),i.aspect=p/m,i.updateProjectionMatrix()};return window.addEventListener("resize",d),{scene:t,camera:i,renderer:s,composer:l,cleanup:()=>{window.removeEventListener("resize",d),s.dispose(),l.dispose()}}}class nC{constructor(t){this.container=t,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.throttle=1,this.started=!1,this.moveX=0,this.moveY=0,this.moveZ=0,this.keys=new Set,this.onClick=()=>{this.started||(this.started=!0)},this.onMouseMove=i=>{if(!this.started)return;const s=i.clientX/window.innerWidth*2-1,l=i.clientY/window.innerHeight*2-1;this.targetYaw=s*1.5,this.targetPitch=-l*1.5},this.onWheel=i=>{if(!this.started)return;const s=i.deltaY*-.001;this.throttle=Math.max(0,Math.min(3,this.throttle+s))},this.onKeyDown=i=>{const s=i.code;["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s)&&(i.preventDefault(),this.keys.add(s),this.started||(this.started=!0),s==="Space"&&(this.throttle=0))},this.onKeyUp=i=>{this.keys.delete(i.code)},this.bind()}bind(){this.container.addEventListener("wheel",this.onWheel),this.container.addEventListener("click",this.onClick),this.container.addEventListener("mousemove",this.onMouseMove),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}dispose(){this.container.removeEventListener("wheel",this.onWheel),this.container.removeEventListener("click",this.onClick),this.container.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}update(t){this.moveX=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),this.moveZ=(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0)-(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0),this.moveY=(this.keys.has("KeyE")?1:0)-(this.keys.has("KeyQ")?1:0),this.started&&(this.yaw+=(this.targetYaw-this.yaw)*3*t,this.pitch+=(this.targetPitch-this.pitch)*3*t,this.targetYaw*=Math.pow(.5,t),this.targetPitch*=Math.pow(.5,t))}}const vn={started:!1,velocityMult:1,nearestEmotion:null,nearestEmotionDist:1/0,homeTargetOnScreen:!1,homeTargetPos:{x:0,y:0},blackholeTargetOnScreen:!1,blackholeTargetPos:{x:0,y:0},musicTargetOnScreen:!1,musicTargetPos:{x:0,y:0}},pf=[];function iC(r){return pf.push(r),()=>{const t=pf.indexOf(r);t>-1&&pf.splice(t,1)}}function Yp(){for(const r of pf)r(vn)}/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aC=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),FS=(...r)=>r.filter((t,i,s)=>!!t&&s.indexOf(t)===i).join(" ");/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rC=Wn.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:f,...d},p)=>Wn.createElement("svg",{ref:p,...sC,width:t,height:t,stroke:r,strokeWidth:s?Number(i)*24/Number(t):i,className:FS("lucide",l),...d},[...f.map(([m,_])=>Wn.createElement(m,_)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=(r,t)=>{const i=Wn.forwardRef(({className:s,...l},u)=>Wn.createElement(rC,{ref:u,iconNode:t,className:FS(`lucide-${aC(r)}`,s),...l}));return i.displayName=`${r}`,i};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=f0("CircleDot",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=f0("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=f0("Music2",[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]]);function oC(){const[r,t]=Wn.useState(vn.started),[i,s]=Wn.useState(vn.velocityMult),l=Wn.useRef(null),u=Wn.useRef(null),f=Wn.useRef(null),d=Wn.useRef(null),p=Wn.useRef(null),m=Wn.useRef(null);return Wn.useEffect(()=>{const _=iC(y=>{y.started!==r&&t(y.started),y.velocityMult!==i&&s(y.velocityMult)});let g;const v=()=>{if(g=requestAnimationFrame(v),l.current&&u.current){const{x:y,y:E,angle:C}=vn.homeTargetPos,M=vn.homeTargetOnScreen;y!==0||E!==0?(l.current.style.display="flex",l.current.style.left=`${y}px`,l.current.style.top=`${E}px`,M?(l.current.style.transform="translate(-50%, -50%)",u.current.style.display="none",l.current.classList.add("is-onscreen"),l.current.classList.remove("is-offscreen")):(l.current.style.transform=`translate(-50%, -50%) rotate(${C||0}rad) translateX(-20px)`,u.current.style.display="block",u.current.style.transform=`rotate(${-(C||0)}rad)`,l.current.classList.remove("is-onscreen"),l.current.classList.add("is-offscreen"))):l.current.style.display="none"}if(f.current&&d.current){const{x:y,y:E,angle:C}=vn.blackholeTargetPos,M=vn.blackholeTargetOnScreen;y!==0||E!==0?(f.current.style.display="flex",f.current.style.left=`${y}px`,f.current.style.top=`${E}px`,M?(f.current.style.transform="translate(-50%, -50%)",d.current.style.display="none",f.current.classList.add("is-onscreen"),f.current.classList.remove("is-offscreen")):(f.current.style.transform=`translate(-50%, -50%) rotate(${C||0}rad) translateX(-20px)`,d.current.style.display="block",d.current.style.transform=`rotate(${-(C||0)}rad)`,f.current.classList.remove("is-onscreen"),f.current.classList.add("is-offscreen"))):f.current.style.display="none"}if(p.current&&m.current){const{x:y,y:E,angle:C}=vn.musicTargetPos,M=vn.musicTargetOnScreen;y!==0||E!==0?(p.current.style.display="flex",p.current.style.left=`${y}px`,p.current.style.top=`${E}px`,M?(p.current.style.transform="translate(-50%, -50%)",m.current.style.display="none",p.current.classList.add("is-onscreen"),p.current.classList.remove("is-offscreen")):(p.current.style.transform=`translate(-50%, -50%) rotate(${C||0}rad) translateX(-20px)`,m.current.style.display="block",m.current.style.transform=`rotate(${-(C||0)}rad)`,p.current.classList.remove("is-onscreen"),p.current.classList.add("is-offscreen"))):p.current.style.display="none"}};return g=requestAnimationFrame(v),()=>{_(),cancelAnimationFrame(g)}},[r,i]),r?Se.jsxs("div",{className:"absolute inset-0 z-10 pointer-events-none overflow-hidden",children:[Se.jsx("div",{className:"absolute top-8 left-8 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10",children:Se.jsxs("span",{className:"text-white/80 font-mono text-sm tracking-widest",children:["VELOCITY: ",i.toFixed(1),"×"]})}),Se.jsxs("div",{className:"absolute top-8 right-8 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/25 px-3 py-3 backdrop-blur-md",children:[Se.jsxs("div",{className:"flex items-center gap-2 text-amber-300",children:[Se.jsx(Xy,{className:"w-4 h-4"}),Se.jsx("span",{className:"text-[10px] tracking-[0.16em] uppercase",children:"intuition"})]}),Se.jsxs("div",{className:"flex items-center gap-2 text-cyan-200",children:[Se.jsx(ky,{className:"w-4 h-4"}),Se.jsx("span",{className:"text-[10px] tracking-[0.12em] uppercase",children:"Enjambre - Intruso"})]}),Se.jsxs("div",{className:"flex items-center gap-2 text-purple-300",children:[Se.jsx(Vy,{className:"w-4 h-4"}),Se.jsx("span",{className:"text-[10px] tracking-[0.16em] uppercase",children:"black hole"})]})]}),Se.jsxs("div",{ref:l,className:"absolute w-8 h-8 items-center justify-center hidden",style:{left:0,top:0},children:[Se.jsx("div",{className:"onscreen-element flex items-center gap-2 bg-amber-400/15 border border-amber-300/30 px-2 py-1 rounded-full shadow-[0_0_18px_rgba(251,191,36,0.3)]",children:Se.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse"})}),Se.jsx("div",{className:"offscreen-element flex items-center gap-1 bg-amber-400/20 border-amber-400/30 border px-2 py-1 rounded-full backdrop-blur-sm shadow-[0_0_10px_rgba(251,191,36,0.2)]",children:Se.jsx("div",{ref:u,className:"text-amber-400 flex items-center gap-1",children:Se.jsx(Xy,{className:"w-4 h-4"})})})]}),Se.jsxs("div",{ref:f,className:"absolute w-8 h-8 items-center justify-center hidden",style:{left:0,top:0},children:[Se.jsx("div",{className:"onscreen-element w-2 h-2 rounded-full bg-purple-500/20 border-purple-500/30 border animate-ping absolute"}),Se.jsx("div",{className:"onscreen-element w-1.5 h-1.5 rounded-full bg-purple-500 absolute"}),Se.jsx("div",{className:"offscreen-element flex items-center gap-1 bg-purple-500/20 border-purple-500/30 border px-2 py-1 rounded-full backdrop-blur-sm shadow-[0_0_10px_rgba(168,85,247,0.2)]",children:Se.jsx("div",{ref:d,className:"text-purple-500",children:Se.jsx(Vy,{className:"w-4 h-4"})})})]}),Se.jsxs("div",{ref:p,className:"absolute w-8 h-8 items-center justify-center hidden",style:{left:0,top:0},children:[Se.jsx("div",{className:"onscreen-element flex items-center gap-2 bg-cyan-400/15 border border-cyan-300/30 px-2 py-1 rounded-full shadow-[0_0_18px_rgba(34,211,238,0.3)]",children:Se.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-cyan-200 animate-pulse"})}),Se.jsx("div",{className:"offscreen-element flex items-center gap-1 bg-cyan-400/20 border-cyan-300/30 border px-2 py-1 rounded-full backdrop-blur-sm shadow-[0_0_10px_rgba(34,211,238,0.25)]",children:Se.jsx("div",{ref:m,className:"text-cyan-200 flex items-center gap-1",children:Se.jsx(ky,{className:"w-4 h-4"})})})]}),Se.jsx("style",{dangerouslySetInnerHTML:{__html:`
        .is-onscreen .offscreen-element { display: none !important; }
        .is-offscreen .onscreen-element { display: none !important; }
      `}})]}):Se.jsxs("div",{className:"absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none",children:[Se.jsx("h1",{className:"text-6xl md:text-8xl font-light tracking-[0.2em] text-white mb-4 opacity-90",children:"SKY FLIGHT"}),Se.jsx("p",{className:"text-xl md:text-2xl font-light text-white/70 mb-12 tracking-widest uppercase text-center max-w-lg px-4",children:"A journey through emotional space"}),Se.jsxs("div",{className:"flex flex-col items-center gap-2 text-white/50 text-sm tracking-widest font-light",children:[Se.jsx("p",{children:"WASD / arrows to move · Mouse to steer · Scroll to throttle · Space stop"}),Se.jsx("p",{className:"mt-8 animate-pulse text-white/80",children:"Click anywhere to begin"})]})]})}function lC(){const r=new _n,t=3e3,i=new Mn,s=new Float32Array(t*3),l=new Float32Array(t*3),u=new Float32Array(t),f=15e3,d=new le(16777215),p=new le(16771276),m=new le(14544639);for(let C=0;C<t;C++){const M=Math.random()*Math.PI*2,S=Math.acos(Math.random()*2-1),D=f+(Math.random()*2e3-1e3);s[C*3]=D*Math.sin(S)*Math.cos(M),s[C*3+1]=D*Math.sin(S)*Math.sin(M),s[C*3+2]=D*Math.cos(S);const L=Math.random();let A=d,O=1;L>.95?(A=m,O=2):L>.8?(A=p,O=1.5):O=.5+Math.random()*.5,l[C*3]=A.r,l[C*3+1]=A.g,l[C*3+2]=A.b,u[C]=O*30}i.setAttribute("position",new pn(s,3)),i.setAttribute("color",new pn(l,3)),i.setAttribute("size",new pn(u,1));const _=new xn({uniforms:{time:{value:0}},vertexShader:`
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (1000.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        // Soft circular particle
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.1, d);
        gl_FragColor = vec4(vColor, alpha * 0.8);
      }
    `,transparent:!0,blending:on,depthWrite:!1}),g=new Af(i,_);r.add(g);const v=new Rf(300,40,16,100,Math.PI),y=new dn({color:16777215,transparent:!0,opacity:.9}),E=new He(v,y);return E.position.set(8e3,4e3,-8e3),E.rotation.set(Math.PI/4,Math.PI/4,0),r.add(E),r}class uC{constructor(){this.group=new _n,this.wingTime=0,this.trailCount=120,this.trailIndex=0,this.group.name="PlayerStar_8Ray_Winged",this.group.userData={type:"player-character",shape:"eight-ray-star",scale:1};const t=new ff;for(let S=0;S<16;S++){const D=S/16*Math.PI*2,L=S%2===0?3.8:.95,A=Math.cos(D)*L,O=Math.sin(D)*L;S===0?t.moveTo(A,O):t.lineTo(A,O)}t.closePath();const i=new Kl(t,{depth:.9,bevelEnabled:!0,bevelSegments:2,bevelSize:.12,bevelThickness:.12}),s=new dn({color:16776690,transparent:!0,blending:on,side:Ai});this.core=new He(i,s),this.group.add(this.core);const l=new He(new su(2.2,4.9,8,1,Math.PI/8),new dn({color:16773316,transparent:!0,opacity:.9,blending:on,side:Ai}));l.rotation.z=Math.PI/8,this.group.add(l);const u=new dn({color:16249311,transparent:!0,opacity:.92,side:Ai}),f=new dn({color:16766044,transparent:!0,opacity:.95,blending:on,side:Ai}),d=(S,D,L)=>{const A=new _n,O=new ff;O.moveTo(0,-D*.18),O.quadraticCurveTo(S*.22,-D*.6,S*.72,-D*.32),O.quadraticCurveTo(S*.92,-D*.12,S,0),O.quadraticCurveTo(S*.72,D*.55,S*.12,D*.36),O.quadraticCurveTo(S*.02,D*.18,0,-D*.18);const N=new He(new Kl(O,{depth:.82,bevelEnabled:!0,bevelSegments:3,bevelSize:.14,bevelThickness:.14}),u);N.position.z=-.32,A.add(N);const U=new ff;U.moveTo(S*.7,-D*.18),U.lineTo(S,0),U.lineTo(S*.7,D*.2),U.closePath();const b=new He(new Kl(U,{depth:.9,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05}),f);return b.position.z=-.38,A.add(b),A.rotation.z=L,A},p=new _n,m=new _n,_=(S,D)=>{[{count:10,innerLength:22,outerLength:36,innerWidth:3.8,outerWidth:6,baseY:1.1,stepY:1.45,z:-.4},{count:8,innerLength:15,outerLength:27,innerWidth:2.9,outerWidth:4.5,baseY:5.8,stepY:1.5,z:-1.25},{count:7,innerLength:10,outerLength:19,innerWidth:2.2,outerWidth:3.3,baseY:.1,stepY:.8,z:.15}].forEach((A,O)=>{for(let N=0;N<A.count;N++){const U=N/(A.count-1),b=fi.lerp(A.innerLength,A.outerLength,U),z=fi.lerp(A.innerWidth,A.outerWidth,U),F=fi.lerp(.98,.3,U),B=D?Math.PI-F:F,Q=d(b,z,B),ut=(D?-1:1)*(1.4+U*2);Q.position.set(ut,A.baseY+U*A.stepY,A.z-O*.08),S.add(Q)}})};_(p,!0),_(m,!1),p.scale.setScalar(3.4),m.scale.setScalar(3.4),p.name="PlayerStar_LeftWing_3D",m.name="PlayerStar_RightWing_3D",this.leftWing=p,this.rightWing=m,this.group.add(p,m);const g=document.createElement("canvas");g.width=128,g.height=128;const v=g.getContext("2d"),y=v.createRadialGradient(64,64,0,64,64,64);y.addColorStop(0,"rgba(255, 255, 245, 1.0)"),y.addColorStop(.18,"rgba(255, 228, 150, 0.72)"),y.addColorStop(.5,"rgba(255, 180, 70, 0.18)"),y.addColorStop(1,"rgba(70, 130, 255, 0)"),v.fillStyle=y,v.fillRect(0,0,128,128);const E=new eT(g),C=new dS({map:E,transparent:!0,blending:on,depthWrite:!1});this.corona=new Zb(C),this.corona.scale.set(14,14,1),this.group.add(this.corona),this.trailPositions=new Float32Array(this.trailCount*3),this.trailAges=new Float32Array(this.trailCount);for(let S=0;S<this.trailCount;S++)this.trailPositions[S*3]=99999,this.trailPositions[S*3+1]=99999,this.trailPositions[S*3+2]=99999,this.trailAges[S]=2;this.trailGeo=new Mn,this.trailGeo.setAttribute("position",new pn(this.trailPositions,3)),this.trailGeo.setAttribute("age",new pn(this.trailAges,1));const M=new xn({uniforms:{color:{value:new le(16771276)},maxAge:{value:1}},vertexShader:`
        attribute float age;
        varying float vAge;
        void main() {
          vAge = age;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float size = max(0.0, 1.0 - (age / 1.0)) * 100.0;
          gl_PointSize = size * (100.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform vec3 color;
        uniform float maxAge;
        varying float vAge;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float alpha = max(0.0, 1.0 - (vAge / maxAge));
          alpha *= smoothstep(0.5, 0.2, d);
          gl_FragColor = vec4(color, alpha * 0.8);
        }
      `,transparent:!0,blending:on,depthWrite:!1});this.trailSystem=new Af(this.trailGeo,M)}get trail(){return this.trailSystem}update(t,i,s,l){this.group.position.lerp(i,Math.min(1,t*10)),this.corona.position.x=fi.lerp(this.corona.position.x,s*1.5,t*5),this.corona.position.y=fi.lerp(this.corona.position.y,0,t*5),this.corona.rotation.z=fi.lerp(this.corona.rotation.z,s*.5,t*5),this.group.rotation.z=fi.lerp(this.group.rotation.z,s,t*5),this.wingTime+=t*(l?5.5:2);const u=Math.sin(this.wingTime)*.09,f=Math.sin(this.wingTime*.5)*.035;if(this.leftWing.rotation.z=-.08+u,this.rightWing.rotation.z=.08-u,this.leftWing.rotation.y=-f,this.rightWing.rotation.y=f,l){const d=this.trailIndex*3,p=new G;this.core.getWorldPosition(p),this.trailPositions[d]=p.x+(Math.random()-.5)*.5,this.trailPositions[d+1]=p.y+(Math.random()-.5)*.5,this.trailPositions[d+2]=p.z+(Math.random()-.5)*.5,this.trailAges[this.trailIndex]=0,this.trailIndex=(this.trailIndex+1)%this.trailCount}for(let d=0;d<this.trailCount;d++)this.trailAges[d]+=t;this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.attributes.age.needsUpdate=!0}}function cC(r,t,i,s,l,u,f,d){let p=i;r.position.set(s,l,u),r.scale.setScalar(f*(.8+Math.random()*.4)),r.rotation.set(0,0,0),r.updateMatrix(),t.setMatrixAt(p++,r.matrix);for(let m=1;m<d;m++){const _=m/(d-1),g=m*2.399+Math.random()*.5,v=f*(.5+Math.random()*.6),y=s+Math.cos(g)*v,E=l+Math.abs(Math.sin(g*.8))*f*.45+(Math.random()-.4)*f*.3,C=u+Math.sin(g)*v*.45,M=f*(.3+(1-_)*.5+Math.random()*.25);r.position.set(y,E,C),r.scale.setScalar(M),r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),r.updateMatrix(),t.setMatrixAt(p++,r.matrix)}return p}function fC(){const r=new _n,t=36,i=12,s=t*i,l=new Sn(1,11,11),u=new ai({color:15923455,transparent:!0,opacity:.55,roughness:1,metalness:0,depthWrite:!1}),f=new Op(l,u,s),d=new Nn;let p=0;for(let A=0;A<t;A++){const O=-(350+Math.random()*7500),N=700+Math.abs(O)*.22,U=(Math.random()-.5)*N,b=(Math.random()-.5)*N*.45,z=75+Math.random()*130;p=cC(d,f,p,U,b,O,z,i)}f.instanceMatrix.needsUpdate=!0,r.add(f);const m=new YT(13427967,1.6);r.add(m);const _=new WT(16777215,1.4);_.position.set(.6,1,.4),r.add(_);const g=new _n,v=new Sn(1,7,7),y=14,E=new dn({transparent:!0,opacity:.055,blending:on,depthWrite:!1,vertexColors:!0}),C=new Op(v,E,y),M=[new le(2506140),new le(1059961),new le(7807505),new le(1140292),new le(4460919),new le(1583976),new le(6697745)];for(let A=0;A<y;A++){const O=-7500-Math.random()*15e3,N=(Math.random()-.5)*9e3,U=(Math.random()-.5)*5e3,b=350+Math.random()*900;d.position.set(N,U,O),d.scale.set(b,b*(.35+Math.random()*.35),b*(.5+Math.random()*.45)),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),d.updateMatrix(),C.setMatrixAt(A,d.matrix),C.setColorAt(A,M[A%M.length])}C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),g.add(C);const S=22,D=new dn({color:5601752,transparent:!0,opacity:.035,blending:on,depthWrite:!1}),L=new Op(v,D,S);for(let A=0;A<S;A++){const O=-6500-Math.random()*17e3,N=(Math.random()-.5)*7e3,U=(Math.random()-.5)*3500,b=100+Math.random()*320;d.position.set(N,U,O),d.scale.set(b,b*(.25+Math.random()*.3),b*(.4+Math.random()*.35)),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),d.updateMatrix(),L.setMatrixAt(A,d.matrix)}return L.instanceMatrix.needsUpdate=!0,g.add(L),{group:r,nebulaGroup:g,update:(A,O)=>{const b=Math.max(0,Math.min(1,(O- -7500)/-2e3));u.opacity=.55*(1-b),r.visible=b<1}}}function sf(r,t=80){return new Sn(r,t,t)}function hC(r){const t=new Sn(r,80,80),i=t.attributes.position;for(let s=0;s<i.count;s++){const l=i.getX(s),u=i.getY(s),f=i.getZ(s),d=Math.sqrt(l*l+u*u+f*f),p=Math.asin(fi.clamp(u/d,-1,1)),_=1+(Math.sin(p*9)*7+Math.sin(p*18)*3.5+Math.sin(p*35)*1.5)/d;i.setXYZ(s,l*_,u*_,f*_)}return t.computeVertexNormals(),t}function qp(r,t){const i=new Sn(r,80,80),s=i.attributes.position;for(let l=0;l<s.count;l++){const u=s.getX(l),f=s.getY(l),d=s.getZ(l),p=Math.sqrt(u*u+f*f+d*d),m=.038,g=1+(Math.sin(u*m)*Math.cos(f*m*1.4)*Math.sin(d*m*.8)+Math.sin(u*m*2.3)*Math.cos(d*m*1.9)*.45+Math.cos(f*m*3.5)*Math.sin(u*m*2.8)*.28+Math.sin(d*m*4.3)*Math.cos(u*m*3.6)*.16+Math.cos(u*m*5.7)*Math.sin(f*m*4.1)*.08)*t/p;s.setXYZ(l,u*g,f*g,d*g)}return i.computeVertexNormals(),i}function dC(r){const t=new Sn(r,80,80),i=t.attributes.position;for(let s=0;s<i.count;s++){const l=i.getX(s),u=i.getY(s),f=i.getZ(s),d=Math.sqrt(l*l+u*u+f*f),p=.055,_=1+(Math.abs(Math.sin(l*p+u*p*.7))*14+Math.abs(Math.sin(u*p*1.4+f*p))*9+Math.abs(Math.sin(f*p*.9+l*p*1.2))*6-15)*.7/d;i.setXYZ(s,l*_,u*_,f*_)}return t.computeVertexNormals(),t}function pC(r){const t=new u0(r,2),i=t.attributes.position;for(let s=0;s<i.count;s++){const l=i.getX(s),u=i.getY(s),f=i.getZ(s),d=1+Math.sin(l*.3+u*.2)*.07;i.setXYZ(s,l*d,u*d,f*d)}return t.computeVertexNormals(),t}function mC(r,t,i,s,l){const u=new Sn(t*l,32,32),f=new dn({color:i,transparent:!0,opacity:s,blending:on,side:yn,depthWrite:!1});r.add(new He(u,f))}function gC(r,t,i){for(let s=1.04;s<=1.22;s+=.06){const l=new Sn(t*s,32,32),u=new dn({color:i,transparent:!0,opacity:.06,blending:on,side:Ai,depthWrite:!1});r.add(new He(l,u))}}function vC(r,t,i){for(const s of i){const l=new su(t*s.inner,t*s.outer,128),u=new dn({color:s.color,transparent:!0,opacity:s.opacity,side:Gi,blending:on,depthWrite:!1}),f=new He(l,u);f.rotation.x=s.tiltX??Math.PI/2,f.rotation.z=s.tiltZ??0,r.add(f)}}const km=[{name:"Joy",radius:230,buildGeo:hC,makeMat:()=>new ai({color:16763904,emissive:16746496,emissiveIntensity:.35,roughness:.45,metalness:.1}),glows:[{color:16772676,opacity:.2,scale:1.38},{color:16750848,opacity:.09,scale:1.7},{color:16763904,opacity:.04,scale:2.1}],light:{color:16763972,intensity:3},spin:.1,wobble:!0},{name:"Love",radius:185,buildGeo:sf,makeMat:()=>new ai({color:16724838,emissive:13369412,emissiveIntensity:.28,roughness:.4,metalness:.05}),glows:[{color:16737928,opacity:.22,scale:1.35},{color:16720469,opacity:.1,scale:1.65}],light:{color:16729207,intensity:2.2},spin:.04,wobble:!0},{name:"Sadness",radius:205,buildGeo:r=>sf(r,90),makeMat:()=>new ai({color:2245802,emissive:662101,emissiveIntensity:.12,roughness:.88,metalness:0}),glows:[{color:3364283,opacity:.13,scale:1.28},{color:1127338,opacity:.06,scale:1.65},{color:3359863,opacity:.03,scale:2}],mist:3364283,light:{color:3364300,intensity:1.2},spin:.018},{name:"Anger",radius:168,buildGeo:dC,makeMat:()=>new ai({color:13373696,emissive:16729088,emissiveIntensity:.55,roughness:.65,metalness:.2}),glows:[{color:16724736,opacity:.28,scale:1.35},{color:16737792,opacity:.14,scale:1.6}],light:{color:16729088,intensity:3.5},spin:.55,pulse:!0},{name:"Fear",radius:215,buildGeo:r=>qp(r,30),makeMat:()=>new ai({color:1703976,emissive:655384,emissiveIntensity:.08,roughness:.97,metalness:0}),glows:[{color:2228275,opacity:.22,scale:1.4},{color:13090,opacity:.1,scale:1.72},{color:1114129,opacity:.05,scale:2.1}],light:{color:2228275,intensity:1.6},spin:.013,wobble:!0},{name:"Peace",radius:260,buildGeo:sf,makeMat:()=>new ai({color:4508808,emissive:2263108,emissiveIntensity:.15,roughness:.6,metalness:0}),glows:[{color:6750122,opacity:.12,scale:1.28},{color:11206638,opacity:.06,scale:1.58},{color:4508927,opacity:.03,scale:1.95}],mist:6750156,light:{color:5627306,intensity:2},spin:.016},{name:"Nostalgia",radius:175,buildGeo:r=>qp(r,12),makeMat:()=>new ai({color:13404211,emissive:7816226,emissiveIntensity:.22,roughness:.9,metalness:0}),glows:[{color:14527061,opacity:.18,scale:1.35},{color:11176038,opacity:.08,scale:1.65}],rings:[{inner:1.35,outer:2,color:14527078,opacity:.28,tiltX:Math.PI/2+.35},{inner:2.1,outer:2.55,color:12290116,opacity:.13,tiltX:Math.PI/2+.35,tiltZ:.22}],light:{color:14527061,intensity:1.8},spin:.03},{name:"Wonder",radius:205,buildGeo:r=>sf(r,90),makeMat:()=>new HT({color:52462,emissive:17561,emissiveIntensity:.22,roughness:.08,metalness:.25,iridescence:1,iridescenceIOR:1.9,clearcoat:1,clearcoatRoughness:.08}),glows:[{color:4521966,opacity:.22,scale:1.35},{color:35071,opacity:.1,scale:1.65}],rings:[{inner:1.3,outer:1.75,color:4521983,opacity:.32,tiltX:Math.PI/2+.45},{inner:1.85,outer:2.1,color:8978414,opacity:.14,tiltX:Math.PI/2-.25,tiltZ:.3}],light:{color:4521966,intensity:2.4},spin:.05,wobble:!0},{name:"Melancholy",radius:158,buildGeo:r=>qp(r,16),makeMat:()=>new ai({color:1709120,emissive:657440,emissiveIntensity:.1,roughness:.92,metalness:0}),glows:[{color:2760800,opacity:.2,scale:1.42},{color:1118532,opacity:.08,scale:1.72}],light:{color:2234453,intensity:1},spin:.011},{name:"Excitement",radius:190,buildGeo:pC,makeMat:()=>new ai({color:16733440,emissive:13369446,emissiveIntensity:.55,roughness:.04,metalness:.85,flatShading:!0}),glows:[{color:16729088,opacity:.28,scale:1.4},{color:16711884,opacity:.16,scale:1.68},{color:16776960,opacity:.06,scale:2.1}],rings:[{inner:1.3,outer:1.72,color:16737792,opacity:.38,tiltX:Math.PI/2+.6},{inner:1.82,outer:2.12,color:16711884,opacity:.22,tiltX:Math.PI/2-.4,tiltZ:.55},{inner:2.22,outer:2.42,color:16776960,opacity:.1,tiltX:Math.PI/2+.15,tiltZ:-.3}],light:{color:16729088,intensity:4},spin:.85,pulse:!0}],Wy=[3234216,7162783,2326417,10181443,5467002,8932472,4160354,8416316,2380412,7358046],Yy=[5211903,10120703,3332584,16746581,8301513,15755972,4642973,15251807,5087231,14186908],HS=Array.from({length:42},(r,t)=>{const i=Wy[t%Wy.length],s=Yy[t%Yy.length],l=105+t*83%480,u=km[t%km.length],f=t===0;return{name:f?"Enjambre - Intruso":`Wanderer ${t+1}`,radius:l,buildGeo:u.buildGeo,makeMat:()=>new ai({color:i,emissive:s,emissiveIntensity:.16+t%4*.08,roughness:.35+t%5*.12,metalness:t%3===0?.35:.05,flatShading:t%7===0}),glows:[{color:s,opacity:.12+t%3*.035,scale:1.3},{color:i,opacity:.055,scale:1.65}],rings:t%6===0?[{inner:1.4,outer:1.85,color:s,opacity:.22,tiltX:Math.PI/2+t%5*.18}]:void 0,light:{color:s,intensity:.9+t%4*.45},spin:.012+t%8*.012,wobble:t%5===0,pulse:t%9===0,audio:f}}),_C=[...km,...HS],Zp=[[2200,900,-8800],[-1800,-700,-10300],[3400,1800,-11700],[-2600,1100,-13200],[1500,-2300,-14700],[-3800,-900,-16200],[2900,2100,-17800],[-1200,1600,-19300],[3100,-700,-20800],[-2400,2300,-22300]];function xC(){const r=new _n,t=[];_C.forEach((s,l)=>{const u=new _n;if(l<Zp.length)u.position.set(...Zp[l]);else{const g=-9e3-(l-Zp.length)/(HS.length-1)*19e3+(Math.random()-.5)*1100,v=(Math.random()-.5)*22e3,y=(Math.random()-.5)*12500;u.position.set(v,y,g),s.audio&&u.position.set(0,0,-10800)}const f=s.buildGeo(s.radius),d=s.makeMat(),p=new He(f,d);u.add(p);for(const _ of s.glows)mC(u,s.radius,_.color,_.opacity,_.scale);s.mist!=null&&gC(u,s.radius,s.mist),s.rings&&vC(u,s.radius,s.rings);const m=new iu(s.light.color,s.light.intensity,s.radius*14);u.add(m),r.add(u),t.push({emotion:s.name,mesh:u,update:_=>{if(p.rotation.y+=_*s.spin,s.wobble){const g=Date.now()*.0015;p.scale.set(1+Math.sin(g)*.025,1+Math.cos(g*1.1)*.025,1+Math.sin(g*.85)*.025)}if(s.pulse){const g=.5+Math.abs(Math.sin(Date.now()*.003))*.5;m.intensity=s.light.intensity*(.6+g*.7)}}})});const i=t.find(s=>s.emotion==="Enjambre - Intruso");return{group:r,planets:t,audioPlanet:i}}function yC(){const r=new _n;r.position.set(200,80,-12e3);const t=390,i=new Sn(t,96,64),s=i.attributes.position;for(let m=0;m<s.count;m++){const _=s.getX(m),g=s.getY(m),v=s.getZ(m),y=Math.sqrt(_*_+g*g+v*v),E=Math.asin(fi.clamp(g/y,-1,1)),M=1+(Math.sin(E*13)*4+Math.sin(_*.035+v*.02)*3)/y;s.setXYZ(m,_*M,g*M,v*M)}i.computeVertexNormals();const l=new He(i,new ai({color:14204305,emissive:9397045,emissiveIntensity:.28,roughness:.72,metalness:.02}));r.add(l),[1.08,1.18,1.32].forEach((m,_)=>{const g=new He(new Sn(t*m,48,32),new dn({color:_===2?16767386:16770229,transparent:!0,opacity:[.16,.08,.035][_],blending:on,side:yn,depthWrite:!1}));r.add(g)});const u=new _n,f=new He(new Sn(12,24,16),new ai({color:4034047,metalness:.25,roughness:.25,emissive:1461503,emissiveIntensity:.8}));f.position.set(t*1.72,0,0),u.add(f),u.add(new iu(3373055,1.4,260)),u.rotation.z=Math.PI/6,u.rotation.x=Math.PI/8,r.add(u);const d=new iu(16761975,8,t*7);d.position.set(0,50,0),r.add(d);let p=0;return{group:r,update:m=>{p+=m,r.position.y=80+Math.sin(p*.18)*8,l.rotation.y+=m*.025,u.rotation.y+=m*.32;const _=.8+Math.sin(p*1.2)*.2;d.intensity=8*_}}}function SC(){const r=new _n;r.position.set(-400,-150,-2e4);const t=new Sn(80,64,64),i=new dn({color:0}),s=new He(t,i);r.add(s);const l=new Sn(82,32,32),u=new dn({color:2228292,transparent:!0,opacity:.3,blending:on,side:yn}),f=new He(l,u);r.add(f);const d=new su(120,300,64),p=new xn({uniforms:{time:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float time;
      
      void main() {
        // vUv.x is around the ring (0 to 1), vUv.y is radius (0 to 1)
        float r = vUv.y;
        
        // Inner edge hot, outer edge fades
        float intensity = smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.4, r);
        
        // Swirl pattern
        float angle = vUv.x * 3.14159 * 2.0;
        float swirl = sin(angle * 5.0 - time * 2.0) * 0.5 + 0.5;
        
        vec3 colorInner = vec3(1.0, 0.8, 0.6); // Hot white-orange
        vec3 colorOuter = vec3(0.8, 0.3, 0.1); // Deep orange
        vec3 color = mix(colorOuter, colorInner, (1.0 - r) * swirl);
        
        gl_FragColor = vec4(color, intensity * 0.8);
      }
    `,transparent:!0,blending:on,side:Gi,depthWrite:!1}),m=new He(d,p);m.rotation.x=Math.PI/2;const _=new _n;_.add(m),_.rotation.x=Math.PI*.1,_.rotation.y=Math.PI*.1,r.add(_);const g=new Sn(400,32,32),v=new dn({color:3346790,transparent:!0,opacity:.1,blending:on,side:yn,depthWrite:!1}),y=new He(g,v);return r.add(y),{group:r,update:E=>{p.uniforms.time.value+=E,_.rotation.z+=E*-.2,y.scale.setScalar(1+Math.sin(p.uniforms.time.value*.5)*.05)}}}class MC{constructor(){this.group=new _n,this.pCount=60,this.pIndex=0,this.age=0,this.active=!0,this.positions=new Float32Array(this.pCount*3),this.ages=new Float32Array(this.pCount);for(let s=0;s<this.pCount;s++)this.positions[s*3]=99999,this.ages[s]=2;const t=new Mn;t.setAttribute("position",new pn(this.positions,3)),t.setAttribute("age",new pn(this.ages,1));const i=new xn({uniforms:{color:{value:new le(11193599)},maxAge:{value:.5}},vertexShader:`
        attribute float age;
        varying float vAge;
        void main() {
          vAge = age;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float size = max(0.0, 1.0 - (age / 0.5)) * 150.0;
          gl_PointSize = size * (100.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform vec3 color;
        uniform float maxAge;
        varying float vAge;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float alpha = max(0.0, 1.0 - (vAge / maxAge));
          alpha *= smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(color, alpha * 0.8);
        }
      `,transparent:!0,blending:on,depthWrite:!1});this.points=new Af(t,i),this.group.add(this.points),this.velocity=new G(0,0,-1e3)}spawn(t,i){this.age=0,this.active=!0;const s=new G((Math.random()-.5)*2e3,(Math.random()-.5)*1e3,-2e3),l=new G().crossVectors(i,new G(0,1,0)).normalize(),u=new G().crossVectors(l,i).normalize(),f=i.clone().multiplyScalar(2e3).add(l.multiplyScalar(s.x)).add(u.multiplyScalar(s.y));this.group.position.copy(t).add(f),this.velocity.copy(i).multiplyScalar(-1).add(new G((Math.random()-.5)*.5,(Math.random()-.5)*.5,0)).normalize().multiplyScalar(3e3+Math.random()*2e3);for(let d=0;d<this.pCount;d++)this.positions[d*3]=this.group.position.x,this.positions[d*3+1]=this.group.position.y,this.positions[d*3+2]=this.group.position.z,this.ages[d]=2}update(t){if(!this.active)return;if(this.age+=t,this.age>4){this.active=!1;return}this.group.position.addScaledVector(this.velocity,t);const i=3;for(let s=0;s<i;s++){const l=this.pIndex*3;this.positions[l]=this.group.position.x,this.positions[l+1]=this.group.position.y,this.positions[l+2]=this.group.position.z,this.ages[this.pIndex]=0,this.pIndex=(this.pIndex+1)%this.pCount}for(let s=0;s<this.pCount;s++)this.ages[s]+=t;this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.age.needsUpdate=!0}}class EC{constructor(t){this.scene=t,this.meteors=[],this.spawnTimer=0;for(let i=0;i<5;i++){const s=new MC;s.active=!1,this.meteors.push(s),t.add(s.group)}}update(t,i,s){if(i.z<-8e3&&(this.spawnTimer-=t,this.spawnTimer<=0)){this.spawnTimer=4+Math.random()*4;const l=this.meteors.find(u=>!u.active);l&&l.spawn(i,s)}for(const l of this.meteors)l.update(t)}}function bC(){const r=new _n;r.position.set(0,500,-38e3),r.rotation.set(.42,-.18,.16);const t=9e3,i=new Float32Array(t*3),s=new Float32Array(t*3),l=new Float32Array(t),u=[new le(10206463),new le(13952511),new le(7905023),new le(15780315),new le(16777215)];for(let v=0;v<t;v++){const y=v%4,E=Math.pow(Math.random(),.62)*7800,C=E*.00115,M=y/4*Math.PI*2+C+(Math.random()-.5)*.72,S=(Math.random()-.5)*(180+E*.055),D=Math.cos(M)*E+Math.cos(M+Math.PI/2)*S,L=Math.sin(M)*E+Math.sin(M+Math.PI/2)*S,A=(Math.random()-.5)*(90+E*.12);i[v*3]=D,i[v*3+1]=L,i[v*3+2]=A;const O=u[Math.floor(Math.random()*u.length)],N=.55+Math.random()*.45;s[v*3]=O.r*N,s[v*3+1]=O.g*N,s[v*3+2]=O.b*N,l[v]=(Math.random()<.018?3.8:.7+Math.random()*2.2)*28}const f=new Mn;f.setAttribute("position",new pn(i,3)),f.setAttribute("color",new pn(s,3)),f.setAttribute("size",new pn(l,1));const d=new xn({uniforms:{},vertexColors:!0,transparent:!0,blending:on,depthWrite:!1,vertexShader:`
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (900.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.04, d);
        gl_FragColor = vec4(vColor, alpha * 0.9);
      }
    `});r.add(new Af(f,d));const p=new He(new Sn(1,32,16),new dn({color:2442944,transparent:!0,opacity:.045,blending:on,side:yn,depthWrite:!1}));p.scale.set(7600,7600,180),r.add(p);const m=new He(new Sn(920,48,32),new dn({color:16770240,transparent:!0,opacity:.9,blending:on}));r.add(m);for(const[v,y,E]of[[1.7,.15,16766652],[2.8,.075,9087743],[4.2,.035,3693776]])r.add(new He(new Sn(920*v,32,20),new dn({color:E,transparent:!0,opacity:y,blending:on,side:yn,depthWrite:!1})));const _=new iu(16767421,10,9e3);r.add(_);let g=0;return{group:r,update:v=>{g+=v,r.rotation.z+=v*.008,m.scale.setScalar(1+Math.sin(g*.7)*.035),_.intensity=9+Math.sin(g*.7)*1.5}}}class TC{constructor(){this.hasStarted=!1,this.unlocked=!1,this.audio=new Audio("./audio/intruso-enajambre.mp3"),this.audio.loop=!0,this.audio.volume=0,this.audio.preload="auto"}unlock(){this.audio.play().then(()=>{this.audio.pause(),this.audio.currentTime=0,this.unlocked=!0}).catch(()=>{})}update(t,i,s){if(!s)return;const l=t.distanceTo(i),u=1700,f=450;if(l<u){const d=fi.clamp(1-(l-f)/(u-f),0,.72);this.audio.volume=d,!this.hasStarted&&this.unlocked&&(this.hasStarted=!0,this.audio.play().catch(()=>{}))}else this.hasStarted&&(this.audio.volume=0,this.audio.pause(),this.audio.currentTime=0,this.hasStarted=!1)}dispose(){this.audio.pause(),this.audio.src=""}}function AC(){const r=new _n;r.position.set(0,900,-56e3);const t=12e3,i=new Sn(t,96,64),s=i.attributes.position;for(let m=0;m<s.count;m++){const _=s.getX(m),g=s.getY(m),v=s.getZ(m),y=Math.sqrt(_*_+g*g+v*v),C=1+(Math.sin(_*62e-5+v*31e-5)*52+Math.sin(g*.0011-_*42e-5)*34+Math.sin(v*.0018+g*53e-5)*20)/y;s.setXYZ(m,_*C,g*C,v*C)}i.computeVertexNormals();const l=new He(i,new ai({color:14209476,emissive:2370382,emissiveIntensity:.12,roughness:.92,metalness:0}));r.add(l);for(const[m,_,g]of[[1.04,.12,15265279],[1.12,.06,7901670],[1.26,.028,2704015]])r.add(new He(new Sn(t*m,48,32),new dn({color:g,transparent:!0,opacity:_,blending:on,side:yn,depthWrite:!1})));const u=new _n,f=new dn({color:9276305,transparent:!0,opacity:.24,side:Gi});for(const[m,_,g]of[[-.34,.22,.12],[.27,.26,.09],[.12,-.27,.16],[-.18,-.08,.07]]){const v=new He(new Rf(t*g,t*g*.18,10,32),f);v.position.set(m*t,_*t,t*.98),v.rotation.x=Math.PI/2,u.add(v)}r.add(u);const d=new iu(12175615,16,t*3);d.position.set(-12e3*.35,t*.3,t),r.add(d);let p=0;return{group:r,update:m=>{p+=m,l.rotation.y+=m*.003,u.rotation.y=l.rotation.y,d.intensity=15+Math.sin(p*.32)*1.5}}}function wC(){const r=Wn.useRef(null),t=Wn.useRef(null);return Wn.useEffect(()=>{if(!t.current||!r.current)return;const{scene:i,camera:s,composer:l,cleanup:u}=eC(t.current),f=new nC(r.current);vn.started=!1,vn.velocityMult=1,Yp();const d=lC();i.add(d);const p=fC();i.add(p.group),i.add(p.nebulaGroup);const{group:m,planets:_,audioPlanet:g}=xC();i.add(m);const v=new TC,y=()=>v.unlock();r.current.addEventListener("click",y);const E=yC();i.add(E.group);const C=SC();i.add(C.group);const M=bC();i.add(M.group);const S=AC();i.add(S.group);const D=new uC;i.add(D.group),i.add(D.trail);const L=new EC(i),A=new ka,O=new G(0,1,0),N=new G(1,0,0),U=new G(0,0,-35);D.group.position.copy(U),D.group.scale.setScalar(1),s.position.set(0,16,40),s.lookAt(U.x,U.y,U.z);const b=400;let z=performance.now(),F;const B=Q=>{F=requestAnimationFrame(B);const ut=Math.min((Q-z)/1e3,.1);z=Q,!vn.started&&f.started&&(vn.started=!0,Yp()),f.update(ut);let gt=new G(0,0,-1).applyQuaternion(A),K=new G(1,0,0).applyQuaternion(A),W=new G(0,1,0).applyQuaternion(A);if(f.started){const de=new ka().setFromAxisAngle(O,-f.yaw*ut),H=new ka().setFromAxisAngle(N,f.pitch*ut);A.multiply(de),A.multiply(H),A.normalize(),gt=new G(0,0,-1).applyQuaternion(A),K=new G(1,0,0).applyQuaternion(A),W=new G(0,1,0).applyQuaternion(A);const ht=b*f.throttle;if(U.addScaledVector(gt,ht*ut),U.addScaledVector(gt,f.moveZ*b*.8*ut),U.addScaledVector(K,f.moveX*b*.8*ut),U.addScaledVector(W,f.moveY*b*.65*ut),p.update(ut,U.z),L.update(ut,U,gt),d.position.copy(U),d.rotation.y+=.01*ut,i.fog instanceof Tf){const xt=fi.clamp(fi.mapLinear(U.z,-4e3,-8e3,3e-4,1e-5),1e-5,3e-4);i.fog.density=xt}let $=null,ct=600;for(const xt of _){xt.update(ut);const Lt=xt.mesh.position.distanceTo(U);Lt<ct&&(ct=Lt,$=xt)}g&&v.update(g.mesh.position,U,f.started),C.update(ut),E.update(ut),M.update(ut),S.update(ut);let pt=!1;Math.abs(vn.velocityMult-f.throttle)>.01&&(vn.velocityMult=f.throttle,pt=!0);const Nt=$?$.emotion:null;vn.nearestEmotion!==Nt&&(vn.nearestEmotion=Nt,pt=!0);const Pt=(xt,Lt)=>{const te=xt.clone().project(s),bt=xt.clone().sub(U).normalize(),At=gt.dot(bt);let Et=!1,Rt=0,Tt=0,ee=0;if(At>0&&te.x>=-1&&te.x<=1&&te.y>=-1&&te.y<=1)Et=!0,Rt=(te.x+1)*window.innerWidth/2,Tt=(-te.y+1)*window.innerHeight/2;else{Et=!1;let ce=te.x,V=te.y;At<0&&(ce=-ce,V=-V);const Ce=Math.max(Math.abs(ce),Math.abs(V));Ce>0?(ce/=Ce,V/=Ce):(ce=1,V=0);const _e=30;Rt=(ce+1)*window.innerWidth/2,Tt=(-V+1)*window.innerHeight/2,Rt=fi.clamp(Rt,_e,window.innerWidth-_e),Tt=fi.clamp(Tt,_e,window.innerHeight-_e),ee=Math.atan2(V,ce)}const jt=Lt==="home"?vn.homeTargetPos:Lt==="blackhole"?vn.blackholeTargetPos:vn.musicTargetPos,ue=Lt==="home"?"homeTargetOnScreen":Lt==="blackhole"?"blackholeTargetOnScreen":"musicTargetOnScreen";vn[ue]=Et,jt.x=Rt,jt.y=Tt,jt.angle=ee};Pt(E.group.position,"home"),Pt(C.group.position,"blackhole"),g&&Pt(g.mesh.position,"music"),pt&&Yp()}D.update(ut,U,f.targetYaw,f.started&&f.throttle>.001);const k=!f.started||f.throttle>.001;D.group.visible=k,D.trail.visible=k;const nt=new G(0,16,74).applyQuaternion(A),mt=D.group.position.clone().add(nt);s.position.lerp(mt,Math.min(1,ut*7));const Mt=58,Dt=s.position.clone().sub(D.group.position);if(Dt.lengthSq()<Mt*Mt){const de=Dt.lengthSq()>1e-4?Dt.normalize():nt.normalize();s.position.copy(D.group.position.clone().add(de.multiplyScalar(Mt)))}const Bt=D.group.position.clone().add(gt.multiplyScalar(18));s.lookAt(Bt),l.render()};return F=requestAnimationFrame(B),()=>{var Q;cancelAnimationFrame(F),f.dispose(),(Q=r.current)==null||Q.removeEventListener("click",y),v.dispose(),u()}},[]),Se.jsxs("div",{ref:r,className:"relative w-full h-full cursor-crosshair touch-none",children:[Se.jsx("canvas",{ref:t,className:"block w-full h-full"}),Se.jsx(oC,{})]})}function RC(){return Se.jsx("div",{className:"w-screen h-[100dvh] overflow-hidden bg-black",children:Se.jsx(wC,{})})}function CC(){return Se.jsx(RC,{})}DE.createRoot(document.getElementById("root")).render(Se.jsx(CC,{}));
