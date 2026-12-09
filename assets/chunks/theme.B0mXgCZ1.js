const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.-oxbwoch.js","assets/chunks/framework.DAzjtbLJ.js","assets/chunks/rolldown-runtime.DUjHZjTj.js","assets/chunks/es.Cypk3f61.js","assets/chunks/HylimoEditor.BpKT3SED.js","assets/chunks/language.D6swviYi.js","assets/chunks/FileSaver.min.D1Z05xgk.js","assets/chunks/configuration.service.CsxRrYka.js","assets/chunks/standaloneServices.Cjwy-c_C.js","assets/chunks/workspaceTrust.9eAS2R70.js","assets/chunks/contextkeys.CIA7plIf.js","assets/chunks/platformObservableUtils.8W5QYVxY.js","assets/chunks/editorBrowser.Bt62FX-x.js","assets/chunks/languageConfiguration.DIXcbzcI.js","assets/chunks/tools.BnmHOTod.js","assets/chunks/theme.bwVz88fb.js","assets/chunks/editor.7tSQXh-t.js","assets/chunks/preferences.service.B8D7kHYr.js","assets/chunks/monaco-vscode-files-service-override.CcPwmgtk.js","assets/chunks/extensions.uhYC_kC2.js","assets/chunks/extensionManagement.service.C5vCVyRr.js","assets/chunks/jsonErrorMessages.LlcRvgHc.js","assets/chunks/monaco-vscode-extensions-service-override.BLt3wVOt.js","assets/chunks/extensionsRegistry.CEaKpFuu.js","assets/chunks/getIconClasses.XJUHL22Y.js","assets/chunks/textMateTokenizationFeature.service.O-Awb4jF.js","assets/chunks/workbenchThemeService.service.DB56ig13.js","assets/chunks/languageStatusService.service.BqOO4B9R.js","assets/chunks/languageService.BEVDN_RF.js","assets/chunks/semanticTokensConfig.a9c3J34T.js","assets/chunks/hostColorSchemeService.service.CO37aQUm.js","assets/chunks/vscode.DTIYeGrr.js","assets/chunks/lspPlugin.BpPJPal4.js"])))=>i.map(i=>d[i]);
import{$ as e,At as t,Bt as n,Ct as r,D as i,Dt as a,Et as o,F as s,Ft as c,G as l,Gt as u,Ht as d,I as f,It as p,J as m,Jt as h,K as g,Kt as _,Lt as v,M as ee,Mt as y,Nt as te,Ot as b,Pt as ne,Q as re,Rt as x,S as ie,St as ae,T as oe,Tt as se,Ut as S,Wt as ce,X as le,Xt as C,Y as w,Yt as T,Z as ue,_ as de,_t as E,an as D,bt as O,cn as fe,ct as pe,d as k,dn as A,dt as j,en as me,fn as he,ft as ge,gt as M,h as _e,ht as N,in as ve,j as ye,jt as be,k as xe,kt as Se,lt as Ce,m as we,mt as P,n as Te,nn as Ee,p as De,pn as F,qt as I,r as L,rn as R,rt as Oe,st as ke,t as Ae,tn as je,tt as Me,un as z,v as Ne,vt as B,w as Pe,xt as V,zt as H}from"./framework.DAzjtbLJ.js";var U=ie;function Fe(e,t){let n,r=!1;return()=>{n&&clearTimeout(n),r?n=window.setTimeout(e,t):(e(),(r=!0)&&window.setTimeout(()=>r=!1,t))}}function Ie(e){return e.startsWith(`/`)?e:`/${e}`}function Le(e,t,n){return n===void 0?!!e&&le(e)||t===`_blank`:n}function Re(e){let{pathname:t,search:n,hash:r,protocol:i}=new URL(e,`http://a.com`);if(le(e)||e.startsWith(`#`)||!i.startsWith(`http`)||!Me(t))return e;let{site:a}=U(),o=t.endsWith(`/`)||t.endsWith(`.html`)?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,a.value.cleanUrls?``:`.html`)}${n}${r}`);if(re(a.value.base)&&!a.value.cleanUrls){let e=o.replace(/[?#].*$/,``);e.endsWith(`/`)&&(o=e+`index.html`+o.slice(e.length))}return Ne(o)}function ze(e,t){let n=new Set;return e.filter(e=>{let r=t(e);return!n.has(r)&&n.add(r)})}function Be(e,t){if(Array.isArray(e))return We(e);if(e==null)return[];t=Ie(t);let n=Object.keys(e).sort((e,t)=>t.split(`/`).length-e.split(`/`).length).find(e=>t.startsWith(Ie(e))),r=n?e[n]??[]:[];return Array.isArray(r)?We(r):We(r.items,r.base)}function Ve(e){let t=[],n=0;for(let r of e){if(r.items){n=t.push(r);continue}let e=t[n];e||(e={items:[]},t.push(e)),e.items?.push(r)}return t}function He(e){let t=[];function n(e){for(let r of e)r.text&&r.link&&t.push({text:r.text,link:r.link,docFooterText:r.docFooterText,rel:r.rel,target:r.target}),r.items&&n(r.items)}return n(e),t}function Ue(e,t,n,r=!1){return Array.isArray(n)?n.some(n=>Ue(e,t,n,r)):n.link&&w(e,t,n.link,!1,r)?!0:n.items?Ue(e,t,n.items,r):!1}function We(e,t){return[...e].map(e=>{let n={...e},r=n.base||t;return r&&n.link&&!le(n.link)&&(n.link=r+n.link.replace(/^\//,r.endsWith(`/`)?``:`/`)),n.items&&=We(n.items,r),n})}var Ge=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,Ke=[];function qe(e){return typeof e.outline==`object`&&!Array.isArray(e.outline)&&e.outline.label||`On this page`}function Je(e){return Xe([...document.querySelectorAll(`.VPDoc h1, .VPDoc h2, .VPDoc h3, .VPDoc h4, .VPDoc h5, .VPDoc h6`)].filter(e=>e.id&&e.hasChildNodes()).map(e=>{let t=Number(e.tagName[1]);return{element:e,title:Ye(e),link:`#`+e.id,level:t}}),e)}function Ye(e){let t=``;for(let n of e.childNodes)if(n.nodeType===1){if(Ge.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}function Xe(e,t){if(t===!1)return[];let n=(typeof t==`object`&&!Array.isArray(t)?t.level:t)||2,[r,i]=typeof n==`number`?[n,n]:n===`deep`?[2,6]:n;return $e(e,r,i)}function Ze(e,t){let n=ye(`(min-width: 80rem)`),r=Fe(s,100),i=null,a=!1;y(()=>{requestAnimationFrame(s),window.addEventListener(`scroll`,r),e.value?.addEventListener(`click`,o)}),ne(()=>{c(location.hash)}),te(()=>{window.removeEventListener(`scroll`,r)});function o(e){if(!n.value)return;let t=e.target instanceof Element?e.target.closest(`a`)?.hash:null;t&&(a=!0,c(t))}function s(){if(!n.value)return;if(a){a=!1;return}let e=window.scrollY,t=window.innerHeight,r=document.body.offsetHeight,i=e+t-r>=0,o=Ke.map(({element:e,link:t})=>({link:t,top:Qe(e),scrollMarginTop:Number.parseFloat(getComputedStyle(e).scrollMarginTop)||0})).filter(({top:e})=>!Number.isNaN(e)).sort((e,t)=>e.top-t.top);if(!o.length||e<1){c(null);return}if(i){c(o.at(-1)?.link??null);return}let s=null;for(let{link:t,top:n,scrollMarginTop:r}of o){if(n>e+r+4)break;s=t}c(s)}function c(n){let r=n==null?null:e.value?.querySelector(`a[href$="${decodeURIComponent(n)}"]`)??null;r!==i&&(i?.classList.remove(`active`),i=r,r?(r.classList.add(`active`),t.value&&(t.value.style.top=r.offsetTop+(r.offsetParent?.offsetTop??0)+(r.offsetHeight-t.value.offsetHeight)/2+`px`,t.value.style.opacity=`1`),r.scrollIntoView({block:`nearest`,behavior:`smooth`})):t.value&&(t.value.style.top=``,t.value.style.opacity=`0`))}}function Qe(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}function $e(e,t,n){Ke.length=0;let r=[],i=[];return e.forEach(e=>{let a={...e,children:[]},o=i[i.length-1];for(;o&&o.level>=a.level;)i.pop(),o=i[i.length-1];a.element.classList.contains(`ignore-header`)||o&&`shouldIgnore`in o?i.push({level:a.level,shouldIgnore:!0}):a.level>n||a.level<t||(Ke.push({element:a.element,link:a.link}),o?o.children.push(a):r.push(a),i.push(a))}),r}var W=R(!1);function et(e){let t;I(()=>{t=W.value?document.activeElement:void 0}),y(()=>{window.addEventListener(`keyup`,n)}),te(()=>{window.removeEventListener(`keyup`,n)});function n(n){n.key===`Escape`&&W.value&&(e(),t?.focus())}}function tt(){function e(){W.value=!0}function t(){W.value=!1}function n(){W.value?t():e()}return{isOpen:W,open:e,close:t,toggle:n}}function nt(e){let t=k(),n=R(!1),r=P(()=>e.value.collapsed!=null),i=P(()=>!!e.value.link),a=R(!1),o=R(!1);function s(r=!1){e.value.link?a.value=w(t.data.relativePath,t.hash,e.value.link,!1,r):a.value=!1,a.value?(o.value=!0,Se(()=>n.value=!1)):e.value.items?(o.value=Ue(t.data.relativePath,t.hash,e.value.items,r),o.value&&Se(()=>n.value=!1)):o.value=!1}s(!0),_([e,t],()=>s()),y(()=>s());let c=P(()=>e.value.link?w(t.data.relativePath,t.hash,e.value.link):!1),l=P(()=>!!(e.value.items&&e.value.items.length));I(()=>{n.value=!!(r.value&&e.value.collapsed)});function u(){r.value&&(n.value=!n.value)}return{collapsed:n,collapsible:r,isLink:i,isActiveLink:a,isCurrentLink:c,hasActiveLink:o,hasChildren:l,toggle:u}}var rt=D([]),G=D([]),it=ye(`(min-width: 60rem)`);function K(){let{frontmatter:e,theme:t}=U(),n=P(()=>!!(e.value.isHome??e.value.layout===`home`)),r=P(()=>e.value.sidebar!==!1&&G.value.length>0&&!n.value),i=P(()=>r.value&&it.value),a=P(()=>r.value?Ve(G.value):[]),o=P(()=>n.value?!1:e.value.aside==null?t.value.aside!==!1:!!e.value.aside),s=P(()=>o.value?e.value.aside==null?t.value.aside===`left`:e.value.aside===`left`:!1),c=P(()=>rt.value.length>0);return{isHome:n,sidebar:ve(G),sidebarGroups:a,hasSidebar:r,isSidebarEnabled:i,hasAside:o,leftAside:s,headers:ve(rt),hasLocalNav:c}}function at({closeSidebar:e}){let{theme:t,page:n,frontmatter:r}=U();_(()=>[n.value.relativePath,t.value.sidebar],([e,t])=>{let n=t?Be(t,e):[];JSON.stringify(n)!==JSON.stringify(G.value)&&(G.value=n)},{immediate:!0,deep:!0,flush:`sync`}),_e(()=>{rt.value=Je(r.value.outline??t.value.outline)});let i=k();_(()=>i.path,e),_(it,e),et(e)}var ot=Symbol(`layout-info`),st={__name:`VPBadge`,props:{text:{type:String,required:!1},type:{type:String,required:!1,default:`tip`}},setup(e){return(t,n)=>(c(),B(`span`,{class:A([`VPBadge`,e.type]),dir:`auto`},[x(t.$slots,`default`,{},()=>[O(F(e.text),1)])],2))}},ct={key:0,class:`VPBackdrop`},lt=L({__name:`VPBackdrop`,props:{show:{type:Boolean,required:!0}},setup(e){return(t,n)=>(c(),M(Oe,{name:`fade`},{default:T(()=>[e.show?(c(),B(`div`,ct)):E(``,!0)]),_:1}))}},[[`__scopeId`,`data-v-cbc1b13d`]]);function ut({linkToCorrespondingPage:e=!1}={}){let t=U(),n=k(),{site:r,localeIndex:i}=t,a=P(()=>({label:r.value.locales[i.value]?.label,link:r.value.locales[i.value]?.link||(i.value===`root`?`/`:`/${i.value}/`)}));return{currentLang:a,localeLinks:P(()=>Object.entries(r.value.locales).flatMap(([r,i])=>a.value.label===i.label?[]:{text:i.label,link:dt(t,n,{targetLocale:r,targetLocaleLink:i.link||(r===`root`?`/`:`/${r}/`),currentLocaleLink:a.value.link,linkToCorrespondingPage:e}),lang:i.lang,dir:i.dir}))}}function dt(e,t,{targetLocale:n,targetLocaleLink:r,currentLocaleLink:i,linkToCorrespondingPage:a}){let{site:o,theme:s}=e,c=s.value.i18nRouting;return a&&typeof c==`function`?c(e,t,n):ft(r,c!==!1&&a,t.data.relativePath.slice(i.length-1),!o.value.cleanUrls)+t.query+t.hash}function ft(e,t,n,r){return t?e.replace(/\/$/,``)+Ie(n.replace(/(^|\/)index\.md$/,`$1`).replace(/\.md$/,r?`.html`:``)):e}var pt={class:`NotFound`},mt={class:`code`},ht={class:`title`},gt={class:`quote`},_t={class:`action`},vt=[`href`,`aria-label`],yt=L({__name:`NotFound`,setup(e){let{theme:t}=U(),{currentLang:n}=ut();return(e,r)=>(c(),B(`div`,pt,[N(`p`,mt,F(z(t).notFound?.code??`404`),1),N(`h1`,ht,[N(`bdi`,null,F(z(t).notFound?.title??`PAGE NOT FOUND`),1)]),r[0]||=N(`div`,{class:`divider`},null,-1),N(`blockquote`,gt,[N(`bdi`,null,F(z(t).notFound?.quote??`But if you don't change your direction, and if you keep looking, you may end up where you are heading.`),1)]),N(`div`,_t,[N(`a`,{class:`link`,href:z(Ne)(z(t).notFound?.link??z(n).link),"aria-label":z(t).notFound?.linkLabel??`go to home`},[N(`bdi`,null,F(z(t).notFound?.linkText??`Take me home`),1)],8,vt)])]))}},[[`__scopeId`,`data-v-aaca58ce`]]),bt={class:`VPDocAsideCarbonAds`},xt={__name:`VPDocAsideCarbonAds`,props:{carbonAds:{type:Object,required:!0}},setup(e){let t=()=>null;return(n,r)=>(c(),B(`div`,bt,[V(z(t),{"carbon-ads":e.carbonAds},null,8,[`carbon-ads`])]))}},St=[`href`,`title`],Ct=L({__name:`VPDocOutlineItem`,props:{headers:{type:Array,required:!0},root:{type:Boolean,required:!1}},setup(e){return(t,n)=>{let r=H(`VPDocOutlineItem`,!0);return c(),B(`ul`,{class:A([`VPDocOutlineItem`,e.root?`root`:`nested`])},[(c(!0),B(j,null,v(e.headers,({children:e,link:t,title:n})=>(c(),B(`li`,null,[N(`a`,{class:`outline-link`,href:t,title:n},[N(`bdi`,null,F(n),1)],8,St),e?.length?(c(),M(r,{key:0,headers:e},null,8,[`headers`])):E(``,!0)]))),256))],2)}}},[[`__scopeId`,`data-v-e0e8121f`]]),wt={class:`content`},Tt={"aria-level":`2`,class:`outline-title`,id:`doc-outline-aria-label`,role:`heading`},Et=L({__name:`VPDocAsideOutline`,setup(e){let{theme:t}=U(),n=u(`container`),r=u(`marker`),{headers:i,hasLocalNav:a}=K();return Ze(n,r),(e,o)=>(c(),B(`nav`,{"aria-labelledby":`doc-outline-aria-label`,class:A([`VPDocAsideOutline`,{"has-outline":z(a)}]),ref_key:`container`,ref:n},[N(`div`,wt,[N(`div`,{class:`outline-marker`,ref_key:`marker`,ref:r},null,512),N(`div`,Tt,F(z(qe)(z(t))),1),V(Ct,{headers:z(i),root:!0},null,8,[`headers`])])],2))}},[[`__scopeId`,`data-v-a66a529d`]]),Dt={class:`VPDocAside`},Ot=L({__name:`VPDocAside`,setup(e){let{theme:t}=U();return(e,n)=>(c(),B(`div`,Dt,[x(e.$slots,`aside-top`,{},void 0,!0),x(e.$slots,`aside-outline-before`,{},void 0,!0),V(Et),x(e.$slots,`aside-outline-after`,{},void 0,!0),n[0]||=N(`div`,{class:`spacer`},null,-1),x(e.$slots,`aside-ads-before`,{},void 0,!0),z(t).carbonAds?(c(),M(xt,{key:0,"carbon-ads":z(t).carbonAds},null,8,[`carbon-ads`])):E(``,!0),x(e.$slots,`aside-ads-after`,{},void 0,!0),x(e.$slots,`aside-bottom`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-117643ad`]]);function kt(){let{theme:e,page:t}=U();return P(()=>{let{text:n=`Edit this page`,pattern:r=``}=e.value.editLink||{},i;return i=typeof r==`function`?r(t.value):r.replace(/:path/g,t.value.filePath),{url:i,text:n}})}function At(){let{theme:t,page:n,frontmatter:r}=U();return P(()=>{let i=ze(He(Be(t.value.sidebar,n.value.relativePath)),t=>e(t.link)),a=i.findIndex(e=>w(n.value.relativePath,``,e.link,!1,!0)),o=t.value.docFooter?.prev===!1&&!r.value.prev||r.value.prev===!1,s=t.value.docFooter?.next===!1&&!r.value.next||r.value.next===!1;return{prev:o?void 0:{text:(typeof r.value.prev==`string`?r.value.prev:typeof r.value.prev==`object`?r.value.prev.text:void 0)??i[a-1]?.docFooterText??i[a-1]?.text,link:(typeof r.value.prev==`object`?r.value.prev.link:void 0)??i[a-1]?.link,target:(typeof r.value.prev==`object`?r.value.prev.target:void 0)??i[a-1]?.target,rel:(typeof r.value.prev==`object`?r.value.prev.rel:void 0)??i[a-1]?.rel},next:s?void 0:{text:(typeof r.value.next==`string`?r.value.next:typeof r.value.next==`object`?r.value.next.text:void 0)??i[a+1]?.docFooterText??i[a+1]?.text,link:(typeof r.value.next==`object`?r.value.next.link:void 0)??i[a+1]?.link,target:(typeof r.value.next==`object`?r.value.next.target:void 0)??i[a+1]?.target,rel:(typeof r.value.next==`object`?r.value.next.rel:void 0)??i[a+1]?.rel}}})}var jt={class:`VPLastUpdated`},Mt=[`datetime`],Nt=L({__name:`VPDocFooterLastUpdated`,setup(e){let{theme:t,page:n,lang:r}=U(),{language:i}=ee(),a=u(`timeRef`),o=P(()=>new Date(n.value.lastUpdated)),s=P(()=>o.value.toISOString()),l=D(``);return y(()=>{I(()=>{let e=t.value.lastUpdated?.formatOptions?.forceLocale?r.value:i.value;l.value=new Intl.DateTimeFormat(e,t.value.lastUpdated?.formatOptions??{dateStyle:`medium`,timeStyle:`medium`}).format(o.value),e&&r.value!==e?a.value?.setAttribute(`lang`,e):a.value?.removeAttribute(`lang`)})}),(e,n)=>(c(),B(`p`,jt,[N(`bdi`,null,F(z(t).lastUpdated?.text||`Last updated`)+`:`,1),N(`time`,{ref_key:`timeRef`,ref:a,dir:`auto`,datetime:s.value},F(l.value),9,Mt)]))}},[[`__scopeId`,`data-v-6043a0aa`]]),q=L({__name:`VPLink`,props:{tag:{type:String,required:!1},href:{type:String,required:!1},noIcon:{type:Boolean,required:!1},external:{type:Boolean,required:!1,default:void 0},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,r=P(()=>t.tag??(t.href?`a`:`span`)),i=P(()=>Le(t.href,t.target,t.external));return(t,a)=>(c(),M(n(r.value),{class:A([`VPLink`,{link:e.href,"vp-external-link-icon":i.value,"no-icon":e.noIcon}]),href:e.href?z(Re)(e.href):void 0,target:e.target??(i.value?`_blank`:void 0),rel:e.rel??(i.value?`noreferrer`:void 0)},{default:T(()=>[x(t.$slots,`default`,{},void 0,!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-e389e67b`]]),Pt={key:0,class:`VPDocFooter`},Ft={key:0,class:`edit-info`},It={key:0,class:`edit-link`},Lt={key:1,class:`last-updated`},Rt={key:1,class:`prev-next`,"aria-labelledby":`doc-footer-aria-label`},zt={class:`pager`},Bt=[`innerHTML`],Vt={class:`title`},Ht=[`innerHTML`],Ut={class:`pager`},Wt=[`innerHTML`],Gt={class:`title`},Kt=[`innerHTML`],qt=L({__name:`VPDocFooter`,setup(e){let{theme:t,page:n,frontmatter:r}=U(),i=kt(),a=At(),o=P(()=>t.value.editLink&&r.value.editLink!==!1),s=P(()=>n.value.lastUpdated),l=P(()=>o.value||s.value||a.value.prev||a.value.next);return(e,n)=>l.value?(c(),B(`footer`,Pt,[x(e.$slots,`doc-footer-before`,{},void 0,!0),o.value||s.value?(c(),B(`div`,Ft,[o.value?(c(),B(`div`,It,[V(q,{class:`edit-link-button`,href:z(i).url,"no-icon":!0},{default:T(()=>[n[0]||=N(`span`,{class:`vpi-square-pen edit-link-icon`},null,-1),O(` `+F(z(i).text),1)]),_:1},8,[`href`])])):E(``,!0),s.value?(c(),B(`div`,Lt,[V(Nt)])):E(``,!0)])):E(``,!0),z(a).prev?.link||z(a).next?.link?(c(),B(`nav`,Rt,[n[1]||=N(`span`,{class:`visually-hidden`,id:`doc-footer-aria-label`},`Pager`,-1),N(`div`,zt,[z(a).prev?.link?(c(),M(q,{key:0,class:`pager-link prev`,href:z(a).prev.link,target:z(a).prev.target,rel:z(a).prev.rel},{default:T(()=>[N(`span`,{class:`desc`,innerHTML:z(t).docFooter?.prev||`Previous page`},null,8,Bt),N(`span`,Vt,[N(`bdi`,{innerHTML:z(a).prev.text},null,8,Ht)])]),_:1},8,[`href`,`target`,`rel`])):E(``,!0)]),N(`div`,Ut,[z(a).next?.link?(c(),M(q,{key:0,class:`pager-link next`,href:z(a).next.link,target:z(a).next.target,rel:z(a).next.rel},{default:T(()=>[N(`span`,{class:`desc`,innerHTML:z(t).docFooter?.next||`Next page`},null,8,Wt),N(`span`,Gt,[N(`bdi`,{innerHTML:z(a).next.text},null,8,Kt)])]),_:1},8,[`href`,`target`,`rel`])):E(``,!0)])])):E(``,!0)])):E(``,!0)}},[[`__scopeId`,`data-v-d4be643d`]]),Jt={class:`container`},Yt={class:`aside-container`},Xt={class:`aside-content`},Zt={class:`content`},Qt={class:`content-container`},$t={class:`main`},en=L({__name:`VPDoc`,setup(e){let{theme:t,site:n}=U(),r=k(),{hasSidebar:i,hasAside:a,leftAside:o}=K(),s=P(()=>(re(n.value.base)?`/`+r.path.slice(de().length):r.path).replace(/[./]+/g,`_`).replace(/_html$/,``));return(e,n)=>{let r=H(`Content`);return c(),B(`div`,{class:A([`VPDoc`,{"has-sidebar":z(i),"has-aside":z(a)}])},[x(e.$slots,`doc-top`,{},void 0,!0),N(`div`,Jt,[z(a)?(c(),B(`div`,{key:0,class:A([`aside`,{"left-aside":z(o)}])},[n[0]||=N(`div`,{class:`aside-curtain`},null,-1),N(`div`,Yt,[N(`div`,Xt,[V(Ot,null,{"aside-top":T(()=>[x(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":T(()=>[x(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":T(()=>[x(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":T(()=>[x(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":T(()=>[x(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":T(()=>[x(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3})])])],2)):E(``,!0),N(`div`,Zt,[N(`div`,Qt,[x(e.$slots,`doc-before`,{},void 0,!0),N(`main`,$t,[V(r,{class:A([`vp-doc`,[s.value,z(t).externalLinkIcon&&`external-link-icon-enabled`]])},null,8,[`class`])]),V(qt,null,{"doc-footer-before":T(()=>[x(e.$slots,`doc-footer-before`,{},void 0,!0)]),_:3}),x(e.$slots,`doc-after`,{},void 0,!0)])])]),x(e.$slots,`doc-bottom`,{},void 0,!0)],2)}}},[[`__scopeId`,`data-v-7c5b4cbc`]]),tn={},nn={class:`VPHomeContent vp-doc container`};function rn(e,t){return c(),B(`div`,nn,[x(e.$slots,`default`,{},void 0,!0)])}var an=L(tn,[[`render`,rn],[`__scopeId`,`data-v-352af9d5`]]),on=[`src`,`alt`],sn=L(Object.assign({inheritAttrs:!1},{__name:`VPImage`,props:{image:{type:[String,Object],required:!0},alt:{type:String,required:!1}},setup(e){return(t,n)=>{let r=H(`VPImage`,!0);return e.image?(c(),B(j,{key:0},[typeof e.image==`string`||`src`in e.image?(c(),B(`img`,b({key:0,class:`VPImage`},typeof e.image==`string`?t.$attrs:{...e.image,...t.$attrs},{src:z(Ne)(typeof e.image==`string`?e.image:e.image.src),alt:e.alt??(typeof e.image==`string`?``:e.image.alt||``)}),null,16,on)):(c(),B(j,{key:1},[V(r,b({class:`dark`,image:e.image.dark,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`]),V(r,b({class:`light`,image:e.image.light,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`])],64))],64)):E(``,!0)}}}),[[`__scopeId`,`data-v-ee2305b6`]]),cn={class:`box`},ln={key:0,class:`icon`},un=[`innerHTML`],dn={class:`title`},fn=[`innerHTML`],pn={key:3,class:`details`},mn=[`innerHTML`],hn={key:4,class:`details`},gn=[`innerHTML`],_n={key:5,class:`link-text`},vn={class:`link-text-value`},yn=L({__name:`VPFeature`,props:{icon:{type:[String,Object],required:!1},title:{type:String,required:!0},details:{type:String,required:!1},link:{type:String,required:!1},linkText:{type:String,required:!1},rel:{type:String,required:!1},target:{type:String,required:!1}},setup(e){return(t,n)=>(c(),M(q,{class:`VPFeature`,href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?`a`:`div`},{default:T(()=>[N(`article`,cn,[typeof e.icon==`object`&&e.icon.wrap?(c(),B(`div`,ln,[V(sn,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])])):typeof e.icon==`object`?(c(),M(sn,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])):e.icon?(c(),B(`div`,{key:2,class:`icon`,innerHTML:e.icon},null,8,un)):E(``,!0),N(`h2`,dn,[N(`bdi`,{innerHTML:e.title},null,8,fn)]),Array.isArray(e.details)?(c(),B(`ul`,pn,[(c(!0),B(j,null,v(e.details,e=>(c(),B(`li`,{key:e},[N(`bdi`,{innerHTML:e},null,8,mn)]))),128))])):e.details?(c(),B(`p`,hn,[N(`bdi`,{innerHTML:e.details},null,8,gn)])):E(``,!0),e.linkText?(c(),B(`div`,_n,[N(`p`,vn,[N(`bdi`,null,F(e.linkText),1),n[0]||=O(),n[1]||=N(`span`,{class:`vpi-arrow-right link-text-icon`},null,-1)])])):E(``,!0)])]),_:1},8,[`href`,`rel`,`target`,`tag`]))}},[[`__scopeId`,`data-v-d3488d93`]]),bn={key:0,class:`VPFeatures`},xn={class:`container`},Sn={class:`items`},Cn=L({__name:`VPFeatures`,props:{features:{type:Array,required:!0}},setup(e){let t=e,n=P(()=>{let e=t.features.length;if(e){if(e===2)return`grid-2`;if(e===3)return`grid-3`;if(e%3==0)return`grid-6`;if(e>3)return`grid-4`}});return(t,r)=>e.features?(c(),B(`div`,bn,[N(`div`,xn,[N(`ul`,Sn,[(c(!0),B(j,null,v(e.features,e=>(c(),B(`li`,{key:e.title,class:A([`item`,[n.value]])},[V(yn,{icon:e.icon,title:e.title,details:e.details,link:e.link,"link-text":e.linkText,rel:e.rel,target:e.target},null,8,[`icon`,`title`,`details`,`link`,`link-text`,`rel`,`target`])],2))),128))])])])):E(``,!0)}},[[`__scopeId`,`data-v-aff0b625`]]),wn={__name:`VPHomeFeatures`,setup(e){let{frontmatter:t}=U();return(e,n)=>z(t).features?(c(),M(Cn,{key:0,class:`VPHomeFeatures`,features:z(t).features},null,8,[`features`])):E(``,!0)}},Tn=L({__name:`VPButton`,props:{tag:{type:String,required:!1},size:{type:String,required:!1,default:`medium`},theme:{type:String,required:!1,default:`brand`},text:{type:String,required:!1},href:{type:String,required:!1},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,r=P(()=>t.href&&g.test(t.href)),i=P(()=>t.tag||(t.href?`a`:`button`));return(a,o)=>(c(),M(n(i.value),{class:A([`VPButton no-icon`,[e.size,e.theme]]),href:e.href?z(Re)(e.href):void 0,target:t.target??(r.value?`_blank`:void 0),rel:t.rel??(r.value?`noreferrer`:void 0)},{default:T(()=>[x(a.$slots,`default`,{},()=>[O(F(e.text),1)],!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-b26d7e87`]]),En={class:`container`},Dn={class:`main`},On={class:`heading`},kn=[`innerHTML`],An=[`innerHTML`],jn={key:0,class:`tagline`},Mn=[`innerHTML`],Nn={key:0,class:`actions`},Pn={key:0,class:`image`},Fn={class:`image-container`},In=L({__name:`VPHero`,props:{name:{type:String,required:!1},text:{type:String,required:!1},tagline:{type:String,required:!1},image:{type:[String,Object],required:!1},actions:{type:Array,required:!1}},setup(e){let{heroImageSlotExists:t}=o(ot,{heroImageSlotExists:P(()=>!1)});return(n,r)=>(c(),B(`div`,{class:A([`VPHero`,{"has-image":e.image||z(t)}])},[N(`div`,En,[N(`div`,Dn,[x(n.$slots,`home-hero-info-before`,{},void 0,!0),x(n.$slots,`home-hero-info`,{},()=>[N(`h1`,On,[e.name?(c(),B(`span`,{key:0,dir:`auto`,innerHTML:e.name,class:`name clip`},null,8,kn)):E(``,!0),e.text?(c(),B(`span`,{key:1,dir:`auto`,innerHTML:e.text,class:`text`},null,8,An)):E(``,!0)]),e.tagline?(c(),B(`p`,jn,[N(`bdi`,{innerHTML:e.tagline},null,8,Mn)])):E(``,!0)],!0),x(n.$slots,`home-hero-info-after`,{},void 0,!0),e.actions?(c(),B(`div`,Nn,[x(n.$slots,`home-hero-actions-before-actions`,{},void 0,!0),(c(!0),B(j,null,v(e.actions,e=>(c(),B(`div`,{key:e.link,class:`action`},[V(Tn,{tag:`a`,size:`medium`,theme:e.theme,text:e.text,href:e.link,target:e.target,rel:e.rel},null,8,[`theme`,`text`,`href`,`target`,`rel`])]))),128))])):E(``,!0),x(n.$slots,`home-hero-actions-after`,{},void 0,!0)]),e.image||z(t)?(c(),B(`div`,Pn,[N(`div`,Fn,[r[0]||=N(`div`,{class:`image-bg`},null,-1),x(n.$slots,`home-hero-image`,{},()=>[e.image?(c(),M(sn,{key:0,class:`image-src`,image:e.image},null,8,[`image`])):E(``,!0)],!0)])])):E(``,!0)])],2))}},[[`__scopeId`,`data-v-a8344c8a`]]),Ln={__name:`VPHomeHero`,setup(e){let{frontmatter:t}=U();return(e,n)=>z(t).hero?(c(),M(In,{key:0,class:`VPHomeHero`,name:z(t).hero.name,text:z(t).hero.text,tagline:z(t).hero.tagline,image:z(t).hero.image,actions:z(t).hero.actions},{"home-hero-info-before":T(()=>[x(e.$slots,`home-hero-info-before`)]),"home-hero-info":T(()=>[x(e.$slots,`home-hero-info`)]),"home-hero-info-after":T(()=>[x(e.$slots,`home-hero-info-after`)]),"home-hero-actions-after":T(()=>[x(e.$slots,`home-hero-actions-after`)]),"home-hero-actions-before-actions":T(()=>[x(e.$slots,`home-hero-actions-before-actions`)]),"home-hero-image":T(()=>[x(e.$slots,`home-hero-image`)]),_:3},8,[`name`,`text`,`tagline`,`image`,`actions`])):E(``,!0)}},Rn=L({__name:`VPHome`,setup(e){let{frontmatter:t,theme:n}=U();return(e,r)=>{let i=H(`Content`);return c(),B(`div`,{class:A([`VPHome`,{"external-link-icon-enabled":z(n).externalLinkIcon}])},[x(e.$slots,`home-hero-before`,{},void 0,!0),V(Ln,null,{"home-hero-info-before":T(()=>[x(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":T(()=>[x(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":T(()=>[x(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":T(()=>[x(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":T(()=>[x(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":T(()=>[x(e.$slots,`home-hero-image`,{},void 0,!0)]),_:3}),x(e.$slots,`home-hero-after`,{},void 0,!0),x(e.$slots,`home-features-before`,{},void 0,!0),V(wn),x(e.$slots,`home-features-after`,{},void 0,!0),z(t).markdownStyles===!1?(c(),M(i,{key:1})):(c(),M(an,{key:0},{default:T(()=>[V(i)]),_:1}))],2)}}},[[`__scopeId`,`data-v-c6199a69`]]),zn={},Bn={class:`VPPage`};function Vn(e,t){let n=H(`Content`);return c(),B(`div`,Bn,[x(e.$slots,`page-top`),V(n),x(e.$slots,`page-bottom`)])}var Hn=L(zn,[[`render`,Vn]]),Un=L({__name:`VPContent`,setup(e){let{page:t,frontmatter:r}=U(),{isHome:i,hasSidebar:a}=K();function o(e){return typeof n(e)!=`string`}return(e,s)=>(c(),B(`div`,{class:A([`VPContent`,{"has-sidebar":z(a),"is-home":z(i)}]),id:`VPContent`},[z(t).isNotFound?x(e.$slots,`not-found`,{},()=>[V(yt)],!0,0):z(r).layout===`page`&&!o(`page`)?(c(),M(Hn,{key:1},{"page-top":T(()=>[x(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":T(()=>[x(e.$slots,`page-bottom`,{},void 0,!0)]),_:3})):z(r).layout===`home`&&!o(`home`)?(c(),M(Rn,{key:2},{"home-hero-before":T(()=>[x(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":T(()=>[x(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":T(()=>[x(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":T(()=>[x(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":T(()=>[x(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":T(()=>[x(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":T(()=>[x(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":T(()=>[x(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":T(()=>[x(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":T(()=>[x(e.$slots,`home-features-after`,{},void 0,!0)]),_:3})):(!z(r).layout||z(r).layout===`doc`)&&!o(`doc`)?(c(),M(en,{key:3},{"doc-top":T(()=>[x(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":T(()=>[x(e.$slots,`doc-bottom`,{},void 0,!0)]),"doc-footer-before":T(()=>[x(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":T(()=>[x(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":T(()=>[x(e.$slots,`doc-after`,{},void 0,!0)]),"aside-top":T(()=>[x(e.$slots,`aside-top`,{},void 0,!0)]),"aside-outline-before":T(()=>[x(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":T(()=>[x(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":T(()=>[x(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":T(()=>[x(e.$slots,`aside-ads-after`,{},void 0,!0)]),"aside-bottom":T(()=>[x(e.$slots,`aside-bottom`,{},void 0,!0)]),_:3})):(c(),M(n(z(r).layout||`doc`),{key:4}))],2))}},[[`__scopeId`,`data-v-9995aa1a`]]),Wn={class:`container`},Gn={key:0,class:`message`},Kn=[`innerHTML`],qn={key:1,class:`copyright`},Jn=[`innerHTML`],Yn=L({__name:`VPFooter`,setup(e){let{theme:t,frontmatter:n}=U(),{hasSidebar:r}=K();return(e,i)=>z(t).footer&&z(n).footer!==!1?(c(),B(`footer`,{key:0,class:A([`VPFooter`,{"has-sidebar":z(r)}])},[N(`div`,Wn,[z(t).footer.message?(c(),B(`p`,Gn,[N(`bdi`,{innerHTML:z(t).footer.message},null,8,Kn)])):E(``,!0),z(t).footer.copyright?(c(),B(`p`,qn,[N(`bdi`,{innerHTML:z(t).footer.copyright},null,8,Jn)])):E(``,!0)])],2)):E(``,!0)}},[[`__scopeId`,`data-v-f871aebe`]]),Xn=m&&(/iP(?:ad|hone|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1),Zn=new Set([` `,`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),J={capture:!0,passive:!1};function Qn(e){let t=e instanceof Element?e:null;for(;t&&t!==document.body;){let{overflowX:e,overflowY:n}=getComputedStyle(t);if((n===`auto`||n===`scroll`)&&t.scrollHeight>t.clientHeight||(e===`auto`||e===`scroll`)&&t.scrollWidth>t.clientWidth)return!0;t=t.parentElement}return!1}function Y(e){`touches`in e&&e.touches.length>1||Qn(e.target)||e.preventDefault()}function $n(e){if(e.metaKey||e.ctrlKey||e.altKey||!Zn.has(e.key))return;let t=e.target;t instanceof HTMLElement&&(t.isContentEditable||t.matches(`input, textarea, select`))||Y(e)}var er=0,tr=0,nr,rr;function ir(e){if(++er>1)return;let t=document.documentElement;e&&!getComputedStyle(t).scrollbarGutter.includes(`stable`)&&(rr=t.style.scrollbarGutter,t.style.scrollbarGutter=`stable`),nr=document.body.style.overflow,document.body.style.overflow=`hidden`,Xn&&document.addEventListener(`touchmove`,Y,J)}function ar(){--er>0||(Xn&&document.removeEventListener(`touchmove`,Y,J),document.body.style.overflow=nr??``,rr!==void 0&&(document.documentElement.style.scrollbarGutter=rr),nr=rr=void 0)}function or(){++tr>1||(document.addEventListener(`wheel`,Y,J),document.addEventListener(`touchmove`,Y,J),document.addEventListener(`keydown`,$n,J))}function sr(){--tr>0||(document.removeEventListener(`wheel`,Y,J),document.removeEventListener(`touchmove`,Y,J),document.removeEventListener(`keydown`,$n,J))}function cr(){let e=D(!1),t=!1;function n(){if(e.value)return;let n=window.innerWidth>document.documentElement.clientWidth;t=n&&!CSS.supports(`scrollbar-gutter`,`stable`),t?or():ir(n),e.value=!0}function r(){e.value&&=(t?sr():ar(),!1)}return me(r),P({get:()=>e.value,set:e=>e?n():r()})}var lr=[`aria-expanded`,`aria-controls`],ur={class:`menu-text`},dr=[`id`],fr={class:`header`},pr={class:`outline`},mr=L({__name:`VPLocalNavOutlineDropdown`,props:{headers:{type:Array,required:!0},navHeight:{type:Number,required:!0}},setup(e){let t=e,{theme:n}=U(),r=R(!1),a=R(0),o=u(`main`),s=u(`items`),l=d(),f=cr();function p(e){o.value?.contains(e.target)||(r.value=!1)}_(r,e=>{f.value=e,e?document.addEventListener(`click`,p):document.removeEventListener(`click`,p)}),i(`Escape`,()=>{r.value=!1}),_e(()=>{r.value=!1});function m(){r.value=!r.value,a.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function h(e){e.target.classList.contains(`outline-link`)&&(s.value&&(s.value.style.transition=`none`),Se(()=>{r.value=!1}))}function g(){r.value=!1,window.scrollTo({top:0,left:0,behavior:`smooth`})}return(t,i)=>(c(),B(`div`,{ref_key:`main`,ref:o,class:`VPLocalNavOutlineDropdown`,style:he({"--vp-vh":a.value+`px`}),"data-allow-mismatch":`style`},[e.headers.length>0?(c(),B(`button`,{key:0,type:`button`,"aria-expanded":r.value,"aria-controls":z(l),class:A({open:r.value}),onClick:m},[N(`span`,ur,F(z(qe)(z(n))),1),i[0]||=N(`span`,{class:`vpi-chevron-right icon`,"aria-hidden":`true`},null,-1)],10,lr)):(c(),B(`button`,{key:1,type:`button`,onClick:g},F(z(n).returnToTopLabel||`Return to top`),1)),V(Oe,{name:`flyout`},{default:T(()=>[r.value?(c(),B(`div`,{key:0,ref_key:`items`,ref:s,id:z(l),class:`items`,onClick:h},[N(`div`,fr,[N(`a`,{class:`top-link`,href:`#`,onClick:g},F(z(n).returnToTopLabel||`Return to top`),1)]),N(`div`,pr,[V(Ct,{headers:e.headers},null,8,[`headers`])])],8,dr)):E(``,!0)]),_:1})],4))}},[[`__scopeId`,`data-v-b8450a51`]]),hr={class:`container`},gr=[`aria-expanded`],_r={class:`menu-text`},vr=L({__name:`VPLocalNav`,props:{open:{type:Boolean,required:!0}},emits:[`open-menu`],setup(e){let{theme:t}=U(),{isHome:n,hasSidebar:r,headers:i,hasLocalNav:a}=K(),{y:o}=f(),s=R(0);y(()=>{let e=document.createElement(`div`);e.style.cssText=`position: absolute; visibility: hidden; height: var(--vp-nav-height)`,document.body.appendChild(e),s.value=e.offsetHeight,e.remove()});let l=P(()=>o.value>=s.value);return(o,u)=>!z(n)&&(z(a)||z(r)||l.value)?(c(),B(`div`,{key:0,class:A([`VPLocalNav`,{"has-sidebar":z(r),empty:!z(a),fixed:!z(a)&&!z(r)}])},[N(`div`,hr,[z(r)?(c(),B(`button`,{key:0,type:`button`,class:`menu`,"aria-expanded":e.open,"aria-controls":`VPSidebarNav`,onClick:u[0]||=e=>o.$emit(`open-menu`)},[u[1]||=N(`span`,{class:`vpi-text-align-start menu-icon`,"aria-hidden":`true`},null,-1),N(`span`,_r,F(z(t).sidebarMenuLabel||`Menu`),1)],8,gr)):E(``,!0),V(mr,{headers:z(i),navHeight:s.value},null,8,[`headers`,`navHeight`])])],2)):E(``,!0)}},[[`__scopeId`,`data-v-62839282`]]),yr=R(!1),br=D(null);function xr(){yr.value=!0}function Sr(){yr.value=!1}function Cr(){yr.value?Sr():xr()}var wr=!1;function Tr(){if(m&&!wr){wr=!0;let e=ye(`(min-width: 48rem)`);l(e,Sr);let t=k();_(()=>t.path,Sr)}return{isScreenOpen:yr,screenTriggerEl:br,openScreen:xr,closeScreen:Sr,toggleScreen:Cr}}function Er(){let{site:e}=U();return P(()=>!!e.value.appearance&&e.value.appearance!==`force-dark`&&e.value.appearance!==`force-auto`)}function Dr(e){let t=k(),n=P(()=>{let{link:n}=fe(e);return typeof n==`function`?n(t.data):n});return{href:n,isActiveLink:P(()=>{let{activeMatch:r}=fe(e);return w(t.data.relativePath,t.hash,r||n.value,!!r)}),isCurrentLink:P(()=>w(t.data.relativePath,t.hash,n.value))}}var Or=Symbol(`nav`),kr=Symbol(`nav-screen`),Ar=[`translations`,`appearance`,`socialLinks`],jr={visibleItemCount:1/0,translations:!0,appearance:!0,socialLinks:!0};function Mr(e){let{itemWidths:t,available:n,extraWidth:r}=e,i=t.reduce((e,t)=>e+t,0);if(i+((e.translations??0)+(e.appearance??0)+(e.socialLinks??0))<=n)return jr;let a=n-r;if(i>a){let n=0,r=0;for(let e of t){if(n+e>a)break;n+=e,r++}return{visibleItemCount:r,translations:e.translations==null,appearance:e.appearance==null,socialLinks:e.socialLinks==null}}let o={...jr},s=i,c=!1;for(let t of Ar){let n=e[t];n!=null&&(c||s+n>a?(c=!0,o[t]=!1):s+=n)}return o}var Nr=24,Pr=48,Fr=Symbol(`nav-overflow`);function Ir(){return o(Fr,null)}function Lr(e){let t=je({...jr}),n=new Map,r=new Map,i=null,a=null,o=null,s=Pr,c=null,l=new Set,u=!1;function d(e){m&&e instanceof Element&&!l.has(e)&&(l.add(e),(c??=new ResizeObserver(f)).observe(e))}function f(){m&&!u&&(u=!0,requestAnimationFrame(()=>{u=!1,ee()}))}let h={state:t,hasCollapsed:()=>t.visibleItemCount!==1/0||!t.translations||!t.appearance||!t.socialLinks,setContainerEl(e){i=e,d(e),f()},setMenuEl(e){a=e,d(e),f()},setExtraEl(e){o=e,d(e),f()},setItemEl(e,t){t?n.set(e,t):n.delete(e),d(t),f()},setClusterEl(e,t){t?r.set(e,t):r.delete(e),d(t),f()}};if(p(Fr,h),!m)return h;let g=ye(`(min-width: 48rem)`);function v(e){return Math.max(e.offsetWidth,e.scrollWidth)}function ee(){if(!g.value)return y(jr);if(!i)return;o&&o.offsetWidth>0&&(s=o.offsetWidth);let e=0;for(let t of Array.from(i.children)){if(!(t instanceof HTMLElement)||t===a||t===o)continue;let n=!1;for(let e of r.values())if(e===t){n=!0;break}n||(e+=t.offsetWidth)}let t=[];for(let e=0;e<n.size;e++){let r=n.get(e);if(!r)return;t.push(v(r))}let c=e=>{let t=r.get(e);return t?v(t):null};y(Mr({itemWidths:t,translations:c(`translations`),appearance:c(`appearance`),socialLinks:c(`socialLinks`),available:i.clientWidth-e-Nr,extraWidth:s}))}function y(e){t.visibleItemCount!==e.visibleItemCount&&(t.visibleItemCount=e.visibleItemCount);for(let n of Ar)t[n]!==e[n]&&(t[n]=e[n])}return _(g,f),_(()=>fe(e.itemsKey),f),document.fonts?.ready&&document.fonts.ready.then(f).catch(()=>{}),me(()=>{c?.disconnect(),c=null,l.clear()}),h}var Rr={},zr={class:`VPSwitch`,type:`button`,role:`switch`},Br={class:`check`},Vr={key:0,class:`icon`};function Hr(e,t){return c(),B(`button`,zr,[N(`span`,Br,[e.$slots.default?(c(),B(`span`,Vr,[x(e.$slots,`default`,{},void 0,!0)])):E(``,!0)])])}var Ur=L(Rr,[[`render`,Hr],[`__scopeId`,`data-v-05c53074`]]),Wr=L({__name:`VPSwitchAppearance`,setup(e){let{isDark:t,theme:n}=U(),r=o(`toggle-appearance`,()=>{t.value=!t.value}),i=R(``);return h(()=>{i.value=t.value?n.value.lightModeSwitchTitle||`Switch to light theme`:n.value.darkModeSwitchTitle||`Switch to dark theme`}),(e,a)=>(c(),M(Ur,{title:i.value,class:`VPSwitchAppearance`,"aria-label":z(n).darkModeSwitchLabel||`Appearance`,"aria-checked":z(t),onClick:z(r)},{default:T(()=>[...a[0]||=[N(`span`,{class:`vpi-sun sun`,"aria-hidden":`true`},null,-1),N(`span`,{class:`vpi-moon moon`,"aria-hidden":`true`},null,-1)]]),_:1},8,[`title`,`aria-label`,`aria-checked`,`onClick`]))}},[[`__scopeId`,`data-v-b1dd21f5`]]),Gr=[`id`],Kr=L({__name:`VPNavAppearance`,props:{row:{type:Boolean,required:!1},screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=U(),r=Er(),i=t.row?null:Ir(),a=P(()=>!!i&&!i.state.appearance),o=d();return(t,s)=>z(r)?(c(),B(`div`,{key:0,class:A([`VPNavAppearance`,[e.row?e.screen?`VPNavScreenAppearance`:`menu-appearance`:`VPNavBarAppearance`,{collapsed:a.value}]]),ref:e=>z(i)?.setClusterEl(`appearance`,e)},[e.row?(c(),B(`p`,{key:0,id:z(o),class:`text`},F(z(n).darkModeSwitchLabel||`Appearance`),9,Gr)):E(``,!0),V(Wr,{"aria-labelledby":e.row?z(o):void 0},null,8,[`aria-labelledby`])],2)):E(``,!0)}},[[`__scopeId`,`data-v-4226adf4`]]),qr=R(),Jr=!1,Yr=0;function Xr(e){let t=R(!1);if(m){!Jr&&Zr(),Yr++;let n=_(qr,n=>{n===e.el.value||e.el.value?.contains(n)?(t.value=!0,e.onFocus?.()):(t.value=!1,e.onBlur?.())});te(()=>{n(),Yr--,Yr||Qr()})}return Ee(t)}function Zr(){document.addEventListener(`focusin`,$r),Jr=!0,qr.value=document.activeElement}function Qr(){document.removeEventListener(`focusin`,$r),Jr=!1}function $r(){qr.value=document.activeElement}var ei={class:`VPMenuLink`},ti=[`innerHTML`],X=L(Object.assign({inheritAttrs:!1},{__name:`VPMenuLink`,props:{item:{type:null,required:!0},rel:{type:String,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=Dr(()=>t.item),a=o(kr,!1),s=o(Or,null);function l(){a&&s?.closeScreen()}return(o,s)=>(c(),B(`li`,ei,[V(q,b(o.$attrs,{class:{active:z(r),VPNavScreenMenuGroupLink:z(a)},"aria-current":z(i)?`page`:void 0,href:z(n),target:e.item.target,rel:t.rel??e.item.rel,"no-icon":e.item.noIcon,onClick:l}),{default:T(()=>[N(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,ti)]),_:1},16,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`])]))}}),[[`__scopeId`,`data-v-04e469d3`]]),ni={key:0,class:`title`},ri=L({__name:`VPMenuGroup`,props:{text:{type:String,required:!1},items:{type:Array,required:!0}},setup(e){let t=e,r=o(kr,!1),i=P(()=>t.items.some(e=>!(`link`in e)&&!(`component`in e)));return(t,a)=>{let o=H(`VPMenuGroup`,!0);return c(),B(`li`,{class:A([`VPMenuGroup`,{VPNavScreenMenuGroupSection:z(r)}])},[e.text?(c(),B(`p`,ni,F(e.text),1)):E(``,!0),N(`ul`,{class:A({"sub-groups":i.value})},[(c(!0),B(j,null,v(e.items,e=>(c(),B(j,{key:JSON.stringify(e)},[`link`in e?(c(),M(X,{key:0,item:e},null,8,[`item`])):`component`in e?(c(),M(n(e.component),b({key:1,ref_for:!0},e.props,{"screen-menu":z(r)||void 0,menu:!z(r)||void 0}),null,16,[`screen-menu`,`menu`])):(c(),M(o,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],2)],2)}}},[[`__scopeId`,`data-v-6e3b89b3`]]),ii={class:`VPMenu`},ai={key:0,class:`items`},oi=L({__name:`VPMenu`,props:{items:{type:Array,required:!1}},setup(e){return(t,r)=>(c(),B(`div`,ii,[e.items?(c(),B(`ul`,ai,[(c(!0),B(j,null,v(e.items,e=>(c(),B(j,{key:JSON.stringify(e)},[`link`in e?(c(),M(X,{key:0,item:e},null,8,[`item`])):`component`in e?(c(),M(n(e.component),b({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(c(),M(ri,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):E(``,!0),x(t.$slots,`default`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-a835e0c5`]]),si=[`aria-expanded`,`aria-controls`,`aria-label`],ci={key:0,class:`text`},li=[`innerHTML`],ui={key:1,class:`vpi-ellipsis icon`,"aria-hidden":`true`},di=[`id`],fi=L({__name:`VPFlyout`,props:{icon:{type:String,required:!1},button:{type:String,required:!1},label:{type:String,required:!1},items:{type:Array,required:!1}},setup(e){let t=R(!1),n=u(`el`),r=u(`buttonEl`),a=u(`menuEl`),o=d();Xr({el:n,onBlur:h});let s=k();_(()=>s.path,h);let l=!1;function f(e){e.pointerType===`mouse`&&(t.value||(t.value=!0,l=!0))}function p(e){if(e.pointerType!==`mouse`)return;let t=e.relatedTarget;t&&(r.value?.contains(t)||a.value?.contains(t))||h()}function m(){t.value&&l?l=!1:(l=!1,t.value=!t.value)}function h(){t.value=!1,l=!1}return i(`Escape`,()=>{if(!t.value)return;let e=n.value?.contains(document.activeElement);h(),e&&n.value?.querySelector(`button`)?.focus()}),xe(`pointerdown`,e=>{t.value&&n.value&&!n.value.contains(e.target)&&h()}),(i,s)=>(c(),B(`div`,{class:`VPFlyout`,ref_key:`el`,ref:n},[N(`button`,{ref_key:`buttonEl`,ref:r,type:`button`,class:`button`,"aria-expanded":t.value,"aria-controls":z(o),"aria-label":e.label,onPointerenter:f,onPointerleave:p,onClick:m},[e.button||e.icon?(c(),B(`span`,ci,[e.icon?(c(),B(`span`,{key:0,class:A([e.icon,`option-icon`]),"aria-hidden":`true`},null,2)):E(``,!0),e.button?(c(),B(`span`,{key:1,dir:`auto`,innerHTML:e.button},null,8,li)):E(``,!0),s[0]||=N(`span`,{class:`vpi-chevron-down text-icon`,"aria-hidden":`true`},null,-1)])):(c(),B(`span`,ui))],40,si),N(`div`,{ref_key:`menuEl`,ref:a,class:`menu`,id:z(o),onPointerleave:p},[V(oi,{items:e.items},{default:T(()=>[x(i.$slots,`default`,{},void 0,!0)]),_:3},8,[`items`])],40,di)],512))}},[[`__scopeId`,`data-v-984cdb41`]]),pi=[`aria-expanded`,`aria-controls`],mi=[`id`],hi={key:1,class:`VPNavTranslations group translations`},gi={class:`title`},_i={class:`title`},vi={class:`items`},yi=L({__name:`VPNavTranslations`,props:{screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=U(),{localeLinks:r,currentLang:i}=ut({linkToCorrespondingPage:!0}),a=P(()=>!!(r.value.length&&i.value.label)),o=t.screen||t.menu?null:Ir(),s=P(()=>!!o&&!o.state.translations),l=R(!1),u=d();function f(){l.value=!l.value}let p=e=>({lang:e.lang,hreflang:e.lang,rel:`alternate`,dir:e.dir,"data-allow-mismatch":`attribute`});return(t,d)=>e.screen&&a.value?(c(),B(`div`,{key:0,class:A([`VPNavTranslations VPNavScreenTranslations`,{open:l.value}])},[N(`button`,{type:`button`,class:`title`,"aria-expanded":l.value,"aria-controls":z(u),onClick:f},[d[0]||=N(`span`,{class:`vpi-languages icon lang`,"aria-hidden":`true`},null,-1),O(` `+F(z(i).label)+` `,1),d[1]||=N(`span`,{class:`vpi-chevron-down icon chevron`,"aria-hidden":`true`},null,-1)],8,pi),C(N(`ul`,{id:z(u),class:`list`},[(c(!0),B(j,null,v(z(r),e=>(c(),B(`li`,{key:e.link,class:`item`},[V(q,b({class:`link`,href:e.link,external:!1},{ref_for:!0},p(e)),{default:T(()=>[O(F(e.text),1)]),_:2},1040,[`href`])]))),128))],8,mi),[[pe,l.value]])],2)):e.menu&&a.value?(c(),B(`div`,hi,[N(`p`,gi,F(z(i).label),1),N(`ul`,null,[(c(!0),B(j,null,v(z(r),e=>(c(),M(X,b({key:e.link,item:e,external:!1},{ref_for:!0},p(e)),null,16,[`item`]))),128))])])):!e.menu&&a.value?(c(),M(fi,{key:2,class:A([`VPNavTranslations VPNavBarTranslations`,{collapsed:s.value}]),icon:`vpi-languages`,label:z(n).langMenuLabel||`Change language`,ref:e=>z(o)?.setClusterEl(`translations`,e?.$el??null)},{default:T(()=>[N(`p`,_i,F(z(i).label),1),N(`ul`,vi,[(c(!0),B(j,null,v(z(r),e=>(c(),M(X,b({key:e.link,item:e,external:!1},{ref_for:!0},p(e)),null,16,[`item`]))),128))])]),_:1},8,[`class`,`label`])):E(``,!0)}},[[`__scopeId`,`data-v-4e40c20b`]]),bi=[`innerHTML`],xi=L({__name:`VPIcon`,props:{icon:{type:[String,Object],required:!0}},setup(e){let t=e,n=u(`el`),r=De(()=>t.icon,n);return(t,i)=>typeof e.icon==`object`?(c(),B(`span`,{key:0,class:`VPIcon`,innerHTML:e.icon.svg},null,8,bi)):(c(),B(`span`,{key:1,ref_key:`el`,ref:n,class:A(z(r))},null,2))}},[[`__scopeId`,`data-v-ac9da605`]]),Si=[`href`,`aria-label`,`target`,`rel`],Ci=L({__name:`VPSocialLink`,props:{icon:{type:[String,Object],required:!0},link:{type:String,required:!0},ariaLabel:{type:String,required:!1},target:{type:String,required:!1},me:{type:Boolean,required:!0}},setup(e){let t=e,n=P(()=>typeof t.icon==`string`&&!t.icon.includes(`:`)?`simple-icons:${t.icon}`:t.icon);return(t,r)=>(c(),B(`a`,{class:`VPSocialLink no-icon`,href:e.link,"aria-label":e.ariaLabel??(typeof e.icon==`string`?e.icon:``),target:e.target??(z(le)(e.link)?`_blank`:void 0),rel:e.me?`me noopener`:`noopener`},[V(xi,{icon:n.value},null,8,[`icon`])],8,Si))}},[[`__scopeId`,`data-v-75f3ae3a`]]),wi={class:`VPSocialLinks`},Ti=L({__name:`VPSocialLinks`,props:{links:{type:Array,required:!0},me:{type:Boolean,required:!1,default:!0}},setup(e){return(t,n)=>(c(),B(`ul`,wi,[(c(!0),B(j,null,v(e.links,({link:t,icon:n,ariaLabel:r,target:i})=>(c(),B(`li`,{key:t},[V(Ci,{icon:n,link:t,ariaLabel:r,target:i,me:e.me},null,8,[`icon`,`link`,`ariaLabel`,`target`,`me`])]))),128))]))}},[[`__scopeId`,`data-v-bf5b9ad4`]]),Ei={key:0,class:`group overflow-items`},Di={key:2,class:`group`},Oi={key:3,class:`group`},ki={class:`item social-links`},Ai=L({__name:`VPNavBarExtra`,setup(e){let{theme:t}=U(),{localeLinks:r,currentLang:i}=ut({linkToCorrespondingPage:!0}),a=Er(),o=Ir(),s=P(()=>{let e=o?.state.visibleItemCount??1/0;return e===1/0||!t.value.nav?[]:t.value.nav.slice(e)}),l=P(()=>!!(r.value.length&&i.value.label)&&!(o?.state.translations??!0)),u=P(()=>a.value&&!(o?.state.appearance??!0)),d=P(()=>!!t.value.socialLinks&&!(o?.state.socialLinks??!0)),f=P(()=>s.value.length>0||l.value||u.value||d.value);return(e,r)=>f.value?(c(),M(fi,{key:0,class:`VPNavBarExtra`,label:z(t).extraMenuLabel||`More options`,ref:e=>z(o)?.setExtraEl(e?.$el??null)},{default:T(()=>[s.value.length?(c(),B(`ul`,Ei,[(c(!0),B(j,null,v(s.value,e=>(c(),B(j,{key:JSON.stringify(e)},[`link`in e?(c(),M(X,{key:0,item:e},null,8,[`item`])):`component`in e?(c(),M(n(e.component),b({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(c(),M(ri,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):E(``,!0),l.value?(c(),M(yi,{key:1,menu:``})):E(``,!0),u.value?(c(),B(`div`,Di,[V(Kr,{row:``})])):E(``,!0),d.value?(c(),B(`div`,Oi,[N(`div`,ki,[V(Ti,{class:`social-links-list`,links:z(t).socialLinks},null,8,[`links`])])])):E(``,!0)]),_:1},8,[`label`])):E(``,!0)}},[[`__scopeId`,`data-v-4a7801ba`]]),ji=[`aria-label`,`aria-expanded`],Mi=L({__name:`VPNavBarHamburger`,props:{active:{type:Boolean,required:!0}},emits:[`click`],setup(e){let{theme:t}=U(),n=u(`el`),{screenTriggerEl:r}=Tr();return I(()=>{r.value=n.value}),(r,i)=>(c(),B(`button`,{ref_key:`el`,ref:n,type:`button`,class:A([`VPNavBarHamburger`,{active:e.active}]),"aria-label":z(t).mobileMenuLabel||`Menu`,"aria-expanded":e.active,onClick:i[0]||=e=>r.$emit(`click`)},[...i[1]||=[N(`span`,{class:`container`,"aria-hidden":`true`},[N(`span`,{class:`top`}),N(`span`,{class:`middle`}),N(`span`,{class:`bottom`})],-1)]],10,ji))}},[[`__scopeId`,`data-v-53edb318`]]);function Ni(e){let t=e.mode??`auto`,n=Pi(e),r=e.askAi,i=!!(r&&typeof r==`object`&&r.sidePanel);switch(t){case`sidePanel`:return{mode:t,showKeywordSearch:!1,useSidePanel:!0};case`hybrid`:return n||console.error(`[vitepress] mode: "hybrid" requires keyword search credentials (appId, apiKey, indexName).`),{mode:t,showKeywordSearch:n,useSidePanel:!0};case`modal`:return{mode:t,showKeywordSearch:n,useSidePanel:!1};default:return{mode:`auto`,showKeywordSearch:n,useSidePanel:i}}}function Pi(e){return!!(e.appId&&e.apiKey&&e.indexName)}function Fi(e,t){return[...(Array.isArray(e)?e:e?[e]:[]).map(e=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&!e.startsWith(`lang:`)):e).filter(e=>typeof e==`string`?!e.startsWith(`lang:`):Array.isArray(e)&&e.length>0),`lang:${t}`]}function Ii(e,t,n){let r=typeof e==`string`,i=!r&&e.searchParameters?{...e.searchParameters}:void 0,a=!r&&e.agentStudio===!0,o=Fi(i?.facetFilters??t.searchParameters?.facetFilters,n),s=a?i:{...i,facetFilters:o.length?o:void 0},c={...r?{}:e,indexName:r?t.indexName:e.indexName,apiKey:r?t.apiKey:e.apiKey,appId:r?t.appId:e.appId,assistantId:r?e:e.assistantId};return s&&Object.values(s).some(e=>e!=null)&&(c.searchParameters=s),c}function Li(e,t,n){e=Ri(e,e.locales?.[t]||{});let r=Fi(e.searchParameters?.facetFilters,n),i=e.askAi?Ii(e.askAi,e,n):void 0;return{...e,searchParameters:{...e.searchParameters,facetFilters:r},askAi:i}}function Ri(e,t){let n={...e};for(let e in t){let r=t[e];r!==void 0&&(n[e]=e===`searchParameters`?r:ue(r)&&ue(n[e])?Ri(n[e],r):r)}return delete n.locales,n}function zi(e,t=(e,t)=>JSON.stringify(e)===JSON.stringify(t)){return P(n=>{let r=e();return n===void 0||!t(r,n)?r:n})}var Bi={},Vi={type:`button`,class:`VPNavBarAskAiButton`};function Hi(e,t){return c(),B(`button`,Vi,[...t[0]||=[N(`span`,{class:`vpi-sparkles`,"aria-hidden":`true`},null,-1)]])}var Ui=L(Bi,[[`render`,Hi],[`__scopeId`,`data-v-6679af46`]]),Wi={type:`button`,class:`VPNavBarSearchButton`},Gi={class:`text`},Ki=L({__name:`VPNavBarSearchButton`,props:{text:{type:String,required:!0}},setup(e){return(t,n)=>(c(),B(`button`,Wi,[n[0]||=N(`span`,{class:`vpi-search`,"aria-hidden":`true`},null,-1),N(`span`,Gi,F(e.text),1),n[1]||=N(`span`,{class:`keys`,"aria-hidden":`true`},[N(`kbd`,{class:`key-mod`}),N(`kbd`,{class:`key-k`})],-1)]))}},[[`__scopeId`,`data-v-ad8163be`]]);Te();var qi={class:`VPNavBarSearch`},Ji=L({__name:`VPNavBarSearch`,setup(e){let t=ae(()=>Ae(()=>import(`./VPLocalSearchBox.-oxbwoch.js`),__vite__mapDeps([0,1,2,3]))),n=()=>null,{theme:r,localeIndex:a,lang:o}=U(),s=`local`,l=zi(()=>Li(r.value.search?.options||{},a.value,o.value)),u=P(()=>Ni(l.value)),d=P(()=>{if(!u.value.useSidePanel)return null;let e=l.value.askAi;return!e||typeof e==`string`||!e.sidePanel?null:e.sidePanel===!0?{}:e.sidePanel}),f=P(()=>d.value?.keyboardShortcuts?.[`Ctrl/Cmd+I`]!==!1),p=R(null),m=0,h=R(!1),g=R(!1);y(()=>{});function _(e){h.value||=!0,p.value={target:e,nonce:++m}}let v=R(!1);i(`k`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),v.value=!0)}),i(`/`,e=>{ee(e)||(e.preventDefault(),v.value=!0)});function ee(e){let t=e.target,n=t.tagName;return t.isContentEditable||n===`INPUT`||n===`SELECT`||n===`TEXTAREA`}return(e,r)=>(c(),B(`div`,qi,[z(s)===`algolia`?(c(),B(j,{key:0},[u.value.showKeywordSearch?(c(),M(Ki,{key:0,text:z(l).translations?.button?.buttonText||`Search`,"aria-label":z(l).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[0]||=e=>_(`search`)},null,8,[`text`,`aria-label`])):E(``,!0),d.value?(c(),M(Ui,{key:1,"aria-label":d.value.button?.translations?.buttonAriaLabel||`Ask AI`,"aria-keyshortcuts":f.value?`control+i meta+i`:void 0,onClick:r[1]||=e=>g.value?_(`toggleAskAi`):_(`askAi`)},null,8,[`aria-label`,`aria-keyshortcuts`])):E(``,!0),h.value?(c(),M(z(n),{key:2,"algolia-options":z(l),"open-request":p.value,onVnodeBeforeMount:r[2]||=e=>g.value=!0},null,8,[`algolia-options`,`open-request`])):E(``,!0)],64)):z(s)===`local`?(c(),B(j,{key:1},[V(Ki,{text:z(l).translations?.button?.buttonText||`Search`,"aria-label":z(l).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[3]||=e=>v.value=!0},null,8,[`text`,`aria-label`]),v.value?(c(),M(z(t),{key:0,onClose:r[4]||=e=>v.value=!1})):E(``,!0)],64)):E(``,!0)]))}},[[`__scopeId`,`data-v-7ded96c1`]]),Yi=[`href`,`rel`,`target`,`title`],Xi=[`innerHTML`],Zi={key:2},Qi=L({__name:`VPNavBarTitle`,setup(e){let{site:t,theme:n}=U(),{hasSidebar:r}=K(),{currentLang:i}=ut(),a=P(()=>typeof n.value.logoLink==`string`?n.value.logoLink:n.value.logoLink?.link),o=P(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.rel),s=P(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.target),l=P(()=>{if(n.value.siteTitle!==!1)return(n.value.siteTitle??t.value.title).replace(/<[^>]+>/g,``).trim()||void 0});return(e,u)=>(c(),B(`div`,{class:A([`VPNavBarTitle`,{"has-sidebar":z(r)}])},[N(`a`,{class:`title`,href:a.value??z(Re)(z(i).link),rel:o.value,target:s.value,title:l.value},[x(e.$slots,`nav-bar-title-before`,{},void 0,!0),z(n).logo?(c(),M(sn,{key:0,class:`logo`,image:z(n).logo},null,8,[`image`])):E(``,!0),z(n).siteTitle?(c(),B(`span`,{key:1,dir:`auto`,innerHTML:z(n).siteTitle},null,8,Xi)):z(n).siteTitle===void 0?(c(),B(`span`,Zi,F(z(t).title),1)):E(``,!0),x(e.$slots,`nav-bar-title-after`,{},void 0,!0)],8,Yi)],2))}},[[`__scopeId`,`data-v-0efe74db`]]),$i=[`aria-expanded`,`aria-controls`],ea=[`innerHTML`],ta=[`id`],na={key:1},ra=L({__name:`VPNavMenuGroup`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,r=k(),i=P(()=>t.item.activeMatch?w(r.data.relativePath,r.hash,t.item.activeMatch,!0):a(t.item));function a(e){if(`component`in e)return!1;if(`link`in e){let t=typeof e.link==`function`?e.link(r.data):e.link;return w(r.data.relativePath,r.hash,e.activeMatch||t,!!e.activeMatch)}return e.items.some(a)}let o=R(!1),s=d();function l(){o.value=!o.value}return(t,r)=>e.menu?(c(),M(ri,{key:0,class:`VPNavMenuGroup`,text:e.item.text,items:e.item.items},null,8,[`text`,`items`])):e.screen?(c(),B(`div`,{key:2,class:A([`VPNavMenuGroup VPNavScreenMenuGroup`,{open:o.value,active:i.value}])},[N(`button`,{type:`button`,class:`button`,"aria-expanded":o.value,"aria-controls":z(s),onClick:l},[N(`span`,{class:`button-text`,dir:`auto`,innerHTML:e.item.text},null,8,ea),r[0]||=N(`span`,{class:`vpi-plus button-icon`,"aria-hidden":`true`},null,-1)],8,$i),C(N(`ul`,{id:z(s),class:`items`},[(c(!0),B(j,null,v(e.item.items,e=>(c(),B(j,{key:JSON.stringify(e)},[`link`in e?(c(),M(X,{key:0,item:e},null,8,[`item`])):`component`in e?(c(),B(`li`,na,[(c(),M(n(e.component),b({ref_for:!0},e.props,{"screen-menu":``}),null,16))])):(c(),M(ri,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],8,ta),[[pe,o.value]])],2)):(c(),M(fi,{key:1,class:A({VPNavMenuGroup:!0,VPNavBarMenuGroup:!0,active:i.value}),button:e.item.text,items:e.item.items},null,8,[`class`,`button`,`items`]))}},[[`__scopeId`,`data-v-e727a4d8`]]),ia=[`innerHTML`],aa=L({__name:`VPNavMenuLink`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=Dr(()=>t.item),a=o(Or,null);function s(){t.screen&&a?.closeScreen()}return(t,a)=>(c(),M(q,{class:A([`VPNavMenuLink`,{VPNavBarMenuLink:!e.screen,VPNavScreenMenuLink:e.screen,active:z(r)}]),"aria-current":z(i)?`page`:void 0,href:z(n),target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:s},{default:T(()=>[N(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,ia)]),_:1},8,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`]))}},[[`__scopeId`,`data-v-c931f168`]]),oa=[`aria-label`],sa={class:`list`},ca=L({__name:`VPNavMenu`,props:{screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:r}=U(),i=t.screen?null:Ir();function a(e){return!i||e<i.state.visibleItemCount}return(t,o)=>z(r).nav?(c(),B(`nav`,{key:0,"aria-label":z(r).navMenuLabel||`Main Navigation`,class:A([`VPNavMenu`,e.screen?`VPNavScreenMenu`:`VPNavBarMenu`]),ref:e=>z(i)?.setMenuEl(e)},[N(`ul`,sa,[(c(!0),B(j,null,v(z(r).nav,(t,r)=>(c(),B(`li`,{key:JSON.stringify(t),class:A({collapsed:!a(r)}),ref_for:!0,ref:e=>z(i)?.setItemEl(r,e)},[`link`in t?(c(),M(aa,{key:0,item:t,screen:e.screen},null,8,[`item`,`screen`])):`component`in t?(c(),M(n(t.component),b({key:1,ref_for:!0},t.props,{"screen-menu":e.screen||void 0}),null,16,[`screen-menu`])):(c(),M(ra,{key:2,item:t,screen:e.screen},null,8,[`item`,`screen`]))],2))),128))])],10,oa)):E(``,!0)}},[[`__scopeId`,`data-v-e6389c86`]]),la=L({__name:`VPNavSocialLinks`,props:{screen:{type:Boolean,required:!1}},setup(e){let t=e,{theme:n}=U(),r=t.screen?null:Ir(),i=P(()=>!!r&&!r.state.socialLinks);return(t,a)=>z(n).socialLinks?(c(),M(Ti,{key:0,class:A([`VPNavSocialLinks`,[e.screen?`VPNavScreenSocialLinks`:`VPNavBarSocialLinks`,{collapsed:i.value}]]),links:z(n).socialLinks,ref:e=>z(r)?.setClusterEl(`socialLinks`,e?.$el??null)},null,8,[`class`,`links`])):E(``,!0)}},[[`__scopeId`,`data-v-b82bf4eb`]]),ua={class:`wrapper`},da={class:`container`},fa={class:`title`},pa={class:`content`},ma=L({__name:`VPNavBar`,props:{isScreenOpen:{type:Boolean,required:!0}},emits:[`toggle-screen`],setup(e){let{theme:t}=U(),{isHome:n,hasSidebar:r,hasLocalNav:i}=K(),{y:a}=f(),o=P(()=>a.value<=0),s=Lr({itemsKey:()=>JSON.stringify(t.value.nav??null)});return(t,a)=>(c(),B(`div`,{class:A([`VPNavBar`,{"has-sidebar":z(r),"has-local-nav":!z(n)&&z(i),home:z(n),top:o.value,"screen-open":e.isScreenOpen}])},[N(`div`,ua,[N(`div`,da,[N(`div`,fa,[V(Qi,null,{"nav-bar-title-before":T(()=>[x(t.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":T(()=>[x(t.$slots,`nav-bar-title-after`,{},void 0,!0)]),_:3})]),N(`div`,pa,[N(`div`,{class:`content-body`,ref:e=>z(s).setContainerEl(e)},[x(t.$slots,`nav-bar-content-before`,{},void 0,!0),V(Ji,{class:`search`}),V(ca,{class:`menu`}),V(yi,{class:`translations`}),V(Kr,{class:`appearance`}),V(la,{class:`social-links`}),V(Ai,{class:`extra`}),x(t.$slots,`nav-bar-content-after`,{},void 0,!0),V(Mi,{class:`hamburger`,active:e.isScreenOpen,onClick:a[0]||=e=>t.$emit(`toggle-screen`)},null,8,[`active`])],512)])])]),a[1]||=N(`div`,{class:`divider`},[N(`div`,{class:`divider-line`})],-1)],2))}},[[`__scopeId`,`data-v-1e854858`]]),ha={key:0,class:`VPNavScreen`,id:`VPNavScreen`},ga={class:`container`},_a=L({__name:`VPNavScreen`,props:{open:{type:Boolean,required:!0}},setup(e){let t=e,n=cr();p(kr,!0);let{closeScreen:r,screenTriggerEl:a}=Tr();return i(`Escape`,()=>{t.open&&(r(),a.value?.focus())}),(t,r)=>(c(),M(Oe,{name:`fade`,onEnter:r[0]||=e=>n.value=!0,onAfterLeave:r[1]||=e=>n.value=!1},{default:T(()=>[e.open?(c(),B(`div`,ha,[N(`div`,ga,[x(t.$slots,`nav-screen-content-before`,{},void 0,!0),V(ca,{screen:``,class:`menu`}),V(yi,{screen:``,class:`translations`}),V(Kr,{row:``,screen:``,class:`appearance`}),V(la,{screen:``,class:`social-links`}),x(t.$slots,`nav-screen-content-after`,{},void 0,!0)])])):E(``,!0)]),_:3}))}},[[`__scopeId`,`data-v-ff17402f`]]),va={key:0,class:`VPNav`},ya=L({__name:`VPNav`,setup(e){let{isScreenOpen:t,closeScreen:n,toggleScreen:r}=Tr(),{frontmatter:i}=U(),a=P(()=>i.value.navbar!==!1);return p(Or,{closeScreen:n}),I(()=>{m&&document.documentElement.classList.toggle(`hide-nav`,!a.value)}),(e,n)=>a.value?(c(),B(`header`,va,[V(ma,{"is-screen-open":z(t),onToggleScreen:z(r)},{"nav-bar-title-before":T(()=>[x(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":T(()=>[x(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":T(()=>[x(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":T(()=>[x(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),_:3},8,[`is-screen-open`,`onToggleScreen`]),V(_a,{open:z(t)},{"nav-screen-content-before":T(()=>[x(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":T(()=>[x(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3},8,[`open`])])):E(``,!0)}},[[`__scopeId`,`data-v-ea03ebab`]]),ba=[`innerHTML`],xa=[`innerHTML`],Sa=[`aria-expanded`],Ca={key:1,class:`items`},wa={key:0},Ta=L({__name:`VPSidebarItem`,props:{item:{type:Object,required:!0},depth:{type:Number,required:!0}},setup(e){let t=e,{collapsed:r,collapsible:i,isLink:a,isActiveLink:o,isCurrentLink:s,hasActiveLink:l,hasChildren:u,toggle:d}=nt(P(()=>t.item)),f=P(()=>a.value?`a`:`div`),p=P(()=>u.value&&t.depth<5?`h${t.depth+2}`:`p`),m=P(()=>t.item.text&&p.value!==`p`?`section`:`div`);function h(){!t.item.link&&d()}return(t,u)=>{let g=H(`VPSidebarItem`,!0);return c(),M(n(m.value),{class:A([`VPSidebarItem`,[`level-${e.depth}`,{collapsible:z(i),collapsed:z(r),"is-link":z(a),"is-active":z(o),"has-active":z(l)}]])},{default:T(()=>[e.item.text?(c(),B(`div`,{key:0,class:`item`,onClick:h},[u[2]||=N(`div`,{class:`indicator`},null,-1),e.item.link?(c(),M(q,{key:0,tag:f.value,class:`link`,"aria-current":z(s)?`page`:void 0,href:e.item.link,rel:e.item.rel,target:e.item.target},{default:T(()=>[(c(),M(n(p.value),{class:`text`},{default:T(()=>[N(`bdi`,{innerHTML:e.item.text},null,8,ba)]),_:1}))]),_:1},8,[`tag`,`aria-current`,`href`,`rel`,`target`])):(c(),M(n(p.value),{key:1,class:`text`},{default:T(()=>[N(`bdi`,{innerHTML:e.item.text},null,8,xa)]),_:1})),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(c(),B(`button`,{key:2,type:`button`,class:`caret`,"aria-label":`toggle section`,"aria-expanded":!z(r),onClick:u[0]||=Ce((...e)=>z(d)&&z(d)(...e),[`stop`])},[...u[1]||=[N(`span`,{class:`vpi-chevron-right caret-icon`},null,-1)]],8,Sa)):E(``,!0)])):E(``,!0),e.item.items&&e.item.items.length?(c(),B(`ul`,Ca,[e.depth<5?(c(),B(`li`,wa,[(c(!0),B(j,null,v(e.item.items,t=>(c(),M(g,{key:t.text,item:t,depth:e.depth+1},null,8,[`item`,`depth`]))),128))])):E(``,!0)])):E(``,!0)]),_:1},8,[`class`])}}},[[`__scopeId`,`data-v-065a0481`]]),Ea=L({__name:`VPSidebarGroup`,props:{items:{type:Array,required:!0}},setup(e){let t=R(!0),n=null;return y(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),be(()=>{n!=null&&(clearTimeout(n),n=null)}),(n,r)=>(c(!0),B(j,null,v(e.items,e=>(c(),B(`div`,{key:e.text,class:A([`group`,{"no-transition":t.value}])},[V(Ta,{item:e,depth:0},null,8,[`item`])],2))),128))}},[[`__scopeId`,`data-v-70d1d59e`]]),Da={class:`nav`,id:`VPSidebarNav`,"aria-labelledby":`sidebar-aria-label`,tabindex:`-1`},Oa=L({__name:`VPSidebar`,props:{open:{type:Boolean,required:!0}},setup(e){let{sidebarGroups:t,hasSidebar:n}=K(),r=e,i=u(`navEl`),a=cr();_([()=>r.open,i],()=>{r.open?(a.value=!0,i.value?.focus()):a.value=!1},{immediate:!0,flush:`post`});let o=R(0);return _(t,()=>{o.value+=1},{deep:!0}),(r,a)=>z(n)?(c(),B(`aside`,{key:0,class:A([`VPSidebar`,{open:e.open}]),ref_key:`navEl`,ref:i,onClick:a[0]||=Ce(()=>{},[`stop`])},[a[2]||=N(`div`,{class:`curtain`},null,-1),N(`nav`,Da,[a[1]||=N(`span`,{class:`visually-hidden`,id:`sidebar-aria-label`},` Sidebar Navigation `,-1),x(r.$slots,`sidebar-nav-before`,{},void 0,!0),(c(),M(Ea,{items:z(t),key:o.value},null,8,[`items`])),x(r.$slots,`sidebar-nav-after`,{},void 0,!0)])],2)):E(``,!0)}},[[`__scopeId`,`data-v-d03bbd8c`]]),ka=[`inert`],Aa=L({__name:`VPSkipLink`,props:{inert:{type:Boolean,required:!1}},setup(e){let{theme:t}=U(),n=k(),r=u(`backToTop`);return _(()=>n.path,()=>r.value?.focus()),(n,i)=>(c(),B(j,null,[N(`span`,{ref_key:`backToTop`,ref:r,tabindex:`-1`},null,512),N(`a`,{href:`#VPContent`,class:`VPSkipLink visually-hidden`,inert:e.inert},F(z(t).skipToContentLabel||`Skip to content`),9,ka)],64))}},[[`__scopeId`,`data-v-57af1136`]]),ja={Layout:L({__name:`Layout`,setup(e){let{isOpen:t,open:n,close:r}=tt(),{isScreenOpen:i}=Tr();at({closeSidebar:r});let{frontmatter:a,theme:o}=U(),s=ce(),l=P(()=>!!s[`home-hero-image`]);return p(ot,{heroImageSlotExists:l}),(e,s)=>{let l=H(`Content`);return z(a).layout===!1?(c(),M(l,{key:1})):(c(),B(`div`,{key:0,class:A([`Layout`,[z(a).pageClass,z(o).gradedContainers&&`vp-graded-containers`]])},[x(e.$slots,`layout-top`,{},void 0,!0),V(Aa,{inert:z(i)},null,8,[`inert`]),V(lt,{class:`backdrop`,show:z(t),onClick:z(r)},null,8,[`show`,`onClick`]),V(ya,null,{"nav-bar-title-before":T(()=>[x(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":T(()=>[x(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":T(()=>[x(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":T(()=>[x(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),"nav-screen-content-before":T(()=>[x(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":T(()=>[x(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3}),V(vr,{open:z(t),onOpenMenu:z(n),inert:z(i)},null,8,[`open`,`onOpenMenu`,`inert`]),V(Oa,{open:z(t),inert:z(i)},{"sidebar-nav-before":T(()=>[x(e.$slots,`sidebar-nav-before`,{},void 0,!0)]),"sidebar-nav-after":T(()=>[x(e.$slots,`sidebar-nav-after`,{},void 0,!0)]),_:3},8,[`open`,`inert`]),V(Un,{inert:z(i)},{"page-top":T(()=>[x(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":T(()=>[x(e.$slots,`page-bottom`,{},void 0,!0)]),"not-found":T(()=>[x(e.$slots,`not-found`,{},void 0,!0)]),"home-hero-before":T(()=>[x(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":T(()=>[x(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":T(()=>[x(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":T(()=>[x(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":T(()=>[x(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":T(()=>[x(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":T(()=>[x(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":T(()=>[x(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":T(()=>[x(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":T(()=>[x(e.$slots,`home-features-after`,{},void 0,!0)]),"doc-footer-before":T(()=>[x(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":T(()=>[x(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":T(()=>[x(e.$slots,`doc-after`,{},void 0,!0)]),"doc-top":T(()=>[x(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":T(()=>[x(e.$slots,`doc-bottom`,{},void 0,!0)]),"aside-top":T(()=>[x(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":T(()=>[x(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":T(()=>[x(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":T(()=>[x(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":T(()=>[x(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":T(()=>[x(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3},8,[`inert`]),V(Yn,{inert:z(i)},null,8,[`inert`]),x(e.$slots,`layout-bottom`,{},void 0,!0)],2))}}},[[`__scopeId`,`data-v-7aa807ef`]]),enhanceApp:({app:e})=>{e.component(`Badge`,st)}};Te();var Ma={class:`hint-text`},Na=1500,Pa=L(r({__name:`EmbeddedHylimoEditor`,props:{code:{type:String,required:!0}},setup(e){let t=we(()=>Ae(()=>import(`./HylimoEditor.BpKT3SED.js`),__vite__mapDeps([4,2,1,5,6,3,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]))),n=u(`wrapper`),r=R(!1),i=R(!1),a=R(`Click to interact`),o;function s(){return r.value||(n.value?.contains(Pe?.activeElement??null)??!1)}function l(e){s()||(e.stopPropagation(),d())}function d(){i.value=!0,clearTimeout(o),o=setTimeout(()=>{i.value=!1},Na)}return xe(n,`wheel`,l,{capture:!0}),xe(n,`touchmove`,l,{capture:!0}),xe(Pe,`pointerdown`,e=>{n.value?.contains(e.target)?e.pointerType===`touch`?a.value=`Tap to interact`:r.value=!0:r.value=!1},{capture:!0}),xe(n,`click`,()=>{r.value=!0}),be(()=>{clearTimeout(o)}),(r,o)=>(c(),B(`div`,{ref_key:`wrapper`,ref:n,class:`wrapper`},[V(z(t),{class:`editor`,"model-value":decodeURIComponent(e.code),horizontal:``},null,8,[`model-value`]),N(`div`,{class:A([`hint`,{visible:i.value}]),"aria-hidden":`true`},[N(`span`,Ma,F(a.value),1)],2)],512))}}),[[`__scopeId`,`data-v-3535b0ed`]]),Fa=[{id:`class`,title:`Class diagram`,description:`The domain model of a small shop`,group:`Diagram types`,source:`classDiagram {
    package("ordering") {
        interface("Payable") {
            public {
                pay(amount : Money) : void
            }
        } layout {
            pos = apos(0, -320)
        }

        class("Order") {
            public {
                id : String
                state : OrderState
            }
            public(abstract = true) {
                total() : Money
            }
            public(static = true) {
                create(customer : Customer) : Order
            }
            section("{ total = sum(items.price) }")
        } layout {
            pos = apos(0, 0)
        }

        class("OrderItem") {
            public {
                amount : Int
                price : Money
            }
        } layout {
            pos = apos(0, 420)
        }

        enum("OrderState") {
            entries {
                NEW
                PAID
                SHIPPED
            }
        } layout {
            pos = apos(540, 0)
        }

        package("payment") {
            interface("PaymentMethod")

            class("CreditCard") layout {
                pos = apos(0, 240)
            }

            CreditCard implements PaymentMethod with {
                over = start(Position.Top).line(end(Position.Bottom))
            }
        } layout {
            pos = apos(540, 260)
        }

        class("Customer", abstract = true) {
            public {
                name : String
            }
        } layout {
            pos = apos(-580, 0)
        }

        class("PrivateCustomer") layout {
            pos = apos(-760, 320)
        }

        class("BusinessCustomer", keywords = list("legal entity")) layout {
            pos = apos(-400, 320)
        }

        note = comment("Customers are imported from the CRM") layout {
            pos = apos(-580, -320)
        }

        Order implements Payable with {
            over = start(Position.Top).line(end(Position.Bottom))
        }

        Order *--> OrderItem with {
            over = start(Position.Bottom).line(end(Position.Top))
            label("1", 0.15, -12)
            label("+items", 0.5, -32)
            label("1..*", 0.78, -14)
        }

        Order --> OrderState with {
            over = start(Position.Right).line(end(Position.Left))
            label("+state", 0.5, -12)
        }

        Customer --> Order with {
            over = start(Position.Right).line(end(Position.Left))
            label("0..*", 0.85, -12)
        }

        PrivateCustomer extends Customer with {
            over = start(Position.Top).axisAligned(-0.5, end(Position.BottomLeft))
        }

        BusinessCustomer extends Customer with {
            over = start(Position.Top).axisAligned(-0.5, end(Position.BottomRight))
        }

        note .. Customer with {
            over = start(0.25).line(end(0.75))
        }
    }
}
`,docs:{text:`UML Class Diagram`,link:`/docs/class`}},{id:`component`,title:`Component diagram`,description:`The parts of the shop and the interfaces between them`,group:`Diagram types`,source:`componentDiagram {
    component("Shop", keywords = list("subsystem")) {
        component("Catalog")

        component("Cart") layout {
            pos = apos(0, 240)
        }

        Cart ..> Catalog with {
            over = start(Position.Top).line(end(Position.Bottom))
        }
    } layout {
        pos = apos(0, 0)
    }

    Shop.port(0.75).provides("Web", 0.75)

    component("PaymentService") {
        public {
            authorize(amount : Money) : Token
        }
    } layout {
        pos = apos(0, 380)
    }

    PaymentService.provides("Payment", 0.75, dist = 60, namePos = [60, -9])
    Shop.requires(0.25, Payment)

    component("Warehouse") layout {
        pos = apos(800, 0)
    }

    Warehouse.provides("Stock", 0.5, namePos = [0, -34])
    stockRequired = Shop.requires(0)
    stockRequired dependsOn Stock

    note = comment("The shop is deployed as a single container") layout {
        pos = apos(-600, 0)
    }
    Shop .. note with {
        over = start(0.5).line(end(0))
    }
}
`,docs:{text:`UML Component Diagram`,link:`/docs/component`}},{id:`sequence`,title:`Sequence diagram`,description:`An order, from the first click to the confirmation`,group:`Diagram types`,source:`sequenceDiagram {
    user = actor("user") {
        values {
            loggedIn = true
        }
    }
    participant("ourShop", "Shop")
    instance("Cart")
    component("Payment")

    activate(user, after = 25)
    activate(ourShop)
    user --> ourShop with {
        label("checkout()", 0.5)
    }

    activate(Cart, after = 25)
    ourShop -->> Cart with {
        label("getItems()", 0.5)
    }

    activate(ourShop, after = 25)
    ourShop <<.. Cart with {
        label("items", 0.5, -8)
    }
    deactivate(Cart)

    frame("alt", subtext = "cart not empty", after = 20) {
        activate(Payment, after = 50)
        ourShop -->> Payment with {
            label("pay(total)", 0.5)
        }

        frame("ref", subtext = "fraud check", left = ourShop, right = Payment, after = 15) {
            delay(40)
        }

        ourShop <<.. Payment with {
            label("receipt", 0.5, -8)
        }
        deactivate(Payment)

        fragment("else", after = 40)
        ourShop -->> lostMessage(distance = 150) with {
            label("logEmpty()", 0.5)
        }
    }

    delay(15)
    user <.. ourShop with {
        label("confirmation", 0.5)
    }
    deactivate(ourShop)
    deactivate(ourShop)
    destroy(Cart)
    deactivate(user, after = 25)
}
`,docs:{text:`UML Sequence Diagram`,link:`/docs/sequence`}},{id:`activity`,title:`Activity diagram`,description:`Order handling, with decisions and parallel flows`,group:`Diagram types`,source:`activityDiagram {
    start("begin") layout {
        pos = apos(0, 0)
    }
    action("Receive order") layout {
        pos = apos(0, 90)
    }
    object("Order", state = "accepted") layout {
        pos = apos(0, 210)
    }
    decision("Order valid?") layout {
        pos = apos(0, 330)
    }
    action("Reject order") layout {
        pos = apos(340, 330)
    }
    end("rejected") layout {
        pos = apos(340, 500)
    }
    fork("split") layout {
        pos = apos(0, 500)
    }
    action("Ship order") {
        pin(0.25, "shipment", namePos = [-60, 0])
    } layout {
        pos = apos(-190, 620)
    }
    action("Send invoice") layout {
        pos = apos(190, 620)
    }
    join("sync") layout {
        pos = apos(0, 800)
    }
    outgoing = connector("A") layout {
        pos = apos(0, 900)
    }

    incoming = connector("A") layout {
        pos = apos(700, 0)
    }
    sendSignal("Order shipped") layout {
        pos = apos(700, 120)
    }
    acceptEvent("Payment received") layout {
        pos = apos(700, 260)
    }
    stop("done") layout {
        pos = apos(700, 400)
    }

    begin --> \`Receive order\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Receive order\` --> Order with {
        over = start(0.25).line(end(0.75))
    }
    Order --> \`Order valid?\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Order valid?\` --> split with {
        over = start(0.25).line(end(0.75))
        label("[yes]", 0.5, -20)
    }
    \`Order valid?\` --> \`Reject order\` with {
        label("[no]", 0.5, -20)
    }
    \`Reject order\` --> rejected with {
        over = start(0.25).line(end(0.75))
    }
    split --> \`Ship order\` with {
        over = start(0.3).axisAligned(-0.5, end(0.75))
    }
    split --> \`Send invoice\` with {
        over = start(0.2).axisAligned(-0.5, end(0.75))
    }
    shipment --> sync with {
        over = start(0.25).axisAligned(-0.5, end(0.7))
    }
    \`Send invoice\` --> sync with {
        over = start(0.25).axisAligned(-0.5, end(0.8))
    }
    sync --> outgoing with {
        over = start(0.25).line(end(0.75))
    }
    incoming --> \`Order shipped\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Order shipped\` --> \`Payment received\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Payment received\` --> done with {
        over = start(0.25).line(end(0.75))
    }

    note = comment("The order is closed once both flows have finished") layout {
        pos = apos(430, 800)
    }
    sync .. note with {
        over = start(0).line(end(0.5))
    }
}
`,docs:{text:`UML Activity Diagram`,link:`/docs/activity`}},{id:`deployment`,title:`Deployment diagram`,description:`Where the shop runs and what is deployed onto it`,group:`Diagram types`,source:`deploymentDiagram {
    device("appHost", "ApplicationHost") {
        executionEnvironment("JVM") {
            artifact("shop.war")
        }
    } layout {
        pos = apos(0, 0)
    }

    device("dbHost", "DatabaseHost") {
        artifact("schema.sql")
    } layout {
        pos = apos(700, 0)
    }

    appHost -- dbHost with {
        over = start(Position.Right).line(end(Position.Left))
        label(keyword("JDBC"), 0.486, -15.1)
    }

    component("Shop") layout {
        pos = apos(-20, 500)
    }

    \`shop.war\` ..> Shop with {
        over = start(Position.Bottom).line(end(Position.Top))
        label(keyword("manifest"), 0.487, -39)
    }

    deploymentSpec("shopDeployment") {
        values {
            deploymentLocation = "/opt/shop"
            executionLocation = "/opt/shop/bin"
        }
    } layout {
        pos = apos(700, 500)
    }
}
`,docs:{text:`UML Deployment Diagram`,link:`/docs/deployment`}},{id:`usecase`,title:`Use case diagram`,description:`Who uses the shop, and what for`,group:`Diagram types`,source:`useCaseDiagram {
    actor("Customer") layout {
        pos = apos(0, 300)
    }

    actor("Warehouse worker") layout {
        pos = apos(0, 700)
    }

    subject("Online Shop") {
        useCase("Browse catalog") layout {
            pos = apos(0, 0)
        }

        useCase("Place order") {
            extensionPoints {
                "Payment declined"
            }
        } layout {
            pos = apos(0, 250)
        }

        useCase("Authenticate") layout {
            pos = apos(500, 120)
        }

        useCase("Offer voucher") layout {
            pos = apos(500, 380)
        }

        useCase("Ship order") layout {
            pos = apos(0, 500)
        }
    } layout {
        pos = apos(400, 60)
    }

    systemActor("Payment Gateway") layout {
        pos = apos(1500, 400)
    }

    Customer -- \`Browse catalog\`

    Customer -- \`Place order\`

    \`Warehouse worker\` -- \`Ship order\`

    \`Place order\` ..> Authenticate with {
        over = start(0.94).line(end(Position.Left))
        label(keyword("include"), 0.5, -38)
    }

    \`Offer voucher\` ..> \`Place order\` with {
        over = start(Position.Left).line(end(0.06))
        label(keyword("extend"), 0.5, -38)
    }

    \`Place order\` -- \`Payment Gateway\`
}
`,docs:{text:`UML Use Case Diagram`,link:`/docs/usecase`}},{id:`uml`,title:`Mixed UML diagram`,description:`A use case, the component realizing it, and what it does`,group:`Diagram types`,source:`umlDiagram {
    component("Shop") {
        public {
            checkout(cart : Cart) : Order
        }
    } layout {
        pos = apos(0, 0)
    }

    Shop.provides("Web", 0.75)

    class("Order") {
        public {
            id : String
            state : OrderState
        }
    } layout {
        pos = apos(-620, 260)
    }

    enum("OrderState") {
        entries {
            NEW
            PAID
        }
    } layout {
        pos = apos(-620, 560)
    }

    instance("order", "Order") {
        values {
            id = "4711"
        }
    } layout {
        pos = apos(-180, 560)
    }

    actor("Customer") layout {
        pos = apos(-300, -100)
    }

    useCase("Place order") layout {
        pos = apos(-300, -320)
    }

    Shop ..> Order with {
        over = start(0.5).axisAligned(-0.5, end(0.75))
    }

    Order --> OrderState with {
        over = start(0.25).line(end(0.75))
        label("+state", 0.5, -12)
    }

    order ..> Order with {
        over = start(0.75).line(end(0.19))
    }

    Customer --> Shop with {
        over = start(0).line(end(0.5))
        label("uses", 0.5, -12)
    }

    Customer -- \`Place order\` with {
        over = start(Position.Top).line(end(Position.Bottom))
    }

    Shop implements \`Place order\` with {
        over = start(Position.TopLeft).line(end(Position.Right))
    }

    start("begin") layout {
        pos = apos(500, 40)
    }
    action("Receive order") layout {
        pos = apos(500, 140)
    }
    decision("Order valid?") layout {
        pos = apos(500, 280)
    }
    action("Reject order") layout {
        pos = apos(840, 280)
    }
    end("rejected") layout {
        pos = apos(840, 450)
    }
    action("Ship order") layout {
        pos = apos(500, 450)
    }
    stop("done") layout {
        pos = apos(500, 590)
    }

    begin --> \`Receive order\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Receive order\` --> \`Order valid?\` with {
        over = start(0.25).line(end(0.75))
    }
    \`Order valid?\` --> \`Ship order\` with {
        over = start(0.25).line(end(0.75))
        label("[yes]", 0.5, -20)
    }
    \`Order valid?\` --> \`Reject order\` with {
        label("[no]", 0.5, -20)
    }
    \`Reject order\` --> rejected with {
        over = start(0.25).line(end(0.75))
    }
    \`Ship order\` --> done with {
        over = start(0.25).line(end(0.75))
    }

    note = comment("The activity is performed by the shop") layout {
        pos = apos(0, 300)
    }
    Shop .. note with {
        over = start(0.25).line(end(0.75))
    }
}
`,docs:{text:`UML Diagram`,link:`/docs/uml`}},{id:`automotive`,title:`Classes in a package`,description:`Class, interface, package and comment in one diagram`,group:`More examples`,source:`classDiagram {
    package("Automotive") {
        class("Car") {
            private {
                weight : Double
            }
            public {
                startEngine() : void
            }
        } layout {
            pos = apos(-42, 96)
        }

        interface("CarPart") {

        } layout {
            pos = rpos(Car, 450, 0)
        }

        class("CarDoor") {
            private {
                color : Color
            }
        } layout {
            pos = rpos(CarPart, 0, 150)
        }

        Car *-- CarPart with {
            over = start(Position.Right).line(end(Position.Left))
            label("1..*", 0.827, 24.1)
            label("+parts", 0.749, -4.7)
        }

        CarDoor implements CarPart with {
            over = start(Position.Top).line(end(Position.Bottom))
        }

        comment("Drives on roads, and sometimes not on roads") layout {
            width = 177.0234375
            pos = apos(33, 243)
        } .. Car with {
            over = start(0.8015633964429145).line(end(0.19))
        }
    } layout {
        pos = apos(-213, -11)
    }
}
`,docs:{text:`UML Class Diagram`,link:`/docs/class`}},{id:`language-server`,title:`The HyLiMo language server`,description:`The class structure behind the editor`,group:`More examples`,source:`classDiagram {
    vdist = 190
    hdist = 450

    class("LanguageServer") layout {
        height = 92.2
        pos = apos(-315.3, -172.5)
    }
    class("DiagramImplementationManager", abstract = true) layout {
        pos = rpos(LanguageServer, 0, vdist * 1.2)
    }

    class("LocalDiagramImplementationManager") layout {
        pos = rpos(DiagramImplementationManager, hdist / -2, vdist)
    }

    class("RemoteDiagramImplementationManager") layout {
        pos = rpos(DiagramImplementationManager, hdist / 2, vdist)
    }

    class("LocalDiagramImplementation") layout {
        pos = rpos(LocalDiagramImplementationManager, 0, vdist)
    }

    class("RemoteDiagramImplementation") layout {
        pos = rpos(RemoteDiagramImplementationManager, 0, vdist)
    }

    class("DiagramImplementation", abstract = true) layout {
        pos = rpos(DiagramImplementationManager, 0, 3 * vdist)
    }

    class("TextDocument") layout {
        pos = rpos(LanguageServer, hdist, 0)
    }

    class("DiagramServerManager") layout {
        pos = rpos(TextDocument, 0, -(vdist))
    }

    class("DiagramServer") layout {
        pos = rpos(DiagramServerManager, hdist, 0)
    }

    class("Diagram") layout {
        pos = rpos(TextDocument, 0, vdist)
    }

    class("DiagramEngine") layout {
        pos = rpos(LanguageServer, -(hdist), vdist / 2)
    }

    class("CompletionEngine") layout {
        pos = rpos(LanguageServer, -(hdist), vdist / -2)
    }

    LanguageServer *--> Diagram with {
        over = start(Position.BottomRight).line(end(Position.Left))
        label("0..*", 0.75, -9.9, 39.1)
    }

    LanguageServer *--> TextDocument with {
        over = start(Position.Right).line(end(Position.Left))
        label("0..*", 0.7, -3.2)
    }

    LanguageServer *--> DiagramImplementationManager with {
        over = start(Position.Bottom).line(end(Position.Top))
        label("1", 0.6, -9.6)
    }

    LocalDiagramImplementationManager extends DiagramImplementationManager with {
        over = start(Position.Top).axisAligned(
            -0.3,
            end(Position.BottomLeft - 0.05)
        )
    }

    RemoteDiagramImplementationManager extends DiagramImplementationManager with {
        over = start(Position.Top).axisAligned(
            -0.3,
            end(Position.BottomRight + 0.05)
        )
    }

    LocalDiagramImplementation extends DiagramImplementation with {
        over = start(Position.Bottom).axisAligned(
            -0.3,
            end(Position.TopLeft + 0.05)
        )
    }

    RemoteDiagramImplementation extends DiagramImplementation with {
        over = start(Position.Bottom).axisAligned(
            -0.3,
            end(Position.TopRight - 0.05)
        )
    }

    DiagramServerManager *--> DiagramServer with {
        over = start(Position.Right).line(end(Position.Left))
        label("0..*", 0.7, -6.3)
    }

    LanguageServer *--> DiagramEngine with {
        over = start(0.375).line(end(0))
        label("1", 0.761, 8.2)
    }

    LanguageServer *--> CompletionEngine with {
        over = start(0.625).line(end(0))
        label("1", 0.8, 5.2)
    }

    LanguageServer *--> DiagramServerManager with {
        over = start(0.875).line(end(Position.Left))
        label("1", 0.882, -5.8)
    }

    DiagramServer !--> Diagram with {
        over = start(Position.Bottom).axisAligned(0, end(Position.Right))
        label("1", 1.0, 19.8)
        label("0..*", 0.363, -23.1)
    }

    LocalDiagramImplementationManager *--> LocalDiagramImplementation with {
        over = start(Position.Bottom).line(end(Position.Top))
        label("{subsets implementations}\\n+implementations", 0.56, -109)
        label("0..*", 0.705, 22.6)
    }

    RemoteDiagramImplementationManager *--> RemoteDiagramImplementation with {
        over = start(Position.Bottom).line(end(Position.Top))
        label("{subsets implementations}\\n+implementations", 0.56, -107.8)
        label("0..*", 0.705, 23.9)
    }

    Diagram -- DiagramImplementation with {
        over = start(0.2).axisAligned(0, end(Position.Right))
        label("1", 0.3, 11.6)
        label("0..1", 0.976, -25.7)
    }

    DiagramImplementationManager *--> DiagramImplementation with {
        over = start(Position.Bottom).line(end(Position.Top))
        label("+implementations", 0.797, -28.3, -90)
        label("0..*", 0.9, 12.3, -90)
    }

    TextDocument <--! Diagram with {
        over = start(Position.Bottom).line(end(Position.Top))
        label("1", 0.16, -10.1)
        label("1", 0.7, -10.1)
    }
}
`,docs:{text:`UML Class Diagram`,link:`/docs/class`}},{id:`packages`,title:`The HyLiMo packages`,description:`A package diagram built from custom elements`,group:`More examples`,source:`classDiagram {
    customPackage = {
        name = it
        package("") {
            element {
                text {
                    span(text = name) styles {
                        fontSize = 15
                        fontWeight = "bold"
                    }
                }
            }
        } layout {
            width = 200
        }
    }

    styles {
        cls("package-canvas") {
            variables.subcanvasMargin = 15
            hAlign = HAlign.Center
        }
        cls("title-wrapper") {
            //visibility = Visibility.Collapse
        }
        cls("package") {
            width = 60
            height = 25
        }
        cls("package-element") {
            vAlign = VAlign.Bottom
            hAlign = HAlign.Center
        }
    }

    vdist = 150

    hdist = 300

    top = 0.1608
    left = [4, 0.5]
    right = [2, 0.5]
    bottom = [3, 0.5]

    chevrotain = customPackage("Chevrotaion") styles {
        class += "foreign"
    }

    vscodeLSP = customPackage("vscode-languageserver") styles {
        class += "foreign"
    } layout {
        pos = rpos(chevrotain, 0, 2 * vdist)
    }

    core = customPackage("core") layout {
        pos = rpos(chevrotain, hdist, 0)
    }

    diagram = customPackage("diagram") layout {
        pos = rpos(core, 0, vdist)
    }

    diagramCommon = customPackage("diagram-common") layout {
        pos = rpos(diagram, hdist, 0)
    }

    _fonts = customPackage("fonts") layout {
        pos = rpos(core, hdist, 0)
    }

    languageServer = customPackage("language-server") layout {
        pos = rpos(diagram, 0, vdist)
    }

    diagramProtocol = customPackage("diagram-protocol") layout {
        pos = rpos(languageServer, hdist, 0)
    }

    diagramUI = customPackage("diagram-ui") layout {
        pos = rpos(diagramProtocol, hdist, 0)
    }

    renderPdf = customPackage("diagram-render-pdf") layout {
        pos = rpos(languageServer, 0, vdist)
    }

    renderSvg = customPackage("diagram-render-svg") layout {
        pos = rpos(renderPdf, hdist, 0)
    }

    sprotty = customPackage("sprotty") layout {
        pos = rpos(diagramUI, hdist, 0)
    } styles {
        class += "foreign"
    }

    pdfkit = customPackage("PDFKit") layout {
        pos = rpos(renderPdf, 0, vdist)
    } styles {
        class += "foreign"
    }

    diagram --> core with {
        over = start(top).line(end(bottom))
    }

    diagram --> diagramCommon with {
        over = start(right).line(end(left))
    }

    diagram --> _fonts with {
        over = start(0.2).axisAligned(-0.51, end(bottom))
    }

    renderSvg --> diagramCommon with {
        over = start(right).axisAligned(
            -1,
            rpos(diagramUI, 137, 0),
            0,
            end(right)
        )
    }

    renderPdf --> renderSvg with {
        over = start(right).line(end(left))
    }

    renderPdf --> diagram with {
        over = start(left).axisAligned(
            1,
            rpos(languageServer, -149, 2),
            0,
            end(left)
        )
    }

    languageServer --> diagram with {
        over = start(top).line(end(bottom))
    }

    languageServer --> diagramProtocol with {
        over = start(right).line(end(left))
    }

    diagramUI --> diagramProtocol with {
        over = start(left).line(end(right))
    }

    diagramUI --> diagramCommon with {
        over = start(top).axisAligned(0, end(right))
    }

    languageServer --> vscodeLSP with {
        over = start(left).line(end(right))
    }

    core --> chevrotain with {
        over = start(left).line(end(right))
    }

    renderPdf --> pdfkit with {
        over = start(bottom).line(end(top))
    }

    diagramUI --> sprotty with {
        over = start(right).line(end(left))
    }

    globe = {
        target = it
        element(
            path(
                path = "m210,15v390m195-195H15M59,90a260,260 0 0,0 302,0 m0,240 a260,260 0 0,0-302,0M195,20a250,250 0 0,0 0,382 m30,0 a250,250 0 0,0 0-382 M209,15a195,195 0 1,0 2,0z"
            )
        ) layout {
            pos = rpos(target, 76.80471820620753, -46.57664161215641)
            width = 20
            height = 20
        } styles {
            type("path") {
                stroke = var("primary")
                strokeWidth = 1.5
            }
        }
    }

    globe(diagramUI)
    globe(sprotty)
    styles {
        cls("foreign") {
            any {
                strokeDash = 10
                strokeDashSpace = 5
            }
        }
    }
}
`,docs:{text:`Diagram DSL`,link:`/docs/diagram`}}];function Ia(e){let t=Fa.find(t=>t.id===e);if(t==null)throw Error(`Unknown diagram example: ${e}`);return t}var La=r({__name:`DiagramExample`,props:{id:{type:String,required:!0}},setup(e){let t=e,n=P(()=>encodeURIComponent(Ia(t.id).source));return(e,t)=>(c(),M(Pa,{code:n.value},null,8,[`code`]))}}),Ra={class:`gallery`},za={class:`group-title`},Ba={class:`entries`},Va=[`aria-pressed`,`onClick`],Ha={class:`entry-title`},Ua={class:`entry-description`},Wa={class:`caption`},Ga=[`href`],Ka=L(r({__name:`DiagramGallery`,setup(e){let t=R(Fa[0].id),n=P(()=>Fa.find(e=>e.id===t.value)),r=P(()=>encodeURIComponent(n.value.source)),i=P(()=>[...new Set(Fa.map(e=>e.group))].map(e=>({name:e,examples:Fa.filter(t=>t.group===e)})));return(e,a)=>(c(),B(`div`,Ra,[(c(!0),B(j,null,v(i.value,e=>(c(),B(`div`,{key:e.name,class:`group`},[N(`p`,za,F(e.name),1),N(`div`,Ba,[(c(!0),B(j,null,v(e.examples,e=>(c(),B(`button`,{key:e.id,class:A([`entry`,{active:e.id===t.value}]),"aria-pressed":e.id===t.value,onClick:n=>t.value=e.id},[N(`span`,Ha,F(e.title),1),N(`span`,Ua,F(e.description),1)],10,Va))),128))])]))),128)),V(Pa,{code:r.value},null,8,[`code`]),N(`p`,Wa,[N(`span`,null,F(n.value.title)+` - `+F(n.value.description),1),n.value.docs?(c(),B(`a`,{key:0,href:z(Ne)(n.value.docs.link)},F(n.value.docs.text),9,Ga)):E(``,!0)])]))}}),[[`__scopeId`,`data-v-d685f0b7`]]),qa=[`id`],Ja=L(r({__name:`NavTeleportTarget`,props:{targetId:{type:String,required:!0}},setup(e){return(t,n)=>(c(),B(`div`,{id:e.targetId,class:`nav-teleport-target`},null,8,qa))}}),[[`__scopeId`,`data-v-2745cdb1`]]),Ya=[`title`],Xa={class:`screen-menu-label`},Za=L(r({__name:`IconButton`,props:{label:{type:String,required:!0},icon:{type:String,required:!0},screenMenu:{type:Boolean,default:!1},iconColor:{type:String,default:void 0}},setup(e){return(t,n)=>(c(),B(`button`,{type:`button`,class:A([`icon-button`,{"screen-menu":e.screenMenu}]),title:e.screenMenu?void 0:e.label,style:he({"--icon-color":e.iconColor})},[e.screenMenu?(c(),B(j,{key:0},[N(`span`,Xa,F(e.label),1),n[0]||=N(`span`,{class:`spacer`},null,-1)],64)):E(``,!0),N(`span`,{class:A([e.icon])},null,2)],14,Ya))}}),[[`__scopeId`,`data-v-e10acba7`]]),Qa={class:`vp-code-group settings-tabs`},$a={class:`tabs`},eo=[`id`,`checked`,`onChange`],to=[`for`,`onClick`],no=L(r({__name:`SettingsTabs`,props:a({tabs:{type:Array,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`);return(n,r)=>(c(),B(`div`,Qa,[N(`div`,$a,[(c(!0),B(j,null,v(e.tabs,e=>(c(),B(j,null,[N(`input`,{type:`radio`,id:`tab-${e.id}`,checked:e.id==t.value,onChange:n=>t.value=e.id},null,40,eo),N(`label`,{for:`tab-${e.id}`,onClick:n=>t.value=e.id},F(e.name),9,to)],64))),256))]),x(n.$slots,`default`,{},void 0,!0)]))}}),[[`__scopeId`,`data-v-5c607a0c`]]),ro=Symbol(`languageClient`),io=Symbol(`languageServerConfig`),ao=Symbol(`diagramIdProvider`),oo=L(r({__name:`BaseInput`,props:a({isValid:{type:Boolean,default:!0},defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=e,n=S(e,`modelValue`);function r(){n.value=t.defaultValue}return(t,i)=>(c(),B(j,null,[C(N(`input`,{"onUpdate:modelValue":i[0]||=e=>n.value=e,class:A([`text-field`,{invalid:!e.isValid}])},null,2),[[ke,n.value]]),V(Za,{icon:`vpi-rotate-cw`,label:`Reset`,class:`reset-button`,onClick:r})],64))}}),[[`__scopeId`,`data-v-0f9bceaf`]]),so=r({__name:`NumberInput`,props:a({defaultValue:{type:Number,required:!0}},{modelValue:{type:Number,required:!1},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`),n=R(!0),r=R(``);return _(t,e=>{Number.parseFloat(r.value)!=e&&(r.value=e?.toString()??``)},{immediate:!0}),_(r,e=>{if(e.trim()===``)n.value=!0,t.value=void 0;else if(n.value=/^(0|[1-9][0-9]*)?(\.[0-9]*)?$/.test(e.trim()),n.value){let n=Number.parseFloat(e);t.value!==n&&(t.value=n)}},{immediate:!0}),(t,i)=>(c(),M(oo,{modelValue:r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e,"is-valid":n.value,"default-value":e.defaultValue.toString()},null,8,[`modelValue`,`is-valid`,`default-value`]))}}),co={class:`subtitle`},lo={class:`wrapper`},uo=L(r({__name:`SettingsItem`,props:{subtitle:{type:String,required:!0}},setup(e){return(t,n)=>(c(),B(`div`,null,[N(`p`,co,F(e.subtitle),1),N(`div`,lo,[x(t.$slots,`default`,{},void 0,!0)])]))}}),[[`__scopeId`,`data-v-d5d9aa9b`]]),Z=r({__name:`NumberInputItem`,props:a({subtitle:{type:String,required:!0},defaultValue:{type:Number,required:!0}},{modelValue:{type:Number,required:!1},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`);return(n,r)=>(c(),M(uo,{subtitle:e.subtitle},{default:T(()=>[V(so,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,"default-value":e.defaultValue},null,8,[`modelValue`,`default-value`])]),_:1},8,[`subtitle`]))}}),fo={class:`color-input-wrapper`},po=L(r({__name:`ColorInput`,props:a({defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`),n=R(!0),r=R(``);return _(t,e=>{r.value!==e&&(r.value=e)},{immediate:!0}),_(r,e=>{n.value=/^#[0-9a-fA-F]{6}$/.test(e.trim()),n.value&&(t.value=e.trim())},{immediate:!0}),(i,a)=>(c(),B(`div`,fo,[N(`div`,{class:`color-picker-wrapper`,style:he({backgroundColor:t.value})},[C(N(`input`,{"onUpdate:modelValue":a[0]||=e=>r.value=e,type:`color`,class:`color-picker`},null,512),[[ke,r.value]])],4),V(oo,{modelValue:r.value,"onUpdate:modelValue":a[1]||=e=>r.value=e,"is-valid":n.value,"default-value":e.defaultValue},null,8,[`modelValue`,`is-valid`,`default-value`])]))}}),[[`__scopeId`,`data-v-92296929`]]),mo=r({__name:`ColorInputItem`,props:a({subtitle:{type:String,required:!0},defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`);return(n,r)=>(c(),M(uo,{subtitle:e.subtitle},{default:T(()=>[V(po,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,"default-value":e.defaultValue},null,8,[`modelValue`,`default-value`])]),_:1},8,[`subtitle`]))}}),ho=L(r({__name:`BooleanInputItem`,props:a({subtitle:{type:String,required:!0}},{modelValue:{type:Boolean,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=S(e,`modelValue`);return(n,r)=>(c(),M(uo,{subtitle:e.subtitle},{default:T(()=>[V(Ur,{class:A({checked:t.value}),onClick:r[0]||=e=>t.value=!t.value},null,8,[`class`])]),_:1},8,[`subtitle`]))}}),[[`__scopeId`,`data-v-6e25ab24`]]),Q={translationPrecision:1,resizePrecision:1,linePointPosPrecision:.001,linePointDistancePrecision:.1,axisAlignedPosPrecision:.001,rotationPrecision:1},$={lightPrimaryColor:`#000000`,lightBackgroundColor:`#ffffff`,darkPrimaryColor:`#ffffff`,darkBackgroundColor:`#1e1e1e`,enableFontSubsetting:!0,enableExternalFonts:!1},go={toolboxEnabled:!0,snappingEnabled:!0,gridEnabled:!0},_o={class:`content`},vo=L(r({__name:`SettingsContent`,setup(e){let t=o(io),n=t.settings,r=t.diagramConfig,i=t.editorConfig,a=[{name:`Graphical editor`,id:`graphical-editor`},{name:`Theme`,id:`theme`},{name:`Diagram`,id:`diagram`}],s=R(`graphical-editor`);return(e,t)=>(c(),B(j,null,[t[15]||=N(`p`,{class:`title`},`Settings`,-1),V(no,{modelValue:s.value,"onUpdate:modelValue":t[14]||=e=>s.value=e,tabs:a,class:`settings-tabs`},{default:T(()=>[N(`div`,_o,[s.value==`graphical-editor`?(c(),B(j,{key:0},[V(Z,{subtitle:`Absolute/relative point translation precision`,modelValue:z(n).translationPrecision,"onUpdate:modelValue":t[0]||=e=>z(n).translationPrecision=e,"default-value":z(Q).translationPrecision},null,8,[`modelValue`,`default-value`]),V(Z,{subtitle:`Resize precision`,modelValue:z(n).resizePrecision,"onUpdate:modelValue":t[1]||=e=>z(n).resizePrecision=e,"default-value":z(Q).resizePrecision},null,8,[`modelValue`,`default-value`]),V(Z,{subtitle:`Line point pos precision`,modelValue:z(n).linePointPosPrecision,"onUpdate:modelValue":t[2]||=e=>z(n).linePointPosPrecision=e,"default-value":z(Q).linePointPosPrecision},null,8,[`modelValue`,`default-value`]),V(Z,{subtitle:`Line point distance precision`,modelValue:z(n).linePointDistancePrecision,"onUpdate:modelValue":t[3]||=e=>z(n).linePointDistancePrecision=e,"default-value":z(Q).linePointDistancePrecision},null,8,[`modelValue`,`default-value`]),V(Z,{subtitle:`Axis aligned pos precision`,modelValue:z(n).axisAlignedPosPrecision,"onUpdate:modelValue":t[4]||=e=>z(n).axisAlignedPosPrecision=e,"default-value":z(Q).axisAlignedPosPrecision},null,8,[`modelValue`,`default-value`]),V(Z,{subtitle:`Rotation precision`,modelValue:z(n).rotationPrecision,"onUpdate:modelValue":t[5]||=e=>z(n).rotationPrecision=e,"default-value":z(Q).rotationPrecision},null,8,[`modelValue`,`default-value`]),V(ho,{subtitle:`Grid`,modelValue:z(i).gridEnabled,"onUpdate:modelValue":t[6]||=e=>z(i).gridEnabled=e},null,8,[`modelValue`]),V(ho,{subtitle:`Snap to elements/points`,modelValue:z(i).snappingEnabled,"onUpdate:modelValue":t[7]||=e=>z(i).snappingEnabled=e},null,8,[`modelValue`])],64)):s.value==`theme`?(c(),B(j,{key:1},[V(mo,{subtitle:`Light mode primary color`,modelValue:z(r).lightPrimaryColor,"onUpdate:modelValue":t[8]||=e=>z(r).lightPrimaryColor=e,"default-value":z($).lightPrimaryColor},null,8,[`modelValue`,`default-value`]),V(mo,{subtitle:`Light mode background color`,modelValue:z(r).lightBackgroundColor,"onUpdate:modelValue":t[9]||=e=>z(r).lightBackgroundColor=e,"default-value":z($).lightBackgroundColor},null,8,[`modelValue`,`default-value`]),V(mo,{subtitle:`Dark mode primary color`,modelValue:z(r).darkPrimaryColor,"onUpdate:modelValue":t[10]||=e=>z(r).darkPrimaryColor=e,"default-value":z($).darkPrimaryColor},null,8,[`modelValue`,`default-value`]),V(mo,{subtitle:`Dark mode background color`,modelValue:z(r).darkBackgroundColor,"onUpdate:modelValue":t[11]||=e=>z(r).darkBackgroundColor=e,"default-value":z($).darkBackgroundColor},null,8,[`modelValue`,`default-value`])],64)):s.value==`diagram`?(c(),B(j,{key:2},[V(ho,{subtitle:`Font subsetting`,modelValue:z(r).enableFontSubsetting,"onUpdate:modelValue":t[12]||=e=>z(r).enableFontSubsetting=e},null,8,[`modelValue`]),V(ho,{subtitle:`External fonts`,modelValue:z(r).enableExternalFonts,"onUpdate:modelValue":t[13]||=e=>z(r).enableExternalFonts=e},null,8,[`modelValue`])],64)):E(``,!0)])]),_:1},8,[`modelValue`])],64))}}),[[`__scopeId`,`data-v-574c0955`]]),yo={class:`modal-mask`},bo=L(r({__name:`Settings`,props:{screenMenu:{type:Boolean,default:!1}},setup(e){let t=R(!1),n=R(null);return oe(n,()=>{t.value=!1}),(r,i)=>{let a=H(`ClientOnly`);return c(),B(j,null,[V(Za,{icon:`vpi-settings`,label:`Settings`,class:A([`settings-button`,{"screen-menu":e.screenMenu}]),"screen-menu":e.screenMenu,onClick:i[0]||=e=>t.value=!0},null,8,[`class`,`screen-menu`]),V(a,null,{default:T(()=>[(c(),M(ge,{to:`body`},[V(Oe,{name:`modal`,persisted:``},{default:T(()=>[C(N(`div`,yo,[N(`div`,{ref_key:`dialog`,ref:n,class:`modal-container`},[V(vo)],512)],512),[[pe,t.value]])]),_:1})]))]),_:1})],64)}}}),[[`__scopeId`,`data-v-31eb380a`]]);Te();var xo={key:0,class:`pwa-snackbar`,role:`alertdialog`,"aria-labelledby":`pwa-message`},So=L(r({__name:`RegisterSW`,setup(e){let n=R(!1),r=R(100);function i(){n.value=!0,a()}function a(){let e=null;function t(i){e||=i;let a=i-e,o=Math.max(0,100-a/2500*100);o<=0?n.value=!1:(r.value=o,requestAnimationFrame(t))}requestAnimationFrame(t)}return t(async()=>{let{registerSW:e}=await Ae(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register.DKP-iELg.js`);return{registerSW:e}},[]);e({immediate:!0,onOfflineReady:i,onRegistered(){console.info(`Service Worker registered`)},onRegisterError(e){console.error(`Service Worker registration error!`,e)}})}),(e,t)=>n.value?(c(),B(`div`,xo,[t[0]||=N(`div`,{id:`pwa-message`,class:`snackbar-message`},`App ready to work offline`,-1),N(`div`,{class:`progress-bar`,style:he({width:r.value+`%`})},null,4)])):E(``,!0)}}),[[`__scopeId`,`data-v-e1d935cb`]]),Co={install(e){let t=e.runWithContext(()=>ie().isDark);_(t,e=>{wo(e)}),Se(()=>{wo(t.value)})}};function wo(e){let t=e?`#1B1B1F`:`#ffffff`,n=document.querySelector(`meta[name=theme-color]`);if(n)n.setAttribute(`content`,t);else{let e=document.createElement(`meta`);e.name=`theme-color`,e.content=t,document.head.appendChild(e)}}var To=r({__name:`CustomNavBarMenuLink`,props:{item:{type:Object,required:!0},screenMenu:{type:Boolean,default:!1}},setup(e){let t=e,n=P(()=>({...t.item,target:t.item.target??(i.value?`_blank`:void 0)})),r=s(),i=P(()=>r.embedded!=null);return(t,r)=>(c(),M(aa,{item:n.value,screen:e.screenMenu},null,8,[`item`,`screen`]))}});Te();var Eo={extends:ja,async enhanceApp({app:e}){e.component(`EmbeddedHylimoEditor`,Pa),e.component(`DiagramExample`,La),e.component(`DiagramGallery`,Ka),e.component(`NavTeleportTarget`,Ja),e.component(`CustomNavBarMenuLink`,To),e.component(`Settings`,bo);{e.use(Co);let{lspPlugin:t}=await Ae(async()=>{let{lspPlugin:e}=await import(`./lspPlugin.BpPJPal4.js`);return{lspPlugin:e}},__vite__mapDeps([32,2,1,5,31,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,7,29,30]));e.use(t)}},Layout(){return se(ja.Layout,null,{"layout-bottom":()=>se(So)})}};export{Q as a,io as c,fi as d,cr as f,go as i,Za as l,So as n,ao as o,U as p,$ as r,ro as s,Eo as t,ya as u};