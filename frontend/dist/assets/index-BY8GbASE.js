function zg(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const a in i)if(a!=="default"&&!(a in n)){const r=Object.getOwnPropertyDescriptor(i,a);r&&Object.defineProperty(n,a,r.get?r:{enumerable:!0,get:()=>i[a]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();function qg(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Js={exports:{}},Ya={},Ys={exports:{}},I={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _i=Symbol.for("react.element"),Og=Symbol.for("react.portal"),Ug=Symbol.for("react.fragment"),Fg=Symbol.for("react.strict_mode"),Qg=Symbol.for("react.profiler"),Gg=Symbol.for("react.provider"),Xg=Symbol.for("react.context"),Jg=Symbol.for("react.forward_ref"),Yg=Symbol.for("react.suspense"),Zg=Symbol.for("react.memo"),nd=Symbol.for("react.lazy"),ho=Symbol.iterator;function ed(n){return n===null||typeof n!="object"?null:(n=ho&&n[ho]||n["@@iterator"],typeof n=="function"?n:null)}var Zs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},nh=Object.assign,eh={};function At(n,e,t){this.props=n,this.context=e,this.refs=eh,this.updater=t||Zs}At.prototype.isReactComponent={};At.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};At.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function th(){}th.prototype=At.prototype;function hc(n,e,t){this.props=n,this.context=e,this.refs=eh,this.updater=t||Zs}var uc=hc.prototype=new th;uc.constructor=hc;nh(uc,At.prototype);uc.isPureReactComponent=!0;var uo=Array.isArray,ih=Object.prototype.hasOwnProperty,gc={current:null},ah={key:!0,ref:!0,__self:!0,__source:!0};function rh(n,e,t){var i,a={},r=null,c=null;if(e!=null)for(i in e.ref!==void 0&&(c=e.ref),e.key!==void 0&&(r=""+e.key),e)ih.call(e,i)&&!ah.hasOwnProperty(i)&&(a[i]=e[i]);var o=arguments.length-2;if(o===1)a.children=t;else if(1<o){for(var s=Array(o),h=0;h<o;h++)s[h]=arguments[h+2];a.children=s}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)a[i]===void 0&&(a[i]=o[i]);return{$$typeof:_i,type:n,key:r,ref:c,props:a,_owner:gc.current}}function td(n,e){return{$$typeof:_i,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function dc(n){return typeof n=="object"&&n!==null&&n.$$typeof===_i}function id(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var go=/\/+/g;function Nr(n,e){return typeof n=="object"&&n!==null&&n.key!=null?id(""+n.key):e.toString(36)}function ha(n,e,t,i,a){var r=typeof n;(r==="undefined"||r==="boolean")&&(n=null);var c=!1;if(n===null)c=!0;else switch(r){case"string":case"number":c=!0;break;case"object":switch(n.$$typeof){case _i:case Og:c=!0}}if(c)return c=n,a=a(c),n=i===""?"."+Nr(c,0):i,uo(a)?(t="",n!=null&&(t=n.replace(go,"$&/")+"/"),ha(a,e,t,"",function(h){return h})):a!=null&&(dc(a)&&(a=td(a,t+(!a.key||c&&c.key===a.key?"":(""+a.key).replace(go,"$&/")+"/")+n)),e.push(a)),1;if(c=0,i=i===""?".":i+":",uo(n))for(var o=0;o<n.length;o++){r=n[o];var s=i+Nr(r,o);c+=ha(r,e,t,s,a)}else if(s=ed(n),typeof s=="function")for(n=s.call(n),o=0;!(r=n.next()).done;)r=r.value,s=i+Nr(r,o++),c+=ha(r,e,t,s,a);else if(r==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return c}function Wi(n,e,t){if(n==null)return n;var i=[],a=0;return ha(n,i,"","",function(r){return e.call(t,r,a++)}),i}function ad(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Cn={current:null},ua={transition:null},rd={ReactCurrentDispatcher:Cn,ReactCurrentBatchConfig:ua,ReactCurrentOwner:gc};function lh(){throw Error("act(...) is not supported in production builds of React.")}I.Children={map:Wi,forEach:function(n,e,t){Wi(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Wi(n,function(){e++}),e},toArray:function(n){return Wi(n,function(e){return e})||[]},only:function(n){if(!dc(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};I.Component=At;I.Fragment=Ug;I.Profiler=Qg;I.PureComponent=hc;I.StrictMode=Fg;I.Suspense=Yg;I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rd;I.act=lh;I.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=nh({},n.props),a=n.key,r=n.ref,c=n._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,c=gc.current),e.key!==void 0&&(a=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(s in e)ih.call(e,s)&&!ah.hasOwnProperty(s)&&(i[s]=e[s]===void 0&&o!==void 0?o[s]:e[s])}var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){o=Array(s);for(var h=0;h<s;h++)o[h]=arguments[h+2];i.children=o}return{$$typeof:_i,type:n.type,key:a,ref:r,props:i,_owner:c}};I.createContext=function(n){return n={$$typeof:Xg,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Gg,_context:n},n.Consumer=n};I.createElement=rh;I.createFactory=function(n){var e=rh.bind(null,n);return e.type=n,e};I.createRef=function(){return{current:null}};I.forwardRef=function(n){return{$$typeof:Jg,render:n}};I.isValidElement=dc;I.lazy=function(n){return{$$typeof:nd,_payload:{_status:-1,_result:n},_init:ad}};I.memo=function(n,e){return{$$typeof:Zg,type:n,compare:e===void 0?null:e}};I.startTransition=function(n){var e=ua.transition;ua.transition={};try{n()}finally{ua.transition=e}};I.unstable_act=lh;I.useCallback=function(n,e){return Cn.current.useCallback(n,e)};I.useContext=function(n){return Cn.current.useContext(n)};I.useDebugValue=function(){};I.useDeferredValue=function(n){return Cn.current.useDeferredValue(n)};I.useEffect=function(n,e){return Cn.current.useEffect(n,e)};I.useId=function(){return Cn.current.useId()};I.useImperativeHandle=function(n,e,t){return Cn.current.useImperativeHandle(n,e,t)};I.useInsertionEffect=function(n,e){return Cn.current.useInsertionEffect(n,e)};I.useLayoutEffect=function(n,e){return Cn.current.useLayoutEffect(n,e)};I.useMemo=function(n,e){return Cn.current.useMemo(n,e)};I.useReducer=function(n,e,t){return Cn.current.useReducer(n,e,t)};I.useRef=function(n){return Cn.current.useRef(n)};I.useState=function(n){return Cn.current.useState(n)};I.useSyncExternalStore=function(n,e,t){return Cn.current.useSyncExternalStore(n,e,t)};I.useTransition=function(){return Cn.current.useTransition()};I.version="18.3.1";Ys.exports=I;var p=Ys.exports;const ch=qg(p),ld=zg({__proto__:null,default:ch},[p]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cd=p,od=Symbol.for("react.element"),sd=Symbol.for("react.fragment"),hd=Object.prototype.hasOwnProperty,ud=cd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,gd={key:!0,ref:!0,__self:!0,__source:!0};function oh(n,e,t){var i,a={},r=null,c=null;t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(c=e.ref);for(i in e)hd.call(e,i)&&!gd.hasOwnProperty(i)&&(a[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)a[i]===void 0&&(a[i]=e[i]);return{$$typeof:od,type:n,key:r,ref:c,props:a,_owner:ud.current}}Ya.Fragment=sd;Ya.jsx=oh;Ya.jsxs=oh;Js.exports=Ya;var l=Js.exports,sh={exports:{}},_n={},hh={exports:{}},uh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(M,D){var A=M.length;M.push(D);n:for(;0<A;){var Y=A-1>>>1,cn=M[Y];if(0<a(cn,D))M[Y]=D,M[A]=cn,A=Y;else break n}}function t(M){return M.length===0?null:M[0]}function i(M){if(M.length===0)return null;var D=M[0],A=M.pop();if(A!==D){M[0]=A;n:for(var Y=0,cn=M.length,We=cn>>>1;Y<We;){var ze=2*(Y+1)-1,yr=M[ze],qe=ze+1,Ii=M[qe];if(0>a(yr,A))qe<cn&&0>a(Ii,yr)?(M[Y]=Ii,M[qe]=A,Y=qe):(M[Y]=yr,M[ze]=A,Y=ze);else if(qe<cn&&0>a(Ii,A))M[Y]=Ii,M[qe]=A,Y=qe;else break n}}return D}function a(M,D){var A=M.sortIndex-D.sortIndex;return A!==0?A:M.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;n.unstable_now=function(){return r.now()}}else{var c=Date,o=c.now();n.unstable_now=function(){return c.now()-o}}var s=[],h=[],f=1,u=null,d=3,N=!1,v=!1,y=!1,k=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(M){for(var D=t(h);D!==null;){if(D.callback===null)i(h);else if(D.startTime<=M)i(h),D.sortIndex=D.expirationTime,e(s,D);else break;D=t(h)}}function T(M){if(y=!1,x(M),!v)if(t(s)!==null)v=!0,O(S);else{var D=t(h);D!==null&&sn(T,D.startTime-M)}}function S(M,D){v=!1,y&&(y=!1,m(C),C=-1),N=!0;var A=d;try{for(x(D),u=t(s);u!==null&&(!(u.expirationTime>D)||M&&!W());){var Y=u.callback;if(typeof Y=="function"){u.callback=null,d=u.priorityLevel;var cn=Y(u.expirationTime<=D);D=n.unstable_now(),typeof cn=="function"?u.callback=cn:u===t(s)&&i(s),x(D)}else i(s);u=t(s)}if(u!==null)var We=!0;else{var ze=t(h);ze!==null&&sn(T,ze.startTime-D),We=!1}return We}finally{u=null,d=A,N=!1}}var j=!1,w=null,C=-1,V=5,L=-1;function W(){return!(n.unstable_now()-L<V)}function b(){if(w!==null){var M=n.unstable_now();L=M;var D=!0;try{D=w(!0,M)}finally{D?B():(j=!1,w=null)}}else j=!1}var B;if(typeof g=="function")B=function(){g(b)};else if(typeof MessageChannel<"u"){var R=new MessageChannel,K=R.port2;R.port1.onmessage=b,B=function(){K.postMessage(null)}}else B=function(){k(b,0)};function O(M){w=M,j||(j=!0,B())}function sn(M,D){C=k(function(){M(n.unstable_now())},D)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(M){M.callback=null},n.unstable_continueExecution=function(){v||N||(v=!0,O(S))},n.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<M?Math.floor(1e3/M):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(s)},n.unstable_next=function(M){switch(d){case 1:case 2:case 3:var D=3;break;default:D=d}var A=d;d=D;try{return M()}finally{d=A}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(M,D){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var A=d;d=M;try{return D()}finally{d=A}},n.unstable_scheduleCallback=function(M,D,A){var Y=n.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?Y+A:Y):A=Y,M){case 1:var cn=-1;break;case 2:cn=250;break;case 5:cn=1073741823;break;case 4:cn=1e4;break;default:cn=5e3}return cn=A+cn,M={id:f++,callback:D,priorityLevel:M,startTime:A,expirationTime:cn,sortIndex:-1},A>Y?(M.sortIndex=A,e(h,M),t(s)===null&&M===t(h)&&(y?(m(C),C=-1):y=!0,sn(T,A-Y))):(M.sortIndex=cn,e(s,M),v||N||(v=!0,O(S))),M},n.unstable_shouldYield=W,n.unstable_wrapCallback=function(M){var D=d;return function(){var A=d;d=D;try{return M.apply(this,arguments)}finally{d=A}}}})(uh);hh.exports=uh;var dd=hh.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var md=p,Dn=dd;function P(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var gh=new Set,vi={};function ct(n,e){Vt(n,e),Vt(n+"Capture",e)}function Vt(n,e){for(vi[n]=e,n=0;n<e.length;n++)gh.add(e[n])}var he=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ll=Object.prototype.hasOwnProperty,pd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,mo={},po={};function fd(n){return ll.call(po,n)?!0:ll.call(mo,n)?!1:pd.test(n)?po[n]=!0:(mo[n]=!0,!1)}function vd(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function xd(n,e,t,i){if(e===null||typeof e>"u"||vd(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Sn(n,e,t,i,a,r,c){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=r,this.removeEmptyString=c}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Sn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Sn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Sn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Sn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Sn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Sn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Sn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Sn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Sn(n,5,!1,n.toLowerCase(),null,!1,!1)});var mc=/[\-:]([a-z])/g;function pc(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(mc,pc);vn[e]=new Sn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(mc,pc);vn[e]=new Sn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(mc,pc);vn[e]=new Sn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Sn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Sn(n,1,!1,n.toLowerCase(),null,!0,!0)});function fc(n,e,t,i){var a=vn.hasOwnProperty(e)?vn[e]:null;(a!==null?a.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(xd(e,t,a,i)&&(t=null),i||a===null?fd(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):a.mustUseProperty?n[a.propertyName]=t===null?a.type===3?!1:"":t:(e=a.attributeName,i=a.attributeNamespace,t===null?n.removeAttribute(e):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var pe=md.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,zi=Symbol.for("react.element"),ut=Symbol.for("react.portal"),gt=Symbol.for("react.fragment"),vc=Symbol.for("react.strict_mode"),cl=Symbol.for("react.profiler"),dh=Symbol.for("react.provider"),mh=Symbol.for("react.context"),xc=Symbol.for("react.forward_ref"),ol=Symbol.for("react.suspense"),sl=Symbol.for("react.suspense_list"),yc=Symbol.for("react.memo"),ke=Symbol.for("react.lazy"),ph=Symbol.for("react.offscreen"),fo=Symbol.iterator;function zt(n){return n===null||typeof n!="object"?null:(n=fo&&n[fo]||n["@@iterator"],typeof n=="function"?n:null)}var rn=Object.assign,kr;function ei(n){if(kr===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);kr=e&&e[1]||""}return`
`+kr+n}var br=!1;function Tr(n,e){if(!n||br)return"";br=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(h){var i=h}Reflect.construct(n,[],e)}else{try{e.call()}catch(h){i=h}n.call(e.prototype)}else{try{throw Error()}catch(h){i=h}n()}}catch(h){if(h&&i&&typeof h.stack=="string"){for(var a=h.stack.split(`
`),r=i.stack.split(`
`),c=a.length-1,o=r.length-1;1<=c&&0<=o&&a[c]!==r[o];)o--;for(;1<=c&&0<=o;c--,o--)if(a[c]!==r[o]){if(c!==1||o!==1)do if(c--,o--,0>o||a[c]!==r[o]){var s=`
`+a[c].replace(" at new "," at ");return n.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",n.displayName)),s}while(1<=c&&0<=o);break}}}finally{br=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ei(n):""}function yd(n){switch(n.tag){case 5:return ei(n.type);case 16:return ei("Lazy");case 13:return ei("Suspense");case 19:return ei("SuspenseList");case 0:case 2:case 15:return n=Tr(n.type,!1),n;case 11:return n=Tr(n.type.render,!1),n;case 1:return n=Tr(n.type,!0),n;default:return""}}function hl(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case gt:return"Fragment";case ut:return"Portal";case cl:return"Profiler";case vc:return"StrictMode";case ol:return"Suspense";case sl:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case mh:return(n.displayName||"Context")+".Consumer";case dh:return(n._context.displayName||"Context")+".Provider";case xc:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case yc:return e=n.displayName||null,e!==null?e:hl(n.type)||"Memo";case ke:e=n._payload,n=n._init;try{return hl(n(e))}catch{}}return null}function Nd(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return hl(e);case 8:return e===vc?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ae(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function fh(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function kd(n){var e=fh(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,r=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(c){i=""+c,r.call(this,c)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(c){i=""+c},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function qi(n){n._valueTracker||(n._valueTracker=kd(n))}function vh(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=fh(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ja(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ul(n,e){var t=e.checked;return rn({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function vo(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Ae(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xh(n,e){e=e.checked,e!=null&&fc(n,"checked",e,!1)}function gl(n,e){xh(n,e);var t=Ae(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?dl(n,e.type,t):e.hasOwnProperty("defaultValue")&&dl(n,e.type,Ae(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function xo(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function dl(n,e,t){(e!=="number"||ja(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ti=Array.isArray;function Tt(n,e,t,i){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Ae(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,i&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function ml(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(P(91));return rn({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function yo(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(P(92));if(ti(t)){if(1<t.length)throw Error(P(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Ae(t)}}function yh(n,e){var t=Ae(e.value),i=Ae(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function No(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Nh(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pl(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Nh(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Oi,kh=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,a){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,a)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Oi=Oi||document.createElement("div"),Oi.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Oi.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function xi(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ci={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},bd=["Webkit","ms","Moz","O"];Object.keys(ci).forEach(function(n){bd.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ci[e]=ci[n]})});function bh(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ci.hasOwnProperty(n)&&ci[n]?(""+e).trim():e+"px"}function Th(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,a=bh(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,a):n[t]=a}}var Td=rn({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fl(n,e){if(e){if(Td[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(P(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(P(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(P(61))}if(e.style!=null&&typeof e.style!="object")throw Error(P(62))}}function vl(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xl=null;function Nc(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var yl=null,jt=null,Ct=null;function ko(n){if(n=Ki(n)){if(typeof yl!="function")throw Error(P(280));var e=n.stateNode;e&&(e=ir(e),yl(n.stateNode,n.type,e))}}function jh(n){jt?Ct?Ct.push(n):Ct=[n]:jt=n}function Ch(){if(jt){var n=jt,e=Ct;if(Ct=jt=null,ko(n),e)for(n=0;n<e.length;n++)ko(e[n])}}function Sh(n,e){return n(e)}function wh(){}var jr=!1;function Mh(n,e,t){if(jr)return n(e,t);jr=!0;try{return Sh(n,e,t)}finally{jr=!1,(jt!==null||Ct!==null)&&(wh(),Ch())}}function yi(n,e){var t=n.stateNode;if(t===null)return null;var i=ir(t);if(i===null)return null;t=i[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(P(231,e,typeof t));return t}var Nl=!1;if(he)try{var qt={};Object.defineProperty(qt,"passive",{get:function(){Nl=!0}}),window.addEventListener("test",qt,qt),window.removeEventListener("test",qt,qt)}catch{Nl=!1}function jd(n,e,t,i,a,r,c,o,s){var h=Array.prototype.slice.call(arguments,3);try{e.apply(t,h)}catch(f){this.onError(f)}}var oi=!1,Ca=null,Sa=!1,kl=null,Cd={onError:function(n){oi=!0,Ca=n}};function Sd(n,e,t,i,a,r,c,o,s){oi=!1,Ca=null,jd.apply(Cd,arguments)}function wd(n,e,t,i,a,r,c,o,s){if(Sd.apply(this,arguments),oi){if(oi){var h=Ca;oi=!1,Ca=null}else throw Error(P(198));Sa||(Sa=!0,kl=h)}}function ot(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Vh(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function bo(n){if(ot(n)!==n)throw Error(P(188))}function Md(n){var e=n.alternate;if(!e){if(e=ot(n),e===null)throw Error(P(188));return e!==n?null:n}for(var t=n,i=e;;){var a=t.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){t=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===t)return bo(a),n;if(r===i)return bo(a),e;r=r.sibling}throw Error(P(188))}if(t.return!==i.return)t=a,i=r;else{for(var c=!1,o=a.child;o;){if(o===t){c=!0,t=a,i=r;break}if(o===i){c=!0,i=a,t=r;break}o=o.sibling}if(!c){for(o=r.child;o;){if(o===t){c=!0,t=r,i=a;break}if(o===i){c=!0,i=r,t=a;break}o=o.sibling}if(!c)throw Error(P(189))}}if(t.alternate!==i)throw Error(P(190))}if(t.tag!==3)throw Error(P(188));return t.stateNode.current===t?n:e}function Eh(n){return n=Md(n),n!==null?Bh(n):null}function Bh(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Bh(n);if(e!==null)return e;n=n.sibling}return null}var Lh=Dn.unstable_scheduleCallback,To=Dn.unstable_cancelCallback,Vd=Dn.unstable_shouldYield,Ed=Dn.unstable_requestPaint,on=Dn.unstable_now,Bd=Dn.unstable_getCurrentPriorityLevel,kc=Dn.unstable_ImmediatePriority,Ph=Dn.unstable_UserBlockingPriority,wa=Dn.unstable_NormalPriority,Ld=Dn.unstable_LowPriority,Rh=Dn.unstable_IdlePriority,Za=null,te=null;function Pd(n){if(te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Za,n,void 0,(n.current.flags&128)===128)}catch{}}var Qn=Math.clz32?Math.clz32:_d,Rd=Math.log,Dd=Math.LN2;function _d(n){return n>>>=0,n===0?32:31-(Rd(n)/Dd|0)|0}var Ui=64,Fi=4194304;function ii(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ma(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,a=n.suspendedLanes,r=n.pingedLanes,c=t&268435455;if(c!==0){var o=c&~a;o!==0?i=ii(o):(r&=c,r!==0&&(i=ii(r)))}else c=t&~a,c!==0?i=ii(c):r!==0&&(i=ii(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&a)&&(a=i&-i,r=e&-e,a>=r||a===16&&(r&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Qn(e),a=1<<t,i|=n[t],e&=~a;return i}function Ad(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $d(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,a=n.expirationTimes,r=n.pendingLanes;0<r;){var c=31-Qn(r),o=1<<c,s=a[c];s===-1?(!(o&t)||o&i)&&(a[c]=Ad(o,e)):s<=e&&(n.expiredLanes|=o),r&=~o}}function bl(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Dh(){var n=Ui;return Ui<<=1,!(Ui&4194240)&&(Ui=64),n}function Cr(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ai(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Qn(e),n[e]=t}function Kd(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var a=31-Qn(t),r=1<<a;e[a]=0,i[a]=-1,n[a]=-1,t&=~r}}function bc(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Qn(t),a=1<<i;a&e|n[i]&e&&(n[i]|=e),t&=~a}}var U=0;function _h(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Ah,Tc,$h,Kh,Hh,Tl=!1,Qi=[],Me=null,Ve=null,Ee=null,Ni=new Map,ki=new Map,Te=[],Hd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jo(n,e){switch(n){case"focusin":case"focusout":Me=null;break;case"dragenter":case"dragleave":Ve=null;break;case"mouseover":case"mouseout":Ee=null;break;case"pointerover":case"pointerout":Ni.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ki.delete(e.pointerId)}}function Ot(n,e,t,i,a,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},e!==null&&(e=Ki(e),e!==null&&Tc(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function Id(n,e,t,i,a){switch(e){case"focusin":return Me=Ot(Me,n,e,t,i,a),!0;case"dragenter":return Ve=Ot(Ve,n,e,t,i,a),!0;case"mouseover":return Ee=Ot(Ee,n,e,t,i,a),!0;case"pointerover":var r=a.pointerId;return Ni.set(r,Ot(Ni.get(r)||null,n,e,t,i,a)),!0;case"gotpointercapture":return r=a.pointerId,ki.set(r,Ot(ki.get(r)||null,n,e,t,i,a)),!0}return!1}function Ih(n){var e=Fe(n.target);if(e!==null){var t=ot(e);if(t!==null){if(e=t.tag,e===13){if(e=Vh(t),e!==null){n.blockedOn=e,Hh(n.priority,function(){$h(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ga(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=jl(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);xl=i,t.target.dispatchEvent(i),xl=null}else return e=Ki(t),e!==null&&Tc(e),n.blockedOn=t,!1;e.shift()}return!0}function Co(n,e,t){ga(n)&&t.delete(e)}function Wd(){Tl=!1,Me!==null&&ga(Me)&&(Me=null),Ve!==null&&ga(Ve)&&(Ve=null),Ee!==null&&ga(Ee)&&(Ee=null),Ni.forEach(Co),ki.forEach(Co)}function Ut(n,e){n.blockedOn===e&&(n.blockedOn=null,Tl||(Tl=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,Wd)))}function bi(n){function e(a){return Ut(a,n)}if(0<Qi.length){Ut(Qi[0],n);for(var t=1;t<Qi.length;t++){var i=Qi[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Me!==null&&Ut(Me,n),Ve!==null&&Ut(Ve,n),Ee!==null&&Ut(Ee,n),Ni.forEach(e),ki.forEach(e),t=0;t<Te.length;t++)i=Te[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Te.length&&(t=Te[0],t.blockedOn===null);)Ih(t),t.blockedOn===null&&Te.shift()}var St=pe.ReactCurrentBatchConfig,Va=!0;function zd(n,e,t,i){var a=U,r=St.transition;St.transition=null;try{U=1,jc(n,e,t,i)}finally{U=a,St.transition=r}}function qd(n,e,t,i){var a=U,r=St.transition;St.transition=null;try{U=4,jc(n,e,t,i)}finally{U=a,St.transition=r}}function jc(n,e,t,i){if(Va){var a=jl(n,e,t,i);if(a===null)Dr(n,e,i,Ea,t),jo(n,i);else if(Id(a,n,e,t,i))i.stopPropagation();else if(jo(n,i),e&4&&-1<Hd.indexOf(n)){for(;a!==null;){var r=Ki(a);if(r!==null&&Ah(r),r=jl(n,e,t,i),r===null&&Dr(n,e,i,Ea,t),r===a)break;a=r}a!==null&&i.stopPropagation()}else Dr(n,e,i,null,t)}}var Ea=null;function jl(n,e,t,i){if(Ea=null,n=Nc(i),n=Fe(n),n!==null)if(e=ot(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Vh(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ea=n,null}function Wh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Bd()){case kc:return 1;case Ph:return 4;case wa:case Ld:return 16;case Rh:return 536870912;default:return 16}default:return 16}}var Ce=null,Cc=null,da=null;function zh(){if(da)return da;var n,e=Cc,t=e.length,i,a="value"in Ce?Ce.value:Ce.textContent,r=a.length;for(n=0;n<t&&e[n]===a[n];n++);var c=t-n;for(i=1;i<=c&&e[t-i]===a[r-i];i++);return da=a.slice(n,1<i?1-i:void 0)}function ma(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Gi(){return!0}function So(){return!1}function An(n){function e(t,i,a,r,c){this._reactName=t,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=c,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Gi:So,this.isPropagationStopped=So,this}return rn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),e}var $t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sc=An($t),$i=rn({},$t,{view:0,detail:0}),Od=An($i),Sr,wr,Ft,nr=rn({},$i,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ft&&(Ft&&n.type==="mousemove"?(Sr=n.screenX-Ft.screenX,wr=n.screenY-Ft.screenY):wr=Sr=0,Ft=n),Sr)},movementY:function(n){return"movementY"in n?n.movementY:wr}}),wo=An(nr),Ud=rn({},nr,{dataTransfer:0}),Fd=An(Ud),Qd=rn({},$i,{relatedTarget:0}),Mr=An(Qd),Gd=rn({},$t,{animationName:0,elapsedTime:0,pseudoElement:0}),Xd=An(Gd),Jd=rn({},$t,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Yd=An(Jd),Zd=rn({},$t,{data:0}),Mo=An(Zd),nm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},em={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function im(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=tm[n])?!!e[n]:!1}function wc(){return im}var am=rn({},$i,{key:function(n){if(n.key){var e=nm[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ma(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?em[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wc,charCode:function(n){return n.type==="keypress"?ma(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ma(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),rm=An(am),lm=rn({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vo=An(lm),cm=rn({},$i,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wc}),om=An(cm),sm=rn({},$t,{propertyName:0,elapsedTime:0,pseudoElement:0}),hm=An(sm),um=rn({},nr,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),gm=An(um),dm=[9,13,27,32],Mc=he&&"CompositionEvent"in window,si=null;he&&"documentMode"in document&&(si=document.documentMode);var mm=he&&"TextEvent"in window&&!si,qh=he&&(!Mc||si&&8<si&&11>=si),Eo=" ",Bo=!1;function Oh(n,e){switch(n){case"keyup":return dm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var dt=!1;function pm(n,e){switch(n){case"compositionend":return Uh(e);case"keypress":return e.which!==32?null:(Bo=!0,Eo);case"textInput":return n=e.data,n===Eo&&Bo?null:n;default:return null}}function fm(n,e){if(dt)return n==="compositionend"||!Mc&&Oh(n,e)?(n=zh(),da=Cc=Ce=null,dt=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return qh&&e.locale!=="ko"?null:e.data;default:return null}}var vm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lo(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!vm[n.type]:e==="textarea"}function Fh(n,e,t,i){jh(i),e=Ba(e,"onChange"),0<e.length&&(t=new Sc("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var hi=null,Ti=null;function xm(n){au(n,0)}function er(n){var e=ft(n);if(vh(e))return n}function ym(n,e){if(n==="change")return e}var Qh=!1;if(he){var Vr;if(he){var Er="oninput"in document;if(!Er){var Po=document.createElement("div");Po.setAttribute("oninput","return;"),Er=typeof Po.oninput=="function"}Vr=Er}else Vr=!1;Qh=Vr&&(!document.documentMode||9<document.documentMode)}function Ro(){hi&&(hi.detachEvent("onpropertychange",Gh),Ti=hi=null)}function Gh(n){if(n.propertyName==="value"&&er(Ti)){var e=[];Fh(e,Ti,n,Nc(n)),Mh(xm,e)}}function Nm(n,e,t){n==="focusin"?(Ro(),hi=e,Ti=t,hi.attachEvent("onpropertychange",Gh)):n==="focusout"&&Ro()}function km(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return er(Ti)}function bm(n,e){if(n==="click")return er(e)}function Tm(n,e){if(n==="input"||n==="change")return er(e)}function jm(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Xn=typeof Object.is=="function"?Object.is:jm;function ji(n,e){if(Xn(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var a=t[i];if(!ll.call(e,a)||!Xn(n[a],e[a]))return!1}return!0}function Do(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function _o(n,e){var t=Do(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Do(t)}}function Xh(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Xh(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Jh(){for(var n=window,e=ja();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ja(n.document)}return e}function Vc(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function Cm(n){var e=Jh(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Xh(t.ownerDocument.documentElement,t)){if(i!==null&&Vc(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var a=t.textContent.length,r=Math.min(i.start,a);i=i.end===void 0?r:Math.min(i.end,a),!n.extend&&r>i&&(a=i,i=r,r=a),a=_o(t,r);var c=_o(t,i);a&&c&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==c.node||n.focusOffset!==c.offset)&&(e=e.createRange(),e.setStart(a.node,a.offset),n.removeAllRanges(),r>i?(n.addRange(e),n.extend(c.node,c.offset)):(e.setEnd(c.node,c.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Sm=he&&"documentMode"in document&&11>=document.documentMode,mt=null,Cl=null,ui=null,Sl=!1;function Ao(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Sl||mt==null||mt!==ja(i)||(i=mt,"selectionStart"in i&&Vc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ui&&ji(ui,i)||(ui=i,i=Ba(Cl,"onSelect"),0<i.length&&(e=new Sc("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=mt)))}function Xi(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var pt={animationend:Xi("Animation","AnimationEnd"),animationiteration:Xi("Animation","AnimationIteration"),animationstart:Xi("Animation","AnimationStart"),transitionend:Xi("Transition","TransitionEnd")},Br={},Yh={};he&&(Yh=document.createElement("div").style,"AnimationEvent"in window||(delete pt.animationend.animation,delete pt.animationiteration.animation,delete pt.animationstart.animation),"TransitionEvent"in window||delete pt.transitionend.transition);function tr(n){if(Br[n])return Br[n];if(!pt[n])return n;var e=pt[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Yh)return Br[n]=e[t];return n}var Zh=tr("animationend"),nu=tr("animationiteration"),eu=tr("animationstart"),tu=tr("transitionend"),iu=new Map,$o="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ke(n,e){iu.set(n,e),ct(e,[n])}for(var Lr=0;Lr<$o.length;Lr++){var Pr=$o[Lr],wm=Pr.toLowerCase(),Mm=Pr[0].toUpperCase()+Pr.slice(1);Ke(wm,"on"+Mm)}Ke(Zh,"onAnimationEnd");Ke(nu,"onAnimationIteration");Ke(eu,"onAnimationStart");Ke("dblclick","onDoubleClick");Ke("focusin","onFocus");Ke("focusout","onBlur");Ke(tu,"onTransitionEnd");Vt("onMouseEnter",["mouseout","mouseover"]);Vt("onMouseLeave",["mouseout","mouseover"]);Vt("onPointerEnter",["pointerout","pointerover"]);Vt("onPointerLeave",["pointerout","pointerover"]);ct("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ct("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ct("onBeforeInput",["compositionend","keypress","textInput","paste"]);ct("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ct("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ct("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ai="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vm=new Set("cancel close invalid load scroll toggle".split(" ").concat(ai));function Ko(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,wd(i,e,void 0,n),n.currentTarget=null}function au(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],a=i.event;i=i.listeners;n:{var r=void 0;if(e)for(var c=i.length-1;0<=c;c--){var o=i[c],s=o.instance,h=o.currentTarget;if(o=o.listener,s!==r&&a.isPropagationStopped())break n;Ko(a,o,h),r=s}else for(c=0;c<i.length;c++){if(o=i[c],s=o.instance,h=o.currentTarget,o=o.listener,s!==r&&a.isPropagationStopped())break n;Ko(a,o,h),r=s}}}if(Sa)throw n=kl,Sa=!1,kl=null,n}function Q(n,e){var t=e[Bl];t===void 0&&(t=e[Bl]=new Set);var i=n+"__bubble";t.has(i)||(ru(e,n,2,!1),t.add(i))}function Rr(n,e,t){var i=0;e&&(i|=4),ru(t,n,i,e)}var Ji="_reactListening"+Math.random().toString(36).slice(2);function Ci(n){if(!n[Ji]){n[Ji]=!0,gh.forEach(function(t){t!=="selectionchange"&&(Vm.has(t)||Rr(t,!1,n),Rr(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ji]||(e[Ji]=!0,Rr("selectionchange",!1,e))}}function ru(n,e,t,i){switch(Wh(e)){case 1:var a=zd;break;case 4:a=qd;break;default:a=jc}t=a.bind(null,e,t,n),a=void 0,!Nl||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function Dr(n,e,t,i,a){var r=i;if(!(e&1)&&!(e&2)&&i!==null)n:for(;;){if(i===null)return;var c=i.tag;if(c===3||c===4){var o=i.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(c===4)for(c=i.return;c!==null;){var s=c.tag;if((s===3||s===4)&&(s=c.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;c=c.return}for(;o!==null;){if(c=Fe(o),c===null)return;if(s=c.tag,s===5||s===6){i=r=c;continue n}o=o.parentNode}}i=i.return}Mh(function(){var h=r,f=Nc(t),u=[];n:{var d=iu.get(n);if(d!==void 0){var N=Sc,v=n;switch(n){case"keypress":if(ma(t)===0)break n;case"keydown":case"keyup":N=rm;break;case"focusin":v="focus",N=Mr;break;case"focusout":v="blur",N=Mr;break;case"beforeblur":case"afterblur":N=Mr;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=wo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=Fd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=om;break;case Zh:case nu:case eu:N=Xd;break;case tu:N=hm;break;case"scroll":N=Od;break;case"wheel":N=gm;break;case"copy":case"cut":case"paste":N=Yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=Vo}var y=(e&4)!==0,k=!y&&n==="scroll",m=y?d!==null?d+"Capture":null:d;y=[];for(var g=h,x;g!==null;){x=g;var T=x.stateNode;if(x.tag===5&&T!==null&&(x=T,m!==null&&(T=yi(g,m),T!=null&&y.push(Si(g,T,x)))),k)break;g=g.return}0<y.length&&(d=new N(d,v,null,t,f),u.push({event:d,listeners:y}))}}if(!(e&7)){n:{if(d=n==="mouseover"||n==="pointerover",N=n==="mouseout"||n==="pointerout",d&&t!==xl&&(v=t.relatedTarget||t.fromElement)&&(Fe(v)||v[ue]))break n;if((N||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,N?(v=t.relatedTarget||t.toElement,N=h,v=v?Fe(v):null,v!==null&&(k=ot(v),v!==k||v.tag!==5&&v.tag!==6)&&(v=null)):(N=null,v=h),N!==v)){if(y=wo,T="onMouseLeave",m="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(y=Vo,T="onPointerLeave",m="onPointerEnter",g="pointer"),k=N==null?d:ft(N),x=v==null?d:ft(v),d=new y(T,g+"leave",N,t,f),d.target=k,d.relatedTarget=x,T=null,Fe(f)===h&&(y=new y(m,g+"enter",v,t,f),y.target=x,y.relatedTarget=k,T=y),k=T,N&&v)e:{for(y=N,m=v,g=0,x=y;x;x=st(x))g++;for(x=0,T=m;T;T=st(T))x++;for(;0<g-x;)y=st(y),g--;for(;0<x-g;)m=st(m),x--;for(;g--;){if(y===m||m!==null&&y===m.alternate)break e;y=st(y),m=st(m)}y=null}else y=null;N!==null&&Ho(u,d,N,y,!1),v!==null&&k!==null&&Ho(u,k,v,y,!0)}}n:{if(d=h?ft(h):window,N=d.nodeName&&d.nodeName.toLowerCase(),N==="select"||N==="input"&&d.type==="file")var S=ym;else if(Lo(d))if(Qh)S=Tm;else{S=km;var j=Nm}else(N=d.nodeName)&&N.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(S=bm);if(S&&(S=S(n,h))){Fh(u,S,t,f);break n}j&&j(n,d,h),n==="focusout"&&(j=d._wrapperState)&&j.controlled&&d.type==="number"&&dl(d,"number",d.value)}switch(j=h?ft(h):window,n){case"focusin":(Lo(j)||j.contentEditable==="true")&&(mt=j,Cl=h,ui=null);break;case"focusout":ui=Cl=mt=null;break;case"mousedown":Sl=!0;break;case"contextmenu":case"mouseup":case"dragend":Sl=!1,Ao(u,t,f);break;case"selectionchange":if(Sm)break;case"keydown":case"keyup":Ao(u,t,f)}var w;if(Mc)n:{switch(n){case"compositionstart":var C="onCompositionStart";break n;case"compositionend":C="onCompositionEnd";break n;case"compositionupdate":C="onCompositionUpdate";break n}C=void 0}else dt?Oh(n,t)&&(C="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(C="onCompositionStart");C&&(qh&&t.locale!=="ko"&&(dt||C!=="onCompositionStart"?C==="onCompositionEnd"&&dt&&(w=zh()):(Ce=f,Cc="value"in Ce?Ce.value:Ce.textContent,dt=!0)),j=Ba(h,C),0<j.length&&(C=new Mo(C,n,null,t,f),u.push({event:C,listeners:j}),w?C.data=w:(w=Uh(t),w!==null&&(C.data=w)))),(w=mm?pm(n,t):fm(n,t))&&(h=Ba(h,"onBeforeInput"),0<h.length&&(f=new Mo("onBeforeInput","beforeinput",null,t,f),u.push({event:f,listeners:h}),f.data=w))}au(u,e)})}function Si(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ba(n,e){for(var t=e+"Capture",i=[];n!==null;){var a=n,r=a.stateNode;a.tag===5&&r!==null&&(a=r,r=yi(n,t),r!=null&&i.unshift(Si(n,r,a)),r=yi(n,e),r!=null&&i.push(Si(n,r,a))),n=n.return}return i}function st(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ho(n,e,t,i,a){for(var r=e._reactName,c=[];t!==null&&t!==i;){var o=t,s=o.alternate,h=o.stateNode;if(s!==null&&s===i)break;o.tag===5&&h!==null&&(o=h,a?(s=yi(t,r),s!=null&&c.unshift(Si(t,s,o))):a||(s=yi(t,r),s!=null&&c.push(Si(t,s,o)))),t=t.return}c.length!==0&&n.push({event:e,listeners:c})}var Em=/\r\n?/g,Bm=/\u0000|\uFFFD/g;function Io(n){return(typeof n=="string"?n:""+n).replace(Em,`
`).replace(Bm,"")}function Yi(n,e,t){if(e=Io(e),Io(n)!==e&&t)throw Error(P(425))}function La(){}var wl=null,Ml=null;function Vl(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var El=typeof setTimeout=="function"?setTimeout:void 0,Lm=typeof clearTimeout=="function"?clearTimeout:void 0,Wo=typeof Promise=="function"?Promise:void 0,Pm=typeof queueMicrotask=="function"?queueMicrotask:typeof Wo<"u"?function(n){return Wo.resolve(null).then(n).catch(Rm)}:El;function Rm(n){setTimeout(function(){throw n})}function _r(n,e){var t=e,i=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(i===0){n.removeChild(a),bi(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=a}while(t);bi(e)}function Be(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function zo(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Kt=Math.random().toString(36).slice(2),ee="__reactFiber$"+Kt,wi="__reactProps$"+Kt,ue="__reactContainer$"+Kt,Bl="__reactEvents$"+Kt,Dm="__reactListeners$"+Kt,_m="__reactHandles$"+Kt;function Fe(n){var e=n[ee];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ue]||t[ee]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=zo(n);n!==null;){if(t=n[ee])return t;n=zo(n)}return e}n=t,t=n.parentNode}return null}function Ki(n){return n=n[ee]||n[ue],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ft(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(P(33))}function ir(n){return n[wi]||null}var Ll=[],vt=-1;function He(n){return{current:n}}function X(n){0>vt||(n.current=Ll[vt],Ll[vt]=null,vt--)}function F(n,e){vt++,Ll[vt]=n.current,n.current=e}var $e={},kn=He($e),Vn=He(!1),et=$e;function Et(n,e){var t=n.type.contextTypes;if(!t)return $e;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var a={},r;for(r in t)a[r]=e[r];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=a),a}function En(n){return n=n.childContextTypes,n!=null}function Pa(){X(Vn),X(kn)}function qo(n,e,t){if(kn.current!==$e)throw Error(P(168));F(kn,e),F(Vn,t)}function lu(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var a in i)if(!(a in e))throw Error(P(108,Nd(n)||"Unknown",a));return rn({},t,i)}function Ra(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$e,et=kn.current,F(kn,n),F(Vn,Vn.current),!0}function Oo(n,e,t){var i=n.stateNode;if(!i)throw Error(P(169));t?(n=lu(n,e,et),i.__reactInternalMemoizedMergedChildContext=n,X(Vn),X(kn),F(kn,n)):X(Vn),F(Vn,t)}var le=null,ar=!1,Ar=!1;function cu(n){le===null?le=[n]:le.push(n)}function Am(n){ar=!0,cu(n)}function Ie(){if(!Ar&&le!==null){Ar=!0;var n=0,e=U;try{var t=le;for(U=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}le=null,ar=!1}catch(a){throw le!==null&&(le=le.slice(n+1)),Lh(kc,Ie),a}finally{U=e,Ar=!1}}return null}var xt=[],yt=0,Da=null,_a=0,$n=[],Kn=0,tt=null,ce=1,oe="";function Oe(n,e){xt[yt++]=_a,xt[yt++]=Da,Da=n,_a=e}function ou(n,e,t){$n[Kn++]=ce,$n[Kn++]=oe,$n[Kn++]=tt,tt=n;var i=ce;n=oe;var a=32-Qn(i)-1;i&=~(1<<a),t+=1;var r=32-Qn(e)+a;if(30<r){var c=a-a%5;r=(i&(1<<c)-1).toString(32),i>>=c,a-=c,ce=1<<32-Qn(e)+a|t<<a|i,oe=r+n}else ce=1<<r|t<<a|i,oe=n}function Ec(n){n.return!==null&&(Oe(n,1),ou(n,1,0))}function Bc(n){for(;n===Da;)Da=xt[--yt],xt[yt]=null,_a=xt[--yt],xt[yt]=null;for(;n===tt;)tt=$n[--Kn],$n[Kn]=null,oe=$n[--Kn],$n[Kn]=null,ce=$n[--Kn],$n[Kn]=null}var Rn=null,Pn=null,Z=!1,Fn=null;function su(n,e){var t=Hn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Uo(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Rn=n,Pn=Be(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Rn=n,Pn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=tt!==null?{id:ce,overflow:oe}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Hn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Rn=n,Pn=null,!0):!1;default:return!1}}function Pl(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Rl(n){if(Z){var e=Pn;if(e){var t=e;if(!Uo(n,e)){if(Pl(n))throw Error(P(418));e=Be(t.nextSibling);var i=Rn;e&&Uo(n,e)?su(i,t):(n.flags=n.flags&-4097|2,Z=!1,Rn=n)}}else{if(Pl(n))throw Error(P(418));n.flags=n.flags&-4097|2,Z=!1,Rn=n}}}function Fo(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Rn=n}function Zi(n){if(n!==Rn)return!1;if(!Z)return Fo(n),Z=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Vl(n.type,n.memoizedProps)),e&&(e=Pn)){if(Pl(n))throw hu(),Error(P(418));for(;e;)su(n,e),e=Be(e.nextSibling)}if(Fo(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(P(317));n:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Pn=Be(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Pn=null}}else Pn=Rn?Be(n.stateNode.nextSibling):null;return!0}function hu(){for(var n=Pn;n;)n=Be(n.nextSibling)}function Bt(){Pn=Rn=null,Z=!1}function Lc(n){Fn===null?Fn=[n]:Fn.push(n)}var $m=pe.ReactCurrentBatchConfig;function Qt(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(P(309));var i=t.stateNode}if(!i)throw Error(P(147,n));var a=i,r=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(c){var o=a.refs;c===null?delete o[r]:o[r]=c},e._stringRef=r,e)}if(typeof n!="string")throw Error(P(284));if(!t._owner)throw Error(P(290,n))}return n}function na(n,e){throw n=Object.prototype.toString.call(e),Error(P(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Qo(n){var e=n._init;return e(n._payload)}function uu(n){function e(m,g){if(n){var x=m.deletions;x===null?(m.deletions=[g],m.flags|=16):x.push(g)}}function t(m,g){if(!n)return null;for(;g!==null;)e(m,g),g=g.sibling;return null}function i(m,g){for(m=new Map;g!==null;)g.key!==null?m.set(g.key,g):m.set(g.index,g),g=g.sibling;return m}function a(m,g){return m=De(m,g),m.index=0,m.sibling=null,m}function r(m,g,x){return m.index=x,n?(x=m.alternate,x!==null?(x=x.index,x<g?(m.flags|=2,g):x):(m.flags|=2,g)):(m.flags|=1048576,g)}function c(m){return n&&m.alternate===null&&(m.flags|=2),m}function o(m,g,x,T){return g===null||g.tag!==6?(g=qr(x,m.mode,T),g.return=m,g):(g=a(g,x),g.return=m,g)}function s(m,g,x,T){var S=x.type;return S===gt?f(m,g,x.props.children,T,x.key):g!==null&&(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ke&&Qo(S)===g.type)?(T=a(g,x.props),T.ref=Qt(m,g,x),T.return=m,T):(T=ka(x.type,x.key,x.props,null,m.mode,T),T.ref=Qt(m,g,x),T.return=m,T)}function h(m,g,x,T){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Or(x,m.mode,T),g.return=m,g):(g=a(g,x.children||[]),g.return=m,g)}function f(m,g,x,T,S){return g===null||g.tag!==7?(g=Je(x,m.mode,T,S),g.return=m,g):(g=a(g,x),g.return=m,g)}function u(m,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=qr(""+g,m.mode,x),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case zi:return x=ka(g.type,g.key,g.props,null,m.mode,x),x.ref=Qt(m,null,g),x.return=m,x;case ut:return g=Or(g,m.mode,x),g.return=m,g;case ke:var T=g._init;return u(m,T(g._payload),x)}if(ti(g)||zt(g))return g=Je(g,m.mode,x,null),g.return=m,g;na(m,g)}return null}function d(m,g,x,T){var S=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return S!==null?null:o(m,g,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case zi:return x.key===S?s(m,g,x,T):null;case ut:return x.key===S?h(m,g,x,T):null;case ke:return S=x._init,d(m,g,S(x._payload),T)}if(ti(x)||zt(x))return S!==null?null:f(m,g,x,T,null);na(m,x)}return null}function N(m,g,x,T,S){if(typeof T=="string"&&T!==""||typeof T=="number")return m=m.get(x)||null,o(g,m,""+T,S);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case zi:return m=m.get(T.key===null?x:T.key)||null,s(g,m,T,S);case ut:return m=m.get(T.key===null?x:T.key)||null,h(g,m,T,S);case ke:var j=T._init;return N(m,g,x,j(T._payload),S)}if(ti(T)||zt(T))return m=m.get(x)||null,f(g,m,T,S,null);na(g,T)}return null}function v(m,g,x,T){for(var S=null,j=null,w=g,C=g=0,V=null;w!==null&&C<x.length;C++){w.index>C?(V=w,w=null):V=w.sibling;var L=d(m,w,x[C],T);if(L===null){w===null&&(w=V);break}n&&w&&L.alternate===null&&e(m,w),g=r(L,g,C),j===null?S=L:j.sibling=L,j=L,w=V}if(C===x.length)return t(m,w),Z&&Oe(m,C),S;if(w===null){for(;C<x.length;C++)w=u(m,x[C],T),w!==null&&(g=r(w,g,C),j===null?S=w:j.sibling=w,j=w);return Z&&Oe(m,C),S}for(w=i(m,w);C<x.length;C++)V=N(w,m,C,x[C],T),V!==null&&(n&&V.alternate!==null&&w.delete(V.key===null?C:V.key),g=r(V,g,C),j===null?S=V:j.sibling=V,j=V);return n&&w.forEach(function(W){return e(m,W)}),Z&&Oe(m,C),S}function y(m,g,x,T){var S=zt(x);if(typeof S!="function")throw Error(P(150));if(x=S.call(x),x==null)throw Error(P(151));for(var j=S=null,w=g,C=g=0,V=null,L=x.next();w!==null&&!L.done;C++,L=x.next()){w.index>C?(V=w,w=null):V=w.sibling;var W=d(m,w,L.value,T);if(W===null){w===null&&(w=V);break}n&&w&&W.alternate===null&&e(m,w),g=r(W,g,C),j===null?S=W:j.sibling=W,j=W,w=V}if(L.done)return t(m,w),Z&&Oe(m,C),S;if(w===null){for(;!L.done;C++,L=x.next())L=u(m,L.value,T),L!==null&&(g=r(L,g,C),j===null?S=L:j.sibling=L,j=L);return Z&&Oe(m,C),S}for(w=i(m,w);!L.done;C++,L=x.next())L=N(w,m,C,L.value,T),L!==null&&(n&&L.alternate!==null&&w.delete(L.key===null?C:L.key),g=r(L,g,C),j===null?S=L:j.sibling=L,j=L);return n&&w.forEach(function(b){return e(m,b)}),Z&&Oe(m,C),S}function k(m,g,x,T){if(typeof x=="object"&&x!==null&&x.type===gt&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case zi:n:{for(var S=x.key,j=g;j!==null;){if(j.key===S){if(S=x.type,S===gt){if(j.tag===7){t(m,j.sibling),g=a(j,x.props.children),g.return=m,m=g;break n}}else if(j.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ke&&Qo(S)===j.type){t(m,j.sibling),g=a(j,x.props),g.ref=Qt(m,j,x),g.return=m,m=g;break n}t(m,j);break}else e(m,j);j=j.sibling}x.type===gt?(g=Je(x.props.children,m.mode,T,x.key),g.return=m,m=g):(T=ka(x.type,x.key,x.props,null,m.mode,T),T.ref=Qt(m,g,x),T.return=m,m=T)}return c(m);case ut:n:{for(j=x.key;g!==null;){if(g.key===j)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(m,g.sibling),g=a(g,x.children||[]),g.return=m,m=g;break n}else{t(m,g);break}else e(m,g);g=g.sibling}g=Or(x,m.mode,T),g.return=m,m=g}return c(m);case ke:return j=x._init,k(m,g,j(x._payload),T)}if(ti(x))return v(m,g,x,T);if(zt(x))return y(m,g,x,T);na(m,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(m,g.sibling),g=a(g,x),g.return=m,m=g):(t(m,g),g=qr(x,m.mode,T),g.return=m,m=g),c(m)):t(m,g)}return k}var Lt=uu(!0),gu=uu(!1),Aa=He(null),$a=null,Nt=null,Pc=null;function Rc(){Pc=Nt=$a=null}function Dc(n){var e=Aa.current;X(Aa),n._currentValue=e}function Dl(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function wt(n,e){$a=n,Pc=Nt=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Mn=!0),n.firstContext=null)}function Wn(n){var e=n._currentValue;if(Pc!==n)if(n={context:n,memoizedValue:e,next:null},Nt===null){if($a===null)throw Error(P(308));Nt=n,$a.dependencies={lanes:0,firstContext:n}}else Nt=Nt.next=n;return e}var Qe=null;function _c(n){Qe===null?Qe=[n]:Qe.push(n)}function du(n,e,t,i){var a=e.interleaved;return a===null?(t.next=t,_c(e)):(t.next=a.next,a.next=t),e.interleaved=t,ge(n,i)}function ge(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var be=!1;function Ac(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mu(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function se(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Le(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,z&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,ge(n,t)}return a=i.interleaved,a===null?(e.next=e,_c(i)):(e.next=a.next,a.next=e),i.interleaved=e,ge(n,t)}function pa(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,bc(n,t)}}function Go(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var a=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var c={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};r===null?a=r=c:r=r.next=c,t=t.next}while(t!==null);r===null?a=r=e:r=r.next=e}else a=r=e;t={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ka(n,e,t,i){var a=n.updateQueue;be=!1;var r=a.firstBaseUpdate,c=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var s=o,h=s.next;s.next=null,c===null?r=h:c.next=h,c=s;var f=n.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==c&&(o===null?f.firstBaseUpdate=h:o.next=h,f.lastBaseUpdate=s))}if(r!==null){var u=a.baseState;c=0,f=h=s=null,o=r;do{var d=o.lane,N=o.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:N,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});n:{var v=n,y=o;switch(d=e,N=t,y.tag){case 1:if(v=y.payload,typeof v=="function"){u=v.call(N,u,d);break n}u=v;break n;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,d=typeof v=="function"?v.call(N,u,d):v,d==null)break n;u=rn({},u,d);break n;case 2:be=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,d=a.effects,d===null?a.effects=[o]:d.push(o))}else N={eventTime:N,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(h=f=N,s=u):f=f.next=N,c|=d;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;d=o,o=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);if(f===null&&(s=u),a.baseState=s,a.firstBaseUpdate=h,a.lastBaseUpdate=f,e=a.shared.interleaved,e!==null){a=e;do c|=a.lane,a=a.next;while(a!==e)}else r===null&&(a.shared.lanes=0);at|=c,n.lanes=c,n.memoizedState=u}}function Xo(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],a=i.callback;if(a!==null){if(i.callback=null,i=t,typeof a!="function")throw Error(P(191,a));a.call(i)}}}var Hi={},ie=He(Hi),Mi=He(Hi),Vi=He(Hi);function Ge(n){if(n===Hi)throw Error(P(174));return n}function $c(n,e){switch(F(Vi,e),F(Mi,n),F(ie,Hi),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:pl(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=pl(e,n)}X(ie),F(ie,e)}function Pt(){X(ie),X(Mi),X(Vi)}function pu(n){Ge(Vi.current);var e=Ge(ie.current),t=pl(e,n.type);e!==t&&(F(Mi,n),F(ie,t))}function Kc(n){Mi.current===n&&(X(ie),X(Mi))}var nn=He(0);function Ha(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $r=[];function Hc(){for(var n=0;n<$r.length;n++)$r[n]._workInProgressVersionPrimary=null;$r.length=0}var fa=pe.ReactCurrentDispatcher,Kr=pe.ReactCurrentBatchConfig,it=0,tn=null,un=null,dn=null,Ia=!1,gi=!1,Ei=0,Km=0;function xn(){throw Error(P(321))}function Ic(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Xn(n[t],e[t]))return!1;return!0}function Wc(n,e,t,i,a,r){if(it=r,tn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,fa.current=n===null||n.memoizedState===null?zm:qm,n=t(i,a),gi){r=0;do{if(gi=!1,Ei=0,25<=r)throw Error(P(301));r+=1,dn=un=null,e.updateQueue=null,fa.current=Om,n=t(i,a)}while(gi)}if(fa.current=Wa,e=un!==null&&un.next!==null,it=0,dn=un=tn=null,Ia=!1,e)throw Error(P(300));return n}function zc(){var n=Ei!==0;return Ei=0,n}function ne(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?tn.memoizedState=dn=n:dn=dn.next=n,dn}function zn(){if(un===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var e=dn===null?tn.memoizedState:dn.next;if(e!==null)dn=e,un=n;else{if(n===null)throw Error(P(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},dn===null?tn.memoizedState=dn=n:dn=dn.next=n}return dn}function Bi(n,e){return typeof e=="function"?e(n):e}function Hr(n){var e=zn(),t=e.queue;if(t===null)throw Error(P(311));t.lastRenderedReducer=n;var i=un,a=i.baseQueue,r=t.pending;if(r!==null){if(a!==null){var c=a.next;a.next=r.next,r.next=c}i.baseQueue=a=r,t.pending=null}if(a!==null){r=a.next,i=i.baseState;var o=c=null,s=null,h=r;do{var f=h.lane;if((it&f)===f)s!==null&&(s=s.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),i=h.hasEagerState?h.eagerState:n(i,h.action);else{var u={lane:f,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};s===null?(o=s=u,c=i):s=s.next=u,tn.lanes|=f,at|=f}h=h.next}while(h!==null&&h!==r);s===null?c=i:s.next=o,Xn(i,e.memoizedState)||(Mn=!0),e.memoizedState=i,e.baseState=c,e.baseQueue=s,t.lastRenderedState=i}if(n=t.interleaved,n!==null){a=n;do r=a.lane,tn.lanes|=r,at|=r,a=a.next;while(a!==n)}else a===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ir(n){var e=zn(),t=e.queue;if(t===null)throw Error(P(311));t.lastRenderedReducer=n;var i=t.dispatch,a=t.pending,r=e.memoizedState;if(a!==null){t.pending=null;var c=a=a.next;do r=n(r,c.action),c=c.next;while(c!==a);Xn(r,e.memoizedState)||(Mn=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,i]}function fu(){}function vu(n,e){var t=tn,i=zn(),a=e(),r=!Xn(i.memoizedState,a);if(r&&(i.memoizedState=a,Mn=!0),i=i.queue,qc(Nu.bind(null,t,i,n),[n]),i.getSnapshot!==e||r||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,Li(9,yu.bind(null,t,i,a,e),void 0,null),mn===null)throw Error(P(349));it&30||xu(t,e,a)}return a}function xu(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=tn.updateQueue,e===null?(e={lastEffect:null,stores:null},tn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function yu(n,e,t,i){e.value=t,e.getSnapshot=i,ku(e)&&bu(n)}function Nu(n,e,t){return t(function(){ku(e)&&bu(n)})}function ku(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Xn(n,t)}catch{return!0}}function bu(n){var e=ge(n,1);e!==null&&Gn(e,n,1,-1)}function Jo(n){var e=ne();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bi,lastRenderedState:n},e.queue=n,n=n.dispatch=Wm.bind(null,tn,n),[e.memoizedState,n]}function Li(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=tn.updateQueue,e===null?(e={lastEffect:null,stores:null},tn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Tu(){return zn().memoizedState}function va(n,e,t,i){var a=ne();tn.flags|=n,a.memoizedState=Li(1|e,t,void 0,i===void 0?null:i)}function rr(n,e,t,i){var a=zn();i=i===void 0?null:i;var r=void 0;if(un!==null){var c=un.memoizedState;if(r=c.destroy,i!==null&&Ic(i,c.deps)){a.memoizedState=Li(e,t,r,i);return}}tn.flags|=n,a.memoizedState=Li(1|e,t,r,i)}function Yo(n,e){return va(8390656,8,n,e)}function qc(n,e){return rr(2048,8,n,e)}function ju(n,e){return rr(4,2,n,e)}function Cu(n,e){return rr(4,4,n,e)}function Su(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function wu(n,e,t){return t=t!=null?t.concat([n]):null,rr(4,4,Su.bind(null,e,n),t)}function Oc(){}function Mu(n,e){var t=zn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ic(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Vu(n,e){var t=zn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ic(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Eu(n,e,t){return it&21?(Xn(t,e)||(t=Dh(),tn.lanes|=t,at|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Mn=!0),n.memoizedState=t)}function Hm(n,e){var t=U;U=t!==0&&4>t?t:4,n(!0);var i=Kr.transition;Kr.transition={};try{n(!1),e()}finally{U=t,Kr.transition=i}}function Bu(){return zn().memoizedState}function Im(n,e,t){var i=Re(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Lu(n))Pu(e,t);else if(t=du(n,e,t,i),t!==null){var a=jn();Gn(t,n,i,a),Ru(t,e,i)}}function Wm(n,e,t){var i=Re(n),a={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Lu(n))Pu(e,a);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var c=e.lastRenderedState,o=r(c,t);if(a.hasEagerState=!0,a.eagerState=o,Xn(o,c)){var s=e.interleaved;s===null?(a.next=a,_c(e)):(a.next=s.next,s.next=a),e.interleaved=a;return}}catch{}finally{}t=du(n,e,a,i),t!==null&&(a=jn(),Gn(t,n,i,a),Ru(t,e,i))}}function Lu(n){var e=n.alternate;return n===tn||e!==null&&e===tn}function Pu(n,e){gi=Ia=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Ru(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,bc(n,t)}}var Wa={readContext:Wn,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},zm={readContext:Wn,useCallback:function(n,e){return ne().memoizedState=[n,e===void 0?null:e],n},useContext:Wn,useEffect:Yo,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,va(4194308,4,Su.bind(null,e,n),t)},useLayoutEffect:function(n,e){return va(4194308,4,n,e)},useInsertionEffect:function(n,e){return va(4,2,n,e)},useMemo:function(n,e){var t=ne();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ne();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Im.bind(null,tn,n),[i.memoizedState,n]},useRef:function(n){var e=ne();return n={current:n},e.memoizedState=n},useState:Jo,useDebugValue:Oc,useDeferredValue:function(n){return ne().memoizedState=n},useTransition:function(){var n=Jo(!1),e=n[0];return n=Hm.bind(null,n[1]),ne().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=tn,a=ne();if(Z){if(t===void 0)throw Error(P(407));t=t()}else{if(t=e(),mn===null)throw Error(P(349));it&30||xu(i,e,t)}a.memoizedState=t;var r={value:t,getSnapshot:e};return a.queue=r,Yo(Nu.bind(null,i,r,n),[n]),i.flags|=2048,Li(9,yu.bind(null,i,r,t,e),void 0,null),t},useId:function(){var n=ne(),e=mn.identifierPrefix;if(Z){var t=oe,i=ce;t=(i&~(1<<32-Qn(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ei++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Km++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},qm={readContext:Wn,useCallback:Mu,useContext:Wn,useEffect:qc,useImperativeHandle:wu,useInsertionEffect:ju,useLayoutEffect:Cu,useMemo:Vu,useReducer:Hr,useRef:Tu,useState:function(){return Hr(Bi)},useDebugValue:Oc,useDeferredValue:function(n){var e=zn();return Eu(e,un.memoizedState,n)},useTransition:function(){var n=Hr(Bi)[0],e=zn().memoizedState;return[n,e]},useMutableSource:fu,useSyncExternalStore:vu,useId:Bu,unstable_isNewReconciler:!1},Om={readContext:Wn,useCallback:Mu,useContext:Wn,useEffect:qc,useImperativeHandle:wu,useInsertionEffect:ju,useLayoutEffect:Cu,useMemo:Vu,useReducer:Ir,useRef:Tu,useState:function(){return Ir(Bi)},useDebugValue:Oc,useDeferredValue:function(n){var e=zn();return un===null?e.memoizedState=n:Eu(e,un.memoizedState,n)},useTransition:function(){var n=Ir(Bi)[0],e=zn().memoizedState;return[n,e]},useMutableSource:fu,useSyncExternalStore:vu,useId:Bu,unstable_isNewReconciler:!1};function On(n,e){if(n&&n.defaultProps){e=rn({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function _l(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:rn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var lr={isMounted:function(n){return(n=n._reactInternals)?ot(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=jn(),a=Re(n),r=se(i,a);r.payload=e,t!=null&&(r.callback=t),e=Le(n,r,a),e!==null&&(Gn(e,n,a,i),pa(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=jn(),a=Re(n),r=se(i,a);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=Le(n,r,a),e!==null&&(Gn(e,n,a,i),pa(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=jn(),i=Re(n),a=se(t,i);a.tag=2,e!=null&&(a.callback=e),e=Le(n,a,i),e!==null&&(Gn(e,n,i,t),pa(e,n,i))}};function Zo(n,e,t,i,a,r,c){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,r,c):e.prototype&&e.prototype.isPureReactComponent?!ji(t,i)||!ji(a,r):!0}function Du(n,e,t){var i=!1,a=$e,r=e.contextType;return typeof r=="object"&&r!==null?r=Wn(r):(a=En(e)?et:kn.current,i=e.contextTypes,r=(i=i!=null)?Et(n,a):$e),e=new e(t,r),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=lr,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=a,n.__reactInternalMemoizedMaskedChildContext=r),e}function ns(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&lr.enqueueReplaceState(e,e.state,null)}function Al(n,e,t,i){var a=n.stateNode;a.props=t,a.state=n.memoizedState,a.refs={},Ac(n);var r=e.contextType;typeof r=="object"&&r!==null?a.context=Wn(r):(r=En(e)?et:kn.current,a.context=Et(n,r)),a.state=n.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(_l(n,e,r,t),a.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(e=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),e!==a.state&&lr.enqueueReplaceState(a,a.state,null),Ka(n,t,a,i),a.state=n.memoizedState),typeof a.componentDidMount=="function"&&(n.flags|=4194308)}function Rt(n,e){try{var t="",i=e;do t+=yd(i),i=i.return;while(i);var a=t}catch(r){a=`
Error generating stack: `+r.message+`
`+r.stack}return{value:n,source:e,stack:a,digest:null}}function Wr(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function $l(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Um=typeof WeakMap=="function"?WeakMap:Map;function _u(n,e,t){t=se(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){qa||(qa=!0,Ql=i),$l(n,e)},t}function Au(n,e,t){t=se(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var a=e.value;t.payload=function(){return i(a)},t.callback=function(){$l(n,e)}}var r=n.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){$l(n,e),typeof i!="function"&&(Pe===null?Pe=new Set([this]):Pe.add(this));var c=e.stack;this.componentDidCatch(e.value,{componentStack:c!==null?c:""})}),t}function es(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Um;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(t)||(a.add(t),n=lp.bind(null,n,e,t),e.then(n,n))}function ts(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function is(n,e,t,i,a){return n.mode&1?(n.flags|=65536,n.lanes=a,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=se(-1,1),e.tag=2,Le(t,e,1))),t.lanes|=1),n)}var Fm=pe.ReactCurrentOwner,Mn=!1;function Tn(n,e,t,i){e.child=n===null?gu(e,null,t,i):Lt(e,n.child,t,i)}function as(n,e,t,i,a){t=t.render;var r=e.ref;return wt(e,a),i=Wc(n,e,t,i,r,a),t=zc(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,de(n,e,a)):(Z&&t&&Ec(e),e.flags|=1,Tn(n,e,i,a),e.child)}function rs(n,e,t,i,a){if(n===null){var r=t.type;return typeof r=="function"&&!Zc(r)&&r.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=r,$u(n,e,r,i,a)):(n=ka(t.type,null,i,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!(n.lanes&a)){var c=r.memoizedProps;if(t=t.compare,t=t!==null?t:ji,t(c,i)&&n.ref===e.ref)return de(n,e,a)}return e.flags|=1,n=De(r,i),n.ref=e.ref,n.return=e,e.child=n}function $u(n,e,t,i,a){if(n!==null){var r=n.memoizedProps;if(ji(r,i)&&n.ref===e.ref)if(Mn=!1,e.pendingProps=i=r,(n.lanes&a)!==0)n.flags&131072&&(Mn=!0);else return e.lanes=n.lanes,de(n,e,a)}return Kl(n,e,t,i,a)}function Ku(n,e,t){var i=e.pendingProps,a=i.children,r=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(bt,Ln),Ln|=t;else{if(!(t&1073741824))return n=r!==null?r.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,F(bt,Ln),Ln|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:t,F(bt,Ln),Ln|=i}else r!==null?(i=r.baseLanes|t,e.memoizedState=null):i=t,F(bt,Ln),Ln|=i;return Tn(n,e,a,t),e.child}function Hu(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Kl(n,e,t,i,a){var r=En(t)?et:kn.current;return r=Et(e,r),wt(e,a),t=Wc(n,e,t,i,r,a),i=zc(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,de(n,e,a)):(Z&&i&&Ec(e),e.flags|=1,Tn(n,e,t,a),e.child)}function ls(n,e,t,i,a){if(En(t)){var r=!0;Ra(e)}else r=!1;if(wt(e,a),e.stateNode===null)xa(n,e),Du(e,t,i),Al(e,t,i,a),i=!0;else if(n===null){var c=e.stateNode,o=e.memoizedProps;c.props=o;var s=c.context,h=t.contextType;typeof h=="object"&&h!==null?h=Wn(h):(h=En(t)?et:kn.current,h=Et(e,h));var f=t.getDerivedStateFromProps,u=typeof f=="function"||typeof c.getSnapshotBeforeUpdate=="function";u||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(o!==i||s!==h)&&ns(e,c,i,h),be=!1;var d=e.memoizedState;c.state=d,Ka(e,i,c,a),s=e.memoizedState,o!==i||d!==s||Vn.current||be?(typeof f=="function"&&(_l(e,t,f,i),s=e.memoizedState),(o=be||Zo(e,t,o,i,d,s,h))?(u||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=s),c.props=i,c.state=s,c.context=h,i=o):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{c=e.stateNode,mu(n,e),o=e.memoizedProps,h=e.type===e.elementType?o:On(e.type,o),c.props=h,u=e.pendingProps,d=c.context,s=t.contextType,typeof s=="object"&&s!==null?s=Wn(s):(s=En(t)?et:kn.current,s=Et(e,s));var N=t.getDerivedStateFromProps;(f=typeof N=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(o!==u||d!==s)&&ns(e,c,i,s),be=!1,d=e.memoizedState,c.state=d,Ka(e,i,c,a);var v=e.memoizedState;o!==u||d!==v||Vn.current||be?(typeof N=="function"&&(_l(e,t,N,i),v=e.memoizedState),(h=be||Zo(e,t,h,i,d,v,s)||!1)?(f||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(i,v,s),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(i,v,s)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),c.props=i,c.state=v,c.context=s,i=h):(typeof c.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Hl(n,e,t,i,r,a)}function Hl(n,e,t,i,a,r){Hu(n,e);var c=(e.flags&128)!==0;if(!i&&!c)return a&&Oo(e,t,!1),de(n,e,r);i=e.stateNode,Fm.current=e;var o=c&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&c?(e.child=Lt(e,n.child,null,r),e.child=Lt(e,null,o,r)):Tn(n,e,o,r),e.memoizedState=i.state,a&&Oo(e,t,!0),e.child}function Iu(n){var e=n.stateNode;e.pendingContext?qo(n,e.pendingContext,e.pendingContext!==e.context):e.context&&qo(n,e.context,!1),$c(n,e.containerInfo)}function cs(n,e,t,i,a){return Bt(),Lc(a),e.flags|=256,Tn(n,e,t,i),e.child}var Il={dehydrated:null,treeContext:null,retryLane:0};function Wl(n){return{baseLanes:n,cachePool:null,transitions:null}}function Wu(n,e,t){var i=e.pendingProps,a=nn.current,r=!1,c=(e.flags&128)!==0,o;if((o=c)||(o=n!==null&&n.memoizedState===null?!1:(a&2)!==0),o?(r=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(a|=1),F(nn,a&1),n===null)return Rl(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(c=i.children,n=i.fallback,r?(i=e.mode,r=e.child,c={mode:"hidden",children:c},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=c):r=sr(c,i,0,null),n=Je(n,i,t,null),r.return=e,n.return=e,r.sibling=n,e.child=r,e.child.memoizedState=Wl(t),e.memoizedState=Il,n):Uc(e,c));if(a=n.memoizedState,a!==null&&(o=a.dehydrated,o!==null))return Qm(n,e,c,i,o,a,t);if(r){r=i.fallback,c=e.mode,a=n.child,o=a.sibling;var s={mode:"hidden",children:i.children};return!(c&1)&&e.child!==a?(i=e.child,i.childLanes=0,i.pendingProps=s,e.deletions=null):(i=De(a,s),i.subtreeFlags=a.subtreeFlags&14680064),o!==null?r=De(o,r):(r=Je(r,c,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,c=n.child.memoizedState,c=c===null?Wl(t):{baseLanes:c.baseLanes|t,cachePool:null,transitions:c.transitions},r.memoizedState=c,r.childLanes=n.childLanes&~t,e.memoizedState=Il,i}return r=n.child,n=r.sibling,i=De(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Uc(n,e){return e=sr({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ea(n,e,t,i){return i!==null&&Lc(i),Lt(e,n.child,null,t),n=Uc(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Qm(n,e,t,i,a,r,c){if(t)return e.flags&256?(e.flags&=-257,i=Wr(Error(P(422))),ea(n,e,c,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(r=i.fallback,a=e.mode,i=sr({mode:"visible",children:i.children},a,0,null),r=Je(r,a,c,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&Lt(e,n.child,null,c),e.child.memoizedState=Wl(c),e.memoizedState=Il,r);if(!(e.mode&1))return ea(n,e,c,null);if(a.data==="$!"){if(i=a.nextSibling&&a.nextSibling.dataset,i)var o=i.dgst;return i=o,r=Error(P(419)),i=Wr(r,i,void 0),ea(n,e,c,i)}if(o=(c&n.childLanes)!==0,Mn||o){if(i=mn,i!==null){switch(c&-c){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(i.suspendedLanes|c)?0:a,a!==0&&a!==r.retryLane&&(r.retryLane=a,ge(n,a),Gn(i,n,a,-1))}return Yc(),i=Wr(Error(P(421))),ea(n,e,c,i)}return a.data==="$?"?(e.flags|=128,e.child=n.child,e=cp.bind(null,n),a._reactRetry=e,null):(n=r.treeContext,Pn=Be(a.nextSibling),Rn=e,Z=!0,Fn=null,n!==null&&($n[Kn++]=ce,$n[Kn++]=oe,$n[Kn++]=tt,ce=n.id,oe=n.overflow,tt=e),e=Uc(e,i.children),e.flags|=4096,e)}function os(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Dl(n.return,e,t)}function zr(n,e,t,i,a){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=a)}function zu(n,e,t){var i=e.pendingProps,a=i.revealOrder,r=i.tail;if(Tn(n,e,i.children,t),i=nn.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&os(n,t,e);else if(n.tag===19)os(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(F(nn,i),!(e.mode&1))e.memoizedState=null;else switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&Ha(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),zr(e,!1,a,t,r);break;case"backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&Ha(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}zr(e,!0,t,null,r);break;case"together":zr(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function xa(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function de(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),at|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(P(153));if(e.child!==null){for(n=e.child,t=De(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=De(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Gm(n,e,t){switch(e.tag){case 3:Iu(e),Bt();break;case 5:pu(e);break;case 1:En(e.type)&&Ra(e);break;case 4:$c(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,a=e.memoizedProps.value;F(Aa,i._currentValue),i._currentValue=a;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(F(nn,nn.current&1),e.flags|=128,null):t&e.child.childLanes?Wu(n,e,t):(F(nn,nn.current&1),n=de(n,e,t),n!==null?n.sibling:null);F(nn,nn.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return zu(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),F(nn,nn.current),i)break;return null;case 22:case 23:return e.lanes=0,Ku(n,e,t)}return de(n,e,t)}var qu,zl,Ou,Uu;qu=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};zl=function(){};Ou=function(n,e,t,i){var a=n.memoizedProps;if(a!==i){n=e.stateNode,Ge(ie.current);var r=null;switch(t){case"input":a=ul(n,a),i=ul(n,i),r=[];break;case"select":a=rn({},a,{value:void 0}),i=rn({},i,{value:void 0}),r=[];break;case"textarea":a=ml(n,a),i=ml(n,i),r=[];break;default:typeof a.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=La)}fl(t,i);var c;t=null;for(h in a)if(!i.hasOwnProperty(h)&&a.hasOwnProperty(h)&&a[h]!=null)if(h==="style"){var o=a[h];for(c in o)o.hasOwnProperty(c)&&(t||(t={}),t[c]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(vi.hasOwnProperty(h)?r||(r=[]):(r=r||[]).push(h,null));for(h in i){var s=i[h];if(o=a!=null?a[h]:void 0,i.hasOwnProperty(h)&&s!==o&&(s!=null||o!=null))if(h==="style")if(o){for(c in o)!o.hasOwnProperty(c)||s&&s.hasOwnProperty(c)||(t||(t={}),t[c]="");for(c in s)s.hasOwnProperty(c)&&o[c]!==s[c]&&(t||(t={}),t[c]=s[c])}else t||(r||(r=[]),r.push(h,t)),t=s;else h==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,o=o?o.__html:void 0,s!=null&&o!==s&&(r=r||[]).push(h,s)):h==="children"?typeof s!="string"&&typeof s!="number"||(r=r||[]).push(h,""+s):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(vi.hasOwnProperty(h)?(s!=null&&h==="onScroll"&&Q("scroll",n),r||o===s||(r=[])):(r=r||[]).push(h,s))}t&&(r=r||[]).push("style",t);var h=r;(e.updateQueue=h)&&(e.flags|=4)}};Uu=function(n,e,t,i){t!==i&&(e.flags|=4)};function Gt(n,e){if(!Z)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags&14680064,i|=a.flags&14680064,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Xm(n,e,t){var i=e.pendingProps;switch(Bc(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return En(e.type)&&Pa(),yn(e),null;case 3:return i=e.stateNode,Pt(),X(Vn),X(kn),Hc(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Zi(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Fn!==null&&(Jl(Fn),Fn=null))),zl(n,e),yn(e),null;case 5:Kc(e);var a=Ge(Vi.current);if(t=e.type,n!==null&&e.stateNode!=null)Ou(n,e,t,i,a),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(P(166));return yn(e),null}if(n=Ge(ie.current),Zi(e)){i=e.stateNode,t=e.type;var r=e.memoizedProps;switch(i[ee]=e,i[wi]=r,n=(e.mode&1)!==0,t){case"dialog":Q("cancel",i),Q("close",i);break;case"iframe":case"object":case"embed":Q("load",i);break;case"video":case"audio":for(a=0;a<ai.length;a++)Q(ai[a],i);break;case"source":Q("error",i);break;case"img":case"image":case"link":Q("error",i),Q("load",i);break;case"details":Q("toggle",i);break;case"input":vo(i,r),Q("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},Q("invalid",i);break;case"textarea":yo(i,r),Q("invalid",i)}fl(t,r),a=null;for(var c in r)if(r.hasOwnProperty(c)){var o=r[c];c==="children"?typeof o=="string"?i.textContent!==o&&(r.suppressHydrationWarning!==!0&&Yi(i.textContent,o,n),a=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(r.suppressHydrationWarning!==!0&&Yi(i.textContent,o,n),a=["children",""+o]):vi.hasOwnProperty(c)&&o!=null&&c==="onScroll"&&Q("scroll",i)}switch(t){case"input":qi(i),xo(i,r,!0);break;case"textarea":qi(i),No(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=La)}i=a,e.updateQueue=i,i!==null&&(e.flags|=4)}else{c=a.nodeType===9?a:a.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Nh(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=c.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=c.createElement(t,{is:i.is}):(n=c.createElement(t),t==="select"&&(c=n,i.multiple?c.multiple=!0:i.size&&(c.size=i.size))):n=c.createElementNS(n,t),n[ee]=e,n[wi]=i,qu(n,e,!1,!1),e.stateNode=n;n:{switch(c=vl(t,i),t){case"dialog":Q("cancel",n),Q("close",n),a=i;break;case"iframe":case"object":case"embed":Q("load",n),a=i;break;case"video":case"audio":for(a=0;a<ai.length;a++)Q(ai[a],n);a=i;break;case"source":Q("error",n),a=i;break;case"img":case"image":case"link":Q("error",n),Q("load",n),a=i;break;case"details":Q("toggle",n),a=i;break;case"input":vo(n,i),a=ul(n,i),Q("invalid",n);break;case"option":a=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},a=rn({},i,{value:void 0}),Q("invalid",n);break;case"textarea":yo(n,i),a=ml(n,i),Q("invalid",n);break;default:a=i}fl(t,a),o=a;for(r in o)if(o.hasOwnProperty(r)){var s=o[r];r==="style"?Th(n,s):r==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&kh(n,s)):r==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&xi(n,s):typeof s=="number"&&xi(n,""+s):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(vi.hasOwnProperty(r)?s!=null&&r==="onScroll"&&Q("scroll",n):s!=null&&fc(n,r,s,c))}switch(t){case"input":qi(n),xo(n,i,!1);break;case"textarea":qi(n),No(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Ae(i.value));break;case"select":n.multiple=!!i.multiple,r=i.value,r!=null?Tt(n,!!i.multiple,r,!1):i.defaultValue!=null&&Tt(n,!!i.multiple,i.defaultValue,!0);break;default:typeof a.onClick=="function"&&(n.onclick=La)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break n;case"img":i=!0;break n;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(n&&e.stateNode!=null)Uu(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(P(166));if(t=Ge(Vi.current),Ge(ie.current),Zi(e)){if(i=e.stateNode,t=e.memoizedProps,i[ee]=e,(r=i.nodeValue!==t)&&(n=Rn,n!==null))switch(n.tag){case 3:Yi(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Yi(i.nodeValue,t,(n.mode&1)!==0)}r&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ee]=e,e.stateNode=i}return yn(e),null;case 13:if(X(nn),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Z&&Pn!==null&&e.mode&1&&!(e.flags&128))hu(),Bt(),e.flags|=98560,r=!1;else if(r=Zi(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(P(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(P(317));r[ee]=e}else Bt(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),r=!1}else Fn!==null&&(Jl(Fn),Fn=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||nn.current&1?gn===0&&(gn=3):Yc())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Pt(),zl(n,e),n===null&&Ci(e.stateNode.containerInfo),yn(e),null;case 10:return Dc(e.type._context),yn(e),null;case 17:return En(e.type)&&Pa(),yn(e),null;case 19:if(X(nn),r=e.memoizedState,r===null)return yn(e),null;if(i=(e.flags&128)!==0,c=r.rendering,c===null)if(i)Gt(r,!1);else{if(gn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(c=Ha(n),c!==null){for(e.flags|=128,Gt(r,!1),i=c.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)r=t,n=i,r.flags&=14680066,c=r.alternate,c===null?(r.childLanes=0,r.lanes=n,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=c.childLanes,r.lanes=c.lanes,r.child=c.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=c.memoizedProps,r.memoizedState=c.memoizedState,r.updateQueue=c.updateQueue,r.type=c.type,n=c.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return F(nn,nn.current&1|2),e.child}n=n.sibling}r.tail!==null&&on()>Dt&&(e.flags|=128,i=!0,Gt(r,!1),e.lanes=4194304)}else{if(!i)if(n=Ha(c),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Gt(r,!0),r.tail===null&&r.tailMode==="hidden"&&!c.alternate&&!Z)return yn(e),null}else 2*on()-r.renderingStartTime>Dt&&t!==1073741824&&(e.flags|=128,i=!0,Gt(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=on(),e.sibling=null,t=nn.current,F(nn,i?t&1|2:t&1),e):(yn(e),null);case 22:case 23:return Jc(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ln&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(P(156,e.tag))}function Jm(n,e){switch(Bc(e),e.tag){case 1:return En(e.type)&&Pa(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Pt(),X(Vn),X(kn),Hc(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Kc(e),null;case 13:if(X(nn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(P(340));Bt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return X(nn),null;case 4:return Pt(),null;case 10:return Dc(e.type._context),null;case 22:case 23:return Jc(),null;case 24:return null;default:return null}}var ta=!1,Nn=!1,Ym=typeof WeakSet=="function"?WeakSet:Set,_=null;function kt(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){ln(n,e,i)}else t.current=null}function ql(n,e,t){try{t()}catch(i){ln(n,e,i)}}var ss=!1;function Zm(n,e){if(wl=Va,n=Jh(),Vc(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break n}var c=0,o=-1,s=-1,h=0,f=0,u=n,d=null;e:for(;;){for(var N;u!==t||a!==0&&u.nodeType!==3||(o=c+a),u!==r||i!==0&&u.nodeType!==3||(s=c+i),u.nodeType===3&&(c+=u.nodeValue.length),(N=u.firstChild)!==null;)d=u,u=N;for(;;){if(u===n)break e;if(d===t&&++h===a&&(o=c),d===r&&++f===i&&(s=c),(N=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=N}t=o===-1||s===-1?null:{start:o,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ml={focusedElem:n,selectionRange:t},Va=!1,_=e;_!==null;)if(e=_,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,_=n;else for(;_!==null;){e=_;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,k=v.memoizedState,m=e.stateNode,g=m.getSnapshotBeforeUpdate(e.elementType===e.type?y:On(e.type,y),k);m.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P(163))}}catch(T){ln(e,e.return,T)}if(n=e.sibling,n!==null){n.return=e.return,_=n;break}_=e.return}return v=ss,ss=!1,v}function di(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var r=a.destroy;a.destroy=void 0,r!==void 0&&ql(e,t,r)}a=a.next}while(a!==i)}}function cr(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ol(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Fu(n){var e=n.alternate;e!==null&&(n.alternate=null,Fu(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ee],delete e[wi],delete e[Bl],delete e[Dm],delete e[_m])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Qu(n){return n.tag===5||n.tag===3||n.tag===4}function hs(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Qu(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ul(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=La));else if(i!==4&&(n=n.child,n!==null))for(Ul(n,e,t),n=n.sibling;n!==null;)Ul(n,e,t),n=n.sibling}function Fl(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Fl(n,e,t),n=n.sibling;n!==null;)Fl(n,e,t),n=n.sibling}var pn=null,Un=!1;function ye(n,e,t){for(t=t.child;t!==null;)Gu(n,e,t),t=t.sibling}function Gu(n,e,t){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Za,t)}catch{}switch(t.tag){case 5:Nn||kt(t,e);case 6:var i=pn,a=Un;pn=null,ye(n,e,t),pn=i,Un=a,pn!==null&&(Un?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Un?(n=pn,t=t.stateNode,n.nodeType===8?_r(n.parentNode,t):n.nodeType===1&&_r(n,t),bi(n)):_r(pn,t.stateNode));break;case 4:i=pn,a=Un,pn=t.stateNode.containerInfo,Un=!0,ye(n,e,t),pn=i,Un=a;break;case 0:case 11:case 14:case 15:if(!Nn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){a=i=i.next;do{var r=a,c=r.destroy;r=r.tag,c!==void 0&&(r&2||r&4)&&ql(t,e,c),a=a.next}while(a!==i)}ye(n,e,t);break;case 1:if(!Nn&&(kt(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){ln(t,e,o)}ye(n,e,t);break;case 21:ye(n,e,t);break;case 22:t.mode&1?(Nn=(i=Nn)||t.memoizedState!==null,ye(n,e,t),Nn=i):ye(n,e,t);break;default:ye(n,e,t)}}function us(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Ym),e.forEach(function(i){var a=op.bind(null,n,i);t.has(i)||(t.add(i),i.then(a,a))})}}function qn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];try{var r=n,c=e,o=c;n:for(;o!==null;){switch(o.tag){case 5:pn=o.stateNode,Un=!1;break n;case 3:pn=o.stateNode.containerInfo,Un=!0;break n;case 4:pn=o.stateNode.containerInfo,Un=!0;break n}o=o.return}if(pn===null)throw Error(P(160));Gu(r,c,a),pn=null,Un=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(h){ln(a,e,h)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Xu(e,n),e=e.sibling}function Xu(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(qn(e,n),Zn(n),i&4){try{di(3,n,n.return),cr(3,n)}catch(y){ln(n,n.return,y)}try{di(5,n,n.return)}catch(y){ln(n,n.return,y)}}break;case 1:qn(e,n),Zn(n),i&512&&t!==null&&kt(t,t.return);break;case 5:if(qn(e,n),Zn(n),i&512&&t!==null&&kt(t,t.return),n.flags&32){var a=n.stateNode;try{xi(a,"")}catch(y){ln(n,n.return,y)}}if(i&4&&(a=n.stateNode,a!=null)){var r=n.memoizedProps,c=t!==null?t.memoizedProps:r,o=n.type,s=n.updateQueue;if(n.updateQueue=null,s!==null)try{o==="input"&&r.type==="radio"&&r.name!=null&&xh(a,r),vl(o,c);var h=vl(o,r);for(c=0;c<s.length;c+=2){var f=s[c],u=s[c+1];f==="style"?Th(a,u):f==="dangerouslySetInnerHTML"?kh(a,u):f==="children"?xi(a,u):fc(a,f,u,h)}switch(o){case"input":gl(a,r);break;case"textarea":yh(a,r);break;case"select":var d=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!r.multiple;var N=r.value;N!=null?Tt(a,!!r.multiple,N,!1):d!==!!r.multiple&&(r.defaultValue!=null?Tt(a,!!r.multiple,r.defaultValue,!0):Tt(a,!!r.multiple,r.multiple?[]:"",!1))}a[wi]=r}catch(y){ln(n,n.return,y)}}break;case 6:if(qn(e,n),Zn(n),i&4){if(n.stateNode===null)throw Error(P(162));a=n.stateNode,r=n.memoizedProps;try{a.nodeValue=r}catch(y){ln(n,n.return,y)}}break;case 3:if(qn(e,n),Zn(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{bi(e.containerInfo)}catch(y){ln(n,n.return,y)}break;case 4:qn(e,n),Zn(n);break;case 13:qn(e,n),Zn(n),a=n.child,a.flags&8192&&(r=a.memoizedState!==null,a.stateNode.isHidden=r,!r||a.alternate!==null&&a.alternate.memoizedState!==null||(Gc=on())),i&4&&us(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(Nn=(h=Nn)||f,qn(e,n),Nn=h):qn(e,n),Zn(n),i&8192){if(h=n.memoizedState!==null,(n.stateNode.isHidden=h)&&!f&&n.mode&1)for(_=n,f=n.child;f!==null;){for(u=_=f;_!==null;){switch(d=_,N=d.child,d.tag){case 0:case 11:case 14:case 15:di(4,d,d.return);break;case 1:kt(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){ln(i,t,y)}}break;case 5:kt(d,d.return);break;case 22:if(d.memoizedState!==null){ds(u);continue}}N!==null?(N.return=d,_=N):ds(u)}f=f.sibling}n:for(f=null,u=n;;){if(u.tag===5){if(f===null){f=u;try{a=u.stateNode,h?(r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(o=u.stateNode,s=u.memoizedProps.style,c=s!=null&&s.hasOwnProperty("display")?s.display:null,o.style.display=bh("display",c))}catch(y){ln(n,n.return,y)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=h?"":u.memoizedProps}catch(y){ln(n,n.return,y)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===n)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break n;for(;u.sibling===null;){if(u.return===null||u.return===n)break n;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:qn(e,n),Zn(n),i&4&&us(n);break;case 21:break;default:qn(e,n),Zn(n)}}function Zn(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(Qu(t)){var i=t;break n}t=t.return}throw Error(P(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(xi(a,""),i.flags&=-33);var r=hs(n);Fl(n,r,a);break;case 3:case 4:var c=i.stateNode.containerInfo,o=hs(n);Ul(n,o,c);break;default:throw Error(P(161))}}catch(s){ln(n,n.return,s)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function np(n,e,t){_=n,Ju(n)}function Ju(n,e,t){for(var i=(n.mode&1)!==0;_!==null;){var a=_,r=a.child;if(a.tag===22&&i){var c=a.memoizedState!==null||ta;if(!c){var o=a.alternate,s=o!==null&&o.memoizedState!==null||Nn;o=ta;var h=Nn;if(ta=c,(Nn=s)&&!h)for(_=a;_!==null;)c=_,s=c.child,c.tag===22&&c.memoizedState!==null?ms(a):s!==null?(s.return=c,_=s):ms(a);for(;r!==null;)_=r,Ju(r),r=r.sibling;_=a,ta=o,Nn=h}gs(n)}else a.subtreeFlags&8772&&r!==null?(r.return=a,_=r):gs(n)}}function gs(n){for(;_!==null;){var e=_;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Nn||cr(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Nn)if(t===null)i.componentDidMount();else{var a=e.elementType===e.type?t.memoizedProps:On(e.type,t.memoizedProps);i.componentDidUpdate(a,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&Xo(e,r,i);break;case 3:var c=e.updateQueue;if(c!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Xo(e,c,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var s=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var h=e.alternate;if(h!==null){var f=h.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&bi(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P(163))}Nn||e.flags&512&&Ol(e)}catch(d){ln(e,e.return,d)}}if(e===n){_=null;break}if(t=e.sibling,t!==null){t.return=e.return,_=t;break}_=e.return}}function ds(n){for(;_!==null;){var e=_;if(e===n){_=null;break}var t=e.sibling;if(t!==null){t.return=e.return,_=t;break}_=e.return}}function ms(n){for(;_!==null;){var e=_;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{cr(4,e)}catch(s){ln(e,t,s)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var a=e.return;try{i.componentDidMount()}catch(s){ln(e,a,s)}}var r=e.return;try{Ol(e)}catch(s){ln(e,r,s)}break;case 5:var c=e.return;try{Ol(e)}catch(s){ln(e,c,s)}}}catch(s){ln(e,e.return,s)}if(e===n){_=null;break}var o=e.sibling;if(o!==null){o.return=e.return,_=o;break}_=e.return}}var ep=Math.ceil,za=pe.ReactCurrentDispatcher,Fc=pe.ReactCurrentOwner,In=pe.ReactCurrentBatchConfig,z=0,mn=null,hn=null,fn=0,Ln=0,bt=He(0),gn=0,Pi=null,at=0,or=0,Qc=0,mi=null,wn=null,Gc=0,Dt=1/0,re=null,qa=!1,Ql=null,Pe=null,ia=!1,Se=null,Oa=0,pi=0,Gl=null,ya=-1,Na=0;function jn(){return z&6?on():ya!==-1?ya:ya=on()}function Re(n){return n.mode&1?z&2&&fn!==0?fn&-fn:$m.transition!==null?(Na===0&&(Na=Dh()),Na):(n=U,n!==0||(n=window.event,n=n===void 0?16:Wh(n.type)),n):1}function Gn(n,e,t,i){if(50<pi)throw pi=0,Gl=null,Error(P(185));Ai(n,t,i),(!(z&2)||n!==mn)&&(n===mn&&(!(z&2)&&(or|=t),gn===4&&je(n,fn)),Bn(n,i),t===1&&z===0&&!(e.mode&1)&&(Dt=on()+500,ar&&Ie()))}function Bn(n,e){var t=n.callbackNode;$d(n,e);var i=Ma(n,n===mn?fn:0);if(i===0)t!==null&&To(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&To(t),e===1)n.tag===0?Am(ps.bind(null,n)):cu(ps.bind(null,n)),Pm(function(){!(z&6)&&Ie()}),t=null;else{switch(_h(i)){case 1:t=kc;break;case 4:t=Ph;break;case 16:t=wa;break;case 536870912:t=Rh;break;default:t=wa}t=rg(t,Yu.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Yu(n,e){if(ya=-1,Na=0,z&6)throw Error(P(327));var t=n.callbackNode;if(Mt()&&n.callbackNode!==t)return null;var i=Ma(n,n===mn?fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Ua(n,i);else{e=i;var a=z;z|=2;var r=ng();(mn!==n||fn!==e)&&(re=null,Dt=on()+500,Xe(n,e));do try{ap();break}catch(o){Zu(n,o)}while(!0);Rc(),za.current=r,z=a,hn!==null?e=0:(mn=null,fn=0,e=gn)}if(e!==0){if(e===2&&(a=bl(n),a!==0&&(i=a,e=Xl(n,a))),e===1)throw t=Pi,Xe(n,0),je(n,i),Bn(n,on()),t;if(e===6)je(n,i);else{if(a=n.current.alternate,!(i&30)&&!tp(a)&&(e=Ua(n,i),e===2&&(r=bl(n),r!==0&&(i=r,e=Xl(n,r))),e===1))throw t=Pi,Xe(n,0),je(n,i),Bn(n,on()),t;switch(n.finishedWork=a,n.finishedLanes=i,e){case 0:case 1:throw Error(P(345));case 2:Ue(n,wn,re);break;case 3:if(je(n,i),(i&130023424)===i&&(e=Gc+500-on(),10<e)){if(Ma(n,0)!==0)break;if(a=n.suspendedLanes,(a&i)!==i){jn(),n.pingedLanes|=n.suspendedLanes&a;break}n.timeoutHandle=El(Ue.bind(null,n,wn,re),e);break}Ue(n,wn,re);break;case 4:if(je(n,i),(i&4194240)===i)break;for(e=n.eventTimes,a=-1;0<i;){var c=31-Qn(i);r=1<<c,c=e[c],c>a&&(a=c),i&=~r}if(i=a,i=on()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*ep(i/1960))-i,10<i){n.timeoutHandle=El(Ue.bind(null,n,wn,re),i);break}Ue(n,wn,re);break;case 5:Ue(n,wn,re);break;default:throw Error(P(329))}}}return Bn(n,on()),n.callbackNode===t?Yu.bind(null,n):null}function Xl(n,e){var t=mi;return n.current.memoizedState.isDehydrated&&(Xe(n,e).flags|=256),n=Ua(n,e),n!==2&&(e=wn,wn=t,e!==null&&Jl(e)),n}function Jl(n){wn===null?wn=n:wn.push.apply(wn,n)}function tp(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var a=t[i],r=a.getSnapshot;a=a.value;try{if(!Xn(r(),a))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function je(n,e){for(e&=~Qc,e&=~or,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Qn(e),i=1<<t;n[t]=-1,e&=~i}}function ps(n){if(z&6)throw Error(P(327));Mt();var e=Ma(n,0);if(!(e&1))return Bn(n,on()),null;var t=Ua(n,e);if(n.tag!==0&&t===2){var i=bl(n);i!==0&&(e=i,t=Xl(n,i))}if(t===1)throw t=Pi,Xe(n,0),je(n,e),Bn(n,on()),t;if(t===6)throw Error(P(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ue(n,wn,re),Bn(n,on()),null}function Xc(n,e){var t=z;z|=1;try{return n(e)}finally{z=t,z===0&&(Dt=on()+500,ar&&Ie())}}function rt(n){Se!==null&&Se.tag===0&&!(z&6)&&Mt();var e=z;z|=1;var t=In.transition,i=U;try{if(In.transition=null,U=1,n)return n()}finally{U=i,In.transition=t,z=e,!(z&6)&&Ie()}}function Jc(){Ln=bt.current,X(bt)}function Xe(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Lm(t)),hn!==null)for(t=hn.return;t!==null;){var i=t;switch(Bc(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Pa();break;case 3:Pt(),X(Vn),X(kn),Hc();break;case 5:Kc(i);break;case 4:Pt();break;case 13:X(nn);break;case 19:X(nn);break;case 10:Dc(i.type._context);break;case 22:case 23:Jc()}t=t.return}if(mn=n,hn=n=De(n.current,null),fn=Ln=e,gn=0,Pi=null,Qc=or=at=0,wn=mi=null,Qe!==null){for(e=0;e<Qe.length;e++)if(t=Qe[e],i=t.interleaved,i!==null){t.interleaved=null;var a=i.next,r=t.pending;if(r!==null){var c=r.next;r.next=a,i.next=c}t.pending=i}Qe=null}return n}function Zu(n,e){do{var t=hn;try{if(Rc(),fa.current=Wa,Ia){for(var i=tn.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}Ia=!1}if(it=0,dn=un=tn=null,gi=!1,Ei=0,Fc.current=null,t===null||t.return===null){gn=1,Pi=e,hn=null;break}n:{var r=n,c=t.return,o=t,s=e;if(e=fn,o.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var h=s,f=o,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var N=ts(c);if(N!==null){N.flags&=-257,is(N,c,o,r,e),N.mode&1&&es(r,h,e),e=N,s=h;var v=e.updateQueue;if(v===null){var y=new Set;y.add(s),e.updateQueue=y}else v.add(s);break n}else{if(!(e&1)){es(r,h,e),Yc();break n}s=Error(P(426))}}else if(Z&&o.mode&1){var k=ts(c);if(k!==null){!(k.flags&65536)&&(k.flags|=256),is(k,c,o,r,e),Lc(Rt(s,o));break n}}r=s=Rt(s,o),gn!==4&&(gn=2),mi===null?mi=[r]:mi.push(r),r=c;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var m=_u(r,s,e);Go(r,m);break n;case 1:o=s;var g=r.type,x=r.stateNode;if(!(r.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Pe===null||!Pe.has(x)))){r.flags|=65536,e&=-e,r.lanes|=e;var T=Au(r,o,e);Go(r,T);break n}}r=r.return}while(r!==null)}tg(t)}catch(S){e=S,hn===t&&t!==null&&(hn=t=t.return);continue}break}while(!0)}function ng(){var n=za.current;return za.current=Wa,n===null?Wa:n}function Yc(){(gn===0||gn===3||gn===2)&&(gn=4),mn===null||!(at&268435455)&&!(or&268435455)||je(mn,fn)}function Ua(n,e){var t=z;z|=2;var i=ng();(mn!==n||fn!==e)&&(re=null,Xe(n,e));do try{ip();break}catch(a){Zu(n,a)}while(!0);if(Rc(),z=t,za.current=i,hn!==null)throw Error(P(261));return mn=null,fn=0,gn}function ip(){for(;hn!==null;)eg(hn)}function ap(){for(;hn!==null&&!Vd();)eg(hn)}function eg(n){var e=ag(n.alternate,n,Ln);n.memoizedProps=n.pendingProps,e===null?tg(n):hn=e,Fc.current=null}function tg(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Jm(t,e),t!==null){t.flags&=32767,hn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{gn=6,hn=null;return}}else if(t=Xm(t,e,Ln),t!==null){hn=t;return}if(e=e.sibling,e!==null){hn=e;return}hn=e=n}while(e!==null);gn===0&&(gn=5)}function Ue(n,e,t){var i=U,a=In.transition;try{In.transition=null,U=1,rp(n,e,t,i)}finally{In.transition=a,U=i}return null}function rp(n,e,t,i){do Mt();while(Se!==null);if(z&6)throw Error(P(327));t=n.finishedWork;var a=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(P(177));n.callbackNode=null,n.callbackPriority=0;var r=t.lanes|t.childLanes;if(Kd(n,r),n===mn&&(hn=mn=null,fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||ia||(ia=!0,rg(wa,function(){return Mt(),null})),r=(t.flags&15990)!==0,t.subtreeFlags&15990||r){r=In.transition,In.transition=null;var c=U;U=1;var o=z;z|=4,Fc.current=null,Zm(n,t),Xu(t,n),Cm(Ml),Va=!!wl,Ml=wl=null,n.current=t,np(t),Ed(),z=o,U=c,In.transition=r}else n.current=t;if(ia&&(ia=!1,Se=n,Oa=a),r=n.pendingLanes,r===0&&(Pe=null),Pd(t.stateNode),Bn(n,on()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)a=e[t],i(a.value,{componentStack:a.stack,digest:a.digest});if(qa)throw qa=!1,n=Ql,Ql=null,n;return Oa&1&&n.tag!==0&&Mt(),r=n.pendingLanes,r&1?n===Gl?pi++:(pi=0,Gl=n):pi=0,Ie(),null}function Mt(){if(Se!==null){var n=_h(Oa),e=In.transition,t=U;try{if(In.transition=null,U=16>n?16:n,Se===null)var i=!1;else{if(n=Se,Se=null,Oa=0,z&6)throw Error(P(331));var a=z;for(z|=4,_=n.current;_!==null;){var r=_,c=r.child;if(_.flags&16){var o=r.deletions;if(o!==null){for(var s=0;s<o.length;s++){var h=o[s];for(_=h;_!==null;){var f=_;switch(f.tag){case 0:case 11:case 15:di(8,f,r)}var u=f.child;if(u!==null)u.return=f,_=u;else for(;_!==null;){f=_;var d=f.sibling,N=f.return;if(Fu(f),f===h){_=null;break}if(d!==null){d.return=N,_=d;break}_=N}}}var v=r.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var k=y.sibling;y.sibling=null,y=k}while(y!==null)}}_=r}}if(r.subtreeFlags&2064&&c!==null)c.return=r,_=c;else n:for(;_!==null;){if(r=_,r.flags&2048)switch(r.tag){case 0:case 11:case 15:di(9,r,r.return)}var m=r.sibling;if(m!==null){m.return=r.return,_=m;break n}_=r.return}}var g=n.current;for(_=g;_!==null;){c=_;var x=c.child;if(c.subtreeFlags&2064&&x!==null)x.return=c,_=x;else n:for(c=g;_!==null;){if(o=_,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:cr(9,o)}}catch(S){ln(o,o.return,S)}if(o===c){_=null;break n}var T=o.sibling;if(T!==null){T.return=o.return,_=T;break n}_=o.return}}if(z=a,Ie(),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Za,n)}catch{}i=!0}return i}finally{U=t,In.transition=e}}return!1}function fs(n,e,t){e=Rt(t,e),e=_u(n,e,1),n=Le(n,e,1),e=jn(),n!==null&&(Ai(n,1,e),Bn(n,e))}function ln(n,e,t){if(n.tag===3)fs(n,n,t);else for(;e!==null;){if(e.tag===3){fs(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Pe===null||!Pe.has(i))){n=Rt(t,n),n=Au(e,n,1),e=Le(e,n,1),n=jn(),e!==null&&(Ai(e,1,n),Bn(e,n));break}}e=e.return}}function lp(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=jn(),n.pingedLanes|=n.suspendedLanes&t,mn===n&&(fn&t)===t&&(gn===4||gn===3&&(fn&130023424)===fn&&500>on()-Gc?Xe(n,0):Qc|=t),Bn(n,e)}function ig(n,e){e===0&&(n.mode&1?(e=Fi,Fi<<=1,!(Fi&130023424)&&(Fi=4194304)):e=1);var t=jn();n=ge(n,e),n!==null&&(Ai(n,e,t),Bn(n,t))}function cp(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),ig(n,t)}function op(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(P(314))}i!==null&&i.delete(e),ig(n,t)}var ag;ag=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Vn.current)Mn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Mn=!1,Gm(n,e,t);Mn=!!(n.flags&131072)}else Mn=!1,Z&&e.flags&1048576&&ou(e,_a,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;xa(n,e),n=e.pendingProps;var a=Et(e,kn.current);wt(e,t),a=Wc(null,e,i,n,a,t);var r=zc();return e.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,En(i)?(r=!0,Ra(e)):r=!1,e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Ac(e),a.updater=lr,e.stateNode=a,a._reactInternals=e,Al(e,i,n,t),e=Hl(null,e,i,!0,r,t)):(e.tag=0,Z&&r&&Ec(e),Tn(null,e,a,t),e=e.child),e;case 16:i=e.elementType;n:{switch(xa(n,e),n=e.pendingProps,a=i._init,i=a(i._payload),e.type=i,a=e.tag=hp(i),n=On(i,n),a){case 0:e=Kl(null,e,i,n,t);break n;case 1:e=ls(null,e,i,n,t);break n;case 11:e=as(null,e,i,n,t);break n;case 14:e=rs(null,e,i,On(i.type,n),t);break n}throw Error(P(306,i,""))}return e;case 0:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:On(i,a),Kl(n,e,i,a,t);case 1:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:On(i,a),ls(n,e,i,a,t);case 3:n:{if(Iu(e),n===null)throw Error(P(387));i=e.pendingProps,r=e.memoizedState,a=r.element,mu(n,e),Ka(e,i,null,t);var c=e.memoizedState;if(i=c.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){a=Rt(Error(P(423)),e),e=cs(n,e,i,t,a);break n}else if(i!==a){a=Rt(Error(P(424)),e),e=cs(n,e,i,t,a);break n}else for(Pn=Be(e.stateNode.containerInfo.firstChild),Rn=e,Z=!0,Fn=null,t=gu(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Bt(),i===a){e=de(n,e,t);break n}Tn(n,e,i,t)}e=e.child}return e;case 5:return pu(e),n===null&&Rl(e),i=e.type,a=e.pendingProps,r=n!==null?n.memoizedProps:null,c=a.children,Vl(i,a)?c=null:r!==null&&Vl(i,r)&&(e.flags|=32),Hu(n,e),Tn(n,e,c,t),e.child;case 6:return n===null&&Rl(e),null;case 13:return Wu(n,e,t);case 4:return $c(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Lt(e,null,i,t):Tn(n,e,i,t),e.child;case 11:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:On(i,a),as(n,e,i,a,t);case 7:return Tn(n,e,e.pendingProps,t),e.child;case 8:return Tn(n,e,e.pendingProps.children,t),e.child;case 12:return Tn(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(i=e.type._context,a=e.pendingProps,r=e.memoizedProps,c=a.value,F(Aa,i._currentValue),i._currentValue=c,r!==null)if(Xn(r.value,c)){if(r.children===a.children&&!Vn.current){e=de(n,e,t);break n}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){c=r.child;for(var s=o.firstContext;s!==null;){if(s.context===i){if(r.tag===1){s=se(-1,t&-t),s.tag=2;var h=r.updateQueue;if(h!==null){h=h.shared;var f=h.pending;f===null?s.next=s:(s.next=f.next,f.next=s),h.pending=s}}r.lanes|=t,s=r.alternate,s!==null&&(s.lanes|=t),Dl(r.return,t,e),o.lanes|=t;break}s=s.next}}else if(r.tag===10)c=r.type===e.type?null:r.child;else if(r.tag===18){if(c=r.return,c===null)throw Error(P(341));c.lanes|=t,o=c.alternate,o!==null&&(o.lanes|=t),Dl(c,t,e),c=r.sibling}else c=r.child;if(c!==null)c.return=r;else for(c=r;c!==null;){if(c===e){c=null;break}if(r=c.sibling,r!==null){r.return=c.return,c=r;break}c=c.return}r=c}Tn(n,e,a.children,t),e=e.child}return e;case 9:return a=e.type,i=e.pendingProps.children,wt(e,t),a=Wn(a),i=i(a),e.flags|=1,Tn(n,e,i,t),e.child;case 14:return i=e.type,a=On(i,e.pendingProps),a=On(i.type,a),rs(n,e,i,a,t);case 15:return $u(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:On(i,a),xa(n,e),e.tag=1,En(i)?(n=!0,Ra(e)):n=!1,wt(e,t),Du(e,i,a),Al(e,i,a,t),Hl(null,e,i,!0,n,t);case 19:return zu(n,e,t);case 22:return Ku(n,e,t)}throw Error(P(156,e.tag))};function rg(n,e){return Lh(n,e)}function sp(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(n,e,t,i){return new sp(n,e,t,i)}function Zc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function hp(n){if(typeof n=="function")return Zc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===xc)return 11;if(n===yc)return 14}return 2}function De(n,e){var t=n.alternate;return t===null?(t=Hn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ka(n,e,t,i,a,r){var c=2;if(i=n,typeof n=="function")Zc(n)&&(c=1);else if(typeof n=="string")c=5;else n:switch(n){case gt:return Je(t.children,a,r,e);case vc:c=8,a|=8;break;case cl:return n=Hn(12,t,e,a|2),n.elementType=cl,n.lanes=r,n;case ol:return n=Hn(13,t,e,a),n.elementType=ol,n.lanes=r,n;case sl:return n=Hn(19,t,e,a),n.elementType=sl,n.lanes=r,n;case ph:return sr(t,a,r,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case dh:c=10;break n;case mh:c=9;break n;case xc:c=11;break n;case yc:c=14;break n;case ke:c=16,i=null;break n}throw Error(P(130,n==null?n:typeof n,""))}return e=Hn(c,t,e,a),e.elementType=n,e.type=i,e.lanes=r,e}function Je(n,e,t,i){return n=Hn(7,n,i,e),n.lanes=t,n}function sr(n,e,t,i){return n=Hn(22,n,i,e),n.elementType=ph,n.lanes=t,n.stateNode={isHidden:!1},n}function qr(n,e,t){return n=Hn(6,n,null,e),n.lanes=t,n}function Or(n,e,t){return e=Hn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function up(n,e,t,i,a){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Cr(0),this.expirationTimes=Cr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cr(0),this.identifierPrefix=i,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function no(n,e,t,i,a,r,c,o,s){return n=new up(n,e,t,o,s),e===1?(e=1,r===!0&&(e|=8)):e=0,r=Hn(3,null,null,e),n.current=r,r.stateNode=n,r.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ac(r),n}function gp(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ut,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function lg(n){if(!n)return $e;n=n._reactInternals;n:{if(ot(n)!==n||n.tag!==1)throw Error(P(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(En(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(P(171))}if(n.tag===1){var t=n.type;if(En(t))return lu(n,t,e)}return e}function cg(n,e,t,i,a,r,c,o,s){return n=no(t,i,!0,n,a,r,c,o,s),n.context=lg(null),t=n.current,i=jn(),a=Re(t),r=se(i,a),r.callback=e??null,Le(t,r,a),n.current.lanes=a,Ai(n,a,i),Bn(n,i),n}function hr(n,e,t,i){var a=e.current,r=jn(),c=Re(a);return t=lg(t),e.context===null?e.context=t:e.pendingContext=t,e=se(r,c),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Le(a,e,c),n!==null&&(Gn(n,a,c,r),pa(n,a,c)),c}function Fa(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function vs(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function eo(n,e){vs(n,e),(n=n.alternate)&&vs(n,e)}function dp(){return null}var og=typeof reportError=="function"?reportError:function(n){console.error(n)};function to(n){this._internalRoot=n}ur.prototype.render=to.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(P(409));hr(n,e,null,null)};ur.prototype.unmount=to.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;rt(function(){hr(null,n,null,null)}),e[ue]=null}};function ur(n){this._internalRoot=n}ur.prototype.unstable_scheduleHydration=function(n){if(n){var e=Kh();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Te.length&&e!==0&&e<Te[t].priority;t++);Te.splice(t,0,n),t===0&&Ih(n)}};function io(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gr(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function xs(){}function mp(n,e,t,i,a){if(a){if(typeof i=="function"){var r=i;i=function(){var h=Fa(c);r.call(h)}}var c=cg(e,i,n,0,null,!1,!1,"",xs);return n._reactRootContainer=c,n[ue]=c.current,Ci(n.nodeType===8?n.parentNode:n),rt(),c}for(;a=n.lastChild;)n.removeChild(a);if(typeof i=="function"){var o=i;i=function(){var h=Fa(s);o.call(h)}}var s=no(n,0,!1,null,null,!1,!1,"",xs);return n._reactRootContainer=s,n[ue]=s.current,Ci(n.nodeType===8?n.parentNode:n),rt(function(){hr(e,s,t,i)}),s}function dr(n,e,t,i,a){var r=t._reactRootContainer;if(r){var c=r;if(typeof a=="function"){var o=a;a=function(){var s=Fa(c);o.call(s)}}hr(e,c,n,a)}else c=mp(t,e,n,a,i);return Fa(c)}Ah=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ii(e.pendingLanes);t!==0&&(bc(e,t|1),Bn(e,on()),!(z&6)&&(Dt=on()+500,Ie()))}break;case 13:rt(function(){var i=ge(n,1);if(i!==null){var a=jn();Gn(i,n,1,a)}}),eo(n,1)}};Tc=function(n){if(n.tag===13){var e=ge(n,134217728);if(e!==null){var t=jn();Gn(e,n,134217728,t)}eo(n,134217728)}};$h=function(n){if(n.tag===13){var e=Re(n),t=ge(n,e);if(t!==null){var i=jn();Gn(t,n,e,i)}eo(n,e)}};Kh=function(){return U};Hh=function(n,e){var t=U;try{return U=n,e()}finally{U=t}};yl=function(n,e,t){switch(e){case"input":if(gl(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var a=ir(i);if(!a)throw Error(P(90));vh(i),gl(i,a)}}}break;case"textarea":yh(n,t);break;case"select":e=t.value,e!=null&&Tt(n,!!t.multiple,e,!1)}};Sh=Xc;wh=rt;var pp={usingClientEntryPoint:!1,Events:[Ki,ft,ir,jh,Ch,Xc]},Xt={findFiberByHostInstance:Fe,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fp={bundleType:Xt.bundleType,version:Xt.version,rendererPackageName:Xt.rendererPackageName,rendererConfig:Xt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pe.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Eh(n),n===null?null:n.stateNode},findFiberByHostInstance:Xt.findFiberByHostInstance||dp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var aa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!aa.isDisabled&&aa.supportsFiber)try{Za=aa.inject(fp),te=aa}catch{}}_n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pp;_n.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!io(e))throw Error(P(200));return gp(n,e,null,t)};_n.createRoot=function(n,e){if(!io(n))throw Error(P(299));var t=!1,i="",a=og;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=no(n,1,!1,null,null,t,!1,i,a),n[ue]=e.current,Ci(n.nodeType===8?n.parentNode:n),new to(e)};_n.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(P(188)):(n=Object.keys(n).join(","),Error(P(268,n)));return n=Eh(e),n=n===null?null:n.stateNode,n};_n.flushSync=function(n){return rt(n)};_n.hydrate=function(n,e,t){if(!gr(e))throw Error(P(200));return dr(null,n,e,!0,t)};_n.hydrateRoot=function(n,e,t){if(!io(n))throw Error(P(405));var i=t!=null&&t.hydratedSources||null,a=!1,r="",c=og;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),e=cg(e,null,n,1,t??null,a,!1,r,c),n[ue]=e.current,Ci(n),i)for(n=0;n<i.length;n++)t=i[n],a=t._getVersion,a=a(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,a]:e.mutableSourceEagerHydrationData.push(t,a);return new ur(e)};_n.render=function(n,e,t){if(!gr(e))throw Error(P(200));return dr(null,n,e,!1,t)};_n.unmountComponentAtNode=function(n){if(!gr(n))throw Error(P(40));return n._reactRootContainer?(rt(function(){dr(null,null,n,!1,function(){n._reactRootContainer=null,n[ue]=null})}),!0):!1};_n.unstable_batchedUpdates=Xc;_n.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!gr(t))throw Error(P(200));if(n==null||n._reactInternals===void 0)throw Error(P(38));return dr(n,e,t,!1,i)};_n.version="18.3.1-next-f1338f8080-20240426";function sg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sg)}catch(n){console.error(n)}}sg(),sh.exports=_n;var vp=sh.exports,hg,ys=vp;hg=ys.createRoot,ys.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ri(){return Ri=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Ri.apply(null,arguments)}var we;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})(we||(we={}));const Ns="popstate";function xp(n){n===void 0&&(n={});function e(i,a){let{pathname:r,search:c,hash:o}=i.location;return Yl("",{pathname:r,search:c,hash:o},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function t(i,a){return typeof a=="string"?a:Qa(a)}return Np(e,t,null,n)}function an(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function ug(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function yp(){return Math.random().toString(36).substr(2,8)}function ks(n,e){return{usr:n.state,key:n.key,idx:e}}function Yl(n,e,t,i){return t===void 0&&(t=null),Ri({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?Ht(e):e,{state:t,key:e&&e.key||i||yp()})}function Qa(n){let{pathname:e="/",search:t="",hash:i=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function Ht(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let i=n.indexOf("?");i>=0&&(e.search=n.substr(i),n=n.substr(0,i)),n&&(e.pathname=n)}return e}function Np(n,e,t,i){i===void 0&&(i={});let{window:a=document.defaultView,v5Compat:r=!1}=i,c=a.history,o=we.Pop,s=null,h=f();h==null&&(h=0,c.replaceState(Ri({},c.state,{idx:h}),""));function f(){return(c.state||{idx:null}).idx}function u(){o=we.Pop;let k=f(),m=k==null?null:k-h;h=k,s&&s({action:o,location:y.location,delta:m})}function d(k,m){o=we.Push;let g=Yl(y.location,k,m);h=f()+1;let x=ks(g,h),T=y.createHref(g);try{c.pushState(x,"",T)}catch(S){if(S instanceof DOMException&&S.name==="DataCloneError")throw S;a.location.assign(T)}r&&s&&s({action:o,location:y.location,delta:1})}function N(k,m){o=we.Replace;let g=Yl(y.location,k,m);h=f();let x=ks(g,h),T=y.createHref(g);c.replaceState(x,"",T),r&&s&&s({action:o,location:y.location,delta:0})}function v(k){let m=a.location.origin!=="null"?a.location.origin:a.location.href,g=typeof k=="string"?k:Qa(k);return g=g.replace(/ $/,"%20"),an(m,"No window.location.(origin|href) available to create URL for href: "+g),new URL(g,m)}let y={get action(){return o},get location(){return n(a,c)},listen(k){if(s)throw new Error("A history only accepts one active listener");return a.addEventListener(Ns,u),s=k,()=>{a.removeEventListener(Ns,u),s=null}},createHref(k){return e(a,k)},createURL:v,encodeLocation(k){let m=v(k);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:d,replace:N,go(k){return c.go(k)}};return y}var bs;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(bs||(bs={}));function kp(n,e,t){return t===void 0&&(t="/"),bp(n,e,t)}function bp(n,e,t,i){let a=typeof e=="string"?Ht(e):e,r=_t(a.pathname||"/",t);if(r==null)return null;let c=gg(n);Tp(c);let o=null,s=Rp(r);for(let h=0;o==null&&h<c.length;++h)o=Lp(c[h],s);return o}function gg(n,e,t,i){e===void 0&&(e=[]),t===void 0&&(t=[]),i===void 0&&(i="");let a=(r,c,o)=>{let s={relativePath:o===void 0?r.path||"":o,caseSensitive:r.caseSensitive===!0,childrenIndex:c,route:r};s.relativePath.startsWith("/")&&(an(s.relativePath.startsWith(i),'Absolute route path "'+s.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),s.relativePath=s.relativePath.slice(i.length));let h=_e([i,s.relativePath]),f=t.concat(s);r.children&&r.children.length>0&&(an(r.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+h+'".')),gg(r.children,e,f,h)),!(r.path==null&&!r.index)&&e.push({path:h,score:Ep(h,r.index),routesMeta:f})};return n.forEach((r,c)=>{var o;if(r.path===""||!((o=r.path)!=null&&o.includes("?")))a(r,c);else for(let s of dg(r.path))a(r,c,s)}),e}function dg(n){let e=n.split("/");if(e.length===0)return[];let[t,...i]=e,a=t.endsWith("?"),r=t.replace(/\?$/,"");if(i.length===0)return a?[r,""]:[r];let c=dg(i.join("/")),o=[];return o.push(...c.map(s=>s===""?r:[r,s].join("/"))),a&&o.push(...c),o.map(s=>n.startsWith("/")&&s===""?"/":s)}function Tp(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:Bp(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}const jp=/^:[\w-]+$/,Cp=3,Sp=2,wp=1,Mp=10,Vp=-2,Ts=n=>n==="*";function Ep(n,e){let t=n.split("/"),i=t.length;return t.some(Ts)&&(i+=Vp),e&&(i+=Sp),t.filter(a=>!Ts(a)).reduce((a,r)=>a+(jp.test(r)?Cp:r===""?wp:Mp),i)}function Bp(n,e){return n.length===e.length&&n.slice(0,-1).every((i,a)=>i===e[a])?n[n.length-1]-e[e.length-1]:0}function Lp(n,e,t){let{routesMeta:i}=n,a={},r="/",c=[];for(let o=0;o<i.length;++o){let s=i[o],h=o===i.length-1,f=r==="/"?e:e.slice(r.length)||"/",u=Zl({path:s.relativePath,caseSensitive:s.caseSensitive,end:h},f),d=s.route;if(!u)return null;Object.assign(a,u.params),c.push({params:a,pathname:_e([r,u.pathname]),pathnameBase:Ap(_e([r,u.pathnameBase])),route:d}),u.pathnameBase!=="/"&&(r=_e([r,u.pathnameBase]))}return c}function Zl(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,i]=Pp(n.path,n.caseSensitive,n.end),a=e.match(t);if(!a)return null;let r=a[0],c=r.replace(/(.)\/+$/,"$1"),o=a.slice(1);return{params:i.reduce((h,f,u)=>{let{paramName:d,isOptional:N}=f;if(d==="*"){let y=o[u]||"";c=r.slice(0,r.length-y.length).replace(/(.)\/+$/,"$1")}const v=o[u];return N&&!v?h[d]=void 0:h[d]=(v||"").replace(/%2F/g,"/"),h},{}),pathname:r,pathnameBase:c,pattern:n}}function Pp(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),ug(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let i=[],a="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,o,s)=>(i.push({paramName:o,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(i.push({paramName:"*"}),a+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?a+="\\/*$":n!==""&&n!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,e?void 0:"i"),i]}function Rp(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return ug(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function _t(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,i=n.charAt(t);return i&&i!=="/"?null:n.slice(t)||"/"}function Dp(n,e){e===void 0&&(e="/");let{pathname:t,search:i="",hash:a=""}=typeof n=="string"?Ht(n):n,r;return t?(t=mg(t),t.startsWith("/")?r=js(t.substring(1),"/"):r=js(t,e)):r=e,{pathname:r,search:$p(i),hash:Kp(a)}}function js(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(a=>{a===".."?t.length>1&&t.pop():a!=="."&&t.push(a)}),t.length>1?t.join("/"):"/"}function Ur(n,e,t,i){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function _p(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ao(n,e){let t=_p(n);return e?t.map((i,a)=>a===t.length-1?i.pathname:i.pathnameBase):t.map(i=>i.pathnameBase)}function ro(n,e,t,i){i===void 0&&(i=!1);let a;typeof n=="string"?a=Ht(n):(a=Ri({},n),an(!a.pathname||!a.pathname.includes("?"),Ur("?","pathname","search",a)),an(!a.pathname||!a.pathname.includes("#"),Ur("#","pathname","hash",a)),an(!a.search||!a.search.includes("#"),Ur("#","search","hash",a)));let r=n===""||a.pathname==="",c=r?"/":a.pathname,o;if(c==null)o=t;else{let u=e.length-1;if(!i&&c.startsWith("..")){let d=c.split("/");for(;d[0]==="..";)d.shift(),u-=1;a.pathname=d.join("/")}o=u>=0?e[u]:"/"}let s=Dp(a,o),h=c&&c!=="/"&&c.endsWith("/"),f=(r||c===".")&&t.endsWith("/");return!s.pathname.endsWith("/")&&(h||f)&&(s.pathname+="/"),s}const mg=n=>n.replace(/\/\/+/g,"/"),_e=n=>mg(n.join("/")),Ap=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),$p=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,Kp=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function Hp(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const pg=["post","put","patch","delete"];new Set(pg);const Ip=["get",...pg];new Set(Ip);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Di(){return Di=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Di.apply(null,arguments)}const mr=p.createContext(null),fg=p.createContext(null),fe=p.createContext(null),pr=p.createContext(null),ae=p.createContext({outlet:null,matches:[],isDataRoute:!1}),vg=p.createContext(null);function Wp(n,e){let{relative:t}=e===void 0?{}:e;It()||an(!1);let{basename:i,navigator:a}=p.useContext(fe),{hash:r,pathname:c,search:o}=fr(n,{relative:t}),s=c;return i!=="/"&&(s=c==="/"?i:_e([i,c])),a.createHref({pathname:s,search:o,hash:r})}function It(){return p.useContext(pr)!=null}function ve(){return It()||an(!1),p.useContext(pr).location}function xg(n){p.useContext(fe).static||p.useLayoutEffect(n)}function Wt(){let{isDataRoute:n}=p.useContext(ae);return n?i1():zp()}function zp(){It()||an(!1);let n=p.useContext(mr),{basename:e,future:t,navigator:i}=p.useContext(fe),{matches:a}=p.useContext(ae),{pathname:r}=ve(),c=JSON.stringify(ao(a,t.v7_relativeSplatPath)),o=p.useRef(!1);return xg(()=>{o.current=!0}),p.useCallback(function(h,f){if(f===void 0&&(f={}),!o.current)return;if(typeof h=="number"){i.go(h);return}let u=ro(h,JSON.parse(c),r,f.relative==="path");n==null&&e!=="/"&&(u.pathname=u.pathname==="/"?e:_e([e,u.pathname])),(f.replace?i.replace:i.push)(u,f.state,f)},[e,i,c,r,n])}const qp=p.createContext(null);function Op(n){let e=p.useContext(ae).outlet;return e&&p.createElement(qp.Provider,{value:n},e)}function Yn(){let{matches:n}=p.useContext(ae),e=n[n.length-1];return e?e.params:{}}function fr(n,e){let{relative:t}=e===void 0?{}:e,{future:i}=p.useContext(fe),{matches:a}=p.useContext(ae),{pathname:r}=ve(),c=JSON.stringify(ao(a,i.v7_relativeSplatPath));return p.useMemo(()=>ro(n,JSON.parse(c),r,t==="path"),[n,c,r,t])}function Up(n,e){return Fp(n,e)}function Fp(n,e,t,i){It()||an(!1);let{navigator:a}=p.useContext(fe),{matches:r}=p.useContext(ae),c=r[r.length-1],o=c?c.params:{};c&&c.pathname;let s=c?c.pathnameBase:"/";c&&c.route;let h=ve(),f;if(e){var u;let k=typeof e=="string"?Ht(e):e;s==="/"||(u=k.pathname)!=null&&u.startsWith(s)||an(!1),f=k}else f=h;let d=f.pathname||"/",N=d;if(s!=="/"){let k=s.replace(/^\//,"").split("/");N="/"+d.replace(/^\//,"").split("/").slice(k.length).join("/")}let v=kp(n,{pathname:N}),y=Yp(v&&v.map(k=>Object.assign({},k,{params:Object.assign({},o,k.params),pathname:_e([s,a.encodeLocation?a.encodeLocation(k.pathname).pathname:k.pathname]),pathnameBase:k.pathnameBase==="/"?s:_e([s,a.encodeLocation?a.encodeLocation(k.pathnameBase).pathname:k.pathnameBase])})),r,t,i);return e&&y?p.createElement(pr.Provider,{value:{location:Di({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:we.Pop}},y):y}function Qp(){let n=t1(),e=Hp(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return p.createElement(p.Fragment,null,p.createElement("h2",null,"Unexpected Application Error!"),p.createElement("h3",{style:{fontStyle:"italic"}},e),t?p.createElement("pre",{style:a},t):null,null)}const Gp=p.createElement(Qp,null);class Xp extends p.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?p.createElement(ae.Provider,{value:this.props.routeContext},p.createElement(vg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Jp(n){let{routeContext:e,match:t,children:i}=n,a=p.useContext(mr);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),p.createElement(ae.Provider,{value:e},i)}function Yp(n,e,t,i){var a;if(e===void 0&&(e=[]),t===void 0&&(t=null),i===void 0&&(i=null),n==null){var r;if(!t)return null;if(t.errors)n=t.matches;else if((r=i)!=null&&r.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let c=n,o=(a=t)==null?void 0:a.errors;if(o!=null){let f=c.findIndex(u=>u.route.id&&(o==null?void 0:o[u.route.id])!==void 0);f>=0||an(!1),c=c.slice(0,Math.min(c.length,f+1))}let s=!1,h=-1;if(t&&i&&i.v7_partialHydration)for(let f=0;f<c.length;f++){let u=c[f];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(h=f),u.route.id){let{loaderData:d,errors:N}=t,v=u.route.loader&&d[u.route.id]===void 0&&(!N||N[u.route.id]===void 0);if(u.route.lazy||v){s=!0,h>=0?c=c.slice(0,h+1):c=[c[0]];break}}}return c.reduceRight((f,u,d)=>{let N,v=!1,y=null,k=null;t&&(N=o&&u.route.id?o[u.route.id]:void 0,y=u.route.errorElement||Gp,s&&(h<0&&d===0?(a1("route-fallback"),v=!0,k=null):h===d&&(v=!0,k=u.route.hydrateFallbackElement||null)));let m=e.concat(c.slice(0,d+1)),g=()=>{let x;return N?x=y:v?x=k:u.route.Component?x=p.createElement(u.route.Component,null):u.route.element?x=u.route.element:x=f,p.createElement(Jp,{match:u,routeContext:{outlet:f,matches:m,isDataRoute:t!=null},children:x})};return t&&(u.route.ErrorBoundary||u.route.errorElement||d===0)?p.createElement(Xp,{location:t.location,revalidation:t.revalidation,component:y,error:N,children:g(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):g()},null)}var yg=function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n}(yg||{}),Ng=function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n}(Ng||{});function Zp(n){let e=p.useContext(mr);return e||an(!1),e}function n1(n){let e=p.useContext(fg);return e||an(!1),e}function e1(n){let e=p.useContext(ae);return e||an(!1),e}function kg(n){let e=e1(),t=e.matches[e.matches.length-1];return t.route.id||an(!1),t.route.id}function t1(){var n;let e=p.useContext(vg),t=n1(),i=kg();return e!==void 0?e:(n=t.errors)==null?void 0:n[i]}function i1(){let{router:n}=Zp(yg.UseNavigateStable),e=kg(Ng.UseNavigateStable),t=p.useRef(!1);return xg(()=>{t.current=!0}),p.useCallback(function(a,r){r===void 0&&(r={}),t.current&&(typeof a=="number"?n.navigate(a):n.navigate(a,Di({fromRouteId:e},r)))},[n,e])}const Cs={};function a1(n,e,t){Cs[n]||(Cs[n]=!0)}function r1(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function en(n){let{to:e,replace:t,state:i,relative:a}=n;It()||an(!1);let{future:r,static:c}=p.useContext(fe),{matches:o}=p.useContext(ae),{pathname:s}=ve(),h=Wt(),f=ro(e,ao(o,r.v7_relativeSplatPath),s,a==="path"),u=JSON.stringify(f);return p.useEffect(()=>h(JSON.parse(u),{replace:t,state:i,relative:a}),[h,u,a,t,i]),null}function l1(n){return Op(n.context)}function G(n){an(!1)}function c1(n){let{basename:e="/",children:t=null,location:i,navigationType:a=we.Pop,navigator:r,static:c=!1,future:o}=n;It()&&an(!1);let s=e.replace(/^\/*/,"/"),h=p.useMemo(()=>({basename:s,navigator:r,static:c,future:Di({v7_relativeSplatPath:!1},o)}),[s,o,r,c]);typeof i=="string"&&(i=Ht(i));let{pathname:f="/",search:u="",hash:d="",state:N=null,key:v="default"}=i,y=p.useMemo(()=>{let k=_t(f,s);return k==null?null:{location:{pathname:k,search:u,hash:d,state:N,key:v},navigationType:a}},[s,f,u,d,N,v,a]);return y==null?null:p.createElement(fe.Provider,{value:h},p.createElement(pr.Provider,{children:t,value:y}))}function o1(n){let{children:e,location:t}=n;return Up(nc(e),t)}new Promise(()=>{});function nc(n,e){e===void 0&&(e=[]);let t=[];return p.Children.forEach(n,(i,a)=>{if(!p.isValidElement(i))return;let r=[...e,a];if(i.type===p.Fragment){t.push.apply(t,nc(i.props.children,r));return}i.type!==G&&an(!1),!i.props.index||!i.props.children||an(!1);let c={id:i.props.id||r.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(c.children=nc(i.props.children,r)),t.push(c)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ga(){return Ga=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Ga.apply(null,arguments)}function bg(n,e){if(n==null)return{};var t={};for(var i in n)if({}.hasOwnProperty.call(n,i)){if(e.indexOf(i)!==-1)continue;t[i]=n[i]}return t}function s1(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function h1(n,e){return n.button===0&&(!e||e==="_self")&&!s1(n)}function ec(n){return n===void 0&&(n=""),new URLSearchParams(typeof n=="string"||Array.isArray(n)||n instanceof URLSearchParams?n:Object.keys(n).reduce((e,t)=>{let i=n[t];return e.concat(Array.isArray(i)?i.map(a=>[t,a]):[[t,i]])},[]))}function u1(n,e){let t=ec(n);return e&&e.forEach((i,a)=>{t.has(a)||e.getAll(a).forEach(r=>{t.append(a,r)})}),t}const g1=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],d1=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],m1="6";try{window.__reactRouterVersion=m1}catch{}const p1=p.createContext({isTransitioning:!1}),f1="startTransition",Ss=ld[f1];function v1(n){let{basename:e,children:t,future:i,window:a}=n,r=p.useRef();r.current==null&&(r.current=xp({window:a,v5Compat:!0}));let c=r.current,[o,s]=p.useState({action:c.action,location:c.location}),{v7_startTransition:h}=i||{},f=p.useCallback(u=>{h&&Ss?Ss(()=>s(u)):s(u)},[s,h]);return p.useLayoutEffect(()=>c.listen(f),[c,f]),p.useEffect(()=>r1(i),[i]),p.createElement(c1,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:c,future:i})}const x1=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",y1=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,H=p.forwardRef(function(e,t){let{onClick:i,relative:a,reloadDocument:r,replace:c,state:o,target:s,to:h,preventScrollReset:f,viewTransition:u}=e,d=bg(e,g1),{basename:N}=p.useContext(fe),v,y=!1;if(typeof h=="string"&&y1.test(h)&&(v=h,x1))try{let x=new URL(window.location.href),T=h.startsWith("//")?new URL(x.protocol+h):new URL(h),S=_t(T.pathname,N);T.origin===x.origin&&S!=null?h=S+T.search+T.hash:y=!0}catch{}let k=Wp(h,{relative:a}),m=k1(h,{replace:c,state:o,target:s,preventScrollReset:f,relative:a,viewTransition:u});function g(x){i&&i(x),x.defaultPrevented||m(x)}return p.createElement("a",Ga({},d,{href:v||k,onClick:y||r?i:g,ref:t,target:s}))}),tc=p.forwardRef(function(e,t){let{"aria-current":i="page",caseSensitive:a=!1,className:r="",end:c=!1,style:o,to:s,viewTransition:h,children:f}=e,u=bg(e,d1),d=fr(s,{relative:u.relative}),N=ve(),v=p.useContext(fg),{navigator:y,basename:k}=p.useContext(fe),m=v!=null&&T1(d)&&h===!0,g=y.encodeLocation?y.encodeLocation(d).pathname:d.pathname,x=N.pathname,T=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;a||(x=x.toLowerCase(),T=T?T.toLowerCase():null,g=g.toLowerCase()),T&&k&&(T=_t(T,k)||T);const S=g!=="/"&&g.endsWith("/")?g.length-1:g.length;let j=x===g||!c&&x.startsWith(g)&&x.charAt(S)==="/",w=T!=null&&(T===g||!c&&T.startsWith(g)&&T.charAt(g.length)==="/"),C={isActive:j,isPending:w,isTransitioning:m},V=j?i:void 0,L;typeof r=="function"?L=r(C):L=[r,j?"active":null,w?"pending":null,m?"transitioning":null].filter(Boolean).join(" ");let W=typeof o=="function"?o(C):o;return p.createElement(H,Ga({},u,{"aria-current":V,className:L,ref:t,style:W,to:s,viewTransition:h}),typeof f=="function"?f(C):f)});var ic;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(ic||(ic={}));var ws;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(ws||(ws={}));function N1(n){let e=p.useContext(mr);return e||an(!1),e}function k1(n,e){let{target:t,replace:i,state:a,preventScrollReset:r,relative:c,viewTransition:o}=e===void 0?{}:e,s=Wt(),h=ve(),f=fr(n,{relative:c});return p.useCallback(u=>{if(h1(u,t)){u.preventDefault();let d=i!==void 0?i:Qa(h)===Qa(f);s(n,{replace:d,state:a,preventScrollReset:r,relative:c,viewTransition:o})}},[h,s,f,i,a,t,n,r,c,o])}function b1(n){let e=p.useRef(ec(n)),t=p.useRef(!1),i=ve(),a=p.useMemo(()=>u1(i.search,t.current?null:e.current),[i.search]),r=Wt(),c=p.useCallback((o,s)=>{const h=ec(typeof o=="function"?o(a):o);t.current=!0,r("?"+h,s)},[r,a]);return[a,c]}function T1(n,e){e===void 0&&(e={});let t=p.useContext(p1);t==null&&an(!1);let{basename:i}=N1(ic.useViewTransitionState),a=fr(n,{relative:e.relative});if(!t.isTransitioning)return!1;let r=_t(t.currentLocation.pathname,i)||t.currentLocation.pathname,c=_t(t.nextLocation.pathname,i)||t.nextLocation.pathname;return Zl(a.pathname,c)!=null||Zl(a.pathname,r)!=null}const vr=[{code:"ja",native:"日本語",level:"JLPT N5",logo:"日",tabs:["学","道","語","問"],cardsTab:"Kanji",title:"日本語を勉強しよう",promo:"炎",streak:12,goalDone:15,goalTotal:20,lessonTitle:"Bài 3: Chào hỏi và giới thiệu bản thân",lessonProgress:40,deckTitle:"Kanji N5",cardHint:"Chạm để xem nghĩa",quizTitle:"Bài 3: Kiểm tra",quizPrompt:"Chọn nghĩa đúng của",quizSub:"Bài kiểm tra Chào hỏi"},{code:"en",native:"English",level:"CEFR A2",logo:"A",tabs:["H","P","W","Q"],cardsTab:"Từ vựng",title:"Let’s learn English",promo:"Aa",streak:5,goalDone:8,goalTotal:15,lessonTitle:"Bài 3: Giới thiệu bản thân",lessonProgress:55,deckTitle:"Từ vựng A2",cardHint:"Chạm để xem nghĩa",quizTitle:"Bài 3: Kiểm tra",quizPrompt:"Chọn nghĩa đúng của",quizSub:"Bài kiểm tra Giới thiệu bản thân"}],Tg=vr.filter(n=>n.code==="ja"),ri={ja:{units:[{j:"あ",t:"Bảng chữ Hiragana",s:"46 / 46 chữ",st:"done"},{j:"ア",t:"Bảng chữ Katakana",s:"46 / 46 chữ",st:"done"},{j:"挨",t:"Chào hỏi, giới thiệu",s:"4 / 10 bài",st:"now",p:40},{j:"数",t:"Số đếm và thời gian",s:"Mở khóa sau khi xong Chào hỏi",st:"lock"},{j:"食",t:"Ăn uống và mua sắm",s:"Chưa mở khóa",st:"lock"},{j:"駅",t:"Đi lại và hỏi đường",s:"Chưa mở khóa",st:"lock"}],lessons:[{id:"sample-ja-lesson-1",title:"Bài 3: Chào hỏi và giới thiệu bản thân",unit:"Chào hỏi, giới thiệu",content:`Các câu chào thường gặp

おはようございます — Ohayō gozaimasu — Chào buổi sáng (lịch sự)
こんにちは — Konnichiwa — Xin chào, dùng vào ban ngày
こんばんは — Konbanwa — Chào buổi tối
はじめまして — Hajimemashite — Rất vui được gặp lần đầu
よろしくお願いします — Yoroshiku onegaishimasu — Rất mong được làm quen

Mẫu tự giới thiệu

はじめまして。
わたしは〇〇です。
ベトナムから来ました。
どうぞよろしくお願いします。

Ghi nhớ: は trong câu わたしは là trợ từ chủ đề và được đọc là “wa”. です làm câu lịch sự hơn.`}],deck:[{front:"日",meaning:"Ngày, mặt trời",reading:"On: ニチ, ジツ · Kun: ひ, か",ex:"今日は日曜日です。",tr:"Hôm nay là Chủ nhật."},{front:"月",meaning:"Tháng, mặt trăng",reading:"On: ゲツ, ガツ · Kun: つき",ex:"来月、日本へ行きます。",tr:"Tháng sau tôi đi Nhật."},{front:"水",meaning:"Nước",reading:"On: スイ · Kun: みず",ex:"水をください。",tr:"Cho tôi xin nước."},{front:"火",meaning:"Lửa",reading:"On: カ · Kun: ひ",ex:"火曜日に会いましょう。",tr:"Gặp nhau vào thứ Ba nhé."},{front:"山",meaning:"Núi",reading:"On: サン · Kun: やま",ex:"富士山は高いです。",tr:"Núi Phú Sĩ thì cao."},{front:"人",meaning:"Người",reading:"On: ジン, ニン · Kun: ひと",ex:"あの人は先生です。",tr:"Người kia là giáo viên."},{front:"学",meaning:"Học",reading:"On: ガク · Kun: まな-ぶ",ex:"大学で日本語を学びます。",tr:"Tôi học tiếng Nhật ở đại học."},{front:"食",meaning:"Ăn",reading:"On: ショク · Kun: た-べる",ex:"朝ご飯を食べます。",tr:"Tôi ăn sáng."}],quiz:[{q:"ありがとう",a:["Xin lỗi","Cảm ơn","Chào buổi sáng","Tạm biệt"],c:1,e:"ありがとう dùng để cảm ơn trong tình huống thân mật."},{q:"おはようございます",a:["Chào buổi sáng","Chúc ngủ ngon","Rất vui được gặp","Tôi về đây"],c:0,e:"Dùng từ sáng sớm đến khoảng 10 giờ."},{q:"すみません",a:["Tôi đồng ý","Xin lỗi / Xin phép","Chúc mừng","Không sao đâu"],c:1,e:"Dùng để xin lỗi, gọi người khác hoặc cảm ơn nhẹ."},{q:"はじめまして",a:["Tạm biệt","Hẹn gặp lại","Rất vui được gặp lần đầu","Chúc ngon miệng"],c:2,e:"Câu mở đầu khi gặp ai đó lần đầu tiên."},{q:"いただきます",a:["Nói trước khi ăn","Nói sau khi ăn","Nói khi ra khỏi nhà","Nói khi đi ngủ"],c:0,e:"Nói trước bữa ăn. Sau bữa ăn nói ごちそうさまでした。"},{q:"さようなら",a:["Cảm ơn nhiều","Chào buổi tối","Tạm biệt","Xin chào"],c:2,e:"Lời tạm biệt trang trọng, thường dùng khi lâu mới gặp lại."}]},en:{units:[{j:"Aa",t:"Bảng chữ cái và phát âm IPA",s:"Hoàn thành 12 / 12 bài",st:"done"},{j:"Hi",t:"Chào hỏi, giới thiệu",s:"5 / 9 bài",st:"now",p:55},{j:"12",t:"Số đếm và thời gian",s:"Mở khóa sau khi xong Chào hỏi",st:"lock"},{j:"$",t:"Mua sắm và ăn uống",s:"Chưa mở khóa",st:"lock"},{j:"Go",t:"Du lịch và hỏi đường",s:"Chưa mở khóa",st:"lock"}],lessons:[{id:"sample-en-lesson-1",title:"Bài 3: Giới thiệu bản thân",unit:"Chào hỏi, giới thiệu",content:`Hello! — Xin chào!
Nice to meet you. — Rất vui được gặp bạn.
My name is … — Tên tôi là …
I am from … — Tôi đến từ …`}],deck:[{front:"meet",meaning:"Gặp",reading:"/miːt/ · động từ",ex:"Nice to meet you.",tr:"Rất vui được gặp bạn."},{front:"friend",meaning:"Bạn bè",reading:"/frend/ · danh từ",ex:"She is my best friend.",tr:"Cô ấy là bạn thân nhất của tôi."},{front:"introduce",meaning:"Giới thiệu",reading:"/ˌɪntrəˈdjuːs/ · động từ",ex:"Let me introduce myself.",tr:"Để tôi tự giới thiệu."},{front:"country",meaning:"Đất nước",reading:"/ˈkʌntri/ · danh từ",ex:"Which country are you from?",tr:"Bạn đến từ nước nào?"},{front:"job",meaning:"Công việc",reading:"/dʒɒb/ · danh từ",ex:"I have a new job.",tr:"Tôi có một công việc mới."},{front:"live",meaning:"Sống, ở",reading:"/lɪv/ · động từ",ex:"I live in Hanoi.",tr:"Tôi sống ở Hà Nội."},{front:"hobby",meaning:"Sở thích",reading:"/ˈhɒbi/ · danh từ",ex:"My hobby is reading.",tr:"Sở thích của tôi là đọc sách."},{front:"welcome",meaning:"Chào mừng",reading:"/ˈwelkəm/ · động từ, tính từ",ex:"You are always welcome here.",tr:"Bạn luôn được chào đón ở đây."}],quiz:[{q:"Nice to meet you",a:["Hẹn gặp lại","Rất vui được gặp bạn","Bạn khỏe không?","Tạm biệt"],c:1,e:"Câu chào khi gặp ai đó lần đầu."},{q:"How are you?",a:["Bạn tên gì?","Bạn ở đâu?","Bạn khỏe không?","Bạn bao nhiêu tuổi?"],c:2,e:"Câu hỏi thăm sức khỏe, trả lời thường là I’m fine, thanks."},{q:"Where are you from?",a:["Bạn đến từ đâu?","Bạn đi đâu?","Bạn làm nghề gì?","Bạn sống với ai?"],c:0,e:"Trả lời: I’m from + tên nước hoặc thành phố."},{q:"What do you do?",a:["Bạn đang làm gì lúc này?","Bạn làm nghề gì?","Bạn thích gì?","Bạn học ở đâu?"],c:1,e:"Hỏi về nghề nghiệp, không phải hỏi việc đang làm."},{q:"See you later",a:["Cảm ơn nhiều","Xin lỗi nhé","Chào buổi tối","Hẹn gặp lại sau"],c:3,e:"Cách chào tạm biệt thân mật."},{q:"Pleased to meet you",a:["Rất hân hạnh được gặp bạn","Xin mời vào","Chúc bạn may mắn","Tôi không hiểu"],c:0,e:"Trang trọng hơn một chút so với Nice to meet you."}]}},jg=n=>vr.find(e=>e.code===n),lo="lingo.accounts.v1",Jt="lingo.session.v1",li="lingo.auth.session.v1",Ye="".replace(/\/+$/,""),j1=/^https?:\/\/(?:localhost|127(?:\.\d{1,3}){3}|\[::1\])(?::\d+)?(?:\/|$)/i.test(Ye),Cg=p.createContext(null);function ac(){const n=localStorage.getItem(lo);if(!n)return[];const e=JSON.parse(n);if(!Array.isArray(e))throw new Error("Dữ liệu tài khoản không hợp lệ trong trình duyệt.");return e}function rc(n){return{id:n.id,email:n.email,role:"LEARNER",progress:n.progress??{}}}function C1(n){const e=n.split(".")[1];if(e)try{const t=e.replace(/-/g,"+").replace(/_/g,"/"),i=atob(t.padEnd(Math.ceil(t.length/4)*4,"=")),a=Uint8Array.from(i,c=>c.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(a));return r.role==="ADMIN"||r.role==="LEARNER"?r.role:void 0}catch{return}}function Fr(n,e){return C1(n)??(e==="ADMIN"?"ADMIN":"LEARNER")}async function Ms(n,e){if(!Ye)throw new Error("API chưa được cấu hình. Hãy đặt biến VITE_API_URL trong Environment Variables của Vercel rồi deploy lại.");if(j1)throw new Error("VITE_API_URL đang trỏ tới localhost. Hãy đặt URL công khai của backend Render (không phải host database) trong Vercel rồi deploy lại.");let t;try{t=await fetch(`${Ye}${n}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch{throw new Error(`Không thể kết nối máy chủ API tại ${Ye}. Hãy kiểm tra địa chỉ API và trạng thái máy chủ.`)}const i=await t.json().catch(()=>null);if(!t.ok)throw new Error((i==null?void 0:i.message)||(i==null?void 0:i.error)||(t.status===409?"Email này đã được đăng ký.":"Email hoặc mật khẩu không hợp lệ."));if(!i)throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");return i}async function S1(n,e="GET",t){if(!Ye)throw new Error("API chưa được cấu hình. Hãy đặt biến VITE_API_URL rồi deploy lại frontend.");const i=localStorage.getItem(li);if(!i)throw new Error("Vui lòng đăng nhập bằng tài khoản quản trị.");let a;try{const o=JSON.parse(i);if(!o.token)throw new Error("Thiếu token.");a=o.token}catch{throw new Error("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.")}let r;try{r=await fetch(`${Ye}/api/admin/${n}`,{method:e,headers:{Authorization:`Bearer ${a}`,...t?{"Content-Type":"application/json"}:{}},...t?{body:JSON.stringify(t)}:{}})}catch{throw new Error(`Không thể kết nối máy chủ API tại ${Ye}.`)}const c=await r.json().catch(()=>null);if(!r.ok)throw new Error((c==null?void 0:c.message)||(c==null?void 0:c.error)||(r.status===401?"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.":r.status===403?"Tài khoản này chưa được cấp quyền quản trị.":"Không thể lưu nội dung bài học."));if(!c)throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");return c}function Qr(n,e=n){const t=ac(),i=t.find(r=>r.email===n),a=i?{...i,id:e}:{id:e,email:n,salt:"",passwordHash:"",progress:{}};return localStorage.setItem(lo,JSON.stringify(i?t.map(r=>r.email===n?a:r):[...t,a])),rc(a)}function w1({children:n}){const[e,t]=p.useState(null),[i,a]=p.useState("");p.useEffect(()=>{try{const u=localStorage.getItem(li);if(u){const v=JSON.parse(u);if(v.email&&v.token){t({...Qr(v.email,v.id),role:Fr(v.token,v.role)});return}}const d=localStorage.getItem(Jt);if(!d)return;const N=ac().find(v=>v.id===d);if(!N){localStorage.removeItem(Jt);return}t(rc(N))}catch(u){a(u instanceof Error?u.message:"Không thể đọc dữ liệu tài khoản.")}},[]);const r=async(u,d)=>{const N=u.trim().toLowerCase(),v=N.split("@")[0]||"Người học",y=await Ms("/api/auth/register",{email:N,password:d,displayName:v});if(!y.token)throw new Error("API chưa trả token đăng nhập. Hãy deploy lại backend rồi thử lại.");const k=Qr(y.email,y.id),m=Fr(y.token,y.role);localStorage.setItem(li,JSON.stringify({id:y.id,token:y.token,email:y.email,displayName:y.displayName,role:m})),localStorage.setItem(Jt,k.id),t({...k,role:m}),a("")},c=async(u,d)=>{const N=u.trim().toLowerCase(),v=await Ms("/api/auth/login",{email:N,password:d});if(!v.token)throw new Error("API chưa trả token đăng nhập. Hãy deploy lại backend rồi thử lại.");const y=Qr(v.email,v.id),k=Fr(v.token,v.role);localStorage.setItem(li,JSON.stringify({id:v.id,token:v.token,email:v.email,displayName:v.displayName,role:k})),localStorage.setItem(Jt,y.id),t({...y,role:k}),a("")},o=()=>{localStorage.removeItem(Jt),localStorage.removeItem(li),t(null),a("")},s=(u,d)=>{var N;if(e)try{const v=ac(),y=v.findIndex(x=>x.id===e.id);if(y<0)throw new Error("Không tìm thấy tài khoản hiện tại. Vui lòng đăng nhập lại.");const k=v[y],m=d(((N=k.progress)==null?void 0:N[u])??{quizzes:0,bestQuizScore:0,cardsReviewed:0,cardsKnown:0}),g={...k,progress:{...k.progress,[u]:m}};v[y]=g,localStorage.setItem(lo,JSON.stringify(v)),t(rc(g)),a("")}catch(v){a(v instanceof Error?v.message:"Không thể lưu tiến độ học.")}},h=(u,d)=>s(u,N=>({...N,quizzes:N.quizzes+1,bestQuizScore:Math.max(N.bestQuizScore,d)})),f=(u,d,N)=>s(u,v=>({...v,cardsReviewed:v.cardsReviewed+d,cardsKnown:v.cardsKnown+N}));return l.jsx(Cg.Provider,{value:{account:e,error:i,clearError:()=>a(""),register:r,login:c,logout:o,adminRequest:S1,saveQuiz:h,saveCards:f},children:n})}function xe(){const n=p.useContext(Cg);if(!n)throw new Error("useAccount must be used within AccountProvider");return n}const lc="lingo.language-preference.v1";function cc(){const n=localStorage.getItem(lc);return n==="en"?(localStorage.setItem(lc,"ja"),"ja"):n==="ja"||n==="en"?n:null}function Sg(n){localStorage.setItem(lc,n)}const oc=n=>`flex min-h-14 flex-1 flex-col items-center justify-center gap-0 rounded-lg px-1 text-xs font-medium text-[var(--mut)] transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] md:min-h-12 md:flex-none md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-3 md:text-base ${n?"bg-[var(--card)] font-bold text-[var(--ink)] shadow-[inset_0_3px_0_var(--acc)] md:shadow-[inset_3px_0_0_var(--acc)]":"hover:bg-[var(--card)] hover:text-[var(--ink)]"}`;function Vs({meta:n,section:e}){return l.jsx("div",{className:"mb-5 flex gap-1 rounded-xl bg-[var(--line)] p-1",role:"group","aria-label":"Chọn ngôn ngữ",children:Tg.map(t=>t.code===n.code?l.jsx("span",{"aria-current":"true",className:"flex min-h-10 flex-1 items-center justify-center rounded-lg bg-[var(--card)] px-2 text-sm font-bold text-[var(--ink)]",children:t.native},t.code):l.jsx(H,{to:`/${t.code}${e}`,onClick:()=>Sg(t.code),className:"flex min-h-10 flex-1 items-center justify-center rounded-lg px-2 text-sm font-bold text-[var(--mut)] no-underline transition-colors hover:text-[var(--ink)] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:t.native},t.code))})}function Es({meta:n}){const e=`/${n.code}`,t=[{to:e,t:"Học",end:!0},{to:`${e}/path`,t:"Lộ trình",end:!1},{to:`${e}/cards`,t:n.cardsTab,end:!1},{to:`${e}/quiz`,t:"Kiểm tra",end:!1}];return l.jsx(l.Fragment,{children:t.map((i,a)=>l.jsxs(tc,{to:i.to,end:i.end,className:({isActive:r})=>oc(r),children:[l.jsx("span",{className:"w-6 text-center font-[var(--disp)] text-xl","aria-hidden":"true",children:n.tabs[a]}),i.t]},i.to))})}function M1(){const{lang:n}=Yn(),{pathname:e}=ve(),{account:t,error:i,clearError:a}=xe(),r=jg(n??"");if(p.useEffect(()=>{window.scrollTo(0,0)},[e]),!r)return l.jsx(en,{to:"/ja",replace:!0});if(r.code!=="ja")return l.jsx(en,{to:"/ja",replace:!0});const c=cc();if(!c)return l.jsx(en,{to:"/",replace:!0});if(c!==r.code)return l.jsx(en,{to:`/${c}`,replace:!0});const o=e.replace(`/${r.code}`,""),s=l.jsxs(tc,{to:`/${r.code}/translate`,className:({isActive:f})=>oc(f),children:[l.jsx("span",{className:"w-6 text-center font-[var(--disp)] text-xl","aria-hidden":"true",children:"訳"}),"Dịch"]}),h=l.jsxs(tc,{to:`/${r.code}/account`,className:({isActive:f})=>oc(f),children:[l.jsx("span",{className:"w-6 text-center font-[var(--disp)] text-xl","aria-hidden":"true",children:"◎"}),t?"Tài khoản":"Đăng nhập"]});return l.jsxs("div",{"data-lang":r.code,className:"min-h-screen bg-[var(--bg)] font-[var(--font-body)] text-[var(--ink)]",children:[l.jsxs("div",{className:"grid min-h-screen grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)]",children:[l.jsxs("nav",{className:"sticky top-0 hidden h-screen flex-col gap-1 border-r border-[var(--line)] px-5 py-8 lg:px-6 md:flex","aria-label":"Điều hướng chính",children:[l.jsxs("div",{className:"mb-6 flex items-center gap-2.5 text-lg font-bold",children:[l.jsx("span",{className:"grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] font-[var(--disp)] text-xl text-[var(--onacc)]","aria-hidden":"true",children:r.logo}),"Lingo"]}),l.jsx(Vs,{meta:r,section:o}),l.jsx(Es,{meta:r}),s,h]}),l.jsxs("main",{id:"view",className:"mx-auto w-full max-w-[1120px] px-4 pt-6 pb-28 sm:px-6 md:px-10 md:pt-9 md:pb-14 lg:px-12 xl:px-14",children:[l.jsx("div",{className:"mb-5 md:hidden",children:l.jsx(Vs,{meta:r,section:o})}),i&&l.jsxs("div",{className:"mb-4 flex items-center justify-between gap-3 rounded-xl bg-[var(--badbg)] px-4 py-2.5 text-sm text-[var(--bad)]",role:"alert",children:[i,l.jsx("button",{className:"cursor-pointer text-xl leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bad)]",onClick:a,"aria-label":"Đóng thông báo",children:"×"})]}),l.jsx("div",{className:"page-transition",children:l.jsx(l1,{},r.code)},e)]})]}),l.jsxs("nav",{className:"fixed inset-x-0 bottom-0 z-10 flex border-t border-[var(--line)] bg-[var(--card)] px-1 pt-1 pb-2 md:hidden","aria-label":"Điều hướng",children:[l.jsx(Es,{meta:r}),s,h]})]})}function J({title:n,sub:e}){return l.jsxs("div",{className:"mb-6",children:[l.jsx("h1",{className:"text-2xl font-bold leading-tight sm:text-3xl",children:n}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:e})]})}function bn(){const{lang:n}=Yn();return jg(n??"")??vr[0]}const Yt="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5",ra="inline-flex min-h-12 items-center justify-center rounded-xl border px-5 font-bold no-underline transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]";function Bs(){const n=bn(),{account:e}=xe(),t=Math.round(n.goalDone/n.goalTotal*100);return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:n.title,sub:e?`Xin chào ${e.email}. Tiến độ của bạn được lưu trên thiết bị này.`:`Hôm nay bạn đã học ${n.goalDone} trên ${n.goalTotal} phút.`}),l.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[l.jsxs("div",{className:`${Yt} flex items-center gap-6`,children:[l.jsx("span",{className:"font-[var(--disp)] text-7xl font-extrabold leading-none sm:text-8xl","aria-hidden":"true",children:n.promo}),l.jsxs("div",{children:[l.jsxs("p",{className:"text-3xl font-bold leading-tight text-[var(--acc)]",children:[n.streak," ngày"]}),l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Chuỗi ngày học liên tiếp. Giữ nhịp thêm ",n.goalTotal-n.goalDone," phút nữa để đạt mục tiêu hôm nay."]})]})]}),l.jsxs("div",{className:Yt,children:[l.jsxs("div",{className:"flex items-center justify-between gap-3",children:[l.jsx("b",{children:"Mục tiêu hôm nay"}),l.jsxs("span",{className:"text-sm text-[var(--mut)]",children:[n.goalDone," / ",n.goalTotal," phút"]})]}),l.jsx("div",{className:"mt-3.5 h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none",style:{width:`${t}%`}})})]})]}),l.jsxs("div",{className:`${Yt} mt-4`,children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Đang học · ",n.level]}),l.jsx("h2",{className:"mt-1 mb-3.5 text-xl font-bold",children:n.lessonTitle}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none",style:{width:`${n.lessonProgress}%`}})}),l.jsxs("div",{className:"mt-4",children:[n.code==="ja"&&l.jsx(H,{to:"/ja/path",className:`${ra} mr-3 border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)] hover:opacity-90`,children:"Học bài"}),l.jsx(H,{to:`/${n.code}/quiz`,className:`${ra} border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--acc)]`,children:"Làm bài kiểm tra"})]})]}),l.jsxs("div",{className:`${Yt} mt-4 flex items-center justify-between gap-4`,children:[l.jsxs("div",{children:[l.jsxs("b",{children:[ri[n.code].deck.length," thẻ ",n.cardsTab," cần ôn"]}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Ôn theo lặp lại ngắt quãng để nhớ lâu hơn."})]}),l.jsx(H,{to:`/${n.code}/cards`,className:`${ra} shrink-0 border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--acc)]`,children:"Ôn ngay"})]}),!e&&l.jsxs("div",{className:`${Yt} mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center`,children:[l.jsxs("div",{children:[l.jsx("b",{children:"Lưu lại tiến độ học của bạn"}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Tạo tài khoản để ghi nhớ kết quả quiz và thẻ đã ôn."})]}),l.jsx(H,{to:`/${n.code}/account`,className:`${ra} w-full border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)] hover:opacity-90 sm:w-auto`,children:"Đăng nhập / Tạo tài khoản"})]})]})}async function la(n,e){return e}async function Ls(n){throw new Error("API chưa được cấu hình. Hãy đặt VITE_API_URL rồi deploy lại frontend.")}const me={getUnits:n=>la(`/api/${n}/units`,ri[n].units),getLessons:n=>la(`/api/${n}/lessons`,ri[n].lessons),getJlptContentLessons:(n,e)=>Ls(),getJlptContentLesson:(n,e)=>Ls(),getDeck:(n,e)=>la(`/api/${n}/cards${e?`?level=${e}`:""}`,n==="ja"&&e&&e!=="N5"?[]:ri[n].deck),getQuiz:n=>la(`/api/${n}/quiz?unit=3`,ri[n].quiz)},V1={done:"Hoàn thành",now:"Đang học",lock:"Chưa mở"},E1=[{level:"N5",description:"Cấp độ cơ bản nhất"},{level:"N4",description:"Cấp độ sơ cấp"},{level:"N3",description:"Cấp độ trung cấp"},{level:"N2",description:"Cấp độ trung cao"},{level:"N1",description:"Cấp độ cao nhất"}];function B1(){const n=bn(),[e,t]=p.useState([]),[i,a]=p.useState([]);if(p.useEffect(()=>{n.code!=="ja"&&Promise.all([me.getUnits(n.code),me.getLessons(n.code)]).then(([r,c])=>{t(r),a(c)})},[n.code]),n.code==="ja"){const r=[{script:"hiragana",title:"Hiragana",character:"あ",description:"Bảng chữ mềm cơ bản"},{script:"katakana",title:"Katakana",character:"ア",description:"Bảng chữ dùng cho từ ngoại lai"}];return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Lộ trình tiếng Nhật",sub:"Ôn bảng chữ cái hoặc chọn một cấp độ JLPT để bắt đầu học."}),l.jsxs("section",{className:"mb-6",children:[l.jsx("h2",{className:"mb-3 text-lg font-bold",children:"Bảng chữ cái tiếng Nhật"}),l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:r.map(({script:c,title:o,character:s,description:h})=>l.jsxs(H,{to:`/ja/kana/${c}`,className:"flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:[l.jsx("span",{className:"font-[var(--disp)] text-4xl font-bold text-[var(--acc)]","aria-hidden":"true",children:s}),l.jsxs("span",{children:[l.jsx("b",{className:"block",children:o}),l.jsx("span",{className:"text-sm text-[var(--mut)]",children:h})]})]},c))})]}),l.jsx("h2",{className:"mb-3 text-lg font-bold",children:"Lộ trình JLPT"}),l.jsx("div",{className:"grid gap-3",children:E1.map(({level:c,description:o})=>l.jsxs(H,{to:`/ja/path/jlpt/${c}`,className:"flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5",children:[l.jsxs("div",{className:"flex items-center gap-4",children:[l.jsx("span",{className:"grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--bg)] font-[var(--disp)] text-xl font-extrabold",children:c}),l.jsxs("div",{children:[l.jsxs("b",{className:"text-base",children:["JLPT ",c]}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:o})]})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},c))})]})}return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:`Lộ trình ${n.level}`,sub:"Học lần lượt từng chặng. Chặng sau mở khóa khi bạn hoàn thành chặng trước."}),l.jsx("div",{className:"grid gap-4",children:e.map((r,c)=>{const o=n.code==="ja"&&c<2?c===0?"hiragana":"katakana":null,s=i.filter(u=>u.unit===r.t),h=l.jsxs(l.Fragment,{children:[l.jsx("span",{className:`w-11 shrink-0 text-center font-[var(--disp)] text-3xl font-extrabold ${r.st==="done"?"text-[var(--ok)]":"text-[var(--ink)]"}`,"aria-hidden":"true",children:r.j}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("b",{children:r.t}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:r.s}),r.p?l.jsx("div",{className:"mt-2 h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)]",style:{width:`${r.p}%`}})}):null]}),l.jsx("span",{className:"shrink-0 rounded-full bg-[var(--line)] px-2.5 py-1 text-xs font-bold",children:V1[r.st]})]}),f=`rounded-2xl border bg-[var(--card)] p-4 sm:px-5 ${r.st==="now"?"border-2 border-[var(--acc)]":r.st==="lock"?"border-[var(--line)] opacity-70":"border-[var(--line)]"}`;return o?l.jsx(H,{to:`/${n.code}/kana/${o}`,className:`${f} flex items-center gap-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]`,children:h},r.t):s.length>0?l.jsx(H,{to:`/${n.code}/unit/${c+1}`,className:`${f} flex items-center gap-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]`,children:h},r.t):l.jsx("div",{className:`${f} flex items-center gap-4`,children:h},r.t)})})]})}function L1(){const n=bn(),{account:e,saveQuiz:t}=xe(),[i,a]=p.useState([]),[r,c]=p.useState(0),[o,s]=p.useState(-1),[h,f]=p.useState(0);if(p.useEffect(()=>{me.getQuiz(n.code).then(a)},[n.code]),i.length===0)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải câu hỏi..."});const u=()=>{c(0),s(-1),f(0)};if(r>=i.length)return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Kết quả",sub:n.quizSub}),l.jsxs("div",{className:"max-w-2xl rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm sm:p-8",children:[l.jsxs("p",{className:"text-4xl font-bold leading-tight text-[var(--acc)]",children:[h," / ",i.length]}),l.jsx("p",{className:"mt-2 mb-5 text-sm text-[var(--mut)]",children:h>=5?"Rất tốt! Bạn có thể sang bài tiếp theo.":"Hãy ôn lại các mẫu câu chào hỏi rồi thử lại."}),!e&&l.jsx("p",{className:"mb-4 text-sm text-[var(--mut)]",children:"Đăng nhập để lưu kết quả học tập."}),l.jsx("button",{className:"min-h-12 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-6 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",onClick:u,children:"Làm lại"})]})]});const d=i[r],N=o>=0,v=y=>{s(y),y===d.c&&f(h+1)};return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:n.quizTitle,sub:`Câu ${r+1} trên ${i.length}`}),l.jsxs("div",{className:"mb-5",children:[l.jsxs("div",{className:"mb-2 flex items-center justify-between text-sm text-[var(--mut)]",children:[l.jsx("span",{children:"Tiến độ"}),l.jsxs("span",{children:[Math.round(r/i.length*100),"%"]})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",role:"progressbar","aria-label":"Tiến độ bài kiểm tra","aria-valuemin":0,"aria-valuemax":i.length,"aria-valuenow":r,children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)] transition-[width] duration-300 motion-reduce:transition-none",style:{width:`${Math.round(r/i.length*100)}%`}})})]}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:n.quizPrompt}),l.jsx("p",{className:`my-2 mb-5 font-[var(--disp)] font-extrabold leading-tight ${d.q.length>10?"text-2xl sm:text-3xl":"text-4xl sm:text-5xl"}`,children:d.q}),l.jsx("div",{className:"grid gap-3",children:d.a.map((y,k)=>{const m=N?k===d.c?"border-2 border-[var(--ok)] bg-[var(--okbg)]":k===o?"border-2 border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)]":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)] hover:bg-[var(--bg)]";return l.jsx("button",{className:`min-h-14 w-full cursor-pointer rounded-xl border px-4 py-3 text-left font-medium transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-default ${m}`,disabled:N,onClick:()=>v(k),children:y},y)})}),N&&l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:`mt-4 rounded-xl p-4 ${o===d.c?"bg-[var(--okbg)]":"bg-[var(--badbg)]"}`,role:"status",children:[l.jsx("b",{className:o===d.c?"text-[var(--ok)]":"text-[var(--bad)]",children:o===d.c?"Chính xác!":"Chưa đúng."}),l.jsx("p",{className:"mt-1",children:d.e})]}),l.jsx("div",{className:"mt-4",children:l.jsx("button",{className:"min-h-12 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-6 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",onClick:()=>{r===i.length-1&&t(n.code,h),c(r+1),s(-1)},children:r===i.length-1?"Xem kết quả":"Câu tiếp theo"})})]})]})}function P1(){const n=bn(),e=Wt(),{account:t,register:i,login:a,logout:r}=xe(),[c,o]=p.useState(!1),[s,h]=p.useState(""),[f,u]=p.useState(""),[d,N]=p.useState(""),[v,y]=p.useState(!1),k=async m=>{m.preventDefault(),N(""),y(!0);try{c?await i(s,f):await a(s,f),u("")}catch(g){N(g instanceof Error?g.message:"Không thể xử lý yêu cầu.")}finally{y(!1)}};if(t){const m=t.progress.ja,g=t.progress.en,x=[m,g].filter(Boolean),T=x.reduce((C,V)=>C+((V==null?void 0:V.quizzes)??0),0),S=Math.max((m==null?void 0:m.bestQuizScore)??0,(g==null?void 0:g.bestQuizScore)??0),j=x.reduce((C,V)=>C+((V==null?void 0:V.cardsReviewed)??0),0),w=x.reduce((C,V)=>C+((V==null?void 0:V.cardsKnown)??0),0);return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Tài khoản của bạn",sub:`Đã đăng nhập với ${t.email}`}),l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6",children:[l.jsx("h2",{className:"text-xl font-bold",children:"Tiến độ học đã lưu"}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:"Tiến độ được lưu trên trình duyệt này."}),l.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-3 sm:gap-4",children:[l.jsxs("div",{className:"flex flex-col gap-1 rounded-xl border border-[var(--line)] p-4",children:[l.jsx("b",{className:"text-2xl text-[var(--acc)]",children:T}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:"Bài kiểm tra đã làm"})]}),l.jsxs("div",{className:"flex flex-col gap-1 rounded-xl border border-[var(--line)] p-4",children:[l.jsx("b",{className:"text-2xl text-[var(--acc)]",children:S}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:"Điểm cao nhất"})]}),l.jsxs("div",{className:"flex flex-col gap-1 rounded-xl border border-[var(--line)] p-4",children:[l.jsx("b",{className:"text-2xl text-[var(--acc)]",children:j}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:"Thẻ đã ôn"})]}),l.jsxs("div",{className:"flex flex-col gap-1 rounded-xl border border-[var(--line)] p-4",children:[l.jsx("b",{className:"text-2xl text-[var(--acc)]",children:w}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:"Thẻ đã nhớ"})]})]}),l.jsxs("div",{className:"mt-5 flex flex-wrap gap-3.5",children:[l.jsx("button",{className:"min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",onClick:()=>e(`/${n.code}`),children:"Tiếp tục học"}),l.jsx("button",{className:"min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",onClick:r,children:"Đăng xuất"}),t.role==="ADMIN"&&l.jsx("button",{className:"min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",onClick:()=>e(`/${n.code}/admin`),children:"Quản trị bài học"})]})]})]})}return l.jsxs("div",{className:"mx-auto w-full max-w-[480px] md:flex md:min-h-[calc(100vh-5.75rem)] md:flex-col md:justify-center",children:[l.jsx("div",{className:"text-center",children:l.jsx(J,{title:c?"Tạo tài khoản":"Đăng nhập",sub:c?"Tạo tài khoản để lưu thông tin tài khoản trên máy chủ.":"Đăng nhập bằng tài khoản đã đăng ký."})}),l.jsxs("form",{className:"flex w-full flex-col gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6",onSubmit:k,children:[l.jsx("label",{className:"mt-2 font-bold",htmlFor:"account-email",children:"Email"}),l.jsx("input",{id:"account-email",className:"min-h-12 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-[var(--ink)] focus:border-[var(--acc)] focus:outline-none focus:ring-2 focus:ring-[var(--acc)]",type:"email",autoComplete:"email",required:!0,value:s,onChange:m=>h(m.target.value)}),l.jsx("label",{className:"mt-2 font-bold",htmlFor:"account-password",children:"Mật khẩu"}),l.jsx("input",{id:"account-password",className:"min-h-12 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-[var(--ink)] focus:border-[var(--acc)] focus:outline-none focus:ring-2 focus:ring-[var(--acc)]",type:"password",autoComplete:c?"new-password":"current-password",minLength:c?8:void 0,required:!0,value:f,onChange:m=>u(m.target.value)}),c&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Mật khẩu cần ít nhất 8 ký tự."}),d&&l.jsx("p",{className:"rounded-xl bg-[var(--badbg)] px-3 py-2.5 text-[var(--bad)]",role:"alert",children:d}),l.jsx("button",{className:"mt-2 min-h-12 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-default disabled:opacity-50",type:"submit",disabled:v,children:v?"Đang xử lý...":c?"Tạo tài khoản":"Đăng nhập"}),l.jsx("button",{className:"cursor-pointer border-0 bg-transparent p-2.5 font-bold text-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",type:"button",onClick:()=>{o(!c),N("")},children:c?"Đã có tài khoản? Đăng nhập":"Chưa có tài khoản? Tạo tài khoản"}),l.jsx("p",{className:"mt-3 text-sm text-[var(--mut)]",children:"Tiến độ học vẫn được lưu trên thiết bị này. Không dùng mật khẩu quan trọng của bạn."})]})]})}const E=(n,e,t)=>({hiragana:n,katakana:e,romaji:t}),R1=[{label:"K",entries:[E("か","カ","ka"),E("き","キ","ki"),E("く","ク","ku"),E("け","ケ","ke"),E("こ","コ","ko")]},{label:"S",entries:[E("さ","サ","sa"),E("し","シ","shi"),E("す","ス","su"),E("せ","セ","se"),E("そ","ソ","so")]},{label:"T",entries:[E("た","タ","ta"),E("ち","チ","chi"),E("つ","ツ","tsu"),E("て","テ","te"),E("と","ト","to")]},{label:"N",entries:[E("な","ナ","na"),E("に","ニ","ni"),E("ぬ","ヌ","nu"),E("ね","ネ","ne"),E("の","ノ","no")]},{label:"H",entries:[E("は","ハ","ha"),E("ひ","ヒ","hi"),E("ふ","フ","fu"),E("へ","ヘ","he"),E("ほ","ホ","ho")]},{label:"M",entries:[E("ま","マ","ma"),E("み","ミ","mi"),E("む","ム","mu"),E("め","メ","me"),E("も","モ","mo")]},{label:"Y",entries:[E("や","ヤ","ya"),null,E("ゆ","ユ","yu"),null,E("よ","ヨ","yo")]},{label:"R",entries:[E("ら","ラ","ra"),E("り","リ","ri"),E("る","ル","ru"),E("れ","レ","re"),E("ろ","ロ","ro")]},{label:"W",entries:[E("わ","ワ","wa"),null,null,null,E("を","ヲ","wo")]},{label:"N",entries:[E("ん","ン","n"),null,null,null,null]}],D1=[{label:"G",entries:[E("が","ガ","ga"),E("ぎ","ギ","gi"),E("ぐ","グ","gu"),E("げ","ゲ","ge"),E("ご","ゴ","go")]},{label:"Z",entries:[E("ざ","ザ","za"),E("じ","ジ","ji"),E("ず","ズ","zu"),E("ぜ","ゼ","ze"),E("ぞ","ゾ","zo")]},{label:"D",entries:[E("だ","ダ","da"),E("ぢ","ヂ","ji"),E("づ","ヅ","zu"),E("で","デ","de"),E("ど","ド","do")]},{label:"B",entries:[E("ば","バ","ba"),E("び","ビ","bi"),E("ぶ","ブ","bu"),E("べ","ベ","be"),E("ぼ","ボ","bo")]},{label:"P",entries:[E("ぱ","パ","pa"),E("ぴ","ピ","pi"),E("ぷ","プ","pu"),E("ぺ","ペ","pe"),E("ぽ","ポ","po")]}],_1=[{label:"K",entries:[E("きゃ","キャ","kya"),E("きゅ","キュ","kyu"),E("きょ","キョ","kyo")]},{label:"SH",entries:[E("しゃ","シャ","sha"),E("しゅ","シュ","shu"),E("しょ","ショ","sho")]},{label:"CH",entries:[E("ちゃ","チャ","cha"),E("ちゅ","チュ","chu"),E("ちょ","チョ","cho")]},{label:"N",entries:[E("にゃ","ニャ","nya"),E("にゅ","ニュ","nyu"),E("にょ","ニョ","nyo")]},{label:"H",entries:[E("ひゃ","ヒャ","hya"),E("ひゅ","ヒュ","hyu"),E("ひょ","ヒョ","hyo")]},{label:"M",entries:[E("みゃ","ミャ","mya"),E("みゅ","ミュ","myu"),E("みょ","ミョ","myo")]},{label:"R",entries:[E("りゃ","リャ","rya"),E("りゅ","リュ","ryu"),E("りょ","リョ","ryo")]},{label:"G",entries:[E("ぎゃ","ギャ","gya"),E("ぎゅ","ギュ","gyu"),E("ぎょ","ギョ","gyo")]},{label:"J",entries:[E("じゃ","ジャ","ja"),E("じゅ","ジュ","ju"),E("じょ","ジョ","jo")]},{label:"B",entries:[E("びゃ","ビャ","bya"),E("びゅ","ビュ","byu"),E("びょ","ビョ","byo")]},{label:"P",entries:[E("ぴゃ","ピャ","pya"),E("ぴゅ","ピュ","pyu"),E("ぴょ","ピョ","pyo")]}],A1=["A","I","U","E","O"];function Gr({rows:n,script:e,selected:t,onSelect:i,columns:a=5}){return l.jsxs("div",{className:"grid gap-2.5",children:[a===5&&l.jsxs("div",{className:"grid grid-cols-[2rem_minmax(0,1fr)] gap-2","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("div",{className:"grid grid-cols-5 gap-2 text-center text-xs text-[var(--mut)]",children:A1.map(r=>l.jsx("span",{children:r},r))})]}),n.map((r,c)=>l.jsxs("div",{className:`grid items-stretch gap-2 ${r.stackedLabel?"grid-cols-1 sm:grid-cols-[4.5rem_minmax(0,1fr)]":"grid-cols-[2rem_minmax(0,1fr)]"}`,children:[l.jsx("div",{className:`flex items-center text-xs font-bold text-[var(--mut)] ${r.stackedLabel?"sm:justify-center sm:rounded-lg sm:bg-[var(--line)]":"justify-center rounded-lg bg-[var(--line)]"}`,children:r.label}),l.jsx("div",{className:`grid gap-2 ${a===3?"grid-cols-3":"grid-cols-5"}`,children:r.entries.map((o,s)=>o?l.jsxs("button",{type:"button",onClick:()=>i(o),"aria-label":`${o[e]}, ${o.romaji}`,"aria-pressed":(t==null?void 0:t.hiragana)===o.hiragana,className:`flex min-h-[4.5rem] cursor-pointer flex-col items-center justify-center rounded-xl border bg-[var(--card)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] ${(t==null?void 0:t.hiragana)===o.hiragana?"border-2 border-[var(--acc)]":"border-[var(--line)] hover:border-[var(--acc)]"}`,children:[l.jsx("span",{className:"font-[var(--disp)] text-2xl font-bold sm:text-3xl",children:o[e]}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:o.romaji})]},o.hiragana):l.jsx("span",{"aria-hidden":"true",className:"min-h-[4.5rem]"},`${r.label}-${s}`))})]},`${r.label}-${c}`))]})}function $1(){const n=bn(),{script:e}=Yn(),[t,i]=p.useState(null),[a,r]=p.useState("");if(n.code!=="ja")return l.jsx(en,{to:"/ja/path",replace:!0});if(e!=="hiragana"&&e!=="katakana")return l.jsx(en,{to:"/ja/path",replace:!0});const c=s=>{i(s),r("")},o=()=>{if(!t)return;if(!("speechSynthesis"in window)){r("Trình duyệt này không hỗ trợ phát âm tự động.");return}const s=window.speechSynthesis,h=new SpeechSynthesisUtterance(t[e]);h.lang="ja-JP",h.rate=.85;const f=s.getVoices().find(u=>u.lang.toLowerCase().startsWith("ja"));f?h.voice=f:r("Chưa tìm thấy voice tiếng Nhật trên thiết bị. Hãy cài thêm giọng Japanese nếu âm đọc không chính xác."),h.onstart=()=>{f&&r("")},h.onerror=u=>{u.error!=="canceled"&&u.error!=="interrupted"&&r("Không phát được âm thanh. Hãy kiểm tra thiết bị có voice tiếng Nhật.")},s.cancel(),s.speak(h)};return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:e==="hiragana"?"Bảng chữ Hiragana":"Bảng chữ Katakana",sub:"Chọn một chữ để xem cách đọc. Học theo từng hàng từ trái sang phải."}),l.jsxs("section",{className:"mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("h2",{className:"mb-4 text-lg font-bold",children:"41 chữ cơ bản"}),l.jsx(Gr,{rows:R1,script:e,selected:t,onSelect:c})]}),l.jsxs("section",{className:"mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("h2",{className:"mb-1 text-lg font-bold",children:"Âm đục và âm bán đục"}),l.jsx("p",{className:"mb-4 text-sm text-[var(--mut)]",children:"Dấu ゛làm âm chuyển sang hàng G, Z, D, B; dấu ゜tạo hàng P."}),l.jsx(Gr,{rows:D1,script:e,selected:t,onSelect:c})]}),l.jsxs("section",{className:"mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("h2",{className:"mb-1 text-lg font-bold",children:"Âm ghép"}),l.jsx("p",{className:"mb-4 text-sm text-[var(--mut)]",children:"Ghép chữ hàng I với ゃ, ゅ, ょ nhỏ để tạo một âm tiết."}),l.jsx(Gr,{rows:_1,script:e,selected:t,onSelect:c,columns:3})]}),l.jsxs("div",{className:"mb-5 rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:[l.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[l.jsx("div",{"aria-live":"polite",children:t?l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"font-[var(--disp)] text-3xl font-bold text-[var(--ink)]",children:t[e]}),l.jsxs("span",{className:"ml-3",children:["Đọc là ",l.jsx("b",{className:"text-[var(--ink)]",children:t.romaji})]})]}):"Chạm vào một ô chữ để xem cách đọc."}),t&&l.jsx("button",{type:"button",onClick:o,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Nghe phát âm"})]}),a&&l.jsx("p",{className:"mt-2 text-[var(--bad)]",role:"status",children:a}),l.jsx("p",{className:"mt-2",children:"Lưu ý: を thường đọc gần như “o” trong câu; ぢ và づ hiện ít gặp trong tiếng Nhật hiện đại."})]}),l.jsx(H,{to:"/ja/path",className:"inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold text-[var(--ink)] no-underline hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"← Quay lại lộ trình"})]})}function K1(){const n=bn(),{lessonId:e}=Yn(),[t,i]=p.useState(null);p.useEffect(()=>{let r=!0;return me.getLessons(n.code).then(c=>{r&&i(c)}),()=>{r=!1}},[n.code]);const a=t==null?void 0:t.find(r=>r.id===e);return t?a?l.jsxs(l.Fragment,{children:[l.jsx(J,{title:a.title,sub:a.unit}),l.jsx("article",{className:"mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 leading-8 shadow-sm sm:p-7",children:a.content?l.jsx("p",{className:"whitespace-pre-line",children:a.content}):l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Bài học này chưa có nội dung."})}),l.jsx(H,{to:`/${n.code}/path`,className:"inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold text-[var(--ink)] no-underline hover:border-[var(--acc)]",children:"Quay lại lộ trình"})]}):l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Không tìm thấy bài học",sub:"Bài học này có thể đã được chuyển hoặc xóa."}),l.jsx(H,{to:`/${n.code}/path`,className:"font-bold text-[var(--acc)]",children:"Quay lại lộ trình"})]}):l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải bài học..."})}function H1(){const n=bn(),{account:e,adminRequest:t}=xe();console.log("AdminLessons render",{account:e,meta:n});const[i,a]=p.useState(n.code),[r,c]=p.useState([]),[o,s]=p.useState([]),[h,f]=p.useState(""),[u,d]=p.useState(null),[N,v]=p.useState(""),[y,k]=p.useState(""),[m,g]=p.useState(""),[x,T]=p.useState(""),[S,j]=p.useState(!1),[w,C]=p.useState(!1);p.useEffect(()=>{if((e==null?void 0:e.role)!=="ADMIN")return;let b=!0;return j(!0),g(""),Promise.all([t(`units?lang=${i}`),t(`lessons?lang=${i}`)]).then(([B,R])=>{b&&(c(B),s(R),f(K=>{var O;return B.some(sn=>String(sn.id)===K)?K:String(((O=B[0])==null?void 0:O.id)??"")}))}).catch(B=>{b&&g(B instanceof Error?B.message:"Không tải được dữ liệu bài học.")}).finally(()=>{b&&j(!1)}),()=>{b=!1}},[e==null?void 0:e.role,t,i]);const V=()=>{d(null),v(""),k(""),T("")},L=b=>{d(b.id),f(String(b.unitId)),v(b.title),k(b.content),g(""),T("")},W=async b=>{b.preventDefault(),C(!0),g(""),T("");const B=u!==null;try{const R=await t(u?`lessons/${u}`:"lessons",u?"PUT":"POST",B?{title:N,content:y}:{unitId:h,title:N,content:y});s(K=>u?K.map(O=>O.id===R.id?R:O):[...K,R]),V(),T(B?"Đã cập nhật bài học.":"Đã tạo bài học mới.")}catch(R){g(R instanceof Error?R.message:"Không thể lưu bài học.")}finally{C(!1)}};return(e==null?void 0:e.role)!=="ADMIN"?l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Quản trị bài học",sub:"Chỉ tài khoản được cấp quyền ADMIN mới có thể quản lý nội dung."}),l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5",children:[l.jsx("p",{className:"mb-4 text-sm text-[var(--mut)]",children:e?"Tài khoản hiện tại chưa có quyền quản trị.":"Hãy đăng nhập bằng tài khoản quản trị để tiếp tục."}),l.jsx(H,{to:`/${n.code}/account`,className:"font-bold text-[var(--acc)]",children:"Đến trang tài khoản"})]})]}):l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Quản trị bài học",sub:"Tạo bài mới hoặc chọn một bài để chỉnh sửa nội dung."}),l.jsxs("div",{className:"mb-5 flex flex-wrap items-end justify-between gap-3",children:[l.jsxs("label",{className:"grid gap-1 text-sm font-bold",children:["Ngôn ngữ",l.jsx("select",{value:i,onChange:b=>{a(b.target.value),V()},className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 text-[var(--ink)]",children:vr.map(b=>l.jsx("option",{value:b.code,children:b.native},b.code))})]}),l.jsx("button",{type:"button",onClick:V,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)]",children:"Tạo bài mới"})]}),m&&l.jsx("p",{className:"mb-4 rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]",role:"alert",children:m}),x&&l.jsx("p",{className:"mb-4 rounded-xl bg-[var(--okbg)] p-3 text-sm text-[var(--ok)]",role:"status",children:x}),l.jsxs("form",{onSubmit:W,className:"mb-6 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("h2",{className:"text-lg font-bold",children:u?"Chỉnh sửa bài học":"Tạo bài học"}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Chặng học",l.jsx("select",{required:!0,value:h,disabled:!!u,onChange:b=>f(b.target.value),className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-[var(--ink)] disabled:opacity-70",children:r.map(b=>l.jsx("option",{value:b.id,children:b.title},b.id))})]}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Tiêu đề",l.jsx("input",{required:!0,maxLength:160,value:N,onChange:b=>v(b.target.value),className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-[var(--ink)]"})]}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Nội dung bài học",l.jsx("textarea",{required:!0,maxLength:2e4,rows:10,value:y,onChange:b=>k(b.target.value),placeholder:`Nhập nội dung bài học. Xuống dòng để chia đoạn.

Ví dụ:
こんにちは — Konnichiwa — Xin chào`,className:"rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 leading-6 text-[var(--ink)]"}),l.jsx("span",{className:"font-normal text-[var(--mut)]",children:"Tối đa 20.000 ký tự; xuống dòng sẽ được giữ nguyên khi hiển thị."})]}),l.jsxs("div",{className:"flex flex-wrap gap-3",children:[l.jsx("button",{type:"submit",disabled:w||S||r.length===0,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:cursor-default disabled:opacity-50",children:w?"Đang lưu...":u?"Lưu thay đổi":"Tạo bài học"}),u&&l.jsx("button",{type:"button",onClick:V,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold",children:"Hủy chỉnh sửa"})]})]}),l.jsxs("section",{children:[l.jsx("h2",{className:"mb-3 text-lg font-bold",children:"Các bài học"}),S?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải..."}):o.length===0?l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:"Chặng này chưa có bài học nào."}):l.jsx("div",{className:"grid gap-2",children:o.map(b=>l.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3",children:[l.jsxs("div",{className:"min-w-0",children:[l.jsx("b",{className:"block truncate",children:b.title}),l.jsx("span",{className:"text-sm text-[var(--mut)]",children:b.unit})]}),l.jsx("button",{type:"button",onClick:()=>L(b),className:"min-h-10 shrink-0 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold hover:border-[var(--acc)]",children:"Sửa"})]},b.id))})]})]})}function I1(){const n=bn(),{unitIndex:e}=Yn(),[t,i]=p.useState(null);if(p.useEffect(()=>{let o=!0;return Promise.all([me.getUnits(n.code),me.getLessons(n.code)]).then(([s,h])=>{o&&i({units:s,lessons:h})}),()=>{o=!1}},[n.code]),!t)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải danh sách bài học..."});const a=Number(e),r=Number.isInteger(a)&&a>0?t.units[a-1]:void 0;if(!r)return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Không tìm thấy chặng học",sub:"Chặng này có thể đã được thay đổi."}),l.jsx(H,{to:`/${n.code}/path`,className:"font-bold text-[var(--acc)]",children:"Quay lại lộ trình"})]});const c=t.lessons.filter(o=>o.unit===r.t);return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:r.t,sub:`${c.length} bài học · Chọn một bài để bắt đầu.`}),c.length>0?l.jsx("div",{className:"grid gap-3",children:c.map((o,s)=>l.jsxs(H,{to:`/${n.code}/lesson/${o.id}`,className:"flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5",children:[l.jsx("span",{className:"grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--bg)] font-bold text-[var(--acc)]",children:s+1}),l.jsxs("span",{className:"min-w-0 flex-1",children:[l.jsx("b",{className:"block",children:o.title}),l.jsx("span",{className:"text-sm text-[var(--mut)]",children:"Mở bài học"})]}),l.jsx("span",{"aria-hidden":"true",className:"text-xl text-[var(--mut)]",children:"→"})]},o.id))}):l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:"Chặng này chưa có bài học."}),l.jsx(H,{to:`/${n.code}/path`,className:"mt-5 inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold text-[var(--ink)] no-underline hover:border-[var(--acc)]",children:"Quay lại lộ trình"})]})}function W1(){const n=Wt(),e=t=>{Sg(t),n(`/${t}`,{replace:!0})};return l.jsx("main",{className:"grid min-h-screen place-items-center bg-[var(--bg)] px-4 py-10 font-[var(--font-body)] text-[var(--ink)]",children:l.jsxs("section",{className:"w-full max-w-2xl",children:[l.jsx("p",{className:"mb-2 text-sm font-bold uppercase tracking-wide text-[var(--acc)]",children:"Lingo"}),l.jsx("h1",{className:"text-3xl font-extrabold sm:text-4xl",children:"Bạn muốn học ngôn ngữ nào?"}),l.jsx("p",{className:"mt-2 text-[var(--mut)]",children:"Hiện tại chỉ hỗ trợ học tiếng Nhật. Tiếng Anh sẽ được bổ sung sau."}),l.jsx("div",{className:"mt-6 grid gap-4",children:Tg.map(t=>l.jsxs("button",{type:"button",onClick:()=>e(t.code),className:"flex min-h-36 cursor-pointer items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-left transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:[l.jsx("span",{"aria-hidden":"true",className:"grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[var(--acc)] font-[var(--disp)] text-3xl font-bold text-[var(--onacc)]",children:t.logo}),l.jsxs("span",{children:[l.jsx("span",{className:"block text-lg font-bold",children:t.native}),l.jsx("span",{className:"mt-1 block text-sm text-[var(--mut)]",children:t.level})]})]},t.code))})]})})}const z1=[["私","わたし","Tôi","私は Hung です","My name is Hung"],["私たち","わたしたち","Chúng tôi"],["あなた","あなた","Bạn"],["あの人","あのひと","Người kia (cách nói thông thường)"],["あの方","あのかた","Vị kia (cách nói lịch sự)"],["皆さん","みなさん","Mọi người"],["～さん","～さん","Anh, chị, ông, bà..."],["～ちゃん","～ちゃん","Hậu tố gọi thân mật"],["～君","～くん","Hậu tố gọi thân mật cho nam"],["～人","～じん","Người mang quốc tịch..."],["先生","せんせい","Giáo viên, thầy cô (dùng để gọi giáo viên hoặc nói về người khác)"],["教師","きょうし","Giáo viên (nghề nghiệp; dùng khi nói về nghề của bản thân)"],["学生","がくせい","Học sinh, sinh viên"],["会社員","かいしゃいん","Nhân viên công ty nói chung"],["社員","しゃいん","Nhân viên thuộc một công ty cụ thể"],["銀行員","ぎんこういん","Nhân viên ngân hàng"],["医者","いしゃ","Bác sĩ"],["研究者","けんきゅうしゃ","Nhà nghiên cứu"],["エンジニア","エンジニア","Kỹ sư"],["大学","だいがく","Trường đại học"],["病院","びょういん","Bệnh viện"],["電気","でんき","Điện, đèn điện"],["アメリカ","アメリカ","Mỹ"],["イギリス","イギリス","Anh"],["インド","インド","Ấn Độ"],["インドネシア","インドネシア","Indonesia"],["韓国","かんこく","Hàn Quốc"],["タイ","タイ","Thái Lan"],["中国","ちゅうごく","Trung Quốc"],["ドイツ","ドイツ","Đức"],["日本","にほん","Nhật Bản","日本の文化が興味です","Tôi hứng thú với văn hoá nhật bản"],["フランス","フランス","Pháp"],["ブラジル","ブラジル","Brazil"],["誰","だれ","Ai (cách nói thông thường)"],["どなた","どなた","Ai (cách nói lịch sự)"],["～歳","～さい","～ tuổi"],["何歳","なんさい","Bao nhiêu tuổi"],["おいくつ","おいくつ","Bao nhiêu tuổi (lịch sự)"],["はい","はい","Vâng"],["いいえ","いいえ","Không"],["失礼ですが","しつれいですが","Xin lỗi, cho phép hỏi"],["お名前は","おなまえは","Tên bạn là gì?"],["初めまして","はじめまして","Rất vui được gặp lần đầu"],["どうぞよろしく","どうぞよろしく","Mong được giúp đỡ"],["お願いします","おねがいします","Xin nhờ, làm ơn"],["こちらは～さんです","こちらは～さんです","Đây là anh/chị..."],["～から来ました","～からきました","Tôi đến từ..."],["そうですか","そうですか","Vậy à, thế à"],["IMC","アイエムシー","Tên công ty"],["パワー電気","パワーでんき","Tên công ty"],["ブラジルエアー","ブラジルエアー","Tên hãng hàng không"],["AKC","エーケーシー","Tên tổ chức"],["神戸病院","こうべびょういん","Bệnh viện Kobe"],["さくら大学","さくらだいがく","Đại học Sakura"],["富士大学","ふじだいがく","Đại học Fuji"],["こんにちは","konichiwa","Xin chào"]],q1=[["これ","kore","Cái này (gần người nói; dùng độc lập)"],["それ","sore","Cái đó (gần người nghe; dùng độc lập)"],["あれ","are","Cái kia (xa cả hai; dùng độc lập)"],["この～","kono","～ này (đứng trước danh từ)"],["その～","sono","～ đó (đứng trước danh từ)"],["あの～","ano","～ kia (đứng trước danh từ)"],["本","ほん","Sách"],["辞書","じしょ","Từ điển"],["雑誌","ざっし","Tạp chí"],["新聞","しんぶん","Báo"],["ノート","nooto","Vở, sổ ghi chép"],["手帳","てちょう","Sổ tay"],["名刺","めいし","Danh thiếp"],["カード","kaado","Thẻ, card"],["テレホンカード","terehon kaado","Thẻ điện thoại"],["鉛筆","えんぴつ","Bút chì"],["ボールペン","boorupen","Bút bi"],["シャープペンシル","shaapu penshiru","Bút chì kim"],["かぎ","kagi","Chìa khóa"],["時計","とけい","Đồng hồ"],["傘","かさ","Ô, dù"],["かばん","kaban","Cặp, túi xách"],["テープ","teepu","Băng ghi âm"],["テープレコーダー","teepu rekoodaa","Máy ghi âm"],["CD","shiidii","Đĩa CD"],["テレビ","terebi","Tivi"],["ラジオ","rajio","Radio"],["カメラ","kamera","Máy ảnh"],["コンピューター","konpyuutaa","Máy tính"],["自動車","じどうしゃ","Ô tô"],["机","つくえ","Bàn"],["いす","isu","Ghế"],["チョコレート","chokoreeto","Sô-cô-la"],["コーヒー","koohii","Cà phê"],["お土産","おみやげ","Quà lưu niệm"],["英語","えいご","Tiếng Anh"],["日本語","にほんご","Tiếng Nhật"],["～語","～ご","Tiếng ～"],["何","なん","Cái gì (cách đọc thay đổi theo ngữ cảnh)"],["そう","そう","Như vậy, thế"],["違います","ちがいます","Không phải, sai rồi"],["そうですか","そうですか","Vậy à, ra là vậy"],["あのう","あのう","À… ừm… (ngập ngừng khi nói)"],["えっ","えっ","Hả? Ơ?"],["あ","あ","À!"],["どうぞ","どうぞ","Xin mời, đây ạ"],["どうも","どうも","Cảm ơn"],["ありがとう","ありがとう","Cảm ơn"],["ありがとうございます","ありがとうございます","Xin cảm ơn"],["どうもありがとうございます","どうもありがとうございます","Xin chân thành cảm ơn"],["ほんの気持ちです","ほんのきもちです","Đây chỉ là chút lòng thành"],["これからお世話になります","これからおせわになります","Từ nay mong được giúp đỡ"],["こちらこそよろしくお願いします","こちらこそよろしくおねがいします","Chính tôi mới là người mong được giúp đỡ"],["何","なに","Cái gì (cách đọc なに; cách đọc thay đổi theo ngữ cảnh)"]],O1=[["ここ","koko","Ở đây, chỗ này"],["そこ","soko","Ở đó, chỗ đó"],["あそこ","asoko","Ở kia, chỗ kia"],["どこ","doko","Ở đâu"],["こちら","kochira","Phía này, chỗ này (lịch sự)"],["そちら","sochira","Phía đó, chỗ đó (lịch sự)"],["あちら","achira","Phía kia, chỗ kia (lịch sự)"],["どちら","dochira","Phía nào, ở đâu (lịch sự)"],["教室","きょうしつ","Phòng học"],["食堂","しょくどう","Nhà ăn"],["事務所","じむしょ","Văn phòng"],["会議室","かいぎしつ","Phòng họp"],["受付","うけつけ","Quầy tiếp tân"],["ロビー","robii","Sảnh"],["部屋","へや","Căn phòng"],["トイレ","toire","Nhà vệ sinh"],["お手洗い","おてあらい","Nhà vệ sinh (lịch sự)"],["階段","かいだん","Cầu thang"],["エレベーター","erebeetaa","Thang máy"],["エスカレーター","esukareetaa","Thang cuốn"],["自動販売機","じどうはんばいき","Máy bán hàng tự động"],["国","くに","Đất nước"],["会社","かいしゃ","Công ty"],["うち","uchi","Nhà"],["電話","でんわ","Điện thoại"],["靴","くつ","Giày"],["ネクタイ","nekutai","Cà vạt"],["ワイン","wain","Rượu vang"],["タバコ","tabako","Thuốc lá"],["売り場","うりば","Quầy bán hàng"],["地下","ちか","Tầng hầm"],["～階","～かい／がい","Tầng thứ ～"],["何階","なんがい","Tầng mấy"],["～円","～えん","～ yên"],["百","ひゃく","100"],["千","せん","1.000"],["万","まん","10.000"],["いくら","ikura","Bao nhiêu tiền"],["いらっしゃいませ","irasshaimase","Xin kính chào quý khách"],["すみません","sumimasen","Xin lỗi, làm phiền"],["どうも","doumo","Cảm ơn"],["～を見せてください","～をみせてください","Hãy cho tôi xem ～"],["じゃ","ja","Vậy thì"],["～をください","～をください","Cho tôi ～"],["イタリア","itaria","Ý"],["スイス","suisu","Thụy Sĩ"],["フランス","furansu","Pháp"],["ジャカルタ","jakaruta","Jakarta"],["バンコク","bankoku","Bangkok"],["ベルリン","berurin","Berlin"]],U1=[["起きます","おきます","Thức dậy"],["寝ます","ねます","Ngủ, đi ngủ"],["働きます","はたらきます","Làm việc"],["休みます","やすみます","Nghỉ ngơi, nghỉ phép"],["勉強します","べんきょうします","Học tập"],["終わります","おわります","Kết thúc"],["デパート","depaato","Cửa hàng bách hóa"],["銀行","ぎんこう","Ngân hàng"],["郵便局","ゆうびんきょく","Bưu điện"],["図書館","としょかん","Thư viện"],["美術館","びじゅつかん","Bảo tàng mỹ thuật"],["今","いま","Bây giờ"],["～時","～じ","～ giờ"],["～分","～ふん／ぷん","～ phút"],["何時","なんじ","Mấy giờ"],["何分","なんぷん","Mấy phút"],["午前","ごぜん","Buổi sáng, AM"],["午後","ごご","Buổi chiều, PM"],["半","はん","Một nửa, rưỡi"],["朝","あさ","Buổi sáng"],["昼","ひる","Buổi trưa, ban ngày"],["晩","ばん","Buổi tối"],["夜","よる","Ban đêm"],["一昨日","おととい","Hôm kia"],["昨日","きのう","Hôm qua"],["今日","きょう","Hôm nay"],["明日","あした","Ngày mai"],["明後日","あさって","Ngày kia"],["今朝","けさ","Sáng nay"],["今晩","こんばん","Tối nay"],["休み","やすみ","Ngày nghỉ, kỳ nghỉ"],["昼休み","ひるやすみ","Nghỉ trưa"],["毎朝","まいあさ","Mỗi sáng"],["毎晩","まいばん","Mỗi tối"],["毎日","まいにち","Mỗi ngày"],["月曜日","げつようび","Thứ Hai"],["火曜日","かようび","Thứ Ba"],["水曜日","すいようび","Thứ Tư"],["木曜日","もくようび","Thứ Năm"],["金曜日","きんようび","Thứ Sáu"],["土曜日","どようび","Thứ Bảy"],["日曜日","にちようび","Chủ Nhật"],["何曜日","なんようび","Thứ mấy?"],["番号","ばんごう","Số, số hiệu"],["何番","なんばん","Số mấy?"],["～から","kara","Từ ～"],["～まで","made","Đến ～"],["～と～","to","Và ～"],["そちら","sochira","Phía bạn, chỗ bạn"],["大変ですね","たいへんですね","Vất vả nhỉ"],["104","いちれいよん","Tổng đài tra cứu số điện thoại"],["お問い合わせの番号","おといあわせのばんごう","Số điện thoại cần tra cứu"],["どうもありがとうございました","doumo arigatou gozaimashita","Xin chân thành cảm ơn"],["ありがとうございました","arigatou gozaimashita","Xin cảm ơn"],["映画","えいが","Phim"],["会議","かいぎ","Cuộc họp"]],F1=[["行きます","いきます","Đi"],["来ます","きます","Đến"],["帰ります","かえります","Về, trở về"],["学校","がっこう","Trường học"],["駅","えき","Nhà ga"],["スーパー","スーパー","Siêu thị"],["飛行機","ひこうき","Máy bay"],["船","ふね","Tàu thủy, thuyền"],["電車","でんしゃ","Tàu điện"],["地下鉄","ちかてつ","Tàu điện ngầm"],["新幹線","しんかんせん","Tàu Shinkansen"],["バス","バス","Xe buýt"],["タクシー","タクシー","Taxi"],["自転車","じてんしゃ","Xe đạp"],["歩いて","あるいて","Đi bộ"],["人","ひと","Người"],["友達","ともだち","Bạn bè"],["彼","かれ","Anh ấy, bạn trai"],["彼女","かのじょ","Cô ấy, bạn gái"],["家族","かぞく","Gia đình"],["一人で","ひとりで","Một mình"],["先週","せんしゅう","Tuần trước"],["今週","こんしゅう","Tuần này"],["来週","らいしゅう","Tuần sau"],["先月","せんげつ","Tháng trước"],["今月","こんげつ","Tháng này"],["来月","らいげつ","Tháng sau"],["去年","きょねん","Năm ngoái"],["今年","ことし","Năm nay"],["来年","らいねん","Năm sau"],["～年","～ねん","Năm ～"],["何年","なんねん","Năm nào, mấy năm"],["～月","～がつ","Tháng ～"],["何月","なんがつ","Tháng mấy"],["1日","ついたち","Ngày mùng 1"],["2日","ふつか","Ngày mùng 2"],["3日","みっか","Ngày mùng 3"],["4日","よっか","Ngày mùng 4"],["5日","いつか","Ngày mùng 5"],["6日","むいか","Ngày mùng 6"],["7日","なのか","Ngày mùng 7"],["8日","ようか","Ngày mùng 8"],["9日","ここのか","Ngày mùng 9"],["10日","とおか","Ngày mùng 10"],["14日","じゅうよっか","Ngày 14"],["20日","はつか","Ngày 20"],["24日","にじゅうよっか","Ngày 24"],["～日","～にち","Ngày ～"],["何日","なんにち","Ngày mấy, bao nhiêu ngày"],["いつ","いつ","Khi nào"],["誕生日","たんじょうび","Sinh nhật"],["普通","ふつう","Tàu thường"],["急行","きゅうこう","Tàu tốc hành"],["特急","とっきゅう","Tàu tốc hành đặc biệt"],["次","つぎ","Tiếp theo"],["～番線","～ばんせん","Sân ga số ～"],["どういたしまして","どういたしまして","Không có gì"],["そうですね","そうですね","Đúng vậy nhỉ"]],Q1=[["食べます","たべます","Ăn"],["飲みます","のみます","Uống"],["吸います","すいます","Hút (thuốc)"],["見ます","みます","Xem, nhìn"],["聞きます","ききます","Nghe"],["読みます","よみます","Đọc"],["書きます","かきます","Viết, vẽ"],["買います","かいます","Mua"],["撮ります","とります","Chụp (ảnh)"],["します","します","Làm"],["会います","あいます","Gặp"],["ごはん","ごはん","Cơm, bữa ăn"],["朝ごはん","あさごはん","Bữa sáng"],["昼ごはん","ひるごはん","Bữa trưa"],["晩ごはん","ばんごはん","Bữa tối"],["パン","pan","Bánh mì"],["卵","たまご","Trứng"],["肉","にく","Thịt"],["魚","さかな","Cá"],["野菜","やさい","Rau"],["果物","くだもの","Hoa quả"],["水","みず","Nước"],["お茶","おちゃ","Trà xanh"],["紅茶","こうちゃ","Trà đen"],["牛乳","ぎゅうにゅう","Sữa bò"],["ミルク","miruku","Sữa"],["ジュース","juusu","Nước ép, nước ngọt"],["ビール","biiru","Bia"],["お酒","おさけ","Rượu"],["たばこ","tabako","Thuốc lá"],["手紙","てがみ","Thư"],["レポート","repooto","Báo cáo"],["写真","しゃしん","Ảnh"],["ビデオ","bideo","Video"],["映画","えいが","Phim"],["CD","シーディー","Đĩa CD"],["店","みせ","Cửa hàng"],["レストラン","resutoran","Nhà hàng"],["庭","にわ","Vườn"],["宿題","しゅくだい","Bài tập về nhà"],["テニス","tenisu","Quần vợt"],["サッカー","sakkaa","Bóng đá"],["野球","やきゅう","Bóng chày"],["お花見","おはなみ","Ngắm hoa anh đào"],["何","なに","Cái gì"],["一緒に","いっしょに","Cùng nhau"],["ちょっと","chotto","Một chút, một lát"],["いつも","itsumo","Luôn luôn, thường xuyên"],["時々","ときどき","Thỉnh thoảng"],["それから","sorekara","Sau đó, và rồi"],["ええ","ee","Vâng, ừ"],["いいですね","いいですね","Hay đấy, tốt đấy"],["わかりました","わかりました","Tôi hiểu rồi"],["何ですか","なんですか","Cái gì vậy?"],["じゃ、また","じゃ、また","Vậy nhé, hẹn gặp lại"]],G1=[["切ります","きります","Cắt"],["送ります","おくります","Gửi"],["あげます","あげます","Cho, tặng"],["もらいます","もらいます","Nhận"],["貸します","かします","Cho mượn"],["借ります","かります","Mượn"],["教えます","おしえます","Dạy, chỉ bảo"],["習います","ならいます","Học, học từ ai"],["かけます","かけます","Gọi (điện thoại)"],["手","て","Tay"],["箸","はし","Đũa"],["スプーン","スプーン","Thìa"],["ナイフ","ナイフ","Dao"],["フォーク","フォーク","Nĩa"],["はさみ","はさみ","Kéo"],["パソコン","パソコン","Máy tính cá nhân"],["ケータイ","ケータイ","Điện thoại di động"],["メール","メール","Email"],["年賀状","ねんがじょう","Thiệp chúc mừng năm mới"],["パンチ","パンチ","Dụng cụ đục lỗ giấy"],["ホッチキス","ホッチキス","Dập ghim"],["セロテープ","セロテープ","Băng dính trong"],["消しゴム","けしゴム","Cục tẩy"],["紙","かみ","Giấy"],["花","はな","Hoa"],["シャツ","シャツ","Áo sơ mi"],["プレゼント","プレゼント","Quà tặng"],["荷物","にもつ","Hành lý, đồ đạc"],["お金","おかね","Tiền"],["切符","きっぷ","Vé"],["クリスマス","クリスマス","Giáng sinh"],["父","ちち","Bố mình (dùng khi nói với người khác)"],["母","はは","Mẹ mình (dùng khi nói với người khác)"],["お父さん","おとうさん","Bố người khác hoặc cách gọi bố"],["お母さん","おかあさん","Mẹ người khác hoặc cách gọi mẹ"],["もう","もう","Đã, rồi"],["まだ","まだ","Vẫn chưa"],["これから","これから","Từ bây giờ, từ nay"],["～すてきですね","～すてきですね","Thật tuyệt vời nhỉ!"],["いらっしゃい","いらっしゃい","Hoan nghênh, chào mừng"],["どうぞお上がりください","どうぞおあがりください","Xin mời vào nhà"],["失礼します","しつれいします","Xin phép, thất lễ"],["～はいかがですか","～はいかがですか","Bạn dùng ～ nhé?"],["いただきます","いただきます","Tôi xin phép dùng bữa/nhận"],["ごちそうさまでした","ごちそうさまでした","Cảm ơn vì bữa ăn"],["旅行","りょこう","Du lịch, chuyến đi"],["お土産","おみやげ","Quà lưu niệm"],["ヨーロッパ","ヨーロッパ","Châu Âu"],["スペイン","スペイン","Tây Ban Nha"]],X1=[["ハンサム（な）","hansamu","Đẹp trai"],["きれい（な）","kirei","Đẹp, sạch sẽ"],["静か（な）","しずか","Yên tĩnh"],["にぎやか（な）","nigiyaka","Náo nhiệt, nhộn nhịp"],["有名（な）","ゆうめい","Nổi tiếng"],["親切（な）","しんせつ","Tốt bụng, tử tế"],["元気（な）","げんき","Khỏe mạnh, năng động"],["暇（な）","ひま","Rảnh rỗi"],["便利（な）","べんり","Tiện lợi"],["すてき（な）","suteki","Tuyệt vời, đẹp, dễ thương"],["大きい","おおきい","To, lớn"],["小さい","ちいさい","Nhỏ"],["新しい","あたらしい","Mới"],["古い","ふるい","Cũ"],["いい（よい）","ii（yoi）","Tốt"],["悪い","わるい","Xấu, không tốt"],["暑い","あつい","Nóng (thời tiết)"],["寒い","さむい","Lạnh (thời tiết)"],["冷たい","つめたい","Lạnh (khi chạm vào)"],["難しい","むずかしい","Khó"],["易しい","やさしい","Dễ"],["高い","たかい","Cao, đắt"],["安い","やすい","Rẻ"],["低い","ひくい","Thấp"],["おもしろい","omoshiroi","Thú vị"],["おいしい","oishii","Ngon"],["忙しい","いそがしい","Bận rộn"],["楽しい","たのしい","Vui vẻ, thú vị"],["白い","しろい","Trắng"],["黒い","くろい","Đen"],["赤い","あかい","Đỏ"],["青い","あおい","Xanh"],["桜","さくら","Hoa anh đào"],["山","やま","Núi"],["町","まち","Thị trấn, thành phố"],["食べ物","たべもの","Đồ ăn, thức ăn"],["車","くるま","Ô tô, xe"],["所","ところ","Nơi, địa điểm"],["寮","りょう","Ký túc xá"],["勉強","べんきょう","Việc học"],["生活","せいかつ","Cuộc sống, sinh hoạt"],["とても","totemo","Rất"],["あまり","amari","Không ... lắm (đi với phủ định)"],["そして","soshite","Và, hơn nữa"],["～が、～","ga","Nhưng, tuy nhiên"],["お元気ですか","おげんきですか","Bạn có khỏe không?"],["そうですね","sou desu ne","Để tôi xem nào / Đúng vậy nhỉ"],["日本の生活に慣れましたか","にほんのせいかつになれましたか","Bạn đã quen với cuộc sống ở Nhật chưa?"],["もういっぱい いかがですか","mou ippai ikaga desu ka","Bạn dùng thêm một ly nữa nhé?"],["いいえ、けっこうです","iie, kekkou desu","Không, cảm ơn, tôi đủ rồi"],["もう～ですね","mou ... desu ne","Đã ... rồi nhỉ"],["そろそろ失礼します","そろそろしつれいします","Đã đến lúc tôi xin phép về"],["またいらっしゃってください","mata irasshatte kudasai","Lần sau hãy ghé chơi nhé"]],J1=[["分かります","わかります","Hiểu"],["あります","あります","Có, sở hữu"],["好き（な）","すき","Thích"],["嫌い（な）","きらい","Ghét, không thích"],["上手（な）","じょうず","Giỏi, khéo"],["下手（な）","へた","Kém, vụng"],["料理","りょうり","Món ăn, nấu ăn"],["飲み物","のみもの","Đồ uống"],["スポーツ","スポーツ","Thể thao"],["野球","やきゅう","Bóng chày"],["ダンス","ダンス","Khiêu vũ"],["旅行","りょこう","Du lịch"],["音楽","おんがく","Âm nhạc"],["歌","うた","Bài hát"],["クラシック","クラシック","Nhạc cổ điển"],["ジャズ","ジャズ","Nhạc Jazz"],["コンサート","コンサート","Buổi hòa nhạc"],["カラオケ","カラオケ","Karaoke"],["歌舞伎","かぶき","Kabuki, kịch truyền thống Nhật Bản"],["絵","え","Tranh, hình vẽ"],["字","じ","Chữ, ký tự"],["漢字","かんじ","Chữ Hán"],["ひらがな","ひらがな","Chữ Hiragana"],["かたかな","カタカナ","Chữ Katakana"],["ローマ字","ローマじ","Chữ La-tinh"],["細かいお金","こまかいおかね","Tiền lẻ"],["チケット","チケット","Vé"],["時間","じかん","Thời gian"],["用事","ようじ","Việc bận, công chuyện"],["約束","やくそく","Cuộc hẹn, lời hứa"],["アルバイト","アルバイト","Công việc làm thêm"],["ご主人","ごしゅじん","Chồng của người khác"],["夫","おっと","Chồng mình"],["主人","しゅじん","Chồng mình"],["奥さん","おくさん","Vợ của người khác"],["妻","つま","Vợ mình"],["家内","かない","Vợ mình"],["子ども","こども","Con, trẻ em"],["よく","よく","Tốt, rõ; thường xuyên"],["だいたい","だいたい","Đại khái, hầu hết"],["たくさん","たくさん","Nhiều"],["少し","すこし","Một chút, một ít"],["全然","ぜんぜん","Hoàn toàn không (đi với phủ định)"],["早く","はやく","Sớm"],["速く","はやく","Nhanh"],["～から","～から","Vì, bởi vì"],["どうして","どうして","Tại sao"],["貸してください","かしてください","Hãy cho tôi mượn"],["いいですよ","いいですよ","Được chứ"],["残念ですね","ざんねんですね","Tiếc quá nhỉ"],["ああ","ああ","À, ồ"],["すみません","すみません","Xin lỗi"],["一緒にいかがですか","いっしょにいかがですか","Cùng tham gia nhé?"],["～はちょっと……","～はちょっと……","～ thì hơi khó… (từ chối tế nhị)"],["だめですか","だめですか","Không được sao?"],["また今度お願いします","またこんどおねがいします","Hẹn lần sau nhé"]],Y1=[["あります","あります","Có, tồn tại (đồ vật)"],["います","います","Có, tồn tại (người, động vật)"],["いろいろ（な）","いろいろ","Nhiều loại, đa dạng"],["男の人","おとこのひと","Người đàn ông"],["女の人","おんなのひと","Người phụ nữ"],["男の子","おとこのこ","Bé trai, con trai"],["女の子","おんなのこ","Bé gái, con gái"],["犬","いぬ","Chó"],["猫","ねこ","Mèo"],["パンダ","パンダ","Gấu trúc"],["象","ぞう","Voi"],["木","き","Cây, gỗ"],["物","もの","Đồ vật, sự vật"],["フィルム","フィルム","Cuộn phim"],["電池","でんち","Pin"],["箱","はこ","Hộp"],["スイッチ","スイッチ","Công tắc"],["冷蔵庫","れいぞうこ","Tủ lạnh"],["テーブル","テーブル","Bàn"],["ベッド","ベッド","Giường"],["棚","たな","Kệ, giá"],["ドア","ドア","Cửa ra vào"],["窓","まど","Cửa sổ"],["ポスト","ポスト","Hòm thư"],["ビル","ビル","Tòa nhà"],["ATM","エーティーエム","Máy rút tiền tự động"],["コンビニ","コンビニ","Cửa hàng tiện lợi"],["公園","こうえん","Công viên"],["喫茶店","きっさてん","Quán cà phê"],["～屋","～や","Cửa hàng bán ～"],["乗り場","のりば","Bến, điểm lên xe"],["県","けん","Tỉnh"],["上","うえ","Trên"],["下","した","Dưới"],["前","まえ","Phía trước"],["後ろ","うしろ","Phía sau"],["右","みぎ","Bên phải"],["左","ひだり","Bên trái"],["中","なか","Bên trong"],["外","そと","Bên ngoài"],["隣","となり","Bên cạnh"],["近く","ちかく","Gần"],["間","あいだ","Ở giữa, khoảng giữa"],["奥","おく","Phía trong cùng, sâu bên trong"],["～や～など","～や～など","～ và ～, vân vân"],["一番","いちばん","Nhất, nhất là"],["～段目","～だんめ","Ngăn, tầng thứ ～"],["一番下","いちばんした","Dưới cùng"],["コーナー","コーナー","Quầy, khu vực"],["ナンプラー","ナンプラー","Nước mắm Thái"],["どうもすみません","どうもすみません","Cảm ơn nhiều (tùy ngữ cảnh)"]],Z1=[["います","います","Có (con), ở"],["かかります","かかります","Mất, tốn (thời gian, tiền bạc)"],["休みます","やすみます","Nghỉ (làm, học)"],["一つ","ひとつ","Một cái"],["二つ","ふたつ","Hai cái"],["三つ","みっつ","Ba cái"],["四つ","よっつ","Bốn cái"],["五つ","いつつ","Năm cái"],["六つ","むっつ","Sáu cái"],["七つ","ななつ","Bảy cái"],["八つ","やっつ","Tám cái"],["九つ","ここのつ","Chín cái"],["十","とお","Mười cái"],["幾つ","いくつ","Bao nhiêu cái?"],["一人","ひとり","Một người"],["二人","ふたり","Hai người"],["～人","～にん","～ người"],["～台","～だい","Đếm máy móc, xe cộ","車が三台あります。","Có 3 chiếc xe."],["～枚","～まい","Đếm vật mỏng, phẳng","切手を五枚買いました。","Tôi đã mua 5 con tem."],["～回","～かい","Đếm số lần"],["～時間","～じかん","Tiếng, giờ"],["～週間","～しゅうかん","Tuần","一週間休みます。","Tôi nghỉ một tuần."],["～か月","～かげつ","Tháng"],["～年","～ねん","Năm"],["林檎","りんご","Táo"],["蜜柑","みかん","Quýt"],["サンドイッチ","サンドイッチ","Bánh sandwich"],["カレーライス","カレーライス","Cơm cà ri"],["アイスクリーム","アイスクリーム","Kem"],["切手","きって","Tem thư"],["葉書","はがき","Bưu thiếp"],["封筒","ふうとう","Phong bì"],["両親","りょうしん","Bố mẹ"],["兄弟","きょうだい","Anh chị em"],["兄","あに","Anh trai (của mình)"],["お兄さん","おにいさん","Anh trai (của người khác)"],["姉","あね","Chị gái (của mình)"],["お姉さん","おねえさん","Chị gái (của người khác)"],["弟","おとうと","Em trai (của mình)"],["弟さん","おとうとさん","Em trai (của người khác)"],["妹","いもうと","Em gái (của mình)"],["妹さん","いもうとさん","Em gái (của người khác)"],["外国","がいこく","Nước ngoài"],["留学生","りゅうがくせい","Du học sinh"],["クラス","クラス","Lớp học"],["～ぐらい","～ぐらい","Khoảng, chừng"],["どのくらい","どのくらい","Bao lâu, khoảng bao nhiêu"],["全部で","ぜんぶで","Tổng cộng"],["みんな","みんな","Tất cả, mọi người"],["～だけ","～だけ","Chỉ, chỉ có"]],nf=[["簡単（な）","かんたん（な）","Đơn giản, dễ"],["近い","ちかい","Gần"],["遠い","とおい","Xa"],["速い","はやい","Nhanh"],["早い","はやい","Sớm"],["遅い","おそい","Chậm, muộn"],["多い","おおい","Nhiều (người)"],["少ない","すくない","Ít (người)"],["暖かい","あたたかい","Ấm (thời tiết)"],["温かい","あたたかい","Ấm (đồ ăn, đồ vật)"],["涼しい","すずしい","Mát mẻ"],["甘い","あまい","Ngọt"],["辛い","からい","Cay"],["重い","おもい","Nặng"],["軽い","かるい","Nhẹ"],["いい","いい","Tốt, được; chọn (cái gì)"],["季節","きせつ","Mùa"],["春","はる","Mùa xuân"],["夏","なつ","Mùa hè"],["秋","あき","Mùa thu"],["冬","ふゆ","Mùa đông"],["天気","てんき","Thời tiết"],["雨","あめ","Mưa"],["雪","ゆき","Tuyết"],["曇り","くもり","Trời nhiều mây, âm u"],["海","うみ","Biển"],["世界","せかい","Thế giới"],["紅葉","もみじ","Lá đỏ mùa thu, lá phong"],["ホテル","ホテル","Khách sạn"],["空港","くうこう","Sân bay"],["パーティー","パーティー","Bữa tiệc"],["お祭り","おまつり","Lễ hội"],["すき焼き","すきやき","Sukiyaki (lẩu Nhật)"],["刺身","さしみ","Sashimi"],["お寿司","おすし","Sushi"],["天ぷら","てんぷら","Tempura"],["豚肉","ぶたにく","Thịt lợn"],["鶏肉","とりにく","Thịt gà"],["牛肉","ぎゅうにく","Thịt bò"],["レモン","レモン","Chanh vàng"],["生け花","いけばな","Nghệ thuật cắm hoa"],["どちら","どちら","Cái nào (trong hai lựa chọn); phía nào"],["どちらも","どちらも","Cả hai"],["一番","いちばん","Nhất, nhất là"],["ずっと","ずっと","Hơn hẳn; suốt"],["初めて","はじめて","Lần đầu tiên"],["でも","でも","Nhưng, tuy nhiên"],["ただいま","ただいま","Tôi về rồi đây"],["お帰りなさい","おかえりなさい","Mừng bạn đã về"],["すごいですね","すごいですね","Ghê quá nhỉ, tuyệt quá nhỉ"],["疲れました","つかれました","Tôi mệt rồi"],["祇園祭","ぎおんまつり","Lễ hội Gion ở Kyoto"],["香港","ホンコン","Hồng Kông"],["シンガポール","シンガポール","Singapore"],["毎日屋","まいにちや","Tên siêu thị giả định"],["ABCストア","エービーシーストア","Tên cửa hàng giả định"],["ジャパン","ジャパン","Tên siêu thị giả định"]],ef=[["遊びます","あそびます","Chơi, vui chơi"],["泳ぎます","およぎます","Bơi"],["迎えます","むかえます","Đón"],["疲れます","つかれます","Mệt"],["出します","だします","Gửi, đưa ra"],["入ります","はいります","Đi vào"],["出ます","でます","Đi ra, rời khỏi"],["結婚します","けっこんします","Kết hôn"],["買い物します","かいものします","Mua sắm"],["食事します","しょくじします","Ăn cơm, dùng bữa"],["散歩します","さんぽします","Đi dạo"],["大変（な）","たいへん（な）","Vất vả, khó khăn"],["欲しい","ほしい","Muốn có"],["寂しい","さびしい","Buồn, cô đơn"],["広い","ひろい","Rộng"],["狭い","せまい","Chật, hẹp"],["市役所","しやくしょ","Tòa thị chính, ủy ban thành phố"],["プール","プール","Bể bơi"],["川","かわ","Sông"],["経済","けいざい","Kinh tế"],["美術","びじゅつ","Mỹ thuật"],["釣り","つり","Việc câu cá"],["スキー","スキー","Trượt tuyết"],["会議","かいぎ","Cuộc họp"],["登録","とうろく","Việc đăng ký"],["週末","しゅうまつ","Cuối tuần"],["～ごろ","～ごろ","Khoảng (thời gian)"],["何か","なにか","Cái gì đó"],["どこか","どこか","Nơi nào đó"],["お腹が空きます","おなかがすきます","Đói bụng"],["喉が渇きます","のどがかわきます","Khát nước"],["いっぱい","いっぱい","Đầy, một cốc/một ly"],["ご注文","ごちゅうもん","Gọi món, đặt hàng"],["定食","ていしょく","Suất cơm, cơm phần"],["牛丼","ぎゅうどん","Cơm thịt bò"],["少々","しょうしょう","Một chút, một lát"],["お待ちください","おまちください","Xin vui lòng đợi"]],tf=[["消します","けします","Tắt (điện, máy điều hòa)"],["急ぎます","いそぎます","Vội, gấp"],["待ちます","まちます","Đợi, chờ"],["持ちます","もちます","Mang, cầm, xách"],["取ります","とります","Lấy"],["手伝います","てつだいます","Giúp đỡ"],["呼びます","よびます","Gọi"],["話します","はなします","Nói, nói chuyện"],["使います","つかいます","Sử dụng"],["止めます","とめます","Dừng, đỗ xe"],["曲がります","まがります","Rẽ, quẹo"],["座ります","すわります","Ngồi"],["立ちます","たちます","Đứng"],["降ります","ふります","Rơi, đổ (mưa, tuyết)"],["つけます","つけます","Bật (điện, máy điều hòa)"],["開けます","あけます","Mở (cửa, cửa sổ)"],["閉めます","しめます","Đóng (cửa, cửa sổ)"],["見せます","みせます","Cho xem, trình bày"],["教えます","おしえます","Cho biết, chỉ dẫn"],["入ります","はいります","Đi vào (động từ nhóm I)"],["出ます","でます","Đi ra, rời khỏi (động từ nhóm II)"],["コピーします","コピーします","Sao chép, photocopy"],["電気","でんき","Điện, đèn điện"],["エアコン","エアコン","Máy điều hòa"],["パスポート","パスポート","Hộ chiếu"],["名前","なまえ","Tên"],["住所","じゅうしょ","Địa chỉ"],["地図","ちず","Bản đồ"],["塩","しお","Muối"],["砂糖","さとう","Đường"],["問題","もんだい","Câu hỏi, vấn đề"],["答え","こたえ","Câu trả lời, đáp án"],["読み方","よみかた","Cách đọc"],["～方","～かた","Cách làm, cách thức"],["ゆっくり","ゆっくり","Chậm rãi, từ từ"],["すぐ","すぐ","Ngay lập tức"],["また","また","Lại, một lần nữa"],["後で","あとで","Sau đó, lát nữa"],["もう少し","もうすこし","Thêm một chút nữa"],["もう","もう","Đã, rồi; thêm nữa"],["さあ","さあ","Nào, thôi nào"],["あれ？","あれ？","Ơ? Ủa?"],["信号","しんごう","Đèn tín hiệu giao thông"],["右へ曲がってください","みぎへまがってください","Hãy rẽ phải"],["これでお願いします","これでおねがいします","Xin gửi số tiền này / Làm ơn tính bằng số tiền này"],["お釣り","おつり","Tiền thừa, tiền thối lại"],["緑","みどり","Màu xanh lá cây"]],af=[["立ちます","たちます","Đứng"],["座ります","すわります","Ngồi"],["使います","つかいます","Sử dụng"],["置きます","おきます","Đặt, để"],["作ります","つくります","Làm, chế tạo, sản xuất"],["売ります","うります","Bán"],["知ります","しります","Biết, tìm hiểu được"],["住みます","すみます","Sống, cư trú"],["研究します","けんきゅうします","Nghiên cứu"],["思い出します","おもいだします","Nhớ lại, hồi tưởng"],["いらっしゃいます","いらっしゃいます","Có, ở (kính ngữ của います)"],["資料","しりょう","Tài liệu, tư liệu"],["カタログ","カタログ","Ca-ta-lô"],["時刻表","じこくひょう","Bảng giờ tàu, thời gian biểu"],["服","ふく","Quần áo"],["製品","せいひん","Sản phẩm"],["ソフト","ソフト","Phần mềm"],["電子辞書","でんしじしょ","Từ điển điện tử"],["経済","けいざい","Kinh tế"],["市役所","しやくしょ","Tòa thị chính"],["高校","こうこう","Trường trung học phổ thông"],["歯医者","はいしゃ","Nha sĩ"],["床屋","とこや","Tiệm cắt tóc"],["プレイガイド","プレイガイド","Quầy bán vé"],["独身","どくしん","Độc thân"],["専門","せんもん","Chuyên môn"],["特に","とくに","Đặc biệt, nhất là"],["皆さん","みなさん","Mọi người, quý vị"],["ご家族","ごかぞく","Gia đình (cách nói lịch sự về gia đình người khác)"],["すみません","すみません","Xin lỗi"],["大阪","おおさか","Osaka"],["日本橋","にっぽんばし","Nipponbashi (khu phố ở Osaka)"],["みんなのインタビュー","みんなのインタビュー","Phỏng vấn mọi người (tên mục hội thoại)"]],rf=[["乗ります","のります","Lên, đi (tàu, xe)"],["降ります","おります","Xuống (tàu, xe)"],["乗り換えます","のりかえます","Chuyển, đổi (tàu, xe)"],["浴びます","あびます","Tắm (vòi hoa sen)"],["入れます","いれます","Cho vào, bỏ vào"],["出します","だします","Lấy ra, đưa ra"],["下ろします","おろします","Rút (tiền)"],["入ります","はいります","Vào, nhập học"],["出ます","でます","Ra, tốt nghiệp"],["やめます","やめます","Bỏ, thôi (việc)"],["押します","おします","Bấm, ấn"],["飲みます","のみます","Uống"],["始めます","はじめます","Bắt đầu"],["見学します","けんがくします","Tham quan, kiến tập"],["電話します","でんわします","Gọi điện thoại"],["若い","わかい","Trẻ"],["長い","ながい","Dài"],["短い","みじかい","Ngắn"],["明るい","あかるい","Sáng, sáng sủa"],["暗い","くらい","Tối, tối tăm"],["背が高い","せがたかい","Cao (chỉ chiều cao người)"],["頭がいい","あたまがいい","Thông minh"],["体","からだ","Cơ thể"],["頭","あたま","Đầu"],["髪","かみ","Tóc"],["顔","かお","Mặt"],["目","め","Mắt"],["耳","みみ","Tai"],["鼻","はな","Mũi"],["口","くち","Miệng"],["歯","は","Răng"],["お腹","おなか","Bụng"],["足","あし","Chân, bàn chân"],["背","せ","Chiều cao, vóc dáng"],["サービス","サービス","Dịch vụ"],["ジョギング","ジョギング","Chạy bộ"],["シャワー","シャワー","Vòi hoa sen"],["緑","みどり","Màu xanh lá cây"],["お寺","おてら","Chùa"],["神社","じんじゃ","Đền Thần đạo"],["留学生","りゅうがくせい","Du học sinh"],["～番","～ばん","Số thứ tự"],["どうやって","どうやって","Bằng cách nào, làm thế nào"],["どの～","どの～","... nào (đứng trước danh từ)"],["どれ","どれ","Cái nào (trong ba cái trở lên)"],["いいえ、まだまだです","いいえ、まだまだです","Không, tôi vẫn còn kém lắm"],["お引き出しですか","おひきだしですか","Anh/chị muốn rút tiền phải không?"],["まず","まず","Trước hết"],["キャッシュカード","キャッシュカード","Thẻ ATM"],["暗証番号","あんしょうばんごう","Mã PIN"],["次に","つぎに","Tiếp theo"],["金額","きんがく","Số tiền"],["確認","かくにん","Xác nhận, kiểm tra"],["ボタン","ボタン","Nút bấm"]],lf=[["覚えます","おぼえます","Nhớ, ghi nhớ, học thuộc"],["忘れます","わすれます","Quên"],["なくします","なくします","Làm mất, đánh mất"],["出します","だします","Nộp (báo cáo), đưa ra"],["払います","はらいます","Trả tiền, thanh toán"],["返します","かえします","Trả lại"],["出かけます","でかけます","Ra ngoài"],["脱ぎます","ぬぎます","Cởi (quần áo, giày dép)"],["持って行きます","もっていきます","Mang đi"],["持って来ます","もってきます","Mang đến"],["心配します","しんぱいします","Lo lắng"],["残業します","ざんぎょうします","Làm thêm giờ, tăng ca"],["出張します","しゅっちょうします","Đi công tác"],["飲みます","のみます","Uống (thuốc)"],["入ります","はいります","Vào (bồn tắm), tắm bồn"],["大切（な）","たいせつ（な）","Quan trọng, quý giá"],["大丈夫（な）","だいじょうぶ（な）","Không sao, ổn"],["危ない","あぶない","Nguy hiểm"],["問題","もんだい","Vấn đề, câu hỏi"],["答え","こたえ","Câu trả lời, đáp án"],["禁煙","きんえん","Cấm hút thuốc"],["健康保険証","けんこうほけんしょう","Thẻ bảo hiểm y tế"],["風邪","かぜ","Cảm lạnh"],["熱","ねつ","Sốt, thân nhiệt"],["病気","びょうき","Bệnh, ốm"],["薬","くすり","Thuốc"],["お風呂","おふろ","Bồn tắm, việc tắm bồn"],["上着","うわぎ","Áo khoác, áo mặc ngoài"],["下着","したぎ","Đồ lót"],["喉","のど","Cổ họng"],["～までに","～までに","Trước thời hạn, chậm nhất là"],["ですから","ですから","Vì vậy, do đó"],["どうしましたか","どうしましたか","Bạn bị làm sao vậy?"],["2、3日","に、さんにち","Hai, ba ngày; vài ngày"],["それから","それから","Sau đó, tiếp theo"],["お大事に","おだいじに","Chúc mau khỏe, giữ gìn sức khỏe"],["無理をしないでください","むりをしないでください","Đừng cố quá sức"],["どうしたんですか","どうしたんですか","Có chuyện gì vậy?"]],cf=[["できます","できます","Có thể, có khả năng"],["洗います","あらいます","Rửa"],["弾きます","ひきます","Chơi nhạc cụ (đàn piano, guitar...)"],["歌います","うたいます","Hát"],["集めます","あつめます","Sưu tập, thu thập"],["捨てます","すてます","Vứt, bỏ đi"],["換えます","かえます","Đổi, thay thế"],["運転します","うんてんします","Lái xe"],["予約します","よやくします","Đặt trước, đặt chỗ"],["見学します","けんがくします","Tham quan để học tập, tìm hiểu"],["趣味","しゅみ","Sở thích"],["日記","にっき","Nhật ký"],["お祈り","おいのり","Việc cầu nguyện"],["動物","どうぶつ","Động vật"],["馬","うま","Ngựa"],["牧場","ぼくじょう","Trang trại chăn nuôi"],["ピアノ","ピアノ","Đàn piano"],["インターネット","インターネット","Internet"],["～メートル","～メートル","Mét"],["現金","げんきん","Tiền mặt"],["課長","かちょう","Trưởng nhóm, trưởng bộ phận"],["部長","ぶちょう","Trưởng phòng"],["社長","しゃちょう","Giám đốc, chủ tịch công ty"],["国際～","こくさい～","Quốc tế～"],["特に","とくに","Đặc biệt là"],["へえ","へえ","Thế à! À, vậy sao!"],["なかなか","なかなか","Khá, tương đối; mãi mà không (khi đi với phủ định)"],["ぜひ","ぜひ","Nhất định, rất mong"],["本当ですか","ほんとうですか","Thật vậy sao?"],["それは面白いですね","それはおもしろいですね","Điều đó thú vị nhỉ"]],of=[["登ります","のぼります","Leo, trèo (núi)"],["泊まります","とまります","Trọ, lưu trú (ở khách sạn)"],["掃除します","そうじします","Dọn dẹp, vệ sinh"],["洗濯します","せんたくします","Giặt giũ"],["練習します","れんしゅうします","Luyện tập, thực hành"],["なります","なります","Trở nên, trở thành"],["眠い","ねむい","Buồn ngủ"],["強い","つよい","Mạnh, khỏe"],["弱い","よわい","Yếu"],["練習","れんしゅう","Sự luyện tập"],["ゴルフ","ゴルフ","Môn golf"],["相撲","すもう","Đấu vật Sumo"],["パチンコ","パチンコ","Trò chơi Pachinko"],["お茶","おちゃ","Trà, trà đạo"],["日","ひ","Ngày"],["調子","ちょうし","Tình trạng, trạng thái, thể trạng"],["調子がいい","ちょうしがいい","Tình trạng tốt"],["調子が悪い","ちょうしがわるい","Tình trạng không tốt"],["一度","いちど","Một lần"],["一度も","いちども","Chưa lần nào (đi với phủ định)"],["何回も","なんかいも","Nhiều lần"],["だんだん","だんだん","Dần dần"],["もうすぐ","もうすぐ","Sắp, sắp sửa"],["おかげさまで","おかげさまで","Nhờ ơn, cảm ơn (cách đáp lịch sự)"],["でも","でも","Nhưng, tuy nhiên"],["しかし","しかし","Tuy nhiên"],["乾杯","かんぱい","Cạn ly, nâng cốc"],["ダイエット","ダイエット","Ăn kiêng, giảm cân"],["無理（な）","むり（な）","Quá sức, không thể, vô lý"],["体にいい","からだにいい","Tốt cho sức khỏe"],["ケーキ","ケーキ","Bánh ngọt, bánh kem"],["実は","じつは","Thật ra, thực ra"],["東京スカイツリー","とうきょうスカイツリー","Tháp Tokyo Skytree"],["葛飾北斎","かつしかほくさい","Katsushika Hokusai, họa sĩ Nhật Bản thời Edo"]],sf=[["要ります","いります","Cần, cần có"],["調べます","しらべます","Tìm hiểu, tra cứu, điều tra"],["直します","なおします","Sửa lỗi, sửa đồ vật hoặc chỉnh sửa"],["修理します","しゅうりします","Sửa chữa máy móc, thiết bị bị hỏng"],["電話します","でんわします","Gọi điện thoại"],["僕","ぼく","Tôi, tớ (thường nam giới dùng)"],["君","きみ","Cậu, bạn"],["～君","～くん","Hậu tố gọi tên thân mật, thường dùng với nam giới"],["サラリーマン","サラリーマン","Nhân viên văn phòng, người làm công ăn lương"],["言葉","ことば","Từ, tiếng, ngôn ngữ"],["物価","ぶっか","Giá cả, vật giá"],["着物","きもの","Kimono, trang phục truyền thống Nhật Bản"],["ビザ","ビザ","Thị thực, visa"],["初め","はじめ","Ban đầu, phần đầu"],["終わり","おわり","Kết thúc, phần cuối"],["この間","このあいだ","Hôm nọ, dạo trước"],["お腹","おなか","Bụng"],["こっち","こっち","Phía này, chỗ này (thân mật)"],["そっち","そっち","Phía đó, chỗ đó (thân mật)"],["あっち","あっち","Phía kia, chỗ kia (thân mật)"],["どっち","どっち","Phía nào, cái nào (thân mật)"],["うん","うん","Ừ (thân mật của はい)"],["ううん","ううん","Không (thân mật của いいえ)"],["みんなで","みんなで","Mọi người cùng nhau"],["～けど","～けど","Nhưng, tuy nhiên"],["お腹がいっぱいです","おなかがいっぱいです","Tôi no rồi"],["よかったら","よかったら","Nếu bạn thích, nếu được thì"],["いろいろ","いろいろ","Nhiều thứ, nhiều loại"]],hf=[["思います","おもいます","Nghĩ, cho rằng"],["言います","いいます","Nói"],["足ります","たります","Đủ"],["勝ちます","かちます","Thắng"],["負けます","まけます","Thua"],["あります","あります","Được tổ chức, diễn ra (lễ hội)"],["役に立ちます","やくにたちます","Có ích, giúp ích"],["動きます","うごきます","Chuyển động, hoạt động"],["やめます","やめます","Bỏ, thôi (công việc)"],["気をつけます","きをつけます","Chú ý, cẩn thận"],["留学します","りゅうがくします","Du học"],["無駄","むだ","Lãng phí, vô ích"],["不便","ふべん","Bất tiện"],["同じ","おなじ","Giống nhau"],["すごい","すごい","Ghê quá, tuyệt vời, giỏi quá"],["本当","ほんとう","Sự thật, thật sự"],["うそ","うそ","Lời nói dối, giả dối"],["首相","しゅしょう","Thủ tướng"],["大統領","だいとうりょう","Tổng thống"],["政治","せいじ","Chính trị"],["ニュース","ニュース","Tin tức, bản tin"],["スピーチ","スピーチ","Bài phát biểu"],["試合","しあい","Trận đấu"],["アルバイト","アルバイト","Công việc làm thêm"],["意見","いけん","Ý kiến"],["話","はなし","Câu chuyện, lời nói, bài nói chuyện"],["ユーモア","ユーモア","Sự hài hước"],["デザイン","デザイン","Thiết kế"],["交通","こうつう","Giao thông"],["ラッシュ","ラッシュ","Giờ cao điểm"],["自動車","じどうしゃ","Ô tô"],["物価","ぶっか","Giá cả, vật giá"],["放送","ほうそう","Phát sóng, phát thanh"],["夢","ゆめ","Giấc mơ, ước mơ"],["天才","てんさい","Thiên tài"],["地球","ちきゅう","Trái Đất"],["月","つき","Mặt trăng"],["最近","さいきん","Gần đây"],["たぶん","たぶん","Có lẽ, có thể"],["きっと","きっと","Chắc chắn, nhất định"],["本当に","ほんとうに","Thật sự, thực sự"],["そんなに","そんなに","Đến thế, nhiều đến thế (thường dùng trong câu phủ định)"],["～について","～について","Về, liên quan đến"],["でも","でも","Nhưng, tuy nhiên; thế nhưng"]],uf=[["着ます","きます","Mặc (áo, áo sơ mi...)","シャツを着ます","Mặc áo sơ mi."],["はきます","はきます","Đi, mang (giày); mặc (quần)","靴をはきます","Mang giày."],["かぶります","かぶります","Đội (mũ, nón)","帽子をかぶります","Đội mũ."],["かけます","かけます","Đeo (kính)","眼鏡をかけます","Đeo kính."],["します","します","Đeo (cà vạt, phụ kiện...)","ネクタイをします","Đeo cà vạt."],["生まれます","うまれます","Sinh ra"],["コート","コート","Áo khoác"],["スーツ","スーツ","Bộ com-lê"],["セーター","セーター","Áo len"],["帽子","ぼうし","Mũ, nón"],["眼鏡","めがね","Kính mắt"],["ネクタイ","ネクタイ","Cà vạt"],["シャツ","シャツ","Áo sơ mi"],["靴","くつ","Giày"],["ズボン","ズボン","Quần dài"],["私たち","わたしたち","Chúng tôi, chúng ta"],["家賃","やちん","Tiền thuê nhà"],["ダイニングキッチン","ダイニングキッチン","Phòng bếp kết hợp phòng ăn"],["和室","わしつ","Phòng kiểu Nhật"],["押し入れ","おしいれ","Tủ âm tường để chăn, đệm"],["布団","ふとん","Chăn, đệm kiểu Nhật"],["アパート","アパート","Căn hộ, chung cư"],["ケーキ","ケーキ","Bánh ngọt"],["お弁当","おべんとう","Cơm hộp"],["ロボット","ロボット","Rô-bốt"],["ユーモア","ユーモア","Sự hài hước"],["都合","つごう","Sự thuận tiện, tình hình thời gian"],["よく","よく","Thường xuyên, hay"],["おめでとうございます","おめでとうございます","Xin chúc mừng"],["こちら","こちら","Phía này, chỗ này; cách nói lịch sự của これ"],["うーん","うーん","Ừm..., để tôi suy nghĩ"],["えーと","えーと","À..., ừm..."],["お探しですか","おさがしですか","Anh/chị đang tìm ... phải không?"],["では","では","Vậy thì, thế thì"]],gf=[["聞きます","ききます","Hỏi (ai đó)","先生に聞きます","Hỏi giáo viên."],["回します","まわします","Vặn, xoay (núm)"],["引きます","ひきます","Kéo"],["変えます","かえます","Đổi, thay đổi"],["触ります","さわります","Sờ, chạm vào","ドアに触ります","Chạm vào cửa."],["出ます","でます","Ra, đi ra; tiền thừa được trả ra","お釣りが出ます","Tiền thừa được trả ra."],["動きます","うごきます","Chuyển động, chạy (máy móc)","時計が動きます","Đồng hồ chạy."],["歩きます","あるきます","Đi bộ","道を歩きます","Đi bộ trên đường."],["渡ります","わたります","Đi qua, băng qua","橋を渡ります","Đi qua cầu."],["気をつけます","きをつけます","Chú ý, cẩn thận","車に気をつけます","Cẩn thận với xe ô tô."],["引っ越しします","ひっこしします","Chuyển nhà"],["電気屋","でんきや","Cửa hàng đồ điện"],["～屋","～や","Cửa hàng chuyên bán ～"],["サイズ","サイズ","Kích thước, cỡ"],["音","おと","Âm thanh, tiếng động"],["機械","きかい","Máy móc"],["つまみ","つまみ","Núm vặn"],["故障","こしょう","Sự hỏng hóc"],["道","みち","Con đường"],["交差点","こうさてん","Ngã tư, giao lộ"],["信号","しんごう","Đèn tín hiệu"],["角","かど","Góc đường"],["橋","はし","Cây cầu"],["駐車場","ちゅうしゃじょう","Bãi đỗ xe"],["～目","～め","Thứ ..., số ... (thứ tự)"],["お正月","おしょうがつ","Tết Dương lịch, dịp năm mới"],["ごちそうさまでした","ごちそうさまでした","Cảm ơn vì bữa ăn"],["建物","たてもの","Tòa nhà"],["外国人登録証","がいこくじんとうろくしょう","Thẻ đăng ký người nước ngoài"],["聖徳太子","しょうとくたいし","Thái tử Shotoku"],["法隆寺","ほうりゅうじ","Chùa Horyu-ji"],["元気茶","げんきちゃ","Tên một loại trà trong giáo trình"],["本田駅","ほんだえき","Tên nhà ga giả định trong giáo trình"],["図書館前","としょかんまえ","Tên bến xe buýt giả định"]],df=[["くれます","くれます","Cho, tặng (cho tôi hoặc người phía tôi)"],["連れて行きます","つれていきます","Dẫn ai đó đi"],["連れて来ます","つれてきます","Dẫn ai đó đến"],["送ります","おくります","Đưa đi, đưa đến, tiễn người"],["紹介します","しょうかいします","Giới thiệu"],["案内します","あんないします","Hướng dẫn, dẫn đường"],["説明します","せつめいします","Giải thích, trình bày"],["入れます","いれます","Pha (cà phê, trà)"],["おじいさん","おじいさん","Ông nội, ông ngoại, ông"],["おじいちゃん","おじいちゃん","Ông (cách gọi thân mật)"],["おばあさん","おばあさん","Bà nội, bà ngoại, bà"],["おばあちゃん","おばあちゃん","Bà (cách gọi thân mật)"],["準備","じゅんび","Sự chuẩn bị"],["引っ越し","ひっこし","Việc chuyển nhà"],["意味","いみ","Ý nghĩa"],["お菓子","おかし","Bánh kẹo"],["全部","ぜんぶ","Toàn bộ, tất cả"],["ホームステイ","ホームステイ","Homestay, ở cùng gia đình bản xứ"],["母の日","ははのひ","Ngày của Mẹ"],["自分で","じぶんで","Tự mình"],["ほかに","ほかに","Ngoài ra, bên cạnh đó"],["お弁当","おべんとう","Cơm hộp"]],mf=[["考えます","かんがえます","Nghĩ, suy nghĩ, cân nhắc"],["着きます","つきます","Đến nơi, đến (ga)","駅に着きます","Đến nhà ga."],["留学します","りゅうがくします","Du học"],["取ります","とります","Thêm tuổi, có tuổi","年を取ります","Có tuổi, già đi."],["足ります","たります","Đủ","お金が足ります","Tiền đủ."],["転勤します","てんきんします","Chuyển công tác","大阪へ転勤します","Chuyển công tác đến Osaka."],["田舎","いなか","Quê, nông thôn"],["大使館","たいしかん","Đại sứ quán"],["グループ","グループ","Nhóm, đoàn"],["チャンス","チャンス","Cơ hội"],["億","おく","Một trăm triệu"],["転勤","てんきん","Việc chuyển công tác"],["こと","こと","Việc, chuyện"],["暇","ひま","Thời gian rảnh, rảnh rỗi"],["意味","いみ","Ý nghĩa"],["もし","もし","Nếu, giả sử"],["いくら","いくら","Dù ... bao nhiêu, cho dù"],["一杯","いっぱい","Một ly, một cốc"],["頑張ります","がんばります","Cố gắng, nỗ lực"],["一杯飲みましょう","いっぱいのみましょう","Chúng ta cùng uống một ly nhé"],["いろいろお世話になりました","いろいろおせわになりました","Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều"],["どうぞお元気で","どうぞおげんきで","Chúc anh/chị mạnh khỏe"],["もしもし","もしもし","A lô (khi nghe điện thoại)"]],pf=[["見ます・診ます","みます","Xem; khám bệnh"],["探します・捜します","さがします","Tìm kiếm"],["遅れます","おくれます","Muộn, trễ"],["間に合います","まにあいます","Kịp giờ"],["やります","やります","Làm, thực hiện"],["拾います","ひろいます","Nhặt, lượm"],["連絡します","れんらくします","Liên lạc"],["気分がいい","きぶんがいい","Cảm thấy dễ chịu"],["気分が悪い","きぶんがわるい","Cảm thấy khó chịu"],["運動会","うんどうかい","Hội thao"],["盆踊り","ぼんおどり","Điệu múa Bon"],["フリーマーケット","フリーマーケット","Chợ trời"],["場所","ばしょ","Địa điểm"],["ボランティア","ボランティア","Tình nguyện"],["財布","さいふ","Ví tiền"],["ごみ","ごみ","Rác"],["国会議事堂","こっかいぎじどう","Tòa nhà Quốc hội"],["平日","へいじつ","Ngày thường"],["～弁","～べん","Phương ngữ"],["今度","こんど","Lần này, lần tới"],["ずいぶん","ずいぶん","Khá, rất, đáng kể"],["直接","ちょくせつ","Trực tiếp"],["いつでも","いつでも","Bất cứ lúc nào"],["どこでも","どこでも","Bất cứ nơi đâu"],["だれでも","だれでも","Bất cứ ai"],["何でも","なんでも","Bất cứ thứ gì"],["こんな～","こんな～","Như thế này"],["そんな～","そんな～","Như thế đó"],["あんな～","あんな～","Như thế kia"],["片づきます","かたづきます","Được dọn dẹp gọn gàng"],["出します","だします","Đưa ra; mang ra, đổ rác"],["燃えるごみ","もえるごみ","Rác cháy được"],["置き場","おきば","Nơi để đồ"],["瓶","びん","Chai, lọ thủy tinh"],["缶","かん","Lon, hộp kim loại"],["ガス","ガス","Khí đốt"],["～会社","～がいしゃ","Công ty ..."]],ff=[["飼います","かいます","Nuôi động vật"],["建てます","たてます","Xây dựng"],["走ります","はしります","Chạy"],["見えます","みえます","Nhìn thấy"],["聞こえます","きこえます","Nghe thấy"],["できます","できます","Có thể, hoàn thành"],["開きます","ひらきます","Mở; tổ chức"],["心配","しんぱい","Lo lắng"],["ペット","ペット","Thú cưng"],["鳥","とり","Chim"],["声","こえ","Giọng nói"],["波","なみ","Sóng"],["花火","はなび","Pháo hoa"],["道具","どうぐ","Dụng cụ"],["クリーニング","クリーニング","Giặt là"],["家","いえ","Nhà"],["マンション","マンション","Chung cư, căn hộ"],["キッチン","キッチン","Nhà bếp"],["～教室","～きょうしつ","Lớp học ..."],["パーティールーム","パーティールーム","Phòng tổ chức tiệc"],["方","かた","Vị, người (kính trọng)"],["～後","～ご","Sau ..."],["～しか","～しか","Chỉ ... (đi với phủ định)"],["他の","ほかの","Khác"],["はっきり","はっきり","Rõ ràng"],["家具","かぐ","Đồ nội thất"],["本棚","ほんだな","Giá sách"],["いつか","いつか","Một ngày nào đó"],["素晴らしい","すばらしい","Tuyệt vời, xuất sắc"]],vf=[["売れます","うれます","Bán chạy, bán được"],["踊ります","おどります","Nhảy, múa"],["噛みます","かみます","Nhai, cắn"],["選びます","えらびます","Lựa chọn"],["通います","かよいます","Đi học, đi làm thường xuyên"],["メモします","メモします","Ghi chú"],["真面目","まじめ","Nghiêm túc, chăm chỉ"],["熱心","ねっしん","Nhiệt tình, say mê"],["偉い","えらい","Giỏi, đáng kính"],["ちょうどいい","ちょうどいい","Vừa vặn, thích hợp"],["景色","けしき","Phong cảnh"],["美容院","びよういん","Tiệm làm tóc"],["台所","だいどころ","Nhà bếp"],["経験","けいけん","Kinh nghiệm"],["力","ちから","Sức mạnh, năng lực"],["人気","にんき","Sự nổi tiếng, độ phổ biến"],["形","かたち","Hình dạng"],["色","いろ","Màu sắc"],["味","あじ","Hương vị"],["ガム","ガム","Kẹo cao su"],["品物","しなもの","Hàng hóa"],["値段","ねだん","Giá cả"],["給料","きゅうりょう","Tiền lương"],["ボーナス","ボーナス","Tiền thưởng"],["ゲーム","ゲーム","Trò chơi"],["番組","ばんぐみ","Chương trình truyền hình"],["ドラマ","ドラマ","Phim truyền hình"],["歌手","かしゅ","Ca sĩ"],["小説","しょうせつ","Tiểu thuyết"],["小説家","しょうせつか","Nhà văn"],["～家","～か","Người chuyên về lĩnh vực ..."],["～機","～き","Máy ..."],["息子","むすこ","Con trai mình"],["息子さん","むすこさん","Con trai người khác"],["娘","むすめ","Con gái mình"],["娘さん","むすめさん","Con gái người khác"],["自分","じぶん","Bản thân"],["将来","しょうらい","Tương lai"],["しばらく","しばらく","Một lúc, một thời gian"],["大抵","たいてい","Thường thì, phần lớn"],["それに","それに","Hơn nữa"],["それで","それで","Vì thế, do đó"],["実は","じつは","Thực ra"],["会話","かいわ","Hội thoại"],["うーん","うーん","Ừm..., để xem..."]],xf=[["開きます","あきます","Mở ra (tự động từ)"],["閉まります","しまります","Đóng lại"],["付きます","つきます","Bật sáng; được gắn vào"],["消えます","きえます","Tắt, biến mất"],["壊れます","こわれます","Bị hỏng"],["割れます","われます","Bị vỡ"],["折れます","おれます","Bị gãy"],["破れます","やぶれます","Bị rách"],["汚れます","よごれます","Bị bẩn"],["外れます","はずれます","Bị bung, tuột ra"],["止まります","とまります","Dừng lại"],["間違えます","まちがえます","Nhầm, làm sai"],["落とします","おとします","Làm rơi, đánh rơi"],["掛かります","かかります","Được khóa"],["拭きます","ふきます","Lau, chùi"],["取り替えます","とりかえます","Thay thế"],["片づけます","かたづけます","Dọn dẹp"],["お皿","おさら","Đĩa"],["お茶碗","おちゃわん","Bát cơm"],["コップ","コップ","Cốc, ly"],["ガラス","ガラス","Kính, thủy tinh"],["袋","ふくろ","Túi, bao"],["書類","しょるい","Giấy tờ, tài liệu"],["枝","えだ","Cành cây"],["駅員","えきいん","Nhân viên nhà ga"],["交番","こうばん","Đồn cảnh sát"],["スピーチ","スピーチ","Bài phát biểu"],["返事","へんじ","Câu trả lời"],["お先にどうぞ","おさきにどうぞ","Mời đi trước"],["源氏物語","げんじものがたり","Truyện Genji"],["今の電車","いまのでんしゃ","Chuyến tàu vừa rồi"],["忘れ物","わすれもの","Đồ bỏ quên"],["このくらい","このくらい","Cỡ này, khoảng chừng này"],["～側","～がわ","Phía, bên"],["ポケット","ポケット","Túi áo, túi quần"],["覚えていません","おぼえていません","Không nhớ"],["網棚","あみだな","Giá để hành lý trên tàu"],["確か","たしか","Nếu nhớ không nhầm"],["ああ、よかった","ああ、よかった","Ôi, may quá"],["新宿","しんじゅく","Shinjuku"]],yf=[["貼ります","はります","Dán"],["掛けます","かけます","Treo"],["飾ります","かざります","Trang trí"],["並べます","ならべます","Sắp xếp, bày ra"],["植えます","うえます","Trồng"],["戻します","もどします","Đưa về vị trí cũ"],["まとめます","まとめます","Tổng hợp, thu gọn"],["しまいます","しまいます","Cất đi"],["決めます","きめます","Quyết định"],["予習します","よしゅうします","Chuẩn bị bài trước"],["復習します","ふくしゅうします","Ôn tập"],["そのままにします","そのままにします","Để nguyên như thế"],["授業","じゅぎょう","Giờ học"],["講義","こうぎ","Bài giảng"],["ミーティング","ミーティング","Cuộc họp"],["予定","よてい","Dự định, kế hoạch"],["お知らせ","おしらせ","Thông báo"],["ガイドブック","ガイドブック","Sách hướng dẫn"],["カレンダー","カレンダー","Lịch"],["ポスター","ポスター","Áp phích"],["予定表","よていひょう","Bảng kế hoạch"],["ごみ箱","ごみばこ","Thùng rác"],["人形","にんぎょう","Búp bê"],["花瓶","かびん","Bình hoa"],["鏡","かがみ","Gương"],["引き出し","ひきだし","Ngăn kéo"],["玄関","げんかん","Lối vào nhà"],["廊下","ろうか","Hành lang"],["壁","かべ","Tường"],["池","いけ","Ao, hồ nhỏ"],["元の所","もとのところ","Vị trí ban đầu"],["周り","まわり","Xung quanh"],["真ん中","まんなか","Chính giữa"],["隅","すみ","Góc"],["まだ","まだ","Vẫn, còn"],["リュック","リュック","Ba lô"],["非常袋","ひじょうぶくろ","Túi đồ dùng khẩn cấp"],["非常時","ひじょうじ","Trường hợp khẩn cấp"],["生活します","せいかつします","Sinh hoạt, sống"],["懐中電灯","かいちゅうでんとう","Đèn pin"],["～とか～とか","～とか～とか","Nào là..., nào là..."]],Nf=[["始まります","はじまります","Bắt đầu"],["続けます","つづけます","Tiếp tục"],["見つけます","みつけます","Tìm thấy"],["受けます","うけます","Dự thi, tham gia kỳ thi"],["入学します","にゅうがくします","Nhập học"],["卒業します","そつぎょうします","Tốt nghiệp"],["出席します","しゅっせきします","Tham dự"],["休憩します","きゅうけいします","Nghỉ giải lao"],["取ります","とります","Xin nghỉ (phép)"],["申し込みます","もうしこみます","Đăng ký, nộp đơn"],["予定","よてい","Dự định, kế hoạch"],["連休","れんきゅう","Kỳ nghỉ liên tiếp"],["作文","さくぶん","Bài văn"],["発表","はっぴょう","Phát biểu, công bố"],["展覧会","てんらんかい","Triển lãm"],["結婚式","けっこんしき","Lễ cưới"],["葬式","そうしき","Đám tang"],["式","しき","Buổi lễ"],["本社","ほんしゃ","Trụ sở chính"],["支店","してん","Chi nhánh"],["教会","きょうかい","Nhà thờ"],["大学","だいがく","Trường đại học"],["動物園","どうぶつえん","Sở thú"],["温泉","おんせん","Suối nước nóng"],["お客様","おきゃくさま","Quý khách"],["誰か","だれか","Ai đó"],["～のほう","～のほう","Phía, hướng"],["ずっと","ずっと","Suốt, liên tục"],["残ります","のこります","Ở lại, còn lại"]],kf=[["運動します","うんどうします","Vận động, tập thể dục"],["成功します","せいこうします","Thành công"],["失敗します","しっぱいします","Thất bại"],["合格します","ごうかくします","Đỗ kỳ thi"],["止みます","やみます","Tạnh (mưa)"],["晴れます","はれます","Trời nắng, quang đãng"],["曇ります","くもります","Trời nhiều mây"],["続きます","つづきます","Kéo dài"],["引きます","ひきます","Bị cảm"],["冷やします","ひやします","Làm lạnh"],["込みます","こみます","Đông đúc"],["空きます","すきます","Vắng, thông thoáng"],["出ます","でます","Tham gia, thi đấu"],["無理をします","むりをします","Cố quá sức"],["十分な","じゅうぶんな","Đầy đủ"],["おかしい","おかしい","Kỳ lạ, không bình thường"],["うるさい","うるさい","Ồn ào"],["先生","せんせい","Bác sĩ; thầy cô"],["火傷をします","やけどをします","Bị bỏng"],["けがをします","けがをします","Bị thương"],["咳","せき","Ho, cơn ho"],["インフルエンザ","インフルエンザ","Bệnh cúm"],["空","そら","Bầu trời"],["太陽","たいよう","Mặt trời"],["星","ほし","Ngôi sao"],["風","かぜ","Gió"],["東","ひがし","Phía đông"],["西","にし","Phía tây"],["南","みなみ","Phía nam"],["北","きた","Phía bắc"],["国際～","こくさい～","Quốc tế ..."],["水道","すいどう","Nước máy, hệ thống cấp nước"],["エンジン","エンジン","Động cơ"],["チーム","チーム","Đội, nhóm"],["今夜","こんや","Tối nay"],["夕方","ゆうがた","Chiều tối"],["前","まえ","Trước"],["遅く","おそく","Muộn"],["こんなに","こんなに","Đến mức này"],["そんなに","そんなに","Đến mức đó"],["あんなに","あんなに","Đến mức kia"],["ヨーロッパ","ヨーロッパ","Châu Âu"],["元気","げんき","Khỏe mạnh"],["胃","い","Dạ dày"],["ストレス","ストレス","Căng thẳng"],["それはいけませんね","それはいけませんね","Thế thì không tốt rồi"]],bf=[["逃げます","にげます","Trốn, chạy trốn"],["騒ぎます","さわぎます","Làm ồn, náo loạn"],["あきらめます","あきらめます","Từ bỏ"],["投げます","なげます","Ném"],["守ります","まもります","Tuân thủ, bảo vệ"],["始まります","はじまります","Bắt đầu"],["出席します","しゅっせきします","Tham dự"],["伝えます","つたえます","Truyền đạt"],["注意します","ちゅういします","Chú ý, cảnh báo"],["外します","はずします","Rời khỏi, tháo ra"],["戻ります","もどります","Quay lại"],["あります","あります","Có (điện thoại gọi đến)"],["リサイクルします","リサイクルします","Tái chế"],["駄目な","だめな","Không được, không tốt"],["同じ","おなじ","Giống nhau"],["警察","けいさつ","Cảnh sát"],["席","せき","Chỗ ngồi"],["マーク","マーク","Ký hiệu"],["ボール","ボール","Quả bóng"],["締め切り","しめきり","Hạn chót"],["規則","きそく","Quy tắc, nội quy"],["危険","きけん","Nguy hiểm"],["使用禁止","しようきんし","Cấm sử dụng"],["立入禁止","たちいりきんし","Cấm vào"],["徐行","じょこう","Đi chậm"],["入口","いりぐち","Lối vào"],["出口","でぐち","Lối ra"],["非常口","ひじょうぐち","Cửa thoát hiểm"],["無料","むりょう","Miễn phí"],["割引","わりびき","Giảm giá"],["飲み放題","のみほうだい","Uống không giới hạn"],["使用中","しようちゅう","Đang sử dụng"],["募集中","ぼしゅうちゅう","Đang tuyển, đang nhận đăng ký"],["～中","～ちゅう","Đang..., trong lúc..."],["どういう～","どういう～","Loại nào, như thế nào"],["いくら～ても","いくら～ても","Dù ... bao nhiêu đi nữa"],["もう","もう","Không ... nữa"],["あと～","あと～","Còn..., thêm..."],["～ほど","～ほど","Khoảng, đến mức"],["駐車違反","ちゅうしゃいはん","Đỗ xe sai quy định"],["罰金","ばっきん","Tiền phạt"]],Tf=[["磨きます","みがきます","Đánh răng, đánh bóng"],["組み立てます","くみたてます","Lắp ráp"],["折ります","おります","Gấp, bẻ"],["気がつきます","きがつきます","Nhận ra, chú ý"],["付けます","つけます","Chấm, thêm gia vị"],["見つかります","みつかります","Được tìm thấy"],["します","します","Đeo, thắt (cà vạt)"],["質問します","しつもんします","Đặt câu hỏi"],["差します","さします","Che ô, giương ô"],["細い","ほそい","Gầy, mảnh, hẹp"],["太い","ふとい","To, dày"],["スポーツクラブ","スポーツクラブ","Câu lạc bộ thể thao"],["お城","おしろ","Lâu đài"],["説明書","せつめいしょ","Sách hướng dẫn"],["図","ず","Hình vẽ, sơ đồ"],["線","せん","Đường kẻ"],["矢印","やじるし","Mũi tên"],["黒","くろ","Màu đen"],["白","しろ","Màu trắng"],["赤","あか","Màu đỏ"],["青","あお","Màu xanh dương"],["紺","こん","Màu xanh đậm"],["黄色","きいろ","Màu vàng"],["茶色","ちゃいろ","Màu nâu"],["しょうゆ","しょうゆ","Nước tương"],["ソース","ソース","Nước sốt"],["お客さん","おきゃくさん","Khách"],["～か～","～か～","Hay là, hoặc là"],["夕べ","ゆうべ","Tối qua"],["さっき","さっき","Vừa nãy"],["茶道","さどう","Trà đạo"],["お茶をたてます","おちゃをたてます","Pha trà theo nghi thức"],["先に","さきに","Trước tiên"],["載せます","のせます","Đặt lên"],["これでいいですか","これでいいですか","Như thế này được chưa?"],["いかがですか","いかがですか","Bạn thấy thế nào?"],["苦い","にがい","Đắng"]],jf=[["咲きます","さきます","Nở (hoa)"],["変わります","かわります","Thay đổi"],["困ります","こまります","Gặp khó khăn, lúng túng"],["付けます","つけます","Đánh dấu"],["拾います","ひろいます","Nhặt lên"],["電話がかかります","でんわがかかります","Có điện thoại gọi đến"],["楽な","らくな","Thoải mái, dễ dàng"],["正しい","ただしい","Đúng, chính xác"],["珍しい","めずらしい","Hiếm có"],["向こう","むこう","Phía bên kia"],["島","しま","Đảo"],["港","みなと","Cảng"],["近所","きんじょ","Khu lân cận"],["屋上","おくじょう","Sân thượng"],["海外","かいがい","Nước ngoài"],["山登り","やまのぼり","Leo núi"],["歴史","れきし","Lịch sử"],["機会","きかい","Cơ hội, dịp"],["許可","きょか","Sự cho phép"],["丸","まる","Hình tròn, dấu tròn"],["ふりがな","ふりがな","Chữ ghi cách đọc Kanji"],["設備","せつび","Thiết bị, cơ sở vật chất"],["レバー","レバー","Cần gạt"],["キー","キー","Phím, chìa khóa"],["カーテン","カーテン","Rèm cửa"],["紐","ひも","Sợi dây"],["炊飯器","すいはんき","Nồi cơm điện"],["葉","は","Lá cây"],["昔","むかし","Ngày xưa"],["もっと","もっと","Hơn nữa"],["箱根","はこね","Hakone"],["日光","にっこう","Nikko"],["アフリカ","アフリカ","Châu Phi"],["それなら","それなら","Nếu vậy thì"],["夜行バス","やこうバス","Xe buýt đêm"],["旅行社","りょこうしゃ","Công ty du lịch"],["詳しい","くわしい","Chi tiết, am hiểu"],["スキー場","スキーじょう","Khu trượt tuyết"],["草津","くさつ","Kusatsu"],["志賀高原","しがこうげん","Cao nguyên Shiga"]],Cf=[["届きます","とどきます","Được gửi đến, đến nơi"],["出ます","でます","Tham gia, ra thi đấu"],["打ちます","うちます","Đánh, gõ"],["貯金します","ちょきんします","Tiết kiệm tiền"],["太ります","ふとります","Tăng cân"],["やせます","やせます","Gầy đi, giảm cân"],["過ぎます","すぎます","Quá, vượt quá"],["慣れます","なれます","Quen với"],["腐ります","くさります","Bị hỏng, ôi thiu"],["剣道","けんどう","Kiếm đạo"],["柔道","じゅうどう","Judo, nhu đạo"],["ラッシュ","ラッシュ","Giờ cao điểm"],["宇宙","うちゅう","Vũ trụ"],["曲","きょく","Bản nhạc"],["毎週","まいしゅう","Hằng tuần"],["毎月","まいつき","Hằng tháng"],["毎年","まいとし・まいねん","Hằng năm"],["このごろ","このごろ","Dạo này"],["やっと","やっと","Cuối cùng cũng"],["かなり","かなり","Khá, tương đối"],["必ず","かならず","Nhất định"],["絶対に","ぜったいに","Tuyệt đối"],["上手に","じょうずに","Một cách giỏi"],["できるだけ","できるだけ","Trong khả năng có thể"],["ほとんど","ほとんど","Hầu hết, hầu như"],["お客様","おきゃくさま","Quý khách"],["特別な","とくべつな","Đặc biệt"],["水泳","すいえい","Bơi lội"],["違います","ちがいます","Khác, không đúng"],["チャレンジします","チャレンジします","Thử sức, thử thách bản thân"],["気持ち","きもち","Cảm giác, tâm trạng"]],Sf=[["褒めます","ほめます","Khen ngợi"],["叱ります","しかります","Mắng, la rầy"],["誘います","さそいます","Mời, rủ"],["招待します","しょうたいします","Mời, chiêu đãi"],["頼みます","たのみます","Nhờ, yêu cầu"],["注意します","ちゅういします","Chú ý, nhắc nhở"],["盗ります","とります","Lấy cắp"],["踏みます","ふみます","Dẫm lên"],["壊します","こわします","Làm hỏng"],["汚します","よごします","Làm bẩn"],["行います","おこないます","Tổ chức, tiến hành"],["輸出します","ゆしゅつします","Xuất khẩu"],["輸入します","ゆにゅうします","Nhập khẩu"],["翻訳します","ほんやくします","Biên dịch"],["発明します","はつめいします","Phát minh"],["発見します","はっけんします","Phát hiện"],["米","こめ","Gạo"],["麦","むぎ","Lúa mì, lúa mạch"],["石油","せきゆ","Dầu mỏ"],["原料","げんりょう","Nguyên liệu"],["インスタントラーメン","インスタントラーメン","Mì ăn liền"],["デート","デート","Cuộc hẹn hò"],["泥棒","どろぼう","Kẻ trộm"],["警官","けいかん","Cảnh sát"],["世界中","せかいじゅう","Trên toàn thế giới"],["～中","～じゅう","Khắp, toàn bộ"],["～世紀","～せいき","Thế kỷ"],["何語","なにご","Tiếng gì, ngôn ngữ nào"],["誰か","だれか","Ai đó"],["オリンピック","オリンピック","Thế vận hội Olympic"],["ワールドカップ","ワールドカップ","World Cup"],["東大寺","とうだいじ","Chùa Todaiji"],["大仏","だいぶつ","Tượng Phật lớn"],["江戸時代","えどじだい","Thời Edo"],["ポルトガル","ポルトガル","Bồ Đào Nha"],["サウジアラビア","サウジアラビア","Ả Rập Xê Út"],["ロシア","ロシア","Nga"],["よかったですね","よかったですね","Hay quá nhỉ, may quá nhỉ"]],wf=[["参加します","さんかします","Tham gia"],["育てます","そだてます","Nuôi dưỡng, chăm sóc"],["運びます","はこびます","Vận chuyển, mang"],["入院します","にゅういんします","Nhập viện"],["退院します","たいいんします","Xuất viện"],["入れます","いれます","Bật nguồn điện"],["切ります","きります","Tắt nguồn điện"],["掛けます","かけます","Khóa cửa"],["つきます","つきます","Nói dối"],["気持ちがいい","きもちがいい","Cảm thấy dễ chịu"],["気持ちが悪い","きもちがわるい","Cảm thấy khó chịu, buồn nôn"],["大きな～","おおきな～","To, lớn"],["小さな～","ちいさな～","Nhỏ, bé"],["赤ちゃん","あかちゃん","Em bé"],["小学校","しょうがっこう","Trường tiểu học"],["中学校","ちゅうがっこう","Trường trung học cơ sở"],["駅前","えきまえ","Trước ga"],["海岸","かいがん","Bờ biển"],["工場","こうじょう","Nhà máy"],["村","むら","Ngôi làng"],["仮名","かな","Chữ Kana"],["指輪","ゆびわ","Nhẫn"],["電源","でんげん","Nguồn điện"],["習慣","しゅうかん","Thói quen, tập quán"],["健康","けんこう","Sức khỏe"],["～製","～せい","Được sản xuất tại, làm bằng"],["おととし","おととし","Năm kia"],["いけない","いけない","Không được, không ổn"],["お先に失礼します","おさきにしつれいします","Tôi xin phép về trước"],["原爆ドーム","げんばくドーム","Vòm tưởng niệm bom nguyên tử Hiroshima"],["出雲大社","いずもたいしゃ","Đền Izumo Taisha"],["チェンマイ","チェンマイ","Chiang Mai"],["回覧","かいらん","Tài liệu thông báo luân chuyển"],["研究室","けんきゅうしつ","Phòng nghiên cứu"],["きちんと","きちんと","Ngay ngắn, đúng cách"],["整理します","せいりします","Sắp xếp, chỉnh lý"],["方法","ほうほう","Phương pháp"],["～という","～という","Có tên là, được gọi là"],["一冊","いっさつ","Một quyển sách"],["判子","はんこ","Con dấu"],["押します","おします","Đóng dấu, nhấn"]],Mf=[["答えます","こたえます","Trả lời"],["倒れます","たおれます","Đổ, ngã, sụp đổ"],["通ります","とおります","Đi qua"],["死にます","しにます","Chết"],["びっくりします","びっくりします","Giật mình, ngạc nhiên"],["がっかりします","がっかりします","Thất vọng"],["安心します","あんしんします","Yên tâm"],["けんかします","けんかします","Cãi nhau, đánh nhau"],["離婚します","りこんします","Ly hôn"],["太ります","ふとります","Tăng cân"],["やせます","やせます","Gầy đi, giảm cân"],["複雑な","ふくざつな","Phức tạp"],["邪魔な","じゃまな","Cản trở, vướng víu"],["硬い","かたい","Cứng"],["軟らかい","やわらかい","Mềm"],["汚い","きたない","Bẩn, dơ"],["うれしい","うれしい","Vui mừng"],["悲しい","かなしい","Buồn, đau buồn"],["恥ずかしい","はずかしい","Xấu hổ, ngượng ngùng"],["首相","しゅしょう","Thủ tướng"],["地震","じしん","Động đất"],["津波","つなみ","Sóng thần"],["台風","たいふう","Bão"],["雷","かみなり","Sấm, sét"],["火事","かじ","Hỏa hoạn"],["事故","じこ","Tai nạn, sự cố"],["ハイキング","ハイキング","Đi bộ dã ngoại"],["お見合い","おみあい","Xem mặt để kết hôn"],["操作","そうさ","Thao tác, vận hành"],["会場","かいじょう","Hội trường, địa điểm tổ chức"],["～代","～だい","Phí, tiền"],["～屋","～や","Cửa hàng, người bán hàng"],["フロント","フロント","Quầy lễ tân"],["一号室","いちごうしつ","Phòng số 1"],["タオル","タオル","Khăn tắm, khăn lau"],["石鹸","せっけん","Xà phòng"],["大勢","おおぜい","Đông người"],["お疲れさまでした","おつかれさまでした","Anh/chị đã vất vả rồi"],["伺います","うかがいます","Đến, ghé thăm (khiêm nhường)"],["途中で","とちゅうで","Trên đường, giữa chừng"],["トラック","トラック","Xe tải"],["ぶつかります","ぶつかります","Va vào, đâm vào"]],Vf=[["数えます","かぞえます","Đếm"],["測ります・量ります","はかります","Đo, cân"],["確かめます","たしかめます","Xác nhận, kiểm tra lại"],["合います","あいます","Vừa, phù hợp"],["出発します","しゅっぱつします","Xuất phát"],["到着します","とうちゃくします","Đến nơi"],["酔います","よいます","Say rượu, say xe"],["うまくいきます","うまくいきます","Diễn ra suôn sẻ"],["出ます","でます","Có, xuất hiện (trong đề thi)"],["相談します","そうだんします","Trao đổi, xin lời khuyên"],["必要な","ひつような","Cần thiết"],["天気予報","てんきよほう","Dự báo thời tiết"],["忘年会","ぼうねんかい","Tiệc tất niên"],["新年会","しんねんかい","Tiệc đầu năm"],["二次会","にじかい","Tiệc tăng hai"],["発表会","はっぴょうかい","Buổi trình bày, biểu diễn"],["大会","たいかい","Đại hội, cuộc thi"],["マラソン","マラソン","Ma-ra-tông"],["コンテスト","コンテスト","Cuộc thi"],["表","おもて","Mặt trước"],["裏","うら","Mặt sau"],["間違い","まちがい","Lỗi sai"],["傷","きず","Vết thương, vết xước"],["ズボン","ズボン","Quần dài"],["お年寄り","おとしより","Người cao tuổi"],["長さ","ながさ","Chiều dài"],["重さ","おもさ","Trọng lượng"],["高さ","たかさ","Chiều cao"],["大きさ","おおきさ","Kích thước"],["～便","～びん","Chuyến bay, chuyến vận chuyển"],["～個","～こ","Cái, chiếc (đồ vật nhỏ)"],["～本","～ほん","Cái, cây, chiếc (vật dài)"],["～杯","～はい","Cốc, ly"],["センチ","センチ","Xăng-ti-mét"],["ミリ","ミリ","Mi-li-mét"],["グラム","グラム","Gam"],["～以上","～いじょう","Từ… trở lên"],["～以下","～いか","Từ… trở xuống"],["どうでしょうか","どうでしょうか","Như thế nào ạ?"],["テスト","テスト","Bài kiểm tra"],["成績","せいせき","Thành tích, điểm số"],["ところで","ところで","Nhân tiện"],["いらっしゃいます","いらっしゃいます","Đi, đến, có mặt (kính ngữ)"],["様子","ようす","Tình hình, trạng thái"]],Ef=[["いただきます","いただきます","Nhận (khiêm nhường ngữ của もらいます)"],["くださいます","くださいます","Cho, tặng (kính ngữ của くれます)"],["やります","やります","Cho (người dưới, trẻ nhỏ, động vật, cây cối)"],["上げます","あげます","Nâng lên, tăng lên"],["下げます","さげます","Hạ xuống, giảm xuống"],["親切にします","しんせつにします","Đối xử tử tế"],["かわいい","かわいい","Dễ thương"],["珍しい","めずらしい","Hiếm, lạ"],["お祝い","おいわい","Chúc mừng, quà mừng"],["お年玉","おとしだま","Tiền mừng tuổi"],["お見舞い","おみまい","Thăm bệnh, quà thăm bệnh"],["興味","きょうみ","Sự hứng thú, quan tâm"],["情報","じょうほう","Thông tin"],["文法","ぶんぽう","Ngữ pháp"],["発音","はつおん","Phát âm"],["猿","さる","Con khỉ"],["えさ","えさ","Thức ăn cho động vật"],["おもちゃ","おもちゃ","Đồ chơi"],["絵本","えほん","Sách tranh"],["絵はがき","えはがき","Bưu thiếp có hình"],["ドライバー","ドライバー","Tuốc-nơ-vít; tài xế"],["ハンカチ","ハンカチ","Khăn tay"],["靴下","くつした","Tất, vớ"],["手袋","てぶくろ","Găng tay"],["幼稚園","ようちえん","Trường mẫu giáo"],["暖房","だんぼう","Hệ thống sưởi"],["冷房","れいぼう","Hệ thống làm mát"],["温度","おんど","Nhiệt độ"],["祖父","そふ","Ông của mình"],["祖母","そぼ","Bà của mình"],["孫","まご","Cháu của mình"],["お孫さん","おまごさん","Cháu của người khác"],["おじ","おじ","Chú, bác, cậu của mình"],["おじさん","おじさん","Chú, bác, cậu của người khác"],["おば","おば","Cô, dì, bác gái của mình"],["おばさん","おばさん","Cô, dì, bác gái của người khác"],["管理人","かんりにん","Người quản lý"],["～さん","～さん","Ông, bà, anh, chị…"],["この間","このあいだ","Hôm trước, dạo trước"]],Bf=[["包みます","つつみます","Gói, bọc"],["沸かします","わかします","Đun sôi"],["混ぜます","まぜます","Trộn"],["計算します","けいさんします","Tính toán"],["並びます","ならびます","Xếp hàng"],["丈夫な","じょうぶな","Chắc chắn, bền"],["アパート","アパート","Căn hộ"],["弁護士","べんごし","Luật sư"],["音楽家","おんがくか","Nhạc sĩ"],["子どもたち","こどもたち","Những đứa trẻ"],["自然","しぜん","Thiên nhiên"],["教育","きょういく","Giáo dục"],["文化","ぶんか","Văn hóa"],["社会","しゃかい","Xã hội"],["政治","せいじ","Chính trị"],["法律","ほうりつ","Pháp luật"],["戦争","せんそう","Chiến tranh"],["平和","へいわ","Hòa bình"],["目的","もくてき","Mục đích"],["論文","ろんぶん","Luận văn, bài nghiên cứu"],["楽しみ","たのしみ","Niềm vui, điều mong đợi"],["ミキサー","ミキサー","Máy xay, máy trộn"],["やかん","やかん","Ấm đun nước"],["蓋","ふた","Cái nắp"],["栓抜き","せんぬき","Dụng cụ mở nắp chai"],["缶切り","かんきり","Dụng cụ mở hộp"],["缶詰","かんづめ","Đồ hộp"],["のし袋","のしぶくろ","Phong bì đựng tiền mừng"],["風呂敷","ふろしき","Khăn vuông gói đồ kiểu Nhật"],["そろばん","そろばん","Bàn tính"],["体温計","たいおんけい","Nhiệt kế đo thân nhiệt"],["材料","ざいりょう","Nguyên liệu"],["ある～","ある～","Một… nọ"],["一生懸命","いっしょうけんめい","Hết sức, chăm chỉ"],["なぜ","なぜ","Tại sao"],["どのくらい","どのくらい","Bao lâu, bao nhiêu"],["国連","こくれん","Liên Hợp Quốc"],["出ます","でます","Nhận được (tiền thưởng)"],["半分","はんぶん","Một nửa"],["ローン","ローン","Khoản vay, trả góp"]],Lf=[["増えます","ふえます","Tăng lên"],["減ります","へります","Giảm xuống"],["上がります","あがります","Tăng lên (giá cả)"],["下がります","さがります","Giảm xuống (giá cả)"],["切れます","きれます","Bị đứt"],["取れます","とれます","Bị tuột, rơi ra"],["落ちます","おちます","Rơi xuống"],["無くなります","なくなります","Hết, cạn, mất đi"],["変な","へんな","Kỳ lạ"],["幸せな","しあわせな","Hạnh phúc"],["楽な","らくな","Thoải mái, dễ dàng"],["うまい","うまい","Ngon, giỏi"],["まずい","まずい","Dở, không ngon"],["つまらない","つまらない","Chán, không thú vị"],["優しい","やさしい","Hiền lành, dịu dàng"],["ガソリン","ガソリン","Xăng"],["火","ひ","Lửa"],["パンフレット","パンフレット","Tờ rơi, tập giới thiệu"],["今にも","いまにも","Sắp sửa, bất cứ lúc nào"],["わあ","わあ","Ôi!, Wow!"]],Pf=[["泣きます","なきます","Khóc"],["笑います","わらいます","Cười"],["眠ります","ねむります","Ngủ"],["乾きます","かわきます","Khô"],["濡れます","ぬれます","Ướt"],["滑ります","すべります","Trượt, trơn trượt"],["起きます","おきます","Xảy ra (tai nạn, sự cố)"],["調節します","ちょうせつします","Điều chỉnh"],["安全な","あんぜんな","An toàn"],["危険な","きけんな","Nguy hiểm"],["濃い","こい","Đậm, đặc"],["薄い","うすい","Nhạt, loãng, mỏng"],["厚い","あつい","Dày"],["太い","ふとい","To, dày"],["細い","ほそい","Nhỏ, mảnh"],["空気","くうき","Không khí"],["涙","なみだ","Nước mắt"],["和食","わしょく","Món ăn Nhật"],["洋食","ようしょく","Món ăn phương Tây"],["おかず","おかず","Món ăn kèm"],["量","りょう","Lượng, số lượng"],["倍","ばい","Gấp… lần"],["シングル","シングル","Phòng đơn"],["ツイン","ツイン","Phòng đôi"],["洗濯物","せんたくもの","Quần áo cần giặt"],["DVD","ディーブイディー","Đĩa DVD"],["ホテルひろしま","ホテルひろしま","Khách sạn Hiroshima"],["どうなさいますか","どうなさいますか","Anh/chị muốn làm gì ạ?"],["カット","カット","Cắt tóc"],["シャンプー","シャンプー","Dầu gội; gội đầu"],["どういうふうになさいますか","どういうふうになさいますか","Anh/chị muốn làm kiểu như thế nào ạ?"],["ショート","ショート","Kiểu tóc ngắn"],["～みたいにしてください","～みたいにしてください","Hãy làm giống như…"],["これでよろしいでしょうか","これでよろしいでしょうか","Như thế này đã được chưa ạ?"],["お疲れさまでした","おつかれさまでした","Anh/chị đã vất vả rồi"]],Rf=[["信じます","しんじます","Tin, tin tưởng"],["キャンセルします","キャンセルします","Hủy"],["知らせます","しらせます","Thông báo, cho biết"],["保証書","ほしょうしょ","Phiếu bảo hành"],["領収書","りょうしゅうしょ","Hóa đơn, biên lai"],["キャンプ","キャンプ","Cắm trại"],["中止","ちゅうし","Sự hủy bỏ, đình chỉ"],["梅","うめ","Hoa mơ, cây mơ"],["110番","ひゃくとおばん","Số điện thoại gọi cảnh sát ở Nhật"],["119番","ひゃくじゅうきゅうばん","Số điện thoại cứu hỏa, cấp cứu ở Nhật"],["急に","きゅうに","Đột nhiên"],["無理に","むりに","Cố ép, cố làm quá sức"],["楽しみにしています","たのしみにしています","Mong chờ, háo hức"],["以上です","いじょうです","Xin hết, trên đây là hết"],["係員","かかりいん","Nhân viên phụ trách"],["コース","コース","Đường chạy, lộ trình, khóa học"],["スタート","スタート","Điểm xuất phát, bắt đầu"],["一位","いちい","Vị trí thứ nhất"],["優勝します","ゆうしょうします","Giành chiến thắng, vô địch"]],Df=[["渡します","わたします","Đưa, trao"],["帰って来ます","かえってきます","Trở về"],["出ます","でます","Xuất phát, rời bến (xe buýt)"],["届きます","とどきます","Được giao đến, đến nơi"],["入学します","にゅうがくします","Nhập học"],["卒業します","そつぎょうします","Tốt nghiệp"],["焼きます","やきます","Nướng"],["焼けます","やけます","Được nướng chín"],["留守","るす","Vắng nhà"],["宅配便","たくはいびん","Dịch vụ chuyển phát tận nhà"],["原因","げんいん","Nguyên nhân"],["こちら","こちら","Phía tôi, chỗ tôi; cách nói lịch sự của これ"],["～の所","～のところ","Chỗ, nơi của…"],["半年","はんとし","Nửa năm"],["ちょうど","ちょうど","Vừa đúng, đúng lúc"],["たった今","たったいま","Vừa mới"],["今いいですか","いまいいですか","Bây giờ có tiện không?"],["ガスサービスセンター","ガスサービスセンター","Trung tâm dịch vụ gas"],["ガスレンジ","ガスレンジ","Bếp gas"],["具合","ぐあい","Tình trạng, trạng thái"],["申し訳ありません","もうしわけありません","Xin lỗi (cách nói trang trọng)"],["どちら様でしょうか","どちらさまでしょうか","Xin hỏi ai đấy ạ?"],["お待たせしました","おまたせしました","Xin lỗi đã để anh/chị chờ lâu"],["向かいます","むかいます","Đi đến, hướng đến"]],_f=[["吹きます","ふきます","Thổi (gió)"],["燃えます","もえます","Cháy"],["亡くなります","なくなります","Qua đời"],["集まります","あつまります","Tập trung, tụ tập"],["別れます","わかれます","Chia tay"],["します","します","Có (âm thanh, giọng nói, vị, mùi)"],["厳しい","きびしい","Nghiêm khắc, khắt khe"],["酷い","ひどい","Khủng khiếp, tồi tệ"],["怖い","こわい","Đáng sợ"],["実験","じっけん","Thí nghiệm"],["データ","データ","Dữ liệu"],["人口","じんこう","Dân số"],["匂い","におい","Mùi"],["科学","かがく","Khoa học"],["医学","いがく","Y học"],["文学","ぶんがく","Văn học"],["パトカー","パトカー","Xe tuần tra cảnh sát"],["救急車","きゅうきゅうしゃ","Xe cấp cứu"],["賛成","さんせい","Tán thành, đồng ý"],["反対","はんたい","Phản đối"],["大統領","だいとうりょう","Tổng thống"],["～によると","～によると","Theo…, dựa theo…"],["婚約します","こんやくします","Đính hôn"],["どうも","どうも","Có vẻ như, dường như"],["恋人","こいびと","Người yêu"],["相手","あいて","Đối phương, người kia"],["知り合います","しりあいます","Quen biết, làm quen"]],Af=[["降ろします・下ろします","おろします","Hạ xuống, lấy xuống"],["届けます","とどけます","Đưa đến, chuyển đến"],["世話をします","せわをします","Chăm sóc"],["録音します","ろくおんします","Ghi âm"],["嫌な","いやな","Ghét, không thích"],["塾","じゅく","Trung tâm học thêm, luyện thi"],["生徒","せいと","Học sinh"],["ファイル","ファイル","Tệp tài liệu, bìa kẹp tài liệu"],["自由に","じゆうに","Một cách tự do"],["～間","～かん","Trong khoảng, suốt…"],["いいことですね","いいことですね","Điều đó hay quá nhỉ!"],["お忙しいですか","おいそがしいですか","Anh/chị có bận không ạ?"],["営業","えいぎょう","Kinh doanh, hoạt động kinh doanh"],["それまでに","それまでに","Trước thời điểm đó"],["構いません","かまいません","Không sao, không vấn đề gì"],["楽しみます","たのしみます","Tận hưởng, vui vẻ"]],$f=[["利用します","りようします","Sử dụng"],["勤めます","つとめます","Làm việc tại công ty"],["掛けます","かけます","Ngồi xuống ghế"],["過ごします","すごします","Trải qua, dành thời gian"],["いらっしゃいます","いらっしゃいます","Đi, đến, ở (kính ngữ)"],["召し上がります","めしあがります","Ăn, uống (kính ngữ)"],["おっしゃいます","おっしゃいます","Nói (kính ngữ)"],["なさいます","なさいます","Làm (kính ngữ)"],["ご覧になります","ごらんになります","Xem, nhìn (kính ngữ)"],["ご存じです","ごぞんじです","Biết (kính ngữ)"],["挨拶","あいさつ","Chào hỏi, lời chào"],["旅館","りょかん","Nhà trọ kiểu Nhật truyền thống"],["バス停","バスてい","Bến xe buýt"],["奥様","おくさま","Vợ của người khác (cách gọi lịch sự)"],["～様","～さま","Ngài, ông, bà (kính ngữ của ～さん)"],["たまに","たまに","Thỉnh thoảng"],["どなたでも","どなたでも","Bất kỳ ai"],["～と言います","～といいます","Tên là…, được gọi là…"],["一年一組","いちねんいちくみ","Lớp 1-1"],["熱を出します","ねつをだします","Bị sốt"],["よろしくお伝えください","よろしくおつたえください","Cho tôi gửi lời hỏi thăm"],["失礼いたします","しつれいいたします","Xin phép, xin thất lễ"],["小学校","しょうがっこう","Trường tiểu học"]],Kf=[["参ります","まいります","Đi, đến (khiêm nhường ngữ)"],["おります","おります","Ở (khiêm nhường ngữ của います)"],["頂きます","いただきます","Ăn, uống, nhận (khiêm nhường ngữ)"],["申します","もうします","Nói, tên là (khiêm nhường ngữ)"],["致します","いたします","Làm (khiêm nhường ngữ)"],["拝見します","はいけんします","Xem (khiêm nhường ngữ)"],["存じます","ぞんじます","Biết (khiêm nhường ngữ)"],["伺います","うかがいます","Hỏi, đến thăm (khiêm nhường ngữ)"],["お目にかかります","おめにかかります","Gặp (khiêm nhường ngữ)"],["入れます","いれます","Pha (cà phê), cho vào"],["用意します","よういします","Chuẩn bị"],["私","わたくし","Tôi (cách nói trang trọng)"],["ガイド","ガイド","Hướng dẫn viên"],["メールアドレス","メールアドレス","Địa chỉ email"],["スケジュール","スケジュール","Lịch trình, lịch làm việc"],["さ来週","さらいしゅう","Tuần sau nữa"],["さ来月","さらいげつ","Tháng sau nữa"],["さ来年","さらいねん","Năm sau nữa"],["初めに","はじめに","Trước hết, đầu tiên"],["江戸東京博物館","えどとうきょうはくぶつかん","Bảo tàng Edo-Tokyo"],["緊張します","きんちょうします","Hồi hộp, căng thẳng"],["賞金","しょうきん","Tiền thưởng"],["麒麟","きりん","Hươu cao cổ"],["頃","ころ","Lúc, khoảng thời gian"],["夢がかないます","ゆめがかないます","Ước mơ thành hiện thực"],["応援します","おうえんします","Cổ vũ, động viên"],["心から","こころから","Từ đáy lòng, chân thành"],["感謝します","かんしゃします","Cảm ơn, biết ơn"]];function $(n,e,t="N5"){return e.map(([i,a,r,c="",o=""],s)=>({id:`${t.toLowerCase()}-lesson-${n}-${s+1}`,level:t,lessonNumber:n,word:i,reading:a,meaning:r,example:c,translation:o}))}const Hf=[...$(1,z1),...$(2,q1),...$(3,O1),...$(4,U1),...$(5,F1),...$(6,Q1),...$(7,G1),...$(8,X1),...$(9,J1),...$(10,Y1),...$(11,Z1),...$(12,nf),...$(13,ef),...$(14,tf),...$(15,af),...$(16,rf),...$(17,lf),...$(18,cf),...$(19,of),...$(20,sf),...$(21,hf),...$(22,uf),...$(23,gf),...$(24,df),...$(25,mf),...$(26,pf,"N4"),...$(27,ff,"N4"),...$(28,vf,"N4"),...$(29,xf,"N4"),...$(30,yf,"N4"),...$(31,Nf,"N4"),...$(32,kf,"N4"),...$(33,bf,"N4"),...$(34,Tf,"N4"),...$(35,jf,"N4"),...$(36,Cf,"N4"),...$(37,Sf,"N4"),...$(38,wf,"N4"),...$(39,Mf,"N4"),...$(40,Vf,"N4"),...$(41,Ef,"N4"),...$(42,Bf,"N4"),...$(43,Lf,"N4"),...$(44,Pf,"N4"),...$(45,Rf,"N4"),...$(46,Df,"N4"),...$(47,_f,"N4"),...$(48,Af,"N4"),...$(49,$f,"N4"),...$(50,Kf,"N4")];function xr(n,e){return Hf.filter(t=>t.level===n&&(e===void 0||t.lessonNumber===e))}const If=["N5","N4","N3","N2","N1"],Wf=n=>[{category:"vocabulary",title:"Từ vựng",description:"Học từ theo từng bài"},{category:"grammar",title:"Ngữ pháp",description:`Các điểm ngữ pháp ${n}`},{category:"reading",title:"Bài đọc",description:"Luyện đọc hiểu"},{category:"listening",title:"Bài nghe",description:"Luyện nghe tiếng Nhật"},{category:"exercises",title:"Bài tập",description:"Ôn tập và thực hành"}];function zf(){const{level:n}=Yn(),e=bn(),t=If.find(c=>c===n)??null;if(e.code!=="ja")return l.jsx(en,{to:`/${e.code}/path`,replace:!0});if(!t)return l.jsx(en,{to:"/ja/path",replace:!0});if(t==="N5"||t==="N4")return l.jsxs(l.Fragment,{children:[l.jsx(H,{to:"/ja/path",className:"mb-4 inline-block font-bold text-[var(--acc)]",children:"← Tất cả cấp độ JLPT"}),l.jsx(J,{title:`Lộ trình JLPT ${t}`,sub:"Chọn một mục để xem riêng danh sách bài học."}),l.jsxs("div",{className:"grid gap-3 sm:grid-cols-2",children:[Wf(t).map(({category:c,title:o,description:s})=>l.jsxs(H,{to:`/ja/path/jlpt/${t}/section/${c}`,className:"flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5",children:[l.jsxs("div",{children:[l.jsx("b",{className:"text-base",children:o}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:s})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},c)),l.jsxs(H,{to:`/ja/path/jlpt/${t}/games`,className:"flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--acc)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5",children:[l.jsxs("div",{children:[l.jsx("b",{className:"text-base",children:"🎮 Trò chơi"}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:"Ghép cặp, đua 60 giây, nhận XP mỗi ngày"})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]})]})]});const i=xr(t),a=new Map;for(const c of i)a.set(c.lessonNumber,(a.get(c.lessonNumber)??0)+1);const r=[...a.keys()].sort((c,o)=>c-o);return l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"mb-4",children:l.jsx(H,{to:"/ja/path",className:"font-bold text-[var(--acc)]",children:"← Tất cả cấp độ JLPT"})}),l.jsx(J,{title:`Lộ trình JLPT ${t}`,sub:"Chọn bài học để xem nội dung từ vựng của cấp độ này."}),r.length===0?l.jsx("div",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:l.jsxs("p",{children:[t," chưa có bài học trong dữ liệu của ứng dụng."]})}):l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:r.map(c=>{const o=a.get(c)??0;return l.jsxs(H,{to:`/ja/path/jlpt/${t}/lesson/${c}`,className:"flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:[l.jsxs("div",{children:[l.jsxs("b",{className:"text-base",children:["Bài ",c]}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:o===0?"Chưa có từ vựng":`${o} từ vựng`})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},c)})})]})}const qf={id:"1",level:"N5",category:"grammar",lessonNumber:1,title:"Giải thích ngữ pháp bài 1",audioUrl:"",exerciseSet:{sections:[]},content:`1. N1 は N2 です
Ngữ pháp 1 Khẳng định
Ý nghĩa: N1 là N2.
Dùng để giới thiệu hoặc xác định một người, sự vật, sự việc.
Cấu trúc: [N1 + は + N2 + です]
- は (wa): Trợ từ chỉ chủ đề của câu.
- です (desu): Đứng cuối câu, thể hiện sự lịch sự.
Ví dụ:
わたしはフンです。	Tôi là Hưng.
わたしは学生です。	Tôi là học sinh/sinh viên.
わたしはベトナム人です。	Tôi là người Việt Nam.
ミラーさんは会社員です。	Anh Miller là nhân viên công ty.
あの人は先生です。	Người kia là giáo viên.
Lưu ý:
- は được đọc là wa, không phải ha.
- です không mang nghĩa cụ thể là "là" trong mọi trường hợp, nhưng thường được dịch là "là" trong mẫu câu này.

2. N1 は N2 じゃありません / ではありません
Ngữ pháp 2 Phủ định
Ý nghĩa: N1 không phải là N2.
Dùng để phủ định thông tin hoặc nghề nghiệp, quốc tịch...
Cấu trúc:[N1 + は + N2 + じゃありません]
Hoặc:[N1 + は + N2 + ではありません]
Ví dụ:
わたしは先生じゃありません。	Tôi không phải giáo viên.
わたしは学生じゃありません。	Tôi không phải học sinh/sinh viên.
ミラーさんは医者ではありません。	Anh Miller không phải bác sĩ.
わたしは日本人じゃありません。	Tôi không phải người Nhật.
Phân biệt:
Cách nói	Mức độ
じゃありません	Lịch sự, thường dùng trong giao tiếp
ではありません	Lịch sự hơn, trang trọng hơn
Lưu ý: じゃありません là dạng rút gọn của ではありません.

3. N1 は N2 ですか
Ngữ pháp 3 Câu nghi vấn
Ý nghĩa: N1 có phải là N2 không?
Dùng để đặt câu hỏi xác nhận thông tin.
Cấu trúc:[N1 + は + N2 + ですか]
- か: Trợ từ đặt cuối câu để tạo câu hỏi.
- Khi đặt câu hỏi dạng này, không cần đảo vị trí chủ ngữ và vị ngữ.

Ví dụ:
あなたは学生ですか。	Bạn là học sinh/sinh viên phải không?
あなたはベトナム人ですか。	Bạn là người Việt Nam phải không?
ミラーさんは会社員ですか。	Anh Miller là nhân viên công ty phải không?
あの人は先生ですか。	Người kia là giáo viên phải không?

Cách trả lời:
- はい、そうです。: Vâng, đúng vậy.
- いいえ、そうじゃありません。: Không, không phải vậy.
- いいえ、学生じゃありません。: Không, tôi không phải học sinh/sinh viên.
Lưu ý: Trong tiếng Nhật lịch sự, thường không cần dấu hỏi ở cuối câu khi viết theo cách truyền thống.

4. N1 も N2 です
Ngữ pháp 4 Trợ từ も
Ý nghĩa: N1 cũng là N2.
も thay thế は khi muốn diễn đạt ý nghĩa "cũng".
Cấu trúc:[N1 + も + N2 + です]
Ví dụ:
わたしは学生です。	Tôi là sinh viên.
アンさんも学生です。	An cũng là sinh viên.
わたしはベトナム人です。	Tôi là người Việt Nam.
アンさんもベトナム人です。	An cũng là người Việt Nam.

So sánh は và も:
は	Thì, là (chỉ chủ đề)	わたしは学生です。
も	Cũng	わたしも学生です。
Lưu ý quan trọng:
Khi dùng も để thay thế は thì không sử dụng đồng thời cả hai trợ từ trong cùng vị trí.
Sai: わたしはも学生です。
Đúng: わたしも学生です。

5. N1 は N2 の N3 です
Ngữ pháp 5 Trợ từ の
Ý nghĩa: N3 của N2 / N1 là N3 thuộc N2.
の dùng để nối hai danh từ, thể hiện quan hệ sở hữu, thuộc về hoặc quan hệ giữa các danh từ.
Cấu trúc:
[N1 + は + N2 + の + N3 + です]

Ví dụ:
わたしはベトナムの学生です。	Tôi là sinh viên Việt Nam.
わたしはABC会社の社員です。	Tôi là nhân viên công ty ABC.
ミラーさんはIMCの社員です。	Anh Miller là nhân viên công ty IMC.
わたしは日本語の学生です。	Tôi là học viên tiếng Nhật.

Một số cách dùng của の:
Sở hữu	わたしの本	Sách của tôi
Thuộc tổ chức	IMCの社員	Nhân viên IMC
Quốc gia	ベトナムの会社	Công ty Việt Nam
Chuyên môn	日本語の先生	Giáo viên tiếng Nhật

6. Cách kết hợp các cấu trúc trong bài 1
Đây là phần quan trọng giúp bạn vận dụng các mẫu ngữ pháp đã học vào hội thoại.
Ví dụ hội thoại giới thiệu bản thân
A. はじめまして。
Rất vui được gặp bạn lần đầu.
B. はじめまして。わたしはフンです。
Rất vui được gặp bạn. Tôi là Hưng.
A. フンさんはベトナム人ですか。
Hưng là người Việt Nam phải không?
B はい、そうです。わたしはベトナム人です。
Vâng, đúng vậy. Tôi là người Việt Nam.
A. わたしもベトナム人です。
Tôi cũng là người Việt Nam.
B.そうですか。よろしくお願いします。
Vậy à. Mong được giúp đỡ.

7. Bảng tổng hợp nhanh ngữ pháp bài 1
1	N1 は N2 です	N1 là N2
2	N1 は N2 じゃありません	N1 không phải N2
3	N1 は N2 ですか	N1 có phải N2 không?
4	N1 も N2 です	N1 cũng là N2
5	N1 は N2 の N3 です	N1 là N3 của N2`},Of={id:"2",level:"N5",category:"grammar",lessonNumber:2,title:"Giải thích ngữ pháp bài 2",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 2 tập trung vào cách sử dụng これ・それ・あれ, この・その・あの, trợ từ の và cách đặt câu hỏi để xác định đồ vật, chủ sở hữu.

1. これ・それ・あれ – Cái này, cái đó, cái kia
Ngữ pháp 1 Chỉ định từ đứng độc lập
Dùng để: Chỉ đồ vật và có thể đứng độc lập mà không cần danh từ đi sau.
Cấu trúc: これ／それ／あれ は N です
Ví dụ:
これは本です。	Đây là quyển sách.
それはかばんです。	Đó là cái cặp.
あれは車です。	Kia là chiếc xe ô tô.
Lưu ý:
- Không dùng これ・それ・あれ trực tiếp trước danh từ.
- Đúng: これは本です。
- Sai: これ本です。

2. この・その・あの – Cái… này, cái… đó, cái… kia
Ngữ pháp 2 Từ chỉ định bổ nghĩa cho danh từ
Dùng để: Bổ nghĩa cho danh từ; phía sau この・その・あの bắt buộc phải có danh từ.
Cấu trúc: この／その／あの + N は N です
Ví dụ:
この本はわたしの本です。	Quyển sách này là sách của tôi.
そのかばんはだれのですか。	Cái cặp đó là của ai?
あの人は先生です。	Người kia là giáo viên.
Phân biệt:
これ – đứng độc lập; この本 – この đứng trước danh từ
それ – đứng độc lập; その本 – その đứng trước danh từ
あれ – đứng độc lập; あの本 – あの đứng trước danh từ

3. そうです – Đúng vậy
Ngữ pháp 3 Xác nhận thông tin
Dùng để: Xác nhận một thông tin đã được hỏi hoặc đề cập trước đó.
Cấu trúc: N ですか。 → はい、そうです。／いいえ、そうじゃありません。
Cách trả lời:
- はい、そうです。: Vâng, đúng vậy.
- いいえ、そうじゃありません。: Không, không phải vậy.
Ví dụ:
A: これはあなたの本ですか。	Đây là sách của bạn phải không?
B: はい、そうです。	Vâng, đúng vậy.
A: それは辞書ですか。	Đó là từ điển phải không?
B: いいえ、そうじゃありません。	Không, không phải vậy.
Lưu ý:
- そうじゃありません là cách nói phủ định thông dụng.
- Dạng lịch sự hơn là そうではありません.

4. 何（なん／なに） – Cái gì?
Ngữ pháp 4 Hỏi tên gọi hoặc bản chất của đồ vật
Dùng để: Hỏi đồ vật đó là gì.
Cấu trúc: これ／それ／あれ は 何 ですか
Ví dụ:
これは何ですか。	Đây là cái gì?
それは何ですか。	Đó là cái gì?
あれは何ですか。	Kia là cái gì?
Cách trả lời:
これは辞書です。	Đây là quyển từ điển.
Phân biệt:
- 何（なん） thường dùng trong các cụm như 何ですか、何の本.
- 何（なに） dùng trong một số cấu trúc khác như 何をしますか.
- Ở bài này, cách đọc 何ですか là なんですか.

5. Trợ từ の – Sở hữu và quan hệ bổ nghĩa
Ngữ pháp 5 N1 の N2
Dùng để: Nối hai danh từ, thể hiện quan hệ sở hữu hoặc quan hệ bổ nghĩa.
Cấu trúc: N1 の N2 = N2 của N1
Ví dụ:
わたしの本	Sách của tôi.
ミラーさんのかばん	Cặp của anh Miller.
日本語の本	Sách tiếng Nhật.
これはわたしの傘です。	Đây là chiếc ô của tôi.
Một số cách dùng của の:
Sở hữu: わたしの本 – Sách của tôi.
Thuộc tổ chức: IMCの社員 – Nhân viên IMC.
Quốc gia: ベトナムの会社 – Công ty Việt Nam.
Chuyên môn: 日本語の先生 – Giáo viên tiếng Nhật.
5.1. Hỏi về chủ sở hữu
Cấu trúc: N は だれ の N ですか
Ví dụ:
この本はだれの本ですか。	Quyển sách này là sách của ai?
それはだれの傘ですか。	Đó là ô của ai?
Cách trả lời:
それはわたしの傘です。	Đó là ô của tôi.
5.2. Lược bỏ danh từ phía sau の
Dùng khi danh từ đã được nhắc đến trước đó, để tránh lặp lại.
Cấu trúc: N1 は N2 の です
Ví dụ:
A: これはだれの本ですか。	Đây là sách của ai?
B: わたしのです。	Là của tôi.
Ở đây, の thay cho danh từ 本 đã được nhắc đến.

6. ～か – Trợ từ nghi vấn
Ngữ pháp 6 Tạo câu hỏi
Dùng để: Đặt ở cuối câu để biến câu trần thuật thành câu hỏi.
Cấu trúc: Câu khẳng định + か
Ví dụ:
これは本です。	Đây là quyển sách.
これは本ですか。	Đây là quyển sách phải không?
あなたは学生ですか。	Bạn là học sinh phải không?
これは日本語の本ですか。	Đây là sách tiếng Nhật phải không?
Lưu ý: Trong tiếng Nhật lịch sự thông thường, khi dùng か không cần thêm dấu hỏi ở cuối câu.

7. そうですか – Vậy à, ra vậy
Ngữ pháp 7 Tiếp nhận thông tin
Dùng để: Thể hiện rằng mình đã hiểu hoặc tiếp nhận thông tin người khác vừa cung cấp.
Ví dụ:
A: これは日本のお土産です。	Đây là quà lưu niệm của Nhật Bản.
B: そうですか。	Vậy à!
Phân biệt:
そうです。 – Đúng vậy.
そうじゃありません。 – Không phải vậy.
そうですか。 – Vậy à? / Ra vậy.

8. Bảng tổng hợp ngữ pháp bài 2
Ví dụ:
これ・それ・あれ	Cái này, cái đó, cái kia – これは本です。
この・その・あの	… này, … đó, … kia – この本はわたしのです。
そうです	Đúng vậy – はい、そうです。
そうじゃありません	Không phải vậy – いいえ、そうじゃありません。
何ですか	Là cái gì? – これは何ですか。
N1 の N2	N2 của N1 – わたしの本
だれの	Của ai? – これはだれのですか。
～か	Trợ từ nghi vấn – これは本ですか。
そうですか	Vậy à, ra vậy – そうですか。`},Uf={id:"3",level:"N5",category:"grammar",lessonNumber:3,title:"Giải thích ngữ pháp bài 3",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 3 tập trung vào cách hỏi và nói về địa điểm, cách nói lịch sự về phương hướng, xuất xứ của đồ vật và giá cả.

1. ここ・そこ・あそこ・どこ – Ở đây, ở đó, ở kia, ở đâu
Ngữ pháp 1 Từ chỉ vị trí và địa điểm
Dùng để: Chỉ vị trí hoặc địa điểm.
Cấu trúc: ここ／そこ／あそこ は N です
Phân biệt:
ここ	Ở đây – gần người nói
そこ	Ở đó – gần người nghe
あそこ	Ở đằng kia – xa cả hai người
どこ	Ở đâu – dùng để hỏi
Ví dụ:
ここは教室です。	Đây là phòng học.
そこは食堂です。	Đó là nhà ăn.
あそこは図書館です。	Đằng kia là thư viện.
Câu hỏi:
トイレはどこですか。	Nhà vệ sinh ở đâu?
銀行はどこですか。	Ngân hàng ở đâu?
Cách trả lời:
銀行はあそこです。	Ngân hàng ở đằng kia.

2. こちら・そちら・あちら・どちら – Phía này, phía đó, phía kia
Ngữ pháp 2 Cách nói lịch sự về địa điểm và phương hướng
Dùng để: Nói lịch sự hơn về ここ・そこ・あそこ・どこ; cũng có thể chỉ người hoặc phương hướng trong giao tiếp lịch sự.
Phân biệt:
ここ → こちら	Phía này
そこ → そちら	Phía đó
あそこ → あちら	Phía kia
どこ → どちら	Phía nào, ở đâu
Ví dụ:
受付はどちらですか。	Quầy tiếp tân ở đâu ạ?
こちらです。	Ở phía này ạ.
お手洗いはあちらです。	Nhà vệ sinh ở phía kia ạ.

3. N は địa điểm です – N ở địa điểm nào
Ngữ pháp 3 Nói vị trí của người hoặc đồ vật
Dùng để: Nói vị trí của một người hoặc đồ vật.
Cấu trúc: N は địa điểm です
Ví dụ:
事務所は2階です。	Văn phòng ở tầng 2.
銀行は駅の前です。	Ngân hàng ở phía trước nhà ga.
先生は教室です。	Thầy giáo ở phòng học.
Câu hỏi:
Cấu trúc: N は どこ／どちら ですか
会社はどこですか。	Công ty ở đâu?
エレベーターはどちらですか。	Thang máy ở phía nào ạ?

4. N1 の N2 – N2 thuộc về hoặc có liên quan đến N1
Ngữ pháp 4 の chỉ xuất xứ hoặc nơi sản xuất
Dùng để: Ngoài ý nghĩa sở hữu đã học ở bài 2, の còn dùng để nói xuất xứ hoặc nơi sản xuất.
Cấu trúc: N1 の N2
Ví dụ:
日本の車	Xe ô tô của Nhật Bản.
イタリアの靴	Giày của Ý.
日本語の本	Sách tiếng Nhật.
これは日本のカメラです。	Đây là máy ảnh của Nhật Bản.
Câu hỏi về xuất xứ:
Cấu trúc: これは どこの N ですか
A: これはどこの時計ですか。	Đây là đồng hồ của nước nào?
B: スイスの時計です。	Đồng hồ của Thụy Sĩ.

5. N は いくらですか – Giá bao nhiêu?
Ngữ pháp 5 Hỏi giá tiền
Dùng để: Hỏi giá tiền của một món đồ.
Cấu trúc: N は いくらですか
Ví dụ:
この時計はいくらですか。	Chiếc đồng hồ này giá bao nhiêu?
そのかばんはいくらですか。	Cái cặp đó giá bao nhiêu?
Cách trả lời:
この時計は5,000円です。	Chiếc đồng hồ này giá 5.000 yên.
Một số từ cần nhớ:
いくら	Bao nhiêu tiền
円（えん）	Yên Nhật
何階（なんがい）	Tầng mấy
何番（なんばん）	Số mấy
何円（なんえん）	Bao nhiêu yên

6. Bảng tổng hợp từ chỉ định
Ngữ pháp 6 Phân biệt đại từ chỉ vật, địa điểm và phương hướng
Dùng để: Nhận biết các nhóm từ chỉ định theo khoảng cách với người nói và người nghe.
Phân biệt:
Gần người nói	Chỉ vật: これ	Chỉ địa điểm: ここ	Chỉ phương hướng / lịch sự: こちら
Gần người nghe	Chỉ vật: それ	Chỉ địa điểm: そこ	Chỉ phương hướng / lịch sự: そちら
Xa cả hai	Chỉ vật: あれ	Chỉ địa điểm: あそこ	Chỉ phương hướng / lịch sự: あちら
Dùng để hỏi	Chỉ vật: どれ	Chỉ địa điểm: どこ	Chỉ phương hướng / lịch sự: どちら
Ý nghĩa:
- これ・それ・あれ・どれ: Cái này, cái đó, cái kia, cái nào.
- ここ・そこ・あそこ・どこ: Ở đây, ở đó, ở kia, ở đâu.
- こちら・そちら・あちら・どちら: Phía này, phía đó, phía kia, phía nào.

7. Từ chỉ định đi với danh từ
Ngữ pháp 7 この・その・あの・どの + danh từ
Dùng để: Những từ này bắt buộc phải có danh từ đứng phía sau.
Phân biệt:
Gần người nói	この本 – Quyển sách này
Gần người nghe	その本 – Quyển sách đó
Xa cả hai	あの本 – Quyển sách kia
Dùng để hỏi	どの本 – Quyển sách nào
Ví dụ:
この本はわたしのです。	Quyển sách này là của tôi.
そのかばんはだれのですか。	Cái cặp đó là của ai?
あの人は先生です。	Người kia là giáo viên.
どの本があなたのですか。	Quyển sách nào là của bạn?

8. So sánh và mẹo ghi nhớ
Ngữ pháp 8 Phân biệt các nhóm từ chỉ định
So sánh:
これ・それ・あれ	Chỉ vật, đứng độc lập – これは本です。
この・その・あの	Chỉ vật, đi với danh từ – この本は高いです。
ここ・そこ・あそこ	Chỉ địa điểm – ここは学校です。
こちら・そちら・あちら	Chỉ phương hướng hoặc địa điểm lịch sự – 受付はこちらです。
Quy tắc K – S – A – D:
KO – こ	Gần người nói
SO – そ	Gần người nghe
A – あ	Xa cả hai
DO – ど	Dùng để hỏi
Mẹo: Chỉ cần nhớ âm đầu, bạn có thể suy ra cả nhóm từ.`},Ff={id:"4",level:"N5",category:"grammar",lessonNumber:4,title:"Giải thích ngữ pháp bài 4",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 4 giới thiệu cách nói giờ giấc, động từ thể ます và cách diễn đạt thời điểm, khoảng thời gian.

1. 今 ～時 ～分です – Bây giờ là mấy giờ?
Ngữ pháp 1 Nói thời gian hiện tại
Dùng để: Nói giờ hiện tại.
Cấu trúc: 今は～時～分です
Ví dụ:
今は3時です。	Bây giờ là 3 giờ.
今は7時30分です。	Bây giờ là 7 giờ 30 phút.
今は9時15分です。	Bây giờ là 9 giờ 15 phút.
Câu hỏi:
Cấu trúc: 今何時ですか
A: 今何時ですか。	Bây giờ là mấy giờ?
B: 8時20分です。	8 giờ 20 phút.
Lưu ý:
Cách đọc đặc biệt:
4 giờ	よじ
7 giờ	しちじ
9 giờ	くじ
1 phút	いっぷん
3 phút	さんぷん
6 phút	ろっぷん
8 phút	はっぷん
10 phút	じゅっぷん／じっぷん
30 phút	さんじゅっぷん／はん

2. Động từ thể ます – Thể lịch sự
Ngữ pháp 2 Khẳng định, phủ định và quá khứ
Dùng để: Nói về hành động hiện tại, thói quen và quá khứ; tùy ngữ cảnh, Vます cũng có thể nói về tương lai.
Phân biệt:
Khẳng định hiện tại	Vます	Làm
Phủ định hiện tại	Vません	Không làm
Khẳng định quá khứ	Vました	Đã làm
Phủ định quá khứ	Vませんでした	Đã không làm
Ví dụ với 働きます (làm việc):
働きます	Làm việc
働きません	Không làm việc
働きました	Đã làm việc
働きませんでした	Đã không làm việc
Ví dụ:
毎日働きます。	Tôi làm việc mỗi ngày.
日曜日は働きません。	Chủ nhật tôi không làm việc.
昨日働きました。	Hôm qua tôi đã làm việc.
昨日は働きませんでした。	Hôm qua tôi đã không làm việc.

3. N (thời gian) から N (thời gian) まで – Từ… đến…
Ngữ pháp 3 Diễn đạt khoảng thời gian
Dùng để: Nói thời điểm bắt đầu và kết thúc của một khoảng thời gian.
Cấu trúc: Thời gian bắt đầu から Thời gian kết thúc まで
Phân biệt:
から	Từ
まで	Đến
Ví dụ:
9時から5時まで働きます。	Tôi làm việc từ 9 giờ đến 5 giờ.
月曜日から金曜日まで勉強します。	Tôi học từ thứ Hai đến thứ Sáu.
何時から何時まで働きますか。	Bạn làm việc từ mấy giờ đến mấy giờ?
Có thể sử dụng riêng từng trợ từ:
9時から働きます。	Tôi làm việc từ 9 giờ.
5時まで働きます。	Tôi làm việc đến 5 giờ.

4. N1 と N2 – Và
Ngữ pháp 4 Nối các danh từ
Dùng để: Liệt kê đầy đủ những đối tượng được nhắc đến.
Cấu trúc: N1 と N2
Ví dụ:
月曜日と火曜日	Thứ Hai và thứ Ba.
土曜日と日曜日	Thứ Bảy và Chủ nhật.
銀行の休みは土曜日と日曜日です。	Ngày nghỉ của ngân hàng là thứ Bảy và Chủ nhật.
Phân biệt:
- と nối các danh từ và thường mang nghĩa liệt kê đầy đủ.
- や liệt kê một số đối tượng, còn những đối tượng khác có thể tồn tại; sẽ học ở bài sau.

5. ～ね – Nhỉ, nhỉ?
Ngữ pháp 5 Trợ từ cuối câu
Dùng để: Xác nhận thông tin, tìm kiếm sự đồng tình hoặc thể hiện cảm xúc với người nghe.
Cấu trúc: Câu + ね
Ví dụ:
毎日忙しいですね。	Ngày nào cũng bận nhỉ!
いい天気ですね。	Thời tiết đẹp nhỉ!
今日は休みですね。	Hôm nay được nghỉ nhỉ!
Lưu ý: ね thường tạo cảm giác gần gũi và tự nhiên trong hội thoại.

6. N (thời gian) に Vます – Làm gì vào lúc nào
Ngữ pháp 6 に chỉ thời điểm hành động
Dùng để: Nói một hành động diễn ra vào một thời điểm cụ thể.
Cấu trúc: N (thời gian) + に + Vます
Ví dụ:
6時に起きます。	ろくじにおきます。 – Tôi thức dậy lúc 6 giờ.
7時に朝ご飯を食べます。	しちじにあさごはんをたべます。 – Tôi ăn sáng lúc 7 giờ.
9時に勉強します。	くじにべんきょうします。 – Tôi học lúc 9 giờ.
11時に寝ます。	じゅういちじにねます。 – Tôi ngủ lúc 11 giờ.

7. Khi nào sử dụng に?
Ngữ pháp 7 に đi với thời gian xác định
Dùng để: Gắn với thời gian cụ thể như giờ, thứ, ngày tháng hoặc năm.
Ví dụ:
Giờ: 6時に – lúc 6 giờ.
Ngày: 月曜日に – vào thứ Hai.
Ngày tháng: 12月1日に – vào ngày 1 tháng 12.
Năm: 2026年に – vào năm 2026.

8. Những trường hợp không dùng に
Ngữ pháp 8 Từ chỉ thời gian không xác định cụ thể
Dùng để: Một số từ chỉ thời gian thường không đi với に.
Ví dụ:
今日（きょう）勉強します。	Hôm nay tôi học.
明日（あした）働きます。	Ngày mai tôi làm việc.
昨日（きのう）休みました。	Hôm qua tôi đã nghỉ.
毎日（まいにち）日本語を勉強します。	Mỗi ngày tôi học tiếng Nhật.
今（いま）勉強します。	Bây giờ tôi học.
Lưu ý:
- 毎朝 thường không đi với に: 毎朝6時に起きます。
- Trong câu này 毎朝 không có に, nhưng thời điểm cụ thể 6時 vẫn có に.

9. Câu hỏi với 何時に
Ngữ pháp 9 Hỏi thời điểm hành động
Dùng để: Hỏi một hành động diễn ra lúc mấy giờ.
Cấu trúc: 何時に + Vますか
Ví dụ:
何時に起きますか。	Bạn thức dậy lúc mấy giờ?
何時に寝ますか。	Bạn đi ngủ lúc mấy giờ?
何時に学校へ行きますか。	Bạn đi đến trường lúc mấy giờ?
Ví dụ hội thoại:
A: 毎朝何時に起きますか。	Mỗi sáng bạn thức dậy lúc mấy giờ?
B: 6時に起きます。	Tôi thức dậy lúc 6 giờ.

10. Phân biệt に và から・まで
Ngữ pháp 10 Thời điểm và khoảng thời gian
So sánh:
に	Vào lúc	9時に始まります。
から	Từ	9時から勉強します。
まで	Đến	5時まで働きます。
から～まで	Từ… đến…	9時から5時まで働きます。
Ghi nhớ:
- に: thời điểm hành động xảy ra.
- から: thời điểm bắt đầu.
- まで: thời điểm kết thúc.`},Qf={id:"5",level:"N5",category:"grammar",lessonNumber:5,title:"Giải thích ngữ pháp bài 5",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 5 giới thiệu cách nói về di chuyển, phương tiện giao thông, thời điểm và trợ từ cuối câu.

1. N (địa điểm) へ 行きます・来ます・帰ります – Di chuyển đến đâu
Ngữ pháp 1 へ chỉ phương hướng hoặc địa điểm hướng tới
Dùng để: Nói đi, đến hoặc trở về một địa điểm.
Cấu trúc: Địa điểm へ 行きます／来ます／帰ります
Động từ:
行きます（いきます）	Đi
来ます（きます）	Đến
帰ります（かえります）	Trở về
Ví dụ:
日本へ行きます。	Tôi đi Nhật Bản.
学校へ行きます。	Tôi đi đến trường.
うちへ帰ります。	Tôi về nhà.
友達がベトナムへ来ます。	Bạn tôi đến Việt Nam.
Lưu ý: へ trong trường hợp này được đọc là え, không đọc là he.

2. どこへも 行きません・来ません・帰りません – Không đi/đến/về đâu cả
Ngữ pháp 2 どこへも kết hợp với động từ phủ định
Dùng để: Diễn tả không đi, đến hoặc trở về bất kỳ địa điểm nào.
Cấu trúc: どこへも + 行きません／来ません／帰りません
Ví dụ:
どこへも行きません。	Tôi không đi đâu cả.
どこへも来ません。	Tôi không đến đâu cả.
どこへも帰りません。	Tôi không về đâu cả.
日曜日はどこへも行きませんでした。	Chủ nhật tôi đã không đi đâu cả.
Lưu ý: も kết hợp với động từ phủ định để diễn tả không có địa điểm nào được lựa chọn.

3. Phương tiện + で + 行きます・来ます・帰ります – Di chuyển bằng phương tiện gì
Ngữ pháp 3 で chỉ phương tiện di chuyển
Dùng để: Nói phương tiện được sử dụng để di chuyển.
Cấu trúc: Phương tiện で 行きます／来ます／帰ります
Ví dụ:
バスで行きます。	Tôi đi bằng xe buýt.
電車で会社へ行きます。	Tôi đi đến công ty bằng tàu điện.
飛行機で日本へ行きます。	Tôi đi Nhật Bản bằng máy bay.
バスで来ます。	Tôi đến bằng xe buýt.
電車でうちへ帰ります。	Tôi về nhà bằng tàu điện.
自転車で学校へ行きます。	Tôi đi học bằng xe đạp.
Một số phương tiện:
電車（でんしゃ）	Tàu điện
地下鉄（ちかてつ）	Tàu điện ngầm
新幹線（しんかんせん）	Tàu cao tốc Shinkansen
飛行機（ひこうき）	Máy bay
バス	Xe buýt
タクシー	Taxi
自転車（じてんしゃ）	Xe đạp
車（くるま）	Ô tô
船（ふね）	Thuyền, tàu thủy
Trường hợp đặc biệt:
歩いて学校へ行きます。	Tôi đi bộ đến trường.
Đi bộ dùng 歩いて（あるいて）, không nói 歩きで.

4. Người + と + 行きます・来ます・帰ります – Đi cùng ai
Ngữ pháp 4 と chỉ người cùng thực hiện hành động
Dùng để: Nói đi, đến hoặc trở về cùng với một người hay một nhóm người.
Cấu trúc: Người と 行きます／来ます／帰ります
Ví dụ:
友達と日本へ行きます。	Tôi đi Nhật Bản cùng bạn.
友達とベトナムへ来ます。	Tôi đến Việt Nam cùng bạn.
家族と家へ帰ります。	Tôi về nhà cùng gia đình.
家族と旅行します。	Tôi đi du lịch cùng gia đình.
彼女と映画館へ行きます。	Tôi đi rạp chiếu phim cùng bạn gái.
Trường hợp đi một mình:
一人で日本へ行きます。	Tôi đi Nhật Bản một mình.
一人でベトナムへ来ます。	Tôi đến Việt Nam một mình.
一人で国へ帰ります。	Tôi về nước một mình.
一人で旅行します。	Tôi đi du lịch một mình.
Lưu ý: Đi một mình dùng 一人で, không dùng 一人と.

5. いつ – Khi nào?
Ngữ pháp 5 Hỏi thời điểm xảy ra hành động
Dùng để: Hỏi khi nào một hành động diễn ra.
Cấu trúc: いつ + động từ ますか
Ví dụ:
いつ日本へ行きますか。	Khi nào bạn đi Nhật Bản?
いつベトナムへ来ましたか。	Bạn đã đến Việt Nam khi nào?
いつ国へ帰りますか。	Khi nào bạn về nước?
Trả lời:
来週行きます。	Tuần sau tôi đi.
来週来ます。	Tuần sau tôi đến.
来週帰ります。	Tuần sau tôi về.
3月に帰ります。	Tôi về vào tháng 3.
Lưu ý: Khi hỏi với いつ, thông thường không đặt に ngay sau いつ.

6. ～よ – Đấy, nhé, đó
Ngữ pháp 6 Trợ từ cuối câu
Dùng để: Cung cấp thông tin mới, nhấn mạnh hoặc nhắc nhở người nghe.
Cấu trúc: Câu + よ
Ví dụ:
この電車は東京へ行きますよ。	Tàu này đi Tokyo đấy.
この電車は東京へ来ますよ。	Tàu này đến Tokyo đấy.
この電車で東京へ帰りますよ。	Tôi sẽ về Tokyo bằng tàu này đấy.
明日は休みですよ。	Ngày mai được nghỉ đấy.
ここは静かですよ。	Ở đây yên tĩnh lắm đấy.
Phân biệt ね và よ:
ね	Nhỉ, nhỉ?	Tìm kiếm sự đồng tình.
よ	Đấy, nhé.	Cung cấp hoặc nhấn mạnh thông tin.`},Gf={id:"6",level:"N5",category:"grammar",lessonNumber:6,title:"Giải thích ngữ pháp bài 6",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 6 giới thiệu trợ từ を và で, cách nói về hoạt động cùng người khác, lời mời, đề nghị và cách dùng 何（なん・なに）.

1. N を Vます – Trợ từ を
Ngữ pháp 1 を đánh dấu đối tượng của hành động
Dùng để: Diễn tả hành động tác động lên một đối tượng.
Cấu trúc: N + を + Vます
Ví dụ:
ご飯を食べます。	Ăn cơm.
水を飲みます。	Uống nước.
本を読みます。	Đọc sách.
音楽を聞きます。	Nghe nhạc.
テレビを見ます。	Xem tivi.

2. N を します – Làm một việc gì đó
Ngữ pháp 2 をします đi với danh từ chỉ hoạt động hoặc sự kiện
Dùng để: Nói thực hiện một hoạt động.
Cấu trúc: N + を + します
Ví dụ:
勉強をします。	Học bài.
仕事をします。	Làm việc.
サッカーをします。	Chơi bóng đá.
テニスをします。	Chơi tennis.

3. N (địa điểm) で Vます – Nơi diễn ra hành động
Ngữ pháp 3 で chỉ địa điểm hành động
Dùng để: Nói nơi một hành động diễn ra.
Cấu trúc: Địa điểm + で + Vます
Ví dụ:
図書館で本を読みます。	Đọc sách ở thư viện.
学校で勉強します。	Học ở trường.
レストランでご飯を食べます。	Ăn cơm ở nhà hàng.
Phân biệt に và で:
に	Chỉ nơi tồn tại hoặc điểm đến trong những cấu trúc tương ứng.
で	Chỉ nơi diễn ra hành động.

4. N と Vます – Làm gì cùng với ai
Ngữ pháp 4 と chỉ người cùng thực hiện hành động
Dùng để: Nói thực hiện hành động cùng với người khác.
Cấu trúc: N + と + Vます
Ví dụ:
友達と映画を見ます。	Xem phim cùng bạn.
母と買い物します。	Mua sắm cùng mẹ.
友達と日本語を勉強します。	Học tiếng Nhật cùng bạn.

5. Vませんか – Rủ rê, mời ai đó
Ngữ pháp 5 Lời mời lịch sự
Dùng để: Mời hoặc đề nghị người khác cùng làm một việc.
Cấu trúc: Vます → Vませんか
Ví dụ:
一緒に映画を見ませんか。	Cùng xem phim nhé?
コーヒーを飲みませんか。	Uống cà phê nhé?
一緒に勉強しませんか。	Cùng học nhé?

6. Vましょう – Cùng làm nhé
Ngữ pháp 6 Đề nghị cùng thực hiện hành động
Dùng để: Đề nghị hoặc rủ người khác cùng thực hiện một hành động.
Cấu trúc: Vます → Vましょう
Ví dụ:
行きましょう。	Chúng ta đi thôi.
食べましょう。	Cùng ăn nhé.
勉強しましょう。	Cùng học nhé.
Phân biệt:
Vませんか	Lời mời mang tính hỏi ý kiến, lịch sự.
Vましょう	Lời đề nghị cùng thực hiện, mang tính quyết định hơn.

7. 何（なん・なに） – Cái gì?
Ngữ pháp 7 Hai cách đọc của 何
何 có nghĩa là “cái gì”, có hai cách đọc là なん và なに tùy theo cụm từ.
Phân biệt:
なん	Thường dùng trong các cụm quen thuộc như 何ですか, 何時, 何歳, 何曜日.
なに	Thường dùng trước trợ từ を, như 何をしますか.
Ví dụ với なん:
これは何ですか。	Đây là cái gì?
何歳ですか。	Bao nhiêu tuổi?
何時ですか。	Mấy giờ?
何曜日ですか。	Thứ mấy?
Ví dụ với なに:
何を食べますか。	Bạn ăn gì?
何を飲みますか。	Bạn uống gì?
何を買いますか。	Bạn mua gì?
Mẹo ghi nhớ: Học theo các cụm quen thuộc như 何ですか、何時、何を thay vì chỉ dựa vào chữ đứng sau để đoán cách đọc.

8. 何をしますか – Bạn làm gì?
Ngữ pháp 8 Hỏi về hoạt động
Dùng để: Hỏi người khác đang làm gì hoặc sẽ làm gì.
Cấu trúc: 何（なに） + を + しますか
Ví dụ:
何をしますか。	Bạn làm gì?
今日、何をしますか。	Hôm nay bạn làm gì?
日曜日、何をしますか。	Chủ nhật bạn làm gì?
昨日、何をしましたか。	Hôm qua bạn đã làm gì?
Cách trả lời:
A: 今日、何をしますか。	Hôm nay bạn làm gì?
B: 日本語を勉強します。	Tôi học tiếng Nhật.
Ví dụ khác:
A: 日曜日、何をしましたか。	Chủ nhật bạn đã làm gì?
B: 映画を見ました。	Tôi đã xem phim.

9. 何をしますか・何をしませんか・何をしましたか・何をしませんでしたか
Ngữ pháp 9 Hỏi về hành động ở các thể
Mẫu câu:
何をしますか	Làm gì? (hiện tại hoặc tương lai)
何をしませんか	Không làm gì? (hỏi dạng phủ định)
何をしましたか	Đã làm gì?
何をしませんでしたか	Đã không làm gì?

10. Hội thoại mẫu
Hội thoại 1: Hỏi hoạt động hôm nay
A: 今日、何をしますか。	Hôm nay bạn làm gì?
B: 図書館で勉強します。	Tôi học ở thư viện.
Hội thoại 2: Rủ đi xem phim
A: 土曜日、一緒に映画を見ませんか。	Thứ Bảy cùng xem phim nhé?
B: いいですね。見ましょう。	Được đấy. Cùng xem nhé.

11. Tổng hợp ngữ pháp bài 6
何（なん・なに）	Cái gì
何をしますか	Làm gì?
N を Vます	Làm hành động với đối tượng
N を します	Thực hiện hoạt động
Địa điểm で Vます	Làm gì ở đâu
N と Vます	Làm cùng ai
Vませんか	Rủ rê, mời
Vましょう	Cùng làm nhé
Lưu ý: Nên tách 何（なん・なに） thành mục kiến thức về từ để hỏi, còn 何をしますか là mẫu câu ứng dụng để dễ quản lý và tái sử dụng nội dung.`},Xf={id:"7",level:"N5",category:"grammar",lessonNumber:7,title:"Giải thích ngữ pháp bài 7",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 7 giới thiệu cách nói về phương tiện, công cụ, ngôn ngữ, việc cho và nhận, gặp gỡ và hành động đã hoàn thành.

1. N で Vます – Phương tiện, công cụ
Ngữ pháp 1 で chỉ phương tiện hoặc công cụ thực hiện hành động
Dùng để: Nói phương tiện hoặc công cụ được dùng để thực hiện hành động.
Cấu trúc: Phương tiện／công cụ + で + Vます
Ví dụ:
バスで行きます。	Đi bằng xe buýt.
電車で会社へ行きます。	Đi đến công ty bằng tàu điện.
はしでご飯を食べます。	Ăn cơm bằng đũa.
日本語で話します。	Nói bằng tiếng Nhật.

2. N1 は N2 で Vます – Làm bằng ngôn ngữ nào
Ngữ pháp 2 で chỉ ngôn ngữ được sử dụng
Dùng để: Nói hoặc viết bằng một ngôn ngữ nào đó.
Cấu trúc: N1 は N2 で Vます
Ví dụ:
日本語でレポートを書きます。	Viết báo cáo bằng tiếng Nhật.
英語で話します。	Nói bằng tiếng Anh.

3. 「語」で何ですか – Nói bằng ngôn ngữ gì?
Ngữ pháp 3 Hỏi một từ hoặc cách nói trong ngôn ngữ khác
Dùng để: Hỏi một từ được nói như thế nào bằng ngôn ngữ khác.
Cấu trúc: 「Từ」 は Ngôn ngữ で 何ですか
Ví dụ hội thoại:
A: 「ありがとう」は英語で何ですか。	“Arigatou” trong tiếng Anh là gì?
B: 「Thank you」です。	Là “Thank you”.

4. N は N に あげます – Cho, tặng
Ngữ pháp 4 あげます diễn tả việc cho hoặc tặng
Dùng để: Nói người nói hoặc người thuộc phía người nói tặng vật cho người khác.
Cấu trúc: Người cho は Người nhận に Vật を あげます
Ví dụ:
私は友達に本をあげます。	Tôi tặng sách cho bạn.
母は妹にプレゼントをあげます。	Mẹ tặng quà cho em gái.

5. N は N に／から もらいます – Nhận
Ngữ pháp 5 もらいます diễn tả việc nhận
Dùng để: Nói người nhận nhận một vật từ người khác.
Cấu trúc: Người nhận は Người cho に／から Vật を もらいます
Ví dụ:
私は友達に本をもらいました。	Tôi đã nhận sách từ bạn.
私は先生から辞書をもらいました。	Tôi đã nhận từ điển từ giáo viên.

6. N に 会います – Gặp ai đó
Ngữ pháp 6 に chỉ người mình gặp
Dùng để: Nói gặp một người.
Cấu trúc: Người gặp + に + 会います
Ví dụ:
駅で友達に会います。	Tôi gặp bạn ở nhà ga.
先生に会いました。	Tôi đã gặp giáo viên.

7. もう Vました – Đã làm xong
Ngữ pháp 7 もう diễn tả việc đã hoàn thành
Dùng để: Nói một hành động đã được thực hiện rồi.
Cấu trúc: もう + Vました
Ví dụ:
もう昼ご飯を食べました。	Tôi đã ăn trưa rồi.
もう宿題をしました。	Tôi đã làm bài tập rồi.
Cách trả lời:
はい、もうしました。	Vâng, tôi làm rồi.
いいえ、まだです。	Không, vẫn chưa.`},Jf={id:"8",level:"N5",category:"grammar",lessonNumber:8,title:"Giải thích ngữ pháp bài 8",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 8 giới thiệu tính từ đuôi い và な, cách hỏi đặc điểm, diễn tả mức độ, sở thích và lựa chọn.

1. Tính từ đuôi い – い形容詞
Ngữ pháp 1 Tính từ kết thúc bằng い
Ví dụ:
大きい（おおきい）	To, lớn
小さい（ちいさい）	Nhỏ
新しい（あたらしい）	Mới
古い（ふるい）	Cũ
高い（たかい）	Cao, đắt
安い（やすい）	Rẻ
おいしい	Ngon
忙しい（いそがしい）	Bận
Cách chia tính từ い:
Khẳng định	Giữ nguyên い	高いです
Phủ định	い → くないです	高くないです
Quá khứ	い → かったです	高かったです
Quá khứ phủ định	い → くなかったです	高くなかったです
Ví dụ:
この車は高いです。	Chiếc xe này đắt.
この車は高くないです。	Chiếc xe này không đắt.
この車は高かったです。	Chiếc xe này đã đắt.

2. Tính từ đuôi な – な形容詞
Ngữ pháp 2 Tính từ な
Ví dụ:
静か（しずか）	Yên tĩnh
にぎやか	Náo nhiệt
きれい	Đẹp, sạch
有名（ゆうめい）	Nổi tiếng
親切（しんせつ）	Tốt bụng
元気（げんき）	Khỏe mạnh
暇（ひま）	Rảnh
便利（べんり）	Tiện lợi
Cách chia tính từ な:
Khẳng định	な + です	静かです
Phủ định	じゃありません	静かじゃありません
Quá khứ	でした	静かでした
Quá khứ phủ định	じゃありませんでした	静かじゃありませんでした
Lưu ý: きれい và 有名（ゆうめい） là tính từ な, dù kết thúc bằng âm い.

3. N は どうですか – Như thế nào?
Ngữ pháp 3 Hỏi cảm nhận hoặc đánh giá
Dùng để: Hỏi cảm nhận hoặc đánh giá về một sự vật, sự việc.
Cấu trúc: N は どうですか
Ví dụ:
日本の生活はどうですか。	Cuộc sống ở Nhật như thế nào?
この町はどうですか。	Thành phố này thế nào?

4. N は どんな N ですか – Là loại như thế nào?
Ngữ pháp 4 どんな hỏi đặc điểm hoặc tính chất
Dùng để: Hỏi một người hoặc sự vật có đặc điểm như thế nào.
Cấu trúc: N は どんな N ですか
Ví dụ:
東京はどんな町ですか。	Tokyo là thành phố như thế nào?
田中さんはどんな人ですか。	Anh Tanaka là người như thế nào?

5. とても／あまり – Mức độ
Ngữ pháp 5 Diễn tả mức độ
Phân biệt:
とても	Rất	Thường dùng trong câu khẳng định.
あまり	Không ... lắm	Dùng với câu phủ định.
Ví dụ:
この町はとても静かです。	Thành phố này rất yên tĩnh.
この店はあまり有名じゃありません。	Cửa hàng này không nổi tiếng lắm.

6. N が 好きです／嫌いです – Thích, ghét
Ngữ pháp 6 が đánh dấu đối tượng yêu thích hoặc không thích
Cấu trúc: N + が + 好きです／嫌いです
Ví dụ:
私は日本語が好きです。	Tôi thích tiếng Nhật.
私はスポーツが嫌いです。	Tôi ghét thể thao.

7. N が 上手です／下手です – Giỏi, kém
Ngữ pháp 7 が đánh dấu lĩnh vực giỏi hoặc kém
Cấu trúc: N + が + 上手です／下手です
Ví dụ:
彼は日本語が上手です。	Anh ấy giỏi tiếng Nhật.
私は料理が下手です。	Tôi nấu ăn kém.

8. N1 は N2 が 形容詞です – Chủ đề có đặc điểm gì
Ngữ pháp 8 Miêu tả đặc điểm cụ thể của chủ đề
Dùng để: Nói về đặc điểm hoặc tính chất của một người hay sự vật.
Cấu trúc: N1 + は + N2 + が + tính từ + です
Trong cấu trúc này:
N1	Chủ đề được nói đến.
N2	Bộ phận hoặc đặc điểm được miêu tả.
が	Đánh dấu đối tượng mang đặc điểm đó.
Ví dụ:
わたしは髪が長いです。	Tôi có mái tóc dài.
田中さんは背が高いです。	Anh Tanaka cao.
この町は道が広いです。	Đường phố ở thành phố này rộng.
この部屋は窓が大きいです。	Cửa sổ của căn phòng này lớn.
Lưu ý:
田中さんは親切です。	Anh Tanaka tốt bụng.
田中さんは頭がいいです。	Anh Tanaka thông minh.
Câu đầu miêu tả trực tiếp tính cách; câu sau miêu tả một đặc điểm của anh ấy.

9. どれ – Cái nào?
Ngữ pháp 9 どれ hỏi lựa chọn một vật trong số từ ba đối tượng trở lên
Dùng để: Hỏi lựa chọn một đồ vật.
Cấu trúc: どれ + が + N ですか
Ví dụ:
あなたのかばんはどれですか。	Cặp của bạn là cái nào?
あなたの本はどれですか。	Quyển sách của bạn là quyển nào?
田中さんの車はどれですか。	Xe của anh Tanaka là chiếc nào?
Phân biệt これ・それ・あれ・どれ:
これ	Cái này; vật gần người nói.
それ	Cái đó; vật gần người nghe.
あれ	Cái kia; vật xa cả hai.
どれ	Cái nào; dùng để hỏi lựa chọn.
Ví dụ hội thoại:
A: あなたの傘はどれですか。	Ô của bạn là cái nào?
B: それです。	Là cái đó.

10. Phân biệt どれ và どの
Ngữ pháp 10 どれ đứng độc lập, どの đi với danh từ
Phân biệt:
どれ	Đứng độc lập, không cần danh từ phía sau	どれが好きですか。
どの	Đứng trước danh từ	どの本が好きですか。
Ví dụ:
どれがあなたの本ですか。	Quyển nào là sách của bạn?
どの本があなたのですか。	Quyển sách nào là của bạn?
Ghi nhớ: どれ đứng một mình, còn どの luôn đi kèm danh từ.

11. Tổng hợp phần bổ sung bài 8
N1 は N2 が 形容詞です	Chủ đề có đặc điểm gì
どれ	Cái nào?
どれが N ですか	Cái nào là...?
どの + N	... nào?
Lưu ý: どれ là đại từ nghi vấn, còn どの bổ nghĩa cho danh từ. Nên lưu thành hai mục kiến thức riêng để tránh nhầm lẫn.`},Yf={id:"9",level:"N5",category:"grammar",lessonNumber:9,title:"Giải thích ngữ pháp bài 9",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 9 ôn cách nói về sở thích và năng lực, đồng thời giới thiệu わかります, あります, cách nêu lý do và các từ chỉ mức độ.

1. N が 好きです／嫌いです – Thích, không thích
Ngữ pháp 1 が đánh dấu đối tượng yêu thích hoặc không thích
Dùng để: Nói về sở thích hoặc điều mình không thích.
Cấu trúc: N + が + 好きです／嫌いです
Ví dụ:
私は音楽が好きです。	Tôi thích âm nhạc.
私は肉が嫌いです。	Tôi không thích thịt.

2. N が 上手です／下手です – Giỏi, kém
Ngữ pháp 2 Đánh giá năng lực hoặc khả năng
Dùng để: Nói ai đó giỏi hoặc kém ở một lĩnh vực.
Cấu trúc: N + が + 上手です／下手です
Ví dụ:
私は日本語が上手です。	Tôi giỏi tiếng Nhật.
兄は料理が上手です。	Anh trai tôi nấu ăn giỏi.

3. N が わかります – Hiểu, biết
Ngữ pháp 3 が đánh dấu điều mình hiểu hoặc biết
Dùng để: Nói có hoặc không có sự hiểu biết về một điều gì đó.
Cấu trúc: N + が + わかります
Ví dụ:
日本語がわかります。	Tôi hiểu tiếng Nhật.
漢字がわかりません。	Tôi không hiểu chữ Hán.

4. N が あります – Có, sở hữu
Ngữ pháp 4 が あります diễn tả sự tồn tại hoặc sở hữu
Dùng để: Nói mình có một vật hoặc thứ gì đó.
Cấu trúc: N + が + あります
Ví dụ:
私は車があります。	Tôi có xe ô tô.
お金があります。	Tôi có tiền.
時間がありません。	Tôi không có thời gian.

5. ～から – Vì, bởi vì
Ngữ pháp 5 から diễn tả nguyên nhân hoặc lý do
Dùng để: Nêu lý do cho một kết quả hoặc hành động.
Cấu trúc: Lý do + から + kết quả
Ví dụ:
日本語が好きですから、毎日勉強します。	Vì thích tiếng Nhật nên tôi học mỗi ngày.
忙しいですから、行きません。	Vì bận nên tôi không đi.

6. どうして – Tại sao?
Ngữ pháp 6 Hỏi lý do
Dùng để: Hỏi nguyên nhân hoặc lý do của một việc.
Cấu trúc: どうして + câu hỏi
Ví dụ hội thoại:
A: どうして日本語を勉強しますか。	Tại sao bạn học tiếng Nhật?
B: 日本へ行きたいですから。	Vì tôi muốn đi Nhật.

7. どんな + N – ... như thế nào? / Loại ... gì?
Ngữ pháp 7 どんな đứng trước danh từ để hỏi loại hoặc đặc điểm
Dùng để: Hỏi về tính chất, đặc điểm, thể loại hoặc nội dung của người, sự vật, sự việc.
Cấu trúc: どんな + N + が／を + động từ
Ví dụ:
どんな音楽が好きですか。	Bạn thích loại nhạc nào?
どんなスポーツが好きですか。	Bạn thích môn thể thao nào?
どんな食べ物が好きですか。	Bạn thích loại thức ăn nào?
どんな映画が好きですか。	Bạn thích thể loại phim nào?
どんな本を読みますか。	Bạn đọc loại sách nào?

8. よく／だいたい／たくさん／少し／あまり／全然 – Từ chỉ mức độ và tần suất
Ngữ pháp 8 Trạng từ chỉ mức độ hoặc tần suất
よく	Thường xuyên; tốt
だいたい	Đại khái; phần lớn
たくさん	Nhiều
少し（すこし）	Một chút
あまり	Không ... lắm; thường dùng với câu phủ định
全然（ぜんぜん）	Hoàn toàn không; thường dùng với câu phủ định
Ví dụ:
日本語が少しわかります。	Tôi hiểu một chút tiếng Nhật.
英語が全然わかりません。	Tôi hoàn toàn không hiểu tiếng Anh.
毎日よく勉強します。	Tôi thường xuyên học mỗi ngày.`},Zf={id:"10",level:"N5",category:"grammar",lessonNumber:10,title:"Giải thích ngữ pháp bài 10",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 10 giới thiệu cách diễn tả sự tồn tại, vị trí, từ chỉ vị trí, cách liệt kê và câu hỏi về người hoặc vật.

1. N が あります – Có, tồn tại (đồ vật)
Ngữ pháp 1 あります dùng với đồ vật và sự vật không có sự sống
Dùng với:
Đồ vật	本、机、車、テレビ
Cây cối	木、花
Sự vật, sự kiện	時間、予定、会議
Cấu trúc: N + が + あります
Ví dụ:
本があります。	ほんがあります。	Có quyển sách.
車があります。	くるまがあります。	Có xe ô tô.
机があります。	つくえがあります。	Có cái bàn.
公園に木があります。	こうえんにきがあります。	Có cây ở công viên.
時間があります。	じかんがあります。	Có thời gian.
Phủ định:
Cấu trúc: N + が + ありません
お金がありません。	Tôi không có tiền.
テレビがありません。	Không có tivi.

2. N が います – Có, tồn tại (người và động vật)
Ngữ pháp 2 います dùng với người và động vật
Dùng với:
Người	人、学生、先生、子供
Động vật	犬、猫、鳥、魚
Cấu trúc: N + が + います
Ví dụ:
学生がいます。	がくせいがいます。	Có học sinh.
先生がいます。	せんせいがいます。	Có giáo viên.
犬がいます。	いぬがいます。	Có con chó.
猫がいます。	ねこがいます。	Có con mèo.
Phủ định:
Cấu trúc: N + が + いません
教室に学生がいません。	Trong lớp không có học sinh.
庭に犬がいません。	Trong vườn không có chó.
Phân biệt あります và います:
あります	Dùng với đồ vật, cây cối và sự vật.
います	Dùng với người và động vật.
本があります。	人がいます。
花があります。	犬がいます。
車があります。	猫がいます。
Lưu ý: Cây cối thường dùng あります, không dùng います.

3. Địa điểm に N が あります／います – Ở đâu có người hoặc vật
Ngữ pháp 3 に đánh dấu địa điểm tồn tại, が đánh dấu người hoặc vật tồn tại
Dùng để: Nói có người hoặc vật ở một địa điểm.
Cấu trúc: Địa điểm + に + N + が + あります／います
Ví dụ:
部屋に机があります。	Có cái bàn trong phòng.
部屋にテレビがあります。	Có tivi trong phòng.
公園に子供がいます。	Có trẻ em ở công viên.
教室に先生がいます。	Có giáo viên trong lớp học.
机の上に本があります。	Có sách trên bàn.
Phủ định:
部屋にテレビがありません。	Trong phòng không có tivi.
公園に人がいません。	Trong công viên không có người.

4. N は địa điểm に あります／います – Người hoặc vật ở đâu
Ngữ pháp 4 Lấy người hoặc vật đã xác định làm chủ đề
Dùng để: Nói vị trí của một người hoặc vật.
Cấu trúc: N + は + địa điểm + に + あります／います
Ví dụ:
本は机の上にあります。	Quyển sách ở trên bàn.
銀行は駅の前にあります。	Ngân hàng ở phía trước nhà ga.
田中さんは事務所にいます。	Anh Tanaka ở văn phòng.
猫は箱の中にいます。	Con mèo ở trong hộp.
Phân biệt:
Địa điểm に N が あります	Ở đâu có cái gì.
N は địa điểm に あります	Cái gì ở đâu.
机の上に本があります。	Trên bàn có quyển sách.
本は机の上にあります。	Quyển sách ở trên bàn.

5. N は どこに ありますか／いますか – Ở đâu?
Ngữ pháp 5 Hỏi vị trí của người hoặc vật
Cấu trúc: N + は + どこ + に + あります／います + か
Ví dụ:
銀行はどこにありますか。	Ngân hàng ở đâu?
トイレはどこにありますか。	Nhà vệ sinh ở đâu?
先生はどこにいますか。	Giáo viên đang ở đâu?
猫はどこにいますか。	Con mèo ở đâu?
Cách trả lời:
A: 銀行はどこにありますか。	Ngân hàng ở đâu?
B: 駅の前にあります。	Ở phía trước nhà ga.
A: 田中さんはどこにいますか。	Anh Tanaka ở đâu?
B: 事務所にいます。	Ở văn phòng.
Lưu ý: Trong một số cách nói có thể lược bỏ に, ví dụ 銀行はどこですか. Khi học cấu trúc này, nên ghi nhớ mẫu どこにありますか／いますか.

6. N は どちらですか – Ở phía nào?
Ngữ pháp 6 どちら là cách nói lịch sự của どこ trong một số ngữ cảnh
Ví dụ:
トイレはどちらですか。	Nhà vệ sinh ở phía nào?
受付はどちらですか。	Quầy lễ tân ở phía nào?
Lưu ý: どちら còn có thể hỏi “bên nào” khi lựa chọn giữa hai đối tượng; cần dựa vào ngữ cảnh để phân biệt.

7. N は どこですか – Ở đâu?
Ngữ pháp 7 Cách hỏi vị trí đơn giản thường dùng trong giao tiếp
Ví dụ:
駅はどこですか。	Nhà ga ở đâu?
郵便局はどこですか。	Bưu điện ở đâu?
トイレはどこですか。	Nhà vệ sinh ở đâu?

8. N1 の N2 – Chỉ vị trí
Ngữ pháp 8 の kết nối địa điểm hoặc vật làm mốc với từ chỉ vị trí
Cấu trúc: N1 + の + N2
Từ chỉ vị trí:
上（うえ）	Phía trên
下（した）	Phía dưới
前（まえ）	Phía trước
後ろ（うしろ）	Phía sau
中（なか）	Bên trong
外（そと）	Bên ngoài
右（みぎ）	Bên phải
左（ひだり）	Bên trái
隣（となり）	Bên cạnh
近く（ちかく）	Gần
間（あいだ）	Ở giữa
Ví dụ:
机の上	Trên bàn
机の下	Dưới bàn
駅の前	Trước nhà ga
学校の隣	Bên cạnh trường học
箱の中	Bên trong hộp
銀行の近く	Gần ngân hàng
Ví dụ trong câu:
本は机の上にあります。	Quyển sách ở trên bàn.
猫は箱の中にいます。	Con mèo ở trong hộp.
銀行は郵便局の隣にあります。	Ngân hàng ở cạnh bưu điện.

9. N1 と N2 の間 – Ở giữa hai đối tượng
Ngữ pháp 9 と nối hai địa điểm làm mốc
Cấu trúc: N1 + と + N2 + の間
Dùng để: Nói một địa điểm nằm giữa hai đối tượng.
Ví dụ:
銀行は郵便局と病院の間にあります。	Ngân hàng nằm giữa bưu điện và bệnh viện.
学校は銀行と駅の間にあります。	Trường học nằm giữa ngân hàng và nhà ga.

10. N1 や N2 – Liệt kê không đầy đủ
Ngữ pháp 10 や nêu một vài đối tượng tiêu biểu, không nhất thiết liệt kê tất cả
Cấu trúc: N1 + や + N2
Ý nghĩa: N1, N2 và những thứ khác.
Ví dụ:
机の上に本やノートがあります。	Trên bàn có sách, vở và những thứ khác.
部屋にテレビやベッドがあります。	Trong phòng có tivi, giường và những thứ khác.
スーパーでパンや牛乳を買いました。	Tôi đã mua bánh mì, sữa và những thứ khác ở siêu thị.

11. N1 や N2 など – Liệt kê và vân vân
Ngữ pháp 11 など nhấn mạnh danh sách còn có những đối tượng khác
Cấu trúc: N1 + や + N2 + など
Ví dụ:
部屋に机やいすなどがあります。	Trong phòng có bàn, ghế và những thứ khác.
かばんの中に本やノートなどがあります。	Trong cặp có sách, vở và những thứ khác.
Phân biệt と và や:
と	Liệt kê những đối tượng được nêu, thường mang nghĩa đầy đủ trong phạm vi câu.
や	Liệt kê một số đối tượng tiêu biểu.
本とノートがあります。	Có sách và vở.
本やノートがあります。	Có sách, vở và những thứ khác.

12. 何がありますか – Có cái gì?
Ngữ pháp 12 Hỏi có đồ vật hoặc sự vật gì
Cấu trúc: 何 + が + あります + か
Ví dụ:
部屋に何がありますか。	Trong phòng có gì?
机の上に何がありますか。	Trên bàn có gì?
Trả lời:
本とノートがあります。	Có sách và vở.
テレビやベッドなどがあります。	Có tivi, giường và những thứ khác.

13. 誰がいますか – Có ai?
Ngữ pháp 13 Hỏi có người nào ở một địa điểm
Cấu trúc: 誰 + が + います + か
Ví dụ:
教室に誰がいますか。	Trong lớp có ai?
事務所に誰がいますか。	Trong văn phòng có ai?
Trả lời:
先生がいます。	Có giáo viên.
田中さんと山田さんがいます。	Có anh Tanaka và anh Yamada.

14. N も ありません／いません – Không có ... nào cả
Ngữ pháp 14 も kết hợp với phủ định để nhấn mạnh không có đối tượng nào
Cấu trúc: N + も + ありません／いません
Ví dụ:
部屋に誰もいません。	Trong phòng không có ai cả.
冷蔵庫に何もありません。	Trong tủ lạnh không có gì cả.
Ghi nhớ:
誰も + động từ phủ định	Không ai cả.
何も + động từ phủ định	Không có gì／không làm gì cả.

15. Tổng hợp cách dùng trợ từ trong bài 10
は	Đánh dấu chủ đề	本は机の上にあります。
が	Đánh dấu người hoặc vật tồn tại	猫がいます。
に	Đánh dấu địa điểm tồn tại	部屋にテレビがあります。
の	Kết nối danh từ và từ chỉ vị trí	机の上
と	Nối hai đối tượng	銀行と病院の間
や	Liệt kê không đầy đủ	本やノート
も	Nhấn mạnh phủ định toàn bộ	誰もいません。

16. Bảng tổng hợp ngữ pháp bài 10
N が あります	Có, tồn tại đồ vật
N が います	Có, tồn tại người hoặc động vật
N が ありません	Không có đồ vật
N が いません	Không có người hoặc động vật
Địa điểm に N が あります／います	Có vật, người hoặc động vật ở địa điểm
N は địa điểm に あります／います	Người hoặc vật ở địa điểm nào
N は どこに ありますか／いますか	Người hoặc vật ở đâu?
N1 の N2	Chỉ vị trí
N1 と N2 の間	Ở giữa hai đối tượng
N1 や N2／N1 や N2 など	Liệt kê không đầy đủ
何がありますか	Có cái gì?
誰がいますか	Có ai?
誰もいません	Không có ai.
何もありません	Không có gì.`},n0={id:"11",level:"N5",category:"grammar",lessonNumber:11,title:"Giải thích ngữ pháp bài 11",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 11 giới thiệu lượng từ, cách đếm người và đồ vật, cách hỏi số lượng và thời gian.

1. N が 数量 あります／います – Có bao nhiêu đồ vật, người hoặc động vật
Ngữ pháp 1 Dùng あります để đếm đồ vật, cây cối, sự vật; dùng います để đếm người và động vật
Cấu trúc: N + が + số lượng + あります／います
Ví dụ:
りんごが3つあります。	Có 3 quả táo.
本が5冊あります。	Có 5 quyển sách.
学生が10人います。	Có 10 học sinh.
猫が2匹います。	Có 2 con mèo.
Lưu ý: Trong mẫu này, số lượng thường đứng sau が và trước あります／います.

2. N を 数量 Vます – Làm hành động với bao nhiêu đối tượng
Ngữ pháp 2 Lượng từ đứng sau tân ngữ
Cấu trúc: N + を + số lượng + Vます
Ví dụ:
りんごを3つ買いました。	Tôi đã mua 3 quả táo.
本を5冊読みました。	Tôi đã đọc 5 quyển sách.
卵を6個買いました。	Tôi đã mua 6 quả trứng.
ビールを2本飲みました。	Tôi đã uống 2 chai bia.
Lưu ý: Trong một số cách diễn đạt có thể bỏ を khi lượng từ đứng sau danh từ; ở trình độ bài 11 nên ưu tiên học cấu trúc đầy đủ.

3. 数量 だけ – Chỉ có, chỉ
Ngữ pháp 3 だけ giới hạn số lượng
Cấu trúc: số lượng + だけ
Ví dụ:
りんごを3つだけ買いました。	Tôi chỉ mua 3 quả táo.
本を2冊だけ読みました。	Tôi chỉ đọc 2 quyển sách.
100円だけあります。	Tôi chỉ có 100 yên.

4. N に 数量 – Số lần trên mỗi đơn vị
Ngữ pháp 4 に nêu số lượng trên một đơn vị
Cấu trúc: đơn vị + に + số lượng
Ví dụ:
1週間に3回日本語を勉強します。	Tôi học tiếng Nhật 3 lần một tuần.
1日に2回薬を飲みます。	Tôi uống thuốc 2 lần một ngày.
1か月に2回映画を見ます。	Tôi xem phim 2 lần một tháng.

5. Địa điểm に N が lượng từ あります／いますか – Hỏi có bao nhiêu
Ngữ pháp 5 Hỏi số lượng người hoặc vật ở một địa điểm
Cấu trúc: địa điểm + に + N + が + từ hỏi số lượng + あります／いますか
Ví dụ:
教室に学生が何人いますか。	Trong lớp có bao nhiêu học sinh?
机の上に本が何冊ありますか。	Trên bàn có bao nhiêu quyển sách?
りんごはいくつありますか。	Có bao nhiêu quả táo?
Lưu ý: 何人 dùng với người, 何冊 dùng với sách, いくつ dùng để hỏi số lượng chung.

6. いくつ – Đếm đồ vật theo cách đếm chung
Ngữ pháp 6 いくつ hỏi số lượng đồ vật khi không dùng lượng từ chuyên biệt
Bảng đếm:
1	一つ	ひとつ
2	二つ	ふたつ
3	三つ	みっつ
4	四つ	よっつ
5	五つ	いつつ
6	六つ	むっつ
7	七つ	ななつ
8	八つ	やっつ
9	九つ	ここのつ
10	十	とお
Ví dụ:
りんごはいくつありますか。	Có bao nhiêu quả táo?
りんごが3つあります。	Có 3 quả táo.

7. 何人（なんにん）– Đếm người
Ngữ pháp 7 何人 hỏi số người
Bảng đếm:
1 người	一人	ひとり
2 người	二人	ふたり
3 người	三人	さんにん
4 người	四人	よにん
5 người	五人	ごにん
6 người	六人	ろくにん
7 người	七人	ななにん／しちにん
8 người	八人	はちにん
9 người	九人	きゅうにん
10 người	十人	じゅうにん
Ví dụ:
家族は何人ですか。	Gia đình bạn có mấy người?
家族は4人です。	Gia đình tôi có 4 người.
Đặc biệt cần nhớ:
一人（ひとり）	Một người.
二人（ふたり）	Hai người.
四人（よにん）	Bốn người.

8. 何枚（なんまい）– Đếm vật mỏng, phẳng
Ngữ pháp 8 枚 dùng để đếm giấy, vé, áo, đĩa, ảnh...
Bảng đếm:
1	1枚	いちまい
2	2枚	にまい
3	3枚	さんまい
4	4枚	よんまい
5	5枚	ごまい
6	6枚	ろくまい
7	7枚	ななまい
8	8枚	はちまい
9	9枚	きゅうまい
10	10枚	じゅうまい
Ví dụ:
切手を5枚買いました。	Tôi đã mua 5 con tem.
写真が3枚あります。	Có 3 bức ảnh.

9. 何台（なんだい）– Đếm máy móc, phương tiện
Ngữ pháp 9 台 dùng để đếm xe cộ và máy móc
Bảng đếm:
1	1台	いちだい
2	2台	にだい
3	3台	さんだい
4	4台	よんだい
5	5台	ごだい
6	6台	ろくだい
7	7台	ななだい
8	8台	はちだい
9	9台	きゅうだい
10	10台	じゅうだい
Ví dụ:
車が2台あります。	Có 2 chiếc ô tô.
パソコンを3台買いました。	Tôi đã mua 3 chiếc máy tính.

10. 何冊（なんさつ）– Đếm sách, quyển
Ngữ pháp 10 冊 dùng để đếm sách và những vật đóng thành quyển
Bảng đếm:
1	1冊	いっさつ
2	2冊	にさつ
3	3冊	さんさつ
4	4冊	よんさつ
5	5冊	ごさつ
6	6冊	ろくさつ
7	7冊	ななさつ
8	8冊	はっさつ
9	9冊	きゅうさつ
10	10冊	じゅっさつ／じっさつ
Ví dụ:
本を3冊買いました。	Tôi đã mua 3 quyển sách.
漫画が10冊あります。	Có 10 quyển truyện tranh.

11. 何回（なんかい）– Đếm số lần
Ngữ pháp 11 回 dùng để đếm số lần
Bảng đếm:
1	1回	いっかい
2	2回	にかい
3	3回	さんかい
4	4回	よんかい
5	5回	ごかい
6	6回	ろっかい
7	7回	ななかい
8	8回	はっかい
9	9回	きゅうかい
10	10回	じゅっかい／じっかい
Ví dụ:
1週間に3回運動します。	Tôi tập thể dục 3 lần một tuần.
日本へ2回行きました。	Tôi đã đi Nhật 2 lần.

12. Khoảng thời gian + Vます – Thực hiện hành động trong bao lâu
Ngữ pháp 12 Nêu khoảng thời gian thực hiện hành động
Cấu trúc: khoảng thời gian + Vます
Ví dụ:
1時間勉強します。	Học 1 tiếng.
2時間働きます。	Làm việc 2 tiếng.
3日休みます。	Nghỉ 3 ngày.
1週間日本にいます。	Ở Nhật 1 tuần.

13. どのくらい – Bao lâu, khoảng bao nhiêu?
Ngữ pháp 13 Hỏi khoảng thời gian hoặc mức độ, số lượng
Ví dụ:
どのくらい日本語を勉強しましたか。	Bạn đã học tiếng Nhật bao lâu rồi?
2年勉強しました。	Tôi đã học 2 năm.
毎日どのくらい勉強しますか。	Mỗi ngày bạn học khoảng bao lâu?
2時間勉強します。	Tôi học 2 tiếng.

14. ～ぐらい／～くらい – Khoảng
Ngữ pháp 14 Diễn tả số lượng hoặc khoảng thời gian ước chừng
Cấu trúc: số lượng／thời gian + ぐらい
Ví dụ:
1時間ぐらい勉強します。	Tôi học khoảng 1 tiếng.
3日ぐらい休みます。	Tôi nghỉ khoảng 3 ngày.
100人ぐらいいます。	Có khoảng 100 người.

15. ～から～まで – Từ ... đến ...
Ngữ pháp 15 Nêu thời điểm bắt đầu và kết thúc
Cấu trúc: thời điểm bắt đầu + から + thời điểm kết thúc + まで
Ví dụ:
9時から5時まで働きます。	Tôi làm việc từ 9 giờ đến 5 giờ.
月曜日から金曜日まで働きます。	Tôi làm việc từ thứ Hai đến thứ Sáu.
4月から6月まで日本語を勉強します。	Tôi học tiếng Nhật từ tháng 4 đến tháng 6.

16. どのくらい + Vますか – Bao lâu, bao nhiêu?
Ngữ pháp 16 Hỏi thời lượng của một hoạt động
Ví dụ hội thoại:
A: 日本語をどのくらい勉強しましたか。	Bạn đã học tiếng Nhật bao lâu?
B: 1年ぐらい勉強しました。	Tôi đã học khoảng 1 năm.

17. 何人ですか – Bao nhiêu người?
Ngữ pháp 17 Hỏi số người trong một nhóm
Ví dụ hội thoại:
A: 家族は何人ですか。	Gia đình bạn có bao nhiêu người?
B: 5人です。	Có 5 người.

18. 何個ですか – Bao nhiêu cái?
Ngữ pháp 18 個 dùng để hỏi số lượng vật thể riêng lẻ
Ví dụ hội thoại:
A: 卵はいくつありますか。	Có bao nhiêu quả trứng?
B: 6個あります。	Có 6 quả.
Lưu ý: いくつ là cách hỏi số lượng chung; 何個 là cách hỏi dùng lượng từ 個.

19. Lượng từ quan trọng trong bài 11
つ	ひとつ、ふたつ...	Đồ vật nói chung
人	にん	Người
枚	まい	Vật mỏng, phẳng
台	だい	Máy móc, phương tiện
冊	さつ	Sách, quyển
回	かい	Số lần
個	こ	Đồ vật nhỏ, vật thể riêng lẻ
本	ほん	Vật dài, hình trụ
匹	ひき	Động vật nhỏ
杯	はい	Cốc, chén, ly
足	そく	Đôi giày, tất
軒	けん	Nhà, cửa hàng
着	ちゃく	Quần áo
Lưu ý: Trong phạm vi bài 11, ưu tiên học つ、人、台、枚、回、冊 và các đơn vị thời gian. Những lượng từ còn lại có thể học thêm.

20. Những điểm cần ghi nhớ
いくつ	Hỏi số lượng chung
何人	Hỏi số người
何枚	Hỏi số vật mỏng, phẳng
何台	Hỏi số máy móc, xe
何冊	Hỏi số quyển sách
何回	Hỏi số lần
どのくらい	Hỏi khoảng thời gian hoặc mức độ
ぐらい	Khoảng
だけ	Chỉ
に	Số lần trên một đơn vị thời gian.`},e0={id:"12",level:"N5",category:"grammar",lessonNumber:12,title:"Giải thích ngữ pháp bài 12",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 12 giới thiệu cách chia tính từ và danh từ ở quá khứ, cách so sánh hai đối tượng và cách nói về mức độ cao nhất trong một phạm vi.

1. Tính từ đuôi い ở dạng quá khứ – い形容詞
Ngữ pháp 1 Tính từ い đổi い thành かった ở thể quá khứ khẳng định
Bảng chia:
Hiện tại khẳng định	～いです	高いです
Hiện tại phủ định	～くないです	高くないです
Quá khứ khẳng định	～かったです	高かったです
Quá khứ phủ định	～くなかったです	高くなかったです
Ví dụ:
昨日は暑かったです。	Hôm qua trời nóng.
昨日の試験は難しくなかったです。	Bài kiểm tra hôm qua không khó.
このかばんは高かったです。	Chiếc cặp này đã đắt.
Trường hợp đặc biệt: いい
Khẳng định	いいです
Phủ định	よくないです
Quá khứ	よかったです
Quá khứ phủ định	よくなかったです
Ví dụ:
昨日の天気はよかったです。	Thời tiết hôm qua rất đẹp.

2. Tính từ đuôi な ở dạng quá khứ – な形容詞
Ngữ pháp 2 Tính từ な đổi です thành でした ở quá khứ khẳng định
Bảng chia:
Hiện tại khẳng định	～です	静かです
Hiện tại phủ định	～じゃありません	静かじゃありません
Quá khứ khẳng định	～でした	静かでした
Quá khứ phủ định	～じゃありませんでした	静かじゃありませんでした
Ví dụ:
昨日の町は静かでした。	Thành phố hôm qua yên tĩnh.
昨日のパーティーはにぎやかでした。	Bữa tiệc hôm qua náo nhiệt.
このホテルは便利じゃありませんでした。	Khách sạn này đã không tiện lợi.

3. Danh từ ở dạng quá khứ
Ngữ pháp 3 Danh từ chia tương tự tính từ な
Bảng chia:
Hiện tại khẳng định	Nです	学生です
Hiện tại phủ định	Nじゃありません	学生じゃありません
Quá khứ khẳng định	Nでした	学生でした
Quá khứ phủ định	Nじゃありませんでした	学生じゃありませんでした
Ví dụ:
昨日は休みでした。	Hôm qua là ngày nghỉ.
去年は学生でした。	Năm ngoái tôi là học sinh.
昨日は日曜日じゃありませんでした。	Hôm qua không phải Chủ nhật.

4. N1 は N2 より tính từ です – N1 hơn N2
Ngữ pháp 4 より đánh dấu đối tượng dùng để so sánh
Cấu trúc: N1 + は + N2 + より + tính từ + です
Ý nghĩa: N1 ... hơn N2.
Trong cấu trúc này:
N1	Đối tượng được đánh giá.
N2	Đối tượng dùng làm mốc so sánh.
より	Hơn, so với.
Ví dụ:
東京は大阪より大きいです。	Tokyo lớn hơn Osaka.
電車はバスより速いです。	Tàu điện nhanh hơn xe buýt.
日本語は英語より難しいです。	Tiếng Nhật khó hơn tiếng Anh.
今日は昨日より暑いです。	Hôm nay nóng hơn hôm qua.
Lưu ý: より thường đứng sau đối tượng làm mốc so sánh.

5. N1 と N2 と どちらが tính từ ですか – Cái nào hơn?
Ngữ pháp 5 Hỏi lựa chọn giữa hai đối tượng
Cấu trúc: N1 + と + N2 + と + どちらが + tính từ + ですか
Dùng để: Hỏi đối tượng nào có đặc điểm nổi bật hơn trong hai đối tượng.
Ví dụ:
コーヒーと紅茶とどちらが好きですか。	Cà phê và trà, bạn thích cái nào hơn?
日本語と英語とどちらが難しいですか。	Tiếng Nhật và tiếng Anh, tiếng nào khó hơn?
バスと電車とどちらが速いですか。	Xe buýt và tàu điện, phương tiện nào nhanh hơn?
Cách trả lời – chọn một trong hai:
コーヒーのほうが好きです。	Tôi thích cà phê hơn.
電車のほうが速いです。	Tàu điện nhanh hơn.
Cách trả lời – cả hai đều:
どちらも好きです。	Tôi thích cả hai.
どちらも難しいです。	Cả hai đều khó.

6. N1 のほうが tính từ です – N1 thì ... hơn
Ngữ pháp 6 のほうが nhấn mạnh đối tượng được chọn trong hai đối tượng so sánh
Cấu trúc: N1 + のほうが + tính từ + です
Ví dụ:
犬より猫のほうが好きです。	Tôi thích mèo hơn chó.
バスより電車のほうが速いです。	Tàu điện nhanh hơn xe buýt.
日本よりベトナムのほうが暑いです。	Việt Nam nóng hơn Nhật Bản.

7. どちらも – Cả hai đều
Ngữ pháp 7 どちらも nói cả hai đối tượng đều có cùng đặc điểm
Ví dụ:
コーヒーと紅茶はどちらも好きです。	Tôi thích cả cà phê và trà.
東京と大阪はどちらも有名です。	Cả Tokyo và Osaka đều nổi tiếng.
Lưu ý: Khi trả lời câu hỏi lựa chọn giữa hai đối tượng, cách nói tự nhiên là どちらも好きです hoặc どちらもおいしいです.

8. Phạm vi の中で N が いちばん tính từ です – N ... nhất
Ngữ pháp 8 いちばん diễn tả mức độ cao nhất trong một phạm vi
Cấu trúc: Phạm vi + の中で + đối tượng + が + いちばん + tính từ + です
の中で	Trong phạm vi.
いちばん	Nhất.
Ví dụ:
スポーツの中でサッカーがいちばん好きです。	Trong các môn thể thao, tôi thích bóng đá nhất.
果物の中でいちごがいちばん好きです。	Trong các loại trái cây, tôi thích dâu tây nhất.
日本料理の中で寿司がいちばんおいしいです。	Trong các món ăn Nhật, sushi ngon nhất.
家族の中で母がいちばん早く起きます。	Trong gia đình, mẹ dậy sớm nhất.

9. Phạm vi で 何が いちばん tính từ ですか – Cái gì ... nhất?
Ngữ pháp 9 Hỏi đối tượng nào đứng đầu trong một phạm vi
Cấu trúc: Phạm vi + で + 何が + いちばん + tính từ + ですか
Ví dụ:
日本料理で何がいちばん好きですか。	Trong các món ăn Nhật, bạn thích món nào nhất?
スポーツで何がいちばん好きですか。	Trong các môn thể thao, bạn thích môn nào nhất?
季節でいつがいちばん好きですか。	Trong các mùa, bạn thích mùa nào nhất?

10. Phạm vi で どこが いちばん tính từ ですか – Nơi nào ... nhất?
Ngữ pháp 10 Hỏi địa điểm nổi bật nhất trong một phạm vi
Ví dụ:
日本でどこがいちばん有名ですか。	Ở Nhật Bản, nơi nào nổi tiếng nhất?
ベトナムでどこがいちばん暑いですか。	Ở Việt Nam, nơi nào nóng nhất?

11. Phạm vi で いつが いちばん tính từ ですか – Khi nào ... nhất?
Ngữ pháp 11 Hỏi thời điểm nổi bật nhất trong một phạm vi
Ví dụ:
1年でいつがいちばん暑いですか。	Trong một năm, khi nào nóng nhất?
1年でいつがいちばん寒いですか。	Trong một năm, khi nào lạnh nhất?

12. Phạm vi で 誰が いちばん tính từ ですか – Ai ... nhất?
Ngữ pháp 12 Hỏi người nổi bật nhất trong một nhóm
Ví dụ:
家族で誰がいちばん背が高いですか。	Trong gia đình, ai cao nhất?
クラスで誰がいちばん日本語が上手ですか。	Trong lớp, ai giỏi tiếng Nhật nhất?

13. Từ nghi vấn và mức độ trong bài 12
どちら	どちら	Cái nào trong hai	どちらが好きですか。
どれ	どれ	Cái nào trong nhiều lựa chọn	どれが好きですか。
いちばん	いちばん	Nhất	いちばん好きです。
どの	どの	... nào	どの季節が好きですか。
何	なに／なん	Cái gì	何が好きですか。
誰	だれ	Ai	誰がいちばん高いですか。
いつ	いつ	Khi nào	いつがいちばん暑いですか。
どこ	どこ	Ở đâu	どこがいちばん好きですか。
Phân biệt どちら và どれ:
どちら	Dùng khi lựa chọn giữa hai đối tượng.
どれ	Dùng khi lựa chọn một đối tượng trong ba hoặc nhiều đối tượng.

14. Tổng hợp cách chia tính từ và danh từ
Loại từ	Hiện tại khẳng định	Hiện tại phủ định	Quá khứ khẳng định	Quá khứ phủ định
Tính từ い	高いです	高くないです	高かったです	高くなかったです
Tính từ な	静かです	静かじゃありません	静かでした	静かじゃありませんでした
Danh từ	学生です	学生じゃありません	学生でした	学生じゃありませんでした

15. Bảng tổng hợp ngữ pháp bài 12
Aい → Aかったです	Tính từ い quá khứ.
Aい → Aくなかったです	Tính từ い quá khứ phủ định.
Aな → Aでした	Tính từ な quá khứ.
Aな → Aじゃありませんでした	Tính từ な quá khứ phủ định.
N → Nでした	Danh từ quá khứ.
N → Nじゃありませんでした	Danh từ quá khứ phủ định.
N1 は N2 より Aです	N1 hơn N2.
N1 と N2 と どちらが Aですか	Nào hơn giữa hai đối tượng?
N1 のほうが Aです	N1 hơn.
どちらも Aです	Cả hai đều...
Phạm vi の中で N が いちばん Aです	N là ... nhất trong phạm vi.
Phạm vi で 何が いちばん Aですか	Cái gì ... nhất?
Phạm vi で どこが いちばん Aですか	Nơi nào ... nhất?
Phạm vi で いつが いちばん Aですか	Khi nào ... nhất?
Phạm vi で 誰が いちばん Aですか	Ai ... nhất?`},t0={id:"13",level:"N5",category:"grammar",lessonNumber:13,title:"Giải thích ngữ pháp bài 13",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 13 giới thiệu cách diễn đạt mong muốn sở hữu hoặc muốn làm một việc, cách nói mục đích của việc di chuyển và một số từ chỉ sự không xác định.

1. N が ほしいです - Muốn có thứ gì đó
Ngữ pháp 1 ほしい dùng để diễn tả mong muốn sở hữu hoặc có được một thứ.
Cấu trúc: N + が + ほしいです
Ví dụ:
わたしは 車が ほしいです。	Tôi muốn có ô tô.
新しい パソコンが ほしいです。	Tôi muốn có máy tính mới.
何が ほしいですか。	Bạn muốn có thứ gì?
時間が ほしいです。	Tôi muốn có thời gian.
Bảng chia:
Dạng	Cách chia	Ví dụ
Khẳng định	ほしいです	車がほしいです。
Phủ định	ほしくないです	車がほしくないです。
Quá khứ	ほしかったです	車がほしかったです。
Quá khứ phủ định	ほしくなかったです	車がほしくなかったです。
Lưu ý: ほしい là tính từ đuôi い nên chia giống tính từ đuôi い.

2. Vます bỏ ます + たいです - Muốn làm gì
Ngữ pháp 2 Chuyển thể ます sang bỏ ます rồi thêm たいです để nói mong muốn làm hành động.
Cấu trúc: Vます bỏ ます + たいです
Bảng cách chia:
Động từ thể ます	Bỏ ます	Thể たい
食べます	食べ	食べたいです
飲みます	飲み	飲みたいです
行きます	行き	行きたいです
見ます	見	見たいです
買います	買い	買いたいです
勉強します	勉強し	勉強したいです
来ます	来（き）	来（き）たいです
Ví dụ:
日本へ 行きたいです。	Tôi muốn đi Nhật Bản.
水を 飲みたいです。	Tôi muốn uống nước.
日本語を 勉強したいです。	Tôi muốn học tiếng Nhật.
映画を 見たいです。	Tôi muốn xem phim.

2.1. Cách chia phủ định và quá khứ
たい được chia giống tính từ đuôi い.
Bảng chia:
Thể	Cách chia	Ví dụ
Khẳng định	Vたいです	食べたいです
Phủ định	Vたくないです	食べたくないです
Quá khứ	Vたかったです	食べたかったです
Quá khứ phủ định	Vたくなかったです	食べたくなかったです
Ví dụ:
昨日、映画を 見たかったです。	Hôm qua tôi đã muốn xem phim.
今日は 何も 食べたくないです。	Hôm nay tôi không muốn ăn gì cả.

2.2. Trợ từ với たいです
Cấu trúc: Danh từ + を／が + động từ bỏ ます + たいです
Bảng trợ từ:
Trợ từ	Ví dụ
を	水を 飲みたいです。
が	水が 飲みたいです。
Lưu ý: を và が đều dùng được trong mẫu này. が thường nhấn mạnh đối tượng mong muốn. Các trợ từ chỉ địa điểm hoặc phương tiện như に、で、へ vẫn giữ nguyên.

3. N địa điểm へ V目的 に 行きます - Đi đến đâu để làm gì
Ngữ pháp 3 Bỏ ます ở động từ chỉ hành động, thêm に để nói mục đích di chuyển.
Cấu trúc: Địa điểm + へ + V bỏ ます + に + 行きます／来ます／帰ります
Ví dụ:
デパートへ 買い物に 行きます。	Tôi đi trung tâm thương mại để mua sắm.
日本へ 日本語を 勉強しに 行きます。	Tôi đi Nhật Bản để học tiếng Nhật.
図書館へ 本を 借りに 行きます。	Tôi đến thư viện để mượn sách.
友達の 家へ 遊びに 行きます。	Tôi đến nhà bạn để chơi.
うちへ ご飯を 食べに 帰ります。	Tôi về nhà để ăn cơm.
Bảng thành lập mục đích:
Động từ thể ます	Bỏ ます	Mục đích
買います	買い	買いに
食べます	食べ	食べに
飲みます	飲み	飲みに
見ます	見	見に
勉強します	勉強し	勉強しに
遊びます	遊び	遊びに
会います	会い	会いに
Lưu ý: Động từ chỉ mục đích đứng trước に. Địa điểm thường đi với へ.

4. Địa điểm へ N に 行きます - Đi đến đâu với mục đích danh từ
Ngữ pháp 4 Danh từ chỉ hoạt động cũng có thể đứng trước に để diễn tả mục đích.
Cấu trúc: Địa điểm + へ + N + に + 行きます／来ます／帰ります
Ví dụ:
デパートへ 買い物に 行きます。	Tôi đi trung tâm thương mại để mua sắm.
京都へ 観光に 行きます。	Tôi đi Kyoto để tham quan.
プールへ 泳ぎに 行きます。	Tôi đi bể bơi để bơi.

5. どこかへ／どこかに - Đi đâu đó
Ngữ pháp 5 どこか diễn tả một nơi không xác định.
Cấu trúc: どこかへ／どこかに + 行きます／来ます／帰ります
Ví dụ:
夏休みは どこかへ 行きたいです。	Tôi muốn đi đâu đó trong kỳ nghỉ hè.
日曜日、どこかへ 行きますか。	Chủ nhật bạn có đi đâu không?
はい、友達と どこかへ 行きます。	Có, tôi sẽ đi đâu đó với bạn.

6. 何か - Cái gì đó
Ngữ pháp 6 何か dùng để nói một thứ hoặc một việc không xác định.
Cấu trúc: 何か + danh từ／động từ
Ví dụ:
何か 食べたいです。	Tôi muốn ăn thứ gì đó.
何か 飲みたいです。	Tôi muốn uống thứ gì đó.
何か 買いましたか。	Bạn đã mua thứ gì đó à?
何か ほしいですか。	Bạn có muốn thứ gì không?
Bảng phân biệt:
Từ	Ý nghĩa	Ví dụ
何（なに）	Cái gì?	何を食べますか。
何か（なにか）	Cái gì đó	何か食べたいです。

7. 何も + động từ phủ định - Không ... gì cả
Ngữ pháp 7 何も kết hợp với thể phủ định để diễn tả không làm hoặc không có gì.
Cấu trúc: 何も + động từ thể phủ định
Ví dụ:
何も 食べません。	Tôi không ăn gì cả.
何も 飲みません。	Tôi không uống gì cả.
今日は 何も しません。	Hôm nay tôi không làm gì cả.
Bảng so sánh:
Cấu trúc	Ý nghĩa
何か食べます	Ăn thứ gì đó
何を食べますか	Ăn cái gì?
何も食べません	Không ăn gì cả

8. Bảng tổng hợp ngữ pháp bài 13
Cấu trúc	Ý nghĩa
N が ほしいです	Muốn có N
V bỏ ます + たいです	Muốn làm gì
Vたいです → Vたくないです	Không muốn làm
Vたいです → Vたかったです	Đã muốn làm
Địa điểm へ V bỏ ます に 行きます	Đi đâu để làm gì
Địa điểm へ N に 行きます	Đi đâu với mục đích danh từ
どこかへ 行きます	Đi đâu đó
何か + V	Làm hoặc lấy thứ gì đó
何も + V phủ định	Không làm hoặc không có gì`},i0={id:"14",level:"N5",category:"grammar",lessonNumber:14,title:"Giải thích ngữ pháp bài 14",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 14 giới thiệu thể て của động từ và các mẫu câu được tạo từ thể て như yêu cầu, trạng thái đang tiếp diễn, xin phép, cho phép và cấm đoán.

1. Cách chia động từ thể て
Ngữ pháp 1 Thể て được chia theo 3 nhóm động từ.

1.1. Nhóm 1 - Động từ nhóm I
Bảng quy tắc:
Đuôi thể ます	Chuyển thành	Ví dụ
います・ちます・ります	って	買います → 買って
みます・びます・にます	んで	飲みます → 飲んで
きます	いて	書きます → 書いて
ぎます	いで	泳ぎます → 泳いで
します	して	話します → 話して
Trường hợp đặc biệt:
行きます → 行って
行きます không chia thành 行いて.

1.2. Nhóm 2 - Động từ nhóm II
Ngữ pháp 2 Nhóm II bỏ ます và thêm て.
Bảng quy tắc:
Thể ます	Thể て
食べます	食べて
見ます	見て
起きます	起きて
寝ます	寝て
借ります	借りて
教えます	教えて

1.3. Nhóm 3 - Động từ bất quy tắc
Ngữ pháp 3 Nhóm III có cách chia riêng.
Bảng quy tắc:
Thể ます	Thể て
します	して
勉強します	勉強して
来ます（きます）	来て（きて）

1.4. Bảng ghi nhớ nhanh
Nhóm	Quy tắc
Nhóm 1	Thay đổi âm cuối theo quy tắc
Nhóm 2	Bỏ ます + て
Nhóm 3	します → して; 来ます → 来て

2. Vてください - Hãy làm gì hoặc xin hãy làm gì
Ngữ pháp 4 Vてください dùng để yêu cầu hoặc đề nghị một cách lịch sự.
Cấu trúc: Vて + ください
Ví dụ:
ここに 名前を 書いてください。	Xin hãy viết tên vào đây.
ちょっと 待ってください。	Xin hãy đợi một chút.
ドアを 開けてください。	Xin hãy mở cửa.
もう一度 言ってください。	Xin hãy nói lại một lần nữa.
Lưu ý: Vてください là cách yêu cầu lịch sự thông thường, chưa phải cách trang trọng nhất.

3. Vています - Đang làm gì
Ngữ pháp 5 Vて + います diễn tả hành động đang diễn ra tại thời điểm nói.
Cấu trúc: Vて + います
Ví dụ:
今、ご飯を 食べています。	Bây giờ tôi đang ăn cơm.
ミラーさんは 電話を かけています。	Anh Miller đang gọi điện thoại.
田中さんは 本を 読んでいます。	Anh Tanaka đang đọc sách.
母は 料理を しています。	Mẹ tôi đang nấu ăn.
Câu hỏi:
今、何をしていますか。	Bây giờ bạn đang làm gì?
日本語を 勉強しています。	Tôi đang học tiếng Nhật.
Bảng chia:
Thể	Cách chia
Khẳng định	Vています
Phủ định	Vていません
Quá khứ	Vていました
Quá khứ phủ định	Vていませんでした
Ví dụ:
今、勉強していません。	Bây giờ tôi không học.
昨日、働いていました。	Hôm qua tôi đã đang làm việc.

4. Vてもいいです - Được phép làm gì
Ngữ pháp 6 Vてもいいです dùng để xin phép hoặc cho phép một hành động.

4.1. Xin phép
Cấu trúc: Vて + もいいですか
Ví dụ:
ここで 写真を 撮ってもいいですか。	Tôi có thể chụp ảnh ở đây không?
この ペンを 使ってもいいですか。	Tôi có thể sử dụng chiếc bút này không?
窓を 開けてもいいですか。	Tôi có thể mở cửa sổ không?

4.2. Trả lời đồng ý
はい、いいですよ。	Vâng, được chứ.
はい、どうぞ。	Vâng, xin mời.
ええ、かまいません。	Vâng, không vấn đề gì.

4.3. Trả lời không đồng ý
すみません、ちょっと……。	Xin lỗi, hơi khó một chút...
いいえ、いけません。	Không, không được.
Lưu ý: Khi từ chối, nên dùng cách nói phù hợp với hoàn cảnh và người nghe.

5. Vてはいけません - Không được làm gì
Ngữ pháp 7 Vてはいけません diễn tả cấm đoán hoặc không cho phép.
Cấu trúc: Vて + はいけません
Ví dụ:
ここで タバコを 吸ってはいけません。	Không được hút thuốc ở đây.
ここに 車を 止めてはいけません。	Không được đỗ xe ở đây.
教室で 食べてはいけません。	Không được ăn trong lớp học.
この 部屋に 入ってはいけません。	Không được vào căn phòng này.
Lưu ý: Trong hội thoại, は có thể được phát âm gần giống わ, nhưng khi viết vẫn dùng は.

6. Bảng tổng hợp ngữ pháp bài 14
Ngữ pháp	Ý nghĩa	Ví dụ
Vてください	Hãy hoặc xin hãy làm	書いてください
Vています	Đang làm	食べています
Vてもいいです	Được phép làm	入ってもいいです
Vてもいいですか	Có thể làm không?	使ってもいいですか
Vてはいけません	Không được làm	入ってはいけません

7. Phân biệt các mẫu câu quan trọng
Mẫu câu	Ý nghĩa	Ví dụ
食べてください	Yêu cầu làm việc	Hãy ăn
食べています	Hành động đang diễn ra	Đang ăn
食べてもいいです	Cho phép làm việc	Được phép ăn
食べてもいいですか	Xin phép làm việc	Tôi ăn được không?
食べてはいけません	Cấm làm việc	Không được ăn

7.1. Câu 1 が、Câu 2 - Nối hai câu
Ngữ pháp 8 が dùng để nối câu, thể hiện quan hệ tương phản hoặc mở đầu lời nói lịch sự.
Cấu trúc: Câu 1 が、Câu 2
Khi đứng trong cụm như 失礼ですが hoặc すみませんが, が không còn mang ý nghĩa tương phản rõ ràng mà chủ yếu làm lời nói nhẹ nhàng và lịch sự.
Ví dụ:
失礼ですが、お名前は？	Xin lỗi, cho tôi hỏi tên anh/chị là gì?
すみませんが、塩を取ってください。	Xin lỗi, làm ơn lấy giúp tôi lọ muối.
すみませんが、ちょっと待ってください。	Xin lỗi, vui lòng đợi một chút.
この店は安いですが、おいしくないです。	Quán này rẻ nhưng không ngon.

8. Danh từ が Động từ - Hiện tượng tự nhiên
Ngữ pháp 9 が đánh dấu chủ thể của hiện tượng tự nhiên.
Cấu trúc: N + が + V
Ví dụ:
雨が降っています。	Trời đang mưa.
雪が降っています。	Tuyết đang rơi.
風が吹いています。	Gió đang thổi.
花が咲いています。	Hoa đang nở.
Phân tích:
雨が降っています。
雨（あめ）: mưa
が: trợ từ chỉ chủ thể của hiện tượng
降っています（ふっています）: đang rơi
Lưu ý: Trong mẫu này dùng が thay vì を. Với hiện tượng đang xảy ra, động từ thường dùng dạng ています.

9. Cập nhật bảng tổng hợp ngữ pháp bài 14
STT	Cấu trúc	Ý nghĩa
1	Động từ thể て	Cách chia thể て
2	Vてください	Hãy hoặc xin hãy làm
3	Vています	Đang làm gì
4	Vてもいいです	Được phép làm
5	Vてもいいですか	Xin phép làm
6	Vてはいけません	Không được làm
7	Câu 1 が、Câu 2	Nối câu hoặc mở đầu lời nói lịch sự
8	N が V	Miêu tả hiện tượng tự nhiên`},a0={id:"15",level:"N5",category:"grammar",lessonNumber:15,title:"Giải thích ngữ pháp bài 15",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 15 giới thiệu cách xin phép, cấm đoán, diễn tả hành động đang tiếp diễn và diễn tả trạng thái duy trì sau khi một hành động đã xảy ra.

1. Vてもいいです - Được phép làm gì
Ngữ pháp 1 Vてもいいです dùng để diễn tả sự cho phép thực hiện một hành động.
Cấu trúc: Vて + もいいです
Ví dụ:
ここで写真を撮ってもいいです。	Được phép chụp ảnh ở đây.
この本を借りてもいいです。	Được phép mượn quyển sách này.
ここに座ってもいいです。	Được phép ngồi ở đây.

1.1. Vてもいいですか - Xin phép làm gì
Ngữ pháp 2 Vてもいいですか dùng để hỏi xin phép người khác.
Cấu trúc: Vて + もいいですか
Ví dụ:
ここでタバコを吸ってもいいですか。	Tôi hút thuốc ở đây được không?
この辞書を使ってもいいですか。	Tôi sử dụng từ điển này được không?
窓を開けてもいいですか。	Tôi mở cửa sổ được không?
Bảng cách trả lời:
Tiếng Nhật	Ý nghĩa
はい、いいですよ。	Vâng, được chứ.
はい、どうぞ。	Vâng, xin mời.
いいえ、ちょっと……。	Xin lỗi, hơi khó một chút.
すみません、ちょっと……。	Xin lỗi, không tiện lắm.

2. Vてはいけません - Không được làm gì
Ngữ pháp 3 Vてはいけません dùng để diễn tả sự cấm đoán hoặc không cho phép.
Cấu trúc: Vて + はいけません
Ví dụ:
ここで写真を撮ってはいけません。	Không được chụp ảnh ở đây.
この部屋に入ってはいけません。	Không được vào phòng này.
ここで泳いではいけません。	Không được bơi ở đây.
病院でタバコを吸ってはいけません。	Không được hút thuốc trong bệnh viện.
Lưu ý: Với người có địa vị cao hoặc trong tình huống trang trọng, hãy chọn cách cấm đoán phù hợp và mềm mại.

3. Vています - Đang làm gì
Ngữ pháp 4 Vて + います diễn tả hành động đang diễn ra tại thời điểm nói.
Cấu trúc: Vて + います
Ví dụ:
今、ご飯を食べています。	Bây giờ tôi đang ăn cơm.
母は料理をしています。	Mẹ tôi đang nấu ăn.
田中さんは新聞を読んでいます。	Anh Tanaka đang đọc báo.
今、何をしていますか。	Bây giờ bạn đang làm gì?
日本語を勉強しています。	Tôi đang học tiếng Nhật.
Lưu ý: Mẫu câu này đã được giới thiệu ở bài 14. Bài 15 bổ sung cách dùng diễn tả trạng thái duy trì.

4. Vています - Diễn tả trạng thái còn duy trì
Ngữ pháp 5 Vて + います còn dùng để diễn tả một hành động đã xảy ra và kết quả hoặc trạng thái vẫn còn ở hiện tại.
Đây là một trong những cách dùng quan trọng của bài 15.
Cấu trúc: Vて + います
Ví dụ:
わたしは結婚しています。	Tôi đã kết hôn và hiện vẫn ở trạng thái kết hôn.
わたしはハノイに住んでいます。	Tôi đang sống ở Hà Nội.
田中さんは車を持っています。	Anh Tanaka đang có hoặc sở hữu ô tô.
わたしは大阪で働いています。	Tôi đang làm việc ở Osaka.
わたしは知っています。	Tôi biết.

4.1. Một số động từ thường dùng để diễn tả trạng thái
Bảng động từ:
Động từ	Thể て	Ý nghĩa
住みます	住んでいます	Đang sống
働きます	働いています	Đang làm việc
結婚します	結婚しています	Đã kết hôn
持ちます	持っています	Đang có hoặc sở hữu
知ります	知っています	Biết
勤めます	勤めています	Đang làm việc tại
住みます	住んでいます	Cư trú
Lưu ý quan trọng:
知っています	Tôi biết
知りません	Tôi không biết
Không dùng 知っていません để diễn đạt nghĩa thường dùng là tôi không biết.

5. Vていますか - Hỏi về trạng thái hiện tại
Ngữ pháp 6 Dùng để hỏi người khác đang ở trong trạng thái hoặc tình trạng nào đó.
Ví dụ:
結婚していますか。	Bạn đã kết hôn chưa?
はい、結婚しています。	Vâng, tôi đã kết hôn.
いいえ、結婚していません。	Không, tôi chưa kết hôn.
大阪に住んでいますか。	Bạn đang sống ở Osaka phải không?
はい、住んでいます。	Vâng, tôi đang sống ở đó.

6. 知っています／知りません - Biết và không biết
Ngữ pháp 7 Đây là cách dùng đặc biệt cần ghi nhớ.
Bảng phân biệt:
Câu	Ý nghĩa
知っています	Tôi biết
知りません	Tôi không biết
知っていますか	Bạn có biết không?
Ví dụ:
あの人を知っていますか。	Bạn có biết người kia không?
はい、知っています。	Vâng, tôi biết.
いいえ、知りません。	Không, tôi không biết.

7. N1 は N2 に 住んでいます - Đang sống ở đâu
Ngữ pháp 8 Dùng để diễn tả nơi cư trú của một người.
Cấu trúc: N1 は N2 に 住んでいます
Ví dụ:
わたしはハノイに住んでいます。	Tôi sống ở Hà Nội.
田中さんは東京に住んでいます。	Anh Tanaka sống ở Tokyo.
両親はベトナムに住んでいます。	Bố mẹ tôi sống ở Việt Nam.
Lưu ý: に chỉ địa điểm tồn tại hoặc nơi cư trú.

8. N1 は N2 を Vています - Đang thực hiện hành động hoặc công việc
Ngữ pháp 9 Dùng を cho đối tượng của hành động khi miêu tả công việc hoặc hoạt động đang thực hiện.
Cấu trúc: N1 は N2 を Vて + います
Ví dụ:
毎日、日本語を勉強しています。	Tôi học tiếng Nhật mỗi ngày.
母は料理をしています。	Mẹ tôi đang nấu ăn.
兄は銀行で働いています。	Anh trai tôi đang làm việc ở ngân hàng.

9. Bảng tổng hợp ngữ pháp bài 15
STT	Cấu trúc	Ý nghĩa
1	Vてもいいです	Được phép làm
2	Vてもいいですか	Xin phép làm
3	Vてはいけません	Không được làm
4	Vています	Đang làm
5	Vています	Trạng thái duy trì
6	N は N に 住んでいます	Đang sống ở đâu
7	知っています／知りません	Biết hoặc không biết

10. Phân biệt bài 14 và bài 15
Bài 14	Bài 15
Vてください: Hãy làm gì	Ôn tập cách dùng yêu cầu
Vています: Hành động đang diễn ra	Bổ sung trạng thái duy trì
Vてもいいです: Chưa phải trọng tâm	Trọng tâm là xin phép và cho phép
Vてはいけません: Chưa phải trọng tâm	Trọng tâm là cấm đoán`},r0={id:"16",level:"N5",category:"grammar",lessonNumber:16,title:"Giải thích ngữ pháp bài 16",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 16 giới thiệu cách nối nhiều hành động theo trình tự, nối hành động có điều kiện thời gian, mô tả đặc điểm của chủ thể và nối tính từ hoặc danh từ.

1. Động từ thể て、Động từ thể て、Động từ
Ngữ pháp 1 Thể て được dùng để nối nhiều hành động xảy ra theo trình tự.
Cấu trúc: V1て、V2て、V3ます
Ý nghĩa: Làm việc này, rồi làm việc kia, sau đó làm việc tiếp theo.
Ví dụ:
朝起きて、顔を洗って、朝ご飯を食べます。	Buổi sáng tôi thức dậy, rửa mặt rồi ăn sáng.
スーパーへ行って、買い物して、うちへ帰ります。	Đi siêu thị, mua sắm rồi về nhà.
ご飯を食べて、学校へ行きます。	Ăn cơm rồi đi học.
Lưu ý:
Các động từ trước được nối bằng thể て.
Động từ cuối cùng chia theo thì và thể lịch sự của câu.
Câu có thể nối hai hành động trở lên.

2. Động từ thể てから
Ngữ pháp 2 Vてから diễn tả hành động thứ hai chỉ diễn ra sau khi hành động thứ nhất hoàn thành.
Cấu trúc: V1てから、V2ます
Ví dụ:
ご飯を食べてから、勉強します。	Sau khi ăn cơm, tôi học bài.
シャワーを浴びてから、寝ます。	Sau khi tắm, tôi đi ngủ.
宿題をしてから、テレビを見ます。	Sau khi làm bài tập, tôi xem tivi.
Bảng phân biệt:
Cấu trúc	Ý nghĩa
V1て、V2ます	Làm V1 rồi V2; nối hành động theo trình tự
V1てから、V2ます	Sau khi hoàn thành V1 mới làm V2

3. N1 は N2 が tính từ
Ngữ pháp 3 Dùng để mô tả đặc điểm, tính chất hoặc bộ phận của một người, địa điểm hoặc sự vật.
Cấu trúc: N1 は N2 が tính từ
Ví dụ:
ミラーさんは髪が長いです。	Anh Miller có mái tóc dài.
ゾウは鼻が長いです。	Con voi có cái vòi dài.
大阪は食べ物がおいしいです。	Đồ ăn ở Osaka ngon.
この町は道が広いです。	Đường ở thị trấn này rộng.
Cách hiểu:
は đánh dấu chủ đề được nói đến.
が đánh dấu đặc điểm, tính chất hoặc bộ phận được miêu tả.

4. N1 は N2 が động từ
Ngữ pháp 4 Dùng để nói về khả năng, đặc điểm hoặc trạng thái liên quan đến chủ thể.
Cấu trúc: N1 は N2 が động từ
Ví dụ:
私は日本語がわかります。	Tôi hiểu tiếng Nhật.
私は料理ができます。	Tôi có thể nấu ăn.
田中さんは車があります。	Anh Tanaka có xe ô tô.
Lưu ý: Không phải động từ nào cũng tự nhiên dùng với mẫu này. Các động từ thường gặp gồm わかります、できます và あります.

5. Nối hai tính từ い
Ngữ pháp 5 Hai tính từ đuôi い được nối bằng cách đổi い thành くて.
Cấu trúc: Aい → Aくて
Ý nghĩa: Vừa... vừa... hoặc ... và ...
Bảng cách chia:
Tính từ gốc	Dạng nối
安い（やすい）	安くて
高い（たかい）	高くて
大きい（おおきい）	大きくて
小さい（ちいさい）	小さくて
おいしい	おいしくて
忙しい（いそがしい）	忙しくて
Ví dụ:
この店は安くて、おいしいです。	Cửa hàng này vừa rẻ vừa ngon.
このかばんは大きくて、便利です。	Chiếc túi này vừa to vừa tiện lợi.
日本語は難しくて、おもしろいです。	Tiếng Nhật vừa khó vừa thú vị.
Ngoại lệ:
いい → よくて
このホテルはよくて、安いです。	Khách sạn này tốt và rẻ.

6. Nối hai tính từ な
Ngữ pháp 6 Hai tính từ đuôi な được nối bằng cách bỏ な và thêm で.
Cấu trúc: Aな → Aで
Ý nghĩa: Vừa... vừa... hoặc ... và ...
Bảng cách chia:
Tính từ gốc	Dạng nối
きれい（な）	きれいで
静か（しずか）（な）	静かで
有名（ゆうめい）（な）	有名で
便利（べんり）（な）	便利で
親切（しんせつ）（な）	親切で
元気（げんき）（な）	元気で
Ví dụ:
この町は静かで、きれいです。	Thị trấn này yên tĩnh và đẹp.
田中さんは親切で、元気です。	Anh Tanaka tốt bụng và năng động.
このホテルは便利で、有名です。	Khách sạn này tiện lợi và nổi tiếng.

7. Nối danh từ với danh từ hoặc tính từ
Ngữ pháp 7 Danh từ được nối bằng で để diễn tả hai đặc điểm hoặc hai danh tính liên tiếp.
Cấu trúc: N + で
Ví dụ:
私はベトナム人で、エンジニアです。	Tôi là người Việt Nam và là kỹ sư.
ここは図書館で、静かです。	Đây là thư viện và rất yên tĩnh.
田中さんは先生で、親切です。	Anh Tanaka là giáo viên và rất tốt bụng.

8. どうやって
Ngữ pháp 8 どうやって dùng để hỏi phương pháp hoặc cách thức thực hiện một hành động.
Cấu trúc: どうやって + động từ
Ví dụ:
どうやって学校へ行きますか。	Bạn đi đến trường bằng cách nào?
バスで行きます。	Tôi đi bằng xe buýt.
どうやって日本語を勉強しますか。	Bạn học tiếng Nhật bằng cách nào?
本を読んで、アプリで勉強します。	Tôi đọc sách và học bằng ứng dụng.

9. どの + Danh từ
Ngữ pháp 9 どの dùng để hỏi một đối tượng trong nhóm có từ ba đối tượng trở lên.
Cấu trúc: どの + N
Ví dụ:
どの人が田中さんですか。	Người nào là anh Tanaka?
どのかばんがあなたのですか。	Chiếc túi nào là của bạn?
どの車が好きですか。	Bạn thích chiếc xe nào?
あの赤い車が好きです。	Tôi thích chiếc xe màu đỏ kia.
Bảng phân biệt:
Từ	Cách dùng	Ví dụ
どれ	Đứng độc lập	どれが好きですか。
どの	Đứng trước danh từ	どの本が好きですか。

10. Bảng tổng hợp ngữ pháp bài 16
STT	Cấu trúc	Ý nghĩa
1	Vて、Vて、Vます	Làm A, rồi B, rồi C
2	Vてから、Vます	Sau khi làm A thì làm B
3	N1 は N2 が tính từ	N1 có N2 như thế nào
4	N1 は N2 が động từ	N1 thì N2 có hành động hoặc trạng thái
5	Aい → Aくて	Nối tính từ い
6	Aな → Aで	Nối tính từ な
7	N → Nで	Nối danh từ
8	どうやって	Bằng cách nào
9	どの + N	... nào`},l0={id:"17",level:"N5",category:"grammar",lessonNumber:17,title:"Giải thích ngữ pháp bài 17",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 17 giới thiệu thể ない của động từ và các mẫu câu dùng để ra lệnh lịch sự, diễn tả nghĩa vụ, sự không bắt buộc, thời hạn và giới hạn.

1. Động từ thể ない - ない形
Ngữ pháp 1 Trước khi học các mẫu câu, cần nắm cách chia động từ sang thể ない.

1.1. Nhóm 1
Chuyển âm cuối ở hàng い sang hàng あ rồi thêm ない.
Bảng quy tắc:
Thể từ điển	Thể ない
書く（かく）	書かない
聞く（きく）	聞かない
話す（はなす）	話さない
待つ（まつ）	待たない
飲む（のむ）	飲まない
遊ぶ（あそぶ）	遊ばない
帰る（かえる）	帰らない
買う（かう）	買わない
Lưu ý: động từ kết thúc bằng う chuyển thành わない, không phải あない.

1.2. Nhóm 2
Bỏ る và thêm ない.
Bảng quy tắc:
Thể từ điển	Thể ない
食べる（たべる）	食べない
見る（みる）	見ない
起きる（おきる）	起きない
寝る（ねる）	寝ない
教える（おしえる）	教えない

1.3. Nhóm 3
Bảng quy tắc:
Thể từ điển	Thể ない
する	しない
来る（くる）	来ない（こない）
勉強する	勉強しない
運動する	運動しない

2. Vないでください
Ngữ pháp 2 Dùng để yêu cầu hoặc nhắc nhở người khác không thực hiện một hành động.
Cấu trúc: Vない + でください
Ý nghĩa: Xin đừng... hoặc Đừng...
Ví dụ:
ここで写真を撮らないでください。	Xin đừng chụp ảnh ở đây.
ここに入らないでください。	Xin đừng vào đây.
心配しないでください。	Xin đừng lo lắng.
この薬を飲まないでください。	Xin đừng uống thuốc này.
窓を開けないでください。	Xin đừng mở cửa sổ.

3. Vなければなりません
Ngữ pháp 3 Dùng để diễn tả nghĩa vụ hoặc việc cần phải thực hiện.
Cấu trúc: Vない → Bỏ い + ければなりません
Bảng cách chia:
Thể ない	Cấu trúc nghĩa vụ
行かない	行かなければなりません
食べない	食べなければなりません
飲まない	飲まなければなりません
勉強しない	勉強しなければなりません
来ない	来なければなりません
Ví dụ:
毎日勉強しなければなりません。	Tôi phải học mỗi ngày.
薬を飲まなければなりません。	Tôi phải uống thuốc.
早く帰らなければなりません。	Tôi phải về sớm.
明日、学校へ行かなければなりません。	Ngày mai tôi phải đến trường.

4. Vなくてもいいです
Ngữ pháp 4 Dùng để diễn tả một hành động không bắt buộc phải thực hiện.
Cấu trúc: Vない → Bỏ い + くてもいいです
Ý nghĩa: Không cần phải... hoặc Không làm cũng được.
Ví dụ:
明日、来なくてもいいです。	Ngày mai không cần đến cũng được.
靴を脱がなくてもいいです。	Không cần cởi giày cũng được.
全部食べなくてもいいです。	Không cần ăn hết cũng được.
急がなくてもいいです。	Không cần vội cũng được.

5. N（thời gian）までに V
Ngữ pháp 5 Dùng để diễn tả thời hạn hoàn thành một hành động.
Cấu trúc: Thời gian + までに + V
Ý nghĩa: Làm trước hoặc muộn nhất là vào thời điểm nào.
Ví dụ:
9時までに来てください。	Hãy đến trước hoặc muộn nhất là 9 giờ.
金曜日までにレポートを出してください。	Hãy nộp báo cáo trước hoặc muộn nhất là thứ Sáu.
12月10日までに宿題をしてください。	Hãy làm bài tập trước hoặc muộn nhất là ngày 10 tháng 12.
Bảng phân biệt:
Trợ từ	Ý nghĩa	Ví dụ
まで	Cho đến khi...	5時まで働きます。
までに	Trước hoặc muộn nhất vào...	5時までに来てください。

6. N は - Thay cho を
Ngữ pháp 6 Khi danh từ vốn được đánh dấu bằng を được đưa lên làm chủ đề, を có thể được thay bằng は.
Cấu trúc: N は + động từ
Ý nghĩa: Đưa tân ngữ lên làm chủ đề hoặc nhấn mạnh đối tượng đang được nói đến.
Bảng ví dụ:
Câu thông thường	Câu dùng は
ご飯を食べます。	ご飯は食べます。
お酒を飲みます。	お酒は飲みます。
肉を食べません。	肉は食べません。
Ví dụ hội thoại:
A: お酒を飲みますか。	Bạn có uống rượu không?
B: いいえ、お酒は飲みません。	Không, tôi không uống rượu.
Lưu ý: は trong trường hợp này thường tạo sắc thái đối chiếu hoặc nhấn mạnh chủ đề. Không phải lúc nào cũng thay を bằng は.

7. N だけ
Ngữ pháp 7 Dùng để giới hạn số lượng hoặc phạm vi của một đối tượng.
Cấu trúc: N + だけ
Ý nghĩa: Chỉ...
Ví dụ:
水だけ飲みます。	Tôi chỉ uống nước.
ひらがなだけわかります。	Tôi chỉ hiểu Hiragana.
1000円だけあります。	Tôi chỉ có 1.000 yên.

8. Phân biệt だけ và しか～ません
Bảng phân biệt:
Cấu trúc	Ý nghĩa	Ví dụ
N だけ	Chỉ...	1000円だけあります。
N しか～ません	Chỉ có...; nhấn mạnh sự ít ỏi hoặc giới hạn	1000円しかありません。
Lưu ý: しか luôn đi với câu phủ định.

9. Bảng tổng hợp ngữ pháp bài 17
STT	Cấu trúc	Ý nghĩa
1	Vないでください	Xin đừng làm...
2	Vなければなりません	Phải làm...
3	Vなくてもいいです	Không cần làm cũng được
4	N までに V	Làm trước hoặc muộn nhất vào thời điểm...
5	N は	Đưa tân ngữ lên làm chủ đề
6	N だけ	Chỉ...`},c0={id:"18",level:"N5",category:"grammar",lessonNumber:18,title:"Giải thích ngữ pháp bài 18",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 18 giới thiệu thể từ điển của động từ và các mẫu câu diễn tả khả năng, sở thích, hành động trước một thời điểm, sự việc mãi chưa xảy ra và lời đề nghị thân thiện.

1. Động từ thể từ điển - 辞書形
Ngữ pháp 1 Thể từ điển là dạng nguyên thể của động từ, thường được dùng trong từ điển và làm cơ sở để tạo nhiều mẫu ngữ pháp.

1.1. Nhóm 1
Chuyển âm cuối từ hàng い sang hàng う.
Bảng quy tắc:
Thể ます	Thể từ điển
書きます（かきます）	書く（かく）
聞きます（ききます）	聞く（きく）
話します（はなします）	話す（はなす）
待ちます（まちます）	待つ（まつ）
飲みます（のみます）	飲む（のむ）
遊びます（あそびます）	遊ぶ（あそぶ）
帰ります（かえります）	帰る（かえる）
買います（かいます）	買う（かう）
泳ぎます（およぎます）	泳ぐ（およぐ）

1.2. Nhóm 2
Bỏ ます và thêm る.
Bảng quy tắc:
Thể ます	Thể từ điển
食べます	食べる
見ます	見る
起きます	起きる
寝ます	寝る
教えます	教える
借ります	借りる

1.3. Nhóm 3
Bảng quy tắc:
Thể ます	Thể từ điển
します	する
来ます（きます）	来る（くる）
勉強します	勉強する
運動します	運動する
買い物します	買い物する
Lưu ý: Một số động từ kết thúc bằng います vẫn thuộc nhóm 1, chẳng hạn 帰ります（かえります）. Không nên chỉ nhìn đuôi ます để xác định nhóm động từ.

2. Vることができます
Ngữ pháp 2 Dùng để diễn tả khả năng hoặc việc có thể thực hiện một hành động.
Cấu trúc: V thể từ điển + ことができます
Ý nghĩa: Có thể làm gì hoặc Có khả năng làm gì.
Ví dụ:
私は日本語を話すことができます。	Tôi có thể nói tiếng Nhật.
漢字を書くことができます。	Tôi có thể viết Kanji.
ここで写真を撮ることができます。	Có thể chụp ảnh ở đây.
私は車を運転することができます。	Tôi có thể lái ô tô.
泳ぐことができますか。	Bạn có biết bơi không?
Bảng cách trả lời:
Câu hỏi	Trả lời
日本語を話すことができますか。	Bạn có thể nói tiếng Nhật không?
はい、できます。	Vâng, tôi có thể.
いいえ、できません。	Không, tôi không thể.
Lưu ý: こと là danh từ hình thức, biến cụm động từ thành một cụm danh từ.

3. N1 は N2 ができます
Ngữ pháp 3 Dùng khi nói về khả năng thực hiện một hoạt động hoặc kỹ năng.
Cấu trúc: N1 は + N2 ができます
Ý nghĩa: N1 có thể làm được N2 hoặc N1 biết N2.
Ví dụ:
私は料理ができます。	Tôi biết nấu ăn.
田中さんはテニスができます。	Anh Tanaka biết chơi tennis.
私は日本語ができます。	Tôi biết tiếng Nhật.
ミラーさんはスキーができます。	Anh Miller biết trượt tuyết.
Bảng phân biệt:
Cấu trúc	Ví dụ
N ができます	日本語ができます。
Vることができます	日本語を話すことができます。
Cả hai đều có thể diễn đạt khả năng, nhưng Vることができます nhấn mạnh khả năng thực hiện hành động cụ thể.

4. 私の趣味は Vることです
Ngữ pháp 4 Dùng để giới thiệu sở thích của bản thân hoặc người khác.
Cấu trúc: N は + V thể từ điển + ことです
Ví dụ:
私の趣味は写真を撮ることです。	Sở thích của tôi là chụp ảnh.
私の趣味は旅行することです。	Sở thích của tôi là đi du lịch.
私の趣味は本を読むことです。	Sở thích của tôi là đọc sách.
私の趣味は音楽を聞くことです。	Sở thích của tôi là nghe nhạc.
私の趣味は日本語を勉強することです。	Sở thích của tôi là học tiếng Nhật.
Cách hỏi:
趣味は何ですか。	Sở thích của bạn là gì?
Ví dụ trả lời:
私の趣味は旅行することです。	Sở thích của tôi là đi du lịch.

5. Vる／Nの + まえに
Ngữ pháp 5 Dùng để nói một hành động xảy ra trước hành động hoặc sự kiện khác.

5.1. Đứng sau động từ
Cấu trúc: V thể từ điển + まえに
Ví dụ:
寝る前に、歯を磨きます。	Trước khi ngủ, tôi đánh răng.
ご飯を食べる前に、手を洗います。	Trước khi ăn cơm, tôi rửa tay.
日本へ行く前に、日本語を勉強します。	Trước khi đi Nhật, tôi học tiếng Nhật.

5.2. Đứng sau danh từ
Cấu trúc: N + の + まえに
Ví dụ:
授業の前に、宿題をします。	Trước giờ học, tôi làm bài tập.
会議の前に、資料を読みます。	Trước cuộc họp, tôi đọc tài liệu.
食事の前に、手を洗います。	Trước bữa ăn, tôi rửa tay.

5.3. Đứng sau danh từ chỉ thời gian
Khi đứng trước まえに, danh từ chỉ thời gian không cần の.
Cấu trúc: Thời gian + まえに
Ví dụ:
3年前に、日本へ行きました。	Tôi đã đi Nhật 3 năm trước.
2時間前に、起きました。	Tôi đã thức dậy 2 tiếng trước.
1週間前に、本を買いました。	Tôi đã mua sách một tuần trước.
Bảng tổng hợp:
Loại từ	Cấu trúc
Động từ	Vる + 前に
Danh từ	N + の + 前に
Thời gian	Thời gian + 前に

6. なかなか～ません
Ngữ pháp 6 Dùng để diễn tả một việc khó xảy ra hoặc chưa thể thực hiện được như mong muốn.
Cấu trúc: なかなか + động từ thể phủ định
Ví dụ:
日本語がなかなかわかりません。	Tôi mãi vẫn không hiểu tiếng Nhật.
バスがなかなか来ません。	Xe buýt mãi vẫn chưa đến.
漢字がなかなか覚えられません。	Tôi mãi vẫn không thể nhớ được Kanji.
仕事がなかなか終わりません。	Công việc mãi vẫn chưa kết thúc.
Lưu ý: Trong bài 18, mẫu này thường đi với câu phủ định. Không nên nhầm với なかなか trong câu khẳng định, mang nghĩa khá hoặc tương đối.

7. ぜひ
Ngữ pháp 7 Dùng để thể hiện mong muốn mạnh mẽ hoặc lời đề nghị, lời mời thân thiện.
Ý nghĩa: Nhất định, rất mong hoặc nhất định hãy...
Ví dụ:
ぜひ日本へ行きたいです。	Tôi nhất định muốn đi Nhật.
ぜひ遊びに来てください。	Nhất định hãy đến chơi nhé.
ぜひ一緒に勉強しましょう。	Nhất định hãy cùng nhau học nhé.
ぜひ見てください。	Nhất định hãy xem nhé.

8. Bảng tổng hợp ngữ pháp bài 18
STT	Cấu trúc	Ý nghĩa
1	Vることができます	Có thể làm gì
2	N は N ができます	Có khả năng hoặc kỹ năng về N
3	N は Vることです	Sở thích là làm gì
4	Vる前に	Trước khi làm gì
5	N の前に	Trước danh từ hoặc sự kiện
6	Thời gian + 前に	... trước đây
7	なかなか～ません	Mãi mà không...
8	ぜひ	Nhất định hoặc rất mong`},o0={id:"19",level:"N5",category:"grammar",lessonNumber:19,title:"Giải thích ngữ pháp bài 19",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 19 giới thiệu thể た của động từ và các mẫu câu diễn tả kinh nghiệm, liệt kê những hành động tiêu biểu và sự thay đổi trạng thái.

1. Động từ thể た - た形
Ngữ pháp 1 Thể た được dùng trong các cấu trúc diễn tả kinh nghiệm, hành động đã từng xảy ra và một số mẫu ngữ pháp khác.
Cách chia thể た tương tự thể て: thay âm cuối て/で thành た/だ.

1.1. Nhóm 1
Bảng quy tắc:
Thể từ điển	Thể て	Thể た
書く（かく）	書いて	書いた
聞く（きく）	聞いて	聞いた
泳ぐ（およぐ）	泳いで	泳いだ
話す（はなす）	話して	話した
待つ（まつ）	待って	待った
買う（かう）	買って	買った
飲む（のむ）	飲んで	飲んだ
遊ぶ（あそぶ）	遊んで	遊んだ
読む（よむ）	読んで	読んだ
帰る（かえる）	帰って	帰った
Ngoại lệ:
行く（いく） → 行った

1.2. Nhóm 2
Bỏ る và thêm た.
Bảng quy tắc:
Thể từ điển	Thể た
食べる	食べた
見る	見た
起きる	起きた
寝る	寝た
教える	教えた
借りる	借りた

1.3. Nhóm 3
Bảng quy tắc:
Thể từ điển	Thể た
する	した
来る（くる）	来た（きた）
勉強する	勉強した
運動する	運動した
買い物する	買い物した

2. Vたことがあります
Ngữ pháp 2 Dùng để nói về kinh nghiệm đã trải qua ít nhất một lần trong quá khứ.
Cấu trúc: Vた + ことがあります
Ví dụ:
日本へ行ったことがあります。	Tôi đã từng đi Nhật.
富士山に登ったことがあります。	Tôi đã từng leo núi Phú Sĩ.
寿司を食べたことがあります。	Tôi đã từng ăn sushi.
日本人と話したことがあります。	Tôi đã từng nói chuyện với người Nhật.
一人で旅行したことがあります。	Tôi đã từng đi du lịch một mình.
Câu hỏi:
日本へ行ったことがありますか。	Bạn đã từng đi Nhật chưa?
はい、あります。	Vâng, tôi đã từng.
いいえ、ありません。	Không, tôi chưa từng.
Phủ định:
日本へ行ったことがありません。	Tôi chưa từng đi Nhật.
富士山に登ったことがありません。	Tôi chưa từng leo núi Phú Sĩ.
Lưu ý: Mẫu này nói về kinh nghiệm trong cuộc đời, không đơn thuần kể một hành động đã xảy ra vào một thời điểm cụ thể.

3. Vたり、Vたりします
Ngữ pháp 3 Dùng để liệt kê một số hành động tiêu biểu trong nhiều hành động khác nhau. Không nhất thiết liệt kê toàn bộ.
Cấu trúc: V1た + り、V2た + りします
Ý nghĩa: Nào là... nào là... hoặc Làm những việc như...
Ví dụ:
日曜日は本を読んだり、映画を見たりします。	Chủ nhật tôi đọc sách, xem phim và những hoạt động khác.
休みの日は旅行したり、写真を撮ったりします。	Ngày nghỉ tôi đi du lịch, chụp ảnh và làm những việc khác.
昨日、買い物したり、友達と話したりしました。	Hôm qua tôi đã mua sắm, nói chuyện với bạn bè và những việc khác.
音楽を聞いたり、ゲームをしたりします。	Tôi nghe nhạc, chơi game và những hoạt động khác.
Bảng chia theo thì:
Thì	Cấu trúc	Ví dụ
Hiện tại hoặc thói quen	Vたり、Vたりします	本を読んだり、テレビを見たりします。
Quá khứ	Vたり、Vたりしました	本を読んだり、テレビを見たりしました。
Phủ định	Vたり、Vたりしません	本を読んだり、テレビを見たりしません。
Lưu ý: Động từ đứng trước り luôn dùng thể た, kể cả khi câu nói về thói quen hiện tại.

4. Tính từ い + くなります
Ngữ pháp 4 Dùng để diễn tả sự thay đổi trạng thái hoặc tính chất của người, vật.
Cấu trúc: Aい → Bỏ い + くなります
Ý nghĩa: Trở nên...
Bảng cách chia:
Tính từ	Dạng thay đổi
暑い（あつい）	暑くなります
寒い（さむい）	寒くなります
高い（たかい）	高くなります
安い（やすい）	安くなります
忙しい（いそがしい）	忙しくなります
おいしい	おいしくなります
いい	よくなります
Ví dụ:
暖かくなりました。	Trời đã trở nên ấm hơn.
日本語が上手になりました。	Tiếng Nhật đã trở nên giỏi hơn.
最近、忙しくなりました。	Gần đây tôi trở nên bận rộn hơn.
この町は便利になりました。	Thị trấn này đã trở nên tiện lợi hơn.

5. Tính từ な + になります
Ngữ pháp 5 Dùng để diễn tả sự thay đổi trạng thái của tính chất.
Cấu trúc: Aな → Bỏ な + になります
Ý nghĩa: Trở nên...
Bảng cách chia:
Tính từ	Dạng thay đổi
きれい（な）	きれいになります
静か（しずか）（な）	静かになります
元気（げんき）（な）	元気になります
便利（べんり）（な）	便利になります
有名（ゆうめい）（な）	有名になります
Ví dụ:
部屋がきれいになりました。	Căn phòng đã trở nên sạch đẹp.
この町は静かになりました。	Thị trấn này đã trở nên yên tĩnh.
元気になりました。	Đã khỏe lại rồi.
日本語が上手になりました。	Tiếng Nhật đã tiến bộ hơn.

6. Danh từ + になります
Ngữ pháp 6 Dùng để diễn tả sự thay đổi về nghề nghiệp, vị trí, tuổi tác hoặc trạng thái.
Cấu trúc: N + になります
Ý nghĩa: Trở thành...
Ví dụ:
先生になります。	Tôi sẽ trở thành giáo viên.
25歳になります。	Tôi sẽ bước sang tuổi 25.
医者になりました。	Đã trở thành bác sĩ.
社長になりました。	Đã trở thành giám đốc.

7. Phân biệt になります và くなります
Bảng phân biệt:
Loại từ	Cấu trúc	Ví dụ
Tính từ い	Aくなります	寒くなります
Tính từ な	Aになります	静かになります
Danh từ	Nになります	先生になります
Ghi nhớ:
Tính từ い: bỏ い, thêm くなります.
Tính từ な: bỏ な, thêm になります.
Danh từ: thêm になります.

8. Bảng tổng hợp ngữ pháp bài 19
STT	Cấu trúc	Ý nghĩa
1	Vたことがあります	Đã từng làm gì
2	Vたことがありません	Chưa từng làm gì
3	Vたり、Vたりします	Làm những việc như...
4	Vたり、Vたりしました	Đã làm những việc như...
5	Aい → Aくなります	Trở nên...
6	Aな → Aになります	Trở nên...
7	N → Nになります	Trở thành...`},s0={id:"20",level:"N5",category:"grammar",lessonNumber:20,title:"Giải thích ngữ pháp bài 20",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 20 giới thiệu thể thông thường của động từ, tính từ và danh từ trong hội thoại thân mật.

1. Thể thông thường của động từ
Ngữ pháp 1 Thể thông thường có 4 dạng cơ bản.
Bảng đối chiếu:
Loại	Thể lịch sự	Thể thông thường
Khẳng định hiện tại	行きます	行く
Phủ định hiện tại	行きません	行かない
Khẳng định quá khứ	行きました	行った
Phủ định quá khứ	行きませんでした	行かなかった
Bảng chuyển đổi:
Thể ます	Thể từ điển	Thể ない	Thể た	Thể なかった
書きます	書く	書かない	書いた	書かなかった
飲みます	飲む	飲まない	飲んだ	飲まなかった
話します	話す	話さない	話した	話さなかった
待ちます	待つ	待たない	待った	待たなかった
買います	買う	買わない	買った	買わなかった
食べます	食べる	食べない	食べた	食べなかった
見ます	見る	見ない	見た	見なかった
します	する	しない	した	しなかった
来ます	来る	来ない	来た	来なかった

2. Thể thông thường của tính từ い
Ngữ pháp 2 Tính từ い giữ nguyên ở thể khẳng định hiện tại, còn các dạng phủ định và quá khứ chia giống thể lịch sự nhưng bỏ です.
Bảng chia:
Dạng	Thể lịch sự	Thể thông thường
Khẳng định hiện tại	高いです	高い
Phủ định hiện tại	高くないです	高くない
Khẳng định quá khứ	高かったです	高かった
Phủ định quá khứ	高くなかったです	高くなかった
Ví dụ:
この店は高い。	Cửa hàng này đắt.
この店は高くない。	Cửa hàng này không đắt.
昨日は暑かった。	Hôm qua trời nóng.
昨日は暑くなかった。	Hôm qua trời không nóng.
Ngoại lệ:
いい → よくない → よかった → よくなかった
Khẳng định	いい
Phủ định	よくない
Quá khứ	よかった
Phủ định quá khứ	よくなかった

3. Thể thông thường của tính từ な
Ngữ pháp 3 Tính từ な bỏ です và dùng だ ở dạng khẳng định hiện tại.
Bảng chia:
Dạng	Thể lịch sự	Thể thông thường
Khẳng định hiện tại	静かです	静かだ
Phủ định hiện tại	静かじゃありません	静かじゃない
Khẳng định quá khứ	静かでした	静かだった
Phủ định quá khứ	静かじゃありませんでした	静かじゃなかった
Ví dụ:
この町は静かだ。	Thị trấn này yên tĩnh.
この町は静かじゃない。	Thị trấn này không yên tĩnh.
昨日は暇だった。	Hôm qua tôi rảnh.
昨日は暇じゃなかった。	Hôm qua tôi không rảnh.
Lưu ý: じゃない và じゃなかった phổ biến trong giao tiếp thân mật. ではない và ではなかった đúng nhưng trang trọng hoặc cứng hơn.

4. Thể thông thường của danh từ
Ngữ pháp 4 Danh từ sử dụng だ、じゃない、だった và じゃなかった ở thể thông thường.
Bảng chia:
Dạng	Thể lịch sự	Thể thông thường
Khẳng định hiện tại	学生です	学生だ
Phủ định hiện tại	学生じゃありません	学生じゃない
Khẳng định quá khứ	学生でした	学生だった
Phủ định quá khứ	学生じゃありませんでした	学生じゃなかった
Ví dụ:
私は学生だ。	Tôi là học sinh.
私は先生じゃない。	Tôi không phải giáo viên.
昔、学生だった。	Trước đây tôi từng là học sinh.
昔、先生じゃなかった。	Trước đây tôi không phải giáo viên.

5. Câu hỏi ở thể thông thường
Ngữ pháp 5 Trong giao tiếp thân mật, có thể bỏ か và dùng ngữ điệu lên giọng để đặt câu hỏi.
Cấu trúc: Câu thông thường + ngữ điệu hỏi
Bảng đối chiếu:
Thể lịch sự	Thể thông thường
明日、行きますか。	明日、行く？
ご飯を食べますか。	ご飯を食べる？
学生ですか。	学生？
昨日、忙しかったですか。	昨日、忙しかった？
日本語が好きですか。	日本語が好き？
Lưu ý:
Trong hội thoại thân mật thường không cần dùng か.
Với danh từ và tính từ な, có thể bỏ だ trong câu hỏi.
Không nên tùy tiện dùng cách nói này với cấp trên, khách hàng hoặc người chưa thân thiết.

6. Cách trả lời ngắn ở thể thông thường
Ngữ pháp 6 Người Nhật thường trả lời ngắn gọn bằng thể thông thường trong hội thoại thân mật.
Ví dụ 1:
A: 明日、学校へ行く？	Ngày mai bạn có đi học không?
B: うん、行く。	Ừ, có đi.
B: ううん、行かない。	Không, không đi.
Ví dụ 2:
A: 昨日、忙しかった？	Hôm qua bạn có bận không?
B: うん、忙しかった。	Ừ, bận lắm.
Bảng từ thông dụng:
Tiếng Nhật	Nghĩa
うん	Ừ
ううん	Không
そう	Đúng vậy
そうだね	Đúng nhỉ
そう？	Vậy à?
ほんとう？	Thật không?

7. Phân biệt thể lịch sự và thể thông thường
Bảng phân biệt:
Nội dung	Thể lịch sự	Thể thông thường
Đối tượng sử dụng	Người lạ, cấp trên, khách hàng	Bạn bè, người thân
Động từ khẳng định	行きます	行く
Động từ phủ định	行きません	行かない
Động từ quá khứ	行きました	行った
Tính từ い	高いです	高い
Tính từ な	静かです	静かだ
Danh từ	学生です	学生だ
Câu hỏi	行きますか	行く？

8. Hội thoại mẫu sử dụng thể thông thường
Ngữ pháp 7 Hội thoại thân mật giữa bạn bè.
A: 明日、何をする？	Ngày mai bạn làm gì?
B: 友達と映画を見る。	Tôi xem phim với bạn.
A: どこで見る？	Xem ở đâu?
B: 駅の近くの映画館で見る。	Xem ở rạp phim gần nhà ga.
A: いいね。私も行きたい。	Hay đấy. Tôi cũng muốn đi.
B: じゃ、一緒に行こう。	Vậy cùng đi nhé.

9. Bảng tổng hợp ngữ pháp bài 20
STT	Nội dung	Công thức
1	Động từ khẳng định	Vる
2	Động từ phủ định	Vない
3	Động từ quá khứ	Vた
4	Động từ phủ định quá khứ	Vなかった
5	Tính từ い khẳng định	Aい
6	Tính từ い phủ định	Aくない
7	Tính từ い quá khứ	Aかった
8	Tính từ い phủ định quá khứ	Aくなかった
9	Tính từ な / Danh từ khẳng định	Aだ / Nだ
10	Tính từ な / Danh từ phủ định	Aじゃない / Nじゃない
11	Tính từ な / Danh từ quá khứ	Aだった / Nだった
12	Tính từ な / Danh từ phủ định quá khứ	Aじゃなかった / Nじゃなかった
13	Câu hỏi thân mật	Câu thông thường + ngữ điệu hỏi`},h0={id:"21",level:"N5",category:"grammar",lessonNumber:21,title:"Giải thích ngữ pháp bài 21",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 21 giới thiệu cách diễn đạt suy nghĩ, trích dẫn lời nói, xác nhận thông tin và một số mẫu hội thoại bổ sung.

1. Thể thông thường + と思います
Ngữ pháp 1 Dùng thể thông thường kết hợp với と思います để diễn đạt suy nghĩ, ý kiến hoặc phán đoán.
Cấu trúc: 普通形 + と思います
Ý nghĩa: Tôi nghĩ rằng... hoặc Tôi cho rằng...
Bảng kết hợp:
Loại từ	Cấu trúc	Ví dụ
Động từ	Thể thông thường + と思います	行くと思います
Tính từ い	Thể thông thường + と思います	高いと思います
Tính từ な	Thể thông thường + と思います	静かだと思います
Danh từ	Thể thông thường + と思います	学生だと思います
Ví dụ:
明日は雨が降ると思います。	Tôi nghĩ ngày mai trời sẽ mưa.
この映画はおもしろいと思います。	Tôi nghĩ bộ phim này thú vị.
日本語は難しいと思います。	Tôi nghĩ tiếng Nhật khó.
田中さんは親切だと思います。	Tôi nghĩ anh Tanaka tốt bụng.
あの人は先生だと思います。	Tôi nghĩ người kia là giáo viên.
Lưu ý:
Với động từ và tính từ い dùng thể thông thường.
Với tính từ な và danh từ cần có だ trước と思います.
Không dùng です trực tiếp trước と思います trong mẫu này.

1.1. Dạng phủ định
Cách 1: Phủ định nội dung được nghĩ đến.
Cấu trúc: Thể thông thường phủ định + と思います
Ví dụ:
明日は雨が降らないと思います。	Tôi nghĩ ngày mai trời không mưa.
Cách 2: Phủ định ý kiến của bản thân.
Cấu trúc: ～とは思いません
Ví dụ:
この映画はおもしろいとは思いません。	Tôi không nghĩ bộ phim này thú vị.

2. ～について
Ngữ pháp 2 Dùng để chỉ chủ đề hoặc nội dung đang được nói đến.
Cấu trúc: N + について
Ý nghĩa: Về... hoặc Liên quan đến...
Ví dụ:
日本について話します。	Tôi nói về Nhật Bản.
日本の文化について勉強します。	Tôi học về văn hóa Nhật Bản.
仕事について考えています。	Tôi đang suy nghĩ về công việc.
Lưu ý: Đây là kiến thức bổ sung, không phải mẫu trọng tâm chính của bài 21.

3. Thể thông thường + と言います
Ngữ pháp 3 Dùng để thuật lại lời nói của người khác hoặc trích dẫn nội dung được nói.
Cấu trúc: 普通形 + と言います
Ý nghĩa: Nói rằng... hoặc Nói là...
Ví dụ:
彼は明日行くと言いました。	Anh ấy nói rằng ngày mai sẽ đi.
田中さんは日本語が難しいと言いました。	Anh Tanaka nói rằng tiếng Nhật khó.
母は早く寝ると言いました。	Mẹ nói rằng sẽ đi ngủ sớm.
先生は明日テストがあると言いました。	Giáo viên nói rằng ngày mai có bài kiểm tra.
Bảng cách kết hợp:
Loại từ	Cấu trúc	Ví dụ
Động từ	Thể thông thường + と言います	行くと言います
Tính từ い	Thể thông thường + と言います	高いと言います
Tính từ な	Aだ + と言います	静かだと言います
Danh từ	Nだ + と言います	学生だと言います
Trích dẫn nguyên văn:
田中さんは「明日、学校へ行きます」と言いました。	Anh Tanaka đã nói: “Ngày mai tôi sẽ đến trường”.
Bảng phân biệt:
Cấu trúc	Ý nghĩa
～と思います	Tôi nghĩ rằng...
～と言います	Nói rằng...
～と言いました	Đã nói rằng...

4. ～でしょう？
Ngữ pháp 4 Dùng để xác nhận điều người nói cho rằng người nghe cũng biết hoặc đồng ý.
Cấu trúc: 普通形 + でしょう？
Ý nghĩa: ... đúng không? hoặc ... nhỉ?
Ví dụ:
明日は休みでしょう？	Ngày mai được nghỉ đúng không?
この料理はおいしいでしょう？	Món ăn này ngon đúng không?
田中さんは学生でしょう？	Anh Tanaka là học sinh đúng không?
日本語は難しいでしょう？	Tiếng Nhật khó nhỉ?
Bảng cách kết hợp:
Loại từ	Cấu trúc
Động từ	Thể thông thường + でしょう
Tính từ い	Thể thông thường + でしょう
Tính từ な	A + でしょう
Danh từ	N + でしょう
Lưu ý: Khác với と思います, trước でしょう không dùng だ với tính từ な và danh từ.

5. N1 は N2 が...
Ngữ pháp 5 Ôn lại mẫu diễn đạt chủ đề và đặc điểm của chủ đề.
Cấu trúc: N1 は N2 が A
Ví dụ:
日本は食べ物がおいしいです。	Nhật Bản có đồ ăn ngon.
ベトナムは景色がきれいです。	Việt Nam có phong cảnh đẹp.
この町は交通が便利です。	Giao thông ở thị trấn này thuận tiện.
Ví dụ kết hợp:
日本は食べ物がおいしいと思います。	Tôi nghĩ Nhật Bản có đồ ăn ngon.

6. Phân biệt と思います và と言います
Bảng phân biệt:
Nội dung	と思います	と言います
Ý nghĩa	Nghĩ rằng	Nói rằng
Chức năng	Diễn đạt suy nghĩ	Thuật lại lời nói
Ví dụ	行くと思います	行くと言います
Người nói	Ý kiến của bản thân	Lời nói của một người

7. N1 で N2 が あります
Ngữ pháp 7 Địa điểm で chỉ nơi diễn ra sự kiện, còn あります nói sự kiện được tổ chức hoặc diễn ra.
Cấu trúc: Địa điểm + で + Sự kiện + が + あります
Ví dụ:
あした、学校で試験があります。	Ngày mai có kỳ thi ở trường.
日曜日に公園でお祭りがあります。	Chủ nhật có lễ hội ở công viên.
来週、会社で会議があります。	Tuần sau có cuộc họp ở công ty.
Phân biệt:
公園に木があります。	Trong công viên có cây.
公園でお祭りがあります。	Có lễ hội diễn ra ở công viên.

8. N（sự việc）で～
Ngữ pháp 8 Dùng danh từ chỉ sự kiện, sự cố hoặc tình huống làm nguyên nhân dẫn đến kết quả.
Cấu trúc: N（sự việc）+ で + kết quả
Ví dụ:
地震でビルが倒れました。	Tòa nhà bị đổ do động đất.
事故で電車が止まりました。	Tàu điện dừng lại do tai nạn.
病気で学校を休みました。	Tôi nghỉ học vì bị bệnh.
Lưu ý: Mẫu này thường dùng với nguyên nhân là sự việc hoặc tình huống. Không nên nhầm với から, mẫu nêu lý do hoặc nguyên nhân nói chung.

9. N でも V
Ngữ pháp 9 Dùng để đề xuất một hoạt động hoặc đưa ra lựa chọn mang tính gợi ý, không bắt buộc.
Cấu trúc: N + でも + động từ
Ví dụ:
お茶でも飲みませんか。	Bạn uống trà hay thứ gì đó nhé?
日曜日、映画でも見ませんか。	Chủ nhật đi xem phim hay thứ gì đó nhé?
疲れましたね。少し休みませんか。	Mệt rồi nhỉ. Nghỉ một chút nhé?
Lưu ý: でも ở đây không mang nghĩa đối lập. Nó dùng để gợi ý một lựa chọn đại diện.

10. Vないと
Ngữ pháp 10 Đây là cách nói rút gọn của Vないといけません hoặc Vないとだめです.
Cấu trúc: Vない + と
Ý nghĩa: Phải làm gì đó hoặc Nếu không làm thì không được, sẽ có vấn đề.
Bảng cách chia:
Động từ	Thể ない	Vないと
行きます	行かない	行かないと
食べます	食べない	食べないと
勉強します	勉強しない	勉強しないと
来ます	来ない	来ないと
Ví dụ:
もう帰らないと。	Tôi phải về thôi.
薬を飲まないと。	Tôi phải uống thuốc thôi.
明日、早く起きないと。	Ngày mai tôi phải dậy sớm thôi.
Lưu ý: Trong giao tiếp, phần sau như いけません hoặc だめです thường được lược bỏ vì ngữ cảnh đã đủ để hiểu nghĩa.

11. Bảng tổng hợp ngữ pháp bài 21
STT	Cấu trúc	Ý nghĩa
1	普通形 + と思います	Tôi nghĩ rằng...
2	普通形 phủ định + と思います	Tôi nghĩ rằng không...
3	～とは思いません	Tôi không nghĩ rằng...
4	普通形 + と言います	Nói rằng...
5	普通形 + と言いました	Đã nói rằng...
6	普通形 + でしょう？	... đúng không?
7	N + について	Về... (bổ sung)
8	N1 で N2 が あります	Sự kiện xảy ra ở địa điểm
9	N（sự việc）で kết quả	Vì sự việc nên...
10	N でも động từ	Gợi ý một lựa chọn
11	Vないと	Phải làm gì đó`},u0={id:"22",level:"N5",category:"grammar",lessonNumber:22,title:"Giải thích ngữ pháp bài 22",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 22 giới thiệu mệnh đề bổ nghĩa danh từ. Một câu hoặc cụm từ đứng trước danh từ để xác định rõ người, vật, nơi chốn hoặc đặc điểm của danh từ đó.

1. Mệnh đề bổ nghĩa danh từ
Ngữ pháp 1 Phần bổ nghĩa đứng trước danh từ được bổ nghĩa.
Cấu trúc: Mệnh đề bổ nghĩa + Danh từ
Ví dụ:
私が買った本	Quyển sách mà tôi đã mua
あそこに立っている人	Người đang đứng ở đằng kia
母が作った料理	Món ăn mẹ đã nấu
父が買った車	Chiếc xe bố tôi đã mua
Điểm khác biệt quan trọng: Tiếng Nhật đặt mệnh đề bổ nghĩa ở phía trước danh từ.

2. Động từ thể thông thường bổ nghĩa danh từ
Ngữ pháp 2 Động từ ở thể thông thường có thể đứng trước danh từ.
Cấu trúc: V thể thông thường + danh từ
Bảng chia:
Thời	Khẳng định	Phủ định
Hiện tại hoặc tương lai	買う本	買わない本
Quá khứ	買った本	買わなかった本
Ví dụ:
私が買う本	Quyển sách mà tôi sẽ mua
私が買わない本	Quyển sách mà tôi không mua
私が買った本	Quyển sách mà tôi đã mua
私が買わなかった本	Quyển sách mà tôi đã không mua
Ví dụ câu hoàn chỉnh:
これは私が昨日買った本です。	Đây là quyển sách mà hôm qua tôi đã mua.
これは母が作った料理です。	Đây là món ăn mà mẹ đã nấu.
あそこにいる人は田中さんです。	Người đang ở đằng kia là anh Tanaka.
明日会う人はミラーさんです。	Người mà ngày mai tôi sẽ gặp là anh Miller.
私が昨日読まなかった本はこれです。	Quyển sách mà hôm qua tôi đã không đọc là quyển này.
Lưu ý: Thời của động từ bổ nghĩa không nhất thiết trùng với thời của câu chính.
Ví dụ:
昨日買った本を明日読みます。	Ngày mai tôi sẽ đọc quyển sách đã mua hôm qua.

3. Tính từ い bổ nghĩa danh từ
Ngữ pháp 3 Tính từ い có thể trực tiếp đứng trước danh từ.
Cấu trúc: Aい + danh từ
Bảng chia:
Cấu trúc	Ví dụ	Nghĩa
Aい + N	大きい家	Ngôi nhà lớn
Aくない + N	大きくない家	Ngôi nhà không lớn
Aかった + N	大きかった家	Ngôi nhà đã từng lớn
Aくなかった + N	大きくなかった家	Ngôi nhà đã không lớn
Ví dụ:
これは大きい家です。	Đây là một ngôi nhà lớn.
私はおいしい料理が好きです。	Tôi thích món ăn ngon.
昨日見た映画はおもしろかったです。	Bộ phim tôi xem hôm qua rất thú vị.
Lưu ý: Tính từ い bổ nghĩa danh từ không cần thêm の hoặc な.
おいしい料理	Đúng
おいしいな料理	Sai
おいしいの料理	Sai

4. Tính từ な bổ nghĩa danh từ
Ngữ pháp 4 Tính từ な khi bổ nghĩa danh từ phải giữ な.
Cấu trúc: Aな + danh từ
Bảng chia:
Cấu trúc	Ví dụ	Nghĩa
Aな + N	静かな町	Thành phố yên tĩnh
Aではない + N	静かではない町	Thành phố không yên tĩnh
Aだった + N	静かだった町	Thành phố đã từng yên tĩnh
Aではなかった + N	静かではなかった町	Thành phố đã không yên tĩnh
Ví dụ:
私は静かな町に住んでいます。	Tôi đang sống ở một thành phố yên tĩnh.
これは有名なレストランです。	Đây là một nhà hàng nổi tiếng.
昨日行った町はとてもきれいでした。	Thành phố mà hôm qua tôi đến rất đẹp.
Lưu ý:
静かな町	Đúng
静か町	Sai
静かだ町	Sai
Khi tính từ な bổ nghĩa trực tiếp danh từ, dùng な chứ không dùng だ.

5. Danh từ bổ nghĩa danh từ bằng の
Ngữ pháp 5 Danh từ có thể bổ nghĩa danh từ khác bằng の.
Cấu trúc: N1 の + N2
Ví dụ:
日本語の本	Sách tiếng Nhật
私のかばん	Cặp của tôi
日本の会社	Công ty Nhật Bản
学校の先生	Giáo viên của trường

6. Chủ ngữ trong mệnh đề bổ nghĩa
Ngữ pháp 6 Trong câu thông thường dùng は để đánh dấu chủ đề, nhưng chủ ngữ trong mệnh đề bổ nghĩa thường dùng が.
Bảng đối chiếu:
Câu thông thường	Mệnh đề bổ nghĩa
私は本を買いました。	私が買った本
母は料理を作りました。	母が作った料理
田中さんは来ました。	田中さんが来た日
ミラーさんは住んでいます。	ミラーさんが住んでいるアパート
Ví dụ:
私が買った本	Quyển sách mà tôi đã mua
母が作った料理	Món ăn mà mẹ đã nấu
ミラーさんが住んでいるアパート	Căn hộ mà anh Miller đang sống
Lưu ý: Không phải mọi trường hợp は đều bắt buộc đổi thành が. Cần phân biệt chủ đề của câu chính với chủ ngữ bên trong mệnh đề bổ nghĩa.

7. Các trợ từ trong mệnh đề bổ nghĩa
Ngữ pháp 7 Trợ từ được giữ nguyên tùy theo vai trò ngữ pháp của thành phần trong mệnh đề.
Bảng trợ từ:
Trợ từ	Vai trò	Ví dụ
が	Chủ ngữ trong mệnh đề	私が買った本
を	Tân ngữ của hành động	本を読んだ人
に	Đích đến, đối tượng hoặc thời điểm	友達に借りた本
で	Địa điểm hoặc phương tiện	日本で撮った写真
と	Đối tượng cùng thực hiện hoặc trích dẫn	友達と撮った写真
から	Điểm xuất phát hoặc nguồn	先生からもらった本
Ví dụ:
友達に借りた本	Quyển sách tôi mượn từ bạn
先生に聞いた話	Câu chuyện tôi đã hỏi thầy/cô
3時に始まる会議	Cuộc họp bắt đầu lúc 3 giờ
日本に住んでいる人	Người đang sống ở Nhật Bản
日本で買ったカメラ	Chiếc máy ảnh mua ở Nhật
図書館で勉強している学生	Sinh viên đang học ở thư viện
バスで行く人	Người đi bằng xe buýt

8. Cách ghép hai câu thành mệnh đề bổ nghĩa
Ngữ pháp 8 Kỹ thuật ghép câu là xác định danh từ cần bổ nghĩa, đưa câu mô tả trước danh từ rồi ghép vào câu chính.
Ví dụ 1:
私は本を買いました。	Tôi đã mua sách.
その本はおもしろいです。	Quyển sách đó thú vị.
私は本を買いました → 私が買った本
Câu hoàn chỉnh:
これは私が買った本です。	Đây là quyển sách mà tôi đã mua.
Ví dụ 2:
母は料理を作りました。	Mẹ đã nấu món ăn.
その料理はおいしいです。	Món ăn đó ngon.
母が作った料理はおいしいです。	Món ăn mẹ nấu rất ngon.
Ví dụ 3:
ミラーさんはアパートに住んでいます。	Anh Miller sống trong căn hộ.
そのアパートは駅の近くです。	Căn hộ đó gần nhà ga.
ミラーさんが住んでいるアパートは駅の近くです。	Căn hộ anh Miller đang sống gần nhà ga.

9. Bổ nghĩa bằng động từ đang diễn ra
Ngữ pháp 9 Vている đứng trước danh từ để mô tả người hoặc vật đang thực hiện hành động.
Cấu trúc: Vている + danh từ
Ví dụ:
本を読んでいる人	Người đang đọc sách
ご飯を食べている人	Người đang ăn cơm
日本語を勉強している学生	Sinh viên đang học tiếng Nhật
あそこで話している人	Người đang nói chuyện ở đằng kia
あそこで本を読んでいる人は私の友達です。	Người đang đọc sách ở đằng kia là bạn tôi.

10. Bổ nghĩa bằng động từ chỉ trạng thái
Ngữ pháp 10 Vている có thể diễn tả trạng thái hình thành từ hành động.
Ví dụ:
結婚している人	Người đã kết hôn
眼鏡をかけている人	Người đang đeo kính
車を持っている人	Người có xe
東京に住んでいる人	Người đang sống ở Tokyo
Phân biệt:
本を読んでいる人	Người đang đọc sách
結婚している人	Người đã kết hôn

11. Mệnh đề bổ nghĩa kết hợp các trợ từ của câu
Ngữ pháp 11 Danh từ được bổ nghĩa có thể làm chủ đề, chủ ngữ, tân ngữ, địa điểm hoặc phương tiện của câu chính.
Mệnh đề + は:
昨日買ったカメラは高かったです。	Chiếc máy ảnh hôm qua tôi mua rất đắt.
私が住んでいる町は静かです。	Thành phố tôi đang sống rất yên tĩnh.
Mệnh đề + が:
母が作った料理がおいしいです。	Món ăn mẹ nấu rất ngon.
昨日買った本がありません。	Không có quyển sách hôm qua tôi mua.
Mệnh đề + を:
私は母が作った料理を食べました。	Tôi đã ăn món ăn mẹ nấu.
昨日買った本を読みました。	Tôi đã đọc quyển sách hôm qua tôi mua.
Mệnh đề + に / で:
私はミラーさんが住んでいるアパートに行きました。	Tôi đã đến căn hộ anh Miller đang sống.
私は友達が勉強している図書館で勉強しました。	Tôi đã học ở thư viện nơi bạn tôi đang học.

12. Câu hỏi với mệnh đề bổ nghĩa
Hỏi người:
Mệnh đề bổ nghĩa + 人 は 誰ですか
昨日田中さんが会った人は誰ですか。	Người mà hôm qua anh Tanaka gặp là ai?
Hỏi vật:
あなたが買った本はどれですか。	Quyển sách bạn đã mua là quyển nào?
どの本がよいですか。	Quyển sách nào tốt?
Hỏi địa điểm:
ミラーさんが住んでいるアパートはどこですか。	Căn hộ mà anh Miller đang sống ở đâu?

13. Những lỗi dễ mắc
Sai	Đúng	Giải thích
私は買った本	私が買った本	Chủ ngữ trong mệnh đề thường dùng が
買いました本	買った本	Không dùng thể ます để bổ nghĩa danh từ
静か町	静かな町	Tính từ な cần な
おいしいな料理	おいしい料理	Tính từ い không cần な
私が買ったの本	私が買った本	Không thêm の giữa mệnh đề và danh từ
昨日買う本	昨日買った本	Nếu đã mua hôm qua thì dùng thể quá khứ

14. Phân biệt các cách bổ nghĩa danh từ
Nội dung	Cấu trúc	Ví dụ
Danh từ bổ nghĩa danh từ	N1 の N2	日本語の本
Tính từ い bổ nghĩa danh từ	Aい + N	おいしい料理
Tính từ な bổ nghĩa danh từ	Aな + N	静かな町
Động từ bổ nghĩa danh từ	V thể thông thường + N	私が買った本
Động từ đang diễn ra bổ nghĩa danh từ	Vている + N	本を読んでいる人

XII. THỜI GIAN・約束・用事

15. 時間 - Thời gian
Ngữ pháp 15 時間 có thể đứng sau mệnh đề bổ nghĩa bằng thể thông thường của động từ.
Cấu trúc: V thể thông thường + 時間
Ý nghĩa: Thời gian làm một việc.
Ví dụ:
本を読む時間	Thời gian đọc sách
日本語を勉強する時間	Thời gian học tiếng Nhật
友達と話す時間	Thời gian nói chuyện với bạn
ご飯を食べる時間	Thời gian ăn cơm
Câu hoàn chỉnh:
私は本を読む時間がありません。	Tôi không có thời gian đọc sách.
日本語を勉強する時間が欲しいです。	Tôi muốn có thời gian học tiếng Nhật.
毎日、家族と話す時間があります。	Mỗi ngày tôi có thời gian nói chuyện với gia đình.

16. 約束 - Cuộc hẹn hoặc lời hứa
Ngữ pháp 16 約束 có thể đứng sau mệnh đề bổ nghĩa bằng thể thông thường của động từ.
Cấu trúc: V thể thông thường + 約束
Ý nghĩa: Lời hứa hoặc cuộc hẹn đã được thống nhất với người khác.
Ví dụ:
友達に会う約束	Cuộc hẹn gặp bạn
先生と話す約束	Cuộc hẹn nói chuyện với giáo viên
友達と映画を見る約束	Cuộc hẹn xem phim với bạn
彼と結婚する約束	Lời hứa kết hôn với anh ấy
Câu hoàn chỉnh:
今日は友達に会う約束があります。	Hôm nay tôi có cuộc hẹn gặp bạn.
明日、先生と話す約束があります。	Ngày mai tôi có cuộc hẹn nói chuyện với giáo viên.
友達と映画を見る約束をしました。	Tôi đã hẹn với bạn đi xem phim.

17. 用事 - Công việc hoặc việc riêng
Ngữ pháp 17 用事 dùng cho công việc hoặc việc cá nhân cần giải quyết.
Cấu trúc: V thể thông thường + 用事
Ví dụ:
買い物をする用事	Việc đi mua sắm
会社へ行く用事	Việc phải đến công ty
銀行へ行く用事	Việc phải đến ngân hàng
友達に会う用事	Việc gặp bạn
Câu hoàn chỉnh:
今日は銀行へ行く用事があります。	Hôm nay tôi có việc phải đến ngân hàng.
午後、会社へ行く用事があります。	Buổi chiều tôi có việc phải đến công ty.
ちょっと用事がありますから、先に帰ります。	Vì tôi có chút việc nên tôi về trước.

18. Phân biệt 時間・約束・用事
Từ vựng	Nghĩa	Cách hiểu
時間	Thời gian	Khoảng thời gian dành cho một việc
約束	Cuộc hẹn hoặc lời hứa	Đã hẹn hoặc cam kết với ai đó
用事	Việc riêng hoặc công việc	Việc cần giải quyết
Ví dụ phân biệt:
本を読む時間があります。	Tôi có thời gian đọc sách.
友達に会う約束があります。	Tôi có cuộc hẹn gặp bạn.
銀行へ行く用事があります。	Tôi có việc phải đến ngân hàng.`},g0={id:"23",level:"N5",category:"grammar",lessonNumber:23,title:"Giải thích ngữ pháp bài 23",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 23 giới thiệu cách nói thời điểm bằng とき, cách diễn tả điều kiện dẫn đến kết quả bằng と, và cách dùng が/を với chủ thể và địa điểm chuyển động.

1. Động từ thể thông thường + とき
Ngữ pháp 1 とき dùng để nói lúc hoặc khi một việc xảy ra.
Cấu trúc: V thể thông thường + とき
Bảng chia:
Thể động từ	Cấu trúc	Ví dụ
Hiện tại khẳng định	Vる + とき	行くとき
Hiện tại phủ định	Vない + とき	行かないとき
Quá khứ khẳng định	Vた + とき	行ったとき
Quá khứ phủ định	Vなかった + とき	行かなかったとき
Ví dụ:
日本へ行くとき、カメラを買いました。	Khi chuẩn bị đi Nhật, tôi đã mua máy ảnh.
日本へ行ったとき、カメラを買いました。	Khi sang Nhật, tôi đã mua máy ảnh.
寝るとき、電気を消します。	Khi đi ngủ, tôi tắt đèn.
Phân biệt:
Vるとき	Trước hoặc trong lúc chuẩn bị thực hiện hành động
Vたとき	Sau khi hành động đã hoàn thành

2. Tính từ đuôi い + とき
Ngữ pháp 2 Dùng để nói khi ở trong trạng thái đặc điểm của tính từ い.
Cấu trúc: Aい + とき
Bảng chia:
Dạng	Cấu trúc	Ví dụ
Khẳng định	Aい + とき	忙しいとき
Phủ định	Aくない + とき	忙しくないとき
Quá khứ	Aかった + とき	忙しかったとき
Quá khứ phủ định	Aくなかった + とき	忙しくなかったとき
Ví dụ:
忙しいとき、昼ご飯を食べません。	Khi bận, tôi không ăn trưa.
暑いとき、エアコンをつけます。	Khi nóng, tôi bật điều hòa.
若かったとき、よく旅行しました。	Khi còn trẻ, tôi thường đi du lịch.

3. Tính từ đuôi な + とき
Ngữ pháp 3 Dùng để nói khi ở trong trạng thái của tính từ な.
Cấu trúc: Aな + とき
Bảng chia:
Dạng	Cấu trúc	Ví dụ
Khẳng định	Aな + とき	暇なとき
Phủ định	Aな + ではない + とき	暇ではないとき
Quá khứ	Aな + だった + とき	暇だったとき
Quá khứ phủ định	Aな + ではなかった + とき	暇ではなかったとき
Ví dụ:
暇なとき、映画を見ます。	Khi rảnh, tôi xem phim.
静かなとき、勉強します。	Khi yên tĩnh, tôi học bài.
元気なとき、よく運動します。	Khi khỏe mạnh, tôi thường tập thể dục.

4. Danh từ + の + とき
Ngữ pháp 4 Dùng để nói khi ở một giai đoạn hoặc trong trạng thái danh từ.
Cấu trúc: N + の + とき
Bảng chia:
Dạng	Cấu trúc	Ví dụ
Hiện tại	N + の + とき	子どものとき
Quá khứ	N + だった + とき	学生だったとき
Phủ định	N + ではない + とき	学生ではないとき
Quá khứ phủ định	N + ではなかった + とき	学生ではなかったとき
Ví dụ:
子どものとき、よく川で泳ぎました。	Khi còn nhỏ, tôi thường bơi ở sông.
学生のとき、日本語を勉強しました。	Khi còn là sinh viên, tôi đã học tiếng Nhật.
休みの日のとき、友達と出かけます。	Khi vào ngày nghỉ, tôi đi chơi với bạn.
Lưu ý: Câu trên có thể nói tự nhiên hơn bằng 休みの日は、友達と出かけます。

5. N が + V / A + とき
Ngữ pháp 5 が đánh dấu chủ ngữ trong mệnh đề có とき.
Cấu trúc: N が + V / tính từ + とき
Ví dụ:
妻が病気のとき、会社を休みます。	Khi vợ bị bệnh, tôi nghỉ làm.
子どもが寝ているとき、テレビを見ます。	Khi con đang ngủ, tôi xem tivi.
友達が来るとき、部屋を掃除します。	Khi bạn đến, tôi dọn phòng.
Lưu ý: Chủ ngữ của mệnh đề とき có thể khác với chủ ngữ của câu chính.

6. Vる + と
Ngữ pháp 6 Hễ một điều kiện xảy ra thì kết quả tự nhiên, tất yếu hoặc thường xuyên xuất hiện.
Cấu trúc: Vる + と + kết quả
Ví dụ:
このボタンを押すと、ドアが開きます。	Nhấn nút này thì cửa sẽ mở.
右へ曲がると、銀行があります。	Rẽ phải thì có ngân hàng.
春になると、桜が咲きます。	Khi mùa xuân đến, hoa anh đào nở.
この薬を飲むと、眠くなります。	Nếu uống thuốc này thì sẽ buồn ngủ.
Đặc điểm:
Thường dùng cho quy luật, hướng dẫn, cách sử dụng máy móc hoặc hiện tượng tự nhiên.
Vế sau thường không dùng cho lời mời, ý chí hoặc mệnh lệnh của người nói.

7. Phân biệt とき và と
Bảng phân biệt:
とき	と
Diễn tả thời điểm xảy ra hành động	Diễn tả điều kiện dẫn đến kết quả
Có thể dùng động từ, tính từ và danh từ	Trong bài 23 chủ yếu dùng Vる
Vế sau có thể là ý chí, yêu cầu hoặc lời mời	Vế sau thường là kết quả tự nhiên
Ví dụ とき:
日本へ行くとき、カメラを買います。	Khi chuẩn bị đi Nhật, tôi sẽ mua máy ảnh.
Ví dụ と:
春になると、暖かくなります。	Khi mùa xuân đến, trời trở nên ấm áp.

8. Bảng tổng hợp とき và と
STT	Ngữ pháp	Ý nghĩa
1	Vる + とき	Khi làm gì
2	Vない + とき	Khi không làm gì
3	Vた + とき	Khi đã làm gì
4	Vなかった + とき	Khi đã không làm gì
5	Aい + とき	Khi có đặc điểm nào đó
6	Aな + とき	Khi ở trạng thái nào đó
7	N + の + とき	Khi là hoặc vào thời điểm nào đó
8	N が + V / A + とき	Khi người hoặc sự vật thực hiện hành động hoặc có trạng thái
9	Vる + と	Hễ thì hoặc cứ thì

9. N が + Tính từ
Ngữ pháp 9 が đánh dấu chủ thể có đặc điểm hoặc trạng thái được miêu tả bằng tính từ.
Cấu trúc: N が + Aい／Aな
Ví dụ:
雨が強いです。	Mưa to.
風が強いです。	Gió mạnh.
道が狭いです。	Con đường hẹp.
景色がきれいです。	Phong cảnh đẹp.

10. N が + Động từ
Ngữ pháp 10 が đánh dấu chủ thể thực hiện hành động hoặc chủ thể của sự việc xảy ra.
Cấu trúc: N が + V
Ví dụ:
雨が降ります。	Trời mưa.
雪が降ります。	Tuyết rơi.
花が咲きます。	Hoa nở.
電気が消えます。	Đèn tắt.

11. Phân biệt は và が
Bảng phân biệt:
は	が
Đánh dấu chủ đề	Đánh dấu chủ ngữ
Nêu điều muốn nói về đối tượng	Nhấn mạnh hoặc xác định chủ thể của trạng thái hoặc hành động
Ví dụ:
雨は強いです。	Nói về mưa thì mưa to.
雨が強いです。	Mưa đang to.

12. N（địa điểm）を + động từ chuyển động
Ngữ pháp 12 を không chỉ đánh dấu tân ngữ trực tiếp mà còn có thể chỉ địa điểm hoặc không gian mà người/vật di chuyển qua, đi dọc theo hoặc rời khỏi.
Cấu trúc: N（địa điểm）を + động từ chuyển động
Các động từ thường gặp:
歩きます	Đi bộ
走ります	Chạy
散歩します	Đi dạo
渡ります	Băng qua
曲がります	Rẽ
通ります	Đi qua
出ます	Rời khỏi hoặc đi ra
Ví dụ:
公園を散歩します。	Đi dạo trong công viên.
道を歩きます。	Đi bộ trên đường.
橋を渡ります。	Băng qua cầu.
公園を走ります。	Chạy trong công viên.
交差点を右へ曲がります。	Rẽ phải tại ngã tư.
毎朝、この道を通ります。	Mỗi sáng tôi đi qua con đường này.
7時に家を出ます。	Tôi rời nhà lúc 7 giờ.

13. Phân biệt に・で・を với địa điểm
Bảng phân biệt:
Trợ từ	Cách dùng	Ví dụ
に	Đích đến hoặc nơi tồn tại	学校に行きます。
で	Nơi diễn ra hoạt động	公園で遊びます。
を	Không gian di chuyển qua hoặc nơi rời khỏi	公園を歩きます。
So sánh:
公園で歩きます。	Đi bộ trong công viên, nhấn mạnh công viên là nơi diễn ra hoạt động.
公園を歩きます。	Đi bộ qua hoặc dọc theo công viên, nhấn mạnh không gian di chuyển.
公園に行きます。	Đi đến công viên, nhấn mạnh công viên là đích đến.

14. Bảng tổng hợp bổ sung bài 23
STT	Cấu trúc	Ý nghĩa
1	N が A	N có đặc điểm hoặc trạng thái
2	N が V	N thực hiện hành động hoặc sự việc xảy ra
3	N（địa điểm）を V chuyển động	Di chuyển qua, dọc theo hoặc rời khỏi địa điểm`},d0={id:"24",level:"N5",category:"grammar",lessonNumber:24,title:"Giải thích ngữ pháp bài 24",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 24 giới thiệu cách diễn đạt hành động làm cho người khác, nhận sự giúp đỡ, cho hoặc nhận đồ vật, cũng như cách diễn tả điều có thể nhìn thấy, nghe thấy hoặc được hoàn thành.

1. Vてあげます - Làm gì đó cho người khác
Ngữ pháp 1 Dùng để nói ai đó làm một việc gì cho người khác.
Cấu trúc: N1 は N2 に Vてあげます
Cách dùng:
Người thực hiện hành động là chủ ngữ.
Người nhận sự giúp đỡ thường đi với に.
Người nói hoặc người được nhắc đến chủ động làm gì đó giúp người khác.
Ví dụ:
わたしは友達に日本語を教えてあげました。	Tôi đã dạy tiếng Nhật cho bạn.
わたしは妹に宿題を手伝ってあげます。	Tôi giúp em gái làm bài tập.
ミラーさんは山田さんに車を貸してあげました。	Anh Miller đã cho anh Yamada mượn xe.
Lưu ý: Không nên tùy tiện dùng てあげます với người có địa vị cao hơn vì có thể tạo cảm giác mình đang ban ơn cho họ.

2. Vてもらいます - Được ai đó làm gì cho mình
Ngữ pháp 2 Dùng để nói nhận được sự giúp đỡ hoặc nhờ ai đó làm một việc.
Cấu trúc: N1 は N2 に Vてもらいます
Cách dùng:
Chủ ngữ là người nhận sự giúp đỡ.
Người thực hiện hành động đi với に.
Nhấn mạnh người nói nhận lợi ích từ hành động đó.
Ví dụ:
わたしは友達に日本語を教えてもらいました。	Tôi được bạn dạy tiếng Nhật.
わたしは先生に作文を直してもらいました。	Tôi được giáo viên sửa bài văn.
母に料理を作ってもらいました。	Tôi được mẹ nấu ăn cho.
Bảng chia:
Thể	Cấu trúc
Khẳng định hiện tại	Vて + もらいます
Phủ định hiện tại	Vて + もらいません
Khẳng định quá khứ	Vて + もらいました
Phủ định quá khứ	Vて + もらいませんでした

3. Vてくれます - Ai đó làm gì cho mình
Ngữ pháp 3 Dùng để nói ai đó làm việc gì đó cho tôi hoặc người thuộc phía tôi.
Cấu trúc: N1 は（わたしに）Vてくれます
Cách dùng:
Người thực hiện hành động đi với は hoặc が.
Người nhận thường là người nói nên có thể lược bỏ わたしに.
Nhấn mạnh sự giúp đỡ mà người khác dành cho mình.
Ví dụ:
友達はわたしに本を貸してくれました。	Bạn đã cho tôi mượn sách.
兄はわたしに自転車を買ってくれました。	Anh trai đã mua xe đạp cho tôi.
先生は日本語を教えてくれました。	Giáo viên đã dạy tiếng Nhật cho tôi.

4. Phân biệt てあげます、てもらいます và てくれます
Bảng phân biệt:
Mẫu câu	Góc nhìn	Ý nghĩa
Vてあげます	Người cho	Tôi làm gì cho người khác
Vてもらいます	Người nhận	Tôi được ai đó làm gì cho
Vてくれます	Người cho	Ai đó làm gì cho tôi
Ví dụ cùng tình huống:
わたしは友達に本を貸してあげました。	Tôi cho bạn mượn sách.
わたしは友達に本を貸してもらいました。	Tôi được bạn cho mượn sách.
友達はわたしに本を貸してくれました。	Bạn đã cho tôi mượn sách.

5. N が Vてくれます
Ngữ pháp 4 Dùng が để nhấn mạnh người thực hiện hành động giúp đỡ.
Cấu trúc: N が Vてくれます
Ví dụ:
友達が手伝ってくれました。	Bạn đã giúp tôi.
母が弁当を作ってくれました。	Mẹ đã làm cơm hộp cho tôi.
田中さんが駅まで送ってくれました。	Anh Tanaka đã đưa tôi đến nhà ga.
So sánh は và が:
友達は手伝ってくれました。	Nói về bạn, người đó đã giúp tôi.
友達が手伝ってくれました。	Nhấn mạnh chính bạn đã giúp tôi.

6. Cho và nhận đồ vật
Ngữ pháp 5 Dùng để diễn đạt việc cho hoặc nhận đồ vật.
Cấu trúc cho:
N1 は N2 に N3 を あげます
Cấu trúc nhận:
N1 は N2 に／から N3 を もらいます
Bảng phân biệt:
Mẫu câu	Ý nghĩa
あげます	Cho hoặc tặng
もらいます	Nhận
くれます	Ai đó cho tôi hoặc người phía tôi
Ví dụ:
わたしは友達にプレゼントをあげました。	Tôi tặng quà cho bạn.
わたしは友達にプレゼントをもらいました。	Tôi nhận quà từ bạn.
友達はわたしにプレゼントをくれました。	Bạn tặng quà cho tôi.

7. N が見えます・聞こえます
Ngữ pháp 6 見えます và 聞こえます diễn tả việc một sự vật hoặc âm thanh tự lọt vào tầm mắt hoặc tai.
Cấu trúc: N が 見えます
Cấu trúc: N が 聞こえます
Ý nghĩa:
見えます	Có thể nhìn thấy, hiện ra trong tầm mắt
聞こえます	Có thể nghe thấy, âm thanh lọt tới tai
Ví dụ:
ここから山が見えます。	Từ đây có thể nhìn thấy núi.
窓から海が見えます。	Từ cửa sổ có thể nhìn thấy biển.
隣の部屋から音楽が聞こえます。	Có thể nghe thấy nhạc từ phòng bên cạnh.
外から子どもの声が聞こえます。	Có thể nghe thấy tiếng trẻ con từ bên ngoài.
Phân biệt:
見えます／聞こえます	Nhìn thấy hoặc nghe thấy một cách tự nhiên
見られます／聞けます	Có khả năng hoặc điều kiện để xem hoặc nghe
山が見えます。	Núi hiện ra trước mắt.
山の写真が見られます。	Có thể xem ảnh núi.

8. N ができます
Ngữ pháp 7 Dùng để nói có thể làm được hoặc công trình, sự vật đã được hoàn thành.
Cấu trúc: N が できます
Ví dụ:
駅の前に新しいスーパーができました。	Một siêu thị mới đã được xây xong trước nhà ga.
日本語ができます。	Tôi biết tiếng Nhật.
ここに新しい建物ができます。	Một tòa nhà mới sẽ được xây ở đây.

9. Bảng tổng hợp ngữ pháp bài 24
STT	Cấu trúc	Ý nghĩa
1	N1 は N2 に Vてあげます	Làm gì cho người khác
2	N1 は N2 に Vてもらいます	Được ai đó làm gì cho
3	N1 は Vてくれます	Ai đó làm gì cho tôi
4	N が Vてくれます	Nhấn mạnh ai đó làm gì cho tôi
5	N1 は N2 に N3 を あげます	Cho hoặc tặng
6	N1 は N2 に／から N3 を もらいます	Nhận
7	N が見えます	Nhìn thấy
8	N が聞こえます	Nghe thấy
9	N ができます	Có thể hoặc được hoàn thành`},m0={id:"25",level:"N5",category:"grammar",lessonNumber:25,title:"Giải thích ngữ pháp bài 25",audioUrl:"",exerciseSet:{sections:[]},content:`Bài 25 giới thiệu các mẫu điều kiện たら và ても, dùng để diễn tả điều kiện xảy ra hoặc tình huống dù điều kiện có thay đổi.

1. Vたら - Nếu hoặc khi
Ngữ pháp 1 Dùng thể た của động từ cộng với ら để nói nếu hoặc khi một hành động xảy ra thì hành động tiếp theo sẽ diễn ra.
Cấu trúc: Vた形 + ら
Bảng cách chia:
Thể từ điển	Thể た	Vたら
行く	行った	行ったら
飲む	飲んだ	飲んだら
食べる	食べた	食べたら
見る	見た	見たら
する	した	したら
来る	来た	来たら
Ví dụ:
雨が降ったら、出かけません。	Nếu trời mưa, tôi sẽ không ra ngoài.
家に帰ったら、電話してください。	Khi về đến nhà, hãy gọi điện nhé.
時間があったら、映画を見ます。	Nếu có thời gian, tôi sẽ xem phim.
Lưu ý: Vế sau có thể diễn đạt ý chí, yêu cầu, lời mời hoặc dự định.

2. Tính từ い + かったら
Ngữ pháp 2 Chuyển tính từ い sang dạng quá khứ rồi thêm ら để diễn tả điều kiện.
Cấu trúc: Aい → Aかったら
Bảng cách chia:
Tính từ	Dạng たら	Nghĩa
高い	高かったら	Nếu đắt hoặc cao
安い	安かったら	Nếu rẻ
暑い	暑かったら	Nếu nóng
忙しい	忙しかったら	Nếu bận
おいしい	おいしかったら	Nếu ngon
Ví dụ:
高かったら、買いません。	Nếu đắt thì tôi không mua.
暑かったら、窓を開けてください。	Nếu nóng thì hãy mở cửa sổ.
おいしかったら、もう一度食べたいです。	Nếu ngon thì tôi muốn ăn thêm lần nữa.

3. Tính từ な và danh từ + だったら
Ngữ pháp 3 Tính từ な và danh từ đều dùng だったら để diễn tả điều kiện.
Cấu trúc: Aな → Aだったら
Cấu trúc: N → Nだったら
Bảng cách chia:
Từ gốc	Dạng たら	Nghĩa
元気	元気だったら	Nếu khỏe
暇	暇だったら	Nếu rảnh
静か	静かだったら	Nếu yên tĩnh
学生	学生だったら	Nếu là học sinh
雨	雨だったら	Nếu trời mưa
Ví dụ:
暇だったら、遊びに来てください。	Nếu rảnh thì hãy đến chơi nhé.
元気だったら、一緒に旅行しましょう。	Nếu khỏe thì chúng ta cùng đi du lịch nhé.
日曜日だったら、行くことができます。	Nếu là Chủ nhật thì tôi có thể đi.

4. Vたら、どうしますか
Ngữ pháp 4 Dùng để hỏi người khác sẽ làm gì nếu một tình huống xảy ra.
Cấu trúc: Vたら、どうしますか
Ví dụ:
財布をなくしたら、どうしますか。	Nếu làm mất ví thì bạn sẽ làm gì?
パスポートをなくしたら、どうしますか。	Nếu làm mất hộ chiếu thì bạn sẽ làm gì?
道がわからなかったら、どうしますか。	Nếu không biết đường thì bạn sẽ làm gì?
Cách trả lời:
警察に連絡します。	Tôi sẽ liên lạc với cảnh sát.
駅員に聞きます。	Tôi sẽ hỏi nhân viên nhà ga.

5. Vても - Dù hoặc cho dù
Ngữ pháp 5 Dù có xảy ra hành động đó thì kết quả ở vế sau vẫn không thay đổi.
Cấu trúc: Vて形 + も
Bảng cách chia:
Động từ	Vて	Vても
行く	行って	行っても
飲む	飲んで	飲んでも
食べる	食べて	食べても
見る	見て	見ても
する	して	しても
来る	来て	来ても
Ví dụ:
雨が降っても、出かけます。	Dù trời mưa tôi vẫn ra ngoài.
忙しくても、毎日日本語を勉強します。	Dù bận tôi vẫn học tiếng Nhật mỗi ngày.
高くても、買いたいです。	Dù đắt tôi vẫn muốn mua.

6. Tính từ い + くても
Ngữ pháp 6 Dùng để diễn tả dù tính từ い ở mức nào thì kết quả vẫn không thay đổi.
Cấu trúc: Aい → Aくても
Bảng cách chia:
Tính từ	Dạng くても	Nghĩa
高い	高くても	Dù đắt
安い	安くても	Dù rẻ
暑い	暑くても	Dù nóng
忙しい	忙しくても	Dù bận
おいしい	おいしくても	Dù ngon
Ví dụ:
高くても、買います。	Dù đắt tôi vẫn mua.
忙しくても、行きます。	Dù bận tôi vẫn đi.

7. Tính từ な và danh từ + でも
Ngữ pháp 7 Dùng để nói dù ở trạng thái nào hoặc dù là danh từ nào thì kết quả vẫn không thay đổi.
Cấu trúc: Aな → Aでも
Cấu trúc: N → Nでも
Bảng cách chia:
Từ gốc	Dạng でも	Nghĩa
元気	元気でも	Dù khỏe
暇	暇でも	Dù rảnh
静か	静かでも	Dù yên tĩnh
雨	雨でも	Dù trời mưa
日曜日	日曜日でも	Dù là Chủ nhật
Ví dụ:
日曜日でも、働きます。	Dù là Chủ nhật tôi vẫn làm việc.
雨でも、出かけます。	Dù trời mưa tôi vẫn ra ngoài.
元気でも、無理をしないでください。	Dù khỏe cũng đừng cố quá sức.

8. もし - Nếu như
Ngữ pháp 8 もし dùng để nhấn mạnh giả định, nghĩa là nếu như hoặc giả sử.
Cấu trúc thường gặp: もし + câu điều kiện
Ví dụ:
もし時間があったら、旅行したいです。	Nếu có thời gian, tôi muốn đi du lịch.
もし雨が降ったら、家にいます。	Nếu trời mưa, tôi sẽ ở nhà.
もし宝くじに当たったら、世界を旅行したいです。	Nếu trúng xổ số, tôi muốn đi du lịch vòng quanh thế giới.
Lưu ý: もし thường đi với たら hoặc một biểu hiện điều kiện khác, nhưng không bắt buộc.

9. いくら～ても - Dù ... đến đâu
Ngữ pháp 9 Dùng để nói dù mức độ hoặc điều kiện đến đâu thì kết quả vẫn không thay đổi.
Cấu trúc: いくら + động từてても / tính từくても / tính từなでも / danh từでも
Ví dụ:
いくら考えても、わかりません。	Dù suy nghĩ bao nhiêu tôi cũng không hiểu.
いくら高くても、買いたいです。	Dù đắt đến đâu tôi vẫn muốn mua.
いくら忙しくても、毎日勉強します。	Dù bận đến đâu tôi vẫn học mỗi ngày.

10. Phân biệt たら và ても
Bảng phân biệt:
Tiêu chí	たら	ても
Ý nghĩa	Nếu hoặc khi	Dù hoặc cho dù
Chức năng	Đặt điều kiện để kết quả xảy ra	Nêu điều kiện nhưng kết quả không thay đổi
Ví dụ	雨が降ったら、行きません。	雨が降っても、行きます。
Dịch	Nếu mưa thì tôi không đi。	Dù mưa tôi vẫn đi.

11. Bảng tổng hợp ngữ pháp bài 25
STT	Cấu trúc	Ý nghĩa
1	Vたら	Nếu hoặc khi
2	Aい → Aかったら	Nếu hoặc khi tính từ い
3	Aな → Aだったら	Nếu hoặc khi tính từ な
4	N → Nだったら	Nếu hoặc khi là danh từ
5	Vたら、どうしますか	Nếu ... thì làm thế nào?
6	Vても	Dù có làm gì
7	Aい → Aくても	Dù tính từ い
8	Aな → Aでも	Dù tính từ な
9	N → Nでも	Dù là danh từ
10	もし	Nếu như hoặc giả sử
11	いくら～ても	Dù ... đến đâu`},wg=[qf,Of,Uf,Ff,Qf,Gf,Xf,Jf,Yf,Zf,n0,e0,t0,i0,a0,r0,l0,c0,o0,s0,h0,u0,g0,d0,m0],p0=wg.map(n=>({id:n.id,level:n.level,category:n.category,lessonNumber:n.lessonNumber,title:n.title,hasAudio:!1}));function f0(n){return wg.find(e=>e.lessonNumber===n)??null}function q(n,e={}){return{prompt:n,options:[],answerIndex:0,answer:"",acceptedAnswers:[],tokens:[],explanation:"",...e}}function Zt(n,e,t,i=""){return{kind:n,title:e,questions:t,passage:i}}const v0=`わたしの友達

はじめまして。わたしはグエンです。ベトナム人です。学生です。

わたしの友達はミラーさんです。ミラーさんはアメリカ人です。会社員です。

アンさんもわたしの友達です。アンさんはベトナム人です。学生です。

わたしたちは友達です。`,x0=[Zt("multipleChoice","Dạng 1 · Chọn đáp án đúng",[q("わたし（　）学生です。",{options:["の","は","も","か"],answerIndex:1,explanation:"は là trợ từ chỉ chủ đề của câu."}),q("ミラーさんは会社員です（　）。",{options:["は","の","か","も"],answerIndex:2,explanation:"か đứng cuối câu để tạo câu hỏi."}),q("わたしは先生（　）ありません。",{options:["じゃ","も","の","は"],explanation:"じゃありません là dạng phủ định lịch sự."}),q("アンさん（　）ベトナム人です。わたしもベトナム人です。",{options:["の","は","か","を"],answerIndex:1,explanation:"は giới thiệu chủ đề mới trong câu."}),q("わたしはIMC（　）社員です。",{options:["は","も","の","か"],answerIndex:2,explanation:"の nối hai danh từ, thể hiện quan hệ thuộc về."}),q("あなたは学生です（　）。",{options:["も","の","か","は"],answerIndex:2,explanation:"か đặt cuối câu hỏi xác nhận."}),q("わたし（　）ベトナム人です。アンさんもベトナム人です。",{options:["も","は","の","か"],answerIndex:1,explanation:"は giới thiệu chủ đề trước khi bổ sung thông tin về An."}),q("ミラーさんは医者（　）ありません。",{options:["では","も","の","か"],explanation:"ではありません là cách phủ định lịch sự, trang trọng hơn."})]),Zt("fillBlank","Dạng 2 · Điền từ thích hợp",[q("わたし（_____）フンです。",{answer:"は"}),q("わたしは学生（_____）。",{answer:"です"}),q("アンさん（_____）学生です。わたしも学生です。",{answer:"も",explanation:"も diễn đạt ý “cũng”."}),q("わたしは日本人（_____）ありません。",{answer:"じゃ",acceptedAnswers:["では"],explanation:"Có thể dùng じゃありません hoặc ではありません."}),q("ミラーさんは会社員です（_____）。",{answer:"か"}),q("わたしはABC会社（_____）社員です。",{answer:"の",explanation:"の nối tên công ty với danh từ 社員."})]),Zt("sentenceOrder","Dạng 3 · Sắp xếp câu",[q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"わたしは学生です",tokens:["学生","わたし","です","は"]}),q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"ミラーさんは会社員です",tokens:["会社員","ミラーさん","は","です"]}),q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"アンさんもベトナム人です",tokens:["も","アンさん","ベトナム人","です"]}),q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"わたしはIMCの社員です",tokens:["の","わたし","IMC","は","社員","です"]}),q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"あなたは学生ですか",tokens:["です","あなた","学生","は","か"]}),q("Sắp xếp các từ thành câu hoàn chỉnh.",{answer:"わたしは先生じゃありません",tokens:["じゃありません","先生","わたし","は"]})]),Zt("translation","Dạng 4 · Dịch câu Việt sang Nhật",[q("Tôi là người Việt Nam.",{answer:"わたしはベトナム人です。",acceptedAnswers:["私はベトナム人です。"]}),q("Tôi không phải là giáo viên.",{answer:"わたしは先生じゃありません。",acceptedAnswers:["私は先生じゃありません。","わたしは先生ではありません。","私は先生ではありません。"]}),q("Bạn có phải là sinh viên không?",{answer:"あなたは学生ですか。",acceptedAnswers:["あなたは学生ですか？"]}),q("An cũng là người Việt Nam.",{answer:"アンさんもベトナム人です。"}),q("Tôi là nhân viên công ty IMC.",{answer:"わたしはIMCの社員です。",acceptedAnswers:["私はIMCの社員です。"]})]),Zt("reading","Dạng 5 · Đọc hiểu",[q("グエンさんは何人ですか。",{options:["アメリカ人","ベトナム人","日本人"],answerIndex:1,explanation:"Đoạn văn nói グエンさんはベトナム人です。"}),q("グエンさんは学生ですか。",{options:["はい、学生です。","いいえ、学生じゃありません。","会社員です。"],explanation:"Đoạn văn giới thiệu グエンさん là 学生です。"}),q("ミラーさんは何人ですか。",{options:["ベトナム人","日本人","アメリカ人"],answerIndex:2,explanation:"Đoạn văn nói ミラーさんはアメリカ人です。"}),q("ミラーさんは学生ですか。",{options:["はい、学生です。","いいえ、会社員です。","ベトナム人です。"],answerIndex:1,explanation:"ミラーさんは会社員です。"}),q("アンさんも友達ですか。",{options:["はい、友達です。","いいえ、友達じゃありません。","わかりません。"],explanation:"Đoạn văn nói アンさんもわたしの友達です。"})],v0)],y0={id:"1",level:"N5",category:"exercises",lessonNumber:1,title:"Ngữ pháp bài 1 · Luyện tập tổng hợp",content:"",audioUrl:"",exerciseSet:{sections:x0}},Mg=[y0],N0=Mg.map(n=>({id:n.id,level:n.level,category:n.category,lessonNumber:n.lessonNumber,title:n.title,hasAudio:!1}));function k0(n){return Mg.find(e=>e.lessonNumber===n)??null}const b0=[{prompt:"ハンさんは どこの ひとですか。",options:["にほんじん","ベトナムじん","アメリカじん"],answerIndex:1,explanation:"Bài viết: 「ベトナムじんです」。"},{prompt:"へやは おおきいですか。",options:["はい、とても おおきいです","いいえ、あまり おおきくないです","わかりません"],answerIndex:1,explanation:"Bài viết: 「あまり おおきくないです」。"},{prompt:"つくえの うえに なにが ありますか。",options:["ほんと ノート","かばんと ペン","じしょと けしゴム"],answerIndex:0,explanation:"Bài viết: 「つくえの うえに ほんと ノートが あります」。"},{prompt:"あれは なんの ほんですか。",options:["えいごの ほん","にほんごの ほん","かんじの ほん"],answerIndex:2,explanation:"Bài viết: 「あれは かんじの ほんです」。"},{prompt:"じしょは あたらしいですか。",options:["はい、あたらしいです","いいえ、ふるいです","わかりません"],answerIndex:0,explanation:"Bài viết: 「その じしょは あたらしいです」。"},{prompt:"かばんの なかに なにが ありますか。",options:["ほんと ノート","ペンと けしゴム","つくえと いす"],answerIndex:1,explanation:"Bài viết: 「かばんの なかに ペンと けしゴムが あります」。"},{prompt:"タンさんは だれですか。",options:["せんせい","ハンさんの ともだち","ハンさんの おとうさん"],answerIndex:1,explanation:"Bài viết: 「わたしの ともだちです。なまえは タンさんです」。"},{prompt:"ハンさんの へやは どうですか。",options:["にぎやかです","きたないです","しずかです"],answerIndex:2,explanation:"Bài viết: 「わたしの へやは しずかです」。"}],T0={id:"2",level:"N5",category:"reading",lessonNumber:2,title:"私の部屋",content:`私はハンです。ベトナム人です。私は学生です。
これは私の部屋です。部屋はあまり大きくないです。でも、とてもきれいです。
これは机です。机の上に本とノートがあります。これは日本語の本です。それは英語の本です。あの本は何の本ですか。あれは漢字の本です。
これは私の辞書です。日本語の辞書です。その辞書は新しいです。これは誰のノートですか。それは私のノートです。
あそこに鞄があります。これは私の鞄です。鞄の中にペンと消しゴムがあります。ペンは新しいです。消しゴムは古いです。
あの人は誰ですか。あの人は私の友達です。名前はタンさんです。タンさんも学生です。これはタンさんの鞄です。
私の部屋は静かです。私はここで日本語を勉強します。`,audioUrl:"",reading:{paragraphs:[{ja:"{私|わたし}はハンです。ベトナム{人|じん}です。{私|わたし}は{学生|がくせい}です。",vi:"Tôi là Hân. Tôi là người Việt Nam. Tôi là sinh viên."},{ja:"これは{私|わたし}の{部屋|へや}です。{部屋|へや}はあまり{大|おお}きくないです。でも、とてもきれいです。",vi:"Đây là phòng của tôi. Phòng không lớn lắm. Nhưng rất sạch đẹp."},{ja:"これは{机|つくえ}です。{机|つくえ}の{上|うえ}に{本|ほん}とノートがあります。これは{日本語|にほんご}の{本|ほん}です。それは{英語|えいご}の{本|ほん}です。あの{本|ほん}は{何|なん}の{本|ほん}ですか。あれは{漢字|かんじ}の{本|ほん}です。",vi:"Đây là cái bàn. Trên bàn có sách và vở. Đây là sách tiếng Nhật. Đó là sách tiếng Anh. Quyển sách kia là sách gì vậy? Kia là sách Hán tự."},{ja:"これは{私|わたし}の{辞書|じしょ}です。{日本語|にほんご}の{辞書|じしょ}です。その{辞書|じしょ}は{新|あたら}しいです。これは{誰|だれ}のノートですか。それは{私|わたし}のノートです。",vi:"Đây là từ điển của tôi. Là từ điển tiếng Nhật. Cuốn từ điển đó mới. Đây là vở của ai vậy? Đó là vở của tôi."},{ja:"あそこに{鞄|かばん}があります。これは{私|わたし}の{鞄|かばん}です。{鞄|かばん}の{中|なか}にペンと{消|け}しゴムがあります。ペンは{新|あたら}しいです。{消|け}しゴムは{古|ふる}いです。",vi:"Ở đằng kia có cái cặp. Đây là cặp của tôi. Trong cặp có bút và cục tẩy. Bút thì mới. Cục tẩy thì cũ."},{ja:"あの{人|ひと}は{誰|だれ}ですか。あの{人|ひと}は{私|わたし}の{友達|ともだち}です。{名前|なまえ}はタンさんです。タンさんも{学生|がくせい}です。これはタンさんの{鞄|かばん}です。",vi:"Người kia là ai vậy? Người đó là bạn của tôi. Tên là Tân. Tân cũng là sinh viên. Đây là cặp của Tân."},{ja:"{私|わたし}の{部屋|へや}は{静|しず}かです。{私|わたし}はここで{日本語|にほんご}を{勉強|べんきょう}します。",vi:"Phòng của tôi yên tĩnh. Tôi học tiếng Nhật ở đây."}],vocab:[{word:"私",reading:"わたし",romaji:"watashi",level:"N5",pos:"TƯ",meanings:["tôi"]},{word:"学生",reading:"がくせい",romaji:"gakusei",level:"N5",pos:"HỌC SINH",meanings:["học sinh, sinh viên"]},{word:"ベトナム人",reading:"ベトナムじん",romaji:"betonamujin",level:"N5",meanings:["người Việt Nam"]},{word:"部屋",reading:"へや",romaji:"heya",level:"N5",meanings:["căn phòng"]},{word:"大きい",reading:"おおきい",romaji:"ookii",level:"N5",pos:"ĐẠI",meanings:["to, lớn"],forms:["大きく"]},{word:"きれい",reading:"きれい",romaji:"kirei",level:"N5",meanings:["đẹp, sạch sẽ"]},{word:"机",reading:"つくえ",romaji:"tsukue",level:"N5",pos:"KỶ",meanings:["cái bàn"]},{word:"上",reading:"うえ",romaji:"ue",level:"N5",pos:"THƯỢNG",meanings:["trên, phía trên"]},{word:"本",reading:"ほん",romaji:"hon",level:"N5",pos:"BẢN",meanings:["sách"]},{word:"日本語",reading:"にほんご",romaji:"nihongo",level:"N5",pos:"NHẬT BẢN NGỮ",meanings:["tiếng Nhật"]},{word:"英語",reading:"えいご",romaji:"eigo",level:"N5",pos:"ANH NGỮ",meanings:["tiếng Anh"]},{word:"何",reading:"なに / なん",romaji:"nani / nan",level:"N5",pos:"HÀ",meanings:["cái gì"]},{word:"漢字",reading:"かんじ",romaji:"kanji",level:"N5",pos:"HÁN TỰ",meanings:["chữ Hán"]},{word:"辞書",reading:"じしょ",romaji:"jisho",level:"N5",pos:"TỪ THƯ",meanings:["từ điển"]},{word:"新しい",reading:"あたらしい",romaji:"atarashii",level:"N5",pos:"TÂN",meanings:["mới"]},{word:"誰",reading:"だれ",romaji:"dare",level:"N5",pos:"THUỲ",meanings:["ai"]},{word:"鞄",reading:"かばん",romaji:"kaban",level:"N5",meanings:["cái cặp, túi xách"]},{word:"中",reading:"なか",romaji:"naka",level:"N5",pos:"TRUNG",meanings:["bên trong"]},{word:"消しゴム",reading:"けしゴム",romaji:"keshigomu",level:"N5",meanings:["cục tẩy"]},{word:"古い",reading:"ふるい",romaji:"furui",level:"N5",pos:"CỔ",meanings:["cũ"]},{word:"人",reading:"ひと",romaji:"hito",level:"N5",pos:"NHÂN",meanings:["người"]},{word:"友達",reading:"ともだち",romaji:"tomodachi",level:"N5",pos:"HỮU ĐẠT",meanings:["bạn bè"]},{word:"名前",reading:"なまえ",romaji:"namae",level:"N5",pos:"DANH TIỀN",meanings:["tên"]},{word:"静か",reading:"しずか",romaji:"shizuka",level:"N5",pos:"TĨNH",meanings:["yên tĩnh"]},{word:"勉強",reading:"べんきょう",romaji:"benkyou",level:"N5",pos:"MIỄN CƯỜNG",meanings:["học, việc học (勉強する: học)"]}]},exerciseSet:{sections:[{kind:"multipleChoice",title:"読解問題",passage:"",questions:b0.map((n,e)=>({id:`q${e+1}`,prompt:n.prompt,options:n.options,answerIndex:n.answerIndex,answer:n.options[n.answerIndex],acceptedAnswers:[n.options[n.answerIndex]],tokens:[],explanation:n.explanation}))}]}},Vg=[T0],Eg=Vg.map(n=>({id:n.id,level:n.level,category:n.category,lessonNumber:n.lessonNumber,title:n.title,hasAudio:!1}));function Bg(n){return Vg.find(e=>e.lessonNumber===n)??null}function j0(n,e){return{kind:"multipleChoice",title:n,passage:"",questions:e.map((t,i)=>({id:`q${i+1}`,prompt:t.prompt,options:t.options,answerIndex:t.answerIndex,answer:t.options[t.answerIndex],acceptedAnswers:[t.options[t.answerIndex]],tokens:[],explanation:t.explanation}))}}const C0={id:"1",level:"N5",category:"listening",lessonNumber:1,title:"カフェで",content:"",audioUrl:"",listening:{lines:[{speaker:"店員",ja:"いらっしゃいませ。{何|なに}にしますか。",vi:"Xin chào quý khách. Quý khách dùng gì ạ?"},{speaker:"客",ja:"コーヒーをください。",vi:"Cho tôi một cà phê."},{speaker:"店員",ja:"ホットですか、アイスですか。",vi:"Nóng hay đá ạ?"},{speaker:"客",ja:"アイスをおねがいします。",vi:"Cho tôi loại đá."},{speaker:"店員",ja:"300{円|えん}です。",vi:"300 yên ạ."},{speaker:"客",ja:"はい、どうぞ。",vi:"Vâng, của bạn đây."}]},exerciseSet:{sections:[j0("聞き取り問題",[{prompt:"おきゃくさんは なにを のみますか。",options:["ホットコーヒー","アイスコーヒー","こうちゃ"],answerIndex:1,explanation:"Khách nói 「アイスをおねがいします」."},{prompt:"コーヒーは いくらですか。",options:["200えん","300えん","400えん"],answerIndex:1,explanation:"Nhân viên nói 「300円です」."}])]}},S0={id:"2",level:"N5",category:"listening",lessonNumber:2,title:"Luyện nghe: 4 dạng câu hỏi",content:"",audioUrl:"",listening:{questions:[{id:"q1",type:"task",lines:[{speaker:"母",ja:"たろう、スーパーで{牛乳|ぎゅうにゅう}を{買|か}ってきて。",vi:"Tarou, ra siêu thị mua sữa về nhé."},{speaker:"太郎",ja:"はい。たまごも{買|か}いますか。",vi:"Vâng. Có mua trứng không ạ?"},{speaker:"母",ja:"たまごは{昨日|きのう}{買|か}ったから、いりません。パンを{買|か}ってください。",vi:"Trứng hôm qua mua rồi nên không cần. Hãy mua bánh mì."},{speaker:"太郎",ja:"わかりました。",vi:"Con hiểu rồi."}],question:"たろうさんは スーパーで なにを かいますか。",options:["ぎゅうにゅうと たまご","ぎゅうにゅうと パン","たまごと パン","パンだけ"],answerIndex:1,explanation:"Mẹ bảo mua sữa và bánh mì, trứng đã mua hôm qua nên không cần."},{id:"q2",type:"point",lines:[{speaker:"女",ja:"あした、なんじに あいますか。",vi:"Ngày mai mình gặp lúc mấy giờ?"},{speaker:"男",ja:"ええと、10{時|じ}は どうですか。",vi:"Ừm, 10 giờ thì sao?"},{speaker:"女",ja:"10{時|じ}は ちょっと…。11{時|じ}に しませんか。",vi:"10 giờ thì hơi... Hay là 11 giờ nhé?"},{speaker:"男",ja:"はい、11{時|じ}に{駅|えき}で あいましょう。",vi:"Vâng, 11 giờ gặp ở ga nhé."}],question:"ふたりは あした なんじに あいますか。",options:["10じ","11じ","12じ"],answerIndex:1,explanation:"Người nữ từ chối 10 giờ và đề nghị 11 giờ, người nam đồng ý."},{id:"q3",type:"utterance",situation:"Bạn muốn mượn bút của người ngồi bên cạnh. Bạn nói gì?",lines:[],options:["ペンを かしてください。","ペンを かりました。","ペンを かえします。"],answerIndex:0,explanation:"「かしてください」 là câu nhờ cho mượn."},{id:"q4",type:"response",lines:[{speaker:"男",ja:"すみません、おくれました。",vi:"Xin lỗi, tôi đến muộn."}],options:["だいじょうぶですよ。","どうぞ おさきに。","いただきます。"],answerIndex:0,explanation:"Người kia xin lỗi vì đến muộn, đáp lại tự nhiên là 「だいじょうぶですよ」."}]}},Lg=[C0,S0],Ps=Lg.map(n=>({id:n.id,level:n.level,category:n.category,lessonNumber:n.lessonNumber,title:n.title,hasAudio:!!n.audioUrl}));function w0(n){return Lg.find(e=>e.lessonNumber===n)??null}const M0=["N5","N4","N3","N2","N1"],V0={N5:Array.from({length:25},(n,e)=>e+1),N4:Array.from({length:25},(n,e)=>e+26)},Rs=[{category:"vocabulary",title:"Từ vựng"},{category:"grammar",title:"Ngữ pháp"},{category:"reading",title:"Bài đọc"},{category:"listening",title:"Bài nghe"},{category:"exercises",title:"Bài tập"}];function E0(){var x;const{level:n,category:e}=Yn(),t=bn(),{account:i}=xe(),a=M0.find(T=>T===n)??null,r=(x=Rs.find(T=>T.category===e))==null?void 0:x.category,[c,o]=p.useState([]),[s,h]=p.useState([]),[f,u]=p.useState(!0),[d,N]=p.useState("");if(p.useEffect(()=>{if(t.code!=="ja"||!a||!r)return;let T=!0;return u(!0),N(""),o([]),h([]),r==="vocabulary"?(o(xr(a)),u(!1),()=>{T=!1}):a!=="N5"?(u(!1),()=>{T=!1}):r==="exercises"?(h(N0),u(!1),()=>{T=!1}):r==="grammar"?(h(p0),u(!1),()=>{T=!1}):r==="reading"?(h(Eg),u(!1),()=>{T=!1}):r==="listening"?(h(Ps),u(!1),me.getJlptContentLessons(t.code).then(j=>{T&&h([...Ps,...j])}).catch(()=>{}),()=>{T=!1}):(me.getJlptContentLessons(t.code).then(j=>{T&&h(j)}).catch(j=>{T&&(o([]),h([]),N(j instanceof Error?j.message:"Không tải được danh sách bài học."))}).finally(()=>{T&&u(!1)}),()=>{T=!1})},[r,a,t.code]),t.code!=="ja")return l.jsx(en,{to:`/${t.code}/path`,replace:!0});if(!a)return l.jsx(en,{to:"/ja/path",replace:!0});if(!r)return l.jsx(en,{to:`/ja/path/jlpt/${a}`,replace:!0});const v=Rs.find(T=>T.category===r),y=new Map;for(const T of c)y.set(T.lessonNumber,(y.get(T.lessonNumber)??0)+1);const k=[...new Set([...V0[a]??[],...y.keys()])].sort((T,S)=>T-S),m=r==="vocabulary"?k.length>0:s.length>0,g=r==="listening"?`/ja/admin/jlpt-content?category=${r}&lesson=1`:null;return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-3",children:[l.jsxs(H,{to:`/ja/path/jlpt/${a}`,className:"font-bold text-[var(--acc)]",children:["← Lộ trình JLPT ",a]}),(i==null?void 0:i.role)==="ADMIN"&&g&&l.jsxs(H,{to:g,className:"font-bold text-[var(--acc)]",children:["Quản lý ",v==null?void 0:v.title.toLowerCase()]})]}),l.jsx(J,{title:`JLPT ${a} · ${v==null?void 0:v.title}`,sub:`Danh sách bài học ${v==null?void 0:v.title.toLowerCase()} riêng cho cấp độ ${a}.`}),d?l.jsx("p",{className:"rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]",role:"alert",children:d}):f?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải danh sách bài học..."}):m?r==="vocabulary"?l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:k.map(T=>{const S=y.get(T)??0;return l.jsxs(H,{to:`/ja/path/jlpt/${a}/lesson/${T}`,className:"flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:[l.jsxs("div",{children:[l.jsxs("b",{className:"text-base",children:["Bài ",T]}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:S===0?"Chưa có từ vựng":`${S} từ vựng`})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},T)})}):l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:s.map(T=>l.jsxs(H,{to:`/ja/path/jlpt/${a}/section/${r}/lesson/${T.id}`,className:"flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:[l.jsxs("div",{children:[l.jsxs("b",{className:"text-base",children:["Bài ",T.lessonNumber," · ",T.title]}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:v==null?void 0:v.title})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},T.id))}):l.jsxs("div",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:[l.jsx("p",{children:"Mục này chưa có bài học."}),(i==null?void 0:i.role)==="ADMIN"&&g&&l.jsx(H,{to:g,className:"mt-2 inline-block font-bold text-[var(--acc)]",children:"Tạo bài đầu tiên"})]})]})}function Ne(n,e){return`${n}:${e}`}function B0(n){return n.kind==="multipleChoice"||n.kind==="reading"?-1:n.kind==="sentenceOrder"?[]:""}function Ds(n){return n.normalize("NFKC").trim().replace(/\s+/g," ").replace(/[。．.!?？]+$/u,"").toLocaleLowerCase()}function L0(n,e,t){return n.kind==="multipleChoice"||n.kind==="reading"?t===e.answerIndex:n.kind==="sentenceOrder"?Array.isArray(t)?t.map(r=>e.tokens[r]??"").join("").replace(/\s/g,"")===e.answer.replace(/\s/g,""):!1:typeof t!="string"?!1:[e.answer,...e.acceptedAnswers].some(a=>Ds(t)===Ds(a))}function _s(n,e){return n.kind==="multipleChoice"||n.kind==="reading"?e.options[e.answerIndex]??"":e.answer}function Xa({exerciseSet:n,onFinish:e}){const t=n.sections,[i,a]=p.useState(0),[r,c]=p.useState(0),[o,s]=p.useState({}),[h,f]=p.useState(!1),u=t.flatMap((B,R)=>B.questions.map((K,O)=>({section:B,question:K,sectionIndex:R,questionIndex:O}))),d=u.length,N=u.filter(({sectionIndex:B,questionIndex:R})=>{var K;return(K=o[Ne(B,R)])==null?void 0:K.checked}).length,v=u.filter(({sectionIndex:B,questionIndex:R})=>{const K=o[Ne(B,R)];return(K==null?void 0:K.checked)&&K.correct}).length,y=t[i],k=y==null?void 0:y.questions[r];if(!y||!k||d===0)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Bài tập chưa có câu hỏi."});const m=Ne(i,r),g=o[m]??{value:B0(y),checked:!1,correct:!1},x=t.slice(0,i).reduce((B,R)=>B+R.questions.length,0),T=x+r+1,S=x+1,j=x+y.questions.length,w=B=>{s(R=>({...R,[m]:{value:B,checked:!1,correct:!1}}))},C=()=>{s(B=>({...B,[m]:{value:g.value,checked:!0,correct:L0(y,k,g.value)}}))},V=(B,R)=>{f(!1),a(B),c(R)},L=()=>{r>0?V(i,r-1):i>0&&V(i-1,t[i-1].questions.length-1)},W=()=>{if(r<y.questions.length-1){V(i,r+1);return}if(i<t.length-1){V(i+1,0);return}const B=u.find(({sectionIndex:R,questionIndex:K})=>{var O;return!((O=o[Ne(R,K)])!=null&&O.checked)});B?V(B.sectionIndex,B.questionIndex):(f(!0),e==null||e())},b=()=>{s({}),a(0),c(0),f(!1)};if(h){const B=u.filter(({sectionIndex:R,questionIndex:K})=>{const O=o[Ne(R,K)];return(O==null?void 0:O.checked)&&!O.correct});return l.jsxs("div",{className:"grid gap-5",children:[l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-center sm:p-7",children:[l.jsx("p",{className:"text-sm font-bold text-[var(--mut)]",children:"Hoàn thành bài tập"}),l.jsxs("p",{className:"mt-2 text-4xl font-extrabold text-[var(--acc)]",children:[v," / ",d]}),l.jsx("p",{className:"mt-2 text-sm text-[var(--mut)]",children:"Câu trả lời đúng"})]}),l.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:t.map((R,K)=>{const sn=R.questions.map((M,D)=>o[Ne(K,D)]).filter(M=>M==null?void 0:M.correct).length;return l.jsxs("div",{className:"rounded-xl border border-[var(--line)] bg-[var(--card)] p-3",children:[l.jsx("b",{children:R.title}),l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:[sn," / ",R.questions.length," câu đúng"]})]},K)})}),B.length>0&&l.jsxs("section",{className:"grid gap-3",children:[l.jsx("h2",{className:"text-lg font-bold",children:"Câu cần ôn lại"}),B.map(({section:R,question:K,sectionIndex:O,questionIndex:sn})=>l.jsxs("div",{className:"rounded-xl border border-[var(--bad)] bg-[var(--badbg)] p-4",children:[l.jsx("p",{className:"font-semibold",children:K.prompt}),l.jsxs("p",{className:"mt-2 text-sm",children:["Đáp án: ",l.jsx("b",{children:_s(R,K)})]}),K.explanation&&l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:K.explanation})]},Ne(O,sn)))]}),l.jsx("button",{type:"button",onClick:b,className:"min-h-12 cursor-pointer justify-self-start rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)]",children:"Làm lại bài"})]})}return l.jsxs("div",{className:"grid gap-5",children:[l.jsx("div",{className:"grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",children:t.map((B,R)=>{const K=B.questions.filter((O,sn)=>{var M;return(M=o[Ne(R,sn)])==null?void 0:M.checked}).length;return l.jsxs("button",{type:"button","aria-pressed":i===R,onClick:()=>V(R,0),className:`min-h-16 rounded-xl border px-3 py-2 text-left text-sm transition-colors motion-reduce:transition-none ${i===R?"border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]":"border-[var(--line)] bg-[var(--bg)] hover:border-[var(--acc)]"}`,children:[l.jsx("span",{className:"block font-bold",children:B.title}),l.jsxs("span",{className:i===R?"text-xs opacity-80":"text-xs text-[var(--mut)]",children:[K,"/",B.questions.length," câu"]})]},R)})}),l.jsxs("div",{children:[l.jsxs("div",{className:"mb-2 flex items-center justify-between gap-3 text-sm text-[var(--mut)]",children:[l.jsxs("span",{children:[y.title," · Câu ",r+1,"/",y.questions.length]}),l.jsxs("span",{children:[N,"/",d," đã làm"]})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",role:"progressbar","aria-label":"Tiến độ bài tập","aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":N,children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none",style:{width:`${Math.round(N/d*100)}%`}})})]}),y.kind==="reading"&&l.jsxs("details",{open:!0,className:"rounded-xl border border-sky-500 bg-sky-500/10 p-4",children:[l.jsx("summary",{className:"cursor-pointer font-bold",children:"Đoạn văn đọc hiểu"}),l.jsx("p",{className:"mt-3 whitespace-pre-wrap leading-7",children:y.passage})]}),l.jsxs("section",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-6",children:[l.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-2",children:[l.jsxs("span",{className:"rounded-full bg-[var(--card)] px-3 py-1 text-sm font-bold text-[var(--acc)]",children:["Câu ",T]}),l.jsxs("span",{className:"text-sm text-[var(--mut)]",children:[S,"–",j," / ",d]})]}),l.jsx("h2",{className:"whitespace-pre-wrap font-[var(--disp)] text-xl font-bold leading-relaxed sm:text-2xl",children:k.prompt}),(y.kind==="multipleChoice"||y.kind==="reading")&&l.jsx("div",{className:"mt-5 grid gap-2.5",children:k.options.map((B,R)=>{const K=g.value===R,O=g.checked&&R===k.answerIndex,sn=g.checked&&K&&!g.correct;return l.jsxs("button",{type:"button",disabled:g.checked,"aria-pressed":K,onClick:()=>w(R),className:`min-h-12 rounded-xl border px-4 py-3 text-left transition-colors motion-reduce:transition-none disabled:cursor-default ${O?"border-[var(--ok)] bg-[var(--okbg)]":sn?"border-[var(--bad)] bg-[var(--badbg)]":K?"border-[var(--acc)] bg-[var(--card)]":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"}`,children:[l.jsxs("span",{className:"mr-2 font-bold text-[var(--acc)]",children:[String.fromCharCode(65+R),"."]}),B]},R)})}),(y.kind==="fillBlank"||y.kind==="translation")&&l.jsxs("label",{className:"mt-5 grid gap-2 text-sm font-semibold",children:[y.kind==="translation"?"Câu trả lời bằng tiếng Nhật":"Điền đáp án",y.kind==="translation"?l.jsx("textarea",{rows:3,value:typeof g.value=="string"?g.value:"",disabled:g.checked,onChange:B=>w(B.target.value),className:"rounded-xl border border-[var(--line)] bg-[var(--card)] p-3 text-base font-normal"}):l.jsx("input",{value:typeof g.value=="string"?g.value:"",disabled:g.checked,onChange:B=>w(B.target.value),className:"min-h-12 rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 text-base font-normal"})]}),y.kind==="sentenceOrder"&&l.jsxs("div",{className:"mt-5 grid gap-4",children:[l.jsxs("div",{className:"min-h-14 rounded-xl border border-dashed border-[var(--line)] bg-[var(--card)] p-3",children:[l.jsx("span",{className:"mr-2 text-xs font-bold uppercase text-[var(--mut)]",children:"Câu của bạn"}),l.jsx("span",{className:"font-[var(--disp)] text-lg",children:Array.isArray(g.value)?g.value.map(B=>k.tokens[B]??"").join(""):""})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:k.tokens.map((B,R)=>{const K=Array.isArray(g.value)&&g.value.includes(R);return l.jsx("button",{type:"button",disabled:g.checked||K,onClick:()=>{const O=Array.isArray(g.value)?g.value:[];w([...O,R])},className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 font-[var(--disp)] text-lg disabled:opacity-40",children:B},R)})}),Array.isArray(g.value)&&g.value.length>0&&!g.checked&&l.jsx("button",{type:"button",onClick:()=>w([]),className:"justify-self-start text-sm font-bold text-[var(--acc)]",children:"Xóa và làm lại"})]}),g.checked&&l.jsxs("div",{className:`mt-5 rounded-xl p-4 ${g.correct?"bg-[var(--okbg)]":"bg-[var(--badbg)]"}`,role:"status",children:[l.jsx("b",{className:g.correct?"text-[var(--ok)]":"text-[var(--bad)]",children:g.correct?"Chính xác!":"Chưa đúng"}),!g.correct&&l.jsxs("p",{className:"mt-1",children:["Đáp án: ",l.jsx("b",{children:_s(y,k)})]}),k.explanation&&l.jsx("p",{className:"mt-1",children:k.explanation})]}),l.jsxs("div",{className:"mt-5 flex flex-wrap justify-between gap-3",children:[l.jsx("button",{type:"button",disabled:i===0&&r===0,onClick:L,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold disabled:cursor-default disabled:opacity-50",children:"Câu trước"}),g.checked?l.jsx("button",{type:"button",onClick:W,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)]",children:i===t.length-1&&r===y.questions.length-1?N===d?"Xem kết quả":"Tiếp tục câu chưa làm":"Câu tiếp theo"}):l.jsx("button",{type:"button",disabled:typeof g.value=="string"&&!g.value.trim()||typeof g.value=="number"&&g.value<0||Array.isArray(g.value)&&g.value.length!==k.tokens.length,onClick:C,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:cursor-default disabled:opacity-50",children:"Kiểm tra"})]})]})]})}const P0=new Set(["từ","tiếng nhật","nghĩa","hiragana","cách đọc","số lượng","số lần","dạng","cấu trúc","ví dụ","loại từ","mẫu câu","ý nghĩa","cách dùng","vị trí","trợ từ","chức năng","khoảng","thời gian","đơn vị","stt","từ tiếng nhật","từ chỉ vị trí"]),R0=["Ý nghĩa","Dùng để","Cấu trúc","Ví dụ","Lưu ý","Lưu ý quan trọng","Phân biệt","So sánh","Cách trả lời","Một số cách dùng của の"],D0=new RegExp(`^\\s*(${R0.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})\\s*[:：]\\s*(.*)$`,"i");function _0(n){const e=[],t=[];let i,a;for(const r of n.split(/\r?\n/)){const c=r.trim(),o=c.match(/^\d+[.)]\s+(.+)$/);if(o){i={title:o[1],subtitle:"",sections:[],body:[]},t.push(i),a=void 0;continue}if(!i){e.push(r);continue}const s=c.match(/^Ngữ pháp\s+\d+\s*(.*)$/i);if(s){i.subtitle=s[1];continue}const h=c.match(D0);h?(a={label:h[1],lines:h[2]?[h[2]]:[]},i.sections.push(a)):a?a.lines.push(r):i.body.push(r)}return{intro:e,blocks:t}}function As({lines:n,examples:e=!1}){const t=n.filter(a=>a.trim());if(t.length===0)return null;const i=[];for(let a=0;a<t.length;){const r=t[a].trim().split(/\t+/).map(c=>c.trim());if(r.length>=2){const c=[r];let o=a+1;for(;o<t.length;){const s=t[o].trim().split(/\t+/).map(h=>h.trim());if(s.length!==r.length)break;c.push(s),o+=1}if(c.length>=2){i.push({type:"table",key:a,rows:c}),a=o;continue}}i.push({type:"line",key:a,line:t[a]}),a+=1}return l.jsx("div",{className:"grid gap-2",children:i.map(a=>{if(a.type==="table"){const f=a.rows[0].every(d=>P0.has(d.toLocaleLowerCase())),u=f?a.rows.slice(1):a.rows;return l.jsx("div",{className:"overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)]",children:l.jsxs("table",{className:"w-full border-collapse text-left text-sm",children:[f&&l.jsx("thead",{className:"bg-[var(--line)]/60 text-[var(--ink)]",children:l.jsx("tr",{children:a.rows[0].map((d,N)=>l.jsx("th",{scope:"col",className:"border-b border-[var(--line)] px-3 py-2 font-bold sm:px-4",children:d},N))})}),l.jsx("tbody",{children:u.map((d,N)=>l.jsx("tr",{className:"odd:bg-[var(--bg)]/50",children:d.map((v,y)=>y===0&&!f?l.jsx("th",{scope:"row",className:"border-b border-r border-[var(--line)] px-3 py-2 font-semibold sm:px-4",children:v},y):l.jsx("td",{className:"border-b border-r border-[var(--line)] px-3 py-2 last:border-r-0 sm:px-4",children:v},y))},N))})]})},a.key)}const{line:r}=a,c=r.trim().replace(/^[-•]\s*/,""),o=c.split(/\t+|\s{2,}/,2),s=o.length===2,h=/^[-•]\s*/.test(r.trim());return s&&e?l.jsxs("div",{className:"grid gap-1 rounded-xl bg-[var(--card)]/70 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4",children:[l.jsx("span",{className:"font-semibold",children:o[0]}),l.jsx("span",{className:"text-[var(--mut)]",children:o[1]})]},a.key):h?l.jsxs("div",{className:"flex gap-2",children:[l.jsx("span",{className:"text-[var(--acc)]","aria-hidden":"true",children:"•"}),l.jsx("span",{children:c})]},a.key):l.jsx("p",{className:"whitespace-pre-wrap",children:r},a.key)})})}function A0(n){return/cấu trúc/i.test(n)?"border-[var(--acc)] bg-[var(--acc)]/10":/ví dụ/i.test(n)?"border-[var(--ok)] bg-[var(--okbg)]":/lưu ý/i.test(n)?"border-amber-500 bg-amber-500/10":/phân biệt|so sánh/i.test(n)?"border-violet-500 bg-violet-500/10":"border-sky-500 bg-sky-500/10"}function $0({content:n}){const{intro:e,blocks:t}=_0(n);return t.length===0?l.jsx("div",{className:"whitespace-pre-wrap",children:n}):l.jsxs("div",{className:"grid gap-5",children:[e.some(i=>i.trim())&&l.jsx("div",{className:"whitespace-pre-wrap text-[var(--mut)]",children:e.join(`
`)}),t.map((i,a)=>l.jsxs("section",{className:"overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]",children:[l.jsxs("header",{className:"flex items-start gap-3 border-b border-[var(--line)] bg-[var(--card)] px-4 py-4 sm:px-5",children:[l.jsx("span",{className:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--acc)] text-sm font-bold text-[var(--onacc)]",children:a+1}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h2",{className:"font-[var(--disp)] text-xl font-bold leading-snug",children:i.title}),i.subtitle&&l.jsx("span",{className:"mt-1 inline-block rounded-full bg-[var(--acc)]/10 px-2.5 py-0.5 text-xs font-bold text-[var(--acc)]",children:i.subtitle})]})]}),l.jsxs("div",{className:"grid gap-3 p-3 sm:p-4",children:[i.body.some(r=>r.trim())&&l.jsx("div",{className:"rounded-xl border border-[var(--line)] bg-[var(--card)] p-3",children:l.jsx(As,{lines:i.body})}),i.sections.map((r,c)=>l.jsxs("div",{className:`rounded-xl border-l-4 p-3 sm:p-4 ${A0(r.label)}`,children:[l.jsx("h3",{className:"mb-2 text-sm font-bold",children:r.label}),l.jsx(As,{lines:r.lines,examples:/ví dụ/i.test(r.label)})]},c))]})]},a))]})}function K0({lesson:n}){var r;const[e,t]=p.useState(!1),i=((r=n.exerciseSet)==null?void 0:r.sections)??[],a=i.some(c=>c.questions.length>0);return l.jsxs("div",{className:"grid gap-5",children:[n.audioUrl?l.jsx("audio",{controls:!0,preload:"none",src:n.audioUrl,className:"w-full",children:"Trình duyệt của bạn không hỗ trợ phát audio."}):l.jsxs("div",{className:"rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-4 text-sm",role:"status",children:[l.jsx("p",{className:"font-bold",children:"Audio chưa được thêm."}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:"Khi có file, thêm đường dẫn audio vào bài nghe để người học có thể bắt đầu."})]}),a?l.jsxs(l.Fragment,{children:[l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Nghe và trả lời các câu hỏi. Transcript sẽ mở sau khi hoàn thành."}),l.jsx(Xa,{exerciseSet:{sections:i},onFinish:()=>t(!0)})]}):l.jsxs("div",{className:"grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm",children:[l.jsx("p",{className:"text-[var(--mut)]",children:"Bài này chưa có câu hỏi nghe hiểu. Bạn có thể xem transcript để kiểm tra nội dung."}),!e&&l.jsx("button",{type:"button",onClick:()=>t(!0),className:"min-h-10 justify-self-start cursor-pointer rounded-lg border border-[var(--acc)] px-4 font-bold text-[var(--acc)] hover:bg-[var(--card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Xem transcript"})]}),e&&l.jsxs("section",{className:"rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5","aria-live":"polite",children:[l.jsx("h2",{className:"mb-3 text-lg font-bold",children:"Transcript"}),n.content?l.jsx("p",{className:"whitespace-pre-wrap leading-7",children:n.content}):l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Transcript chưa được thêm."})]})]})}function H0(n){const e=[],t=/\{([^|{}]+)\|([^{}]+)\}/g;let i=0,a;for(;a=t.exec(n);){for(const r of n.slice(i,a.index))e.push({text:r});e.push({text:a[1],ruby:a[2]}),i=a.index+a[0].length}for(const r of n.slice(i))e.push({text:r});return e}function I0(n,e,t){const i=H0(n),a=[];let r=0;for(;r<i.length;){let c=null,o="";for(let s=r;s<i.length&&o.length<t;s++){o+=i[s].text;const h=e.get(o);h&&(c={end:s+1,surface:o,vocab:h})}c?(a.push({units:i.slice(r,c.end),surface:c.surface,vocab:c.vocab}),r=c.end):(a.push({units:[i[r]],surface:i[r].text}),r+=1)}return a}const W0=[{id:"original",label:"Bản gốc"},{id:"translation",label:"Bản dịch"},{id:"bilingual",label:"Song ngữ"}];function z0({reading:n}){const[e,t]=p.useState("original"),[i,a]=p.useState(!0),[r,c]=p.useState(!0),[o,s]=p.useState(null),{forms:h,maxLen:f}=p.useMemo(()=>{const y=new Map;for(const k of n.vocab){y.set(k.word,k);for(const m of k.forms??[])y.set(m,k)}return{forms:y,maxLen:Math.max(1,...[...y.keys()].map(k=>k.length))}},[n.vocab]),u=p.useMemo(()=>n.paragraphs.map(y=>({...y,tokens:I0(y.ja,h,f)})),[n.paragraphs,h,f]);p.useEffect(()=>{const y=k=>{k.target.closest("[data-word]")||s(null)};return document.addEventListener("pointerdown",y),()=>document.removeEventListener("pointerdown",y)},[]);const d=(y,k,m)=>{const g=y.getBoundingClientRect(),x=g.bottom+240>window.innerHeight&&g.top>240;s({vocab:k,surface:m,x:Math.min(Math.max(g.left,8),window.innerWidth-328),y:x?g.top-8:g.bottom+8,above:x})},N=y=>y.map((k,m)=>{const g=k.units.map((S,j)=>i&&S.ruby?l.jsxs("ruby",{children:[S.text,l.jsx("rt",{className:"text-[0.5em] font-normal text-[var(--mut)]",children:S.ruby})]},j):l.jsx("span",{children:S.text},j));if(!r||!k.vocab)return l.jsx("span",{children:g},m);const{vocab:x,surface:T}=k;return l.jsx("span",{"data-word":!0,tabIndex:0,className:"cursor-help underline decoration-[var(--acc)] decoration-1 underline-offset-4 hover:bg-[var(--bg)]",onMouseEnter:S=>d(S.currentTarget,x,T),onMouseLeave:()=>s(null),onFocus:S=>d(S.currentTarget,x,T),onBlur:()=>s(null),onClick:S=>d(S.currentTarget,x,T),children:g},m)}),v=y=>`rounded-lg px-3 py-1.5 text-sm font-bold transition-colors ${y?"bg-[var(--acc)] text-white":"text-[var(--mut)] hover:text-[var(--acc)]"}`;return l.jsxs("div",{className:"grid gap-4",children:[l.jsx("div",{role:"tablist",className:"flex gap-5 border-b border-[var(--line)]",children:W0.map(({id:y,label:k})=>l.jsx("button",{role:"tab","aria-selected":e===y,onClick:()=>t(y),className:`-mb-px border-b-2 pb-2 font-bold ${e===y?"border-[var(--acc)] text-[var(--acc)]":"border-transparent text-[var(--mut)]"}`,children:k},y))}),e!=="translation"&&l.jsxs("div",{className:"inline-flex w-fit gap-1 rounded-xl border border-[var(--line)] p-1",children:[l.jsx("button",{className:v(i),"aria-pressed":i,onClick:()=>a(y=>!y),children:"ふ Furigana"}),l.jsx("button",{className:v(r),"aria-pressed":r,onClick:()=>c(y=>!y),children:"辞 Từ điển"})]}),l.jsx("div",{className:"grid gap-4 text-lg leading-[2.6]",children:u.map((y,k)=>l.jsxs("div",{children:[e!=="translation"&&l.jsx("p",{children:N(y.tokens)}),e!=="original"&&l.jsx("p",{className:e==="bilingual"?"text-base leading-7 text-[var(--mut)]":"",children:y.vi||"(Chưa có bản dịch)"})]},k))}),o&&l.jsxs("div",{role:"tooltip",className:"pointer-events-none fixed z-50 w-80 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-xl",style:{left:o.x,top:o.y,transform:o.above?"translateY(-100%)":void 0},children:[l.jsxs("div",{className:"flex items-start justify-between gap-3",children:[l.jsx("b",{className:"text-2xl",children:o.vocab.word}),o.vocab.level&&l.jsx("span",{className:"rounded-lg bg-[var(--bg)] px-2 py-1 text-sm font-bold text-[var(--acc)]",children:o.vocab.level})]}),l.jsx("p",{className:"text-[var(--mut)]",children:o.vocab.reading}),o.vocab.romaji&&l.jsx("p",{className:"text-sm italic text-[var(--mut)]",children:o.vocab.romaji}),o.surface!==o.vocab.word&&l.jsxs("p",{className:"mt-1 text-sm text-[var(--mut)]",children:["Dạng trong bài: ",o.surface]}),o.vocab.pos&&l.jsx("p",{className:"mt-2 text-sm font-bold uppercase text-[var(--acc)]",children:o.vocab.pos}),l.jsx("ul",{className:"mt-2 grid gap-1 border-t border-[var(--line)] pt-2 text-sm leading-6",children:o.vocab.meanings.map(y=>l.jsxs("li",{children:["· ",y]},y))})]})]})}const Pg=["は","が","を","に","で","と","の","も","へ"],q0=new Set(Pg),O0=["これ","それ","あれ","ここ","そこ","あそこ","どこ","だれ","さん"],U0=new Set(["。","！","？"]);function co(n){const e=[],t=/\{([^|{}]+)\|([^{}]+)\}/g;let i=0,a;for(;a=t.exec(n);){for(const r of n.slice(i,a.index))e.push({text:r});e.push({text:a[1],ruby:a[2]}),i=a.index+a[0].length}for(const r of n.slice(i))e.push({text:r});return e}const F0=n=>n.ruby!==void 0||/[\u4e00-\u9fff\u30a0-\u30ff]/.test(n.text);function Q0(n){const e=[];let t=[];return n.forEach((i,a)=>{t.push(i);const r=a===n.length-1,c=n[a-1],o=n.slice(0,a).map(h=>h.text).join("");!r&&!i.ruby&&q0.has(i.text)&&!!c&&(F0(c)||O0.some(h=>o.endsWith(h)))?(e.push({units:t,particle:i.text}),t=[]):!r&&i.text==="、"&&(e.push({units:t}),t=[])}),t.length&&e.push({units:t}),e}function G0(n){const e=[];let t=[];for(const i of n)U0.has(i.text)?(t.length&&e.push(t),t=[]):t.push(i);return t.length&&e.push(t),e}function X0(n){return n!=="N5"?[]:Eg.flatMap(e=>{const t=Bg(e.lessonNumber);return t!=null&&t.reading?t.reading.paragraphs.flatMap((i,a)=>G0(co(i.ja)).map((r,c)=>({id:`${n}-r${e.lessonNumber}-${a}-${c}`,lessonNumber:e.lessonNumber,chunks:Q0(r),plain:r.map(o=>o.text).join(""),hint:i.vi}))):[]})}const J0=n=>n.chunks.length>=3&&n.chunks.length<=7,Y0=n=>n.chunks.some(e=>e.particle);function oo(n,e,t){const i=[...n],a=[];for(;a.length<t&&i.length;){const r=i.map(s=>1+(e[s.id]??0)*2);let c=Math.random()*r.reduce((s,h)=>s+h,0),o=0;for(;o<i.length-1&&(c-=r[o])>0;)o++;a.push(i.splice(o,1)[0])}return a}const Jn=()=>typeof window<"u"&&"speechSynthesis"in window&&typeof SpeechSynthesisUtterance<"u",sc="jlpt-voice",Z0=n=>n.lang.replace("_","-").toLowerCase().startsWith("ja"),$s=n=>(/natural|online/i.test(n.name)?2:0)+(/google|siri|premium|enhanced/i.test(n.name)?1:0);function Rg(){return Jn()?window.speechSynthesis.getVoices().filter(Z0).sort((n,e)=>$s(e)-$s(n)):[]}function Dg(){try{return localStorage.getItem(sc)??""}catch{return""}}function nv(n){try{n?localStorage.setItem(sc,n):localStorage.removeItem(sc)}catch{}}function _g(n){const e=Rg();return e.length?e.find(i=>i.name===Dg())??e[n%e.length]:void 0}function fi(n,e=.9){if(!Jn())return;const t=window.speechSynthesis;t.cancel();const i=new SpeechSynthesisUtterance(n);i.lang="ja-JP",i.rate=e;const a=_g(0);a&&(i.voice=a),t.speak(i)}function ev(){Jn()&&window.speechSynthesis.cancel()}function Ag(n,e){if(!Jn())return e.onEnd(),()=>{};const t=window.speechSynthesis;t.cancel();let i=!1,a;const r=c=>{if(i)return;if(c>=n.length){e.onLine(null),e.onEnd();return}const o=n[c],s=new SpeechSynthesisUtterance(o.text);s.lang="ja-JP",s.rate=e.rate,s.pitch=o.speaker%2===0?1:1.35;const h=_g(o.speaker);h&&(s.voice=h),s.onstart=()=>e.onLine(c),s.onend=()=>{a=window.setTimeout(()=>r(c+1),350)},s.onerror=()=>{i||(e.onLine(null),e.onEnd())},t.speak(s)};return r(0),()=>{i=!0,window.clearTimeout(a),t.cancel(),e.onLine(null)}}function Ze({units:n}){return l.jsx(l.Fragment,{children:n.map((e,t)=>e.ruby?l.jsxs("ruby",{children:[e.text,l.jsx("rt",{className:"text-[0.5em] font-normal text-[var(--mut)]",children:e.ruby})]},t):l.jsx("span",{children:e.text},t))})}function so(){const[n,e]=p.useState([]),[t,i]=p.useState(Dg());return p.useEffect(()=>{if(!Jn())return;const a=()=>e(Rg());return a(),window.speechSynthesis.addEventListener("voiceschanged",a),()=>window.speechSynthesis.removeEventListener("voiceschanged",a)},[]),Jn()?n.length===0?l.jsx("p",{className:"text-xs text-[var(--mut)]",children:"Máy này chưa có giọng đọc tiếng Nhật nên chưa phát được âm thanh."}):l.jsxs("label",{className:"grid gap-1 text-sm",children:[l.jsx("span",{className:"font-bold",children:"Giọng đọc"}),l.jsxs("select",{value:t,onChange:a=>{i(a.target.value),nv(a.target.value),fi("こんにちは。わたしは にほんごを べんきょうしています。")},className:"rounded-xl border border-[var(--line)] bg-[var(--card)] p-2",children:[l.jsx("option",{value:"",children:"Tự động"}),n.map(a=>l.jsx("option",{value:a.name,children:a.name},a.name))]})]}):null}const tv=[.75,1,1.25],iv=n=>n.replace(/\{([^|{}]+)\|[^{}]+\}/g,"$1");function av({lesson:n}){var x,T,S;const e=((x=n.listening)==null?void 0:x.lines)??[],t=n.audioUrl,[i,a]=p.useState(1),[r,c]=p.useState(!1),[o,s]=p.useState(!1),[h,f]=p.useState(!1),[u,d]=p.useState(null),N=p.useRef(null),v=p.useRef(null),y=p.useMemo(()=>{const j=new Map;return e.map(w=>{const C=w.speaker??"";return j.has(C)||j.set(C,j.size),{text:iv(w.ja),speaker:j.get(C)??0}})},[e]);p.useEffect(()=>{v.current&&(v.current.playbackRate=i)},[i,t]),p.useEffect(()=>()=>{var j;return(j=N.current)==null?void 0:j.call(N)},[]);const k=()=>{var j;(j=N.current)==null||j.call(N),N.current=null,f(!1),d(null)},m=(j=0,w=!1)=>{k();const C=w?y.slice(j,j+1):y.slice(j);f(!0),N.current=Ag(C,{rate:.9*i,onLine:V=>d(V===null?null:j+V),onEnd:()=>{f(!1),d(null)}})},g=j=>`rounded-full border px-3 py-1 text-sm font-bold transition-colors ${j?"border-[var(--acc)] bg-[var(--acc)] text-white":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"}`;return e.length===0&&!t?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Bài nghe này chưa có nội dung."}):l.jsxs("div",{className:"grid gap-5",children:[l.jsxs("section",{className:"grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4",children:[t?l.jsx("audio",{ref:v,controls:!0,preload:"metadata",src:t,className:"w-full",children:"Trình duyệt của bạn không hỗ trợ phát audio."}):Jn()?l.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[h?l.jsx("button",{type:"button",onClick:k,className:"rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white",children:"⏹ Dừng"}):l.jsx("button",{type:"button",onClick:()=>m(0),className:"rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white",children:"▶ Nghe cả bài"}),!t&&l.jsx(so,{}),l.jsx("span",{className:"text-xs text-[var(--mut)]",children:"Giọng đọc tự động của trình duyệt"})]}):l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Trình duyệt này không hỗ trợ đọc giọng nói và bài chưa có file âm thanh."}),l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[l.jsx("span",{className:"text-sm font-bold",children:"Tốc độ"}),tv.map(j=>l.jsxs("button",{type:"button","aria-pressed":i===j,onClick:()=>a(j),className:g(i===j),children:[j,"x"]},j))]})]}),l.jsxs("div",{className:"flex flex-wrap gap-2",children:[l.jsx("button",{type:"button","aria-pressed":r,onClick:()=>c(j=>!j),className:g(r),children:r?"Ẩn lời thoại":"Hiện lời thoại"}),r&&l.jsx("button",{type:"button","aria-pressed":o,onClick:()=>s(j=>!j),className:g(o),children:"Bản dịch"})]}),r?l.jsx("ul",{className:"grid gap-3",children:e.map((j,w)=>l.jsx("li",{className:`rounded-xl border p-3 transition-colors ${u===w?"border-[var(--acc)] bg-[var(--bg)]":"border-[var(--line)]"}`,children:l.jsxs("div",{className:"flex items-start justify-between gap-3",children:[l.jsxs("div",{children:[j.speaker&&l.jsx("p",{className:"text-xs font-bold text-[var(--acc)]",children:j.speaker}),l.jsx("p",{className:"text-lg leading-[2.4]",children:l.jsx(Ze,{units:co(j.ja)})}),o&&j.vi&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:j.vi})]}),!t&&Jn()&&l.jsx("button",{type:"button",onClick:()=>m(w,!0),"aria-label":`Nghe câu ${w+1}`,className:"shrink-0 rounded-lg border border-[var(--line)] px-2 py-1 text-sm hover:border-[var(--acc)]",children:"🔊"})]})},w))}):l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:"Hãy nghe trước, làm câu hỏi bên dưới, rồi mới bật lời thoại để đối chiếu."}),(S=(T=n.exerciseSet)==null?void 0:T.sections)!=null&&S.length?l.jsx("div",{className:"border-t border-[var(--line)] pt-5",children:l.jsx(Xa,{exerciseSet:n.exerciseSet})}):null]})}const Ks={task:"課題理解 · Hiểu nhiệm vụ",point:"ポイント理解 · Hiểu điểm quan trọng",utterance:"発話表現 · Diễn đạt bằng lời",response:"即時応答 · Trả lời nhanh"},rv=[.75,1,1.25],Xr=n=>n.replace(/\{([^|{}]+)\|[^{}]+\}/g,"$1");function lv({questions:n}){const[e,t]=p.useState(0),[i,a]=p.useState(null),[r,c]=p.useState([]),[o,s]=p.useState(!1),[h,f]=p.useState(1),[u,d]=p.useState(!1),N=p.useRef(null),v=n[e],y=p.useMemo(()=>{if(!v)return[];const C=new Map,V=b=>{const B=b??"";return C.has(B)||C.set(B,C.size),C.get(B)??0},L=v.lines.map(b=>({text:Xr(b.ja),speaker:V(b.speaker)})),W=v.question?[{text:Xr(v.question),speaker:V("__question")}]:[];return v.type==="task"||v.type==="point"?[...W,...L,...W]:L},[v]),k=()=>{var C;(C=N.current)==null||C.call(N),N.current=null,d(!1)};if(p.useEffect(()=>()=>{var C;return(C=N.current)==null?void 0:C.call(N)},[]),!v)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Bài nghe này chưa có câu hỏi."});const m=v.type==="utterance"||v.type==="response",g=()=>{k(),d(!0),N.current=Ag(y,{rate:.9*h,onLine:()=>{},onEnd:()=>d(!1)})},x=C=>{k(),fi(Xr(v.options[C]),.9*h)},T=C=>{i===null&&(k(),a(C),c(V=>[...V,C===v.answerIndex]))},S=()=>{if(k(),e+1>=n.length)return s(!0);t(C=>C+1),a(null)},j=()=>{k(),t(0),a(null),c([]),s(!1)},w=C=>`rounded-full border px-3 py-1 text-sm font-bold transition-colors ${C?"border-[var(--acc)] bg-[var(--acc)] text-white":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"}`;if(o){const C=r.filter(Boolean).length,V=n.map((L,W)=>({item:L,i:W})).filter(({i:L})=>!r[L]);return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center",children:[l.jsxs("p",{className:"text-3xl font-bold",children:[C,"/",n.length]}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:"câu đúng"})]}),V.length>0&&l.jsxs("section",{className:"grid gap-3",children:[l.jsx("b",{children:"Xem lại các câu sai"}),V.map(({item:L,i:W})=>l.jsxs("div",{className:"rounded-xl border border-[var(--line)] p-3 text-sm",children:[l.jsxs("p",{className:"font-bold",children:["Câu ",W+1," · ",Ks[L.type]]}),l.jsxs("p",{className:"mt-1",children:["Đáp án đúng: ",L.options[L.answerIndex]]}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:L.explanation})]},L.id))]}),l.jsx("button",{type:"button",onClick:j,className:"w-fit rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:"Làm lại"})]})}return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Câu ",e+1,"/",n.length," · ",Ks[v.type]]}),v.situation&&l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 font-bold",children:v.situation}),!Jn()&&l.jsx("p",{className:"text-sm text-[var(--bad)]",children:"Trình duyệt này không hỗ trợ đọc giọng nói nên không phát được âm thanh."}),l.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4",children:[y.length>0&&(u?l.jsx("button",{type:"button",onClick:k,className:"rounded-xl bg-[var(--acc)] px-6 py-3 font-bold text-white",children:"⏹ Dừng"}):l.jsx("button",{type:"button",onClick:g,className:"rounded-xl bg-[var(--acc)] px-6 py-3 font-bold text-white",children:"▶ Nghe"})),m&&l.jsx("span",{className:"text-sm text-[var(--mut)]",children:"Bấm 🔊 ở từng đáp án để nghe"}),l.jsx("div",{className:"ml-auto flex items-center gap-2",children:rv.map(C=>l.jsxs("button",{type:"button","aria-pressed":h===C,onClick:()=>f(C),className:w(h===C),children:[C,"x"]},C))})]}),l.jsx(so,{}),l.jsx("div",{className:"grid gap-3",children:v.options.map((C,V)=>{const L=i===null?"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]":V===v.answerIndex?"border-green-600 bg-green-50 text-green-800":V===i?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)] opacity-50";return l.jsxs("div",{className:"flex items-stretch gap-2",children:[m&&l.jsx("button",{type:"button",onClick:()=>x(V),"aria-label":`Nghe đáp án ${V+1}`,className:"rounded-2xl border-2 border-[var(--line)] bg-[var(--card)] px-4 hover:border-[var(--acc)]",children:"🔊"}),l.jsxs("button",{type:"button",disabled:i!==null,onClick:()=>T(V),className:`flex-1 rounded-2xl border-2 p-4 text-left font-bold transition-colors ${L}`,children:[l.jsxs("span",{className:"mr-2 text-[var(--acc)]",children:[V+1,"."]}),m&&i===null?"Chọn đáp án này":C]})]},V)})}),i!==null&&l.jsxs("section",{className:"grid gap-3 rounded-2xl border border-[var(--line)] p-4",children:[l.jsx("p",{className:"font-bold",children:i===v.answerIndex?"Chính xác!":`Chưa đúng. Đáp án: ${v.answerIndex+1}`}),v.lines.length>0&&l.jsx("ul",{className:"grid gap-2",children:v.lines.map((C,V)=>l.jsxs("li",{children:[C.speaker&&l.jsx("span",{className:"mr-2 text-xs font-bold text-[var(--acc)]",children:C.speaker}),l.jsx("span",{className:"text-lg leading-[2.4]",children:l.jsx(Ze,{units:co(C.ja)})}),C.vi&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:C.vi})]},V))}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:v.explanation}),l.jsx("button",{type:"button",onClick:S,className:"w-fit rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:e+1>=n.length?"Xem kết quả":"Câu tiếp"})]})]})}const cv=["N5","N4","N3","N2","N1"],ov=[{category:"grammar",title:"Ngữ pháp"},{category:"reading",title:"Bài đọc"},{category:"listening",title:"Bài nghe"},{category:"exercises",title:"Bài tập"}];function sv(){var x,T,S,j,w,C;const{level:n,category:e,lessonId:t}=Yn(),i=bn(),{account:a}=xe(),r=cv.find(V=>V===n)??null,c=ov.find(V=>V.category===e),o=t??"",s=/^[1-9]\d*$/,h=/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i,f=(c==null?void 0:c.category)==="listening"?s.test(o)||h.test(o):s.test(o),[u,d]=p.useState(null),[N,v]=p.useState(!0),[y,k]=p.useState("");if(p.useEffect(()=>{if(i.code!=="ja"||!r||!c||!f)return;let V=!0;if(v(!0),k(""),r!=="N5")return d(null),k(`Chưa có dữ liệu ${r} cho mục này.`),v(!1),()=>{V=!1};if(c.category==="exercises"){const L=k0(Number(o));return d(L),L||k("Không tìm thấy bài tập này."),v(!1),()=>{V=!1}}if(c.category==="grammar"){const L=f0(Number(o));return d(L),L||k("Không tìm thấy bài ngữ pháp này."),v(!1),()=>{V=!1}}if(c.category==="reading"){const L=Bg(Number(o));return d(L),L||k("Không tìm thấy bài đọc này."),v(!1),()=>{V=!1}}if(c.category==="listening"&&s.test(o)){const L=w0(Number(o));return d(L),L||k("Không tìm thấy bài nghe này."),v(!1),()=>{V=!1}}return me.getJlptContentLesson(i.code).then(L=>{if(V){if(L.level!==r||L.category!==c.category){d(null),k("Bài học không thuộc mục này.");return}d(L)}}).catch(L=>{V&&(d(null),k(L instanceof Error?L.message:"Không tải được bài học."))}).finally(()=>{V&&v(!1)}),()=>{V=!1}},[c,o,r,i.code,f]),i.code!=="ja")return l.jsx(en,{to:`/${i.code}/path`,replace:!0});if(!r)return l.jsx(en,{to:"/ja/path",replace:!0});if(!c||!f)return l.jsx(en,{to:`/ja/path/jlpt/${r}`,replace:!0});const m=`/ja/path/jlpt/${r}/section/${c.category}`,g=`/ja/admin/jlpt-content?category=${c.category}&lesson=${(u==null?void 0:u.lessonNumber)??1}`;return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-3",children:[l.jsxs(H,{to:m,className:"font-bold text-[var(--acc)]",children:["← Danh sách ",c.title.toLowerCase()]}),(a==null?void 0:a.role)==="ADMIN"&&c.category==="listening"&&l.jsx(H,{to:g,className:"font-bold text-[var(--acc)]",children:"Quản lý nội dung"})]}),y?l.jsx("p",{className:"rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]",role:"alert",children:y}):N||!u?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải bài học..."}):l.jsxs(l.Fragment,{children:[l.jsx(J,{title:`${r} · Bài ${u.lessonNumber}: ${u.title}`,sub:c.title}),u.audioUrl&&c.category!=="listening"&&l.jsx("audio",{controls:!0,preload:"none",src:u.audioUrl,className:"mb-5 w-full",children:"Trình duyệt của bạn không hỗ trợ phát audio."}),l.jsx("article",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 leading-7 sm:p-6",children:c.category==="grammar"?l.jsx($0,{content:u.content}):c.category==="listening"?(T=(x=u.listening)==null?void 0:x.questions)!=null&&T.length?l.jsx(lv,{questions:u.listening.questions}):u.listening?l.jsx(av,{lesson:u}):l.jsx(K0,{lesson:u}):c.category==="exercises"?(j=(S=u.exerciseSet)==null?void 0:S.sections)!=null&&j.length?l.jsxs("div",{className:"grid gap-5",children:[u.content&&l.jsx("p",{className:"whitespace-pre-wrap text-[var(--mut)]",children:u.content}),l.jsx(Xa,{exerciseSet:u.exerciseSet})]}):l.jsxs("div",{className:"grid gap-4",children:[u.content&&l.jsx("p",{className:"whitespace-pre-wrap text-[var(--mut)]",children:u.content}),l.jsxs("div",{className:"rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm",children:[l.jsx("p",{className:"font-bold",children:"Bài này chưa có câu hỏi tương tác."}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:"Nội dung phía trên chỉ là văn bản; chưa có dạng bài và đáp án để hiển thị."}),(a==null?void 0:a.role)==="ADMIN"?l.jsxs("p",{className:"mt-2 text-[var(--mut)]",children:["Thêm câu hỏi trong file dữ liệu bài tập JLPT ",r,"."]}):null]})]}):l.jsxs("div",{className:"grid gap-6",children:[c.category==="reading"&&u.reading?l.jsx(z0,{reading:u.reading}):l.jsx("div",{className:"whitespace-pre-wrap",children:u.content||"Bài học chưa có nội dung."}),c.category==="reading"&&((C=(w=u.exerciseSet)==null?void 0:w.sections)!=null&&C.length)?l.jsx("div",{className:"border-t border-[var(--line)] pt-5",children:l.jsx(Xa,{exerciseSet:u.exerciseSet})}):null]})})]})]})}function hv(){const n=bn(),{account:e,adminRequest:t}=xe(),[i,a]=b1(),r="listening",[c,o]=p.useState(()=>{const M=Number(i.get("lesson"));return Number.isSafeInteger(M)&&M>0?M:1}),[s,h]=p.useState([]),[f,u]=p.useState(null),[d,N]=p.useState(""),[v,y]=p.useState(""),[k,m]=p.useState(""),[g,x]=p.useState(""),[T,S]=p.useState(""),[j,w]=p.useState(!1),[C,V]=p.useState(null),[L,W]=p.useState(!1);p.useEffect(()=>{if((e==null?void 0:e.role)!=="ADMIN")return;let M=!0;return w(!0),x(""),t(`jlpt-content?category=${r}`).then(D=>{M&&h(D)}).catch(D=>{M&&(h([]),x(D instanceof Error?D.message:"Không tải được bài học."))}).finally(()=>{M&&w(!1)}),()=>{M=!1}},[e==null?void 0:e.role,t,r]);const b=()=>{u(null),N(""),y(""),m("")},B=async M=>{V(M.id),x(""),S("");try{const D=await t(`jlpt-content/${M.id}`);u(D.id),o(D.lessonNumber),N(D.title),y(D.content),m(D.audioUrl)}catch(D){x(D instanceof Error?D.message:"Không tải được bài cần chỉnh sửa.")}finally{V(null)}},R=async M=>{M.preventDefault(),W(!0),x(""),S("");const D=f!==null;try{const A=await t(f?`jlpt-content/${f}`:"jlpt-content",f?"PUT":"POST",{category:r,lessonNumber:c,title:d,content:v,audioUrl:r==="listening"?k:""}),Y={id:A.id,level:A.level,category:A.category,lessonNumber:A.lessonNumber,title:A.title,hasAudio:!!A.audioUrl};h(cn=>D?cn.map(We=>We.id===A.id?Y:We):[...cn,Y]),b(),S(D?"Đã cập nhật bài học.":"Đã thêm bài học.")}catch(A){x(A instanceof Error?A.message:"Không thể lưu bài học.")}finally{W(!1)}},K=async M=>{if(window.confirm(`Xóa bài ${M.lessonNumber}: ${M.title}?`)){x(""),S("");try{await t(`jlpt-content/${M.id}`,"DELETE"),h(D=>D.filter(A=>A.id!==M.id)),f===M.id&&b(),S("Đã xóa bài học.")}catch(D){x(D instanceof Error?D.message:"Không thể xóa bài học.")}}};if((e==null?void 0:e.role)!=="ADMIN")return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Quản trị bài nghe JLPT N5",sub:"Chỉ tài khoản ADMIN mới có thể quản lý bài nghe."}),l.jsx(H,{to:`/${n.code}/account`,className:"font-bold text-[var(--acc)]",children:"Đến trang tài khoản"})]});const O=[...new Set(s.map(M=>M.lessonNumber))].sort((M,D)=>M-D),sn=s.find(M=>M.lessonNumber===c);return l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Quản trị bài nghe JLPT N5",sub:"Tạo, chỉnh sửa hoặc xóa bài nghe."}),l.jsxs("div",{className:"mb-5 flex flex-wrap gap-3",children:[l.jsx(H,{to:"/ja/path/jlpt/N5",className:"font-bold text-[var(--acc)]",children:"Xem lộ trình N5"}),l.jsx(H,{to:"/ja/admin",className:"font-bold text-[var(--acc)]",children:"Quản lý bài học khác"})]}),l.jsxs("div",{className:"mb-5 flex flex-wrap items-end gap-3",children:[l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Số bài",l.jsx("input",{required:!0,type:"number",min:1,max:2147483647,value:c,disabled:L||C!==null,onChange:M=>{o(M.currentTarget.valueAsNumber||1),b()},className:"min-h-11 w-36 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"})]}),O.map(M=>l.jsxs("button",{type:"button","aria-pressed":c===M,disabled:L||C!==null,onClick:()=>{o(M),a({category:r,lesson:String(M)},{replace:!0}),b(),S("")},className:`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold disabled:cursor-default disabled:opacity-50 ${c===M?"border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"}`,children:["Bài ",M]},M))]}),g&&l.jsx("p",{className:"mb-4 rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]",role:"alert",children:g}),T&&l.jsx("p",{className:"mb-4 rounded-xl bg-[var(--okbg)] p-3 text-sm text-[var(--ok)]",role:"status",children:T}),l.jsxs("form",{onSubmit:R,className:"mb-6 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("h2",{className:"text-lg font-bold",children:f?"Chỉnh sửa bài nghe":`Thêm bài nghe ${c}`}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Tiêu đề bài học",l.jsx("input",{required:!0,maxLength:160,value:d,onChange:M=>N(M.target.value),className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"})]}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["URL audio (không bắt buộc)",l.jsx("input",{type:"url",maxLength:2048,value:k,onChange:M=>m(M.target.value),placeholder:"https://...",className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"})]}),l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Transcript / hướng dẫn",l.jsx("textarea",{required:!0,maxLength:2e4,rows:10,value:v,onChange:M=>y(M.target.value),className:"rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 leading-6"}),l.jsx("span",{className:"font-normal text-[var(--mut)]",children:"Tối đa 20.000 ký tự."})]}),l.jsxs("div",{className:"flex flex-wrap gap-3",children:[l.jsx("button",{type:"submit",disabled:L||j||c<1,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:opacity-50",children:L?"Đang lưu...":f?"Lưu thay đổi":"Thêm bài nghe"}),f&&l.jsx("button",{type:"button",onClick:b,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold",children:"Hủy chỉnh sửa"})]})]}),l.jsxs("section",{children:[l.jsxs("h2",{className:"mb-3 text-lg font-bold",children:["Bài nghe · Bài ",c]}),j?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Đang tải..."}):g?null:sn?l.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3",children:[l.jsxs("div",{className:"min-w-0",children:[l.jsx("b",{className:"block truncate",children:sn.title}),sn.hasAudio&&l.jsx("span",{className:"text-sm text-[var(--mut)]",children:"Đã có URL audio"})]}),l.jsxs("div",{className:"flex shrink-0 gap-2",children:[l.jsx("button",{type:"button",disabled:L||C!==null,onClick:()=>B(sn),className:"min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold hover:border-[var(--acc)] disabled:opacity-50",children:C===sn.id?"Đang tải...":"Sửa"}),l.jsx("button",{type:"button",disabled:L||C!==null,onClick:()=>K(sn),className:"min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold text-[var(--bad)] hover:border-[var(--bad)] disabled:opacity-50",children:"Xóa"})]})]}):l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:"Chưa có nội dung cho bài này."})]})]})}function uv({words:n,onSpeak:e,onExit:t}){const[i,a]=p.useState(0),[r,c]=p.useState(!1),[o,s]=p.useState(0),[h,f]=p.useState(0),[u,d]=p.useState(!1),N=n[i],v=k=>{s(m=>m+(k?1:0)),f(m=>m+(k?0:1)),i===n.length-1?d(!0):a(m=>m+1),c(!1)},y=()=>{a(0),c(!1),s(0),f(0),d(!1)};return u?l.jsxs("section",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-7","aria-live":"polite",children:[l.jsx("h3",{className:"text-xl font-bold",children:"Hoàn thành bộ flashcard!"}),l.jsxs("p",{className:"mt-3 text-[var(--mut)]",children:["Đã nhớ: ",o," · Cần ôn lại: ",h]}),l.jsxs("div",{className:"mt-5 flex flex-wrap gap-3",children:[l.jsx("button",{type:"button",onClick:y,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Ôn lại từ đầu"}),l.jsx("button",{type:"button",onClick:t,className:"min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Về danh sách từ"})]})]}):l.jsxs("section",{"aria-label":"Flashcard từ vựng",className:"grid gap-4",children:[l.jsxs("div",{className:"flex items-center justify-between gap-3 text-sm text-[var(--mut)]",children:[l.jsxs("span",{"aria-live":"polite",children:["Thẻ ",i+1," / ",n.length]}),l.jsxs("span",{children:["Đã nhớ ",o," · Ôn lại ",h]})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",role:"progressbar","aria-label":"Tiến độ flashcard","aria-valuemin":0,"aria-valuemax":n.length,"aria-valuenow":i+1,children:l.jsx("div",{className:"h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none",style:{width:`${Math.round((i+1)/n.length*100)}%`}})}),l.jsx("button",{type:"button","aria-pressed":r,"aria-label":r?"Ẩn đáp án":"Lật thẻ để xem đáp án",onClick:()=>c(k=>!k),className:"flex min-h-[300px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center shadow-sm transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:min-h-[360px] sm:p-8",children:r?l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"text-sm text-[var(--mut)]",children:N.reading}),l.jsx("span",{className:"text-2xl font-bold",children:N.meaning}),N.example&&l.jsx("span",{className:"mt-2 font-[var(--disp)] text-xl",children:N.example}),N.translation&&l.jsx("span",{className:"text-sm text-[var(--mut)]",children:N.translation})]}):l.jsxs(l.Fragment,{children:[l.jsx("span",{className:`max-w-full break-words font-[var(--disp)] font-extrabold leading-tight ${N.word.length>6?"text-4xl sm:text-6xl":"text-6xl sm:text-8xl"}`,children:N.word}),l.jsx("span",{className:"text-sm text-[var(--mut)]",children:"Chạm để lật thẻ"})]})}),l.jsx("div",{className:"flex flex-wrap justify-center gap-3",children:l.jsx("button",{type:"button",onClick:()=>e(N.word),"aria-label":`Nghe phát âm từ ${N.word}`,className:"min-h-10 cursor-pointer rounded-lg border border-[var(--acc)] px-4 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Nghe phát âm"})}),l.jsxs("div",{className:"flex gap-3",children:[l.jsx("button",{type:"button",disabled:!r,onClick:()=>v(!1),className:"min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50",children:"Chưa nhớ"}),l.jsx("button",{type:"button",disabled:!r,onClick:()=>v(!0),className:"min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50",children:"Đã nhớ"})]})]})}const gv=["N5","N4","N3","N2","N1"];function Jr(){const{level:n,lesson:e}=Yn(),t=bn(),i=gv.find(d=>d===n)??null,a=Number(e),r=Number.isSafeInteger(a)&&a>0&&a<=2147483647,c=i&&r?xr(i,a):[],[o,s]=p.useState(""),[h,f]=p.useState(!1);p.useEffect(()=>()=>{"speechSynthesis"in window&&window.speechSynthesis.cancel()},[]);const u=d=>{if(s(""),!("speechSynthesis"in window)){s("Trình duyệt này không hỗ trợ phát âm tự động.");return}const N=window.speechSynthesis,v=new SpeechSynthesisUtterance(d);v.lang="ja-JP",v.rate=.85;const y=N.getVoices().find(k=>k.lang.toLowerCase().startsWith("ja"));y?v.voice=y:s("Thiết bị chưa có voice tiếng Nhật; hãy cài thêm giọng Japanese nếu âm đọc không chính xác."),v.onerror=k=>{k.error!=="canceled"&&k.error!=="interrupted"&&s("Không phát được âm thanh. Hãy kiểm tra thiết bị có voice tiếng Nhật.")},N.cancel(),N.speak(v)};return t.code!=="ja"?l.jsx(en,{to:`/${t.code}/path`,replace:!0}):!i||!r?l.jsx(en,{to:"/ja/path",replace:!0}):l.jsxs(l.Fragment,{children:[l.jsxs(H,{to:`/ja/path/jlpt/${i}`,className:"mb-4 inline-block font-bold text-[var(--acc)]",children:["← Quay lại lộ trình ",i]}),l.jsx(J,{title:`JLPT ${i} · Bài ${a}`,sub:"Từ vựng trong bài học này."}),c.length===0?l.jsx("div",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:l.jsx("p",{children:"Bài này chưa có từ vựng trong dữ liệu của ứng dụng."})}):l.jsxs("section",{"aria-label":`Từ vựng ${i} bài ${a}`,className:"grid gap-3",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[l.jsxs("h2",{className:"text-lg font-bold",children:[i," · Bài ",a," · ",c.length," từ"]}),l.jsx("button",{type:"button","aria-pressed":h,onClick:()=>f(d=>!d),className:"min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:h?"Xem danh sách":"Luyện flashcard"})]}),o&&l.jsx("p",{className:"text-sm text-[var(--bad)]",role:"status",children:o}),h?l.jsx(uv,{words:c,onSpeak:u,onExit:()=>f(!1)},`${i}-${a}`):c.map((d,N)=>l.jsx("article",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:l.jsxs("div",{className:"flex items-start gap-3",children:[l.jsx("span",{className:"mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--bg)] text-sm font-bold text-[var(--mut)]",children:N+1}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-[var(--disp)] text-2xl font-bold",children:d.word}),d.reading&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:d.reading}),l.jsx("p",{className:"mt-2 font-semibold",children:d.meaning}),d.example&&l.jsx("p",{className:"mt-3 font-[var(--disp)] text-lg",children:d.example}),d.translation&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:d.translation})]}),l.jsx("button",{type:"button",onClick:()=>u(d.word),"aria-label":`Nghe phát âm từ ${d.word}`,className:"min-h-10 shrink-0 cursor-pointer rounded-lg border border-[var(--acc)] px-3 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Nghe"})]})},d.id))]})]})}const dv="modulepreload",mv=function(n){return"/"+n},Hs={},nt=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),o=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=Promise.allSettled(t.map(s=>{if(s=mv(s),s in Hs)return;Hs[s]=!0;const h=s.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${f}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":dv,h||(u.as="script"),u.crossOrigin="",u.href=s,o&&u.setAttribute("nonce",o),document.head.appendChild(u),h)return new Promise((d,N)=>{u.addEventListener("load",d),u.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${s}`)))})}))}function r(c){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=c,window.dispatchEvent(o),!o.defaultPrevented)throw c}return a.then(c=>{for(const o of c||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},ca=["#be123c","#b45309","#a16207","#15803d","#0f766e","#0369a1","#1d4ed8","#6d28d9","#a21caf","#475569"];function pv(n){const e=/^M\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(n);return e?{x:Number(e[1]),y:Number(e[2])}:null}function fv(n){const e=[];return n.map((t,i)=>{const a=pv(t);if(!a)return null;let r=a;n:for(const c of[6,10,16,22,28,34]){const o=Array.from({length:16},(s,h)=>{const f=(i*137.5+h*22.5)*Math.PI/180;return{x:a.x+Math.cos(f)*c,y:a.y+Math.sin(f)*c}});for(const s of o){const h=s.x>=6&&s.x<=103&&s.y>=6&&s.y<=103,f=e.every(u=>Math.hypot(s.x-u.x,s.y-u.y)>=7.5);if(h&&f){r=s;break n}}}return e.push(r),r})}function vv({kanji:n,paths:e}){const[t,i]=p.useState(0),a=fv(e);return l.jsxs("div",{className:"mt-4 grid justify-items-center gap-3 rounded-xl bg-[var(--bg)] p-3 sm:p-4",children:[l.jsxs("svg",{viewBox:"0 0 109 109",role:"img","aria-label":`Hoạt ảnh thứ tự viết chữ ${n}, gồm ${e.length} nét`,className:"block h-auto w-full max-w-80",children:[e.map((r,c)=>l.jsx("path",{d:r,pathLength:1,fill:"none",stroke:ca[c%ca.length],strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"1",strokeDashoffset:"1",className:"kanji-stroke-path",style:{animationDelay:`${c*.45}s`}},`${n}-${c}`)),a.map((r,c)=>r&&l.jsx("text",{x:r.x,y:r.y,fill:"var(--ink)",stroke:ca[c%ca.length],strokeWidth:"0.8",paintOrder:"stroke",fontSize:"4",fontWeight:"600",textAnchor:"middle",dominantBaseline:"central","aria-hidden":"true",children:c+1},`${n}-number-${c}`))]},t),l.jsxs("div",{className:"flex w-full flex-wrap items-center justify-between gap-2",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:[e.length," nét · Số đánh dấu thứ tự viết; viền số trùng màu với nét tương ứng."]}),l.jsx("button",{type:"button",onClick:()=>i(r=>r+1),className:"min-h-10 shrink-0 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 text-sm font-bold hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:"Phát lại"})]})]})}const xv=[{kanji:"不",level:"N4",onyomi:["フ","ブ"],kunyomi:[],meaning:"không; phủ định",hanViet:"Bất",exampleWord:"不便",exampleReading:"ふべん",exampleMeaning:"Bất tiện",exampleSentence:"",sentenceTranslation:""},{kanji:"世",level:"N4",onyomi:["セイ","セ","ソウ"],kunyomi:["よ"],meaning:"thế giới; thế hệ",hanViet:"Thế",exampleWord:"世界",exampleReading:"せかい",exampleMeaning:"Thế giới",exampleSentence:"",sentenceTranslation:""},{kanji:"主",level:"N4",onyomi:["シュ","ス","シュウ"],kunyomi:["ぬし","おも","あるじ"],meaning:"chủ; chính",hanViet:"Chủ",exampleWord:"主に",exampleReading:"おもに",exampleMeaning:"Chủ yếu",exampleSentence:"",sentenceTranslation:""},{kanji:"事",level:"N4",onyomi:["ジ","ズ"],kunyomi:["こと","つか(う)","つか(える)"],meaning:"sự việc; công việc",hanViet:"Sự",exampleWord:"事故",exampleReading:"じこ",exampleMeaning:"Tai nạn, sự cố",exampleSentence:"",sentenceTranslation:""},{kanji:"京",level:"N4",onyomi:["キョウ","ケイ","キン"],kunyomi:["みやこ"],meaning:"kinh đô",hanViet:"Kinh",exampleWord:"東京",exampleReading:"とうきょう",exampleMeaning:"Tokyo",exampleSentence:"",sentenceTranslation:""},{kanji:"仕",level:"N4",onyomi:["シ","ジ"],kunyomi:["つか(える)"],meaning:"phụng sự; làm việc",hanViet:"Sĩ",exampleWord:"仕事",exampleReading:"しごと",exampleMeaning:"Công việc",exampleSentence:"",sentenceTranslation:""},{kanji:"代",level:"N4",onyomi:["ダイ","タイ"],kunyomi:["か(わる)","かわ(る)","かわ(り)","か(わり)","-がわ(り)","-が(わり)","か(える)","よ","しろ"],meaning:"thay thế; thời đại",hanViet:"Đại",exampleWord:"江戸時代",exampleReading:"えどじだい",exampleMeaning:"Thời Edo",exampleSentence:"",sentenceTranslation:""},{kanji:"以",level:"N4",onyomi:["イ"],kunyomi:["もっ(て)"],meaning:"bằng; từ... trở lên",hanViet:"Dĩ",exampleWord:"以上",exampleReading:"いじょう",exampleMeaning:"Từ... trở lên; phần trên",exampleSentence:"",sentenceTranslation:""},{kanji:"会",level:"N4",onyomi:["カイ","エ"],kunyomi:["あ(う)","あ(わせる)","あつ(まる)"],meaning:"hội; gặp gỡ",hanViet:"Hội",exampleWord:"社会",exampleReading:"しゃかい",exampleMeaning:"Xã hội",exampleSentence:"",sentenceTranslation:""},{kanji:"住",level:"N4",onyomi:["ジュウ","ヂュウ","チュウ"],kunyomi:["す(む)","す(まう)","-ず(まい)"],meaning:"cư trú; sinh sống",hanViet:"Trú",exampleWord:"住所",exampleReading:"じゅうしょ",exampleMeaning:"Địa chỉ",exampleSentence:"",sentenceTranslation:""},{kanji:"体",level:"N4",onyomi:["タイ","テイ"],kunyomi:["からだ","かたち"],meaning:"cơ thể; thân thể",hanViet:"Thể",exampleWord:"体",exampleReading:"からだ",exampleMeaning:"Cơ thể",exampleSentence:"",sentenceTranslation:""},{kanji:"作",level:"N4",onyomi:["サク","サ"],kunyomi:["つく(る)","つく(り)","-づく(り)"],meaning:"làm; tạo ra",hanViet:"Tác",exampleWord:"作る",exampleReading:"つくる",exampleMeaning:"Làm; tạo ra",exampleSentence:"",sentenceTranslation:""},{kanji:"使",level:"N4",onyomi:["シ"],kunyomi:["つか(う)","つか(い)","-つか(い)","-づか(い)"],meaning:"sử dụng; sai khiến",hanViet:"Sứ",exampleWord:"使う",exampleReading:"つかう",exampleMeaning:"Sử dụng",exampleSentence:"",sentenceTranslation:""},{kanji:"借",level:"N4",onyomi:["シャク"],kunyomi:["か(りる)"],meaning:"mượn",hanViet:"Tá",exampleWord:"借りる",exampleReading:"かりる",exampleMeaning:"Mượn",exampleSentence:"",sentenceTranslation:""},{kanji:"元",level:"N4",onyomi:["ゲン","ガン"],kunyomi:["もと"],meaning:"nguyên; ban đầu",hanViet:"Nguyên",exampleWord:"元気",exampleReading:"げんき",exampleMeaning:"Khỏe mạnh",exampleSentence:"",sentenceTranslation:""},{kanji:"兄",level:"N4",onyomi:["ケイ","キョウ"],kunyomi:["あに"],meaning:"anh trai",hanViet:"Huynh",exampleWord:"兄",exampleReading:"あに",exampleMeaning:"Anh trai (của mình)",exampleSentence:"",sentenceTranslation:""},{kanji:"公",level:"N4",onyomi:["コウ","ク"],kunyomi:["おおやけ"],meaning:"công cộng",hanViet:"Công",exampleWord:"公園",exampleReading:"こうえん",exampleMeaning:"Công viên",exampleSentence:"",sentenceTranslation:""},{kanji:"写",level:"N4",onyomi:["シャ","ジャ"],kunyomi:["うつ(す)","うつ(る)","うつ-","うつ(し)"],meaning:"chép; chụp ảnh",hanViet:"Tả",exampleWord:"写真",exampleReading:"しゃしん",exampleMeaning:"Ảnh",exampleSentence:"",sentenceTranslation:""},{kanji:"冬",level:"N4",onyomi:["トウ"],kunyomi:["ふゆ"],meaning:"mùa đông",hanViet:"Đông",exampleWord:"冬",exampleReading:"ふゆ",exampleMeaning:"Mùa đông",exampleSentence:"",sentenceTranslation:""},{kanji:"切",level:"N4",onyomi:["セツ","サイ"],kunyomi:["き(る)","-き(る)","き(り)","-き(り)","-ぎ(り)","き(れる)","-き(れる)","き(れ)","-き(れ)","-ぎ(れ)"],meaning:"cắt; đứt",hanViet:"Thiết",exampleWord:"切符",exampleReading:"きっぷ",exampleMeaning:"Vé",exampleSentence:"",sentenceTranslation:""},{kanji:"別",level:"N4",onyomi:["ベツ"],kunyomi:["わか(れる)","わ(ける)"],meaning:"khác; riêng biệt",hanViet:"Biệt",exampleWord:"特別な",exampleReading:"とくべつな",exampleMeaning:"Đặc biệt",exampleSentence:"",sentenceTranslation:""},{kanji:"力",level:"N4",onyomi:["リョク","リキ","リイ"],kunyomi:["ちから"],meaning:"sức mạnh; lực",hanViet:"Lực",exampleWord:"力",exampleReading:"ちから",exampleMeaning:"Sức mạnh, năng lực",exampleSentence:"",sentenceTranslation:""},{kanji:"勉",level:"N4",onyomi:["ベン"],kunyomi:["つと(める)"],meaning:"cố gắng",hanViet:"Miễn",exampleWord:"勉強",exampleReading:"べんきょう",exampleMeaning:"Việc học",exampleSentence:"",sentenceTranslation:""},{kanji:"動",level:"N4",onyomi:["ドウ"],kunyomi:["うご(く)","うご(かす)"],meaning:"di chuyển; hoạt động",hanViet:"Động",exampleWord:"動物",exampleReading:"どうぶつ",exampleMeaning:"Động vật",exampleSentence:"",sentenceTranslation:""},{kanji:"医",level:"N4",onyomi:["イ"],kunyomi:["い(やす)","い(する)","くすし"],meaning:"y; chữa bệnh",hanViet:"Y",exampleWord:"医学",exampleReading:"いがく",exampleMeaning:"Y học",exampleSentence:"",sentenceTranslation:""},{kanji:"去",level:"N4",onyomi:["キョ","コ"],kunyomi:["さ(る)","-さ(る)"],meaning:"đi; rời khỏi",hanViet:"Khứ",exampleWord:"去年",exampleReading:"きょねん",exampleMeaning:"Năm ngoái",exampleSentence:"",sentenceTranslation:""},{kanji:"口",level:"N4",onyomi:["コウ","ク"],kunyomi:["くち"],meaning:"miệng",hanViet:"Khẩu",exampleWord:"口",exampleReading:"くち",exampleMeaning:"Miệng",exampleSentence:"",sentenceTranslation:""},{kanji:"古",level:"N4",onyomi:["コ"],kunyomi:["ふる(い)","ふる-","-ふる(す)"],meaning:"cũ; cổ",hanViet:"Cổ",exampleWord:"古い",exampleReading:"ふるい",exampleMeaning:"Cũ",exampleSentence:"",sentenceTranslation:""},{kanji:"台",level:"N4",onyomi:["ダイ","タイ"],kunyomi:["うてな","われ","つかさ"],meaning:"bệ; đơn vị đếm máy móc",hanViet:"Đài",exampleWord:"台風",exampleReading:"たいふう",exampleMeaning:"Bão",exampleSentence:"",sentenceTranslation:""},{kanji:"同",level:"N4",onyomi:["ドウ"],kunyomi:["おな(じ)"],meaning:"giống; cùng",hanViet:"Đồng",exampleWord:"同じ",exampleReading:"おなじ",exampleMeaning:"Giống nhau",exampleSentence:"",sentenceTranslation:""},{kanji:"味",level:"N4",onyomi:["ミ"],kunyomi:["あじ","あじ(わう)"],meaning:"vị; mùi vị",hanViet:"Vị",exampleWord:"味",exampleReading:"あじ",exampleMeaning:"Hương vị",exampleSentence:"",sentenceTranslation:""},{kanji:"品",level:"N4",onyomi:["ヒン","ホン"],kunyomi:["しな"],meaning:"hàng hóa; phẩm chất",hanViet:"Phẩm",exampleWord:"品物",exampleReading:"しなもの",exampleMeaning:"Hàng hóa",exampleSentence:"",sentenceTranslation:""},{kanji:"員",level:"N4",onyomi:["イン"],kunyomi:[],meaning:"thành viên; nhân viên",hanViet:"Viên",exampleWord:"係員",exampleReading:"かかりいん",exampleMeaning:"Nhân viên phụ trách",exampleSentence:"",sentenceTranslation:""},{kanji:"問",level:"N4",onyomi:["モン"],kunyomi:["と(う)","と(い)","とん"],meaning:"hỏi; câu hỏi",hanViet:"Vấn",exampleWord:"問題",exampleReading:"もんだい",exampleMeaning:"Câu hỏi, vấn đề",exampleSentence:"",sentenceTranslation:""},{kanji:"図",level:"N4",onyomi:["ズ","ト"],kunyomi:["え","はか(る)"],meaning:"sơ đồ; bản đồ",hanViet:"Đồ",exampleWord:"図",exampleReading:"ず",exampleMeaning:"Hình vẽ, sơ đồ",exampleSentence:"",sentenceTranslation:""},{kanji:"地",level:"N4",onyomi:["チ","ジ"],kunyomi:[],meaning:"đất; địa điểm",hanViet:"Địa",exampleWord:"地震",exampleReading:"じしん",exampleMeaning:"Động đất",exampleSentence:"",sentenceTranslation:""},{kanji:"堂",level:"N4",onyomi:["ドウ"],kunyomi:[],meaning:"sảnh; hội trường",hanViet:"Đường",exampleWord:"食堂",exampleReading:"しょくどう",exampleMeaning:"Nhà ăn",exampleSentence:"",sentenceTranslation:""},{kanji:"場",level:"N4",onyomi:["ジョウ","チョウ"],kunyomi:["ば"],meaning:"nơi; địa điểm",hanViet:"Trường",exampleWord:"会場",exampleReading:"かいじょう",exampleMeaning:"Hội trường, địa điểm tổ chức",exampleSentence:"",sentenceTranslation:""},{kanji:"売",level:"N4",onyomi:["バイ"],kunyomi:["う(る)","う(れる)"],meaning:"bán",hanViet:"Mại",exampleWord:"売る",exampleReading:"うる",exampleMeaning:"Bán",exampleSentence:"",sentenceTranslation:""},{kanji:"夏",level:"N4",onyomi:["カ","ガ","ゲ"],kunyomi:["なつ"],meaning:"mùa hè",hanViet:"Hạ",exampleWord:"夏",exampleReading:"なつ",exampleMeaning:"Mùa hè",exampleSentence:"",sentenceTranslation:""},{kanji:"夕",level:"N4",onyomi:["セキ"],kunyomi:["ゆう"],meaning:"chiều tối",hanViet:"Tịch",exampleWord:"夕べ",exampleReading:"ゆうべ",exampleMeaning:"Tối qua",exampleSentence:"",sentenceTranslation:""},{kanji:"多",level:"N4",onyomi:["タ"],kunyomi:["おお(い)","まさ(に)","まさ(る)"],meaning:"nhiều",hanViet:"Đa",exampleWord:"多い",exampleReading:"おおい",exampleMeaning:"Nhiều",exampleSentence:"",sentenceTranslation:""},{kanji:"夜",level:"N4",onyomi:["ヤ"],kunyomi:["よ","よる"],meaning:"đêm",hanViet:"Dạ",exampleWord:"夜",exampleReading:"よる",exampleMeaning:"Ban đêm",exampleSentence:"",sentenceTranslation:""},{kanji:"妹",level:"N4",onyomi:["マイ"],kunyomi:["いもうと"],meaning:"em gái",hanViet:"Muội",exampleWord:"妹",exampleReading:"いもうと",exampleMeaning:"Em gái (của mình)",exampleSentence:"",sentenceTranslation:""},{kanji:"姉",level:"N4",onyomi:["シ"],kunyomi:["あね","はは"],meaning:"chị gái",hanViet:"Chị",exampleWord:"姉",exampleReading:"あね",exampleMeaning:"Chị gái (của mình)",exampleSentence:"",sentenceTranslation:""},{kanji:"始",level:"N4",onyomi:["シ"],kunyomi:["はじ(める)","-はじ(める)","はじ(まる)"],meaning:"bắt đầu",hanViet:"Thuỷ",exampleWord:"始める",exampleReading:"はじめる",exampleMeaning:"Bắt đầu",exampleSentence:"",sentenceTranslation:""},{kanji:"字",level:"N4",onyomi:["ジ"],kunyomi:["あざ","あざな","-な"],meaning:"chữ; ký tự",hanViet:"Tự",exampleWord:"字",exampleReading:"じ",exampleMeaning:"Chữ, ký tự",exampleSentence:"",sentenceTranslation:""},{kanji:"安",level:"N4",onyomi:["アン"],kunyomi:["やす(い)","やす(まる)","やす","やす(らか)"],meaning:"yên; rẻ",hanViet:"An",exampleWord:"安い",exampleReading:"やすい",exampleMeaning:"Rẻ",exampleSentence:"",sentenceTranslation:""},{kanji:"室",level:"N4",onyomi:["シツ"],kunyomi:["むろ"],meaning:"phòng",hanViet:"Thất",exampleWord:"教室",exampleReading:"きょうしつ",exampleMeaning:"Phòng học",exampleSentence:"",sentenceTranslation:""},{kanji:"家",level:"N4",onyomi:["カ","ケ"],kunyomi:["いえ","や","うち"],meaning:"nhà; gia đình",hanViet:"Gia",exampleWord:"家",exampleReading:"いえ",exampleMeaning:"Nhà",exampleSentence:"",sentenceTranslation:""},{kanji:"少",level:"N4",onyomi:["ショウ"],kunyomi:["すく(ない)","すこ(し)"],meaning:"ít",hanViet:"Thiểu",exampleWord:"少し",exampleReading:"すこし",exampleMeaning:"Một chút, một ít",exampleSentence:"",sentenceTranslation:""},{kanji:"屋",level:"N4",onyomi:["オク"],kunyomi:["や"],meaning:"mái nhà; cửa hàng",hanViet:"Ốc",exampleWord:"屋上",exampleReading:"おくじょう",exampleMeaning:"Sân thượng",exampleSentence:"",sentenceTranslation:""},{kanji:"工",level:"N4",onyomi:["コウ","ク","グ"],kunyomi:[],meaning:"công; công nghiệp",hanViet:"Công",exampleWord:"工場",exampleReading:"こうじょう",exampleMeaning:"Nhà máy",exampleSentence:"",sentenceTranslation:""},{kanji:"帰",level:"N4",onyomi:["キ"],kunyomi:["かえ(る)","かえ(す)","おく(る)","とつ(ぐ)"],meaning:"trở về",hanViet:"Quy",exampleWord:"帰ります",exampleReading:"かえります",exampleMeaning:"Về, trở về",exampleSentence:"",sentenceTranslation:""},{kanji:"広",level:"N4",onyomi:["コウ"],kunyomi:["ひろ(い)","ひろ(まる)","ひろ(める)","ひろ(がる)","ひろ(げる)"],meaning:"rộng",hanViet:"Quảng",exampleWord:"広い",exampleReading:"ひろい",exampleMeaning:"Rộng",exampleSentence:"",sentenceTranslation:""},{kanji:"店",level:"N4",onyomi:["テン"],kunyomi:["みせ","たな"],meaning:"cửa hàng",hanViet:"Điếm",exampleWord:"店",exampleReading:"みせ",exampleMeaning:"Cửa hàng",exampleSentence:"",sentenceTranslation:""},{kanji:"度",level:"N4",onyomi:["ド","ト","タク"],kunyomi:["たび","-た(い)"],meaning:"mức độ; lần",hanViet:"Độ",exampleWord:"温度",exampleReading:"おんど",exampleMeaning:"Nhiệt độ",exampleSentence:"",sentenceTranslation:""},{kanji:"建",level:"N4",onyomi:["ケン","コン"],kunyomi:["た(てる)","た(て)","-だ(て)","た(つ)"],meaning:"xây dựng",hanViet:"Kiến",exampleWord:"建物",exampleReading:"たてもの",exampleMeaning:"Tòa nhà",exampleSentence:"",sentenceTranslation:""},{kanji:"弟",level:"N4",onyomi:["テイ","ダイ","デ"],kunyomi:["おとうと"],meaning:"em trai",hanViet:"Đệ",exampleWord:"弟",exampleReading:"おとうと",exampleMeaning:"Em trai (của mình)",exampleSentence:"",sentenceTranslation:""},{kanji:"強",level:"N4",onyomi:["キョウ","ゴウ"],kunyomi:["つよ(い)","つよ(まる)","つよ(める)","し(いる)","こわ(い)"],meaning:"mạnh",hanViet:"Cường",exampleWord:"強い",exampleReading:"つよい",exampleMeaning:"Mạnh",exampleSentence:"",sentenceTranslation:""},{kanji:"待",level:"N4",onyomi:["タイ"],kunyomi:["ま(つ)","-ま(ち)"],meaning:"đợi; chờ",hanViet:"Đãi",exampleWord:"待つ",exampleReading:"まつ",exampleMeaning:"Đợi; chờ",exampleSentence:"",sentenceTranslation:""},{kanji:"心",level:"N4",onyomi:["シン"],kunyomi:["こころ","-ごころ"],meaning:"tim; lòng",hanViet:"Tâm",exampleWord:"熱心",exampleReading:"ねっしん",exampleMeaning:"Nhiệt tình, say mê",exampleSentence:"",sentenceTranslation:""},{kanji:"思",level:"N4",onyomi:["シ"],kunyomi:["おも(う)","おもえら(く)","おぼ(す)"],meaning:"nghĩ; suy nghĩ",hanViet:"Tư",exampleWord:"思う",exampleReading:"おもう",exampleMeaning:"Nghĩ; cho rằng",exampleSentence:"",sentenceTranslation:""},{kanji:"急",level:"N4",onyomi:["キュウ"],kunyomi:["いそ(ぐ)","いそ(ぎ)","せ(く)"],meaning:"gấp; vội",hanViet:"Cấp",exampleWord:"急に",exampleReading:"きゅうに",exampleMeaning:"Đột nhiên",exampleSentence:"",sentenceTranslation:""},{kanji:"悪",level:"N4",onyomi:["アク","オ"],kunyomi:["わる(い)","わる-","あ(し)","にく(い)","-にく(い)","ああ","いずくに","いずくんぞ","にく(む)"],meaning:"xấu; tệ",hanViet:"Ác",exampleWord:"悪い",exampleReading:"わるい",exampleMeaning:"Xấu; không tốt",exampleSentence:"",sentenceTranslation:""},{kanji:"意",level:"N4",onyomi:["イ"],kunyomi:[],meaning:"ý; ý kiến",hanViet:"Ý",exampleWord:"意見",exampleReading:"いけん",exampleMeaning:"Ý kiến",exampleSentence:"",sentenceTranslation:""},{kanji:"手",level:"N4",onyomi:["シュ","ズ"],kunyomi:["て","て-","-て","た-"],meaning:"tay",hanViet:"Thủ",exampleWord:"手",exampleReading:"て",exampleMeaning:"Tay",exampleSentence:"",sentenceTranslation:""},{kanji:"持",level:"N4",onyomi:["ジ"],kunyomi:["も(つ)","-も(ち)","も(てる)"],meaning:"cầm; mang",hanViet:"Trì",exampleWord:"持つ",exampleReading:"もつ",exampleMeaning:"Cầm; mang",exampleSentence:"",sentenceTranslation:""},{kanji:"教",level:"N4",onyomi:["キョウ"],kunyomi:["おし(える)","おそ(わる)"],meaning:"dạy; giáo dục",hanViet:"Giáo",exampleWord:"教える",exampleReading:"おしえる",exampleMeaning:"Dạy",exampleSentence:"",sentenceTranslation:""},{kanji:"文",level:"N4",onyomi:["ブン","モン"],kunyomi:["ふみ","あや"],meaning:"văn; câu văn",hanViet:"Văn",exampleWord:"文学",exampleReading:"ぶんがく",exampleMeaning:"Văn học",exampleSentence:"",sentenceTranslation:""},{kanji:"料",level:"N4",onyomi:["リョウ"],kunyomi:[],meaning:"phí; nguyên liệu",hanViet:"Liệu",exampleWord:"材料",exampleReading:"ざいりょう",exampleMeaning:"Nguyên liệu",exampleSentence:"",sentenceTranslation:""},{kanji:"新",level:"N4",onyomi:["シン"],kunyomi:["あたら(しい)","あら(た)","あら-","にい-"],meaning:"mới",hanViet:"Tân",exampleWord:"新しい",exampleReading:"あたらしい",exampleMeaning:"Mới",exampleSentence:"",sentenceTranslation:""},{kanji:"方",level:"N4",onyomi:["ホウ"],kunyomi:["かた","-かた","-がた"],meaning:"phương hướng; cách",hanViet:"Phương",exampleWord:"方",exampleReading:"かた",exampleMeaning:"Vị, người (kính trọng)",exampleSentence:"",sentenceTranslation:""},{kanji:"旅",level:"N4",onyomi:["リョ"],kunyomi:["たび"],meaning:"chuyến đi; du lịch",hanViet:"Lữ",exampleWord:"旅館",exampleReading:"りょかん",exampleMeaning:"Nhà trọ kiểu Nhật truyền thống",exampleSentence:"",sentenceTranslation:""},{kanji:"族",level:"N4",onyomi:["ゾク"],kunyomi:[],meaning:"gia đình; tộc",hanViet:"Tộc",exampleWord:"家族",exampleReading:"かぞく",exampleMeaning:"Gia đình",exampleSentence:"",sentenceTranslation:""},{kanji:"早",level:"N4",onyomi:["ソウ","サッ"],kunyomi:["はや(い)","はや","はや-","はや(まる)","はや(める)","さ-"],meaning:"sớm",hanViet:"Tảo",exampleWord:"早い",exampleReading:"はやい",exampleMeaning:"Sớm; nhanh",exampleSentence:"",sentenceTranslation:""},{kanji:"明",level:"N4",onyomi:["メイ","ミョウ","ミン"],kunyomi:["あ(かり)","あか(るい)","あか(るむ)","あか(らむ)","あき(らか)","あ(ける)","-あ(け)","あ(く)","あ(くる)","あ(かす)"],meaning:"sáng; rõ",hanViet:"Minh",exampleWord:"明るい",exampleReading:"あかるい",exampleMeaning:"Sáng; tươi sáng",exampleSentence:"",sentenceTranslation:""},{kanji:"映",level:"N4",onyomi:["エイ"],kunyomi:["うつ(る)","うつ(す)","は(える)","-ば(え)"],meaning:"chiếu; phản chiếu",hanViet:"Ánh",exampleWord:"映画",exampleReading:"えいが",exampleMeaning:"Phim",exampleSentence:"",sentenceTranslation:""},{kanji:"春",level:"N4",onyomi:["シュン"],kunyomi:["はる"],meaning:"mùa xuân",hanViet:"Xuân",exampleWord:"春",exampleReading:"はる",exampleMeaning:"Mùa xuân",exampleSentence:"",sentenceTranslation:""},{kanji:"昼",level:"N4",onyomi:["チュウ"],kunyomi:["ひる"],meaning:"ban ngày; buổi trưa",hanViet:"Trú",exampleWord:"昼",exampleReading:"ひる",exampleMeaning:"Buổi trưa, ban ngày",exampleSentence:"",sentenceTranslation:""},{kanji:"曜",level:"N4",onyomi:["ヨウ"],kunyomi:[],meaning:"thứ trong tuần",hanViet:"Diệu",exampleWord:"月曜日",exampleReading:"げつようび",exampleMeaning:"Thứ Hai",exampleSentence:"",sentenceTranslation:""},{kanji:"有",level:"N4",onyomi:["ユウ","ウ"],kunyomi:["あ(る)"],meaning:"có; tồn tại",hanViet:"Hữu",exampleWord:"有名",exampleReading:"ゆうめい",exampleMeaning:"Nổi tiếng",exampleSentence:"",sentenceTranslation:""},{kanji:"服",level:"N4",onyomi:["フク"],kunyomi:[],meaning:"quần áo",hanViet:"Phục",exampleWord:"服",exampleReading:"ふく",exampleMeaning:"Quần áo",exampleSentence:"",sentenceTranslation:""},{kanji:"朝",level:"N4",onyomi:["チョウ"],kunyomi:["あさ"],meaning:"buổi sáng",hanViet:"Triều",exampleWord:"朝",exampleReading:"あさ",exampleMeaning:"Buổi sáng",exampleSentence:"",sentenceTranslation:""},{kanji:"業",level:"N4",onyomi:["ギョウ","ゴウ"],kunyomi:["わざ"],meaning:"nghề nghiệp; công việc",hanViet:"Nghiệp",exampleWord:"営業",exampleReading:"えいぎょう",exampleMeaning:"Kinh doanh, hoạt động kinh doanh",exampleSentence:"",sentenceTranslation:""},{kanji:"楽",level:"N4",onyomi:["ガク","ラク","ゴウ"],kunyomi:["たの(しい)","たの(しむ)","この(む)"],meaning:"vui; nhạc",hanViet:"Lạc; nhạc",exampleWord:"楽しい",exampleReading:"たのしい",exampleMeaning:"Vui; thú vị",exampleSentence:"",sentenceTranslation:""},{kanji:"歌",level:"N4",onyomi:["カ"],kunyomi:["うた","うた(う)"],meaning:"bài hát",hanViet:"Ca",exampleWord:"歌",exampleReading:"うた",exampleMeaning:"Bài hát",exampleSentence:"",sentenceTranslation:""},{kanji:"止",level:"N4",onyomi:["シ"],kunyomi:["と(まる)","-ど(まり)","と(める)","-と(める)","-ど(め)","とど(める)","とど(め)","とど(まる)","や(める)","や(む)","-や(む)","よ(す)","-さ(す)","-さ(し)"],meaning:"dừng; ngừng",hanViet:"Chỉ",exampleWord:"止める",exampleReading:"とめる",exampleMeaning:"Dừng; ngừng",exampleSentence:"",sentenceTranslation:""},{kanji:"正",level:"N4",onyomi:["セイ","ショウ"],kunyomi:["ただ(しい)","ただ(す)","まさ","まさ(に)"],meaning:"đúng; chính xác",hanViet:"Chính",exampleWord:"正しい",exampleReading:"ただしい",exampleMeaning:"Đúng, chính xác",exampleSentence:"",sentenceTranslation:""},{kanji:"歩",level:"N4",onyomi:["ホ","ブ","フ"],kunyomi:["ある(く)","あゆ(む)"],meaning:"bước; đi bộ",hanViet:"Bộ",exampleWord:"歩く",exampleReading:"あるく",exampleMeaning:"Đi bộ",exampleSentence:"",sentenceTranslation:""},{kanji:"死",level:"N4",onyomi:["シ"],kunyomi:["し(ぬ)","し(に-)"],meaning:"chết; sự chết",hanViet:"Tử",exampleWord:"死ぬ",exampleReading:"しぬ",exampleMeaning:"Chết",exampleSentence:"",sentenceTranslation:""},{kanji:"注",level:"N4",onyomi:["チュウ"],kunyomi:["そそ(ぐ)","さ(す)","つ(ぐ)"],meaning:"rót; chú ý",hanViet:"Chú",exampleWord:"ご注文",exampleReading:"ごちゅうもん",exampleMeaning:"Gọi món, đặt hàng",exampleSentence:"",sentenceTranslation:""},{kanji:"洋",level:"N4",onyomi:["ヨウ"],kunyomi:[],meaning:"phương Tây; đại dương",hanViet:"Dương",exampleWord:"洋食",exampleReading:"ようしょく",exampleMeaning:"Món ăn phương Tây",exampleSentence:"",sentenceTranslation:""},{kanji:"海",level:"N4",onyomi:["カイ"],kunyomi:["うみ"],meaning:"biển",hanViet:"Hải",exampleWord:"海",exampleReading:"うみ",exampleMeaning:"Biển",exampleSentence:"",sentenceTranslation:""},{kanji:"漢",level:"N4",onyomi:["カン"],kunyomi:[],meaning:"Hán; Trung Quốc",hanViet:"Hán",exampleWord:"漢字",exampleReading:"かんじ",exampleMeaning:"Chữ Hán",exampleSentence:"",sentenceTranslation:""},{kanji:"牛",level:"N4",onyomi:["ギュウ"],kunyomi:["うし"],meaning:"bò",hanViet:"Ngưu",exampleWord:"牛乳",exampleReading:"ぎゅうにゅう",exampleMeaning:"Sữa bò",exampleSentence:"",sentenceTranslation:""},{kanji:"物",level:"N4",onyomi:["ブツ","モツ"],kunyomi:["もの","もの-"],meaning:"đồ vật; sự vật",hanViet:"Vật",exampleWord:"物",exampleReading:"もの",exampleMeaning:"Đồ vật, sự vật",exampleSentence:"",sentenceTranslation:""},{kanji:"特",level:"N4",onyomi:["トク"],kunyomi:[],meaning:"đặc biệt",hanViet:"Đặc",exampleWord:"特急",exampleReading:"とっきゅう",exampleMeaning:"Tàu tốc hành đặc biệt",exampleSentence:"",sentenceTranslation:""},{kanji:"犬",level:"N4",onyomi:["ケン"],kunyomi:["いぬ","いぬ-"],meaning:"chó",hanViet:"Khuyển",exampleWord:"犬",exampleReading:"いぬ",exampleMeaning:"Chó",exampleSentence:"",sentenceTranslation:""},{kanji:"理",level:"N4",onyomi:["リ"],kunyomi:["ことわり"],meaning:"lý; lẽ",hanViet:"Lí",exampleWord:"料理",exampleReading:"りょうり",exampleMeaning:"Món ăn, nấu ăn",exampleSentence:"",sentenceTranslation:""},{kanji:"用",level:"N4",onyomi:["ヨウ"],kunyomi:["もち(いる)"],meaning:"sử dụng; việc",hanViet:"Dụng",exampleWord:"用事",exampleReading:"ようじ",exampleMeaning:"Việc bận, công chuyện",exampleSentence:"",sentenceTranslation:""},{kanji:"田",level:"N4",onyomi:["デン"],kunyomi:["た"],meaning:"ruộng lúa",hanViet:"Điền",exampleWord:"田んぼ",exampleReading:"たんぼ",exampleMeaning:"Ruộng lúa",exampleSentence:"",sentenceTranslation:""},{kanji:"町",level:"N4",onyomi:["チョウ"],kunyomi:["まち"],meaning:"thị trấn",hanViet:"Đinh",exampleWord:"町",exampleReading:"まち",exampleMeaning:"Thị trấn, thành phố",exampleSentence:"",sentenceTranslation:""},{kanji:"画",level:"N4",onyomi:["ガ","カク","エ","カイ"],kunyomi:["えが(く)","かく(する)","かぎ(る)","はかりごと","はか(る)"],meaning:"tranh; hình ảnh",hanViet:"Họa",exampleWord:"映画",exampleReading:"えいが",exampleMeaning:"Phim",exampleSentence:"",sentenceTranslation:""},{kanji:"界",level:"N4",onyomi:["カイ"],kunyomi:[],meaning:"thế giới; giới",hanViet:"Giới",exampleWord:"世界",exampleReading:"せかい",exampleMeaning:"Thế giới",exampleSentence:"",sentenceTranslation:""},{kanji:"病",level:"N4",onyomi:["ビョウ","ヘイ"],kunyomi:["や(む)","-や(み)","やまい"],meaning:"bệnh",hanViet:"Bệnh",exampleWord:"病院",exampleReading:"びょういん",exampleMeaning:"Bệnh viện",exampleSentence:"",sentenceTranslation:""},{kanji:"発",level:"N4",onyomi:["ハツ","ホツ"],kunyomi:["た(つ)","あば(く)","おこ(る)","つか(わす)","はな(つ)"],meaning:"phát; khởi đầu",hanViet:"Phát",exampleWord:"発音",exampleReading:"はつおん",exampleMeaning:"Phát âm",exampleSentence:"",sentenceTranslation:""},{kanji:"目",level:"N4",onyomi:["モク","ボク"],kunyomi:["め","-め","ま-"],meaning:"mắt",hanViet:"Mục",exampleWord:"目",exampleReading:"め",exampleMeaning:"Mắt",exampleSentence:"",sentenceTranslation:""},{kanji:"真",level:"N4",onyomi:["シン"],kunyomi:["ま","ま-","まこと"],meaning:"thật; chân",hanViet:"Chân",exampleWord:"写真",exampleReading:"しゃしん",exampleMeaning:"Ảnh",exampleSentence:"",sentenceTranslation:""},{kanji:"着",level:"N4",onyomi:["チャク","ジャク"],kunyomi:["き(る)","き(せる)","つ(く)","つ(ける)"],meaning:"mặc; đến nơi",hanViet:"Trứ",exampleWord:"上着",exampleReading:"うわぎ",exampleMeaning:"Áo khoác, áo mặc ngoài",exampleSentence:"",sentenceTranslation:""},{kanji:"知",level:"N4",onyomi:["チ"],kunyomi:["し(る)","し(らせる)"],meaning:"biết",hanViet:"Tri",exampleWord:"知る",exampleReading:"しる",exampleMeaning:"Biết",exampleSentence:"",sentenceTranslation:""},{kanji:"研",level:"N4",onyomi:["ケン"],kunyomi:["と(ぐ)"],meaning:"nghiên cứu; mài",hanViet:"Nghiên",exampleWord:"研究室",exampleReading:"けんきゅうしつ",exampleMeaning:"Phòng nghiên cứu",exampleSentence:"",sentenceTranslation:""},{kanji:"社",level:"N4",onyomi:["シャ"],kunyomi:["やしろ"],meaning:"công ty; xã",hanViet:"Xã",exampleWord:"社会",exampleReading:"しゃかい",exampleMeaning:"Xã hội",exampleSentence:"",sentenceTranslation:""},{kanji:"私",level:"N4",onyomi:["シ"],kunyomi:["わたくし","わたし"],meaning:"tôi; riêng",hanViet:"Tư",exampleWord:"私",exampleReading:"わたくし",exampleMeaning:"Tôi (cách nói trang trọng)",exampleSentence:"",sentenceTranslation:""},{kanji:"秋",level:"N4",onyomi:["シュウ"],kunyomi:["あき","とき"],meaning:"mùa thu",hanViet:"Thu",exampleWord:"秋",exampleReading:"あき",exampleMeaning:"Mùa thu",exampleSentence:"",sentenceTranslation:""},{kanji:"究",level:"N4",onyomi:["キュウ","ク"],kunyomi:["きわ(める)"],meaning:"nghiên cứu; truy xét",hanViet:"Cứu",exampleWord:"研究室",exampleReading:"けんきゅうしつ",exampleMeaning:"Phòng nghiên cứu",exampleSentence:"",sentenceTranslation:""},{kanji:"空",level:"N4",onyomi:["クウ"],kunyomi:["そら","あ(く)","あ(き)","あ(ける)","から","す(く)","す(かす)","むな(しい)"],meaning:"bầu trời; trống",hanViet:"Không",exampleWord:"空",exampleReading:"そら",exampleMeaning:"Bầu trời",exampleSentence:"",sentenceTranslation:""},{kanji:"立",level:"N4",onyomi:["リツ","リュウ","リットル"],kunyomi:["た(つ)","-た(つ)","た(ち-)","た(てる)","-た(てる)","た(て-)","たて-","-た(て)","-だ(て)","-だ(てる)"],meaning:"đứng",hanViet:"Lập",exampleWord:"立つ",exampleReading:"たつ",exampleMeaning:"Đứng",exampleSentence:"",sentenceTranslation:""},{kanji:"答",level:"N4",onyomi:["トウ"],kunyomi:["こた(える)","こた(え)"],meaning:"trả lời; đáp án",hanViet:"Đáp",exampleWord:"答え",exampleReading:"こたえ",exampleMeaning:"Câu trả lời, đáp án",exampleSentence:"",sentenceTranslation:""},{kanji:"紙",level:"N4",onyomi:["シ"],kunyomi:["かみ"],meaning:"giấy",hanViet:"Chỉ",exampleWord:"紙",exampleReading:"かみ",exampleMeaning:"Giấy",exampleSentence:"",sentenceTranslation:""},{kanji:"終",level:"N4",onyomi:["シュウ"],kunyomi:["お(わる)","-お(わる)","おわ(る)","お(える)","つい","つい(に)"],meaning:"kết thúc",hanViet:"Chung",exampleWord:"終わり",exampleReading:"おわり",exampleMeaning:"Kết thúc, phần cuối",exampleSentence:"",sentenceTranslation:""},{kanji:"習",level:"N4",onyomi:["シュウ","ジュ"],kunyomi:["なら(う)","なら(い)"],meaning:"học; luyện tập",hanViet:"Tập",exampleWord:"習慣",exampleReading:"しゅうかん",exampleMeaning:"Thói quen, tập quán",exampleSentence:"",sentenceTranslation:""},{kanji:"考",level:"N4",onyomi:["コウ"],kunyomi:["かんが(える)","かんが(え)"],meaning:"suy nghĩ; cân nhắc",hanViet:"Khảo",exampleWord:"考える",exampleReading:"かんがえる",exampleMeaning:"Suy nghĩ; cân nhắc",exampleSentence:"",sentenceTranslation:""},{kanji:"者",level:"N4",onyomi:["シャ"],kunyomi:["もの"],meaning:"người",hanViet:"Giả",exampleWord:"医者",exampleReading:"いしゃ",exampleMeaning:"Bác sĩ",exampleSentence:"",sentenceTranslation:""},{kanji:"肉",level:"N4",onyomi:["ニク"],kunyomi:["しし"],meaning:"thịt",hanViet:"Nhục",exampleWord:"肉",exampleReading:"にく",exampleMeaning:"Thịt",exampleSentence:"",sentenceTranslation:""},{kanji:"自",level:"N4",onyomi:["ジ","シ"],kunyomi:["みずか(ら)","おの(ずから)","おの(ずと)"],meaning:"tự; bản thân",hanViet:"Tự",exampleWord:"自然",exampleReading:"しぜん",exampleMeaning:"Thiên nhiên",exampleSentence:"",sentenceTranslation:""},{kanji:"色",level:"N4",onyomi:["ショク","シキ"],kunyomi:["いろ"],meaning:"màu sắc",hanViet:"Sắc",exampleWord:"色",exampleReading:"いろ",exampleMeaning:"Màu sắc",exampleSentence:"",sentenceTranslation:""},{kanji:"花",level:"N4",onyomi:["カ","ケ"],kunyomi:["はな"],meaning:"hoa",hanViet:"Hoa",exampleWord:"花",exampleReading:"はな",exampleMeaning:"Hoa",exampleSentence:"",sentenceTranslation:""},{kanji:"英",level:"N4",onyomi:["エイ"],kunyomi:["はなぶさ"],meaning:"Anh; tiếng Anh",hanViet:"Anh",exampleWord:"英語",exampleReading:"えいご",exampleMeaning:"Tiếng Anh",exampleSentence:"",sentenceTranslation:""},{kanji:"茶",level:"N4",onyomi:["チャ","サ"],kunyomi:[],meaning:"trà",hanViet:"Trà",exampleWord:"お茶",exampleReading:"おちゃ",exampleMeaning:"Trà",exampleSentence:"",sentenceTranslation:""},{kanji:"親",level:"N4",onyomi:["シン"],kunyomi:["おや","おや-","した(しい)","した(しむ)"],meaning:"cha mẹ; thân thiết",hanViet:"Thân",exampleWord:"両親",exampleReading:"りょうしん",exampleMeaning:"Bố mẹ",exampleSentence:"",sentenceTranslation:""},{kanji:"言",level:"N4",onyomi:["ゲン","ゴン"],kunyomi:["い(う)","こと"],meaning:"nói; lời nói",hanViet:"Ngôn",exampleWord:"言葉",exampleReading:"ことば",exampleMeaning:"Từ, tiếng, ngôn ngữ",exampleSentence:"",sentenceTranslation:""},{kanji:"計",level:"N4",onyomi:["ケイ"],kunyomi:["はか(る)","はか(らう)"],meaning:"tính; đo lường",hanViet:"Kế",exampleWord:"時計",exampleReading:"とけい",exampleMeaning:"Đồng hồ",exampleSentence:"",sentenceTranslation:""},{kanji:"試",level:"N4",onyomi:["シ"],kunyomi:["こころ(みる)","ため(す)"],meaning:"thử; kiểm tra",hanViet:"Thí",exampleWord:"試験",exampleReading:"しけん",exampleMeaning:"Kỳ thi; bài kiểm tra",exampleSentence:"",sentenceTranslation:""},{kanji:"買",level:"N4",onyomi:["バイ"],kunyomi:["か(う)"],meaning:"mua",hanViet:"Mãi",exampleWord:"買う",exampleReading:"かう",exampleMeaning:"Mua",exampleSentence:"",sentenceTranslation:""},{kanji:"貸",level:"N4",onyomi:["タイ"],kunyomi:["か(す)","か(し-)","かし-"],meaning:"cho mượn",hanViet:"Đãi",exampleWord:"貸す",exampleReading:"かす",exampleMeaning:"Cho mượn",exampleSentence:"",sentenceTranslation:""},{kanji:"質",level:"N4",onyomi:["シツ","シチ","チ"],kunyomi:["たち","ただ(す)","もと","わりふ"],meaning:"chất; tính chất",hanViet:"Chất",exampleWord:"質問します",exampleReading:"しつもんします",exampleMeaning:"Đặt câu hỏi",exampleSentence:"",sentenceTranslation:""},{kanji:"赤",level:"N4",onyomi:["セキ","シャク"],kunyomi:["あか","あか-","あか(い)","あか(らむ)","あか(らめる)"],meaning:"đỏ",hanViet:"Xích",exampleWord:"赤い",exampleReading:"あかい",exampleMeaning:"Đỏ",exampleSentence:"",sentenceTranslation:""},{kanji:"走",level:"N4",onyomi:["ソウ"],kunyomi:["はし(る)"],meaning:"chạy",hanViet:"Tẩu",exampleWord:"走る",exampleReading:"はしる",exampleMeaning:"Chạy",exampleSentence:"",sentenceTranslation:""},{kanji:"起",level:"N4",onyomi:["キ"],kunyomi:["お(きる)","お(こる)","お(こす)","おこ(す)","た(つ)"],meaning:"thức dậy; xảy ra",hanViet:"Khởi",exampleWord:"起きる",exampleReading:"おきる",exampleMeaning:"Thức dậy",exampleSentence:"",sentenceTranslation:""},{kanji:"足",level:"N4",onyomi:["ソク"],kunyomi:["あし","た(りる)","た(る)","た(す)"],meaning:"chân; đủ",hanViet:"Túc",exampleWord:"足",exampleReading:"あし",exampleMeaning:"Chân, bàn chân",exampleSentence:"",sentenceTranslation:""},{kanji:"転",level:"N4",onyomi:["テン"],kunyomi:["ころ(がる)","ころ(げる)","ころ(がす)","ころ(ぶ)","まろ(ぶ)","うたた","うつ(る)","くる(めく)"],meaning:"chuyển; xoay",hanViet:"Chuyển",exampleWord:"転勤",exampleReading:"てんきん",exampleMeaning:"Việc chuyển công tác",exampleSentence:"",sentenceTranslation:""},{kanji:"近",level:"N4",onyomi:["キン","コン"],kunyomi:["ちか(い)"],meaning:"gần",hanViet:"Cận",exampleWord:"近い",exampleReading:"ちかい",exampleMeaning:"Gần",exampleSentence:"",sentenceTranslation:""},{kanji:"送",level:"N4",onyomi:["ソウ"],kunyomi:["おく(る)"],meaning:"gửi; tiễn",hanViet:"Tống",exampleWord:"送る",exampleReading:"おくる",exampleMeaning:"Gửi",exampleSentence:"",sentenceTranslation:""},{kanji:"通",level:"N4",onyomi:["ツウ","ツ"],kunyomi:["とお(る)","とお(り)","-とお(り)","-どお(り)","とお(す)","とお(し)","-どお(し)","かよ(う)"],meaning:"thông; đi qua",hanViet:"Thông",exampleWord:"通る",exampleReading:"とおる",exampleMeaning:"Đi qua",exampleSentence:"",sentenceTranslation:""},{kanji:"週",level:"N4",onyomi:["シュウ"],kunyomi:[],meaning:"tuần",hanViet:"Chu",exampleWord:"毎週",exampleReading:"まいしゅう",exampleMeaning:"Hằng tuần",exampleSentence:"",sentenceTranslation:""},{kanji:"運",level:"N4",onyomi:["ウン"],kunyomi:["はこ(ぶ)"],meaning:"vận chuyển; vận may",hanViet:"Vận",exampleWord:"運動会",exampleReading:"うんどうかい",exampleMeaning:"Hội thao",exampleSentence:"",sentenceTranslation:""},{kanji:"道",level:"N4",onyomi:["ドウ","トウ"],kunyomi:["みち","いう"],meaning:"đường; cách",hanViet:"Đạo",exampleWord:"道",exampleReading:"みち",exampleMeaning:"Con đường",exampleSentence:"",sentenceTranslation:""},{kanji:"重",level:"N4",onyomi:["ジュウ","チョウ"],kunyomi:["え","おも(い)","おも(り)","おも(なう)","かさ(ねる)","かさ(なる)","おも"],meaning:"nặng; quan trọng",hanViet:"Trọng",exampleWord:"重い",exampleReading:"おもい",exampleMeaning:"Nặng",exampleSentence:"",sentenceTranslation:""},{kanji:"野",level:"N4",onyomi:["ヤ","ショ"],kunyomi:["の","の-"],meaning:"cánh đồng; hoang dã",hanViet:"Dã",exampleWord:"野菜",exampleReading:"やさい",exampleMeaning:"Rau",exampleSentence:"",sentenceTranslation:""},{kanji:"銀",level:"N4",onyomi:["ギン"],kunyomi:["しろがね"],meaning:"bạc",hanViet:"Ngân",exampleWord:"銀行",exampleReading:"ぎんこう",exampleMeaning:"Ngân hàng",exampleSentence:"",sentenceTranslation:""},{kanji:"開",level:"N4",onyomi:["カイ"],kunyomi:["ひら(く)","ひら(き)","-びら(き)","ひら(ける)","あ(く)","あ(ける)"],meaning:"mở",hanViet:"Khai",exampleWord:"開く",exampleReading:"あく",exampleMeaning:"Mở",exampleSentence:"",sentenceTranslation:""},{kanji:"院",level:"N4",onyomi:["イン"],kunyomi:[],meaning:"viện; cơ quan",hanViet:"Viện",exampleWord:"病院",exampleReading:"びょういん",exampleMeaning:"Bệnh viện",exampleSentence:"",sentenceTranslation:""},{kanji:"集",level:"N4",onyomi:["シュウ"],kunyomi:["あつ(まる)","あつ(める)","つど(う)"],meaning:"tập hợp; thu thập",hanViet:"Tập",exampleWord:"募集中",exampleReading:"ぼしゅうちゅう",exampleMeaning:"Đang tuyển, đang nhận đăng ký",exampleSentence:"",sentenceTranslation:""},{kanji:"青",level:"N4",onyomi:["セイ","ショウ"],kunyomi:["あお","あお-","あお(い)"],meaning:"xanh dương",hanViet:"Thanh",exampleWord:"青い",exampleReading:"あおい",exampleMeaning:"Xanh dương",exampleSentence:"",sentenceTranslation:""},{kanji:"音",level:"N4",onyomi:["オン","イン","-ノン"],kunyomi:["おと","ね"],meaning:"âm thanh",hanViet:"Âm",exampleWord:"音",exampleReading:"おと",exampleMeaning:"Âm thanh, tiếng động",exampleSentence:"",sentenceTranslation:""},{kanji:"題",level:"N4",onyomi:["ダイ"],kunyomi:[],meaning:"đề; chủ đề",hanViet:"Đề",exampleWord:"宿題",exampleReading:"しゅくだい",exampleMeaning:"Bài tập về nhà",exampleSentence:"",sentenceTranslation:""},{kanji:"風",level:"N4",onyomi:["フウ","フ"],kunyomi:["かぜ","かざ-"],meaning:"gió; phong cách",hanViet:"Phong",exampleWord:"風",exampleReading:"かぜ",exampleMeaning:"Gió",exampleSentence:"",sentenceTranslation:""},{kanji:"飯",level:"N4",onyomi:["ハン"],kunyomi:["めし"],meaning:"cơm; bữa ăn",hanViet:"Phạn",exampleWord:"ご飯",exampleReading:"ごはん",exampleMeaning:"Cơm",exampleSentence:"",sentenceTranslation:""},{kanji:"飲",level:"N4",onyomi:["イン","オン"],kunyomi:["の(む)","-の(み)"],meaning:"uống",hanViet:"Ẩm",exampleWord:"飲む",exampleReading:"のむ",exampleMeaning:"Uống",exampleSentence:"",sentenceTranslation:""},{kanji:"館",level:"N4",onyomi:["カン"],kunyomi:["やかた","たて"],meaning:"tòa nhà; quán",hanViet:"Quán",exampleWord:"旅館",exampleReading:"りょかん",exampleMeaning:"Nhà trọ kiểu Nhật truyền thống",exampleSentence:"",sentenceTranslation:""},{kanji:"駅",level:"N4",onyomi:["エキ"],kunyomi:[],meaning:"nhà ga",hanViet:"Dịch",exampleWord:"駅",exampleReading:"えき",exampleMeaning:"Nhà ga",exampleSentence:"",sentenceTranslation:""},{kanji:"験",level:"N4",onyomi:["ケン","ゲン"],kunyomi:["あかし","しるし","ため(す)","ためし"],meaning:"kiểm nghiệm; trải nghiệm",hanViet:"Nghiệm",exampleWord:"実験",exampleReading:"じっけん",exampleMeaning:"Thí nghiệm",exampleSentence:"",sentenceTranslation:""},{kanji:"魚",level:"N4",onyomi:["ギョ"],kunyomi:["うお","さかな","-ざかな"],meaning:"cá",hanViet:"Ngư",exampleWord:"魚",exampleReading:"さかな",exampleMeaning:"Cá",exampleSentence:"",sentenceTranslation:""},{kanji:"鳥",level:"N4",onyomi:["チョウ"],kunyomi:["とり"],meaning:"chim",hanViet:"Điểu",exampleWord:"鳥",exampleReading:"とり",exampleMeaning:"Chim",exampleSentence:"",sentenceTranslation:""},{kanji:"黒",level:"N4",onyomi:["コク"],kunyomi:["くろ","くろ(ずむ)","くろ(い)"],meaning:"đen",hanViet:"Hắc",exampleWord:"黒い",exampleReading:"くろい",exampleMeaning:"Đen",exampleSentence:"",sentenceTranslation:""}],yv=[{kanji:"日",level:"N5",onyomi:["ニチ","ジツ"],kunyomi:["ひ","か"],meaning:"ngày; mặt trời",exampleWord:"日本",exampleReading:"にほん",exampleMeaning:"Nhật Bản",exampleSentence:"日本へ行きます。",sentenceTranslation:"Tôi đi Nhật Bản."},{kanji:"一",level:"N5",onyomi:["イチ","イツ"],kunyomi:["ひと(つ)"],meaning:"một",exampleWord:"一つ",exampleReading:"ひとつ",exampleMeaning:"một cái",exampleSentence:"りんごを一つください。",sentenceTranslation:"Cho tôi một quả táo."},{kanji:"国",level:"N5",onyomi:["コク"],kunyomi:["くに"],meaning:"đất nước; quốc gia",exampleWord:"国",exampleReading:"くに",exampleMeaning:"đất nước",exampleSentence:"この国は広いです。",sentenceTranslation:"Đất nước này rộng lớn."},{kanji:"人",level:"N5",onyomi:["ジン","ニン"],kunyomi:["ひと"],meaning:"người",exampleWord:"人",exampleReading:"ひと",exampleMeaning:"người",exampleSentence:"あの人は先生です。",sentenceTranslation:"Người kia là giáo viên."},{kanji:"年",level:"N5",onyomi:["ネン"],kunyomi:["とし"],meaning:"năm",exampleWord:"今年",exampleReading:"ことし",exampleMeaning:"năm nay",exampleSentence:"今年は暑いです。",sentenceTranslation:"Năm nay trời nóng."},{kanji:"大",level:"N5",onyomi:["ダイ","タイ"],kunyomi:["おお(きい)"],meaning:"to; lớn",exampleWord:"大きい",exampleReading:"おおきい",exampleMeaning:"to; lớn",exampleSentence:"大きい犬がいます。",sentenceTranslation:"Có một con chó lớn."},{kanji:"十",level:"N5",onyomi:["ジュウ"],kunyomi:["とお","と"],meaning:"mười",exampleWord:"十時",exampleReading:"じゅうじ",exampleMeaning:"mười giờ",exampleSentence:"十時に寝ます。",sentenceTranslation:"Tôi đi ngủ lúc mười giờ."},{kanji:"二",level:"N5",onyomi:["ニ"],kunyomi:["ふた(つ)"],meaning:"hai",exampleWord:"二つ",exampleReading:"ふたつ",exampleMeaning:"hai cái",exampleSentence:"卵を二つ買いました。",sentenceTranslation:"Tôi đã mua hai quả trứng."},{kanji:"本",level:"N5",onyomi:["ホン"],kunyomi:["もと"],meaning:"sách; vật dài",exampleWord:"本",exampleReading:"ほん",exampleMeaning:"sách",exampleSentence:"本を読みます。",sentenceTranslation:"Tôi đọc sách."},{kanji:"中",level:"N5",onyomi:["チュウ"],kunyomi:["なか"],meaning:"bên trong; ở giữa",exampleWord:"中",exampleReading:"なか",exampleMeaning:"bên trong",exampleSentence:"箱の中にあります。",sentenceTranslation:"Nó ở bên trong chiếc hộp."},{kanji:"長",level:"N5",onyomi:["チョウ"],kunyomi:["なが(い)"],meaning:"dài; trưởng",exampleWord:"長い",exampleReading:"ながい",exampleMeaning:"dài",exampleSentence:"この道は長いです。",sentenceTranslation:"Con đường này dài."},{kanji:"出",level:"N5",onyomi:["シュツ"],kunyomi:["で(る)","だ(す)"],meaning:"ra; đi ra",exampleWord:"出る",exampleReading:"でる",exampleMeaning:"đi ra",exampleSentence:"七時に家を出ます。",sentenceTranslation:"Tôi ra khỏi nhà lúc bảy giờ."},{kanji:"三",level:"N5",onyomi:["サン"],kunyomi:["み(つ)","みっ(つ)"],meaning:"ba",exampleWord:"三つ",exampleReading:"みっつ",exampleMeaning:"ba cái",exampleSentence:"りんごが三つあります。",sentenceTranslation:"Có ba quả táo."},{kanji:"時",level:"N5",onyomi:["ジ"],kunyomi:["とき"],meaning:"thời gian; giờ",exampleWord:"時",exampleReading:"とき",exampleMeaning:"lúc; thời điểm",exampleSentence:"九時に起きます。",sentenceTranslation:"Tôi thức dậy lúc chín giờ."},{kanji:"行",level:"N5",onyomi:["コウ"],kunyomi:["い(く)","おこな(う)"],meaning:"đi; thực hiện",exampleWord:"行く",exampleReading:"いく",exampleMeaning:"đi",exampleSentence:"学校へ行きます。",sentenceTranslation:"Tôi đi đến trường."},{kanji:"見",level:"N5",onyomi:["ケン"],kunyomi:["み(る)","み(せる)"],meaning:"nhìn; xem",exampleWord:"見る",exampleReading:"みる",exampleMeaning:"xem",exampleSentence:"映画を見ます。",sentenceTranslation:"Tôi xem phim."},{kanji:"月",level:"N5",onyomi:["ゲツ","ガツ"],kunyomi:["つき"],meaning:"tháng; mặt trăng",exampleWord:"月",exampleReading:"つき",exampleMeaning:"mặt trăng",exampleSentence:"月がきれいです。",sentenceTranslation:"Mặt trăng thật đẹp."},{kanji:"分",level:"N5",onyomi:["ブン","フン"],kunyomi:["わ(ける)","わ(かる)"],meaning:"phút; phần; hiểu",exampleWord:"五分",exampleReading:"ごふん",exampleMeaning:"năm phút",exampleSentence:"五分待ってください。",sentenceTranslation:"Xin hãy đợi năm phút."},{kanji:"後",level:"N5",onyomi:["ゴ","コウ"],kunyomi:["あと","うし(ろ)","のち"],meaning:"sau; phía sau",exampleWord:"後",exampleReading:"あと",exampleMeaning:"sau",exampleSentence:"食事の後で勉強します。",sentenceTranslation:"Tôi học sau bữa ăn."},{kanji:"前",level:"N5",onyomi:["ゼン"],kunyomi:["まえ"],meaning:"trước; phía trước",exampleWord:"前",exampleReading:"まえ",exampleMeaning:"phía trước",exampleSentence:"駅の前で会います。",sentenceTranslation:"Chúng ta gặp nhau trước nhà ga."},{kanji:"生",level:"N5",onyomi:["セイ","ショウ"],kunyomi:["い(きる)","う(まれる)","なま"],meaning:"sống; sinh; tươi",exampleWord:"学生",exampleReading:"がくせい",exampleMeaning:"học sinh; sinh viên",exampleSentence:"私は学生です。",sentenceTranslation:"Tôi là học sinh/sinh viên."},{kanji:"五",level:"N5",onyomi:["ゴ"],kunyomi:["いつ(つ)"],meaning:"năm",exampleWord:"五つ",exampleReading:"いつつ",exampleMeaning:"năm cái",exampleSentence:"五つあります。",sentenceTranslation:"Có năm cái."},{kanji:"間",level:"N5",onyomi:["カン"],kunyomi:["あいだ","ま"],meaning:"khoảng; giữa",exampleWord:"時間",exampleReading:"じかん",exampleMeaning:"thời gian",exampleSentence:"一時間勉強します。",sentenceTranslation:"Tôi học một tiếng."},{kanji:"上",level:"N5",onyomi:["ジョウ"],kunyomi:["うえ","あ(げる)","のぼ(る)"],meaning:"trên; lên",exampleWord:"上",exampleReading:"うえ",exampleMeaning:"phía trên",exampleSentence:"机の上に本があります。",sentenceTranslation:"Có quyển sách trên bàn."},{kanji:"東",level:"N5",onyomi:["トウ"],kunyomi:["ひがし"],meaning:"phía đông",exampleWord:"東",exampleReading:"ひがし",exampleMeaning:"phía đông",exampleSentence:"東へ行きます。",sentenceTranslation:"Tôi đi về phía đông."},{kanji:"四",level:"N5",onyomi:["シ"],kunyomi:["よん","よっ(つ)"],meaning:"bốn",exampleWord:"四つ",exampleReading:"よっつ",exampleMeaning:"bốn cái",exampleSentence:"四つください。",sentenceTranslation:"Cho tôi bốn cái."},{kanji:"今",level:"N5",onyomi:["コン"],kunyomi:["いま"],meaning:"bây giờ; hiện tại",exampleWord:"今",exampleReading:"いま",exampleMeaning:"bây giờ",exampleSentence:"今、日本語を勉強しています。",sentenceTranslation:"Bây giờ tôi đang học tiếng Nhật."},{kanji:"金",level:"N5",onyomi:["キン"],kunyomi:["かね"],meaning:"vàng; tiền",exampleWord:"お金",exampleReading:"おかね",exampleMeaning:"tiền",exampleSentence:"お金がありません。",sentenceTranslation:"Tôi không có tiền."},{kanji:"九",level:"N5",onyomi:["キュウ","ク"],kunyomi:["ここの(つ)"],meaning:"chín",exampleWord:"九つ",exampleReading:"ここのつ",exampleMeaning:"chín cái",exampleSentence:"九つあります。",sentenceTranslation:"Có chín cái."},{kanji:"入",level:"N5",onyomi:["ニュウ"],kunyomi:["はい(る)","い(れる)"],meaning:"vào; cho vào",exampleWord:"入る",exampleReading:"はいる",exampleMeaning:"đi vào",exampleSentence:"部屋に入ります。",sentenceTranslation:"Tôi đi vào phòng."},{kanji:"学",level:"N5",onyomi:["ガク"],kunyomi:["まな(ぶ)"],meaning:"học; việc học",exampleWord:"学校",exampleReading:"がっこう",exampleMeaning:"trường học",exampleSentence:"学校で日本語を勉強します。",sentenceTranslation:"Tôi học tiếng Nhật ở trường."},{kanji:"高",level:"N5",onyomi:["コウ"],kunyomi:["たか(い)"],meaning:"cao; đắt",exampleWord:"高い",exampleReading:"たかい",exampleMeaning:"cao; đắt",exampleSentence:"この山は高いです。",sentenceTranslation:"Ngọn núi này cao."},{kanji:"円",level:"N5",onyomi:["エン"],kunyomi:["まる(い)"],meaning:"yên; hình tròn",exampleWord:"百円",exampleReading:"ひゃくえん",exampleMeaning:"một trăm yên",exampleSentence:"これは百円です。",sentenceTranslation:"Cái này giá một trăm yên."},{kanji:"子",level:"N5",onyomi:["シ"],kunyomi:["こ"],meaning:"trẻ em; con",exampleWord:"子ども",exampleReading:"こども",exampleMeaning:"trẻ em",exampleSentence:"子どもが公園で遊んでいます。",sentenceTranslation:"Trẻ em đang chơi ở công viên."},{kanji:"外",level:"N5",onyomi:["ガイ"],kunyomi:["そと","ほか"],meaning:"ngoài; bên ngoài",exampleWord:"外",exampleReading:"そと",exampleMeaning:"bên ngoài",exampleSentence:"外で遊びます。",sentenceTranslation:"Tôi chơi ở bên ngoài."},{kanji:"八",level:"N5",onyomi:["ハチ"],kunyomi:["や(つ)","よう"],meaning:"tám",exampleWord:"八つ",exampleReading:"やっつ",exampleMeaning:"tám cái",exampleSentence:"八時に家を出ます。",sentenceTranslation:"Tôi ra khỏi nhà lúc tám giờ."},{kanji:"六",level:"N5",onyomi:["ロク"],kunyomi:["む(つ)","むい"],meaning:"sáu",exampleWord:"六つ",exampleReading:"むっつ",exampleMeaning:"sáu cái",exampleSentence:"六人います。",sentenceTranslation:"Có sáu người."},{kanji:"下",level:"N5",onyomi:["カ","ゲ"],kunyomi:["した","さ(がる)","くだ(る)"],meaning:"dưới; xuống",exampleWord:"下",exampleReading:"した",exampleMeaning:"phía dưới",exampleSentence:"机の下に猫がいます。",sentenceTranslation:"Có con mèo ở dưới bàn."},{kanji:"来",level:"N5",onyomi:["ライ"],kunyomi:["く(る)"],meaning:"đến; tới",exampleWord:"来る",exampleReading:"くる",exampleMeaning:"đến",exampleSentence:"友だちが来ます。",sentenceTranslation:"Bạn tôi sẽ đến."},{kanji:"気",level:"N5",onyomi:["キ"],kunyomi:[],meaning:"tinh thần; khí; cảm giác",exampleWord:"元気",exampleReading:"げんき",exampleMeaning:"khỏe; năng động",exampleSentence:"今日は元気です。",sentenceTranslation:"Hôm nay tôi khỏe."},{kanji:"小",level:"N5",onyomi:["ショウ"],kunyomi:["ちい(さい)","こ"],meaning:"nhỏ; bé",exampleWord:"小さい",exampleReading:"ちいさい",exampleMeaning:"nhỏ",exampleSentence:"小さい猫がいます。",sentenceTranslation:"Có một con mèo nhỏ."},{kanji:"七",level:"N5",onyomi:["シチ"],kunyomi:["なな(つ)","なの"],meaning:"bảy",exampleWord:"七つ",exampleReading:"ななつ",exampleMeaning:"bảy cái",exampleSentence:"七時に起きます。",sentenceTranslation:"Tôi thức dậy lúc bảy giờ."},{kanji:"山",level:"N5",onyomi:["サン"],kunyomi:["やま"],meaning:"núi",exampleWord:"山",exampleReading:"やま",exampleMeaning:"núi",exampleSentence:"山に登ります。",sentenceTranslation:"Tôi leo núi."},{kanji:"話",level:"N5",onyomi:["ワ"],kunyomi:["はな(す)","はなし"],meaning:"nói; câu chuyện",exampleWord:"話す",exampleReading:"はなす",exampleMeaning:"nói chuyện",exampleSentence:"日本語で話します。",sentenceTranslation:"Tôi nói bằng tiếng Nhật."},{kanji:"女",level:"N5",onyomi:["ジョ"],kunyomi:["おんな"],meaning:"phụ nữ; nữ",exampleWord:"女の人",exampleReading:"おんなのひと",exampleMeaning:"người phụ nữ",exampleSentence:"女の人は先生です。",sentenceTranslation:"Người phụ nữ là giáo viên."},{kanji:"北",level:"N5",onyomi:["ホク"],kunyomi:["きた"],meaning:"phía bắc",exampleWord:"北",exampleReading:"きた",exampleMeaning:"phía bắc",exampleSentence:"北へ行きます。",sentenceTranslation:"Tôi đi về phía bắc."},{kanji:"午",level:"N5",onyomi:["ゴ"],kunyomi:[],meaning:"giữa trưa; buổi trưa",exampleWord:"午後",exampleReading:"ごご",exampleMeaning:"buổi chiều",exampleSentence:"午後二時に会います。",sentenceTranslation:"Chúng ta gặp nhau lúc hai giờ chiều."},{kanji:"百",level:"N5",onyomi:["ヒャク"],kunyomi:[],meaning:"trăm",exampleWord:"百円",exampleReading:"ひゃくえん",exampleMeaning:"một trăm yên",exampleSentence:"百円あります。",sentenceTranslation:"Tôi có một trăm yên."},{kanji:"書",level:"N5",onyomi:["ショ"],kunyomi:["か(く)"],meaning:"viết; sách",exampleWord:"書く",exampleReading:"かく",exampleMeaning:"viết",exampleSentence:"名前を書きます。",sentenceTranslation:"Tôi viết tên."},{kanji:"先",level:"N5",onyomi:["セン"],kunyomi:["さき"],meaning:"trước; phía trước",exampleWord:"先生",exampleReading:"せんせい",exampleMeaning:"giáo viên",exampleSentence:"先生に質問します。",sentenceTranslation:"Tôi hỏi giáo viên."},{kanji:"名",level:"N5",onyomi:["メイ","ミョウ"],kunyomi:["な"],meaning:"tên; danh tiếng",exampleWord:"名前",exampleReading:"なまえ",exampleMeaning:"tên",exampleSentence:"名前を教えてください。",sentenceTranslation:"Xin hãy cho tôi biết tên."},{kanji:"川",level:"N5",onyomi:["セン"],kunyomi:["かわ"],meaning:"sông",exampleWord:"川",exampleReading:"かわ",exampleMeaning:"sông",exampleSentence:"川の水はきれいです。",sentenceTranslation:"Nước sông rất trong."},{kanji:"千",level:"N5",onyomi:["セン"],kunyomi:["ち"],meaning:"nghìn",exampleWord:"千円",exampleReading:"せんえん",exampleMeaning:"một nghìn yên",exampleSentence:"千円あります。",sentenceTranslation:"Tôi có một nghìn yên."},{kanji:"水",level:"N5",onyomi:["スイ"],kunyomi:["みず"],meaning:"nước",exampleWord:"水",exampleReading:"みず",exampleMeaning:"nước",exampleSentence:"水を飲みます。",sentenceTranslation:"Tôi uống nước."},{kanji:"半",level:"N5",onyomi:["ハン"],kunyomi:["なか(ば)"],meaning:"một nửa; rưỡi",exampleWord:"三時半",exampleReading:"さんじはん",exampleMeaning:"ba giờ rưỡi",exampleSentence:"三時半に帰ります。",sentenceTranslation:"Tôi về lúc ba giờ rưỡi."},{kanji:"男",level:"N5",onyomi:["ダン","ナン"],kunyomi:["おとこ"],meaning:"đàn ông; nam",exampleWord:"男の人",exampleReading:"おとこのひと",exampleMeaning:"người đàn ông",exampleSentence:"男の人が来ました。",sentenceTranslation:"Người đàn ông đã đến."},{kanji:"西",level:"N5",onyomi:["セイ","サイ"],kunyomi:["にし"],meaning:"phía tây",exampleWord:"西",exampleReading:"にし",exampleMeaning:"phía tây",exampleSentence:"西の町に住んでいます。",sentenceTranslation:"Tôi sống ở một thị trấn phía tây."},{kanji:"電",level:"N5",onyomi:["デン"],kunyomi:[],meaning:"điện",exampleWord:"電車",exampleReading:"でんしゃ",exampleMeaning:"tàu điện",exampleSentence:"電車で学校へ行きます。",sentenceTranslation:"Tôi đi đến trường bằng tàu điện."},{kanji:"校",level:"N5",onyomi:["コウ"],kunyomi:[],meaning:"trường học",exampleWord:"学校",exampleReading:"がっこう",exampleMeaning:"trường học",exampleSentence:"学校はここです。",sentenceTranslation:"Trường học ở đây."},{kanji:"語",level:"N5",onyomi:["ゴ"],kunyomi:["かた(る)"],meaning:"ngôn ngữ; lời nói",exampleWord:"日本語",exampleReading:"にほんご",exampleMeaning:"tiếng Nhật",exampleSentence:"日本語を勉強します。",sentenceTranslation:"Tôi học tiếng Nhật."},{kanji:"土",level:"N5",onyomi:["ド","ト"],kunyomi:["つち"],meaning:"đất; thứ bảy (trong tên ngày)",exampleWord:"土曜日",exampleReading:"どようび",exampleMeaning:"thứ bảy",exampleSentence:"土曜日に映画を見ます。",sentenceTranslation:"Tôi xem phim vào thứ bảy."},{kanji:"木",level:"N5",onyomi:["モク","ボク"],kunyomi:["き"],meaning:"cây; gỗ",exampleWord:"木",exampleReading:"き",exampleMeaning:"cây",exampleSentence:"木の下で休みます。",sentenceTranslation:"Tôi nghỉ dưới gốc cây."},{kanji:"聞",level:"N5",onyomi:["ブン","モン"],kunyomi:["き(く)"],meaning:"nghe; hỏi",exampleWord:"聞く",exampleReading:"きく",exampleMeaning:"nghe; hỏi",exampleSentence:"音楽を聞きます。",sentenceTranslation:"Tôi nghe nhạc."},{kanji:"食",level:"N5",onyomi:["ショク"],kunyomi:["た(べる)","く(う)"],meaning:"ăn; thức ăn",exampleWord:"食べる",exampleReading:"たべる",exampleMeaning:"ăn",exampleSentence:"ご飯を食べます。",sentenceTranslation:"Tôi ăn cơm."},{kanji:"車",level:"N5",onyomi:["シャ"],kunyomi:["くるま"],meaning:"xe; ô tô",exampleWord:"車",exampleReading:"くるま",exampleMeaning:"ô tô",exampleSentence:"車に乗ります。",sentenceTranslation:"Tôi lên ô tô."},{kanji:"何",level:"N5",onyomi:["カ"],kunyomi:["なに","なん"],meaning:"cái gì; bao nhiêu",exampleWord:"何",exampleReading:"なに",exampleMeaning:"cái gì",exampleSentence:"何を食べますか。",sentenceTranslation:"Bạn ăn gì?"},{kanji:"南",level:"N5",onyomi:["ナン"],kunyomi:["みなみ"],meaning:"phía nam",exampleWord:"南",exampleReading:"みなみ",exampleMeaning:"phía nam",exampleSentence:"南の町へ行きます。",sentenceTranslation:"Tôi đi đến thị trấn phía nam."},{kanji:"万",level:"N5",onyomi:["マン","バン"],kunyomi:[],meaning:"mười nghìn; vạn",exampleWord:"一万円",exampleReading:"いちまんえん",exampleMeaning:"mười nghìn yên",exampleSentence:"一万円あります。",sentenceTranslation:"Tôi có mười nghìn yên."},{kanji:"毎",level:"N5",onyomi:["マイ"],kunyomi:[],meaning:"mỗi; mọi",exampleWord:"毎日",exampleReading:"まいにち",exampleMeaning:"mỗi ngày",exampleSentence:"毎日日本語を勉強します。",sentenceTranslation:"Tôi học tiếng Nhật mỗi ngày."},{kanji:"白",level:"N5",onyomi:["ハク"],kunyomi:["しろ(い)"],meaning:"màu trắng",exampleWord:"白い",exampleReading:"しろい",exampleMeaning:"màu trắng",exampleSentence:"白いシャツを買いました。",sentenceTranslation:"Tôi đã mua một chiếc áo sơ mi trắng."},{kanji:"天",level:"N5",onyomi:["テン"],kunyomi:[],meaning:"trời; thiên nhiên",exampleWord:"天気",exampleReading:"てんき",exampleMeaning:"thời tiết",exampleSentence:"今日は天気がいいです。",sentenceTranslation:"Hôm nay thời tiết đẹp."},{kanji:"母",level:"N5",onyomi:["ボ"],kunyomi:["はは"],meaning:"mẹ",exampleWord:"母",exampleReading:"はは",exampleMeaning:"mẹ (của mình)",exampleSentence:"母は料理が上手です。",sentenceTranslation:"Mẹ tôi nấu ăn giỏi."},{kanji:"火",level:"N5",onyomi:["カ"],kunyomi:["ひ"],meaning:"lửa; thứ ba (trong tên ngày)",exampleWord:"火曜日",exampleReading:"かようび",exampleMeaning:"thứ ba",exampleSentence:"火曜日に学校へ行きます。",sentenceTranslation:"Tôi đi học vào thứ ba."},{kanji:"右",level:"N5",onyomi:["ウ","ユウ"],kunyomi:["みぎ"],meaning:"bên phải",exampleWord:"右",exampleReading:"みぎ",exampleMeaning:"bên phải",exampleSentence:"右に曲がってください。",sentenceTranslation:"Xin hãy rẽ phải."},{kanji:"読",level:"N5",onyomi:["ドク"],kunyomi:["よ(む)"],meaning:"đọc",exampleWord:"読む",exampleReading:"よむ",exampleMeaning:"đọc",exampleSentence:"本を読みます。",sentenceTranslation:"Tôi đọc sách."},{kanji:"友",level:"N5",onyomi:["ユウ"],kunyomi:["とも"],meaning:"bạn bè",exampleWord:"友だち",exampleReading:"ともだち",exampleMeaning:"bạn bè",exampleSentence:"友だちと話します。",sentenceTranslation:"Tôi nói chuyện với bạn."},{kanji:"左",level:"N5",onyomi:["サ"],kunyomi:["ひだり"],meaning:"bên trái",exampleWord:"左",exampleReading:"ひだり",exampleMeaning:"bên trái",exampleSentence:"左に曲がってください。",sentenceTranslation:"Xin hãy rẽ trái."},{kanji:"休",level:"N5",onyomi:["キュウ"],kunyomi:["やす(む)"],meaning:"nghỉ ngơi",exampleWord:"休む",exampleReading:"やすむ",exampleMeaning:"nghỉ ngơi",exampleSentence:"日曜日に休みます。",sentenceTranslation:"Tôi nghỉ vào chủ nhật."},{kanji:"父",level:"N5",onyomi:["フ"],kunyomi:["ちち"],meaning:"cha; bố",exampleWord:"父",exampleReading:"ちち",exampleMeaning:"cha (của mình)",exampleSentence:"父は会社で働いています。",sentenceTranslation:"Bố tôi đang làm việc ở công ty."},{kanji:"雨",level:"N5",onyomi:["ウ"],kunyomi:["あめ"],meaning:"mưa",exampleWord:"雨",exampleReading:"あめ",exampleMeaning:"mưa",exampleSentence:"雨が降っています。",sentenceTranslation:"Trời đang mưa."}],Nv={日:"Nhật",一:"Nhất",国:"Quốc",人:"Nhân",年:"Niên",大:"Đại",十:"Thập",二:"Nhị",本:"Bản",中:"Trung",長:"Trường",出:"Xuất",三:"Tam",時:"Thời",行:"Hành",見:"Kiến",月:"Nguyệt",分:"Phân",後:"Hậu",前:"Tiền",生:"Sinh",五:"Ngũ",間:"Gian",上:"Thượng",東:"Đông",四:"Tứ",今:"Kim",金:"Kim",九:"Cửu",入:"Nhập",学:"Học",高:"Cao",円:"Viên",子:"Tử",外:"Ngoại",八:"Bát",六:"Lục",下:"Hạ",来:"Lai",気:"Khí",小:"Tiểu",七:"Thất",山:"Sơn",話:"Thoại",女:"Nữ",北:"Bắc",午:"Ngọ",百:"Bách",書:"Thư",先:"Tiên",名:"Danh",川:"Xuyên",千:"Thiên",水:"Thủy",半:"Bán",男:"Nam",西:"Tây",電:"Điện",校:"Hiệu",語:"Ngữ",土:"Thổ",木:"Mộc",聞:"Văn",食:"Thực",車:"Xa",何:"Hà",南:"Nam",万:"Vạn",毎:"Mỗi",白:"Bạch",天:"Thiên",母:"Mẫu",火:"Hỏa",右:"Hữu",読:"Độc",友:"Hữu",左:"Tả",休:"Hưu",父:"Phụ",雨:"Vũ"},kv=yv.map(n=>{const e=Nv[n.kanji];if(!e)throw new Error(`Thiếu âm Hán-Việt cho Kanji ${n.kanji}`);return{...n,hanViet:e}});function $g(n){return n==="N5"?kv:n==="N4"?xv:[]}function Is(n){return n==="N1"?1232:n==="N2"||n==="N3"?367:$g(n).length}async function bv(n){if(n==="N1"){const{N1_KANJI_ENTRIES:t}=await nt(async()=>{const{N1_KANJI_ENTRIES:i}=await import("./kanjiN1-Dolia4hS.js");return{N1_KANJI_ENTRIES:i}},[]);return t}if(n==="N2"){const{N2_KANJI_ENTRIES:t}=await nt(async()=>{const{N2_KANJI_ENTRIES:i}=await import("./kanjiN2-CfKbKh8K.js");return{N2_KANJI_ENTRIES:i}},[]);return t}const{N3_KANJI_ENTRIES:e}=await nt(async()=>{const{N3_KANJI_ENTRIES:t}=await import("./kanjiN3-Bcy9Pz-z.js");return{N3_KANJI_ENTRIES:t}},[]);return e}const Tv={日:["M31.5,24.5c1.12,1.12,1.74,2.75,1.74,4.75c0,1.6-0.16,38.11-0.09,53.5c0.02,3.82,0.05,6.35,0.09,6.75","M33.48,26c0.8-0.05,37.67-3.01,40.77-3.25c3.19-0.25,5,1.75,5,4.25c0,4-0.22,40.84-0.23,56c0,3.48,0,5.72,0,6","M34.22,55.25c7.78-0.5,35.9-2.5,44.06-2.75","M34.23,86.5c10.52-0.75,34.15-2.12,43.81-2.25"],一:["M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49"],国:["M19,16.82c1.09,1.09,1.61,2.51,1.61,4.41c0,14.65-0.22,44.9-0.22,71.53c0,1.95-0.06,3.86-0.09,5.75","M21.52,18.67C41.38,16.75,74.03,13.5,85,13.5c3.38,0,5,1.85,5,5.25c0,15.36-0.04,47.89-0.08,70.62c0,1.68,0,3.31,0,4.88","M35.12,33.88c1.32,0.28,4.2,0.44,5.51,0.28c10.47-1.29,20.62-2.54,28.62-3.13c2.02-0.15,3.88-0.19,5.56,0.04","M52.8,34.89c0.96,0.97,1.47,2.48,1.47,3.81c0,3.99-0.13,24.74-0.09,33.55","M37.58,52.16c1.79,0.22,3.41,0.14,5.36-0.08c7.56-0.83,17.56-1.99,25.38-2.8c1.25-0.13,4.02-0.15,5.89,0.17","M31.08,75.14c1.54,0.36,3.85,0.28,5.19,0.16c9.98-0.92,25.85-2.67,37.03-3.54c2.15-0.17,5.04-0.18,6.12,0.13","M67.75,56.62c3,1.75,6.12,5.12,8,8.38","M21.5,93.01c14.25-0.51,48.38-1.89,67-2.51"],人:["M54.5,20c0.37,2.12,0.23,4.03-0.22,6.27C51.68,39.48,38.25,72.25,16.5,87.25","M46,54.25c6.12,6,25.51,22.24,35.52,29.72c3.66,2.73,6.94,4.64,11.48,5.53"],年:["M40.01,11.89c0.24,1.61-0.01,2.86-0.84,4.46c-2.53,4.84-6.91,11.4-15.86,19.62","M39.13,23.62c2.25,0.38,4.4,0.18,5.79,0.03c11.7-1.27,21.33-2.9,33.22-4.07c2.3-0.23,4.2,0,5.35,0.26","M30.13,43.59c1.36,0.33,3.87,0.46,5.21,0.33c10.91-1.05,28.53-3.42,40.78-4.26c2.26-0.15,3.63,0.16,4.76,0.32","M33.75,44.5c1,1.25,1,1.97,1.01,3.5C34.8,52.33,35,65.29,35,66.25","M13.88,67.74c1.97,0.47,5.61,0.66,7.57,0.47c20.21-2.03,36.35-4.62,66.65-5.31c3.29-0.08,5.26,0.22,6.91,0.46","M56.56,25.46c1.12,1.12,1.79,3.54,1.79,4.94c0,0.89-0.05,44.26-0.13,61.6c-0.01,3.12-0.03,5.39-0.05,6.38"],大:["M19.38,48.25c1.49,0.51,5.03,0.89,7.6,0.49C41.12,46.5,63,43,77.19,42.44c2.7-0.11,4.87-0.06,7.31,0.33","M49.5,18c0.88,2.12,1.03,4.16,0.99,6.32C50,57,37.75,81.12,18,91.75","M49.5,46c9,10.5,28.5,36.25,37.49,43.28c3.06,2.39,5.62,3.75,7.01,3.97"],十:["M11.88,50.98c3.18,0.89,6.62,0.61,9.87,0.35c19.92-1.58,45.23-4.76,63.38-5.82c3.85-0.23,7.23-0.07,11,0.56","M52.22,11.63c1.4,1.4,2.2,3.96,2.2,6.26c0,1.13-0.03,51.22-0.19,73.41c-0.03,3.96-0.06,6.83-0.08,8.08"],二:["M25.25,32.4c1.77,0.37,4.78,0.56,6.55,0.37c10.82-1.15,28.82-3.4,41.24-3.76c2.95-0.09,4.73,0.18,6.21,0.36","M12,80.75c2.37,0.5,6.73,0.67,9.09,0.5c23.79-1.75,45.04-4.12,67.49-4.74c3.95-0.11,6.32,0.24,8.3,0.49"],本:["M20.5,33.5c1.93,0.62,4.91,1.07,8.1,0.75C42.43,32.88,66,30.75,79.64,30c3.2-0.18,7.22,0.25,9.23,0.5","M52.1,11.12c1.25,1.25,2.05,3.23,2.05,4.99c0,0.84,0,57.16-0.02,76.76c-0.01,3.96-0.01,6.42-0.02,6.62","M51.75,33.5c0,1-0.41,2.22-1.29,3.88C43.62,50.25,30.12,65.5,13.25,75.5","M54.75,35.5c4.92,5.74,23.48,23.33,32.85,31.27c2.58,2.18,5.16,4.41,8.52,5.23","M33.88,73.92c1.5,0.46,2.74,0.75,5.3,0.59c9.95-0.63,21.2-2.13,27.96-2.95c1.93-0.23,3.62-0.31,6-0.02"],中:["M19.89,36.87c1,1,1.74,2.25,2.01,3.65c1.13,5.71,2.58,13.06,4.17,22.97c0.27,1.68,0.55,4.43,0.83,6.26","M23.33,39.51C37.12,37.62,70.88,34,84,33.24c4.38-0.25,6,1.14,5.12,4.42c-1.53,5.7-5.61,20.18-6.12,22.09","M27.74,64.84C40.12,63.62,61.86,62.2,79,60.77c2.36-0.2,5.75-0.27,7.25-0.27","M52.5,11.5c1.44,1.44,2.25,3.5,2.25,5.06c0,0.9,0.06,56.6-0.15,76.69c-0.03,3.3-0.07,5.6-0.1,6.5"],長:["M34,14.75C35.25,16,36,18,36,19.5s0,33.5,0,35.75","M37.75,16c9.6-0.15,21.73-3.26,26.63-4.2c1.97-0.38,3.9-0.41,5.87,0.06","M37.25,29.5C48.12,28.25,57,27,64,25.72c1.96-0.36,3.76-0.25,5.25,0.06","M37.5,42.5c8.88-0.86,21.62-2.62,26.75-3.53c1.97-0.35,3.88-0.32,5.75,0","M10.88,58.23c3.14,0.86,6.44,0.68,9.62,0.29c19.73-2.35,44.86-6.1,65-7.61c2.97-0.22,5.7-0.08,8.63,0.4","M31.25,60.25c0.94,0.94,1.39,2.38,1.39,4c0,11.82-0.7,28.19-0.7,30.19s1.65,3.14,3.74,1.64c2.09-1.5,17.25-11.09,20.03-12.59","M76.52,55.25c0.23,1.25-0.33,2.45-1.05,3.41C73.5,61.25,69.62,65,64.62,68.75","M46.5,62.25c8.21,0,34.52,25.9,44.28,29.5C93.12,92.61,94.51,93,97,93.5"],出:["M52.76,13.38c1.42,1.42,1.86,2.91,1.86,5.31c0,3.18,0.19,61.81,0.19,68.31","M29.02,36.13c0.98,1.12,1.23,2.87,1.06,4.04c-0.4,2.82-1.02,7.67-2.78,13.4c-0.43,1.41,0.07,2.84,1.55,2.39c10.61-3.24,33.9-5.33,55.97-6.28","M86.31,30.63c0.94,1.37,1.17,3,0.94,4.87c-0.62,5.12-0.86,7.07-1.66,13.48c-0.15,1.19-0.34,1.9-0.51,3.4","M25.27,71.13c1.11,1.11,1.6,2.74,1.31,4.29c-0.53,2.8-1.27,8.92-3.03,14.65c-0.43,1.41,0.57,3.11,2.05,2.64c12.9-4.08,41.9-6.21,59.47-7.03","M85.06,66.88c1.06,1.49,1.56,3.12,1.44,5.37c-0.27,4.8-0.23,9.14-0.45,13.51c-0.08,1.54-0.17,3.17-0.3,4.99"],三:["M27.5,23.65c3.09,0.73,6.29,0.36,9.4,0.06c10.2-1,27-2.94,38.97-3.57c3.06-0.16,6.09-0.2,9.14,0.23","M28.75,55.14c3.13,0.76,6.46,0.43,9.64,0.2c10.03-0.72,23.97-2.63,34.73-3.12c2.7-0.12,5.45-0.16,8.13,0.3","M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,61.12-4.07c3.63-0.13,7.2-0.1,10.75,0.78"],時:["M16,29.84c0.75,0.66,1.21,1.62,1.21,3.07c0,1.18-0.16,30.08-0.21,40.85c-0.01,2.42-0.02,3.95-0.02,4.08","M17.78,30.74c4.65-0.63,16.12-2.07,17.6-2.25c1.52-0.18,3,1.5,2.88,2.57c-0.24,2.17-0.36,24.9-0.35,40.79c0,1.63-0.12,3.35-0.12,4.43","M18.75,52c4.5-0.75,13.5-2.12,18.22-2.35","M17.8,74.52c6.2-0.92,11.45-1.89,18.94-2.7","M51.44,29.03c1.37,0.44,3.63,0.34,5,0.19c9.79-1.09,16.34-2.34,25.62-3.08c2.27-0.18,3.9-0.04,5.04,0.18","M67.59,11.37c0.89,0.9,1.59,2.24,1.59,3.75c0,8.39,0.03,27.02,0.03,27.6","M45.38,45.35c1.49,0.44,4.21,0.59,5.71,0.44c11.29-1.16,25.66-3.29,39.2-3.99c2.48-0.13,3.97,0.21,5.21,0.43","M46,60.99c1.43,0.46,4.04,0.58,5.49,0.46c12.01-1.07,26.89-3.07,39.07-3.89c2.38-0.16,4.41,0.22,5.6,0.44","M78.07,46.08c1.11,1.11,1.66,2.56,1.71,5.06c0.23,12.03-0.09,34.43-0.09,38.52c0,9.83-5.42,2.19-7.66-0.04","M56.75,70.38c2.87,1.76,6.55,6.38,7.27,9.12"],行:["M32.49,12c-0.12,1-0.45,1.9-1.1,2.62C28.29,18.06,22.2,22.6,12.5,28","M36.5,31.75c0.07,0.73,0.08,2.28-0.39,3.18C32.12,42.5,23.83,52.5,11,62.75","M25.57,51.75c0.9,0.9,1.23,2.25,1.23,3.26c0,0.72,0.04,24.47-0.07,35.49c-0.02,2.19-0.04,3.87-0.07,4.75","M50.5,18.45c1.44,0.35,3.81,0.52,5.23,0.35c7.14-0.8,16.01-2.43,24.49-3.06c2.38-0.18,3.83-0.06,5.02,0.11","M43.13,41.42c1.5,0.38,4.27,0.58,5.76,0.38c12.86-1.67,28.86-4.05,41.85-5.38c2.49-0.26,4.01,0.18,5.26,0.37","M71.52,41.33c1.26,1.26,1.76,2.79,1.76,5.27c0,14.56-0.26,38.66-0.26,43.62c0,8.03-7.21-0.5-8.71-1.75"],見:["M32.5,15.46c0.96,0.96,1.18,2.1,1.18,3.52c0,1.12,0.07,27.43-0.02,39.27c-0.02,3.12-0.02,5.21,0.02,5.5","M34.65,17.15c9.23-1.27,22.23-2.65,31.1-3.65c2.99-0.34,4.26,1.01,4.26,3.55c0,2.5-0.1,28.08-0.14,38.96c-0.01,2.91-0.02,4.75-0.02,4.79","M34.84,31.1c7.28-0.6,25.03-2.98,33.9-3.38","M34.86,44.63C43.38,44,59,42.12,68.6,41.51","M34.71,59.66C44.5,59,58.38,57.5,68.45,57.03","M41.99,66.75c0.26,1.5,0.01,2.99-0.41,4.04c-2.7,6.83-13.83,20.83-28.41,27.87","M54.49,61.37c1.07,1.07,1.33,2.59,1.38,4.43c0.2,8.19,0.04,6.2,0.04,18.2c0,10.12,1.23,11.53,18.54,11.53c18.81,0,19.81-1.53,19.81-10.12"],月:["M34.25,16.25c1,1,1.48,2.38,1.5,4c0.38,33.62,2.38,59.38-11,73.25","M36.25,19c4.12-0.62,31.49-4.78,33.25-5c4-0.5,5.5,1.12,5.5,4.75c0,2.76-0.5,49.25-0.5,69.5c0,13-6.25,4-8.75,1.75","M37.25,38c10.25-1.5,27.25-3.75,36.25-4.5","M37,58.25c8.75-1.12,27-3.5,36.25-4"],分:["M41.12,19.38c0.25,1.24-0.44,3.01-1.1,4.08C34.31,32.72,27.13,40.62,13,51.25","M54.69,13.75c7.56-0.12,20.68,19.17,29.41,25.95c3.07,2.39,6.02,4.05,10.4,5.3","M29.35,55.37c2.42,0.83,4.97,0.75,7.42,0.37c11.06-1.7,28.87-5.3,34.1-5.76c3.69-0.33,5.08,1.48,4.88,3.77c-0.54,6.05-5.94,29.03-10.5,36.3c-4.99,7.96-5.74,4.21-9.84-0.49","M49.12,57.25c0.15,1.49,0.06,2.72-0.56,4.08C43.5,72.5,35.75,82,22.5,90.75"],後:["M34.25,18.38c0,1.3-0.24,2.26-0.93,3.05c-3.57,4.07-8.94,8.7-15.91,13.39","M38.75,36.62c0.14,1.32-0.42,2.67-1.13,3.79c-3.45,5.4-11.43,14.17-22.37,22.71","M28.4,54.36c0.81,0.81,1.38,2.02,1.38,3.28c0,0.68,0.03,25.57-0.07,35.86c-0.02,1.74-0.04,3.05-0.05,3.75","M61.16,12.62c0.29,1.07,0.21,2.43-0.39,3.54c-2.52,4.6-6.1,9.01-9.88,12.93c-1.01,1.05-1.26,2.17,0,2.68c2.96,1.19,6.3,3.11,8.88,5.07","M76.35,20.12c0.27,1.25-0.3,2.56-1,3.31c-7.6,8.19-16.6,16.57-26.61,25.32c-1.25,1.1-0.74,1.76,0.74,1.41C55.72,48.69,74.5,44.4,82.5,43","M77.88,36.25c3.66,2.21,9.46,9.07,10.38,12.5","M57.75,53c0.09,1.13,0.02,2.27-0.4,3.33c-2.2,5.51-7.08,13.22-15.6,20.92","M59.31,59.82c1.17,0.13,2.31,0.02,3.29-0.09c2.65-0.29,9.84-1.39,13.62-2.29c2.59-0.62,3.24,0.68,2.67,2.4C75.25,70.75,59.25,88.88,43.02,96.5","M54.75,67.5c2.52,0,19.5,15.75,31.17,24.23c2.31,1.68,4.74,3.38,7.58,4.01"],前:["M33.5,14.5c3.34,2.07,8.64,8.5,9.48,11.72","M72.67,12c0.26,1.14,0.07,2.23-0.52,3.19c-2.12,3.41-6.02,8.65-8.6,11.31","M13.38,33.24c2.63,0.72,7.46,0.94,10.08,0.72c21.67-1.83,39.8-3.58,62.68-4.61c4.37-0.2,7.01,0.34,9.2,0.7","M24.65,45.46c1.1,1.29,1.63,2.92,1.63,4.17c0,3.05,0.1,28.65,0.08,40.62c0,3.23-0.03,5.46-0.1,6","M27.01,46.8c2.3-0.41,13.37-2.3,17.2-2.9c2.2-0.34,3.51,1.1,3.51,3.24c0,1.02-0.16,30.82-0.16,44.63c0,5.48-3.79,2.98-5.93,0.53","M27.65,60.01c5.72-0.76,13.63-1.81,18.59-2.32","M27.57,73.47c4.41-0.51,13.3-1.54,18.4-1.89","M62.27,47.58c1.2,1.2,1.76,2.67,1.76,4.58c0,8.93-0.01,15.1-0.09,18.59c-0.04,1.49-0.09,2.76-0.16,4.05","M78.85,39.25c1.26,1.26,2.01,2.88,2.01,5.02c0,14.56-0.01,42.91-0.01,47.87c0,8.62-5.96,1-7.46-0.25"],生:["M31.26,25.89c0.36,1.36,0.35,2.65-0.05,3.79c-2.34,6.69-7.24,17.22-14.96,24.19","M31.13,40.67c2.37,0.33,4.03,0.07,5.64-0.12c9.5-1.1,25.15-4.12,35.35-5.83c2.51-0.42,4.86-0.73,7.38-0.33","M52.31,12.63c1.28,1.28,2.01,3.12,2.01,5.23c0,4.01,0,65.14,0,69.77","M29.38,64.03c2.64,0.67,5.38,0.31,8.04-0.02C49.45,62.51,62.16,61,72.5,59.86c2.38-0.26,4.99-0.76,7.38-0.23","M15.75,90.25c3.04,0.75,6.21,0.94,8.4,0.8C40.62,90,68.12,86.5,83.3,85.75c3.63-0.18,7.68,0,10.07,0.73"],五:["M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2","M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59","M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5","M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39"],間:["M18.64,15.3c0.71,0.71,1.18,1.82,1.18,3.43c0,3.89-0.05,56.65-0.19,72.77c-0.02,1.92-0.03,4.03-0.05,4.65","M21.01,16.81c5.75-0.6,18.73-2.74,20.5-2.84c1.85-0.1,2.86,0.28,2.9,2.02c0.06,2.75-0.5,16.1-0.85,20.76c-0.12,1.55-0.19,2.57-0.19,2.7","M20.95,27.27c5.99-0.61,14.92-2.02,21.88-2.6","M21.02,39.04c8.11-1.19,14.14-2.1,21.31-2.64","M63.19,13.1c0.98,0.98,1.34,2.15,1.34,2.97c0,5.8-0.08,12.65-0.06,18.93c0.01,2.01,0.02,3.4,0.06,3.58","M65.32,14.77c5.97-0.68,20.69-3.19,22.38-3.28c1.8-0.09,2.81,0.88,2.81,2.82c0,17-0.22,66.12-0.22,78.44c0,10.5-6.35,1.36-7.72,0.23","M65.63,24.79c4.49-0.42,19.73-1.99,23.35-1.99","M65.22,36.07c6.41-0.32,16.53-1.32,23.49-1.81","M40.56,50.95c0.74,0.74,1.04,1.93,1.04,2.99c0,0.83-0.08,20.84-0.05,29.06c0.01,2.25,0.02,2.77,0.05,3","M42.26,52.09c5.56-0.48,19.71-1.98,21.3-2.1c1.68-0.13,2.76,1.46,2.63,2.24c-0.21,1.24-0.41,20.66-0.48,29.02c-0.02,2.29-0.03,3.8-0.03,3.97","M42.64,66.6c5.11-0.48,17.36-1.73,21.88-2.07","M42.25,82.8c5.13-0.3,17-1.55,22.26-2.05"],上:["M52.31,15.88c1.15,1.15,2.01,3.12,2.01,5.12c0,0.82-0.22,63.62-0.25,64.63","M58,44.75c7-0.62,14.25-2.5,17.75-3c1.38-0.2,3.5-0.38,4.75,0","M13.38,88.28c3.6,1.15,7.45,0.62,11.13,0.34c16.23-1.23,41.16-2.66,60.24-2.92c3.65-0.05,7.47-0.32,11,0.82"],東:["M30.63,25.23c2.36,0.62,4.86,0.47,7.25,0.22c8.24-0.86,22.7-2.7,32.4-3.57c2.38-0.21,4.51-0.14,6.85,0.22","M26.77,37.86c1.03,1.03,1.78,2.05,2.07,3.44c0.86,4.14,3.61,16.02,4.97,21.91c0.43,1.87,0.72,3.14,0.76,3.36","M29.55,39.31c14.7-2.12,34.45-4.37,48.18-5.5c2.89-0.24,4.02,2.01,3.49,4.2c-1.33,5.48-2.84,12.21-5.27,19.87c-0.52,1.65-1.08,3.3-1.7,4.94","M32.25,51.07c8.12-0.88,37.75-4.12,45.57-4.4","M35.76,63.99c8.99-1.05,28.37-2.68,38.3-3.23","M51.25,12.32c1.5,1.5,2.25,3.5,2.25,5.25c0,4.5,0.06,55.21-0.14,75.75c-0.04,3.7-0.07,5.29-0.11,6.25","M51.62,63.94c-0.24,1.91-0.81,2.76-1.27,3.45c-6.59,9.83-20.19,21.12-31.6,26.42","M55,64.44c7.5,7.2,21.77,17.49,29.78,22.16c2.81,1.64,6.1,3.51,9.34,4.09"],四:["M14.5,31.48c1.51,1.51,2.25,3.27,2.53,5.2c1.14,7.9,2.61,25.18,4.39,40.83c0.29,2.55,0.34,3.81,0.64,6.24","M17.85,34.04c21.65-1.92,51.52-3.92,67.82-4.3c4.85-0.11,6.31,2.62,6.04,5.38c-0.9,9.02-4.17,28.29-6.41,39.62c-0.49,2.49-0.94,4.6-1.3,6.13","M40.5,36c0.08,0.64,0.12,1.65-0.16,2.57c-2.22,7.3-5.1,14.55-13.35,22.68","M59.75,34.25c0.8,1.05,1.44,2.29,1.49,3.92c0.11,3.62,0.05,7.05,0.05,9.89c0,6.94,0.71,7.54,9.47,7.54c4.99,0,8.86-0.72,10.25-1.72","M22.73,79.32c13.77-0.57,43.64-1.8,61.18-2.08"],今:["M49.42,14.25c0.1,1.11-0.11,2.93-0.71,4.47C44.5,29.5,32,47.25,11.5,61.75","M50.66,18.99c6.1,7.28,32.37,31.03,39.1,36.36c2.28,1.81,5.21,2.58,7.49,3.09","M39.23,50.26c1.27,0.24,2.64,0.37,4.13,0.18c5.39-0.68,11.02-1.69,15.86-2.31c1.8-0.23,3.66-0.38,4.8-0.08","M33.25,67.75c2.12,0.38,3.57,0.61,6,0.25c6.31-0.93,18.5-3.25,25.24-4.44C68.48,62.85,70,65,68,68.75C63.33,77.5,58.75,85,53,94.5"],金:["M51.75,11.88c0.25,1.52-0.22,3.57-0.8,4.84C47.73,23.79,33.13,47.1,14.5,58","M52.25,18.25c9.5,7.5,34.14,30.88,37.21,32.67c3.12,1.82,4.14,2.66,5.54,2.83","M34.02,47.08c1.69,0.65,3.85,0.36,5.6,0.21c6.91-0.6,14.33-1.69,23.99-2.64c2.07-0.2,4.1-0.4,6.15,0.12","M30.18,64.96c1.95,0.67,4.47,0.31,6.47,0.12c9.24-0.87,17.42-1.58,31.35-2.53c2.3-0.16,4.68-0.36,6.96,0.08","M51.47,48.82c0.89,0.85,0.89,3.76,0.89,4.43c0,3.64,0.27,38.71,0.22,39.82","M31,74.75c3.25,3,7.48,9.27,8.5,12","M73.01,72.11c0.24,1.14,0.11,2.46-0.54,3.51C70.38,79,66.44,83.22,63,86","M18.5,94.86c2.88,1.01,6.41,0.4,9.37,0.15c16.55-1.42,32.95-2.12,51.51-3c3.13-0.15,6.32-0.27,9.38,0.59"],九:["M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75","M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12"],入:["M54.75,48.75c-0.5,2-1.1,3.2-2.07,4.62C44.22,65.8,27.98,81.44,14.5,88","M36.5,20c8.25,1.38,15.12,34,48.81,62.08c2.71,2.26,5.56,4.8,9.44,6.42"],学:["M29.5,17.25c3.5,3,6.5,7.25,7.75,9.75","M49,12c1.25,2,4.75,8.25,5.25,11.5","M75,11c0.25,1.75-0.12,2.75-0.75,4.25c-1.29,3.1-4.25,7.38-6.5,9.75","M21.25,33.75c-0.12,4.75-2,12.5-3.75,16.25","M23.5,36.5c17-1.62,42.38-5.5,60-5.75c9.5-0.13,4.12,5.12,0,9","M37.25,46.5c1,0.25,3.75,0.25,5.5-0.25s18.25-4,20-4s2.75,0.75,1,2.25S54.5,53.5,53,54.75","M50.75,55.75c4,8.75,7.18,24.67,1.75,38c-2.75,6.75-7.75,1.25-9.75-2","M15.75,67.75c1.75,1,4.64,1.36,7.5,1c15.88-2,44.43-6.25,61.37-5.5c2.5,0.11,4.72,0.25,6.39,1"],高:["M52.47,11.75c1.08,1.08,1.48,2.25,1.48,4.22c0,1.53-0.12,4.28-0.12,5.45","M22.9,25.7c2.68,0.3,4.96,0.26,7.47-0.04c14.76-1.78,35.83-4.16,49.3-5.17c2.89-0.22,4.99-0.12,6.81,0.33","M36.25,34.75c1,0.63,1.5,1.5,1.78,2.89c0.72,3.59,1.36,7.37,2.05,11.85c0.2,1.3,0.17,1.82,0.44,3.01","M39.05,36.33c9.95-1.71,23.99-3.65,29.61-4.1c2.96-0.23,3.83,1.02,3.14,3.31c-0.88,2.93-2.17,7.01-3.32,10.2","M41.28,49.94c6.57-0.42,16.36-1.87,25.72-2.71c1.3-0.12,2.59-0.22,3.85-0.31","M21,60.25c1.31,1.31,1.9,2.76,2.21,5c0.79,5.62,2.21,18.19,3.16,26.99c0.15,1.39,0.28,2.67,0.38,3.76","M24.06,64c16.08-1.51,58.63-6.55,60.19-6.75c3.75-0.5,6,1.5,5.25,6.25c-1.49,9.45-2.62,19.62-5.25,28.25c-2.05,6.75-5.38,2.5-7.8,0","M41.5,71.68c0.66,0.66,1.16,1.63,1.31,2.47c0.89,2.82,1.58,7.24,2.39,11.81c0.21,1.16,0.4,1.78,0.56,2.79","M44.02,73.08c6.79-1.36,17.1-2.86,20.92-3.35c1.81-0.23,3.31,1.02,3.13,2.5c-0.35,2.92-1.96,8.31-3.12,11.75","M46.44,87.05c4.61-0.4,11.01-1.31,17.32-1.94c0.88-0.09,1.77-0.17,2.65-0.26"],円:["M21.75,19.8c0.91,0.91,1.47,3.23,1.5,5.45c0.2,13.9,0.03,47.69,0.03,62.5c0,2-0.03,4.99-0.03,6","M24.06,21.56c15.07-1.68,49.46-5.58,57.92-6.31c2.9-0.25,4.78,1.88,4.78,4.27c0,13.48,0,53.21,0,67.48c0,9.75-4.25,6.5-8.5,1.5","M52.25,20.75c0.88,0.88,1.5,2,1.5,3.71c0,6.76,0,27.54,0,31.04","M24.75,59.75c14.62-1.75,43-4.25,60.5-5.25"],子:["M33.28,19.04c1.84,0.71,3.7,0.86,5.4,0.63c4.95-0.67,27.95-4.58,29.86-4.92c3.46-0.62,4.06,1.36,2.11,3.58c-1.95,2.22-11.41,13.17-16.35,17.19","M52.48,37.74c6.42,2.97,11.75,30.73,5.24,52.57c-2.8,9.38-8.09,2.96-10.47,0.99","M12.25,51.48c3.75,1.14,8.79,1.03,12.48,0.49c16.77-2.47,42.86-5.84,58.53-6.75c4.26-0.25,9.11-0.34,13.11,0.57"],外:["M35.44,15.75c0.53,1.77,0.62,3.56,0.13,5.33C33.25,29.5,26.75,44.75,16.5,55","M36.72,28.81c1.47,0.25,3.12,0.16,4.56-0.14c3.52-0.72,5.83-1.04,9.45-2.2c3.61-1.17,4.39,1.7,3.77,3.54c-5.46,16.06-22.18,50.32-39.75,58.5","M27.5,47c3.71,1.68,9.57,6.89,10.5,9.5","M65.56,12.13c1.09,1.09,1.76,2.87,1.76,5.25c0,0.78-0.07,54.62-0.19,73.62c-0.02,3.16-0.04,5.33-0.06,6.13","M71.5,42.5c7.85,3.75,20.29,15.42,22.25,21.25"],八:["M37.22,45c0.28,1.5,0.2,3.21-0.86,5.48c-4.23,9.02-11.48,20.4-24.1,32.02","M48,27.25c9.38,0.25,21.12,30,37.27,45.72c3.79,3.69,6.73,5.66,9.98,7.03"],六:["M51.87,17.5c1.78,1.78,2.71,3.48,2.71,6.5c0,6.46,0.12,9.16,0.12,14.35","M13.5,42.13c3.27,0.74,7.11,0.89,9.93,0.64c21.56-1.9,41.78-5.02,61.41-5.47c4.8-0.11,7.49,0.31,11.06,1.07","M38.11,58.6c0.51,1.37,0.42,3.67-0.49,5.29C33.38,71.38,24,82.38,15.41,88.75","M70.16,59.92c9.96,8.61,18.18,18.54,23.16,28.99"],下:["M13.25,22.5c0.94,0.23,5.18,0.96,7.74,0.75c17.87-1.5,46.54-4.75,66.38-4.75c2.92,0,6.42,0.75,7.88,1.25","M52.97,23.25c0.93,1.07,1.56,2.75,1.56,5.3c0,8.65-0.2,39.42-0.27,57.2c-0.02,3.86-0.02,5.89-0.02,8.25","M67.83,37.17C72.75,39.5,79.88,47.62,82,52.12"],来:["M25.54,28.33c1.61,0.39,4.58,0.53,6.19,0.39c16.32-1.46,27.01-3.46,43.69-3.67c2.69-0.03,4.31,0.18,5.65,0.38","M30.12,37.62c2.85,2.07,7.16,7.91,7.88,11.12","M74.52,33c0.08,0.98-0.11,1.9-0.58,2.77c-1.33,3.04-4.7,7.77-9.06,10.86","M16.62,57c2.28,0.5,4.9,0.74,8.42,0.5c14.81-1,39.08-3.5,58.03-4.25c3.54-0.14,6.33,0.25,8.55,0.5","M51.67,10.75c1.33,1,2.18,2.75,2.18,4.5c0,0.9,0.06,58.96-0.17,78c-0.03,2.77-0.07,4.71-0.1,5.5","M49.75,56.5c0,1.5-0.44,2.48-0.82,3.11C42.37,70.49,29,83.75,15.75,90.5","M55,56.25c4.38,3.88,19.75,19,29.73,26.28c2.82,2.06,6.52,4.5,10.02,5.22"],気:["M37.75,9.25c0.25,1.62-0.25,2.75-1,4.25C35.63,15.74,28,25.25,24,29","M36.5,21.25c1.33-0.03,3.29-0.05,4.8-0.32c9.2-1.68,18.17-3.46,26.98-5.27c1.63-0.33,3.71-0.64,5.21-0.91","M31.25,32.75c1.5,0.38,3.3,0.26,4.96,0.08c7.67-0.83,19.54-2.58,29.14-4.39c1.94-0.37,3.64-0.41,4.91-0.45","M18.5,47c1.88,0.75,4,0.88,6.25,0.5c15.08-2.51,35-5.62,48.25-8c4.73-0.85,5.6,0.47,4.5,6.25c-4,21,0.71,40.32,11.5,50c7.25,6.5,6.5,0.75,6-5.25","M57,51.75c0.12,1.62-0.17,3.03-1,4.75C49.5,70,40.25,82.75,25.75,93.25","M30,63.75C41.5,68,54.5,78,62.25,90.5"],小:["M54.71,18.37c1.4,1.4,2.26,3.13,2.26,5.77c0,14.56-0.26,54.91-0.26,59.87c0,11.25-7.21,1.5-8.71,0.25","M31.95,47.68c0.17,0.82,0.1,1.72-0.34,2.9C29.5,56.38,24.38,66.25,16.75,73","M80.96,47.12C86.62,52,95.25,64.62,97,72"],七:["M15.5,51.75c1.82,0.5,4.38,0.88,6.96,0.5c16.91-2.45,50.92-8.12,64.44-8.74c3.02-0.14,4.84,0.24,6.35,0.49","M43,20c1.38,1.38,2.15,3.25,2.15,5.26C45.15,29.5,45,71.84,45,76c0,10.5,2.25,12.25,20.25,12.25c18.75,0,20-3.75,20-2.75"],山:["M52.49,15.5c1.38,1.38,2.26,3.5,2.26,5.75c0,0.75-0.22,58.3-0.25,59.25","M21.49,54.5c0.88,0.88,1.39,2.25,1.26,3.75c-0.58,6.99-1,16-2.5,23c-0.7,3.26,0.11,4,2,3.75c17-2.25,47.12-5.12,65.5-6","M89.24,49c0.94,0.94,1.64,2.38,1.51,4.25c-0.25,3.68-1.83,20.3-2.55,28.77c-0.22,2.64-0.39,4.51-0.45,4.98"],話:["M24.99,14c2.36,1.5,6.1,6.17,6.7,8.5","M11.37,32.83c1.41,0.42,3.07,0.29,4.51,0.17c8.29-0.7,16.95-1.9,23.59-2.81c1.28-0.17,3.22,0.11,3.87,0.23","M17.78,47.06c1.05,0.32,2.15,0.35,3.23,0.29c4.11-0.23,10.69-1.59,14.43-1.97c1.31-0.13,2.68-0.13,4.04-0.13","M18.58,59.33c1.2,0.36,2.8,0.13,4.04,0.08c3.71-0.16,8.38-0.79,12.92-1.36c1.43-0.18,2.85-0.34,4.3-0.08","M17.4,71.9c0.81,0.68,1.33,1.82,1.49,2.87c0.73,4.61,1.4,8.31,2.2,13.18c0.22,1.33,0.43,2.62,0.63,3.8","M19.64,73.54c6.67-1.14,13.31-2.75,19.46-3.66c1.85-0.27,2.96,1.26,2.7,2.51c-0.89,4.19-2.46,8.16-4.05,14.07","M22.49,89.55c4.76-0.55,8.86-1.17,14.02-1.72c0.93-0.1,1.91,0.04,2.97-0.09","M81.75,13.75c-0.12,1.25-0.79,2.39-1.66,3.06c-4.84,3.69-15.34,9.94-29.34,14.94","M45.39,45.8c1.55,0.34,4.36,0.62,6.73,0.34C62.8,44.9,76.37,43.07,91,42.23c2.28-0.13,4.49-0.01,6.75,0.29","M68.87,27.19c1.4,1.4,1.85,3.06,1.85,4.88c0,1.44-0.21,28.18-0.21,35.16","M52.07,67.83c0.93,1.17,1.22,1.76,1.35,2.34c1.38,6.2,2.13,12.33,3.08,20.33c0.13,1.14,0.27,2.31,0.42,3.53","M54.62,69.29c12.9-1.37,25.41-2.73,32.68-3.31c2.94-0.24,3.79,2.4,3.37,3.8c-1.47,4.87-3.03,11.64-5.04,18.35","M56.64,91.74c7.5-0.57,16.99-1.13,27.14-1.93c1.37-0.11,2.75-0.22,4.13-0.34"],女:["M53.21,18.37c0.54,2.13,0.26,3.41-0.25,5.25C50.38,33,42.62,52.75,35.75,64c-1.39,2.27-1,3.5,1,3.5c11.63,0,28.46,7.48,38.83,16.41c2.56,2.21,4.68,4.51,6.17,6.84","M69.62,42.18c0.5,1.7,0.63,3.57-0.01,5.93C65.93,61.8,54.61,81.6,27,91.75","M13.88,50.43c3.48,1.39,7.26,0.85,10.88,0.53c19.52-1.7,42.04-4.08,60.61-4.63c3.66-0.11,7.21-0.1,10.62,1.42"],北:["M13.25,48.75c2.61,0.5,3.52,0.51,6.12,0.25c3.76-0.38,14.13-3.38,17.63-3.75","M37.25,21.5c1.19,1.19,2,3.25,2,4.75c0,1,0.25,48,0.25,50.75","M12.75,88.75c1.88,1.12,4.29,0.87,6.5-0.25C32.5,81.75,36.5,80,43.5,76.25","M90.25,33c-0.25,1.75-1.13,3.26-2.19,4.07C82.12,41.62,73.75,46.5,65,49.75","M60.37,19.5c1.38,1.5,1.91,3.25,1.91,5.3c0,1.12-0.28,33.71-0.28,47.7c0,14,2,15.75,17.25,15.75c15.5,0,16.5-1.5,16.5-12.49"],午:["M37.5,9.14c0.06,0.7,0.22,1.85-0.11,2.83C35.25,18.25,27,29.62,17.5,39","M32.13,27.28c2.75,0.09,4.3-0.07,5.82-0.21c12.92-1.2,20.78-2.82,33.1-4.68c2.49-0.38,4.69-0.24,5.95,0.03","M13.88,54.53c3,0.72,7.23,0.71,9.74,0.46c19.64-1.99,42.64-4.99,63-6.16c4.22-0.24,6.77,0.22,8.89,0.45","M53.06,28.13c1.03,1.03,1.79,2.37,1.79,4.33c0,0.88-0.02,44.17-0.13,61.04c-0.02,2.88-0.03,4.96-0.05,5.88"],百:["M16.13,20.23c2.22,0.54,6.29,0.75,8.51,0.54c21.49-2.02,41.86-4.39,59.22-4.98c3.7-0.12,5.92,0.26,7.77,0.53","M52.31,21.75c0.19,1.38,0.19,2.5-0.38,3.93c-1.65,4.19-4.81,9.19-8.66,14.68","M30.75,42.82c0.96,0.96,1.64,2.45,1.72,4.19c0.41,8.74,0.96,32.92,1.18,43.74c0.05,2.48,0.08,4.12,0.1,4.5","M33.55,44.8c10.35-1.37,35.73-4.38,38.78-4.59c3.15-0.22,4.92,1.17,4.92,4.24c0,4.48-0.68,32-0.92,44.06c-0.06,3.02-0.1,5.05-0.11,5.48","M34.14,66.95c10.24-1.08,32.11-3.2,41.44-3.57","M34.97,92.87c8.78-0.87,30.53-2.12,40.06-2.39"],書:["M30.74,20.63c2.01,0.49,3.84,0.58,5.91,0.39c9.45-0.89,28.54-2.97,37.54-3.64c2.92-0.22,4.18,1.24,3.66,3.55c-0.4,1.76-2.56,9.62-3.88,16.56","M11.89,32.34c3.17,0.66,5.87,0.47,9.58,0.19c20.16-1.52,48.41-3.9,67.91-4.64c4.08-0.16,7.07,0.26,8.91,0.59","M29.86,41.38c1.64,0.49,3.39,0.52,4.84,0.44c9.67-0.57,27.55-2.07,37.43-2.85c1.93-0.15,3.14-0.08,4.59,0.07","M30.04,52.06c1.47,0.26,3.65,0.54,5.12,0.43c12.34-0.98,25.59-2.23,36.78-3.31c2.43-0.23,4.41-0.19,5.63-0.07","M17,63.44c2,0.58,5.67,0.57,7.66,0.41c20.78-1.7,42.92-3.93,61.09-4.48c3.33-0.1,5.33,0.15,6.99,0.42","M52.69,9.52c1.33,1.33,1.95,2.98,1.95,4.71c0,5.67,0.22,33.72,0.31,45.77","M31.25,71.75c0.43,0.46,1.24,1.44,1.43,2.7c1.11,7.42,2.22,14.33,3.18,20.74c0.18,1.2,0.34,2.38,0.49,3.57","M33.75,73.75c14.98-2.05,36.1-3.71,44.41-4.26c3.33-0.22,5.09,1.76,4.6,4.33c-0.99,5.22-2.01,11.55-3.81,19.41c-0.3,1.31-0.74,2.55-1.15,3.72","M35.5,83.75C46.79,83.03,65.75,81.5,80.25,81","M37.25,95.25c10.7-0.68,26.5-1.38,40.5-2"],先:["M37.51,21c0.07,0.62,0.15,1.61-0.14,2.49C35.25,29.88,31.62,37.38,24.5,45","M38.13,32.04c1.5,0.09,3.95-0.16,4.64-0.22c6.48-0.57,20.36-1.82,27.82-2.94c1.65-0.25,3.66-0.13,5.16,0.27","M52.81,12.38c1.28,1.28,2.01,3.12,2.01,4.75c0,0.75-0.05,31.92-0.07,32.87","M15.88,53.26c3.42,0.98,7.15,0.5,10.62,0.22c15.99-1.3,38.99-3.55,59-4.4c2.94-0.13,5.84-0.03,8.75,0.47","M45.18,55.68c0.32,1.45,0.15,2.48-0.15,3.85C43.24,67.65,35,86.62,20,96.38","M60.49,53.62c1.07,1.07,1.38,2.71,1.38,4.98c0,7.78-0.22,14.88-0.22,21.89c0,15.14,1.1,16.04,15.85,16.04c14.62,0,15.64-1.78,15.64-11.29"],名:["M54.2,12.64c0.3,1.61-0.07,2.99-0.69,4.24c-3.49,7.13-13.28,19.29-25.96,27.54","M53.25,24.16c0.88,0.47,1.95,0.5,3.28,0.37c4.37-0.43,11.99-2.47,17.81-4.1c4.18-1.17,5.46,1.02,4.41,3.51C72.25,39.38,43.88,69.62,16,77.5","M43.62,40.88c3.62,2,8,6,9.68,9.58","M42,67.81c0.91,0.91,1.62,2.19,1.83,3.33c0.5,2.82,2.15,14.38,3.05,20.86c0.3,2.12,0.52,3.7,0.59,4.25","M44.53,69.52c10.82-1.38,32.39-4.4,38.01-4.53c2.76-0.06,4.08,1.63,3.25,4.64c-1.13,4.06-3.52,14.04-4.64,20.36","M47.99,93.99c7.26-0.61,19.65-1.61,29.54-2.37c2.19-0.17,4.24-0.28,6.04-0.31"],川:["M27.22,25.68c0.91,1.57,1.18,3.45,1.19,5.37C28.5,43.5,28.5,69,17.39,84.15","M53.75,23.63c0.94,0.94,1.41,2.37,1.41,3.9c0,0.58-0.01,28.48-0.08,41.71c-0.02,3.31-0.04,5.74-0.06,6.63","M85.56,15.63c1.09,1.09,1.76,2.62,1.76,4.25c0,0.74,0.23,46.86,0.09,66.12c-0.03,4.31-0.06,7.61-0.09,8.63"],千:["M70.38,10.17c-0.13,1.58-0.83,2.64-2.17,3.67c-5.71,4.41-21.46,11.91-41.57,16.82","M12.13,50.83c3.36,0.94,7.21,0.75,10.63,0.49c17.76-1.34,37.63-4.16,66.24-4.94c3.08-0.08,6.08-0.14,9.13,0.38","M54.56,25.25c1.03,1.03,2.01,3,2.01,5.18c0,0.9-0.07,46.38-0.19,63.58c-0.02,2.93-0.04,5.04-0.06,5.99"],水:["M52.77,15.08c1.08,1.08,1.67,2.49,1.76,5.52c0.4,14.55-0.26,62.16-0.26,67.12c0,9.78-7.52,0.03-9.02-1.22","M17.5,45.75c1.75,0.62,3.73,0.43,5.25,0C25.88,44.88,36.09,41,38.59,40s4.47,1.24,3.75,3.5C39,54,28.25,69,19,74.75","M81.22,27.5c-0.22,1.25-0.72,2.25-1.52,2.97c-5.64,5.1-12.45,9.78-22.45,13.78","M57,46c8.82,10.73,19.23,21.46,28.42,27.42c2.16,1.4,4.52,3,7.08,3.58"],半:["M26.02,22.58c3.9,2.41,10.07,9.89,11.04,13.63","M82.75,18.75c0.16,1.19-0.39,2.25-1.01,3.2c-2.57,3.96-7.16,8.76-12.62,12.92","M28.3,48.57c1.78,0.38,5.07,0.21,6.83,0.03c10.62-1.09,29.12-2.99,38.5-3.67c2.97-0.22,4.75-0.17,6.24,0.02","M13.5,67.22c2.25,0.91,6.85,1.03,9.22,0.78c18.28-1.87,40.4-3.58,62.61-4.38c4-0.14,6.41,0.25,8.42,0.52","M52.67,11.5c1.23,1.23,1.85,3.17,1.85,4.4c0,7.6,0.1,54.35,0.1,75.1c0,3.18-0.07,5.46-0.11,6.5"],男:["M26.5,14.25c0.88,0.88,1.56,1.99,1.73,2.98c0.84,4.77,2.47,16.75,3.34,26.04c0.18,1.95,0.37,2.37,0.55,4.23","M29,15.95c11.38-1.45,41.21-4.57,49.56-4.71c3.9-0.07,5.44,1.51,4.91,5.29c-0.45,3.21-3.15,15.19-4.94,22.23c-0.41,1.62-0.79,2.99-1.4,4.19","M54,15.97c0.77,0.77,1,1.91,1,2.79c0.02,6.32,0.2,22,0.2,22.75","M30.98,30.82C45,29.12,57.12,28,80.53,26.34","M32.87,44.74c11.38-1.24,28.38-2.99,44.14-3.7","M19.98,60.98c2.15,0.67,4.58,0.78,6.77,0.53c13.46-1.53,42.24-5.66,51.88-6.86c5.26-0.66,6.86,1.04,5.72,6.27c-1.92,8.83-9,27.39-15.66,33.19c-5.11,4.45-7.44,2.14-9.69-0.86","M53.22,46.43c0.28,1.32,0.29,3.04-0.2,4.57C49.12,63.12,38,81.25,17.14,92.06"],西:["M20.63,24.22c2.31,0.34,6.05,0.3,8.35,0.09c15.15-1.43,36.18-3.38,49.83-4.02c3.84-0.18,6.66-0.09,8.58,0.08","M18.25,48.63c1.25,1.25,2.14,3.42,2.33,4.49c1.25,6.77,3.24,20.18,5.12,33.35c0.27,1.87,0.53,3.72,0.77,5.53","M20.75,50.26c17.77-1.6,53.73-5.05,63.68-5.27c4.51-0.1,7.27,2.79,6.55,6.54c-1.6,8.35-4.1,21.97-6.49,32.97c-0.36,1.68-0.61,2.5-1.13,4.6","M42.75,26.75c0.5,1.25,0.81,3.99,0.85,5.73C43.98,48.84,42,64.5,30.64,73.77","M60.6,24.46c0.94,1.12,1.74,2.94,1.74,4.67c0,13.33-0.45,21.61-0.45,27.37c0,10.25,0.62,11.14,11.36,11.14c6.38,0,8.94-0.54,10.55-1.53","M27.34,88.55C40.75,88,66.69,86.2,83,85.97"],電:["M34.66,16.19c2.31,0.7,4.78,0.25,7.11-0.04c6.03-0.75,16.15-1.97,23.49-2.76c2.19-0.23,4.03-0.14,6.05,0.1","M19.51,29.11c-0.2,5.55-1.93,11.7-3.21,17.3","M20.85,32.18C37.62,30.38,70,25.62,86.4,25.2c9.1-0.24,2.35,6.05-0.78,9.53","M50.92,17.26c1.1,1.1,1.83,2.49,1.83,3.76c0,3.98-0.16,17.08-0.23,23.73c-0.02,2.1-0.04,3.56-0.04,3.89","M32.75,36.46c3.42,0.53,8.09,2.12,9.96,3","M31.25,45c3.16,0.57,8.05,2.68,9.77,3.64","M65.5,33.47c3.66,0.79,7.81,2.37,9.28,3.03","M65.54,41.89c2.82,0.77,6.67,3.06,8.21,4.34","M25.86,55.87c0.89,1.04,1.07,1.52,1.21,2.88c0.47,4.62,2.55,21.84,2.55,22.22c0,0.43,0.19,1.93,0.37,2.79","M28.04,57.11c10.79-1,41.49-4.23,43.85-4.37c4.11-0.24,5.36,1.76,4.73,4.82c-0.27,1.31-2.37,9.94-4.05,17.74c-0.2,0.95-0.69,2.39-0.69,3.04","M29.46,68.34c7.42-0.97,36.17-3.47,44.14-3.8","M31.02,80.34C42.25,79,59.5,77.75,71.25,76.75","M48.42,57.62c1.08,1.13,1.45,2.8,1.45,4.78c0,4.85-0.1,12.75-0.1,18.85c0,12.75,1.48,14.5,20.5,14.5c19.23,0,20.18-2.75,20.18-10.82"],校:["M11.53,40.68c1.1,0.32,2.6,0.45,4.53,0.32c5.4-0.35,16.57-3,23.14-4.04c1.25-0.2,2.3-0.18,3.07,0","M28.99,17.25c1.07,1.07,1.76,3.25,1.76,5.25c0,0.77-0.03,48.09-0.18,65.25c-0.03,3.03-0.05,5.16-0.07,6","M30.25,40.75c0,1.25-0.49,2.66-0.96,3.77C25.28,53.91,20.88,62.25,15,70","M33.75,51.25c2.75,1.5,6,5.25,7.25,7.75","M66.39,15.5c0.99,0.99,1.38,1.88,1.38,3.62c0,4.25-0.02,7.62-0.08,10.41","M48.12,31.71c2.3,0.29,3.9,0.44,6.09,0.2c10.28-1.16,20.32-2.66,32.45-3.53c2.35-0.17,4.03-0.01,5.33,0.32","M59.24,38.93c0.2,0.53,0.06,2.27-0.4,3.14C57,45.5,53.75,49.5,50,52.5","M79.27,38.5c4.34,3.07,8.73,8.68,10.9,12.41","M79.15,49.18c0.35,1.32,0.17,2.62-0.54,4.18C72.25,67.25,58.75,83.25,44,91.25","M55.95,55.88c6.3,3.37,21.64,22.12,31.45,30.33c2.64,2.21,5.07,4.15,8.6,4.44"],語:["M26,15.25c2.82,1.41,7.29,5.8,8,8","M12.37,32.97c1.25,0.28,2.88,0.66,4.36,0.53c7.02-0.59,17.78-1.75,25.95-3c1.52-0.23,3.57-0.38,5.16,0.03","M18.73,45.76c0.38,0.18,2.71,0.2,3.1,0.18c3.97-0.21,9.79-1.19,14.46-2.31c1.67-0.4,2.71-0.38,3.86-0.08","M18.73,58.89c0.89,0.23,1.89,0.36,3.35,0.15c3.89-0.54,10.71-1.51,14.85-2.29c0.7-0.13,1.82-0.26,2.61-0.1","M17.14,71.9c0.63,0.62,1.12,1.65,1.23,2.57c0.63,5.03,1.51,10.28,2.23,15.59c0.14,1.03,0.27,2.02,0.41,2.93","M19.37,73.6c5.67-0.94,15.47-2.73,20.36-3.48c1.49-0.22,2.39,1.05,2.18,2.08c-0.71,3.44-2.27,9.75-3.23,13.89","M21.47,89.02c3.95-0.45,10.71-1.19,16.28-1.61c1.21-0.09,2.36-0.17,3.41-0.22","M51.79,17.49c1.38,0.26,3.91,0.28,5.27,0.15C63.88,17,72.62,15.62,80,15.32c2.3-0.1,3.67,0.04,4.81,0.15","M67.75,20.25c0.37,1.25,0.5,2.38,0.23,3.75c-0.75,3.78-6.03,23.83-7.96,31.58","M52.18,36.96c1.82,0.66,4.17,0.95,5.84,0.66c8.48-1.5,16.13-3.06,22.74-4.1c2.49-0.39,4.05,1.27,3.71,2.93c-0.6,2.93-2.48,11.43-3.74,17.86","M46.33,58.46c1.13,0.24,3.94,0.2,5.07,0.08c12.34-1.29,19.11-2.39,40.88-4.02c1.88-0.14,3.75-0.02,4.69,0.09","M52.5,69.88c0.93,0.93,1.42,2.28,1.54,3.31c0.71,6.06,1.42,12.65,2.06,19.3c0.15,1.5,0.28,2.44,0.4,3.75","M54.99,71.67c9.47-1.45,23.75-3.41,28.85-3.9c2.14-0.21,3.28,0.98,2.86,2.93c-0.84,3.88-3.08,12.57-4.39,17.58","M57.2,91.49c5.94-0.55,14.67-1.24,23.54-1.76c1.3-0.08,2.63-0.13,3.97-0.2"],土:["M26.63,50.89c1.63,0.4,4.64,0.6,6.26,0.4C43.5,50,62.12,48,75.66,46.92c2.71-0.22,4.36,0.19,5.72,0.39","M52.17,17.37c1.17,1.17,2.02,3.13,2.02,4.64c0,10.25,0.14,61.06,0.14,63.36","M15.38,87.73c2.12,0.54,6.01,0.73,8.12,0.54C46,86.25,69,84.62,90.34,83.79c3.53-0.14,5.65,0.26,7.41,0.53"],木:["M19.5,39.86c2.45,0.57,5.23,0.8,8.04,0.57C40.75,39.38,63,36.5,79.78,36.15c2.8-0.06,4.54,0.1,7.34,0.5","M51.75,10.5c1.19,1.19,2,3,2,5c0,8.65,0,55.15-0.14,74.75c-0.03,4.19-0.07,7.15-0.11,8.25","M50.75,39.5c0,1.12-0.61,2.44-1.42,3.95C41.75,57.5,26.7,73.93,15.75,80.25","M54.5,39c4.62,6,23,25.75,31.76,34.61c2.27,2.29,4.61,4.39,7.49,5.64"],聞:["M16.14,17.97c0.94,0.94,1.51,2.16,1.51,3.25c0,0.77-0.03,48.45-0.18,66.29c-0.03,3.16-0.05,5.37-0.07,6.21","M19.01,19.6c6.86-1.22,18.49-3.1,21.08-3.39c1.9-0.21,3.03,0.79,3,2.46c-0.04,1.84-0.59,10.46-1.44,20.02c-0.09,1.04-0.15,2-0.15,2.69","M18.81,30.43c6.94-1.05,15.82-2.55,22.41-2.9","M17.86,42.57C26.25,41.25,33,40,40.42,39.4","M66.21,14.22c0.66,0.66,1.17,1.78,1.17,2.93c0,0.56,0.12,13.19,0.17,19.1c0.02,1.71,0.03,2.83,0.03,2.91","M68.51,16.1c6.89-1.1,19.28-3.26,21.17-3.36c1.96-0.1,3.57,1.38,3.57,2.98c0,18.78-0.26,60.28-0.26,73.89c0,11.13-6.37,2.13-8.21,0.25","M68.59,25.94c5.16-0.69,18.16-2.44,23-2.71","M69.13,36.75c6.37-0.75,15.12-2,22.15-2.53","M33.5,51.24c1.71,0.31,4.02,0.25,5.71,0.06c9.6-1.05,20.21-3.05,30.66-4.05c2.83-0.27,4.57-0.1,6,0.05","M42.71,53c0.89,0.89,1.3,2.26,1.3,3.51S44,79.31,44,83.84","M45.13,61.43c4.49-0.43,13.74-2.05,19.78-2.36","M44.81,71.67c5.72-0.67,12.31-1.92,20.12-2.95","M32.51,85.14c0.99,0.86,2.2,1.23,3.25,0.92c4.87-1.43,28.2-7.83,34.76-9.39","M64.84,49.66c0.62,0.63,1.05,1.71,1.05,2.99c0,0.66,0.12,27.55,0.15,39.1c0.01,1.88,0.01,3.36,0.01,4.25"],食:["M52.75,10.5c0.11,0.98-0.19,2.67-0.97,3.93C45,25.34,31.75,41.19,14,51.5","M52.75,16.25c5.09,4.8,25.71,19.61,33.7,24.9c2.68,1.78,5.37,2.79,8.55,3.35","M52.25,29.25c1,1,1.5,2.25,1.5,3.5c0,2,0,3,0,5.5","M38,40c0.83,0.47,2.19,1,3.86,0.83c9.39-0.96,21.95-2.76,23.25-2.84c1.67-0.1,3.14,0.88,3.11,2.53C68.2,41.8,67,53.25,66.34,62.4c-0.07,0.94-0.13,1.36-0.13,1.99","M40.83,51.73C47.25,51.25,59.5,50,66,49.75","M40.69,63.9c7.04-0.52,16.55-1.62,24.6-2.04","M38.25,40.25c1.12,1.12,1.5,2.62,1.5,4c0,9.12,0,43.62,0,47.25c0,4,1,4.88,4.12,2.88c2.93-1.87,6.75-5.25,10.88-8.38","M74,64c0.25,1.25,0.09,2.57-0.75,3.5c-3.5,3.88-4.5,4.88-7.25,7.5","M51.5,71C55.75,71,77,90,81,92.75c2.49,1.71,4.62,2.62,7.5,3.5"],車:["M26,26c2.85,0.69,6.1,0.14,8.98-0.1c11.09-0.93,25.8-2.64,38.89-3.51c2.68-0.18,5.22-0.16,7.88,0.23","M27.5,37.92c0.81,0.5,1.83,2.39,1.98,3.05c0.85,3.73,1.83,11.31,2.95,18.54c0.32,2.09,0.41,3.2,0.75,5.24","M30.36,39.49c14.52-1.61,36.14-4.11,47.63-4.5c3.46-0.12,4.17,1.57,4.03,3.08c-0.42,4.32-2.01,13.81-3.5,20.19c-0.21,0.89-0.51,1.87-0.76,3","M32.5,51.25c13.75-1.5,34.25-3.75,47-4.25","M34.25,63.25C46,61.62,65,59.75,77,59.25","M16,77.86c3.62,0.89,7.38,0.77,10.63,0.39c18.51-2.14,39.85-4.55,57.12-5.45c3.05-0.16,6.5-0.05,9.5,0.63","M52.5,11.51c1.36,1.36,2.06,2.78,2.14,6.02c0.03,1.07-0.07,48.79-0.19,70.7c-0.02,4.27-0.05,7.36-0.07,8.65"],何:["M32.5,13.75c0.23,2.1-0.19,3.81-0.8,5.66c-3.95,11.84-9.67,23.37-20.45,37.34","M26.76,36.5c1.24,1.5,1.54,3.04,1.54,5.5c0,9.46-0.13,30.79-0.17,44.62c-0.01,2.6-0.01,4.94-0.01,6.88","M38.88,26.64c1.74,0.5,4.68,0.67,6.41,0.5c13.21-1.27,33.84-4.77,46.26-5.86c2.88-0.25,4.63,0.24,6.08,0.49","M40.87,44c0.75,0.75,1.26,1.62,1.36,2.21c0.67,4.06,1.44,10.16,2.25,16.3c0.27,2.04,0.26,2.01,0.47,3.75","M43.27,45.6c6.28-1.17,15.14-2.97,19.73-3.72c3.13-0.51,4.4,0.31,3.68,3.51c-0.86,3.86-2.49,10.33-3.28,14.14","M45.59,63.17c3.71-0.39,9.45-1.24,14.45-1.85c1.89-0.23,3.82-0.47,5.75-0.69","M83.25,24.75c1,1,1.74,2.18,1.81,4.99c0.33,13.52-0.21,56.44-0.21,61.04c0,10.71-6.35,2.71-9.18-0.77"],南:["M27.38,28.25c1.82,0.38,4.2,0.45,7.22,0.2c11.52-0.95,28.37-3.2,40.58-3.7c3.03-0.12,4.92-0.23,6.82,0","M52.35,10.75c0.95,0.95,1.55,2.86,1.55,3.96c0,7.3,0,19.47,0,28.54","M20.25,45.75c1.25,1.25,1.89,2.74,2,5c0.19,4.06,0.83,27.03,1.12,37.99c0.08,3.23,0.13,5.48,0.13,6.01","M22.78,47.6c16.31-1.76,59.32-6.35,60.97-6.35c5,0,6.25,1.62,6.25,6.75c0,5.25-0.25,37.3-0.25,43.05c0,7.7-3.5,6.45-9.5,0.95","M38.5,49.38c2.58,1.74,6.66,7.14,7.31,9.84","M66.25,45.5c0.05,0.89-0.07,1.75-0.37,2.59c-0.8,2.73-2.75,6.92-5.26,9.66","M34.78,61.67c1.81,0.39,4.55,0.55,6.36,0.39c9.11-0.8,18.63-1.54,27.63-2.39c2.99-0.28,4.83-0.32,6.33-0.12","M33.13,74.19c1.81,0.49,4.55,0.83,6.38,0.74c10.73-0.56,22.66-1.94,31.04-2.66c3-0.26,4.82-0.02,6.33,0.23","M53.5,62.5c0.75,0.75,1,2.14,0.99,3.5c-0.04,6.22-0.15,18.46-0.21,25.26c-0.02,2.19-0.03,3.81-0.03,4.49"],万:["M14.38,24.73c2.3,0.54,6.52,0.78,8.81,0.54c21.57-2.27,44.44-5.64,64.9-5.98c3.83-0.06,6.12,0.26,8.04,0.53","M51,41.5c1.45,0.7,3.19,1.43,5.19,1.74c7.31,1.14,17.05,1.94,22.64,1.5c4.64-0.37,6.38,1.08,5.17,4.73C77.88,68,72.75,78.75,63.87,90.4c-7.6,9.97-10.12,3.22-12.62,0.2","M51.75,25.5c0.5,2,0.22,3.78-0.21,5.89C48.95,43.8,34.75,73.38,13.56,87.97"],毎:["M44.13,10.62c0.11,1.39-0.04,2.48-0.54,3.78c-2.23,5.81-9.37,16.73-16.84,22.34","M43.77,23.04c1.73,0.08,3.68,0.03,4.73-0.04c6.88-0.46,19.87-3.02,27.66-4.42c2.11-0.38,3.74-0.39,5.84-0.14","M41.55,34.87c1.1,0.91,1.96,3.97,1.36,6.3C40.25,51.5,33.25,67,29.45,72.74c-1.98,2.99-0.52,4.58,1.57,4.62c11.98,0.26,25.1,1.88,37.95,5.72c5.92,1.77,11.28,4.6,15.77,7.92","M44.26,37.32c9.17-1.07,22.11-2.57,28.58-3.32c3.9-0.45,6.36,2.01,6.1,5.12c-1.44,17.51-4.81,42.51-11.32,56.07c-2.99,6.22-6.5-1.15-7.52-2.27","M58.71,39.5c0.51,1,0.75,2.74,0.53,4c-1.53,8.5-7.11,27-9.92,35","M10.88,58.99c2.46,0.56,6.98,0.49,9.45,0.31c21.05-1.54,44.8-3.42,69.3-3.88c4.11-0.08,6.57,0.26,8.62,0.54"],白:["M55,13c0.38,1.5,0,3.25-0.57,4.29C51.32,22.93,46,31.12,36.81,40.22","M25.5,40.47c1.14,1.14,1.63,2.81,1.63,4.63c0,1.55,0.95,32.47,1.32,47.14c0.06,2.58,0.13,4.66,0.18,6","M28.27,43.98c13.98-1.73,39.08-4.47,49.67-5.48c5.19-0.5,7.37,0.76,7.06,5.38c-0.62,9.12-2.09,30.3-3.29,46.88c-0.17,2.42-0.33,4.65-0.46,6.57","M29.13,67.44C42.25,66,72.38,63.62,82.57,63.4","M29.69,94.49C43,93.75,66.62,92,80.19,91.41"],天:["M21.63,24.83c1.81,0.46,5.14,0.4,6.94,0.21c14.55-1.53,35.18-4.16,50.1-5.25c3.01-0.22,4.83,0.22,6.34,0.45","M25.31,51.64c2.09,0.31,3.47,0.4,5.94,0.11c10.62-1.25,35.88-4.38,45.96-4.93c1.74-0.1,3.62,0.03,5.99,0.45","M50.32,26c0.68,1,1.3,3.43,1.29,5.37c-0.24,30.51-14.86,50.88-33.86,60.25","M50.1,51.39C58.71,60,75.07,78.48,86.59,87.05c2.33,1.73,4.41,3.08,7.91,4.2"],母:["M34.82,19.37c1.14,1.02,1.72,3.42,1.41,6.09c-1.46,12.62-8.22,32.3-13.04,44.1c-1.47,3.6-0.44,5.27,3.63,5.2c11.37-0.18,27.52,2.13,40.68,7.24c4.98,1.93,9.54,4.26,13.25,7.01","M37.32,22.07c4.81,0.56,13.81-1.32,39.18-6.07c4-0.75,5.92,0.77,5.5,4.25c-2.25,18.62-7,49-16.06,69.18c-3.36,7.49-9.86,1.68-11.42,0","M49,28.5c3.88,1.98,10.03,8.16,11,11.25","M45.25,57.62c3.79,1.96,9.8,8.07,10.75,11.12","M9.88,51.45c2.21,0.63,6.26,0.87,8.46,0.63C46.77,49,67.12,47,90.65,46.07c3.68-0.15,5.89,0.3,7.72,0.61"],火:["M24.25,34c3.27,3.33,8.5,13,9.5,17.75","M83,27.25c0.5,1.38,0.22,2.74-0.5,4.25c-2.38,5-7.5,12.12-12.75,17.25","M52.5,14.25c1,1.25,1.5,3.12,1.5,5C54,69,39.62,80,21,91.5","M52.75,50c12.49,14.06,25.01,28.42,33.62,36.13c2.7,2.42,4.9,4.02,8.38,4.87"],右:["M53.5,21.5c0.62,1.12,0.69,2.23,0.25,4C49.62,42,39.5,61,25.25,74.25","M13,42.15c1.9,0.56,5.9,0.52,7.79,0.34c23.41-2.24,49.76-5.74,67.67-6.3c3.24-0.1,6.45,0.31,9.17,0.81","M41.75,66.5c0.75,0.75,1.35,1.93,1.54,2.95c0.94,5,2.38,16.66,3.07,22.76c0.24,2.15,0.39,2.8,0.39,3.54","M43.25,68c5.25-0.5,29.75-3.25,37-3.75c1.75-0.12,3.24,1.52,3,2.75c-1,5.12-3.38,18-4.5,23.25","M47,93.25c5.79-0.2,19.51-1.58,28.25-2.23c2.21-0.17,4.18-0.27,5.75-0.27"],読:["M22.38,14.75c2.25,1.63,5.81,6.71,6.37,9.25","M10.37,33.08c1.61,0.48,3.62,0.35,5.27,0.14c5.96-0.76,13.52-1.42,20.1-2.38c1.5-0.22,3.09-0.43,4.6-0.16","M16.23,46.31c1.17,0.37,2.73,0.18,3.93-0.01c3.99-0.62,8.33-1.2,11.58-1.97c1.35-0.32,3.26-0.58,4.65-0.58","M16.73,58.58c1.02,0.35,2.46,0.15,3.53,0.04c3.8-0.4,9.57-1.17,12.55-1.77c1.45-0.29,2.94-0.48,4.22-0.14","M15.64,70.4c0.71,0.61,1.08,1.37,1.12,2.29c0.79,3.76,1.71,9.85,2.52,15.05c0.16,1.05,0.32,2.06,0.48,3","M17.75,72.05c6.09-0.91,11.59-1.7,17.42-2.67c1.7-0.28,2.73,1.3,2.49,2.58c-0.85,4.46-1.61,6.91-2.88,12.78","M20.47,88.3c4.06-0.46,7.76-1.19,12.79-1.92c0.92-0.13,1.88-0.26,2.9-0.39","M46.37,26.71c2.31,0.59,4.67,0.42,7,0.15c9.97-1.14,21.82-2.23,29.77-3.06c2.36-0.25,4.38-0.21,6.71,0.14","M65.76,13.25c1.06,1.06,1.59,2.08,1.59,3.25c0,8.5-0.07,17.03-0.19,20.46","M52.53,38.58c2.22,0.42,4.15,0.3,5.98,0.08C64,38,71.21,37.1,78,36.47c1.61-0.15,3.63-0.29,5.23,0.04","M46.14,48.1c-0.11,3.93-1.7,12-2.6,14.35","M47,49.96c11.42-1.27,28-3.71,41.35-4.28c9.15-0.39,0.43,7.14-0.74,8.35","M59.49,59.25c0.5,1.52,0.71,3.09,0.29,4.83c-2.76,11.61-6.54,22.94-15.26,30.61","M71.64,56.26c1.11,1.24,1.65,2.67,1.69,4.37c0.11,4.62-0.13,16.99-0.13,24.62c0,9.5,0.8,10.52,11.3,10.52c11,0,11.38-1.02,11.38-7.31"],友:["M17.88,37.23c2.13,0.54,5.78,0.58,7.89,0.29c17.48-2.39,35.98-4.39,54.65-5.48c3.54-0.21,5.68,0.01,7.46,0.28","M48.22,14.14c0.53,2.11,0.53,4.3,0.31,6.73C47,38,33,72.5,15.5,85.25","M42.66,54.86c1.09,0.27,2.51,0.28,3.59,0.14c6.88-0.88,16.62-3.25,22.43-4.88c3.45-0.97,4.6,1.45,3.11,4.55C66.5,65.62,48.12,87.75,24,96.5","M41.25,63.5c5.15,0.45,27.5,18.62,40.93,26.36c3.2,1.84,6.65,3.76,10.32,4.39"],左:["M20.75,40.17c2.95,0.49,5.68,0.29,8.64-0.05c14.5-1.68,29.75-4.47,47.22-5.96c2.83-0.24,5.87-0.58,8.64,0.26","M55.48,12.5c0.27,1.57,0.21,4.18-0.29,5.93C46.59,48.64,32.07,74.14,11.25,91","M43.25,64.59c1.25,0.29,2.38,0.29,3.86,0.17c4.86-0.37,17.91-2.17,26.92-3.77c1.88-0.33,3.97-0.5,5.97-0.11","M58.54,66.75c1.04,1.04,1.91,2.62,1.91,4.03c0,6.84,0.04,13.22,0.04,18.72","M28.5,92.25c2.76,0.84,5.92,0.51,8.75,0.34c14.54-0.9,32.08-2.65,48.13-3.26c3.25-0.12,6.38-0.17,9.49,0.93"],休:["M35,16.5c0.25,1.75,0.25,4.25-0.88,6.8C28.91,35.01,22.37,46.02,10.5,60.29","M26.28,42.5c0.72,1.25,1.26,3.48,1.26,4.75c0,12.75-0.07,29.88-0.26,42.25c-0.02,1.54-0.04,2.97-0.04,4.25","M37.65,38.83c2.45,0.97,5.18,0.75,7.73,0.54c11.76-0.97,24.94-3.35,37.49-4.01c2.65-0.14,5.39-0.22,7.99,0.39","M61.43,14c0.82,0.75,1.87,2.12,1.87,3.7c0,8.8,0.05,53.72-0.12,72.05c-0.03,2.88-0.06,4.91-0.08,5.75","M62.43,38.32c0,2.18-1.1,4.31-1.9,6.04C54.57,57.4,44.96,71.84,35,78.75","M64.12,38.08c4.45,8.37,16.21,25.33,24.99,33.19c1.96,1.76,4.35,4.18,6.9,5"],父:["M38.49,18.25c0.39,1.38,0.07,2.89-0.59,4.16C32,33.91,26.32,39.13,18.75,45.62","M69.38,19.5c7.25,4,14.29,9.68,18.88,15.5","M67.7,39.68c0.55,1.57,0.31,3.8-0.42,5.92C60.63,64.87,48,80.25,23,90.25","M34.25,47c4.83,0,29,25.38,45.99,37.02c3.54,2.43,7.39,4.55,11.51,5.77"],雨:["M25.75,22.37c1.87,0.4,4.47,0.62,6.32,0.4c11.68-1.39,28.28-3.77,41.25-4.64c2.49-0.17,4.37-0.12,7.18,0.28","M15.5,41.25c1.25,1.5,1.66,3.26,1.89,5.19c1.24,10.69,2.19,26.61,2.66,36.31c0.13,2.7,0.2,5,0.2,6","M18.25,44.25c1.42-0.09,62.76-5.33,69.5-6c2.5-0.25,4.61,1,4.5,3.75c-0.5,12.75-1.77,28.11-6,44.75c-1.88,7.38-5.38,1.88-8.5-1.25","M52.25,23.5C53.31,24.56,54,26.25,54,28c0,0.82-0.25,37.8-0.43,53c-0.04,3.43-0.07,5.74-0.07,6.25","M31,53.5c4.21,1.24,8.95,3.94,11.25,6","M30.5,68.75c3.8,1.26,9.68,5.89,11.75,8","M66.88,48.88c4.98,1.99,10.63,5.97,12.62,7.62","M67.25,66.5c2.75,1,9,5.5,11,7.75"]},Yr=["N5","N4","N3","N2","N1"],ht=24,jv=p.lazy(()=>nt(()=>import("./N1KanjiStrokeAnimation-D-4BvSj9.js"),[])),Cv=p.lazy(()=>nt(()=>import("./N2KanjiStrokeAnimation-jwwpvGB7.js"),[])),Sv=p.lazy(()=>nt(()=>import("./N3KanjiStrokeAnimation-DW5-BqxA.js"),[])),wv=p.lazy(()=>nt(()=>import("./N4KanjiStrokeAnimation-zuZIjZGy.js"),[]));function oa(n){return n==="N1"||n==="N2"||n==="N3"}function Ws(n){return n.normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").toLocaleLowerCase("vi")}function Mv(n,e){if(e<=7)return Array.from({length:e},(i,a)=>a+1);const t=new Set([1,e,n-1,n,n+1]);return n<=3&&(t.add(2),t.add(3),t.add(4)),n>=e-2&&(t.add(e-3),t.add(e-2),t.add(e-1)),[...t].filter(i=>i>=1&&i<=e).sort((i,a)=>i-a)}function Zr(n){const e=[...n];for(let t=e.length-1;t>0;t-=1){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function zs(n){return Zr(n).slice(0,10).map(e=>{const t=[...new Set(n.filter(i=>i.kanji!==e.kanji&&i.meaning!==e.meaning).map(i=>i.meaning))];return{entry:e,answers:Zr([e.meaning,...Zr(t).slice(0,3)])}})}function nl(){const{level:n}=Yn(),e=bn(),t=Wt(),{pathname:i}=ve(),a=i.startsWith("/ja/cards"),r=Yr.find(b=>b===n)??null,[c,o]=p.useState({}),[s,h]=p.useState(null),[f,u]=p.useState(""),[d,N]=p.useState(!1),[v,y]=p.useState(null),[k,m]=p.useState(1),g=p.useRef(null);p.useEffect(()=>{m(1),y(null)},[r]),p.useEffect(()=>{if(!oa(r)||c[r])return;let b=!1;const B=r;return h(null),bv(B).then(R=>{b||o(K=>({...K,[B]:R}))}).catch(R=>{b||(console.error(`Failed to load JLPT ${B} Kanji data`,R),h(B))}),()=>{b=!0}},[r,c]);const x=oa(r)?c[r]??[]:r?$g(r):[],T=oa(r)&&!c[r]&&s!==r,S=oa(r)&&s===r,j=p.useMemo(()=>{const b=Ws(f.trim());return x.filter(B=>b?Ws([B.kanji,...B.onyomi,...B.kunyomi,B.meaning,B.hanViet,B.exampleWord,B.exampleReading,B.exampleMeaning].join(" ")).includes(b):!0)},[x,f]),w=Math.max(1,Math.ceil(j.length/ht)),C=Math.min(k,w),V=j.slice((C-1)*ht,C*ht),L=Mv(C,w),W=b=>{const B=Math.min(Math.max(b,1),w);m(B),y(null),window.requestAnimationFrame(()=>{var R;(R=g.current)==null||R.scrollIntoView({block:"start",behavior:"smooth"})})};return e.code!=="ja"?l.jsx(en,{to:`/${e.code}/path`,replace:!0}):!r&&!n&&a?l.jsxs(l.Fragment,{children:[l.jsx(J,{title:"Kanji theo cấp độ JLPT",sub:"Chọn cấp độ để tra cứu Kanji và làm bài kiểm tra."}),l.jsx("div",{className:"grid gap-3",children:Yr.map(b=>l.jsxs(H,{to:`/ja/cards/${b}`,className:"flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5",children:[l.jsxs("div",{children:[l.jsxs("b",{className:"text-base",children:["JLPT ",b]}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:Is(b)?`${Is(b)} chữ · Có dữ liệu tra cứu và kiểm tra`:"Dữ liệu đang được bổ sung"})]}),l.jsx("span",{className:"text-lg font-bold text-[var(--acc)]","aria-hidden":"true",children:"→"})]},b))})]}):r?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-3",children:[l.jsx(H,{to:a?"/ja/cards":`/ja/path/jlpt/${r}`,className:"font-bold text-[var(--acc)]",children:a?"← Tất cả cấp độ Kanji":`← Lộ trình JLPT ${r}`}),l.jsxs("label",{className:"flex items-center gap-2 text-sm font-semibold",children:["Cấp độ",l.jsx("select",{value:r,onChange:b=>t(a?`/ja/cards/${b.target.value}`:`/ja/path/jlpt/${b.target.value}/kanji`),className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3",children:Yr.map(b=>l.jsx("option",{value:b,children:b},b))})]})]}),l.jsx(J,{title:`Kanji JLPT ${r}`,sub:T?`Đang tải dữ liệu Kanji ${r}...`:x.length?`${x.length} chữ Kanji · Tìm kiếm, xem cách viết và tự kiểm tra`:`Dữ liệu Kanji ${r} đang được bổ sung.`}),x.length>0&&l.jsxs("p",{className:"mb-4 text-sm text-[var(--mut)]",children:["Danh sách tham khảo JLPT ",r,"; JLPT không ban hành một danh sách Kanji chính thức duy nhất."]}),T?l.jsxs("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",role:"status",children:["Đang tải dữ liệu Kanji ",r,"..."]}):S?l.jsxs("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--bad)]",role:"alert",children:["Không tải được dữ liệu Kanji ",r,". Vui lòng tải lại trang để thử lại."]}):x.length===0?l.jsxs("div",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:["Chưa có dữ liệu Kanji cho JLPT ",r,". Hiện đã có đầy đủ danh sách N5, N4, N3, N2 và N1."]}):d?l.jsx(Vv,{entries:x,onExit:()=>N(!1)}):l.jsxs("section",{ref:g,className:"grid scroll-mt-4 gap-4","aria-label":`Danh sách Kanji ${r}`,children:[l.jsxs("div",{className:"grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]",children:[l.jsxs("label",{className:"grid gap-1 text-sm font-semibold",children:["Tìm Kanji, cách đọc hoặc nghĩa",l.jsx("input",{type:"search",value:f,onChange:b=>{u(b.target.value),m(1),y(null)},placeholder:"Ví dụ: 日, ニチ, ひ, mặt trời",className:"min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 font-normal"})]}),l.jsxs("button",{type:"button",onClick:()=>N(!0),className:"min-h-11 self-end rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:["Kiểm tra ",r]})]}),l.jsx("p",{className:"text-sm text-[var(--mut)]","aria-live":"polite",children:j.length>0?`Hiển thị ${(C-1)*ht+1}–${Math.min(C*ht,j.length)} / ${j.length} chữ.`:"Không có chữ nào phù hợp."}),j.length===0?l.jsx("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:"Không tìm thấy Kanji phù hợp."}):l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:V.map(b=>l.jsxs("article",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsxs("div",{className:"flex items-start gap-4",children:[l.jsx("span",{className:"grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[var(--bg)] font-[var(--disp)] text-4xl font-bold text-[var(--acc)]",lang:"ja",children:b.kanji}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h2",{className:"text-lg font-bold",children:b.meaning}),l.jsxs("p",{className:"mt-1 text-sm",children:[l.jsx("b",{children:"Âm Hán-Việt:"})," ",b.hanViet]}),l.jsxs("p",{className:"mt-1 text-sm",children:[l.jsx("b",{children:"On'yomi:"})," ",b.onyomi.join("、")||"—"]}),l.jsxs("p",{className:"text-sm",children:[l.jsx("b",{children:"Kun'yomi:"})," ",b.kunyomi.join("、")||"—"]})]})]}),l.jsxs("div",{className:"mt-4 border-t border-[var(--line)] pt-3",children:[l.jsxs("p",{className:"font-[var(--disp)] text-lg",lang:"ja",children:[b.exampleWord,"（",b.exampleReading,"）"]}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:b.exampleMeaning}),b.exampleSentence&&l.jsxs(l.Fragment,{children:[l.jsx("p",{className:"mt-2 font-[var(--disp)] text-base",lang:"ja",children:b.exampleSentence}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:b.sentenceTranslation})]})]}),l.jsx("button",{type:"button","aria-expanded":v===b.kanji,onClick:()=>y(B=>B===b.kanji?null:b.kanji),className:"mt-3 min-h-10 rounded-lg border border-[var(--acc)] px-3 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]",children:v===b.kanji?"Ẩn cách viết":"Xem cách viết"}),v===b.kanji&&(r==="N1"?l.jsx(p.Suspense,{fallback:l.jsx("p",{className:"mt-4 text-sm text-[var(--mut)]",role:"status",children:"Đang tải dữ liệu nét viết…"}),children:l.jsx(jv,{kanji:b.kanji},b.kanji)}):r==="N2"?l.jsx(p.Suspense,{fallback:l.jsx("p",{className:"mt-4 text-sm text-[var(--mut)]",role:"status",children:"Đang tải dữ liệu nét viết…"}),children:l.jsx(Cv,{kanji:b.kanji},b.kanji)}):r==="N3"?l.jsx(p.Suspense,{fallback:l.jsx("p",{className:"mt-4 text-sm text-[var(--mut)]",role:"status",children:"Đang tải dữ liệu nét viết…"}),children:l.jsx(Sv,{kanji:b.kanji},b.kanji)}):r==="N4"?l.jsx(p.Suspense,{fallback:l.jsx("p",{className:"mt-4 text-sm text-[var(--mut)]",role:"status",children:"Đang tải dữ liệu nét viết…"}),children:l.jsx(wv,{kanji:b.kanji},b.kanji)}):l.jsx(vv,{kanji:b.kanji,paths:Tv[b.kanji]},b.kanji))]},b.kanji))}),j.length>ht&&l.jsxs("nav",{className:"flex flex-wrap items-center justify-center gap-2 py-2","aria-label":"Phân trang danh sách Kanji",children:[l.jsx("button",{type:"button",onClick:()=>W(C-1),disabled:C===1,className:"min-h-10 rounded-lg border border-[var(--line)] px-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40",children:"← Trước"}),L.map((b,B)=>{const R=L[B-1],K=R!==void 0&&b-R>1;return l.jsxs("span",{className:"flex items-center gap-2",children:[K&&l.jsx("span",{className:"px-1 text-[var(--mut)]","aria-hidden":"true",children:"…"}),l.jsx("button",{type:"button",onClick:()=>W(b),"aria-current":b===C?"page":void 0,className:`min-h-10 min-w-10 rounded-lg border px-3 text-sm font-bold ${b===C?"border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]":"border-[var(--line)] text-[var(--text)]"}`,children:b})]},b)}),l.jsx("button",{type:"button",onClick:()=>W(C+1),disabled:C===w,className:"min-h-10 rounded-lg border border-[var(--line)] px-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40",children:"Sau →"})]}),l.jsxs("p",{className:"text-xs text-[var(--mut)]",children:["Dữ liệu thứ tự nét:"," ",l.jsx("a",{href:"https://kanjivg.tagaini.net/",target:"_blank",rel:"noreferrer",className:"underline",children:"KanjiVG"})," ","của Ulrich Apel, theo giấy phép"," ",l.jsx("a",{href:"https://creativecommons.org/licenses/by-sa/3.0/",target:"_blank",rel:"noreferrer",className:"underline",children:"CC BY-SA 3.0"}),". Các nét được hiển thị lần lượt thành hoạt ảnh.",(r==="N1"||r==="N2"||r==="N3"||r==="N4")&&l.jsxs(l.Fragment,{children:[" ","Danh sách và cách đọc ",r," tham khảo"," ",l.jsx("a",{href:"https://kanjiapi.dev/",target:"_blank",rel:"noreferrer",className:"underline",children:"KanjiAPI.dev / KANJIDIC2"})," ","theo CC BY-SA 4.0; âm Hán-Việt tham khảo"," ",l.jsx("a",{href:"https://www.unicode.org/Public/UNIDATA/Unihan.zip",target:"_blank",rel:"noreferrer",className:"underline",children:"Unicode Unihan"}),"."]}),(r==="N1"||r==="N2")&&l.jsxs(l.Fragment,{children:[" ","Ví dụ từ vựng tham khảo"," ",l.jsx("a",{href:"https://jisho.org/",target:"_blank",rel:"noreferrer",className:"underline",children:"Jisho.org"})," ","và"," ",l.jsx("a",{href:"https://www.edrdg.org/jmdict/j_jmdict.html",target:"_blank",rel:"noreferrer",className:"underline",children:"JMdict"})," ","theo"," ",l.jsx("a",{href:"https://creativecommons.org/licenses/by-sa/4.0/",target:"_blank",rel:"noreferrer",className:"underline",children:"CC BY-SA 4.0"}),";"," ","âm Hán-Việt bổ sung tham khảo"," ",l.jsx("a",{href:"https://hvdic.thivien.net/",target:"_blank",rel:"noreferrer",className:"underline",children:"Từ điển Hán Nôm"}),"."]})]})]})]}):l.jsx(en,{to:a?"/ja/cards":"/ja/path",replace:!0})}function Vv({entries:n,onExit:e}){const[t,i]=p.useState(()=>zs(n)),[a,r]=p.useState(0),[c,o]=p.useState(null),[s,h]=p.useState(0),f=t[a],u=()=>{i(zs(n)),r(0),o(null),h(0)};if(!f)return l.jsxs("section",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-7","aria-live":"polite",children:[l.jsx("h2",{className:"text-xl font-bold",children:"Hoàn thành bài kiểm tra"}),l.jsxs("p",{className:"mt-3 text-3xl font-extrabold text-[var(--acc)]",children:[s," / ",t.length]}),l.jsxs("div",{className:"mt-5 flex flex-wrap gap-3",children:[l.jsx("button",{type:"button",onClick:u,className:"min-h-11 rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90",children:"Làm lại"}),l.jsx("button",{type:"button",onClick:e,className:"min-h-11 rounded-xl border border-[var(--line)] px-5 font-bold hover:border-[var(--acc)]",children:"Về danh sách Kanji"})]})]});const d=c!==null,N=c===f.entry.meaning;return l.jsxs("section",{className:"grid gap-4","aria-label":"Bài kiểm tra Kanji",children:[l.jsxs("div",{className:"flex items-center justify-between text-sm text-[var(--mut)]",children:[l.jsxs("span",{children:["Câu ",a+1," / ",t.length]}),l.jsxs("span",{children:["Điểm: ",s]})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",role:"progressbar","aria-label":"Tiến độ kiểm tra","aria-valuemin":0,"aria-valuemax":t.length,"aria-valuenow":a,children:l.jsx("div",{className:"h-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none",style:{width:`${Math.round(a/t.length*100)}%`}})}),l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center",children:[l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Chọn nghĩa tiếng Việt"}),l.jsx("p",{className:"mt-2 font-[var(--disp)] text-7xl font-extrabold text-[var(--acc)]",lang:"ja",children:f.entry.kanji})]}),l.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:f.answers.map(v=>{const y=v===f.entry.meaning,m=d?y?"border-[var(--ok)] bg-[var(--okbg)]":v===c?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)]":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]";return l.jsx("button",{type:"button",disabled:d,onClick:()=>{o(v),y&&h(g=>g+1)},className:`min-h-12 rounded-xl border px-4 py-3 text-left font-semibold ${m} disabled:cursor-default`,children:v},v)})}),d&&l.jsxs(l.Fragment,{children:[l.jsxs("p",{className:`rounded-xl p-3 text-sm ${N?"bg-[var(--okbg)] text-[var(--ok)]":"bg-[var(--badbg)] text-[var(--bad)]"}`,role:"status",children:[N?"Chính xác!":`Chưa đúng. ${f.entry.kanji} có nghĩa là “${f.entry.meaning}”.`,l.jsxs("span",{className:"mt-1 block text-[var(--ink)]",children:["On: ",f.entry.onyomi.join("、")||"—"," · Kun: ",f.entry.kunyomi.join("、")||"—"]})]}),l.jsx("button",{type:"button",onClick:()=>r(v=>v+1),className:"min-h-11 justify-self-start rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90",children:a===t.length-1?"Xem kết quả":"Câu tiếp theo"})]}),!d&&l.jsx("button",{type:"button",onClick:e,className:"min-h-11 justify-self-start rounded-xl border border-[var(--line)] px-5 font-bold hover:border-[var(--acc)]",children:"Thoát bài kiểm tra"})]})}const Ev="lingo.auth.session.v1",el="".replace(/\/+$/,""),qs=500;function Bv(){try{const n=localStorage.getItem(Ev),e=n?JSON.parse(n).token:void 0;if(e)return e}catch{}throw new Error("Vui lòng đăng nhập để dùng tính năng dịch.")}async function Lv(n,e){if(!el)throw new Error("API chưa được cấu hình. Hãy đặt VITE_API_URL rồi deploy lại frontend.");const t=Bv();let i;try{i=await fetch(`${el}/api/translate`,{method:"POST",headers:{Authorization:`Bearer ${t}`,"Content-Type":"application/json"},body:JSON.stringify({text:n,direction:e})})}catch{throw new Error(`Không thể kết nối máy chủ API tại ${el}.`)}const a=await i.json().catch(()=>null);if(!i.ok)throw new Error((a==null?void 0:a.error)||(a==null?void 0:a.message)||(i.status===401?"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.":i.status===429?"Bạn dịch hơi nhanh, hãy thử lại sau ít giây.":"Không dịch được lúc này. Hãy thử lại."));if(!(a!=null&&a.translation))throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");return{translation:a.translation,reading:a.reading??"",direction:a.direction??""}}const Pv=[{value:"auto",label:"Tự nhận diện"},{value:"ja-vi",label:"Nhật → Việt"},{value:"vi-ja",label:"Việt → Nhật"}],ni="min-h-10 cursor-pointer rounded-lg px-4 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50";function Rv({initialText:n=""}){const{account:e}=xe(),[t,i]=p.useState(n),[a,r]=p.useState("auto"),[c,o]=p.useState(null),[s,h]=p.useState(!1),[f,u]=p.useState(""),[d,N]=p.useState(!1),v=p.useRef(0);p.useEffect(()=>()=>{v.current+=1,"speechSynthesis"in window&&window.speechSynthesis.cancel()},[]);const y=t.trim(),k=async()=>{if(!y||s)return;const S=++v.current;h(!0),u(""),N(!1);try{const j=await Lv(y,a);S===v.current&&o(j)}catch(j){S===v.current&&(o(null),u(j instanceof Error?j.message:"Không dịch được lúc này."))}finally{S===v.current&&h(!1)}},m=()=>{c&&(i(c.translation),r(c.direction==="ja-vi"?"vi-ja":c.direction==="vi-ja"?"ja-vi":"auto"),o(null),u(""))},g=async()=>{if(c)try{await navigator.clipboard.writeText(c.translation),N(!0)}catch{u("Không sao chép được. Hãy bôi đen và sao chép thủ công.")}},x=S=>{if(!("speechSynthesis"in window)){u("Trình duyệt này không hỗ trợ phát âm tự động.");return}const j=new SpeechSynthesisUtterance(S);j.lang="ja-JP",j.rate=.85;const w=window.speechSynthesis.getVoices().find(C=>C.lang.toLowerCase().startsWith("ja"));w&&(j.voice=w),window.speechSynthesis.cancel(),window.speechSynthesis.speak(j)};if(!e)return l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-sm sm:p-5",children:[l.jsx("p",{className:"font-bold",children:"Đăng nhập để dùng ô dịch"}),l.jsx("p",{className:"mt-1 text-[var(--mut)]",children:"Tính năng dịch dành cho tài khoản đã đăng nhập."}),l.jsx(H,{to:"/ja/account",className:"mt-3 inline-block font-bold text-[var(--acc)]",children:"Đăng nhập →"})]});const T=(c==null?void 0:c.direction)==="vi-ja";return l.jsxs("section",{"aria-label":"Ô dịch Nhật Việt",className:"grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5",children:[l.jsx("div",{className:"flex flex-wrap gap-1 rounded-xl bg-[var(--line)] p-1",role:"group","aria-label":"Chiều dịch",children:Pv.map(S=>l.jsx("button",{type:"button","aria-pressed":a===S.value,onClick:()=>r(S.value),className:`min-h-9 flex-1 cursor-pointer rounded-lg px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--acc)] ${a===S.value?"bg-[var(--card)] text-[var(--ink)]":"text-[var(--mut)] hover:text-[var(--ink)]"}`,children:S.label},S.value))}),l.jsxs("label",{className:"grid gap-1",children:[l.jsx("span",{className:"sr-only",children:"Văn bản cần dịch"}),l.jsx("textarea",{value:t,onChange:S=>i(S.target.value.slice(0,qs)),onKeyDown:S=>{S.key==="Enter"&&(S.ctrlKey||S.metaKey)&&k()},rows:4,placeholder:"Nhập câu tiếng Nhật hoặc tiếng Việt cần dịch…",className:"w-full resize-y rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 font-[var(--disp)] text-lg leading-7 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--acc)]"}),l.jsxs("span",{className:"text-right text-xs text-[var(--mut)]",children:[t.length," / ",qs," · Ctrl+Enter để dịch"]})]}),l.jsxs("div",{className:"flex flex-wrap gap-2",children:[l.jsx("button",{type:"button",disabled:!y||s,onClick:()=>void k(),className:`${ni} border border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)] hover:opacity-90`,children:s?"Đang dịch…":"Dịch"}),l.jsx("button",{type:"button",disabled:!t&&!c,onClick:()=>{i(""),o(null),u("")},className:`${ni} border border-[var(--line)] hover:border-[var(--acc)]`,children:"Xóa"})]}),f&&l.jsx("p",{className:"rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]",role:"alert",children:f}),c&&l.jsxs("div",{className:"grid gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4","aria-live":"polite",children:[l.jsx("p",{className:`whitespace-pre-wrap text-lg leading-7 ${T?"font-[var(--disp)] text-xl":""}`,children:c.translation}),c.reading&&l.jsx("p",{className:"text-sm text-[var(--mut)]",children:c.reading}),l.jsxs("div",{className:"mt-1 flex flex-wrap gap-2",children:[l.jsx("button",{type:"button",onClick:()=>void g(),className:`${ni} border border-[var(--line)] hover:border-[var(--acc)]`,children:d?"Đã sao chép":"Sao chép"}),l.jsx("button",{type:"button",onClick:()=>x(T?c.translation:y),className:`${ni} border border-[var(--acc)] text-[var(--acc)] hover:bg-[var(--card)]`,children:"Nghe tiếng Nhật"}),l.jsx("button",{type:"button",onClick:m,className:`${ni} border border-[var(--line)] hover:border-[var(--acc)]`,children:"⇄ Đảo chiều"})]})]})]})}function Dv(){return bn().code!=="ja"?l.jsx(en,{to:"/ja",replace:!0}):l.jsxs(l.Fragment,{children:[" ",l.jsx(H,{to:"/ja/path",className:"mb-4 inline-block font-bold text-[var(--acc)]",children:"← Lộ trình"}),l.jsx(J,{title:"Dịch Nhật ↔ Việt",sub:"Nhập câu bất kỳ để dịch, xem cách đọc hiragana và nghe phát âm."}),l.jsx(Rv,{})]})}function _v(n,e){return{id:`${e}-${n.lessonNumber}-${n.word}-${n.reading}`,word:n.word,reading:n.reading,meaning:n.meaning,lessonNumber:n.lessonNumber}}function Av(n,e){const t=new Set,i=[];for(const a of n){const r=_v(a,e);t.has(r.id)||(t.add(r.id),i.push(r))}return i}function lt(n){const e=[...n];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function $v(n,e){return lt(n).slice(0,e)}const Kv={meaning:"meaning",reading:"reading",reverse:"word"};function Kg(n,e,t,i=!1){const a=o=>({value:o[t],sub:t==="word"&&o.reading!==o.word?o.reading:void 0}),r=new Set([e[t]]),c=[];for(const o of lt(n))if(!r.has(o[t])&&!(i&&o.reading===e.reading)&&(r.add(o[t]),c.push(a(o)),c.length===3))break;return lt([a(e),...c])}function Hg(n,e,t){const i=Kg(e,t,Kv[n]);return n==="meaning"?{word:t,prompt:t.word,promptSub:t.reading!==t.word?t.reading:void 0,answer:t.meaning,options:i}:n==="reading"?{word:t,prompt:t.word,answer:t.reading,options:i}:{word:t,prompt:t.meaning,answer:t.word,options:i}}function Hv(n,e,t){const i=n.length>1?n.filter(c=>c.id!==t):n,a=i.map(c=>1+(e[c.id]??0)*2);let r=Math.random()*a.reduce((c,o)=>c+o,0);for(let c=0;c<i.length;c++)if(r-=a[c],r<=0)return i[c];return i[i.length-1]}const Iv=["match","race","reorder","fill","listen"],tl=n=>Math.floor(n/100)+1,Os=[{id:"sessions3",title:"Chơi 3 lượt",target:3,reward:15,progress:n=>n.sessions},{id:"correct20",title:"Trả lời đúng 20 câu",target:20,reward:20,progress:n=>n.correct},{id:"modes2",title:"Thử 2 trò khác nhau",target:2,reward:15,progress:n=>n.modes.length},{id:"perfect1",title:"Một lượt hoàn hảo (không sai câu nào)",target:1,reward:20,progress:n=>n.perfect},{id:"xp50",title:"Kiếm 50 XP",target:50,reward:20,progress:n=>n.xp}];function Us(n){const e=Math.floor(new Date(n).getTime()/864e5);return[0,1,2].map(t=>Os[(e+t)%Os.length])}const ba=[{id:"first",icon:"🌱",title:"Khởi đầu",desc:"Hoàn thành lượt chơi đầu tiên",earned:n=>n.stats.sessions>=1},{id:"streak3",icon:"🔥",title:"Chuỗi 3 ngày",desc:"Học 3 ngày liên tiếp",earned:n=>n.streak>=3},{id:"streak7",icon:"🔥",title:"Chuỗi 7 ngày",desc:"Học 7 ngày liên tiếp",earned:n=>n.streak>=7},{id:"streak30",icon:"🏆",title:"Chuỗi 30 ngày",desc:"Học 30 ngày liên tiếp",earned:n=>n.streak>=30},{id:"perfect",icon:"🎯",title:"Hoàn hảo",desc:"Một lượt không sai câu nào",earned:n=>n.stats.perfect>=1},{id:"perfect5",icon:"✨",title:"Năm lần hoàn hảo",desc:"5 lượt không sai câu nào",earned:n=>n.stats.perfect>=5},{id:"correct100",icon:"💯",title:"100 câu đúng",desc:"Tổng cộng 100 câu trả lời đúng",earned:n=>n.stats.correct>=100},{id:"combo10",icon:"⚡",title:"Chuỗi 10",desc:"Đúng liên tiếp 10 câu ở Đua 60 giây",earned:n=>n.stats.bestCombo>=10},{id:"allmodes",icon:"🧭",title:"Thử mọi trò",desc:"Chơi đủ cả 5 trò",earned:n=>Iv.every(e=>n.stats.modes.includes(e))},{id:"cleared10",icon:"🧠",title:"Chinh phục từ khó",desc:"Trị xong 10 từ/câu hay sai",earned:n=>n.stats.cleared>=10},{id:"level5",icon:"⭐",title:"Cấp 5",desc:"Đạt cấp 5",earned:n=>n.level>=5}],Ta=[1,3,7,14,30],Ig=Ta.length-1;function il(n,e){const t=new Date(`${n}T00:00:00`);return t.setDate(t.getDate()+e),t.toLocaleDateString("sv-SE")}function Wv(n,e,t){if(!e)return{box:0,due:il(t,Ta[0])};if(!n)return{box:1,due:il(t,Ta[1])};if(n.due>t)return n;const i=Math.min(n.box+1,Ig);return{box:i,due:il(t,Ta[i])}}function Fs(n,e,t,i){const a=Wv(n[e],t,i);return a===n[e]?n:{...n,[e]:a}}const Wg="jlpt-game-progress-v1",sa=()=>new Date().toLocaleDateString("sv-SE"),Qs=(n,e)=>Math.round((new Date(e).getTime()-new Date(n).getTime())/864e5),Ja=n=>({day:n,sessions:0,correct:0,xp:0,perfect:0,modes:[],claimed:[]}),al={sessions:0,correct:0,perfect:0,bestCombo:0,cleared:0,modes:[]};function zv(){const n={xp:0,streak:0,lastDay:"",weak:{},daily:Ja(""),stats:al,badges:{},srs:{},updatedAt:0};try{const e=localStorage.getItem(Wg);if(!e)return n;const t=JSON.parse(e);return{xp:t.xp??0,streak:t.streak??0,lastDay:t.lastDay??"",weak:t.weak??{},daily:{...n.daily,...t.daily},stats:{...al,...t.stats},badges:t.badges??{},srs:t.srs??{},updatedAt:t.updatedAt??0}}catch{return{xp:0,streak:0,lastDay:"",weak:{},daily:Ja(""),stats:al,badges:{},srs:{},updatedAt:0}}}function qv(){const[n,e]=p.useState(zv),t=p.useRef(n),i=p.useCallback(u=>{const d={...u,updatedAt:Date.now()};t.current=d,e(d);try{localStorage.setItem(Wg,JSON.stringify(d))}catch{}},[]),a=p.useCallback(u=>{const d=t.current;i({...d,weak:{...d.weak,[u]:Math.min(5,(d.weak[u]??0)+1)},srs:Fs(d.srs,u,!1,sa())})},[i]),r=p.useCallback(u=>{const d=t.current,N=Fs(d.srs,u,!0,sa()),v=d.weak[u]??0;let y=d.weak,k=d.stats;if(v){const m=v-1;y={...d.weak},m>0?y[u]=m:(delete y[u],k={...d.stats,cleared:d.stats.cleared+1})}N===d.srs&&y===d.weak||i({...d,weak:y,stats:k,srs:N})},[i]),c=p.useCallback(u=>{const d=t.current,N=sa(),v=d.daily.day===N?d.daily:Ja(N),y={...v,sessions:v.sessions+1,correct:v.correct+u.correct,xp:v.xp+u.xp,perfect:v.perfect+(u.perfect?1:0),modes:v.modes.includes(u.mode)?v.modes:[...v.modes,u.mode]},k=Us(N).filter(C=>!y.claimed.includes(C.id)&&C.progress(y)>=C.target);y.claimed=[...y.claimed,...k.map(C=>C.id)];const m=k.reduce((C,V)=>C+V.reward,0),g=d.lastDay===N?d.streak:d.lastDay&&Qs(d.lastDay,N)===1?d.streak+1:1,x=d.xp+u.xp+m,T={sessions:d.stats.sessions+1,correct:d.stats.correct+u.correct,perfect:d.stats.perfect+(u.perfect?1:0),bestCombo:Math.max(d.stats.bestCombo,u.bestCombo??0),cleared:d.stats.cleared,modes:d.stats.modes.includes(u.mode)?d.stats.modes:[...d.stats.modes,u.mode]},S=tl(x),j=ba.filter(C=>!d.badges[C.id]&&C.earned({xp:x,level:S,streak:g,stats:T})),w={...d.badges,...Object.fromEntries(j.map(C=>[C.id,N]))};return i({...d,xp:x,streak:g,lastDay:N,daily:y,stats:T,badges:w}),{xp:u.xp,bonus:m,level:S,levelUp:S>tl(d.xp),completedQuests:k,newBadges:j}},[i]),o=sa(),s=n.daily.day===o?n.daily:Ja(o),h=Us(o).map(u=>({quest:u,value:Math.min(u.target,u.progress(s)),done:s.claimed.includes(u.id)})),f=n.lastDay&&Qs(n.lastDay,o)<=1?n.streak:0;return{xp:n.xp,level:tl(n.xp),levelXp:n.xp%100,streak:f,weak:n.weak,srs:n.srs,quests:h,badges:n.badges,completeSession:c,markWrong:a,markRight:r}}function Ov({quests:n}){return l.jsxs("section",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4",children:[l.jsx("b",{className:"text-base",children:"Nhiệm vụ hôm nay"}),l.jsx("ul",{className:"mt-3 grid gap-3",children:n.map(({quest:e,value:t,done:i})=>l.jsxs("li",{children:[l.jsxs("div",{className:"flex items-baseline justify-between gap-3 text-sm",children:[l.jsxs("span",{className:i?"font-bold text-green-700":"font-bold",children:[i?"✅ ":"",e.title]}),l.jsxs("span",{className:"shrink-0 text-[var(--mut)]",children:[t,"/",e.target," · +",e.reward," XP"]})]}),l.jsx("div",{className:"mt-1 h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:`h-full ${i?"bg-green-600":"bg-[var(--acc)]"}`,style:{width:`${t/e.target*100}%`}})})]},e.id))})]})}function Uv({earned:n}){const e=ba.filter(t=>n[t.id]).length;return l.jsxs("details",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4",children:[l.jsxs("summary",{className:"cursor-pointer font-bold",children:["Huy hiệu (",e,"/",ba.length,")"]}),l.jsx("ul",{className:"mt-3 grid gap-3 sm:grid-cols-2",children:ba.map(t=>{const i=!!n[t.id];return l.jsxs("li",{className:`flex items-center gap-3 rounded-xl border border-[var(--line)] p-3 ${i?"":"opacity-50 grayscale"}`,children:[l.jsx("span",{className:"text-2xl","aria-hidden":"true",children:t.icon}),l.jsxs("div",{children:[l.jsx("p",{className:"text-sm font-bold",children:t.title}),l.jsx("p",{className:"text-xs text-[var(--mut)]",children:t.desc})]})]},t.id)})})]})}function Fv({outcome:n,summary:e}){return l.jsxs("div",{className:"grid gap-3",children:[l.jsxs("p",{className:"text-3xl font-bold",children:["+",n.xp," XP"]}),l.jsx("p",{className:"text-[var(--mut)]",children:e}),n.levelUp&&l.jsxs("p",{className:"font-bold text-[var(--acc)]",children:["⭐ Lên cấp ",n.level,"!"]}),n.completedQuests.length>0&&l.jsxs("div",{className:"rounded-xl bg-green-50 p-3 text-left text-sm text-green-800",children:[l.jsxs("p",{className:"font-bold",children:["Hoàn thành nhiệm vụ · +",n.bonus," XP"]}),l.jsx("ul",{className:"mt-1",children:n.completedQuests.map(t=>l.jsxs("li",{children:["✅ ",t.title," (+",t.reward," XP)"]},t.id))})]}),n.newBadges.length>0&&l.jsxs("div",{className:"rounded-xl bg-[var(--bg)] p-3 text-left text-sm",children:[l.jsx("p",{className:"font-bold",children:"Huy hiệu mới"}),l.jsx("ul",{className:"mt-1",children:n.newBadges.map(t=>l.jsxs("li",{children:[t.icon," ",t.title,": ",t.desc]},t.id))})]})]})}const Qv=6;function Gv(n){const e=[...new Map(n.map(i=>[i.meaning,i])).values()],t=$v(e,Qv);return lt(t.flatMap(i=>[{key:`${i.id}-t`,pairId:i.id,kind:"term",text:i.word,sub:i.reading!==i.word?i.reading:void 0},{key:`${i.id}-m`,pairId:i.id,kind:"meaning",text:i.meaning}]))}function Xv({words:n,onRight:e,onWrong:t,onFinish:i}){const[a]=p.useState(()=>Gv(n)),[r,c]=p.useState(null),[o,s]=p.useState(new Set),[h,f]=p.useState([]),[u,d]=p.useState(0),N=p.useRef(void 0),v=p.useRef(!1),y=a.length/2;p.useEffect(()=>()=>window.clearTimeout(N.current),[]),p.useEffect(()=>{if(y>0&&o.size===y&&!v.current){v.current=!0;const m=u===0?10:0;N.current=window.setTimeout(()=>i({xp:y*5+m,correct:y,mistakes:u}),500)}},[o,u,y,i]);const k=m=>{if(o.has(m.pairId)||h.length>0)return;if(!r)return c(m.key);if(r===m.key)return c(null);const g=a.find(x=>x.key===r);if(!g||g.kind===m.kind)return c(m.key);g.pairId===m.pairId?(s(x=>new Set(x).add(m.pairId)),e(m.pairId),c(null)):(f([g.key,m.key]),d(x=>x+1),t(g.pairId),t(m.pairId),N.current=window.setTimeout(()=>{f([]),c(null)},600))};return a.length<4?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Cần ít nhất 2 từ để chơi chế độ này."}):l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Ghép từ với nghĩa đúng · Đã ghép ",o.size,"/",y," · Sai ",u," lần"]}),l.jsx("div",{className:"grid grid-cols-2 gap-3 sm:grid-cols-3",children:a.map(m=>{const g=o.has(m.pairId),x=h.includes(m.key),T=r===m.key,S=g?"border-transparent bg-[var(--bg)] opacity-40":x?"border-[var(--bad)] bg-[var(--badbg)]":T?"border-[var(--acc)] bg-[var(--bg)]":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]";return l.jsxs("button",{type:"button",disabled:g,onClick:()=>k(m),className:`flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 p-3 text-center transition-colors ${S}`,children:[l.jsx("span",{className:m.kind==="term"?"text-xl font-bold":"text-base",children:m.text}),m.sub&&l.jsx("span",{className:"text-sm text-[var(--mut)]",children:m.sub})]},m.key)})})]})}const Gs=60,Jv={meaning:"Chọn nghĩa đúng của từ",reading:"Chọn cách đọc đúng của từ",reverse:"Chọn từ tiếng Nhật đúng với nghĩa"};function Yv({variant:n,words:e,pool:t,weak:i,onRight:a,onWrong:r,onFinish:c}){const o=p.useRef(i),s=b=>Hg(n,t,Hv(e,o.current,b)),[h,f]=p.useState(()=>s(null)),[u,d]=p.useState(Gs),[N,v]=p.useState(0),[y,k]=p.useState(0),[m,g]=p.useState(0),[x,T]=p.useState(0),[S,j]=p.useState(0),[w,C]=p.useState(null),V=p.useRef(void 0),L=p.useRef(!1);p.useEffect(()=>()=>window.clearTimeout(V.current),[]),p.useEffect(()=>{if(u<=0)return;const b=window.setTimeout(()=>d(B=>B-1),1e3);return()=>window.clearTimeout(b)},[u]),p.useEffect(()=>{u===0&&!L.current&&(L.current=!0,window.clearTimeout(V.current),c({xp:Math.round(N/5),correct:x,total:S,bestCombo:m}))},[u,N,x,S,m,c]);const W=b=>{if(w!==null||u<=0)return;const B=b===h.answer;if(C(b),j(R=>R+1),B){const R=y+1;k(R),g(K=>Math.max(K,R)),T(K=>K+1),v(K=>K+10+(R>=3?5:0)),a(h.word.id)}else k(0),r(h.word.id);V.current=window.setTimeout(()=>{f(s(h.word.id)),C(null)},B?400:1e3)};return t.length<4||e.length<1?l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Chưa đủ từ vựng để chơi chế độ này."}):l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("div",{className:"flex items-center justify-between text-sm font-bold",children:[l.jsxs("span",{className:u<=10?"text-[var(--bad)]":"text-[var(--acc)]",children:["⏱ ",u,"s"]}),l.jsxs("span",{children:["Điểm ",N]}),l.jsx("span",{children:y>=3?`🔥 x${y}`:`Chuỗi ${y}`})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:"h-full bg-[var(--acc)] transition-all duration-1000 ease-linear",style:{width:`${u/Gs*100}%`}})}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:Jv[n]}),l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center",children:[l.jsx("p",{className:n==="reverse"?"text-2xl font-bold":"text-4xl font-bold",children:h.prompt}),h.promptSub&&l.jsx("p",{className:"mt-2 text-lg text-[var(--mut)]",children:h.promptSub})]}),l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:h.options.map(b=>{const B=b.value===h.answer,R=w===null?"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]":B?"border-green-600 bg-green-50 text-green-800":b.value===w?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)] opacity-50";return l.jsxs("button",{type:"button",disabled:w!==null,onClick:()=>W(b.value),className:`rounded-2xl border-2 p-4 text-left font-bold transition-colors ${R}`,children:[b.value,b.sub&&l.jsx("span",{className:"block text-sm font-normal text-[var(--mut)]",children:b.sub})]},b.value)})})]})}const Zv=8,rl=n=>n.reading.split("/")[0].trim();function n2({words:n,pool:e,weak:t,onRight:i,onWrong:a,onFinish:r}){const[c]=p.useState(()=>oo(n,t,Zv).map(k=>({word:k,options:Kg(e,k,"word",!0)}))),[o,s]=p.useState(0),[h,f]=p.useState(null),[u,d]=p.useState(0),N=c[o];if(p.useEffect(()=>{N&&fi(rl(N.word))},[N]),p.useEffect(()=>()=>ev(),[]),!N)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Chưa đủ từ vựng để chơi chế độ này."});const v=k=>{h===null&&(f(k),k===N.word.word?(d(m=>m+1),i(N.word.id)):a(N.word.id))},y=()=>{if(o+1>=c.length){const k=u===c.length?10:0;r({xp:u*5+k,correct:u,total:c.length});return}s(k=>k+1),f(null)};return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Nghe và chọn từ đúng · Câu ",o+1,"/",c.length," · Đúng ",u]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6",children:[l.jsx("button",{type:"button",onClick:()=>fi(rl(N.word)),className:"rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white",children:"🔊 Nghe"}),l.jsx("button",{type:"button",onClick:()=>fi(rl(N.word),.6),className:"rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3 font-bold",children:"🐢 Nghe chậm"})]}),l.jsx("p",{className:"text-xs text-[var(--mut)]",children:"Không nghe thấy tiếng? Kiểm tra âm lượng và việc thiết bị đã cài giọng đọc tiếng Nhật."}),l.jsx(so,{}),l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:N.options.map(k=>{const m=k.value===N.word.word,g=h===null?"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]":m?"border-green-600 bg-green-50 text-green-800":k.value===h?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)] opacity-50";return l.jsxs("button",{type:"button",disabled:h!==null,onClick:()=>v(k.value),className:`rounded-2xl border-2 p-4 text-left text-xl font-bold transition-colors ${g}`,children:[k.value,k.sub&&l.jsx("span",{className:"block text-sm font-normal text-[var(--mut)]",children:k.sub})]},k.value)})}),h!==null&&l.jsxs("div",{className:"flex items-center justify-between gap-3",children:[l.jsxs("p",{className:"text-sm font-bold",children:[h===N.word.word?"Chính xác! +5 XP":`Đáp án đúng: ${N.word.word}`," · Nghĩa: ",N.word.meaning]}),l.jsx("button",{type:"button",onClick:y,className:"shrink-0 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:o+1>=c.length?"Xem kết quả":"Câu tiếp"})]})]})}const e2=5;function t2(n){const e=Array.from({length:n},(t,i)=>i);for(let t=0;t<10;t++){const i=lt(e);if(i.some((a,r)=>a!==r))return i}return e}function i2({sentences:n,weak:e,onRight:t,onWrong:i,onFinish:a}){const[r]=p.useState(()=>oo(n,e,e2)),[c,o]=p.useState(0),[s,h]=p.useState([]),[f,u]=p.useState(null),[d,N]=p.useState(0),[v,y]=p.useState(!1),k=r[c],g=p.useMemo(()=>t2(k.chunks.length),[k]).filter(j=>!s.includes(j)),x=()=>{s.map(w=>k.chunks[w].units.map(C=>C.text).join("")).join("")===k.plain?(u("right"),N(w=>w+1),t(k.id)):(u("wrong"),i(k.id))},T=()=>{if(c+1>=r.length){a({xp:d*10,correct:d,total:r.length});return}o(j=>j+1),h([]),u(null),y(!1)},S="rounded-xl border-2 px-3 py-2 text-lg leading-[2.2] transition-colors";return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Xếp các cụm thành câu đúng · Câu ",c+1,"/",r.length," · Đúng ",d]}),l.jsxs("div",{className:"flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-3",children:[s.length===0&&l.jsx("span",{className:"text-sm text-[var(--mut)]",children:"Bấm các cụm bên dưới để xếp vào đây"}),s.map(j=>l.jsx("button",{type:"button",disabled:f!==null,onClick:()=>h(w=>w.filter(C=>C!==j)),className:`${S} border-[var(--acc)] bg-[var(--card)]`,children:l.jsx(Ze,{units:k.chunks[j].units})},j)),l.jsx("span",{className:"text-lg",children:"。"})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:g.map(j=>l.jsx("button",{type:"button",disabled:f!==null,onClick:()=>h(w=>[...w,j]),className:`${S} border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]`,children:l.jsx(Ze,{units:k.chunks[j].units})},j))}),k.hint&&l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>y(j=>!j),className:"text-sm font-bold text-[var(--acc)]",children:v?"Ẩn gợi ý":"Gợi ý nghĩa"}),v&&l.jsxs("p",{className:"mt-1 text-sm text-[var(--mut)]",children:["Nghĩa cả đoạn: ",k.hint]})]}),f&&l.jsxs("div",{className:`rounded-xl p-4 text-sm ${f==="right"?"bg-green-50 text-green-800":"bg-[var(--badbg)] text-[var(--bad)]"}`,role:"status",children:[l.jsx("p",{className:"font-bold",children:f==="right"?"Chính xác! +10 XP":"Chưa đúng. Đáp án:"}),f==="wrong"&&l.jsxs("p",{className:"mt-1 text-lg leading-[2.2]",children:[k.chunks.map((j,w)=>l.jsx(Ze,{units:j.units},w)),"。"]})]}),l.jsx("div",{className:"flex gap-3",children:f===null?l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",disabled:s.length!==k.chunks.length,onClick:x,className:"rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white disabled:opacity-40",children:"Kiểm tra"}),l.jsx("button",{type:"button",onClick:()=>h([]),className:"rounded-xl border border-[var(--line)] px-5 py-2 font-bold",children:"Làm lại"})]}):l.jsx("button",{type:"button",onClick:T,className:"rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:c+1>=r.length?"Xem kết quả":"Câu tiếp"})})]})}const a2=6,Xs=["は","が","も"];function r2(n){const e=n.chunks.flatMap((c,o)=>c.particle?[o]:[]),t=e[Math.floor(Math.random()*e.length)],i=n.chunks[t].particle,a=Xs.includes(i)?Xs:[i],r=lt(Pg.filter(c=>!a.includes(c)&&c!==i)).slice(0,3);return{sentence:n,blank:t,answer:i,options:lt([i,...r])}}function l2({sentences:n,weak:e,onRight:t,onWrong:i,onFinish:a}){const[r]=p.useState(()=>oo(n,e,a2).map(r2)),[c,o]=p.useState(0),[s,h]=p.useState(null),[f,u]=p.useState(0),d=r[c],N=k=>{s===null&&(h(k),k===d.answer?(u(m=>m+1),t(d.sentence.id)):i(d.sentence.id))},v=()=>{if(c+1>=r.length){const k=f===r.length?10:0;a({xp:f*5+k,correct:f,total:r.length});return}o(k=>k+1),h(null)},y=s===null?"border-[var(--acc)] text-transparent":s===d.answer?"border-green-600 text-green-700":"border-[var(--bad)] text-[var(--bad)]";return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Chọn trợ từ đúng cho chỗ trống · Câu ",c+1,"/",r.length," · Đúng ",f]}),l.jsxs("p",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-xl leading-[2.4]",children:[d.sentence.chunks.map((k,m)=>m!==d.blank?l.jsx(Ze,{units:k.units},m):l.jsxs("span",{children:[l.jsx(Ze,{units:k.units.slice(0,-1)}),l.jsx("span",{className:`mx-0.5 inline-block min-w-8 border-b-2 text-center font-bold ${y}`,children:s??"＿"})]},m)),"。"]}),l.jsx("div",{className:"grid grid-cols-2 gap-3 sm:grid-cols-4",children:d.options.map(k=>{const m=s===null?"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]":k===d.answer?"border-green-600 bg-green-50 text-green-800":k===s?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)] opacity-50";return l.jsx("button",{type:"button",disabled:s!==null,onClick:()=>N(k),className:`rounded-2xl border-2 p-4 text-2xl font-bold transition-colors ${m}`,children:k},k)})}),s!==null&&l.jsxs("div",{className:"flex items-center justify-between gap-3",children:[l.jsx("p",{className:"text-sm font-bold",children:s===d.answer?"Chính xác! +5 XP":`Đáp án đúng: ${d.answer}`}),l.jsx("button",{type:"button",onClick:v,className:"rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:c+1>=r.length?"Xem kết quả":"Câu tiếp"})]})]})}const c2=10,o2={meaning:"Chọn nghĩa đúng của từ",reading:"Chọn cách đọc đúng của từ",reverse:"Chọn từ tiếng Nhật đúng với nghĩa"};function s2(n){const e=n.reading!==n.word?["meaning","reading","reverse"]:["meaning","reverse"];return e[Math.floor(Math.random()*e.length)]}function h2({words:n,pool:e,onRight:t,onWrong:i,onFinish:a}){const[r]=p.useState(()=>n.slice(0,c2).map(g=>{const x=s2(g);return{variant:x,question:Hg(x,e,g)}})),[c,o]=p.useState(0),[s,h]=p.useState(null),[f,u]=p.useState(0),d=r[c];if(!d)return l.jsx("p",{className:"text-sm text-[var(--mut)]",children:"Hôm nay không còn từ nào cần ôn."});const{variant:N,question:v}=d,y=g=>{s===null&&(h(g),g===v.answer?(u(x=>x+1),t(v.word.id)):i(v.word.id))},k=()=>{if(c+1>=r.length){const g=f===r.length?10:0;a({xp:f*5+g,correct:f,total:r.length});return}o(g=>g+1),h(null)},m=v.word;return l.jsxs("div",{className:"grid gap-4",children:[l.jsxs("p",{className:"text-sm text-[var(--mut)]",children:["Ôn tập · Từ ",c+1,"/",r.length," · Đúng ",f]}),l.jsx("p",{className:"text-sm text-[var(--mut)]",children:o2[N]}),l.jsxs("div",{className:"rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center",children:[l.jsx("p",{className:N==="reverse"?"text-2xl font-bold":"text-4xl font-bold",children:v.prompt}),v.promptSub&&l.jsx("p",{className:"mt-2 text-lg text-[var(--mut)]",children:v.promptSub})]}),l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:v.options.map(g=>{const x=g.value===v.answer,T=s===null?"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]":x?"border-green-600 bg-green-50 text-green-800":g.value===s?"border-[var(--bad)] bg-[var(--badbg)]":"border-[var(--line)] bg-[var(--card)] opacity-50";return l.jsxs("button",{type:"button",disabled:s!==null,onClick:()=>y(g.value),className:`rounded-2xl border-2 p-4 text-left font-bold transition-colors ${T}`,children:[g.value,g.sub&&l.jsx("span",{className:"block text-sm font-normal text-[var(--mut)]",children:g.sub})]},g.value)})}),s!==null&&l.jsxs("div",{className:"flex items-center justify-between gap-3",children:[l.jsxs("p",{className:"text-sm font-bold",children:[s===v.answer?"Chính xác! +5 XP · ":"Chưa đúng · ",m.word,m.reading!==m.word?`（${m.reading}）`:"",": ",m.meaning]}),l.jsx("button",{type:"button",onClick:k,className:"shrink-0 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:c+1>=r.length?"Xem kết quả":"Từ tiếp"})]})]})}const u2=["N5","N4","N3","N2","N1"];function g2(){const{level:n}=Yn(),e=bn(),t=qv(),i=u2.find(b=>b===n)??null,[a,r]=p.useState(null),[c,o]=p.useState(0),[s,h]=p.useState("all"),[f,u]=p.useState(null),d=p.useMemo(()=>i?Av(xr(i),i):[],[i]),N=p.useMemo(()=>[...new Set(d.map(b=>b.lessonNumber))].sort((b,B)=>b-B),[d]),v=p.useMemo(()=>s==="all"?d:d.filter(b=>b.lessonNumber===s),[d,s]),y=p.useMemo(()=>v.filter(b=>b.reading!==b.word),[v]),k=p.useMemo(()=>d.filter(b=>t.weak[b.id]),[d,t.weak]),m=new Date().toLocaleDateString("sv-SE"),g=p.useMemo(()=>d.filter(b=>t.srs[b.id]),[d,t.srs]),x=p.useMemo(()=>g.filter(b=>t.srs[b.id].due<=m).sort((b,B)=>t.srs[b.id].due.localeCompare(t.srs[B.id].due)),[g,t.srs,m]),T=g.filter(b=>t.srs[b.id].box>=Ig).length,S=p.useMemo(()=>i?X0(i):[],[i]),j=p.useMemo(()=>S.filter(J0),[S]),w=p.useMemo(()=>S.filter(Y0),[S]);if(e.code!=="ja")return l.jsx(en,{to:`/${e.code}/path`,replace:!0});if(!i)return l.jsx(en,{to:"/ja/path",replace:!0});const C=b=>{r(b),u(null),o(B=>B+1)},V=(b,B)=>{u({outcome:t.completeSession(b),summary:B})},L="Chưa đủ dữ liệu bài đọc cho trò này.",W=[{key:"match",run:{mode:"match",weak:!1,variant:"meaning"},title:"Ghép cặp",desc:"Nối từ với nghĩa đúng, không giới hạn thời gian.",ok:v.length>=2},{key:"race",run:{mode:"race",weak:!1,variant:"meaning"},title:"Đua 60 giây",desc:"Chọn nghĩa đúng càng nhiều càng tốt, giữ chuỗi để được thưởng.",ok:d.length>=4&&v.length>=1},{key:"reading",run:{mode:"race",weak:!1,variant:"reading"},title:"Đua: chọn cách đọc",desc:"Nhìn kanji, chọn cách đọc hiragana đúng.",ok:d.length>=4&&y.length>=4,note:"Cần ít nhất 4 từ có kanji trong phạm vi đang chọn."},{key:"reverse",run:{mode:"race",weak:!1,variant:"reverse"},title:"Đua: nghĩa → từ",desc:"Đọc nghĩa tiếng Việt, chọn từ tiếng Nhật đúng.",ok:d.length>=4&&v.length>=1},{key:"listen",run:{mode:"listen",weak:!1,variant:"meaning"},title:"Nghe và chọn",desc:"Nghe phát âm, chọn từ đúng. Sau mỗi câu hiện nghĩa.",ok:Jn()&&d.length>=4&&v.length>=4,note:Jn()?"Cần ít nhất 4 từ trong phạm vi đang chọn.":"Trình duyệt này không hỗ trợ đọc giọng nói."},{key:"reorder",run:{mode:"reorder",weak:!1,variant:"meaning"},title:"Sắp xếp câu",desc:"Xếp các cụm từ thành câu hoàn chỉnh lấy từ bài đọc.",ok:j.length>=3,note:L},{key:"fill",run:{mode:"fill",weak:!1,variant:"meaning"},title:"Điền trợ từ",desc:"Chọn は, が, を, に, で... đúng cho chỗ trống trong câu.",ok:w.length>=3,note:L},{key:"weak",run:{mode:"race",weak:!0,variant:"meaning"},title:"Ôn từ khó",desc:`Đua 60 giây chỉ với các từ bạn hay sai (hiện có ${k.length}).`,ok:k.length>=4,note:`Cần ít nhất 4 từ hay sai (hiện có ${k.length}). Chơi thêm các trò khác để tích lũy.`}];return l.jsxs(l.Fragment,{children:[l.jsxs(H,{to:`/ja/path/jlpt/${i}`,className:"mb-4 inline-block font-bold text-[var(--acc)]",children:["← Lộ trình JLPT ",i]}),l.jsx(J,{title:`Trò chơi ${i}`,sub:"Chơi ngắn mỗi ngày để nhớ từ lâu hơn."}),l.jsxs("div",{className:"mb-5 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:grid-cols-[1fr_auto] sm:items-center",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-baseline justify-between text-sm font-bold",children:[l.jsxs("span",{children:["Cấp ",t.level]}),l.jsxs("span",{className:"text-[var(--mut)]",children:[t.levelXp,"/100 XP"]})]}),l.jsx("div",{className:"mt-1 h-2 overflow-hidden rounded-full bg-[var(--line)]",children:l.jsx("div",{className:"h-full bg-[var(--acc)]",style:{width:`${t.levelXp}%`}})})]}),l.jsxs("p",{className:"font-bold",children:["🔥 ",t.streak," ngày liên tiếp"]})]}),d.length<4?l.jsxs("p",{className:"rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]",children:[i," chưa có đủ từ vựng để chơi (cần ít nhất 4 từ)."]}):f?l.jsxs("div",{className:"grid gap-5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center",children:[l.jsx(Fv,{outcome:f.outcome,summary:f.summary}),l.jsxs("div",{className:"flex justify-center gap-3",children:[a&&l.jsx("button",{type:"button",onClick:()=>C(a),className:"rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:"Chơi lại"}),l.jsx("button",{type:"button",onClick:()=>{r(null),u(null)},className:"rounded-xl border border-[var(--line)] px-5 py-2 font-bold",children:"Chọn trò khác"})]})]}):(a==null?void 0:a.mode)==="match"?l.jsx(Xv,{words:v,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"match",xp:b.xp,correct:b.correct,total:b.correct+b.mistakes,perfect:b.mistakes===0},`Ghép đúng ${b.correct} cặp, sai ${b.mistakes} lần.`)},c):(a==null?void 0:a.mode)==="race"?l.jsx(Yv,{variant:a.variant,words:a.weak?k:a.variant==="reading"?y:v,pool:d,weak:t.weak,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"race",xp:b.xp,correct:b.correct,total:b.total,perfect:b.total>=5&&b.correct===b.total,bestCombo:b.bestCombo},`Đúng ${b.correct}/${b.total} câu, chuỗi dài nhất ${b.bestCombo}.`)},c):(a==null?void 0:a.mode)==="listen"?l.jsx(n2,{words:v,pool:d,weak:t.weak,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"listen",xp:b.xp,correct:b.correct,total:b.total,perfect:b.correct===b.total},`Nghe đúng ${b.correct}/${b.total} câu.`)},c):(a==null?void 0:a.mode)==="review"?l.jsx(h2,{words:x,pool:d,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"review",xp:b.xp,correct:b.correct,total:b.total,perfect:b.total>=3&&b.correct===b.total},`Ôn đúng ${b.correct}/${b.total} từ.`)},c):(a==null?void 0:a.mode)==="reorder"?l.jsx(i2,{sentences:j,weak:t.weak,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"reorder",xp:b.xp,correct:b.correct,total:b.total,perfect:b.correct===b.total},`Xếp đúng ${b.correct}/${b.total} câu.`)},c):(a==null?void 0:a.mode)==="fill"?l.jsx(l2,{sentences:w,weak:t.weak,onRight:t.markRight,onWrong:t.markWrong,onFinish:b=>V({mode:"fill",xp:b.xp,correct:b.correct,total:b.total,perfect:b.correct===b.total},`Điền đúng ${b.correct}/${b.total} câu.`)},c):l.jsxs("div",{className:"grid gap-5",children:[l.jsx(Ov,{quests:t.quests}),l.jsxs("section",{className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4",children:[l.jsx("b",{className:"text-base",children:"Ôn tập hôm nay"}),l.jsxs("p",{className:"mt-1 text-sm text-[var(--mut)]",children:[x.length>0?`Có ${x.length} từ đến hạn ôn.`:g.length>0?"Hôm nay không còn từ nào cần ôn, quay lại vào ngày mai nhé.":"Chơi vài lượt để game bắt đầu theo dõi từ của bạn."," ","Đang theo dõi ",g.length," từ · đã thuộc ",T,"."]}),x.length>0&&l.jsxs("button",{type:"button",onClick:()=>C({mode:"review",weak:!1,variant:"meaning"}),className:"mt-3 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white",children:["Bắt đầu ôn (",Math.min(x.length,10)," từ)"]})]}),l.jsxs("div",{className:"grid gap-1",children:[l.jsx("span",{className:"text-sm font-bold",children:"Phạm vi từ vựng"}),l.jsx("div",{role:"group","aria-label":"Phạm vi từ vựng",className:"flex gap-2 overflow-x-auto pb-2",children:["all",...N].map(b=>{const B=s===b;return l.jsx("button",{type:"button","aria-pressed":B,onClick:()=>h(b),className:`shrink-0 rounded-full border px-3 py-1 text-sm font-bold transition-colors ${B?"border-[var(--acc)] bg-[var(--acc)] text-white":"border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"}`,children:b==="all"?"Tất cả":`Bài ${b}`},b)})})]}),l.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:W.map(b=>l.jsxs("button",{type:"button",disabled:!b.ok,onClick:()=>C(b.run),className:"rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-left transition-colors hover:border-[var(--acc)] disabled:opacity-50 disabled:hover:border-[var(--line)]",children:[l.jsx("b",{className:"text-base",children:b.title}),l.jsx("p",{className:"mt-1 text-sm text-[var(--mut)]",children:b.ok?b.desc:b.note})]},b.key))}),l.jsx(Uv,{earned:t.badges})]})]})}function d2(){return l.jsxs(o1,{children:[l.jsx(G,{path:"/",element:cc()?l.jsx(en,{to:`/${cc()}`,replace:!0}):l.jsx(W1,{})}),l.jsxs(G,{path:"/:lang",element:l.jsx(M1,{}),children:[l.jsx(G,{index:!0,element:l.jsx(Bs,{})}),l.jsx(G,{path:"path",element:l.jsx(B1,{})}),l.jsx(G,{path:"unit/:unitIndex",element:l.jsx(I1,{})}),l.jsx(G,{path:"kana/:script",element:l.jsx($1,{})}),l.jsx(G,{path:"lesson/:lessonId",element:l.jsx(K1,{})}),l.jsx(G,{path:"path/jlpt/:level",element:l.jsx(zf,{})}),l.jsx(G,{path:"path/jlpt/:level/kanji",element:l.jsx(nl,{})}),l.jsx(G,{path:"cards/:level",element:l.jsx(nl,{})}),l.jsx(G,{path:"cards",element:l.jsx(nl,{})}),l.jsx(G,{path:"path/jlpt/:level/section/:category",element:l.jsx(E0,{})}),l.jsx(G,{path:"path/jlpt/:level/section/:category/lesson/:lessonId",element:l.jsx(sv,{})}),l.jsx(G,{path:"path/jlpt/:level/lesson/:lesson",element:l.jsx(Jr,{})}),l.jsx(G,{path:"path/vocabulary",element:l.jsx(Jr,{})}),l.jsx(G,{path:"vocabulary",element:l.jsx(Jr,{})}),l.jsx(G,{path:"translate",element:l.jsx(Dv,{})}),l.jsx(G,{path:"quiz",element:l.jsx(L1,{})}),l.jsx(G,{path:"account",element:l.jsx(P1,{})}),l.jsx(G,{path:"admin",element:l.jsx(H1,{})}),l.jsx(G,{path:"admin/jlpt-content",element:l.jsx(hv,{})}),l.jsx(G,{path:"path/jlpt/:level/games",element:l.jsx(g2,{})}),l.jsx(G,{path:"*",element:l.jsx(Bs,{})})]}),l.jsx(G,{path:"*",element:l.jsx(en,{to:"/ja",replace:!0})})]})}hg(document.getElementById("root")).render(l.jsx(ch.StrictMode,{children:l.jsx(v1,{children:l.jsx(w1,{children:l.jsx(d2,{})})})}));export{vv as K,l as j};
