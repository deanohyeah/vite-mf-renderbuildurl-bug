var n={exports:{}},i={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function s(u,e,t){var o=null;if(t!==void 0&&(o=""+t),e.key!==void 0&&(o=""+e.key),"key"in e){t={};for(var l in e)l!=="key"&&(t[l]=e[l])}else t=e;return e=t.ref,{$$typeof:a,type:u,key:o,ref:e!==void 0?e:null,props:t}}i.Fragment=d;i.jsx=s;i.jsxs=s;n.exports=i;var r=n.exports;function p(){return r.jsxs("div",{children:[r.jsx("h1",{children:"Vite + Module Federation renderBuiltUrl Bug"}),r.jsx("p",{children:"This is a minimal reproduction of the bug where @module-federation/vite@1.9.5 is incompatible with RenderBuiltAssetUrl functions that expect the options parameter."}),r.jsx("p",{children:'Check the build output - the index.html will have an invalid src attribute like "src="[object Object]"" or throw a destructuring error.'})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"}));export{p as A,h as a,r as j};
