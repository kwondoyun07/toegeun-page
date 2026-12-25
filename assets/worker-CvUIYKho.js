var o=Object.create,f=Object.defineProperty,ne=Object.getOwnPropertyDescriptor,ie=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of ie(t))!a.call(e,i)&&i!==n&&(r=ne(t,i),f(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},c=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?f(n,`default`,{value:e,enumerable:!0}):n,e)),l=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),ee=Object.defineProperty,u=(e,t)=>ee(e,`name`,{value:t,configurable:!0}),d=(e=>typeof l<`u`?l:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof l<`u`?l:e)[t]}):e)(function(e){if(typeof l<`u`)return l.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),t=(()=>{for(var e=/* @__PURE__ */ new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]==`=`)-(t[n-2]==`=`))*3/4|0),i=0,a=0;i<n;){var o=e[t.charCodeAt(i++)],s=e[t.charCodeAt(i++)],c=e[t.charCodeAt(i++)],l=e[t.charCodeAt(i++)];r[a++]=o<<2|s>>4,r[a++]=s<<4|c>>2,r[a++]=c<<6|l}return r}})();function te(e){return!isNaN(parseFloat(e))&&isFinite(e)}function p(e){return e.charAt(0).toUpperCase()+e.substring(1)}function m(e){return function(){return this[e]}}u(te,`_isNumber`),u(p,`_capitalize`),u(m,`_getter`);var h=[`isConstructor`,`isEval`,`isNative`,`isToplevel`],g=[`columnNumber`,`lineNumber`],_=[`fileName`,`functionName`,`source`],v=h.concat(g,_,[`args`],[`evalOrigin`]);function y(e){if(e)for(var t=0;t<v.length;t++)e[v[t]]!==void 0&&this[`set`+p(v[t])](e[v[t]])}for(u(y,`StackFrame`),y.prototype={getArgs:u(function(){return this.args},`getArgs`),setArgs:u(function(e){if(Object.prototype.toString.call(e)!==`[object Array]`)throw TypeError(`Args must be an Array`);this.args=e},`setArgs`),getEvalOrigin:u(function(){return this.evalOrigin},`getEvalOrigin`),setEvalOrigin:u(function(e){if(e instanceof y)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new y(e);else throw TypeError(`Eval Origin must be an Object or StackFrame`)},`setEvalOrigin`),toString:u(function(){var e=this.getFileName()||``,t=this.getLineNumber()||``,n=this.getColumnNumber()||``,r=this.getFunctionName()||``;return this.getIsEval()?e?`[eval] (`+e+`:`+t+`:`+n+`)`:`[eval]:`+t+`:`+n:r?r+` (`+e+`:`+t+`:`+n+`)`:e+`:`+t+`:`+n},`toString`)},y.fromString=u(function(e){var t=e.indexOf(`(`),n=e.lastIndexOf(`)`),r=e.substring(0,t),i=e.substring(t+1,n).split(`,`),a=e.substring(n+1);if(a.indexOf(`@`)===0)var o=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(a,``),s=o[1],c=o[2],l=o[3];return new y({functionName:r,args:i||void 0,fileName:s,lineNumber:c||void 0,columnNumber:l||void 0})},`StackFrame$$fromString`),b=0;b<h.length;b++)y.prototype[`get`+p(h[b])]=m(h[b]),y.prototype[`set`+p(h[b])]=function(e){return function(t){this[e]=!!t}}(h[b]);var b;for(x=0;x<g.length;x++)y.prototype[`get`+p(g[x])]=m(g[x]),y.prototype[`set`+p(g[x])]=function(e){return function(t){if(!te(t))throw TypeError(e+` must be a Number`);this[e]=Number(t)}}(g[x]);var x;for(S=0;S<_.length;S++)y.prototype[`get`+p(_[S])]=m(_[S]),y.prototype[`set`+p(_[S])]=function(e){return function(t){this[e]=String(t)}}(_[S]);var S,C=y;function n(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:u(function(t){if(t.stack&&t.stack.match(e))return this.parseV8OrIE(t);if(t.stack)return this.parseFFOrSafari(t);throw Error(`Cannot parse given Error object`)},`ErrorStackParser$$parse`),extractLocation:u(function(e){if(e.indexOf(`:`)===-1)return[e];var t=/(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g,``));return[t[1],t[2]||void 0,t[3]||void 0]},`ErrorStackParser$$extractLocation`),parseV8OrIE:u(function(t){return t.stack.split(`
`).filter(function(t){return!!t.match(e)},this).map(function(e){e.indexOf(`(eval `)>-1&&(e=e.replace(/eval code/g,`eval`).replace(/(\(eval at [^()]*)|(,.*$)/g,``));var t=e.replace(/^\s+/,``).replace(/\(eval code/g,`(`).replace(/^.*?\s+/,``),n=t.match(/ (\(.+\)$)/);t=n?t.replace(n[0],``):t;var r=this.extractLocation(n?n[1]:t);return new C({functionName:n&&t||void 0,fileName:[`eval`,`<anonymous>`].indexOf(r[0])>-1?void 0:r[0],lineNumber:r[1],columnNumber:r[2],source:e})},this)},`ErrorStackParser$$parseV8OrIE`),parseFFOrSafari:u(function(e){return e.stack.split(`
`).filter(function(e){return!e.match(t)},this).map(function(e){if(e.indexOf(` > eval`)>-1&&(e=e.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,`:$1`)),e.indexOf(`@`)===-1&&e.indexOf(`:`)===-1)return new C({functionName:e});var t=/((.*".+"[^@]*)?[^@]*)(?:@)/,n=e.match(t),r=n&&n[1]?n[1]:void 0,i=this.extractLocation(e.replace(t,``));return new C({functionName:r,fileName:i[0],lineNumber:i[1],columnNumber:i[2],source:e})},this)},`ErrorStackParser$$parseFFOrSafari`)}}u(n,`ErrorStackParser`);var re=new n;function r(){return typeof API<`u`&&API!==globalThis.API?API.runtimeEnv:ae({IN_BUN:typeof Bun<`u`,IN_DENO:typeof Deno<`u`,IN_NODE:typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`&&!process.browser,IN_SAFARI:typeof navigator==`object`&&typeof navigator.userAgent==`string`&&navigator.userAgent.indexOf(`Chrome`)===-1&&navigator.userAgent.indexOf(`Safari`)>-1,IN_SHELL:typeof read==`function`&&typeof load==`function`,IN_WORKERD:typeof navigator==`object`&&navigator.userAgent?.includes(`Cloudflare-Workers`)})}u(r,`getGlobalRuntimeEnv`);var w=r();function ae(e){let t=e.IN_NODE&&typeof module<`u`&&module.exports&&typeof d==`function`&&typeof __dirname==`string`,n=e.IN_NODE&&!t,r=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,i=r&&typeof window<`u`&&typeof window.document<`u`&&typeof document.createElement==`function`&&`sessionStorage`in window&&typeof globalThis.importScripts!=`function`,a=r&&typeof globalThis.WorkerGlobalScope<`u`&&typeof globalThis.self<`u`&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(a&&T())throw Error(`Classic web workers are not supported`);let o={...e,IN_BROWSER:r,IN_BROWSER_MAIN_THREAD:i,IN_BROWSER_WEB_WORKER:a,IN_NODE_COMMONJS:t,IN_NODE_ESM:n};if(!(o.IN_BROWSER_MAIN_THREAD||o.IN_BROWSER_WEB_WORKER||o.IN_NODE||o.IN_SHELL||o.IN_WORKERD))throw Error(`Cannot determine runtime environment: ${JSON.stringify(o)}`);return o}function T(){try{return globalThis.importScripts(`data:text/javascript,`),!0}catch{return!1}}u(ae,`calculateDerivedFlags`),u(T,`isClassicWorker`);var E,D,O,k;async function A(){if(!w.IN_NODE||(E=(await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,O=await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1)),k=await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1)),(await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,D=await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1)),P=D.sep,typeof d<`u`))return;let e={fs:O,crypto:await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1)),ws:await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1)),child_process:await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1))};globalThis.require=function(t){return e[t]}}function j(e,t){return D.resolve(t||`.`,e)}function M(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}u(A,`initNodeModules`),u(j,`node_resolvePath`),u(M,`browser_resolvePath`);var N=w.IN_NODE?j:w.IN_SHELL?u(e=>e,`resolvePath`):M,P;function F(e,t){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?{response:fetch(e)}:{binary:k.readFile(e).then(e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}}function I(e,t){if(e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`))throw Error(`Shell cannot fetch urls`);return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}function L(e,t){let n=new URL(e,location);return{response:fetch(n,t?{integrity:t}:{})}}w.IN_NODE||(P=`/`),u(F,`node_getBinaryResponse`),u(I,`shell_getBinaryResponse`),u(L,`browser_getBinaryResponse`);var R=w.IN_NODE?F:w.IN_SHELL?I:L;async function z(e,t){let{response:n,binary:r}=R(e,t);if(r)return r;let i=await n;if(!i.ok)throw Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await i.arrayBuffer())}u(z,`loadBinaryFile`);var oe=w.IN_NODE?B:u(async e=>await import(e),`loadScript`);async function B(e){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?await import(e):await import(E.pathToFileURL(e).href)}async function V(e){if(w.IN_NODE){await A();let t=await k.readFile(e,{encoding:`utf8`});return JSON.parse(t)}if(w.IN_SHELL){let t=read(e);return JSON.parse(t)}return await(await fetch(e)).json()}async function H(){if(w.IN_NODE_COMMONJS)return __dirname;let e;try{throw Error()}catch(t){e=t}let t=re.parse(e)[0].fileName;if(w.IN_NODE&&!t.startsWith(`file://`)&&(t=`file://${t}`),w.IN_NODE_ESM){let e=await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1));return(await import(`./__vite-browser-external-DLlYQFMo.js`).then(e=>/* @__PURE__ */ c(e.default,1))).fileURLToPath(e.dirname(t))}let n=t.lastIndexOf(P);if(n===-1)throw Error(`Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.`);return t.slice(0,n)}function U(e){return e.substring(0,e.lastIndexOf(`/`)+1)||globalThis.location?.toString()||`.`}function W(e){let t=e.FS,n=e.FS.filesystems.MEMFS,r=e.PATH,i={DIR_MODE:16895,FILE_MODE:33279,mount:u(function(e){if(!e.opts.fileSystemHandle)throw Error(`opts.fileSystemHandle is required`);return n.mount.apply(null,arguments)},`mount`),syncfs:u(async(e,t,n)=>{try{let r=i.getLocalSet(e),a=await i.getRemoteSet(e),o=t?a:r,s=t?r:a;await i.reconcile(e,o,s),n(null)}catch(e){n(e)}},`syncfs`),getLocalSet:u(e=>{let n=Object.create(null);function i(e){return e!==`.`&&e!==`..`}function a(e){return t=>r.join2(e,t)}u(i,`isRealDir`),u(a,`toAbsolute`);let o=t.readdir(e.mountpoint).filter(i).map(a(e.mountpoint));for(;o.length;){let e=o.pop(),r=t.stat(e);t.isDir(r.mode)&&o.push.apply(o,t.readdir(e).filter(i).map(a(e))),n[e]={timestamp:r.mtime,mode:r.mode}}return{type:`local`,entries:n}},`getLocalSet`),getRemoteSet:u(async e=>{let t=Object.create(null),n=await se(e.opts.fileSystemHandle);for(let[a,o]of n)a!==`.`&&(t[r.join2(e.mountpoint,a)]={timestamp:o.kind===`file`?new Date((await o.getFile()).lastModified):/* @__PURE__ */ new Date,mode:o.kind===`file`?i.FILE_MODE:i.DIR_MODE});return{type:`remote`,entries:t,handles:n}},`getRemoteSet`),loadLocalEntry:u(e=>{let r=t.lookupPath(e,{}).node,i=t.stat(e);if(t.isDir(i.mode))return{timestamp:i.mtime,mode:i.mode};if(t.isFile(i.mode))return r.contents=n.getFileDataAsTypedArray(r),{timestamp:i.mtime,mode:i.mode,contents:r.contents};throw Error(`node type not supported`)},`loadLocalEntry`),storeLocalEntry:u((e,n)=>{if(t.isDir(n.mode))t.mkdirTree(e,n.mode);else if(t.isFile(n.mode))t.writeFile(e,n.contents,{canOwn:!0});else throw Error(`node type not supported`);t.chmod(e,n.mode),t.utime(e,n.timestamp,n.timestamp)},`storeLocalEntry`),removeLocalEntry:u(e=>{var n=t.stat(e);t.isDir(n.mode)?t.rmdir(e):t.isFile(n.mode)&&t.unlink(e)},`removeLocalEntry`),loadRemoteEntry:u(async e=>{if(e.kind===`file`){let t=await e.getFile();return{contents:new Uint8Array(await t.arrayBuffer()),mode:i.FILE_MODE,timestamp:new Date(t.lastModified)}}if(e.kind===`directory`)return{mode:i.DIR_MODE,timestamp:/* @__PURE__ */ new Date};throw Error(`unknown kind: `+e.kind)},`loadRemoteEntry`),storeRemoteEntry:u(async(e,n,i)=>{let a=e.get(r.dirname(n)),o=t.isFile(i.mode)?await a.getFileHandle(r.basename(n),{create:!0}):await a.getDirectoryHandle(r.basename(n),{create:!0});if(o.kind===`file`){let e=await o.createWritable();await e.write(i.contents),await e.close()}e.set(n,o)},`storeRemoteEntry`),removeRemoteEntry:u(async(e,t)=>{await e.get(r.dirname(t)).removeEntry(r.basename(t)),e.delete(t)},`removeRemoteEntry`),reconcile:u(async(e,n,a)=>{let o=0,s=[];Object.keys(n.entries).forEach(function(e){let r=n.entries[e],i=a.entries[e];(!i||t.isFile(r.mode)&&r.timestamp.getTime()>i.timestamp.getTime())&&(s.push(e),o++)}),s.sort();let c=[];if(Object.keys(a.entries).forEach(function(e){n.entries[e]||(c.push(e),o++)}),c.sort().reverse(),!o)return;let l=n.type===`remote`?n.handles:a.handles;for(let t of s){let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);if(a.type===`local`){let e=l.get(n),r=await i.loadRemoteEntry(e);i.storeLocalEntry(t,r)}else{let e=i.loadLocalEntry(t);await i.storeRemoteEntry(l,n,e)}}for(let t of c)if(a.type===`local`)i.removeLocalEntry(t);else{let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);await i.removeRemoteEntry(l,n)}},`reconcile`)};e.FS.filesystems.NATIVEFS_ASYNC=i}u(B,`nodeLoadScript`),u(V,`loadLockFile`),u(H,`calculateDirname`),u(U,`calculateInstallBaseUrl`),u(W,`initializeNativeFS`);var se=u(async e=>{let t=[];async function n(e){for await(let r of e.values())t.push(r),r.kind===`directory`&&await n(r)}u(n,`collect`),await n(e);let r=/* @__PURE__ */ new Map;r.set(`.`,e);for(let n of t){let t=(await e.resolve(n)).join(`/`);r.set(t,n)}return r},`getFsHandles`),ce=t(`AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL`),le=async function(){try{let e=await WebAssembly.compile(ce);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}}();async function G(){let e=await le;if(e)return e.exports;let t=Symbol(`error marker`);return{Jsv_GetError_import:u(()=>t,`Jsv_GetError_import`),JsvError_Check:u(e=>e===t,`JsvError_Check`)}}function K(e){let t={config:e,runtimeEnv:w},n={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:de(e),print:e.stdout,printErr:e.stderr,onExit(e){n.exitCode=e},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:u(t=>e.indexURL+t,`locateFile`),instantiateWasm:et(e.indexURL)};return n}function q(e){return function(t){try{t.FS.mkdirTree(e)}catch(t){console.error(`Error occurred while making a home directory '${e}':`),console.error(t),console.error(`Using '/' for a home directory instead`),e=`/`}t.FS.chdir(e)}}function J(e){return function(t){Object.assign(t.ENV,e)}}function Y(e){return e?[async t=>{t.addRunDependency(`fsInitHook`);try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency(`fsInitHook`)}}]:[]}function X(e){let t=e.HEAPU32[e._Py_Version>>>2];return[t>>>24&255,t>>>16&255,t>>>8&255]}function ue(e){let t=z(e);return async e=>{e.API.pyVersionTuple=X(e);let[n,r]=e.API.pyVersionTuple;e.FS.mkdirTree(`/lib`),e.API.sitePackages=`/lib/python${n}.${r}/site-packages`,e.FS.mkdirTree(e.API.sitePackages),e.FS.mkdirTree(`/lib/python${n}.${r}/lib-dynload`),e.addRunDependency(`install-stdlib`);try{let i=await t;e.FS.writeFile(`/lib/python${n}${r}.zip`,i)}catch(e){console.error(`Error occurred while installing the standard library:`),console.error(e)}finally{e.removeRunDependency(`install-stdlib`)}}}function de(e){let t;return t=e.stdLibURL==null?e.indexURL+`python_stdlib.zip`:e.stdLibURL,[ue(t),q(e.env.HOME),J(e.env),W,...Y(e.fsInit)]}function et(e){if(typeof WasmOffsetConverter<`u`)return;let{binary:t,response:n}=R(e+`pyodide.asm.wasm`),r=G();return function(e,i){return async function(){let{Jsv_GetError_import:a,JsvError_Check:o}=await r;e.env.Jsv_GetError_import=a,e.env.JsvError_Check=o;try{let r;r=n?await WebAssembly.instantiateStreaming(n,e):await WebAssembly.instantiate(await t,e);let{instance:a,module:o}=r;i(a,o)}catch(e){console.warn(`wasm instantiation failed!`),console.warn(e)}}(),{}}}function Z(e){return e===void 0||e.endsWith(`/`)?e:e+`/`}u(G,`getJsvErrorImport`),u(K,`createSettings`),u(q,`createHomeDirectory`),u(J,`setEnvironment`),u(Y,`callFsInitHook`),u(X,`computeVersionTuple`),u(ue,`installStdlib`),u(de,`getFileSystemInitializationFuncs`),u(et,`getInstantiateWasmFunc`),u(Z,`withTrailingSlash`);var tt=`314.0.8`;async function nt(e={}){if(await A(),e.lockFileContents&&e.lockFileURL)throw Error(`Can't pass both lockFileContents and lockFileURL`);let t=e.indexURL||await H();if(t=Z(N(t)),e.packageBaseUrl=Z(e.packageBaseUrl),e.cdnUrl=Z(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`),!e.lockFileContents){let n=e.lockFileURL??t+`pyodide-lock.json`;e.lockFileContents=V(n),e.packageBaseUrl??=U(n)}e.indexURL=t,e.packageCacheDir&&=Z(N(e.packageCacheDir));let n={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:`1e170351f97e56f0814b6a94f77bf4f6ec7d8835c8b8b26c6b5282c473979fc3`},r=Object.assign(n,e);return r.env.HOME??=`/home/pyodide`,r.env.PYTHONINSPECT??=`1`,r}function rt(e){let t=K(e),n=t.API;return n.lockFilePromise=Promise.resolve(e.lockFileContents),t}async function it(e){return e.createPyodideModule?e.createPyodideModule:(await oe(`${e.indexURL}pyodide.asm.mjs`)).default}async function at(e,t){if(!e._loadSnapshot)return;let n=await e._loadSnapshot,r=ArrayBuffer.isView(n)?n:new Uint8Array(n);return t.noInitialRun=!0,t.INITIAL_MEMORY=r.length,r}async function Q(e,t){let n=await e(t);if(t.exitCode!==void 0)throw new n.ExitStatus(t.exitCode);return n}function ot(e,t){let n=e.API;if(t.pyproxyToStringRepr&&n.setPyProxyToStringMethod(!0),t.convertNullToNone&&n.setCompatNullToNone(!0),t.toJsLiteralMap&&n.setCompatToJsLiteralMap(!0),n.version!==`314.0.8`&&t.checkAPIVersion)throw Error(`Pyodide version does not match: '${tt}' <==> '${n.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=e=>{throw e.endsWith(`.so`)?/* @__PURE__ */ Error(`Failed to find dynamic library "${e}"`):/* @__PURE__ */ Error(`Unexpected call to locateFile("${e}")`)}}function st(e,t,n){let r=e.API,i;return t&&(i=r.restoreSnapshot(t)),r.finalizeBootstrap(i,n._snapshotDeserializer)}async function ct(e,t){let n=e._api;return n.sys.path.insert(0,``),n._pyodide.set_excepthook(),await n.packageIndexReady,n.initializeStreams(t.stdin,t.stdout,t.stderr),e}async function lt(e={}){let t=await nt(e),n=rt(t),r=await it(t),i=await at(t,n),a=await Q(r,n);return ot(a,t),await ct(st(a,i,t),t)}u(nt,`initializeConfiguration`),u(rt,`createEmscriptenSettings`),u(it,`loadWasmScript`),u(at,`prepareSnapshot`),u(Q,`instantiatePyodideModule`),u(ot,`configureAPI`),u(st,`bootstrapPyodide`),u(ct,`finalizeSetup`),u(lt,`loadPyodide`);var ut=`"""화면 쪽이 부르는 두 함수. JSON 문자열을 받아 JSON 문자열을 돌려준다."""
import json

from night import RECENT, Tape, run
from sorting import Sorting

first = {}      # 마지막으로 계산한 밤. 되감을 때 견줄 기록


def calculate(config_json, *tape):
    """밤 하나와 멈춘 까닭. play 와 look 이 늘 같은 깊이에서 불러야 재귀 한도에도 같은 곳에서 닿는다."""
    night = Sorting(json.loads(config_json))
    if tape:
        night.tape = Tape(night, *tape)
    return night, run(night)


def play(config_json):
    night, stop = calculate(config_json)
    first.update(config=config_json, night=night)
    return json.dumps(night.result(stop), ensure_ascii=False)


def look(config_json, moment_json):
    """같은 밤을 다시 계산해, 볼 순간의 바로 앞 동작부터 지나온 줄과 값을 준다."""
    if first.get("config") != config_json:
        first.update(config=config_json, night=calculate(config_json)[0])
    old, moment = first["night"], json.loads(moment_json)
    if moment["kind"] == "stop" and old.over and old.over.args[0]["kind"] == "marker":
        moment = dict(kind="send", index=-1)        # 마커를 못 읽은 까닭은 마지막으로 맡긴 상자에 있다
    if moment["kind"] == "stop":
        goal, after, total = None, len(old.marks), old.lines
    else:
        goal = [n for n, (kind, _) in enumerate(old.marks, 1) if kind == moment["kind"]][moment["index"]]
        after, total = goal - 1, old.marks[goal - 1][1]
    night, _ = calculate(config_json, goal, after, max(old.marks[after - 1][1] if after else 0, total - RECENT))
    same = night.marks == old.marks[:goal] and night.trips == old.trips[:len(night.trips)]
    return json.dumps(dict(lines=night.tape.lines(), same=same), ensure_ascii=False)
`,dt=`"""밤 계산기의 공통 부분. 플레이어의 코드를 한 밤 끝까지 돌리고, 줄을 세고, 멈춘 까닭을 남긴다."""
import ast, builtins, difflib, gc, random, sys, time
from collections import Counter, defaultdict
from reprlib import Repr
from types import ModuleType

FILE = "<player>"
NIGHT = 480             # 22:00부터 06:00까지(분)
LIMIT = 5_000_000       # 실행한 줄이나 되돌아간 횟수가 이만큼이면 끊는다
RECENT = 300            # ponytail: 되감을 때 값을 남기는 줄 수. 동작 사이에 이보다 많이 계산하면 앞부분은 표시하지 않는다
PRINTS = 1000           # print 를 남기는 개수
LONG = 500              # print 와 오류의 글을 남기는 글자 수
mon = sys.monitoring
ON = mon.events
TOOL, TAPE = mon.DEBUGGER_ID, mon.PROFILER_ID       # 줄을 세는 도구, 되감는 도구
REAL_TIME = {name: getattr(time, name) for name in ("time", "monotonic", "perf_counter", "sleep")}
DEPTH, set_depth = sys.getrecursionlimit(), sys.setrecursionlimit      # 재귀 한도와, 그것을 바꾸는 진짜 함수
short = Repr()
short.maxstring = short.maxother = 80
short.maxlist = short.maxtuple = short.maxset = short.maxdict = 13       # 지역 열둘과 반품


class Over(BaseException):
    """밤이 끝났다. except: 로 삼켜도 다음 줄에서 다시 난다."""


class GameError(Exception):
    """로봇이 할 수 없는 일을 시켰다."""


class Box:
    def __init__(self, no, label):
        self.no, self.label = no, label

    송장 = property(lambda self: self.label)

    def __hash__(self):     # 주소로 정하면 set 의 순서가 접속할 때마다 달라진다
        return self.no

    def __eq__(self, other):
        return self is other

    def __repr__(self):
        return f"Box({self.no}, {self.label!r})"


def stack(frame):
    """안쪽부터, 지금 돌고 있는 플레이어의 프레임"""
    while frame:
        if frame.f_code.co_filename == FILE:
            yield frame
        frame = frame.f_back


class Night:
    """구역마다 이것을 물려받아 commands()와 result()를 채운다."""
    KOREAN = {}             # 한글 이름 -> 영어 이름

    def __init__(self, config):
        self.config = config
        self.t = 0.0
        self.no = None      # 마지막으로 다룬 상자
        self.lines = self.jumps = 0
        self.marks = []     # 동작마다 (종류, 그때까지 센 줄 수)
        self.prints = []
        self.over = self.tape = None

    def where(self):
        """지금 실행 중인 플레이어 코드의 자리"""
        return next(stack(sys._getframe(1)), None)

    def stop(self, kind, **more):
        frame = self.where()
        self.over = Over(dict(kind=kind, t=self.t, line=frame and frame.f_lineno, no=self.no) | more)
        raise self.over

    def start(self):
        """동작을 시작하기 전에 부른다. 되감기에서 볼 것을 다 봤으면 여기서 끝난다."""
        if self.tape and self.tape.done:
            self.stop("seen")

    def until(self, t):
        """게임 시각을 t로 옮긴다. 06:00을 넘기면 밤이 끝난다."""
        if t > NIGHT:
            self.stop("morning", t=NIGHT, no=None)
        self.t = t

    def owner(self, name):
        """KeyError 를 낸 이름이 적힌 상자. 구역마다 채운다."""
        return self.no

    def did(self, kind, no):
        """동작 하나가 끝났다."""
        self.no = no
        self.marks.append((kind, self.lines))
        if self.tape:
            self.tape.did()


def stores(source):
    """코드를 읽어 줄마다 적은 표 넷.
    puts: 그 줄을 다 지나면 반드시 값이 담기는 이름들. if 와 한 줄에 쓴 몸통처럼 돌지 않을 수도 있는 것은 빼고, case 줄은 맞았을 때만 담기므로 (줄 번호, 몸통의 첫 줄) 로 적는다
    inside: 그 줄의 컴프리헨션 안에만 있는 이름들
    heads: 함수의 첫 줄 -> def 줄. 데코레이터가 붙은 함수는 @ 줄이 첫 줄이다
    part: 그 줄이 든 문장의 첫 줄. 몸통이 있는 문장은 머리만 친다. 앞 문장의 끝 줄에 이어 쓴 문장은 앞 문장에 넣는다"""
    puts, inside, heads, part, maybe, lines = defaultdict(set), defaultdict(set), {}, {}, set(), source.split("\\n")
    for node in ast.walk(ast.parse(source)):        # 바깥 것부터 나온다
        if isinstance(node, ast.Name):
            if isinstance(node.ctx, ast.Store) and node not in maybe:
                puts[node.lineno].add(node.id)
        elif isinstance(node, ast.ListComp | ast.SetComp | ast.DictComp | ast.GeneratorExp):
            targets = [target for loop in node.generators for target in ast.walk(loop.target)]
            maybe.update(targets)
            inside[node.lineno].update(target.id for target in targets if isinstance(target, ast.Name))
        elif isinstance(node, ast.NamedExpr):
            maybe.add(node.target)
        elif isinstance(node, ast.stmt | ast.ExceptHandler | ast.match_case):
            line = node.pattern.lineno if isinstance(node, ast.match_case) else node.lineno
            body = getattr(node, "body", [])
            end = body[0].lineno if body else node.cases[0].pattern.lineno if isinstance(node, ast.Match) else node.end_lineno + 1
            if body and lines[end - 1][:body[0].col_offset].strip():        # 머리의 끝 줄에 몸통을 이어 쓰면 그 줄까지가 머리다
                end += 1
            maybe.update(name for child in body if child.lineno < end for name in ast.walk(child))
            if isinstance(node, ast.stmt):
                part.update(dict.fromkeys(range(line, end), part.get(line, line)))
            if getattr(node, "decorator_list", None):
                heads[node.decorator_list[0].lineno] = node.lineno
            if isinstance(node, ast.match_case):
                puts[line, node.body[0].lineno].update(name.name for name in ast.walk(node.pattern) if getattr(name, "name", None))
    return puts, inside, heads, part


class Tape:
    """되감기. 볼 동작의 바로 앞 동작부터 지나온 줄과, 줄마다 담거나 바꾼 값을 남긴다."""

    def __init__(self, night, goal, after, since):
        self.night, self.goal, self.after, self.since = night, goal, after, since       # 볼 동작의 번호(없으면 끝까지), 앞 동작의 번호, 남기기 시작할 줄 수
        self.rows, self.open = {}, {}       # 줄 번호 -> {이름: 값}, 도는 함수의 프레임 -> (줄 번호, 그 줄이 시작될 때의 값, 줄마다 앞 바퀴에 바꾼 이름)
        self.on = self.done = self.reading = False      # 남기기 시작했는지, 볼 동작이 끝났는지, 값을 글자로 바꾸는 중인지
        self.first, self.base, self.calls = None, {}, Counter()
        self.spent = LIMIT - 100_000        # 플레이어가 만든 __repr__ 에는 모두 합쳐 10만 줄까지만 쓴다

    def values(self, frame):
        """지금 보이는 이름과 값. 플레이어가 만든 __repr__ 이 돌면, 그 줄은 이 밤의 것이 아니므로 세던 수를 되돌리고 끝나지 않으면 끊는다."""
        night, found = self.night, {}
        counted = night.lines, night.jumps, night.over
        night.lines, night.jumps, night.over, self.reading = self.spent, self.spent, None, True
        try:
            names = frame.f_globals if frame.f_code.co_name == "<module>" else {}        # 맨 바깥의 컴프리헨션 안에서는 f_locals 에 전역이 없다
            for name, value in {**names, **frame.f_locals}.items():
                if not name.startswith(("__", ".")) and self.base.get(name, self) is not value and not callable(value) and not isinstance(value, ModuleType):
                    try:
                        found[name] = sys.call_tracing(short.repr, (value,))        # 신호를 받는 중에도 __repr__ 의 줄을 센다
                    except BaseException:
                        found[name] = f"<{type(value).__name__}>"
        finally:
            self.spent = max(night.lines, night.jumps)
            (night.lines, night.jumps, night.over), self.reading = counted, False
        return found

    def turn(self, frame, line=None, cut=False):
        """frame 이 하던 줄을 마치고 line 으로 간다. line 이 없으면 함수가 끝났거나 쉬는 것이고, cut 이면 그 줄이 도중에 끊긴 것이다."""
        now = self.values(frame)
        old, before, moved = self.open.pop(frame, (None, {}, {}))
        if old in self.rows:
            # 여러 줄에 걸친 문장은 첫 줄을 두 번 지난다. 다음 줄이 아직 같은 문장이면 담기지 않았다
            put = set() if self.part.get(old) == self.part.get(line, 0) else self.puts[old] | self.puts[old, line]
            changed = {name for name in now if before.get(name) != now[name]}
            names = changed if cut else changed - self.inside[old] | put
            if self.night.over:
                names = names | moved.get(old, set())       # 되풀이하다 멈춘 줄에는 앞 바퀴에 바꾼 것도 보여 준다
            moved[old] = changed - put
            inner = self.rows[old] if self.done or cut else {}      # 멈춘 순간에 같은 줄에서 돌던 안쪽의 값
            self.rows[old] = {name: now[name] for name in now if name in names} | inner
        if line and not self.done:
            self.passed(line, {})
            self.open[frame] = line, now, moved

    def passed(self, line, found):
        self.rows.pop(line, None)       # 다시 지난 줄은 뒤로 옮긴다
        self.rows[line] = found
        if line == self.first:
            self.first = None

    def head(self, code):
        """함수의 def 줄"""
        return self.heads.get(code.co_firstlineno, code.co_firstlineno)

    def step(self, frame, line):
        if self.night.over or line == self.head(frame.f_code) and frame.f_code.co_name != "<module>":
            return                      # 곧 끝날 밤이거나, def 와 한 줄에 쓴 몸통. 그 줄에는 받은 값이 이미 적혀 있다
        self.turn(frame, line)
        if self.done:
            self.night.stop("seen")

    def call(self, frame, offset):
        """함수가 시작됐다. def 줄에 받은 값을 붙인다. 볼 순간이 지난 뒤에 부른 함수는 지나온 줄이 아니다."""
        if self.done:
            return
        code, line = frame.f_code, self.head(frame.f_code)
        count = code.co_argcount + code.co_kwonlyargcount + bool(code.co_flags & 4) + bool(code.co_flags & 8)       # 4는 *args, 8은 **kwargs
        given = {*code.co_varnames[:count]} - {"self"}
        self.calls[line] += 1
        if code.co_name.startswith("<") or not given:
            return mon.DISABLE
        if self.calls[line] > RECENT:       # 한 줄 함수는 줄 신호가 없어서 한 줄 안에서 몇십만 번도 불린다
            self.rows.pop(line, None)
            return mon.DISABLE
        now = self.values(frame)
        self.passed(line, {name: now[name] for name in now if name in given})

    def leave(self, frame, *_):
        if frame in self.open:
            self.turn(frame)
        elif frame.f_lineno == self.head(frame.f_code):     # def 와 한 줄에 쓴 몸통은 줄 신호가 없어 볼 것이 없다
            return mon.DISABLE

    def cut(self, frame, *_):
        self.aside(frame)
        if frame in self.open:
            self.turn(frame, cut=True)

    def aside(self, frame):
        """줄 신호가 오지 않는 제너레이터 식과 lambda. 멈춘 순간에 돌고 있었으면 그 변수도 같은 줄에 보여 준다."""
        if frame.f_code.co_name in ("<genexpr>", "<lambda>") and frame.f_lineno in self.rows:
            now = self.values(frame)
            self.rows[frame.f_lineno].update({name: now[name] for name in frame.f_code.co_varnames if name in now})

    def deeper(self, act, *args):
        """되감기가 쓰는 깊이는 플레이어의 재귀 한도에서 빼지 않는다. 자기를 다시 부르는 __repr__ 은 100층에서 끊는다(더 내려가면 파이썬이 통째로 죽는다)."""
        depth, frame = 100, sys._getframe()
        while frame:
            depth, frame = depth + 1, frame.f_back
        set_depth(DEPTH)            # 되돌릴 수 없을 만큼 깊으면 여기서 RecursionError 가 난다
        set_depth(depth)
        try:
            return act(*args)
        finally:
            set_depth(DEPTH)

    def begin(self, frame):
        """여기서부터 남긴다. 함수 안이면 부른 줄도 지나는 중이다."""
        def listen(act, other):
            def heard(code, *rest):
                if code.co_filename != FILE:
                    return other
                if not self.reading:
                    try:
                        return self.deeper(act, sys._getframe(1), *rest)
                    except RecursionError:      # 플레이어의 재귀가 한도에 닿았다. 되감기 때문에 더 일찍 끊기지 않게 이 신호는 거른다
                        pass
            return heard

        self.on, (self.puts, self.inside, self.heads, self.part) = True, stores(self.night.config["code"])
        acts = {ON.LINE: self.step, ON.PY_START: self.call, ON.PY_RETURN: self.leave, ON.PY_YIELD: self.leave, ON.RAISE: self.cut, ON.PY_UNWIND: self.cut}
        mon.use_tool_id(TAPE, "toegeun")
        for event, act in acts.items():
            mon.register_callback(TAPE, event, listen(act, None if act == self.cut else mon.DISABLE))
        mon.set_events(TAPE, sum(acts))
        for frame in reversed([*stack(frame)]):
            self.turn(frame, frame.f_lineno)

    def did(self):
        if len(self.night.marks) == self.goal:
            self.done = True
            for frame in stack(sys._getframe()):
                self.deeper(self.aside, frame)
        elif not self.on and len(self.night.marks) >= self.after and self.night.lines >= self.since:
            frame = self.night.where()
            self.deeper(self.begin, frame)
            self.first = frame.f_lineno

    def lines(self):
        if len(self.rows) > 1 and self.rows.get(self.first) == {}:
            del self.rows[self.first]       # 앞 동작의 줄은 그 뒤로 바뀐 값이 있을 때만 보여 준다
        return [dict(line=line, vars=list(found.items())) for line, found in self.rows.items()]


def closest(name, names):
    """가장 비슷한 이름. 앞뒤 빈칸만 다른 것이 먼저다."""
    names = [n for n in names if isinstance(n, str) and n != name and not n.startswith("__")]      # __loader__ 같은 파이썬 안쪽 이름은 권하지 않는다
    bare = [n for n in names if n.strip() == name.strip()]
    return next(iter(bare or difflib.get_close_matches(name, names, 1)), None)


def table_of(spot, source):
    """KeyError 를 낸 dict 와 그 변수 이름. lanes[...] 나 lanes.pop(...) 처럼 이름으로 바로 부른 dict 가 아니면 (None, {})"""
    at, frame = list(spot.tb_frame.f_code.co_positions())[spot.tb_lasti // 2], spot.tb_frame
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, (ast.Subscript, ast.Call)) and (node.lineno, node.end_lineno, node.col_offset, node.end_col_offset) == at:
            name = getattr(node.value if isinstance(node, ast.Subscript) else getattr(node.func, "value", None), "id", None)
            table = frame.f_locals.get(name, frame.f_globals.get(name))
            if isinstance(table, dict):
                return name, table
    return None, {}


def crash(night, e):
    """오류가 난 줄과 까닭. KeyError 와 NameError 는 비슷한 이름을 함께 찾는다."""
    spot, tb = None, e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == FILE:
            spot = tb
        tb = tb.tb_next
    try:
        message = str(e)[:LONG]
    except BaseException:       # 플레이어가 만든 __str__ 이 깨져 있다
        message = ""
    out = dict(kind="error", t=night.t, line=spot and spot.tb_lineno, no=night.no, error=type(e).__name__, message=message)
    if spot and isinstance(e, KeyError) and e.args:
        key, (where, table) = e.args[0], table_of(spot, night.config["code"])
        if isinstance(key, str):
            key = key[:LONG]
            out |= dict(key=key, where=where, near=closest(key, table), no=night.owner(key))
        else:
            out |= dict(key=message, where=where, near=None)
    elif spot and isinstance(e, NameError) and e.name and isinstance(e.name, str):
        frame = spot.tb_frame
        out |= dict(key=e.name, where=None, near=closest(e.name, [*frame.f_locals, *frame.f_globals, *vars(builtins)]))
    return out


def run(night):
    """밤 하나를 끝까지 돌리고 멈춘 까닭을 돌려준다. 코드가 끝까지 돌았으면 None"""
    def say(*words, sep=" ", end="\\n", file=None, flush=False):
        if len(night.prints) < PRINTS:
            night.prints.append(dict(t=night.t, text=(" " if sep is None else sep).join(map(str, words))[:LONG]))

    def ask(prompt=""):
        raise GameError("밤에는 대답할 사람이 없어서 input()을 쓸 수 없습니다")

    names = dict(print=say, input=ask, **night.commands())
    for name, command in names.items():
        if callable(command):
            command.__qualname__ = name      # 오류 문구에 게임 안쪽 이름이 나오지 않게
    space = {"__name__": "__main__", **names, **{ko: names[en] for ko, en in night.KOREAN.items()}}
    tape = night.tape
    if tape:
        tape.base = dict(space)
    try:
        code = compile(night.config["code"], FILE, "exec")
    except Exception as e:                   # SyntaxError, IndentationError, TabError. 한 줄도 돌지 않았으므로 lines 는 0이다
        text = getattr(e, "text", None)
        return dict(kind="error", t=0, line=getattr(e, "lineno", None), no=None, error=type(e).__name__, message=getattr(e, "msg", str(e))[:LONG]) | (dict(source=text.rstrip("\\r\\n")) if text else {})

    def on_line(code, line):
        if code.co_filename != FILE or line == code.co_firstlineno and code.co_name != "<module>":
            return mon.DISABLE               # def 와 한 줄에 쓴 몸통의 신호는 되감을 때(PY_START 를 켰을 때)만 온다. 늘 세지 않아야 줄 수가 같다
        night.lines += 1
        if night.over:
            raise night.over
        if night.lines > LIMIT:
            night.stop("thinking")
        if tape and not tape.on and night.lines >= tape.since and len(night.marks) >= tape.after:       # 함수로 빼면 재귀 한도에 한 층 일찍 닿는다
            tape.deeper(tape.begin, sys._getframe(1))

    def on_jump(code, src, dst):             # 한 줄짜리 반복은 줄 신호가 오지 않아 되돌아간 횟수도 센다
        if code.co_filename != FILE:
            return mon.DISABLE
        night.jumps += 1
        if night.over:
            raise night.over
        if night.jumps > LIMIT:
            night.stop("thinking")
        if tape and tape.done and not tape.reading and dst < src:
            night.stop("seen")

    gc.collect()                # 앞 밤이 남긴 물건이 이 밤 도중에 치워지며 줄 수를 바꾸지 않게
    random.seed(night.config["seed"])
    for name in REAL_TIME:
        setattr(time, name, lambda: night.t * 60)
    time.sleep = lambda seconds: None
    sys.setrecursionlimit = lambda *_: None         # 늘려 두면 끝없는 재귀가 파이썬을 통째로 죽이고, 다음 밤까지 남는다
    mon.use_tool_id(TOOL, "toegeun")
    mon.register_callback(TOOL, mon.events.LINE, on_line)
    mon.register_callback(TOOL, mon.events.JUMP, on_jump)
    mon.set_events(TOOL, mon.events.LINE | mon.events.JUMP)
    try:
        exec(code, space)
    except (Over, SystemExit):
        pass
    except BaseException as e:
        if not night.over and not tape:
            return crash(night, e)
    finally:
        mon.free_tool_id(TOOL)
        mon.free_tool_id(TAPE)
        mon.restart_events()
        sys.setrecursionlimit = set_depth
        for name, real in REAL_TIME.items():
            setattr(time, name, real)
    return night.over.args[0] if night.over else None
`,en=`"""분류대의 규칙. 송장을 읽고, 노는 로봇에게 상자를 맡기고, 다 찬 카트를 빈 카트로 바꾼다."""
from night import NIGHT, Box, GameError, Night

SCAN, CELL, DROP, SWAP, REACH = 1, 0.35, 0.3, 2, 5                         # 분, 분, 분, 분, 투입구에서 손이 닿는 상자 수
SPOTS = [(x, -1) for x in range(1, 8)] + [(x, 1) for x in range(1, 7)]     # 카트 자리. 위쪽 일곱, 아래쪽 여섯


def path_of(slot):
    """투입구 (0, 0)에서 카트 앞까지 가는 칸과 돌아오는 칸. 가는 길은 바깥 줄, 돌아오는 길은 안쪽 줄"""
    x, side = SPOTS[slot]
    out = [(0, 0), (0, side), (0, 2 * side)] + [(i, 2 * side) for i in range(1, x + 1)] + [(x, 3 * side)]
    back = [(x, 3 * side), (x, 2 * side), (x, side)] + [(i, side) for i in range(x - 1, -1, -1)] + [(0, 0)]
    return out, back


def stays(path, t, stay=0):
    """t에 떠나면 칸마다 언제부터 언제까지 차지하는지. 마지막 칸에는 stay분 더 머문다"""
    for i, cell in enumerate(path[1:]):
        yield cell, t + i * CELL, t + i * CELL + 2 * CELL + (stay if i == len(path) - 2 else 0)


class Sorting(Night):
    KOREAN = dict(상자있음="has_box", 남은수="count", 스캔="scan", 보내기="send", 카트교체="swap", 반품="RETURN")

    def __init__(self, config):
        super().__init__(config)
        self.belt = [Box(no, b["label"]) for no, b in enumerate(config["boxes"], 1)]
        self.want = [b["want"] for b in config["boxes"]]
        self.free = [0.0] * config["robots"]                              # 로봇마다 다시 노는 시각
        self.book = {}                                                    # 칸 -> 차지한 시간들
        self.scans, self.trips, self.swaps, self.bad = [], [], [], []
        self.load = [0] * len(config["carts"])                            # 카트마다 지금 든 상자 수

    def clear(self, path, t, stay=0):
        """t부터 재서 길이 비는 첫 시각"""
        while any(cell != (0, 0) and any(a < d - 1e-6 and c < b - 1e-6 for c, d in self.book.get(cell, ())) for cell, a, b in stays(path, t, stay)):
            t += 0.05
        return t

    def reserve(self, path, t, stay=0):
        for cell, a, b in stays(path, t, stay):
            self.book.setdefault(cell, []).append((a, b))

    def owner(self, name):
        """방금 맡긴 상자, 읽어 두고 아직 안 보낸 상자의 차례로 본다. 더 앞서 보낸 상자는 까닭이 아니다."""
        read, left = [scan["no"] for scan in self.scans], {box.no for box in self.belt}
        order = [self.no] * (self.no is not None and self.no not in left) + [no for no in read if no in left]
        return next((no for no in order if name in self.config["boxes"][no - 1]["label"]), self.no)

    def need(self, gear, words):
        """아직 받지 못한 장비로 하는 일은 거절한다"""
        if gear not in self.config["gear"]:
            raise GameError(words)

    def commands(self):
        def at(i):
            if not isinstance(i, int):
                raise GameError(f"자리는 0부터 {REACH - 1}까지의 정수입니다")
            if i:
                self.need("tray", "아직 맨 앞 상자에만 손이 닿습니다. 뒤의 상자까지 다루는 장비는 넷째 밤에 옵니다")
            if i not in range(REACH):
                raise GameError(f"투입구에서는 앞의 {REACH}개까지만 손이 닿습니다. 자리는 0부터 {REACH - 1}까지입니다")
            if i >= len(self.belt):
                raise GameError(f"{i}번 자리에 상자가 없습니다" if self.belt else "벨트에 상자가 없습니다")
            return self.belt[i]

        def cart(lane):
            if lane not in range(len(self.config["carts"])):
                raise GameError(f"카트 번호는 0부터 {len(self.config['carts']) - 1}까지입니다. 받은 값은 {lane!r}입니다")
            return int(lane)

        def has_box():
            return bool(self.belt)

        def count():
            self.need("tray", "남은 상자를 세는 장비는 넷째 밤에 옵니다. 상자가 남았는지는 has_box()로 볼 수 있습니다")
            return len(self.belt)

        def scan(i=0):
            self.start()
            box, t0 = at(i), self.t
            self.until(t0 + SCAN)
            self.scans.append(dict(no=box.no, t0=t0, t1=self.t, line=self.where().f_lineno))
            self.did("scan", box.no)
            return box

        def send(lane, i=0, j=None):
            self.start()
            lane, got = cart(lane), [at(i)] + ([at(j)] if j is not None else [])
            if i == j:
                self.no = got[0].no            # 아침에 보여 줄 상자. 마지막에 읽은 것이 아니라 두 번 실으려던 것이다
                raise GameError("같은 상자를 두 번 실을 수 없습니다")
            robot, slot = self.free.index(min(self.free)), self.config["carts"][lane]
            (out, back), go = path_of(slot), (SPOTS[slot][0] + 3) * CELL
            t0 = self.clear(out, max(self.t, self.free[robot]), DROP)
            at_cart = t0 + go
            leave = self.clear(back, at_cart + DROP)
            self.until(t0)
            self.reserve(out, t0, leave - at_cart)
            self.reserve(back, leave)
            self.free[robot] = leave + go
            for box in got:
                self.belt.remove(box)
            self.trips.append(dict(robot=robot, nos=[b.no for b in got], lane=lane, slot=slot, t0=t0, at=at_cart, leave=leave, t1=leave + go, line=self.where().f_lineno))
            self.did("send", got[0].no)
            if lane in self.config["blind"]:
                self.until(at_cart)
                self.stop("marker", lane=lane, robot=robot)
            for box in got:
                self.load[lane] += 1
                full = bool(self.config["cap"]) and self.load[lane] > self.config["cap"]
                if full or lane != self.want[box.no - 1]:
                    self.bad.append(dict(no=box.no, t=at_cart, lane=lane) | (dict(full=True) if full else {}))

        def swap(lane):
            self.need("caller", "빈 카트를 부르는 장비는 다섯째 밤에 옵니다")
            self.start()
            lane = cart(lane)
            t0 = max([self.t] + [trip["leave"] for trip in self.trips if trip["lane"] == lane])       # 그 카트로 가던 로봇이 내려놓고 떠나기를 기다린다
            self.until(t0 + SWAP)
            self.load[lane] = 0
            self.swaps.append(dict(lane=lane, t0=t0, t1=self.t, line=self.where().f_lineno))
            self.did("swap", self.no)

        return dict(has_box=has_box, count=count, scan=scan, send=send, swap=swap, RETURN=0)

    def result(self, stop):
        home = max(self.t, *self.free)
        if not stop and home > NIGHT:
            stop = dict(kind="morning", t=NIGHT, line=None, no=None)
        end = stop["t"] if stop else home
        return dict(scans=self.scans, trips=self.trips, swaps=self.swaps, bad=sorted((b for b in self.bad if b["t"] <= end), key=lambda b: b["t"]), prints=self.prints, lines=self.lines, end=end, stop=stop)
`;async function tn(e){let t=await lt({...e&&{indexURL:e},env:{PYTHONHASHSEED:`0`}});t.FS.mkdirTree(`/engine`);for(let[e,n]of Object.entries({entry:ut,night:dt,sorting:en}))t.FS.writeFile(`/engine/${e}.py`,n);t.runPython(`import sys; sys.path.insert(0, "/engine")`);let n=t.pyimport(`entry`);return{play:e=>JSON.parse(n.play(JSON.stringify(e))),look:(e,t)=>JSON.parse(n.look(JSON.stringify(e),JSON.stringify(t)))}}const nn=WebAssembly.instantiateStreaming;WebAssembly.instantiateStreaming=(...e)=>nn(...e).catch(e=>{throw self.postMessage(String(e)),e});let $;self.onmessage=async({data:e})=>{if(typeof e==`string`)try{$=await tn(e),self.postMessage(`ready`)}catch(e){self.postMessage(String(e?.message??e))}else try{self.postMessage(`play`in e?$.play(e.play):$.look(e.look,e.moment))}catch(e){console.error(e),self.postMessage(null)}};export{e as t};