const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.Bg-Px_0O.js","assets/chunks/framework.8IHTcKJy.js","assets/chunks/rolldown-runtime.tkvu1Uhr.js","assets/chunks/es.Dijpp7iM.js","assets/chunks/HylimoEditor.C3HrGj7D.js","assets/chunks/language.BwStVXnO.js","assets/chunks/FileSaver.min.1FuELE_l.js","assets/chunks/onboardingRegistry.PCZFTCtv.js","assets/chunks/standaloneServices.DiDHL-xX.js","assets/chunks/textEditor.C8ndnHMg.js","assets/chunks/contextkeys.B2dlwGPc.js","assets/chunks/platformObservableUtils.CAckHMDs.js","assets/chunks/editorBrowser.DmF3LNhE.js","assets/chunks/languageConfiguration.BYgOsmBh.js","assets/chunks/tools.DZVGt4AN.js","assets/chunks/theme.B7oYdBkg.js","assets/chunks/diffEditorCommandsService.service.DO1Twg7C.js","assets/chunks/preferences.service.Ciclm7ti.js","assets/chunks/monaco-vscode-files-service-override.ECap2RDR.js","assets/chunks/extensions.B1gS3XpL.js","assets/chunks/extensionManagement.service.Ds9_ialZ.js","assets/chunks/jsonErrorMessages.CMfH421I.js","assets/chunks/monaco-vscode-extensions-service-override.CzJSO6Gf.js","assets/chunks/extensionsRegistry.Dk-Qkptb.js","assets/chunks/getIconClasses.C7130fON.js","assets/chunks/textMateTokenizationFeature.service.DvFgflQh.js","assets/chunks/workbenchThemeService.service.BQKXCtvA.js","assets/chunks/languageStatusService.service.Bnl4EA06.js","assets/chunks/languageService.BJexwAft.js","assets/chunks/semanticTokensConfig.a9c3J34T.js","assets/chunks/sizeService.service.OKhMdU0X.js","assets/chunks/vscode.CS9IDAId.js","assets/chunks/lspPlugin.C5bvFL50.js","assets/chunks/baseSizes.BHyvmrRq.js"])))=>i.map(i=>d[i]);
import{$ as se,$t as F,A as fe,At as V,Bt as i,C as a,Ct as o,Dt as s,E as c,Ft as l,Gt as u,Ht as d,It as M,J,Jt as m,Kt as h,L as g,Lt as ee,Mt as _,N as te,Nt as ne,O,Ot as y,P as re,Q as ie,Qt as b,R as ae,Rt as x,St as S,T as oe,Tt as e,Ut as C,Vt as w,X,Xt as E,Yt as D,Z,Zt as ce,_t as k,an,at,bt as A,cn as I,dn,dt,et,f,g as me,gn as N,gt as P,h as he,hn,i as t,in as _e,j,jt as pe,kt as n,lt,m as ct,mn as L,mt,on as R,pn as z,pt as B,q as ue,qt as ot,r,rn,rt,sn,t as ft,tt,ut,v as pt,vt as H,wt as it,y as ht,yt as U,zt as gt}from"./framework.8IHTcKJy.js";var W=a;function _t(e){return e.startsWith(`/`)?e:`/${e}`}function en(e,t,n){return n===void 0?!!e&&ie(e)||t===`_blank`:n}function tn(e){let{pathname:t,search:n,hash:r,protocol:i}=new URL(e,`http://a.com`);if(ie(e)||e.startsWith(`#`)||!i.startsWith(`http`)||!rt(t))return e;let{site:a}=W(),o=t.endsWith(`/`)||t.endsWith(`.html`)?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,a.value.cleanUrls?``:`.html`)}${n}${r}`);if(et(a.value.base)&&!a.value.cleanUrls){let e=o.replace(/[?#].*$/,``);e.endsWith(`/`)&&(o=e+`index.html`+o.slice(e.length))}return ht(o)}function nn(e,t){if(Array.isArray(e))return le(e);if(e==null)return[];t=_t(t);let n=Object.keys(e).sort((e,t)=>t.split(`/`).length-e.split(`/`).length).find(e=>t.startsWith(_t(e))),r=n?e[n]??[]:[];return Array.isArray(r)?le(r):le(r.items,r.base)}function st(e,t,n,r=!1){return Array.isArray(n)?n.some(n=>st(e,t,n,r)):n.link&&Z(e,t,n.link,!1,r)?!0:n.items?st(e,t,n.items,r):!1}function le(e,t){return[...e].map(e=>{let n={...e},r=n.base||t;return r&&n.link&&!ie(n.link)&&(n.link=r+n.link.replace(/^\//,r.endsWith(`/`)?``:`/`)),n.items&&=le(n.items,r),n})}var on=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,nt=[];function cn(e){return typeof e.outline==`object`&&!Array.isArray(e.outline)&&e.outline.label||`On this page`}var G=R(!1);function ln(e){let t=f(),n=R(!1),r=P(()=>e.value.collapsed!=null),i=P(()=>!!e.value.link),a=R(!1),o=R(!1);function s(r=!1){e.value.link?a.value=Z(t.data.relativePath,t.hash,e.value.link,!1,r):a.value=!1,a.value?(o.value=!0,pe(()=>n.value=!1)):e.value.items?(o.value=st(t.data.relativePath,t.hash,e.value.items,r),o.value&&pe(()=>n.value=!1)):o.value=!1}s(!0),D([e,t],()=>s()),l(()=>s());let c=P(()=>e.value.link?Z(t.data.relativePath,t.hash,e.value.link):!1),u=P(()=>!!(e.value.items&&e.value.items.length));return E(()=>{n.value=!!(r.value&&e.value.collapsed)}),{collapsed:n,collapsible:r,isLink:i,isActiveLink:a,isCurrentLink:c,hasActiveLink:o,hasChildren:u,toggle:function(){r.value&&(n.value=!n.value)}}}var un=I([]),K=I([]),de=te(`(min-width: 60rem)`);function q(){let{frontmatter:e,theme:t}=W(),n=P(()=>!!(e.value.isHome??e.value.layout===`home`)),r=P(()=>e.value.sidebar!==!1&&K.value.length>0&&!n.value),i=P(()=>r.value&&de.value),a=P(()=>r.value?function(e){let t=[],n=0;for(let r of e){if(r.items){n=t.push(r);continue}let e=t[n];e||(e={items:[]},t.push(e)),e.items?.push(r)}return t}(K.value):[]),o=P(()=>n.value?!1:e.value.aside==null?t.value.aside!==!1:!!e.value.aside),s=P(()=>o.value?e.value.aside==null?t.value.aside===`left`:e.value.aside===`left`:!1),c=P(()=>un.value.length>0);return{isHome:n,sidebar:sn(K),sidebarGroups:a,hasSidebar:r,isSidebarEnabled:i,hasAside:o,leftAside:s,headers:sn(un),hasLocalNav:c}}function fn({closeSidebar:e}){let{theme:t,page:n,frontmatter:r}=W();D(()=>[n.value.relativePath,t.value.sidebar],([e,t])=>{let n=t?nn(t,e):[];JSON.stringify(n)!==JSON.stringify(K.value)&&(K.value=n)},{immediate:!0,deep:!0,flush:`sync`}),me(()=>{un.value=function(e){return function(e,t){if(t===!1)return[];let n=(typeof t==`object`&&!Array.isArray(t)?t.level:t)||2,[r,i]=typeof n==`number`?[n,n]:n===`deep`?[2,6]:n;return function(e,t,n){nt.length=0;let r=[],i=[];return e.forEach(e=>{let a={...e,children:[]},o=i[i.length-1];for(;o&&o.level>=a.level;)i.pop(),o=i[i.length-1];a.element.classList.contains(`ignore-header`)||o&&`shouldIgnore`in o?i.push({level:a.level,shouldIgnore:!0}):a.level>n||a.level<t||(nt.push({element:a.element,link:a.link}),o?o.children.push(a):r.push(a),i.push(a))}),r}(e,r,i)}([...document.querySelectorAll(`.VPDoc h1, .VPDoc h2, .VPDoc h3, .VPDoc h4, .VPDoc h5, .VPDoc h6`)].filter(e=>e.id&&e.hasChildNodes()).map(e=>{let t=Number(e.tagName[1]);return{element:e,title:function(e){let t=``;for(let n of e.childNodes)if(n.nodeType===1){if(on.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}(e),link:`#`+e.id,level:t}}),e)}(r.value.outline??t.value.outline)});let i=f();D(()=>i.path,e),D(de,e),function(e){let t;E(()=>{t=G.value?document.activeElement:void 0}),l(()=>{window.addEventListener(`keyup`,n)}),M(()=>{window.removeEventListener(`keyup`,n)});function n(n){n.key===`Escape`&&G.value&&(e(),t?.focus())}}(e)}var pn=Symbol(`layout-info`),mn={__name:`VPBadge`,props:{text:{type:String,required:!1},type:{type:String,required:!1,default:`tip`}},setup(e){return(t,n)=>(x(),A(`span`,{class:L([`VPBadge`,e.type]),dir:`auto`},[w(t.$slots,`default`,{},()=>[S(N(e.text),1)])],2))}},ge={key:0,class:`VPBackdrop`},gn=t({__name:`VPBackdrop`,props:{show:{type:Boolean,required:!0}},setup(e){return(t,n)=>(x(),H(at,{name:`fade`},{default:b(()=>[e.show?(x(),A(`div`,ge)):U(``,!0)]),_:1}))}},[[`__scopeId`,`data-v-cbc1b13d`]]);function _n({linkToCorrespondingPage:e=!1}={}){let t=W(),n=f(),{site:r,localeIndex:i}=t,a=P(()=>({label:r.value.locales[i.value]?.label,link:r.value.locales[i.value]?.link||(i.value===`root`?`/`:`/${i.value}/`)}));return{currentLang:a,localeLinks:P(()=>Object.entries(r.value.locales).flatMap(([r,i])=>a.value.label===i.label?[]:{text:i.label,link:er(t,n,{targetLocale:r,targetLocaleLink:i.link||(r===`root`?`/`:`/${r}/`),currentLocaleLink:a.value.link,linkToCorrespondingPage:e}),lang:i.lang,dir:i.dir}))}}function er(e,t,{targetLocale:n,targetLocaleLink:r,currentLocaleLink:i,linkToCorrespondingPage:a}){let{site:o,theme:s}=e,c=s.value.i18nRouting;return a&&typeof c==`function`?c(e,t,n):function(e,t,n,r){return t?e.replace(/\/$/,``)+_t(n.replace(/(^|\/)index\.md$/,`$1`).replace(/\.md$/,r?`.html`:``)):e}(r,c!==!1&&a,t.data.relativePath.slice(i.length-1),!o.value.cleanUrls)+t.query+t.hash}var tr={class:`NotFound`},nr={class:`code`},rr={class:`title`},ir={class:`quote`},ar={class:`action`},or=[`href`,`aria-label`],sr=t({__name:`NotFound`,setup(e){let{theme:t}=W(),{currentLang:n}=_n();return(e,r)=>(x(),A(`div`,tr,[k(`p`,nr,N(z(t).notFound?.code??`404`),1),k(`h1`,rr,[k(`bdi`,null,N(z(t).notFound?.title??`PAGE NOT FOUND`),1)]),r[0]||=k(`div`,{class:`divider`},null,-1),k(`blockquote`,ir,[k(`bdi`,null,N(z(t).notFound?.quote??`But if you don't change your direction, and if you keep looking, you may end up where you are heading.`),1)]),k(`div`,ar,[k(`a`,{class:`link`,href:z(ht)(z(t).notFound?.link??z(n).link),"aria-label":z(t).notFound?.linkLabel??`go to home`},[k(`bdi`,null,N(z(t).notFound?.linkText??`Take me home`),1)],8,or)])]))}},[[`__scopeId`,`data-v-aaca58ce`]]),cr={class:`VPDocAsideCarbonAds`},lr={__name:`VPDocAsideCarbonAds`,props:{carbonAds:{type:Object,required:!0}},setup(e){let t=()=>null;return(n,r)=>(x(),A(`div`,cr,[o(z(t),{"carbon-ads":e.carbonAds},null,8,[`carbon-ads`])]))}},ur=[`href`,`title`],dr=t({__name:`VPDocOutlineItem`,props:{headers:{type:Array,required:!0},root:{type:Boolean,required:!1}},setup(e){return(t,n)=>{let r=d(`VPDocOutlineItem`,!0);return x(),A(`ul`,{class:L([`VPDocOutlineItem`,e.root?`root`:`nested`])},[(x(!0),A(B,null,i(e.headers,({children:e,link:t,title:n})=>(x(),A(`li`,null,[k(`a`,{class:`outline-link`,href:t,title:n},[k(`bdi`,null,N(n),1)],8,ur),e?.length?(x(),H(r,{key:0,headers:e},null,8,[`headers`])):U(``,!0)]))),256))],2)}}},[[`__scopeId`,`data-v-e0e8121f`]]),fr={class:`content`},pr={"aria-level":`2`,class:`outline-title`,id:`doc-outline-aria-label`,role:`heading`},mr=t({__name:`VPDocAsideOutline`,setup(e){let{theme:t}=W(),n=m(`container`),r=m(`marker`),{headers:i,hasLocalNav:a}=q();return function(e,t){let n=te(`(min-width: 80rem)`),r=function(e,t){let n,r=!1;return()=>{n&&clearTimeout(n),r?n=window.setTimeout(e,t):(e(),(r=!0)&&window.setTimeout(()=>r=!1,t))}}(s,100),i=null,a=!1;l(()=>{requestAnimationFrame(s),window.addEventListener(`scroll`,r),e.value?.addEventListener(`click`,o)}),ee(()=>{c(location.hash)}),M(()=>{window.removeEventListener(`scroll`,r)});function o(e){if(!n.value)return;let t=e.target instanceof Element?e.target.closest(`a`)?.hash:null;t&&(a=!0,c(t))}function s(){if(!n.value)return;if(a){a=!1;return}let e=window.scrollY,t=window.innerHeight,r=document.body.offsetHeight,i=e+t-r>=0,o=nt.map(({element:e,link:t})=>({link:t,top:function(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}(e),scrollMarginTop:Number.parseFloat(getComputedStyle(e).scrollMarginTop)||0})).filter(({top:e})=>!Number.isNaN(e)).sort((e,t)=>e.top-t.top);if(!o.length||e<1){c(null);return}if(i){c(o.at(-1)?.link??null);return}let s=null;for(let{link:t,top:n,scrollMarginTop:r}of o){if(n>e+r+4)break;s=t}c(s)}function c(n){let r=n==null?null:e.value?.querySelector(`a[href$="${decodeURIComponent(n)}"]`)??null;r!==i&&(i?.classList.remove(`active`),i=r,r?(r.classList.add(`active`),t.value&&(t.value.style.top=r.offsetTop+(r.offsetParent?.offsetTop??0)+(r.offsetHeight-t.value.offsetHeight)/2+`px`,t.value.style.opacity=`1`),r.scrollIntoView({block:`nearest`,behavior:`smooth`})):t.value&&(t.value.style.top=``,t.value.style.opacity=`0`))}}(n,r),(e,s)=>(x(),A(`nav`,{"aria-labelledby":`doc-outline-aria-label`,class:L([`VPDocAsideOutline`,{"has-outline":z(a)}]),ref_key:`container`,ref:n},[k(`div`,fr,[k(`div`,{class:`outline-marker`,ref_key:`marker`,ref:r},null,512),k(`div`,pr,N(z(cn)(z(t))),1),o(dr,{headers:z(i),root:!0},null,8,[`headers`])])],2))}},[[`__scopeId`,`data-v-a66a529d`]]),hr={class:`VPDocAside`},gr=t({__name:`VPDocAside`,setup(e){let{theme:t}=W();return(e,n)=>(x(),A(`div`,hr,[w(e.$slots,`aside-top`,{},void 0,!0),w(e.$slots,`aside-outline-before`,{},void 0,!0),o(mr),w(e.$slots,`aside-outline-after`,{},void 0,!0),n[0]||=k(`div`,{class:`spacer`},null,-1),w(e.$slots,`aside-ads-before`,{},void 0,!0),z(t).carbonAds?(x(),H(lr,{key:0,"carbon-ads":z(t).carbonAds},null,8,[`carbon-ads`])):U(``,!0),w(e.$slots,`aside-ads-after`,{},void 0,!0),w(e.$slots,`aside-bottom`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-117643ad`]]),_r={class:`VPLastUpdated`},ei=[`datetime`],ti=t({__name:`VPDocFooterLastUpdated`,setup(e){let{theme:t,page:n,lang:r}=W(),{language:i}=re(),a=m(`timeRef`),o=P(()=>new Date(n.value.lastUpdated)),s=P(()=>o.value.toISOString()),c=I(``);return l(()=>{E(()=>{let e=t.value.lastUpdated?.formatOptions?.forceLocale?r.value:i.value;c.value=new Intl.DateTimeFormat(e,t.value.lastUpdated?.formatOptions??{dateStyle:`medium`,timeStyle:`medium`}).format(o.value),e&&r.value!==e?a.value?.setAttribute(`lang`,e):a.value?.removeAttribute(`lang`)})}),(e,n)=>(x(),A(`p`,_r,[k(`bdi`,null,N(z(t).lastUpdated?.text||`Last updated`)+`:`,1),k(`time`,{ref_key:`timeRef`,ref:a,dir:`auto`,datetime:s.value},N(c.value),9,ei)]))}},[[`__scopeId`,`data-v-6043a0aa`]]),p=t({__name:`VPLink`,props:{tag:{type:String,required:!1},href:{type:String,required:!1},noIcon:{type:Boolean,required:!1},external:{type:Boolean,required:!1,default:void 0},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=P(()=>t.tag??(t.href?`a`:`span`)),r=P(()=>en(t.href,t.target,t.external));return(t,i)=>(x(),H(C(n.value),{class:L([`VPLink`,{link:e.href,"vp-external-link-icon":r.value,"no-icon":e.noIcon}]),href:e.href?z(tn)(e.href):void 0,target:e.target??(r.value?`_blank`:void 0),rel:e.rel??(r.value?`noreferrer`:void 0)},{default:b(()=>[w(t.$slots,`default`,{},void 0,!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-e389e67b`]]),ni={key:0,class:`VPDocFooter`},ri={key:0,class:`edit-info`},ii={key:0,class:`edit-link`},ai={key:1,class:`last-updated`},oi={key:1,class:`prev-next`,"aria-labelledby":`doc-footer-aria-label`},si={class:`pager`},ci=[`innerHTML`],li={class:`title`},ui=[`innerHTML`],di={class:`pager`},fi=[`innerHTML`],pi={class:`title`},mi=[`innerHTML`],hi=t({__name:`VPDocFooter`,setup(e){let{theme:t,page:n,frontmatter:r}=W(),i=function(){let{theme:e,page:t}=W();return P(()=>{let{text:n=`Edit this page`,pattern:r=``}=e.value.editLink||{},i;return i=typeof r==`function`?r(t.value):r.replace(/:path/g,t.value.filePath),{url:i,text:n}})}(),a=function(){let{theme:e,page:t,frontmatter:n}=W();return P(()=>{let r=function(e,t){let n=new Set;return e.filter(e=>{let r=t(e);return!n.has(r)&&n.add(r)})}(function(e){let t=[];function n(e){for(let r of e)r.text&&r.link&&t.push({text:r.text,link:r.link,docFooterText:r.docFooterText,rel:r.rel,target:r.target}),r.items&&n(r.items)}return n(e),t}(nn(e.value.sidebar,t.value.relativePath)),e=>tt(e.link)),i=r.findIndex(e=>Z(t.value.relativePath,``,e.link,!1,!0)),a=e.value.docFooter?.prev===!1&&!n.value.prev||n.value.prev===!1,o=e.value.docFooter?.next===!1&&!n.value.next||n.value.next===!1;return{prev:a?void 0:{text:(typeof n.value.prev==`string`?n.value.prev:typeof n.value.prev==`object`?n.value.prev.text:void 0)??r[i-1]?.docFooterText??r[i-1]?.text,link:(typeof n.value.prev==`object`?n.value.prev.link:void 0)??r[i-1]?.link,target:(typeof n.value.prev==`object`?n.value.prev.target:void 0)??r[i-1]?.target,rel:(typeof n.value.prev==`object`?n.value.prev.rel:void 0)??r[i-1]?.rel},next:o?void 0:{text:(typeof n.value.next==`string`?n.value.next:typeof n.value.next==`object`?n.value.next.text:void 0)??r[i+1]?.docFooterText??r[i+1]?.text,link:(typeof n.value.next==`object`?n.value.next.link:void 0)??r[i+1]?.link,target:(typeof n.value.next==`object`?n.value.next.target:void 0)??r[i+1]?.target,rel:(typeof n.value.next==`object`?n.value.next.rel:void 0)??r[i+1]?.rel}}})}(),s=P(()=>t.value.editLink&&r.value.editLink!==!1),c=P(()=>n.value.lastUpdated),l=P(()=>s.value||c.value||a.value.prev||a.value.next);return(e,n)=>l.value?(x(),A(`footer`,ni,[w(e.$slots,`doc-footer-before`,{},void 0,!0),s.value||c.value?(x(),A(`div`,ri,[s.value?(x(),A(`div`,ii,[o(p,{class:`edit-link-button`,href:z(i).url,"no-icon":!0},{default:b(()=>[n[0]||=k(`span`,{class:`vpi-square-pen edit-link-icon`},null,-1),S(` `+N(z(i).text),1)]),_:1},8,[`href`])])):U(``,!0),c.value?(x(),A(`div`,ai,[o(ti)])):U(``,!0)])):U(``,!0),z(a).prev?.link||z(a).next?.link?(x(),A(`nav`,oi,[n[1]||=k(`span`,{class:`visually-hidden`,id:`doc-footer-aria-label`},`Pager`,-1),k(`div`,si,[z(a).prev?.link?(x(),H(p,{key:0,class:`pager-link prev`,href:z(a).prev.link,target:z(a).prev.target,rel:z(a).prev.rel},{default:b(()=>[k(`span`,{class:`desc`,innerHTML:z(t).docFooter?.prev||`Previous page`},null,8,ci),k(`span`,li,[k(`bdi`,{innerHTML:z(a).prev.text},null,8,ui)])]),_:1},8,[`href`,`target`,`rel`])):U(``,!0)]),k(`div`,di,[z(a).next?.link?(x(),H(p,{key:0,class:`pager-link next`,href:z(a).next.link,target:z(a).next.target,rel:z(a).next.rel},{default:b(()=>[k(`span`,{class:`desc`,innerHTML:z(t).docFooter?.next||`Next page`},null,8,fi),k(`span`,pi,[k(`bdi`,{innerHTML:z(a).next.text},null,8,mi)])]),_:1},8,[`href`,`target`,`rel`])):U(``,!0)])])):U(``,!0)])):U(``,!0)}},[[`__scopeId`,`data-v-d4be643d`]]),gi={class:`container`},_i={class:`aside-container`},ea={class:`aside-content`},ta={class:`content`},na={class:`content-container`},ra={class:`main`},ia=t({__name:`VPDoc`,setup(e){let{theme:t,site:n}=W(),r=f(),{hasSidebar:i,hasAside:a,leftAside:s}=q(),c=P(()=>(et(n.value.base)?`/`+r.path.slice(pt().length):r.path).replace(/[./]+/g,`_`).replace(/_html$/,``));return(e,n)=>{let r=d(`Content`);return x(),A(`div`,{class:L([`VPDoc`,{"has-sidebar":z(i),"has-aside":z(a)}])},[w(e.$slots,`doc-top`,{},void 0,!0),k(`div`,gi,[z(a)?(x(),A(`div`,{key:0,class:L([`aside`,{"left-aside":z(s)}])},[n[0]||=k(`div`,{class:`aside-curtain`},null,-1),k(`div`,_i,[k(`div`,ea,[o(gr,null,{"aside-top":b(()=>[w(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":b(()=>[w(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":b(()=>[w(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":b(()=>[w(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":b(()=>[w(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":b(()=>[w(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3})])])],2)):U(``,!0),k(`div`,ta,[k(`div`,na,[w(e.$slots,`doc-before`,{},void 0,!0),k(`main`,ra,[o(r,{class:L([`vp-doc`,[c.value,z(t).externalLinkIcon&&`external-link-icon-enabled`]])},null,8,[`class`])]),o(hi,null,{"doc-footer-before":b(()=>[w(e.$slots,`doc-footer-before`,{},void 0,!0)]),_:3}),w(e.$slots,`doc-after`,{},void 0,!0)])])]),w(e.$slots,`doc-bottom`,{},void 0,!0)],2)}}},[[`__scopeId`,`data-v-7c5b4cbc`]]),aa={},oa={class:`VPHomeContent vp-doc container`},sa=t(aa,[[`render`,function(e,t){return x(),A(`div`,oa,[w(e.$slots,`default`,{},void 0,!0)])}],[`__scopeId`,`data-v-352af9d5`]]),ca=[`src`,`alt`],la=t(Object.assign({inheritAttrs:!1},{__name:`VPImage`,props:{image:{type:[String,Object],required:!0},alt:{type:String,required:!1}},setup(e){return(t,n)=>{let r=d(`VPImage`,!0);return e.image?(x(),A(B,{key:0},[typeof e.image==`string`||`src`in e.image?(x(),A(`img`,V({key:0,class:`VPImage`},typeof e.image==`string`?t.$attrs:{...e.image,...t.$attrs},{src:z(ht)(typeof e.image==`string`?e.image:e.image.src),alt:e.alt??(typeof e.image==`string`?``:e.image.alt||``)}),null,16,ca)):(x(),A(B,{key:1},[o(r,V({class:`dark`,image:e.image.dark,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`]),o(r,V({class:`light`,image:e.image.light,alt:e.alt??e.image.alt},t.$attrs),null,16,[`image`,`alt`])],64))],64)):U(``,!0)}}}),[[`__scopeId`,`data-v-ee2305b6`]]),ua={class:`box`},da={key:0,class:`icon`},fa=[`innerHTML`],pa={class:`title`},ma=[`innerHTML`],ha={key:3,class:`details`},ga=[`innerHTML`],_a={key:4,class:`details`},eo=[`innerHTML`],to={key:5,class:`link-text`},no={class:`link-text-value`},ro=t({__name:`VPFeature`,props:{icon:{type:[String,Object],required:!1},title:{type:String,required:!0},details:{type:String,required:!1},link:{type:String,required:!1},linkText:{type:String,required:!1},rel:{type:String,required:!1},target:{type:String,required:!1}},setup(e){return(t,n)=>(x(),H(p,{class:`VPFeature`,href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?`a`:`div`},{default:b(()=>[k(`article`,ua,[typeof e.icon==`object`&&e.icon.wrap?(x(),A(`div`,da,[o(la,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])])):typeof e.icon==`object`?(x(),H(la,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,[`image`,`alt`,`height`,`width`])):e.icon?(x(),A(`div`,{key:2,class:`icon`,innerHTML:e.icon},null,8,fa)):U(``,!0),k(`h2`,pa,[k(`bdi`,{innerHTML:e.title},null,8,ma)]),Array.isArray(e.details)?(x(),A(`ul`,ha,[(x(!0),A(B,null,i(e.details,e=>(x(),A(`li`,{key:e},[k(`bdi`,{innerHTML:e},null,8,ga)]))),128))])):e.details?(x(),A(`p`,_a,[k(`bdi`,{innerHTML:e.details},null,8,eo)])):U(``,!0),e.linkText?(x(),A(`div`,to,[k(`p`,no,[k(`bdi`,null,N(e.linkText),1),n[0]||=S(` `,-1),n[1]||=k(`span`,{class:`vpi-arrow-right link-text-icon`},null,-1)])])):U(``,!0)])]),_:1},8,[`href`,`rel`,`target`,`tag`]))}},[[`__scopeId`,`data-v-d3488d93`]]),io={key:0,class:`VPFeatures`},ao={class:`container`},oo={class:`items`},so=t({__name:`VPFeatures`,props:{features:{type:Array,required:!0}},setup(e){let t=e,n=P(()=>{let e=t.features.length;if(e){if(e===2)return`grid-2`;if(e===3)return`grid-3`;if(e%3==0)return`grid-6`;if(e>3)return`grid-4`}});return(t,r)=>e.features?(x(),A(`div`,io,[k(`div`,ao,[k(`ul`,oo,[(x(!0),A(B,null,i(e.features,e=>(x(),A(`li`,{key:e.title,class:L([`item`,[n.value]])},[o(ro,{icon:e.icon,title:e.title,details:e.details,link:e.link,"link-text":e.linkText,rel:e.rel,target:e.target},null,8,[`icon`,`title`,`details`,`link`,`link-text`,`rel`,`target`])],2))),128))])])])):U(``,!0)}},[[`__scopeId`,`data-v-aff0b625`]]),co={__name:`VPHomeFeatures`,setup(e){let{frontmatter:t}=W();return(e,n)=>z(t).features?(x(),H(so,{key:0,class:`VPHomeFeatures`,features:z(t).features},null,8,[`features`])):U(``,!0)}},lo=t({__name:`VPButton`,props:{tag:{type:String,required:!1},size:{type:String,required:!1,default:`medium`},theme:{type:String,required:!1,default:`brand`},text:{type:String,required:!1},href:{type:String,required:!1},target:{type:String,required:!1},rel:{type:String,required:!1}},setup(e){let t=e,n=P(()=>t.href&&J.test(t.href)),r=P(()=>t.tag||(t.href?`a`:`button`));return(i,a)=>(x(),H(C(r.value),{class:L([`VPButton no-icon`,[e.size,e.theme]]),href:e.href?z(tn)(e.href):void 0,target:t.target??(n.value?`_blank`:void 0),rel:t.rel??(n.value?`noreferrer`:void 0)},{default:b(()=>[w(i.$slots,`default`,{},()=>[S(N(e.text),1)],!0)]),_:3},8,[`class`,`href`,`target`,`rel`]))}},[[`__scopeId`,`data-v-b26d7e87`]]),uo={class:`container`},fo={class:`main`},po={class:`heading`},mo=[`innerHTML`],ho=[`innerHTML`],go={key:0,class:`tagline`},_o=[`innerHTML`],es={key:0,class:`actions`},ts={key:0,class:`image`},ns={class:`image-container`},rs=t({__name:`VPHero`,props:{name:{type:String,required:!1},text:{type:String,required:!1},tagline:{type:String,required:!1},image:{type:[String,Object],required:!1},actions:{type:Array,required:!1}},setup(e){let{heroImageSlotExists:t}=y(pn,{heroImageSlotExists:P(()=>!1)});return(n,r)=>(x(),A(`div`,{class:L([`VPHero`,{"has-image":e.image||z(t)}])},[k(`div`,uo,[k(`div`,fo,[w(n.$slots,`home-hero-info-before`,{},void 0,!0),w(n.$slots,`home-hero-info`,{},()=>[k(`h1`,po,[e.name?(x(),A(`span`,{key:0,dir:`auto`,innerHTML:e.name,class:`name clip`},null,8,mo)):U(``,!0),e.text?(x(),A(`span`,{key:1,dir:`auto`,innerHTML:e.text,class:`text`},null,8,ho)):U(``,!0)]),e.tagline?(x(),A(`p`,go,[k(`bdi`,{innerHTML:e.tagline},null,8,_o)])):U(``,!0)],!0),w(n.$slots,`home-hero-info-after`,{},void 0,!0),e.actions?(x(),A(`div`,es,[w(n.$slots,`home-hero-actions-before-actions`,{},void 0,!0),(x(!0),A(B,null,i(e.actions,e=>(x(),A(`div`,{key:e.link,class:`action`},[o(lo,{tag:`a`,size:`medium`,theme:e.theme,text:e.text,href:e.link,target:e.target,rel:e.rel},null,8,[`theme`,`text`,`href`,`target`,`rel`])]))),128))])):U(``,!0),w(n.$slots,`home-hero-actions-after`,{},void 0,!0)]),e.image||z(t)?(x(),A(`div`,ts,[k(`div`,ns,[r[0]||=k(`div`,{class:`image-bg`},null,-1),w(n.$slots,`home-hero-image`,{},()=>[e.image?(x(),H(la,{key:0,class:`image-src`,image:e.image},null,8,[`image`])):U(``,!0)],!0)])])):U(``,!0)])],2))}},[[`__scopeId`,`data-v-a8344c8a`]]),is={__name:`VPHomeHero`,setup(e){let{frontmatter:t}=W();return(e,n)=>z(t).hero?(x(),H(rs,{key:0,class:`VPHomeHero`,name:z(t).hero.name,text:z(t).hero.text,tagline:z(t).hero.tagline,image:z(t).hero.image,actions:z(t).hero.actions},{"home-hero-info-before":b(()=>[w(e.$slots,`home-hero-info-before`)]),"home-hero-info":b(()=>[w(e.$slots,`home-hero-info`)]),"home-hero-info-after":b(()=>[w(e.$slots,`home-hero-info-after`)]),"home-hero-actions-after":b(()=>[w(e.$slots,`home-hero-actions-after`)]),"home-hero-actions-before-actions":b(()=>[w(e.$slots,`home-hero-actions-before-actions`)]),"home-hero-image":b(()=>[w(e.$slots,`home-hero-image`)]),_:3},8,[`name`,`text`,`tagline`,`image`,`actions`])):U(``,!0)}},as=t({__name:`VPHome`,setup(e){let{frontmatter:t,theme:n}=W();return(e,r)=>{let i=d(`Content`);return x(),A(`div`,{class:L([`VPHome`,{"external-link-icon-enabled":z(n).externalLinkIcon}])},[w(e.$slots,`home-hero-before`,{},void 0,!0),o(is,null,{"home-hero-info-before":b(()=>[w(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":b(()=>[w(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":b(()=>[w(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":b(()=>[w(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":b(()=>[w(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":b(()=>[w(e.$slots,`home-hero-image`,{},void 0,!0)]),_:3}),w(e.$slots,`home-hero-after`,{},void 0,!0),w(e.$slots,`home-features-before`,{},void 0,!0),o(co),w(e.$slots,`home-features-after`,{},void 0,!0),z(t).markdownStyles===!1?(x(),H(i,{key:1})):(x(),H(sa,{key:0},{default:b(()=>[o(i)]),_:1}))],2)}}},[[`__scopeId`,`data-v-c6199a69`]]),os={},ss={class:`VPPage`},cs=t(os,[[`render`,function(e,t){let n=d(`Content`);return x(),A(`div`,ss,[w(e.$slots,`page-top`),o(n),w(e.$slots,`page-bottom`)])}]]),ls=t({__name:`VPContent`,setup(e){let{page:t,frontmatter:n}=W(),{isHome:r,hasSidebar:i}=q();function a(e){return typeof C(e)!=`string`}return(e,s)=>(x(),A(`div`,{class:L([`VPContent`,{"has-sidebar":z(i),"is-home":z(r)}]),id:`VPContent`},[z(t).isNotFound?w(e.$slots,`not-found`,{},()=>[o(sr)],!0,0):z(n).layout===`page`&&!a(`page`)?(x(),H(cs,{key:1},{"page-top":b(()=>[w(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":b(()=>[w(e.$slots,`page-bottom`,{},void 0,!0)]),_:3})):z(n).layout===`home`&&!a(`home`)?(x(),H(as,{key:2},{"home-hero-before":b(()=>[w(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":b(()=>[w(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":b(()=>[w(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":b(()=>[w(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":b(()=>[w(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":b(()=>[w(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":b(()=>[w(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":b(()=>[w(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":b(()=>[w(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":b(()=>[w(e.$slots,`home-features-after`,{},void 0,!0)]),_:3})):(!z(n).layout||z(n).layout===`doc`)&&!a(`doc`)?(x(),H(ia,{key:3},{"doc-top":b(()=>[w(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":b(()=>[w(e.$slots,`doc-bottom`,{},void 0,!0)]),"doc-footer-before":b(()=>[w(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":b(()=>[w(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":b(()=>[w(e.$slots,`doc-after`,{},void 0,!0)]),"aside-top":b(()=>[w(e.$slots,`aside-top`,{},void 0,!0)]),"aside-outline-before":b(()=>[w(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":b(()=>[w(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":b(()=>[w(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":b(()=>[w(e.$slots,`aside-ads-after`,{},void 0,!0)]),"aside-bottom":b(()=>[w(e.$slots,`aside-bottom`,{},void 0,!0)]),_:3})):(x(),H(C(z(n).layout||`doc`),{key:4}))],2))}},[[`__scopeId`,`data-v-9995aa1a`]]),us={class:`container`},ds={key:0,class:`message`},fs=[`innerHTML`],ps={key:1,class:`copyright`},ms=[`innerHTML`],hs=t({__name:`VPFooter`,setup(e){let{theme:t,frontmatter:n}=W(),{hasSidebar:r}=q();return(e,i)=>z(t).footer&&z(n).footer!==!1?(x(),A(`footer`,{key:0,class:L([`VPFooter`,{"has-sidebar":z(r)}])},[k(`div`,us,[z(t).footer.message?(x(),A(`p`,ds,[k(`bdi`,{innerHTML:z(t).footer.message},null,8,fs)])):U(``,!0),z(t).footer.copyright?(x(),A(`p`,ps,[k(`bdi`,{innerHTML:z(t).footer.copyright},null,8,ms)])):U(``,!0)])],2)):U(``,!0)}},[[`__scopeId`,`data-v-f871aebe`]]),gs=X&&(/iP(?:ad|hone|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1),_s=new Set([` `,`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),Y={capture:!0,passive:!1};function T(e){`touches`in e&&e.touches.length>1||function(e){let t=e instanceof Element?e:null;for(;t&&t!==document.body;){let{overflowX:e,overflowY:n}=getComputedStyle(t);if((n===`auto`||n===`scroll`)&&t.scrollHeight>t.clientHeight||(e===`auto`||e===`scroll`)&&t.scrollWidth>t.clientWidth)return!0;t=t.parentElement}return!1}(e.target)||e.preventDefault()}function ec(e){if(e.metaKey||e.ctrlKey||e.altKey||!_s.has(e.key))return;let t=e.target;t instanceof HTMLElement&&(t.isContentEditable||t.matches(`input, textarea, select`))||T(e)}var tc=0,nc=0,rc,ic;function ac(){let e=I(!1),t=!1;function n(){e.value&&=(t?--nc>0||(document.removeEventListener(`wheel`,T,Y),document.removeEventListener(`touchmove`,T,Y),document.removeEventListener(`keydown`,ec,Y)):--tc>0||(gs&&document.removeEventListener(`touchmove`,T,Y),document.body.style.overflow=rc??``,ic!==void 0&&(document.documentElement.style.scrollbarGutter=ic),rc=ic=void 0),!1)}return rn(n),P({get:()=>e.value,set:r=>r?function(){if(e.value)return;let n=window.innerWidth>document.documentElement.clientWidth;(t=n&&!CSS.supports(`scrollbar-gutter`,`stable`))?++nc>1||(document.addEventListener(`wheel`,T,Y),document.addEventListener(`touchmove`,T,Y),document.addEventListener(`keydown`,ec,Y)):function(e){if(++tc>1)return;let t=document.documentElement;e&&!getComputedStyle(t).scrollbarGutter.includes(`stable`)&&(ic=t.style.scrollbarGutter,t.style.scrollbarGutter=`stable`),rc=document.body.style.overflow,document.body.style.overflow=`hidden`,gs&&document.addEventListener(`touchmove`,T,Y)}(n),e.value=!0}():n()})}var oc=[`aria-expanded`,`aria-controls`],sc={class:`menu-text`},cc=[`id`],lc={class:`header`},uc={class:`outline`},dc=t({__name:`VPLocalNavOutlineDropdown`,props:{headers:{type:Array,required:!0},navHeight:{type:Number,required:!0}},setup(e){let t=e,{theme:n}=W(),r=R(!1),i=R(0),a=m(`main`),s=m(`items`),c=u(),l=ac();function d(e){a.value?.contains(e.target)||(r.value=!1)}D(r,e=>{l.value=e,e?document.addEventListener(`click`,d):document.removeEventListener(`click`,d)}),O(`Escape`,()=>{r.value=!1}),me(()=>{r.value=!1});function M(){r.value=!r.value,i.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function J(e){e.target.classList.contains(`outline-link`)&&(s.value&&(s.value.style.transition=`none`),pe(()=>{r.value=!1}))}function h(){r.value=!1,window.scrollTo({top:0,left:0,behavior:`smooth`})}return(t,l)=>(x(),A(`div`,{ref_key:`main`,ref:a,class:`VPLocalNavOutlineDropdown`,style:hn({"--vp-vh":i.value+`px`}),"data-allow-mismatch":`style`},[e.headers.length>0?(x(),A(`button`,{key:0,type:`button`,"aria-expanded":r.value,"aria-controls":z(c),class:L({open:r.value}),onClick:M},[k(`span`,sc,N(z(cn)(z(n))),1),l[0]||=k(`span`,{class:`vpi-chevron-right icon`,"aria-hidden":`true`},null,-1)],10,oc)):(x(),A(`button`,{key:1,type:`button`,onClick:h},N(z(n).returnToTopLabel||`Return to top`),1)),o(at,{name:`flyout`},{default:b(()=>[r.value?(x(),A(`div`,{key:0,ref_key:`items`,ref:s,id:z(c),class:`items`,onClick:J},[k(`div`,lc,[k(`a`,{class:`top-link`,href:`#`,onClick:h},N(z(n).returnToTopLabel||`Return to top`),1)]),k(`div`,uc,[o(dr,{headers:e.headers},null,8,[`headers`])])],8,cc)):U(``,!0)]),_:1})],4))}},[[`__scopeId`,`data-v-b8450a51`]]),fc={class:`container`},pc=[`aria-expanded`],mc={class:`menu-text`},hc=t({__name:`VPLocalNav`,props:{open:{type:Boolean,required:!0}},emits:[`open-menu`],setup(e){let{theme:t}=W(),{isHome:n,hasSidebar:r,headers:i,hasLocalNav:a}=q(),{y:s}=ae(),c=R(0);l(()=>{let e=document.createElement(`div`);e.style.cssText=`position: absolute; visibility: hidden; height: var(--vp-nav-height)`,document.body.appendChild(e),c.value=e.offsetHeight,e.remove()});let u=P(()=>s.value>=c.value);return(s,l)=>!z(n)&&(z(a)||z(r)||u.value)?(x(),A(`div`,{key:0,class:L([`VPLocalNav`,{"has-sidebar":z(r),empty:!z(a),fixed:!z(a)&&!z(r)}])},[k(`div`,fc,[z(r)?(x(),A(`button`,{key:0,type:`button`,class:`menu`,"aria-expanded":e.open,"aria-controls":`VPSidebarNav`,onClick:l[0]||=e=>s.$emit(`open-menu`)},[l[1]||=k(`span`,{class:`vpi-text-align-start menu-icon`,"aria-hidden":`true`},null,-1),k(`span`,mc,N(z(t).sidebarMenuLabel||`Menu`),1)],8,pc)):U(``,!0),o(dc,{headers:z(i),navHeight:c.value},null,8,[`headers`,`navHeight`])])],2)):U(``,!0)}},[[`__scopeId`,`data-v-62839282`]]),gc=R(!1),_c=I(null);function el(){gc.value=!0}function tl(){gc.value=!1}function nl(){gc.value?tl():el()}var rl=!1;function il(){if(X&&!rl){rl=!0;let e=te(`(min-width: 48rem)`);ue(e,tl);let t=f();D(()=>t.path,tl)}return{isScreenOpen:gc,screenTriggerEl:_c,openScreen:el,closeScreen:tl,toggleScreen:nl}}function al(){let{site:e}=W();return P(()=>!!e.value.appearance&&e.value.appearance!==`force-dark`&&e.value.appearance!==`force-auto`)}function ol(e){let t=f(),n=P(()=>{let{link:n}=dn(e);return typeof n==`function`?n(t.data):n});return{href:n,isActiveLink:P(()=>{let{activeMatch:r}=dn(e);return Z(t.data.relativePath,t.hash,r||n.value,!!r)}),isCurrentLink:P(()=>Z(t.data.relativePath,t.hash,n.value))}}var sl=Symbol(`nav`),cl=Symbol(`nav-screen`),ll=[`translations`,`appearance`,`socialLinks`],ul={visibleItemCount:1/0,translations:!0,appearance:!0,socialLinks:!0},dl=24,fl=48,pl=Symbol(`nav-overflow`);function ml(){return y(pl,null)}var hl={},gl={class:`VPSwitch`,type:`button`,role:`switch`},_l={class:`check`},eu={key:0,class:`icon`},tu=t(hl,[[`render`,function(e,t){return x(),A(`button`,gl,[k(`span`,_l,[e.$slots.default?(x(),A(`span`,eu,[w(e.$slots,`default`,{},void 0,!0)])):U(``,!0)])])}],[`__scopeId`,`data-v-05c53074`]]),nu=t({__name:`VPSwitchAppearance`,setup(e){let{isDark:t,theme:n}=W(),r=y(`toggle-appearance`,()=>{t.value=!t.value}),i=R(``);return ce(()=>{i.value=t.value?n.value.lightModeSwitchTitle||`Switch to light theme`:n.value.darkModeSwitchTitle||`Switch to dark theme`}),(e,a)=>(x(),H(tu,{title:i.value,class:`VPSwitchAppearance`,"aria-label":z(n).darkModeSwitchLabel||`Appearance`,"aria-checked":z(t),onClick:z(r)},{default:b(()=>[...a[0]||=[k(`span`,{class:`vpi-sun sun`,"aria-hidden":`true`},null,-1),k(`span`,{class:`vpi-moon moon`,"aria-hidden":`true`},null,-1)]]),_:1},8,[`title`,`aria-label`,`aria-checked`,`onClick`]))}},[[`__scopeId`,`data-v-b1dd21f5`]]),ru=[`id`],iu=t({__name:`VPNavAppearance`,props:{row:{type:Boolean,required:!1},screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=W(),n=al(),r=e.row?null:ml(),i=P(()=>!!r&&!r.state.appearance),a=u();return(s,c)=>z(n)?(x(),A(`div`,{key:0,class:L([`VPNavAppearance`,[e.row?e.screen?`VPNavScreenAppearance`:`menu-appearance`:`VPNavBarAppearance`,{collapsed:i.value}]]),ref:e=>z(r)?.setClusterEl(`appearance`,e)},[e.row?(x(),A(`p`,{key:0,id:z(a),class:`text`},N(z(t).darkModeSwitchLabel||`Appearance`),9,ru)):U(``,!0),o(nu,{"aria-labelledby":e.row?z(a):void 0},null,8,[`aria-labelledby`])],2)):U(``,!0)}},[[`__scopeId`,`data-v-4226adf4`]]),au=R(),ou=!1,su=0;function cu(){au.value=document.activeElement}var lu={class:`VPMenuLink`},uu=[`innerHTML`],v=t(Object.assign({inheritAttrs:!1},{__name:`VPMenuLink`,props:{item:{type:null,required:!0},rel:{type:String,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=ol(()=>t.item),a=y(cl,!1),s=y(sl,null);function c(){a&&s?.closeScreen()}return(s,l)=>(x(),A(`li`,lu,[o(p,V(s.$attrs,{class:{active:z(r),VPNavScreenMenuGroupLink:z(a)},"aria-current":z(i)?`page`:void 0,href:z(n),target:e.item.target,rel:t.rel??e.item.rel,"no-icon":e.item.noIcon,onClick:c}),{default:b(()=>[k(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,uu)]),_:1},16,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`])]))}}),[[`__scopeId`,`data-v-04e469d3`]]),du={key:0,class:`title`},fu=t({__name:`VPMenuGroup`,props:{text:{type:String,required:!1},items:{type:Array,required:!0}},setup(e){let t=e,n=y(cl,!1),r=P(()=>t.items.some(e=>!(`link`in e)&&!(`component`in e)));return(t,a)=>{let o=d(`VPMenuGroup`,!0);return x(),A(`li`,{class:L([`VPMenuGroup`,{VPNavScreenMenuGroupSection:z(n)}])},[e.text?(x(),A(`p`,du,N(e.text),1)):U(``,!0),k(`ul`,{class:L({"sub-groups":r.value})},[(x(!0),A(B,null,i(e.items,e=>(x(),A(B,{key:JSON.stringify(e)},[`link`in e?(x(),H(v,{key:0,item:e},null,8,[`item`])):`component`in e?(x(),H(C(e.component),V({key:1,ref_for:!0},e.props,{"screen-menu":z(n)||void 0,menu:!z(n)||void 0}),null,16,[`screen-menu`,`menu`])):(x(),H(o,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],2)],2)}}},[[`__scopeId`,`data-v-6e3b89b3`]]),pu={class:`VPMenu`},mu={key:0,class:`items`},hu=t({__name:`VPMenu`,props:{items:{type:Array,required:!1}},setup(e){return(t,n)=>(x(),A(`div`,pu,[e.items?(x(),A(`ul`,mu,[(x(!0),A(B,null,i(e.items,e=>(x(),A(B,{key:JSON.stringify(e)},[`link`in e?(x(),H(v,{key:0,item:e},null,8,[`item`])):`component`in e?(x(),H(C(e.component),V({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(x(),H(fu,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):U(``,!0),w(t.$slots,`default`,{},void 0,!0)]))}},[[`__scopeId`,`data-v-a835e0c5`]]),gu=[`aria-expanded`,`aria-controls`,`aria-label`],_u={key:0,class:`text`},ed=[`innerHTML`],td={key:1,class:`vpi-ellipsis icon`,"aria-hidden":`true`},nd=[`id`],rd=t({__name:`VPFlyout`,props:{icon:{type:String,required:!1},button:{type:String,required:!1},label:{type:String,required:!1},items:{type:Array,required:!1}},setup(e){let t=R(!1),n=m(`el`),r=m(`buttonEl`),i=m(`menuEl`),a=u();{let e={el:n,onBlur:h},t=R(!1);if(X){!ou&&(document.addEventListener(`focusin`,cu),ou=!0,au.value=document.activeElement),su++;let n=D(au,n=>{n===e.el.value||e.el.value?.contains(n)?(t.value=!0,e.onFocus?.()):(t.value=!1,e.onBlur?.())});M(()=>{n(),--su||(document.removeEventListener(`focusin`,cu),ou=!1)})}an(t)}let s=f();D(()=>s.path,h);let c=!1;function l(e){e.pointerType===`mouse`&&(t.value||(t.value=!0,c=!0))}function d(e){if(e.pointerType!==`mouse`)return;let t=e.relatedTarget;t&&(r.value?.contains(t)||i.value?.contains(t))||h()}function J(){t.value&&c?c=!1:(c=!1,t.value=!t.value)}function h(){t.value=!1,c=!1}return O(`Escape`,()=>{if(!t.value)return;let e=n.value?.contains(document.activeElement);h(),e&&n.value?.querySelector(`button`)?.focus()}),j(`pointerdown`,e=>{t.value&&n.value&&!n.value.contains(e.target)&&h()}),(s,c)=>(x(),A(`div`,{class:`VPFlyout`,ref_key:`el`,ref:n},[k(`button`,{ref_key:`buttonEl`,ref:r,type:`button`,class:`button`,"aria-expanded":t.value,"aria-controls":z(a),"aria-label":e.label,onPointerenter:l,onPointerleave:d,onClick:J},[e.button||e.icon?(x(),A(`span`,_u,[e.icon?(x(),A(`span`,{key:0,class:L([e.icon,`option-icon`]),"aria-hidden":`true`},null,2)):U(``,!0),e.button?(x(),A(`span`,{key:1,dir:`auto`,innerHTML:e.button},null,8,ed)):U(``,!0),c[0]||=k(`span`,{class:`vpi-chevron-down text-icon`,"aria-hidden":`true`},null,-1)])):(x(),A(`span`,td))],40,gu),k(`div`,{ref_key:`menuEl`,ref:i,class:`menu`,id:z(a),onPointerleave:d},[o(hu,{items:e.items},{default:b(()=>[w(s.$slots,`default`,{},void 0,!0)]),_:3},8,[`items`])],40,nd)],512))}},[[`__scopeId`,`data-v-984cdb41`]]),id=[`aria-expanded`,`aria-controls`],ad=[`id`],od={key:1,class:`VPNavTranslations group translations`},sd={class:`title`},cd={class:`title`},ld={class:`items`},ud=t({__name:`VPNavTranslations`,props:{screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let{theme:t}=W(),{localeLinks:n,currentLang:r}=_n({linkToCorrespondingPage:!0}),a=P(()=>!!(n.value.length&&r.value.label)),s=e.screen||e.menu?null:ml(),c=P(()=>!!s&&!s.state.translations),l=R(!1),d=u();function M(){l.value=!l.value}let J=e=>({lang:e.lang,hreflang:e.lang,rel:`alternate`,dir:e.dir,"data-allow-mismatch":`attribute`});return(u,m)=>e.screen&&a.value?(x(),A(`div`,{key:0,class:L([`VPNavTranslations VPNavScreenTranslations`,{open:l.value}])},[k(`button`,{type:`button`,class:`title`,"aria-expanded":l.value,"aria-controls":z(d),onClick:M},[m[0]||=k(`span`,{class:`vpi-languages icon lang`,"aria-hidden":`true`},null,-1),S(` `+N(z(r).label)+` `,1),m[1]||=k(`span`,{class:`vpi-chevron-down icon chevron`,"aria-hidden":`true`},null,-1)],8,id),F(k(`ul`,{id:z(d),class:`list`},[(x(!0),A(B,null,i(z(n),e=>(x(),A(`li`,{key:e.link,class:`item`},[o(p,V({class:`link`,href:e.link,external:!1},{ref_for:!0},J(e)),{default:b(()=>[S(N(e.text),1)]),_:2},1040,[`href`])]))),128))],8,ad),[[ut,l.value]])],2)):e.menu&&a.value?(x(),A(`div`,od,[k(`p`,sd,N(z(r).label),1),k(`ul`,null,[(x(!0),A(B,null,i(z(n),e=>(x(),H(v,V({key:e.link,item:e,external:!1},{ref_for:!0},J(e)),null,16,[`item`]))),128))])])):!e.menu&&a.value?(x(),H(rd,{key:2,class:L([`VPNavTranslations VPNavBarTranslations`,{collapsed:c.value}]),icon:`vpi-languages`,label:z(t).langMenuLabel||`Change language`,ref:e=>z(s)?.setClusterEl(`translations`,e?.$el??null)},{default:b(()=>[k(`p`,cd,N(z(r).label),1),k(`ul`,ld,[(x(!0),A(B,null,i(z(n),e=>(x(),H(v,V({key:e.link,item:e,external:!1},{ref_for:!0},J(e)),null,16,[`item`]))),128))])]),_:1},8,[`class`,`label`])):U(``,!0)}},[[`__scopeId`,`data-v-4e40c20b`]]),dd=[`innerHTML`],fd=t({__name:`VPIcon`,props:{icon:{type:[String,Object],required:!0}},setup(e){let t=e,n=m(`el`),r=ct(()=>t.icon,n);return(t,i)=>typeof e.icon==`object`?(x(),A(`span`,{key:0,class:`VPIcon`,innerHTML:e.icon.svg},null,8,dd)):(x(),A(`span`,{key:1,ref_key:`el`,ref:n,class:L(z(r))},null,2))}},[[`__scopeId`,`data-v-ac9da605`]]),pd=[`href`,`aria-label`,`target`,`rel`],md=t({__name:`VPSocialLink`,props:{icon:{type:[String,Object],required:!0},link:{type:String,required:!0},ariaLabel:{type:String,required:!1},target:{type:String,required:!1},me:{type:Boolean,required:!0}},setup(e){let t=e,n=P(()=>typeof t.icon==`string`&&!t.icon.includes(`:`)?`simple-icons:${t.icon}`:t.icon);return(t,r)=>(x(),A(`a`,{class:`VPSocialLink no-icon`,href:e.link,"aria-label":e.ariaLabel??(typeof e.icon==`string`?e.icon:``),target:e.target??(z(ie)(e.link)?`_blank`:void 0),rel:e.me?`me noopener`:`noopener`},[o(fd,{icon:n.value},null,8,[`icon`])],8,pd))}},[[`__scopeId`,`data-v-75f3ae3a`]]),hd={class:`VPSocialLinks`},gd=t({__name:`VPSocialLinks`,props:{links:{type:Array,required:!0},me:{type:Boolean,required:!1,default:!0}},setup(e){return(t,n)=>(x(),A(`ul`,hd,[(x(!0),A(B,null,i(e.links,({link:t,icon:n,ariaLabel:r,target:i})=>(x(),A(`li`,{key:t},[o(md,{icon:n,link:t,ariaLabel:r,target:i,me:e.me},null,8,[`icon`,`link`,`ariaLabel`,`target`,`me`])]))),128))]))}},[[`__scopeId`,`data-v-bf5b9ad4`]]),_d={key:0,class:`group overflow-items`},ef={key:2,class:`group`},tf={key:3,class:`group`},nf={class:`item social-links`},rf=t({__name:`VPNavBarExtra`,setup(e){let{theme:t}=W(),{localeLinks:n,currentLang:r}=_n({linkToCorrespondingPage:!0}),a=al(),s=ml(),c=P(()=>{let e=s?.state.visibleItemCount??1/0;return e===1/0||!t.value.nav?[]:t.value.nav.slice(e)}),l=P(()=>!!(n.value.length&&r.value.label)&&!(s?.state.translations??!0)),u=P(()=>a.value&&!(s?.state.appearance??!0)),d=P(()=>!!t.value.socialLinks&&!(s?.state.socialLinks??!0)),M=P(()=>c.value.length>0||l.value||u.value||d.value);return(e,n)=>M.value?(x(),H(rd,{key:0,class:`VPNavBarExtra`,label:z(t).extraMenuLabel||`More options`,ref:e=>z(s)?.setExtraEl(e?.$el??null)},{default:b(()=>[c.value.length?(x(),A(`ul`,_d,[(x(!0),A(B,null,i(c.value,e=>(x(),A(B,{key:JSON.stringify(e)},[`link`in e?(x(),H(v,{key:0,item:e},null,8,[`item`])):`component`in e?(x(),H(C(e.component),V({key:1,ref_for:!0},e.props,{menu:``}),null,16)):(x(),H(fu,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))])):U(``,!0),l.value?(x(),H(ud,{key:1,menu:``})):U(``,!0),u.value?(x(),A(`div`,ef,[o(iu,{row:``})])):U(``,!0),d.value?(x(),A(`div`,tf,[k(`div`,nf,[o(gd,{class:`social-links-list`,links:z(t).socialLinks},null,8,[`links`])])])):U(``,!0)]),_:1},8,[`label`])):U(``,!0)}},[[`__scopeId`,`data-v-4a7801ba`]]),af=[`aria-label`,`aria-expanded`],of=t({__name:`VPNavBarHamburger`,props:{active:{type:Boolean,required:!0}},emits:[`click`],setup(e){let{theme:t}=W(),n=m(`el`),{screenTriggerEl:r}=il();return E(()=>{r.value=n.value}),(r,i)=>(x(),A(`button`,{ref_key:`el`,ref:n,type:`button`,class:L([`VPNavBarHamburger`,{active:e.active}]),"aria-label":z(t).mobileMenuLabel||`Menu`,"aria-expanded":e.active,onClick:i[0]||=e=>r.$emit(`click`)},[...i[1]||=[k(`span`,{class:`container`,"aria-hidden":`true`},[k(`span`,{class:`top`}),k(`span`,{class:`middle`}),k(`span`,{class:`bottom`})],-1)]],10,af))}},[[`__scopeId`,`data-v-53edb318`]]);function sf(e,t){return[...(Array.isArray(e)?e:e?[e]:[]).map(e=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&!e.startsWith(`lang:`)):e).filter(e=>typeof e==`string`?!e.startsWith(`lang:`):Array.isArray(e)&&e.length>0),`lang:${t}`]}function cf(e,t){let n={...e};for(let e in t){let r=t[e];r!==void 0&&(n[e]=e===`searchParameters`?r:se(r)&&se(n[e])?cf(n[e],r):r)}return delete n.locales,n}function lf(e,t=(e,t)=>JSON.stringify(e)===JSON.stringify(t)){return P(n=>{let r=e();return n===void 0||!t(r,n)?r:n})}var uf={},df={type:`button`,class:`VPNavBarAskAiButton`},ff=t(uf,[[`render`,function(e,t){return x(),A(`button`,df,[...t[0]||=[k(`span`,{class:`vpi-sparkles`,"aria-hidden":`true`},null,-1)]])}],[`__scopeId`,`data-v-6679af46`]]),pf={type:`button`,class:`VPNavBarSearchButton`},mf={class:`text`},hf=t({__name:`VPNavBarSearchButton`,props:{text:{type:String,required:!0}},setup(e){return(t,n)=>(x(),A(`button`,pf,[n[0]||=k(`span`,{class:`vpi-search`,"aria-hidden":`true`},null,-1),k(`span`,mf,N(e.text),1),n[1]||=k(`span`,{class:`keys`,"aria-hidden":`true`},[k(`kbd`,{class:`key-mod`}),k(`kbd`,{class:`key-k`})],-1)]))}},[[`__scopeId`,`data-v-ad8163be`]]);r();var gf={class:`VPNavBarSearch`},_f=t({__name:`VPNavBarSearch`,setup(e){let t=it(()=>ft(()=>import(`./VPLocalSearchBox.Bg-Px_0O.js`),__vite__mapDeps([0,1,2,3]))),n=()=>null,{theme:r,localeIndex:i,lang:a}=W(),s=`local`,c=lf(()=>function(e,t,n){e=cf(e,e.locales?.[t]||{});let r=sf(e.searchParameters?.facetFilters,n),i=e.askAi?function(e,t,n){let r=typeof e==`string`,i=!r&&e.searchParameters?{...e.searchParameters}:void 0,a=!r&&e.agentStudio===!0,o=sf(i?.facetFilters??t.searchParameters?.facetFilters,n),s=a?i:{...i,facetFilters:o.length?o:void 0},c={...r?{}:e,indexName:r?t.indexName:e.indexName,apiKey:r?t.apiKey:e.apiKey,appId:r?t.appId:e.appId,assistantId:r?e:e.assistantId};return s&&Object.values(s).some(e=>e!=null)&&(c.searchParameters=s),c}(e.askAi,e,n):void 0;return{...e,searchParameters:{...e.searchParameters,facetFilters:r},askAi:i}}(r.value.search?.options||{},i.value,a.value)),u=P(()=>function(e){let t=e.mode??`auto`,n=!!(e.appId&&e.apiKey&&e.indexName),r=e.askAi,i=!!(r&&typeof r==`object`&&r.sidePanel);switch(t){case`sidePanel`:return{mode:t,showKeywordSearch:!1,useSidePanel:!0};case`hybrid`:return n||console.error(`[vitepress] mode: "hybrid" requires keyword search credentials (appId, apiKey, indexName).`),{mode:t,showKeywordSearch:n,useSidePanel:!0};case`modal`:return{mode:t,showKeywordSearch:n,useSidePanel:!1};default:return{mode:`auto`,showKeywordSearch:n,useSidePanel:i}}}(c.value)),d=P(()=>{if(!u.value.useSidePanel)return null;let e=c.value.askAi;return!e||typeof e==`string`||!e.sidePanel?null:e.sidePanel===!0?{}:e.sidePanel}),M=P(()=>d.value?.keyboardShortcuts?.[`Ctrl/Cmd+I`]!==!1),J=R(null),m=0,h=R(!1),g=R(!1);l(()=>{});function ee(e){h.value||=!0,J.value={target:e,nonce:++m}}let _=R(!1);return O(`k`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),_.value=!0)}),O(`/`,e=>{(function(e){let t=e.target,n=t.tagName;return t.isContentEditable||n===`INPUT`||n===`SELECT`||n===`TEXTAREA`})(e)||(e.preventDefault(),_.value=!0)}),(e,r)=>(x(),A(`div`,gf,[z(s)===`algolia`?(x(),A(B,{key:0},[u.value.showKeywordSearch?(x(),H(hf,{key:0,text:z(c).translations?.button?.buttonText||`Search`,"aria-label":z(c).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[0]||=e=>ee(`search`)},null,8,[`text`,`aria-label`])):U(``,!0),d.value?(x(),H(ff,{key:1,"aria-label":d.value.button?.translations?.buttonAriaLabel||`Ask AI`,"aria-keyshortcuts":M.value?`control+i meta+i`:void 0,onClick:r[1]||=e=>g.value?ee(`toggleAskAi`):ee(`askAi`)},null,8,[`aria-label`,`aria-keyshortcuts`])):U(``,!0),h.value?(x(),H(z(n),{key:2,"algolia-options":z(c),"open-request":J.value,onVnodeBeforeMount:r[2]||=e=>g.value=!0},null,8,[`algolia-options`,`open-request`])):U(``,!0)],64)):z(s)===`local`?(x(),A(B,{key:1},[o(hf,{text:z(c).translations?.button?.buttonText||`Search`,"aria-label":z(c).translations?.button?.buttonAriaLabel||`Search`,"aria-keyshortcuts":`/ control+k meta+k`,onClick:r[3]||=e=>_.value=!0},null,8,[`text`,`aria-label`]),_.value?(x(),H(z(t),{key:0,onClose:r[4]||=e=>_.value=!1})):U(``,!0)],64)):U(``,!0)]))}},[[`__scopeId`,`data-v-7ded96c1`]]),ep=[`href`,`rel`,`target`,`title`],tp=[`innerHTML`],np={key:2},rp=t({__name:`VPNavBarTitle`,setup(e){let{site:t,theme:n}=W(),{hasSidebar:r}=q(),{currentLang:i}=_n(),a=P(()=>typeof n.value.logoLink==`string`?n.value.logoLink:n.value.logoLink?.link),o=P(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.rel),s=P(()=>typeof n.value.logoLink==`string`?void 0:n.value.logoLink?.target),c=P(()=>{if(n.value.siteTitle!==!1)return(n.value.siteTitle??t.value.title).replace(/<[^>]+>/g,``).trim()||void 0});return(e,l)=>(x(),A(`div`,{class:L([`VPNavBarTitle`,{"has-sidebar":z(r)}])},[k(`a`,{class:`title`,href:a.value??z(tn)(z(i).link),rel:o.value,target:s.value,title:c.value},[w(e.$slots,`nav-bar-title-before`,{},void 0,!0),z(n).logo?(x(),H(la,{key:0,class:`logo`,image:z(n).logo},null,8,[`image`])):U(``,!0),z(n).siteTitle?(x(),A(`span`,{key:1,dir:`auto`,innerHTML:z(n).siteTitle},null,8,tp)):z(n).siteTitle===void 0?(x(),A(`span`,np,N(z(t).title),1)):U(``,!0),w(e.$slots,`nav-bar-title-after`,{},void 0,!0)],8,ep)],2))}},[[`__scopeId`,`data-v-0efe74db`]]),ip=[`aria-expanded`,`aria-controls`],ap=[`innerHTML`],op=[`id`],sp={key:1},cp=t({__name:`VPNavMenuGroup`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1},menu:{type:Boolean,required:!1}},setup(e){let t=e,n=f(),r=P(()=>t.item.activeMatch?Z(n.data.relativePath,n.hash,t.item.activeMatch,!0):a(t.item));function a(e){if(`component`in e)return!1;if(`link`in e){let t=typeof e.link==`function`?e.link(n.data):e.link;return Z(n.data.relativePath,n.hash,e.activeMatch||t,!!e.activeMatch)}return e.items.some(a)}let o=R(!1),s=u();function c(){o.value=!o.value}return(t,n)=>e.menu?(x(),H(fu,{key:0,class:`VPNavMenuGroup`,text:e.item.text,items:e.item.items},null,8,[`text`,`items`])):e.screen?(x(),A(`div`,{key:2,class:L([`VPNavMenuGroup VPNavScreenMenuGroup`,{open:o.value,active:r.value}])},[k(`button`,{type:`button`,class:`button`,"aria-expanded":o.value,"aria-controls":z(s),onClick:c},[k(`span`,{class:`button-text`,dir:`auto`,innerHTML:e.item.text},null,8,ap),n[0]||=k(`span`,{class:`vpi-plus button-icon`,"aria-hidden":`true`},null,-1)],8,ip),F(k(`ul`,{id:z(s),class:`items`},[(x(!0),A(B,null,i(e.item.items,e=>(x(),A(B,{key:JSON.stringify(e)},[`link`in e?(x(),H(v,{key:0,item:e},null,8,[`item`])):`component`in e?(x(),A(`li`,sp,[(x(),H(C(e.component),V({ref_for:!0},e.props,{"screen-menu":``}),null,16))])):(x(),H(fu,{key:2,text:e.text,items:e.items},null,8,[`text`,`items`]))],64))),128))],8,op),[[ut,o.value]])],2)):(x(),H(rd,{key:1,class:L({VPNavMenuGroup:!0,VPNavBarMenuGroup:!0,active:r.value}),button:e.item.text,items:e.item.items},null,8,[`class`,`button`,`items`]))}},[[`__scopeId`,`data-v-e727a4d8`]]),lp=[`innerHTML`],up=t({__name:`VPNavMenuLink`,props:{item:{type:Object,required:!0},screen:{type:Boolean,required:!1}},setup(e){let t=e,{href:n,isActiveLink:r,isCurrentLink:i}=ol(()=>t.item),a=y(sl,null);function o(){t.screen&&a?.closeScreen()}return(t,a)=>(x(),H(p,{class:L([`VPNavMenuLink`,{VPNavBarMenuLink:!e.screen,VPNavScreenMenuLink:e.screen,active:z(r)}]),"aria-current":z(i)?`page`:void 0,href:z(n),target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:o},{default:b(()=>[k(`span`,{dir:`auto`,innerHTML:e.item.text},null,8,lp)]),_:1},8,[`class`,`aria-current`,`href`,`target`,`rel`,`no-icon`]))}},[[`__scopeId`,`data-v-c931f168`]]),dp=[`aria-label`],fp={class:`list`},pp=t({__name:`VPNavMenu`,props:{screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=W(),n=e.screen?null:ml();return(r,a)=>z(t).nav?(x(),A(`nav`,{key:0,"aria-label":z(t).navMenuLabel||`Main Navigation`,class:L([`VPNavMenu`,e.screen?`VPNavScreenMenu`:`VPNavBarMenu`]),ref:e=>z(n)?.setMenuEl(e)},[k(`ul`,fp,[(x(!0),A(B,null,i(z(t).nav,(t,r)=>(x(),A(`li`,{key:JSON.stringify(t),class:L({collapsed:!function(e){return!n||e<n.state.visibleItemCount}(r)}),ref_for:!0,ref:e=>z(n)?.setItemEl(r,e)},[`link`in t?(x(),H(up,{key:0,item:t,screen:e.screen},null,8,[`item`,`screen`])):`component`in t?(x(),H(C(t.component),V({key:1,ref_for:!0},t.props,{"screen-menu":e.screen||void 0}),null,16,[`screen-menu`])):(x(),H(cp,{key:2,item:t,screen:e.screen},null,8,[`item`,`screen`]))],2))),128))])],10,dp)):U(``,!0)}},[[`__scopeId`,`data-v-e6389c86`]]),mp=t({__name:`VPNavSocialLinks`,props:{screen:{type:Boolean,required:!1}},setup(e){let{theme:t}=W(),n=e.screen?null:ml(),r=P(()=>!!n&&!n.state.socialLinks);return(i,a)=>z(t).socialLinks?(x(),H(gd,{key:0,class:L([`VPNavSocialLinks`,[e.screen?`VPNavScreenSocialLinks`:`VPNavBarSocialLinks`,{collapsed:r.value}]]),links:z(t).socialLinks,ref:e=>z(n)?.setClusterEl(`socialLinks`,e?.$el??null)},null,8,[`class`,`links`])):U(``,!0)}},[[`__scopeId`,`data-v-b82bf4eb`]]),hp={class:`wrapper`},gp={class:`container`},_p={class:`title`},em={class:`content`},tm=t({__name:`VPNavBar`,props:{isScreenOpen:{type:Boolean,required:!0}},emits:[`toggle-screen`],setup(e){let{theme:t}=W(),{isHome:n,hasSidebar:r,hasLocalNav:i}=q(),{y:a}=ae(),s=P(()=>a.value<=0),c=function(e){let t=_e({...ul}),n=new Map,r=new Map,i=null,a=null,o=null,s=fl,c=null,l=new Set,u=!1;function d(e){X&&e instanceof Element&&!l.has(e)&&(l.add(e),(c??=new ResizeObserver(M)).observe(e))}function M(){X&&!u&&(u=!0,requestAnimationFrame(()=>{u=!1,function(){if(!m.value)return g(ul);if(!i)return;o&&o.offsetWidth>0&&(s=o.offsetWidth);let e=0;for(let t of Array.from(i.children)){if(!(t instanceof HTMLElement)||t===a||t===o)continue;let n=!1;for(let e of r.values())if(e===t){n=!0;break}n||(e+=t.offsetWidth)}let t=[];for(let e=0;e<n.size;e++){let r=n.get(e);if(!r)return;t.push(h(r))}let c=e=>{let t=r.get(e);return t?h(t):null};g(function(e){let{itemWidths:t,available:n,extraWidth:r}=e,i=t.reduce((e,t)=>e+t,0);if(i+((e.translations??0)+(e.appearance??0)+(e.socialLinks??0))<=n)return ul;let a=n-r;if(i>a){let n=0,r=0;for(let e of t){if(n+e>a)break;n+=e,r++}return{visibleItemCount:r,translations:e.translations==null,appearance:e.appearance==null,socialLinks:e.socialLinks==null}}let o={...ul},s=i,c=!1;for(let t of ll){let n=e[t];n!=null&&(c||s+n>a?(c=!0,o[t]=!1):s+=n)}return o}({itemWidths:t,translations:c(`translations`),appearance:c(`appearance`),socialLinks:c(`socialLinks`),available:i.clientWidth-e-dl,extraWidth:s}))}()}))}let J={state:t,hasCollapsed:()=>t.visibleItemCount!==1/0||!t.translations||!t.appearance||!t.socialLinks,setContainerEl(e){i=e,d(e),M()},setMenuEl(e){a=e,d(e),M()},setExtraEl(e){o=e,d(e),M()},setItemEl(e,t){t?n.set(e,t):n.delete(e),d(t),M()},setClusterEl(e,t){t?r.set(e,t):r.delete(e),d(t),M()}};if(gt(pl,J),!X)return J;let m=te(`(min-width: 48rem)`);function h(e){return Math.max(e.offsetWidth,e.scrollWidth)}function g(e){t.visibleItemCount!==e.visibleItemCount&&(t.visibleItemCount=e.visibleItemCount);for(let n of ll)t[n]!==e[n]&&(t[n]=e[n])}return D(m,M),D(()=>dn(e.itemsKey),M),document.fonts?.ready&&document.fonts.ready.then(M).catch(()=>{}),rn(()=>{c?.disconnect(),c=null,l.clear()}),J}({itemsKey:()=>JSON.stringify(t.value.nav??null)});return(t,a)=>(x(),A(`div`,{class:L([`VPNavBar`,{"has-sidebar":z(r),"has-local-nav":!z(n)&&z(i),home:z(n),top:s.value,"screen-open":e.isScreenOpen}])},[k(`div`,hp,[k(`div`,gp,[k(`div`,_p,[o(rp,null,{"nav-bar-title-before":b(()=>[w(t.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":b(()=>[w(t.$slots,`nav-bar-title-after`,{},void 0,!0)]),_:3})]),k(`div`,em,[k(`div`,{class:`content-body`,ref:e=>z(c).setContainerEl(e)},[w(t.$slots,`nav-bar-content-before`,{},void 0,!0),o(_f,{class:`search`}),o(pp,{class:`menu`}),o(ud,{class:`translations`}),o(iu,{class:`appearance`}),o(mp,{class:`social-links`}),o(rf,{class:`extra`}),w(t.$slots,`nav-bar-content-after`,{},void 0,!0),o(of,{class:`hamburger`,active:e.isScreenOpen,onClick:a[0]||=e=>t.$emit(`toggle-screen`)},null,8,[`active`])],512)])])]),a[1]||=k(`div`,{class:`divider`},[k(`div`,{class:`divider-line`})],-1)],2))}},[[`__scopeId`,`data-v-1e854858`]]),nm={key:0,class:`VPNavScreen`,id:`VPNavScreen`},rm={class:`container`},im=t({__name:`VPNavScreen`,props:{open:{type:Boolean,required:!0}},setup(e){let t=e,n=ac();gt(cl,!0);let{closeScreen:r,screenTriggerEl:i}=il();return O(`Escape`,()=>{t.open&&(r(),i.value?.focus())}),(t,r)=>(x(),H(at,{name:`fade`,onEnter:r[0]||=e=>n.value=!0,onAfterLeave:r[1]||=e=>n.value=!1},{default:b(()=>[e.open?(x(),A(`div`,nm,[k(`div`,rm,[w(t.$slots,`nav-screen-content-before`,{},void 0,!0),o(pp,{screen:``,class:`menu`}),o(ud,{screen:``,class:`translations`}),o(iu,{row:``,screen:``,class:`appearance`}),o(mp,{screen:``,class:`social-links`}),w(t.$slots,`nav-screen-content-after`,{},void 0,!0)])])):U(``,!0)]),_:3}))}},[[`__scopeId`,`data-v-ff17402f`]]),am={key:0,class:`VPNav`},om=t({__name:`VPNav`,setup(e){let{isScreenOpen:t,closeScreen:n,toggleScreen:r}=il(),{frontmatter:i}=W(),a=P(()=>i.value.navbar!==!1);return gt(sl,{closeScreen:n}),E(()=>{X&&document.documentElement.classList.toggle(`hide-nav`,!a.value)}),(e,n)=>a.value?(x(),A(`header`,am,[o(tm,{"is-screen-open":z(t),onToggleScreen:z(r)},{"nav-bar-title-before":b(()=>[w(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":b(()=>[w(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":b(()=>[w(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":b(()=>[w(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),_:3},8,[`is-screen-open`,`onToggleScreen`]),o(im,{open:z(t)},{"nav-screen-content-before":b(()=>[w(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":b(()=>[w(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3},8,[`open`])])):U(``,!0)}},[[`__scopeId`,`data-v-ea03ebab`]]),sm=[`innerHTML`],cm=[`innerHTML`],lm=[`aria-expanded`],um={key:1,class:`items`},dm={key:0},fm=t({__name:`VPSidebarItem`,props:{item:{type:Object,required:!0},depth:{type:Number,required:!0}},setup(e){let t=e,{collapsed:n,collapsible:r,isLink:a,isActiveLink:o,isCurrentLink:s,hasActiveLink:c,hasChildren:l,toggle:u}=ln(P(()=>t.item)),M=P(()=>a.value?`a`:`div`),J=P(()=>l.value&&t.depth<5?`h${t.depth+2}`:`p`),m=P(()=>t.item.text&&J.value!==`p`?`section`:`div`);function h(){!t.item.link&&u()}return(t,l)=>{let g=d(`VPSidebarItem`,!0);return x(),H(C(m.value),{class:L([`VPSidebarItem`,[`level-${e.depth}`,{collapsible:z(r),collapsed:z(n),"is-link":z(a),"is-active":z(o),"has-active":z(c)}]])},{default:b(()=>[e.item.text?(x(),A(`div`,{key:0,class:`item`,onClick:h},[l[2]||=k(`div`,{class:`indicator`},null,-1),e.item.link?(x(),H(p,{key:0,tag:M.value,class:`link`,"aria-current":z(s)?`page`:void 0,href:e.item.link,rel:e.item.rel,target:e.item.target},{default:b(()=>[(x(),H(C(J.value),{class:`text`},{default:b(()=>[k(`bdi`,{innerHTML:e.item.text},null,8,sm)]),_:1}))]),_:1},8,[`tag`,`aria-current`,`href`,`rel`,`target`])):(x(),H(C(J.value),{key:1,class:`text`},{default:b(()=>[k(`bdi`,{innerHTML:e.item.text},null,8,cm)]),_:1})),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(x(),A(`button`,{key:2,type:`button`,class:`caret`,"aria-label":`toggle section`,"aria-expanded":!z(n),onClick:l[0]||=dt((...e)=>z(u)&&z(u)(...e),[`stop`])},[...l[1]||=[k(`span`,{class:`vpi-chevron-right caret-icon`},null,-1)]],8,lm)):U(``,!0)])):U(``,!0),e.item.items&&e.item.items.length?(x(),A(`ul`,um,[e.depth<5?(x(),A(`li`,dm,[(x(!0),A(B,null,i(e.item.items,t=>(x(),H(g,{key:t.text,item:t,depth:e.depth+1},null,8,[`item`,`depth`]))),128))])):U(``,!0)])):U(``,!0)]),_:1},8,[`class`])}}},[[`__scopeId`,`data-v-065a0481`]]),pm=t({__name:`VPSidebarGroup`,props:{items:{type:Array,required:!0}},setup(e){let t=R(!0),n=null;return l(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),ne(()=>{n!=null&&(clearTimeout(n),n=null)}),(n,r)=>(x(!0),A(B,null,i(e.items,e=>(x(),A(`div`,{key:e.text,class:L([`group`,{"no-transition":t.value}])},[o(fm,{item:e,depth:0},null,8,[`item`])],2))),128))}},[[`__scopeId`,`data-v-70d1d59e`]]),mm={class:`nav`,id:`VPSidebarNav`,"aria-labelledby":`sidebar-aria-label`,tabindex:`-1`},hm=t({__name:`VPSidebar`,props:{open:{type:Boolean,required:!0}},setup(e){let{sidebarGroups:t,hasSidebar:n}=q(),r=e,i=m(`navEl`),a=ac();D([()=>r.open,i],()=>{r.open?(a.value=!0,i.value?.focus()):a.value=!1},{immediate:!0,flush:`post`});let o=R(0);return D(t,()=>{o.value+=1},{deep:!0}),(r,a)=>z(n)?(x(),A(`aside`,{key:0,class:L([`VPSidebar`,{open:e.open}]),ref_key:`navEl`,ref:i,onClick:a[0]||=dt(()=>{},[`stop`])},[a[2]||=k(`div`,{class:`curtain`},null,-1),k(`nav`,mm,[a[1]||=k(`span`,{class:`visually-hidden`,id:`sidebar-aria-label`},` Sidebar Navigation `,-1),w(r.$slots,`sidebar-nav-before`,{},void 0,!0),(x(),H(pm,{items:z(t),key:o.value},null,8,[`items`])),w(r.$slots,`sidebar-nav-after`,{},void 0,!0)])],2)):U(``,!0)}},[[`__scopeId`,`data-v-d03bbd8c`]]),gm=[`inert`],_m=t({__name:`VPSkipLink`,props:{inert:{type:Boolean,required:!1}},setup(e){let{theme:t}=W(),n=f(),r=m(`backToTop`);return D(()=>n.path,()=>r.value?.focus()),(n,i)=>(x(),A(B,null,[k(`span`,{ref_key:`backToTop`,ref:r,tabindex:`-1`},null,512),k(`a`,{href:`#VPContent`,class:`VPSkipLink visually-hidden`,inert:e.inert},N(z(t).skipToContentLabel||`Skip to content`),9,gm)],64))}},[[`__scopeId`,`data-v-57af1136`]]),eh={Layout:t({__name:`Layout`,setup(e){let{isOpen:t,open:n,close:r}=function(){function e(){G.value=!0}function t(){G.value=!1}return{isOpen:G,open:e,close:t,toggle:function(){G.value?t():e()}}}(),{isScreenOpen:i}=il();fn({closeSidebar:r});let{frontmatter:a,theme:s}=W(),c=ot(),l=P(()=>!!c[`home-hero-image`]);return gt(pn,{heroImageSlotExists:l}),(e,c)=>{let l=d(`Content`);return z(a).layout===!1?(x(),H(l,{key:1})):(x(),A(`div`,{key:0,class:L([`Layout`,[z(a).pageClass,z(s).gradedContainers&&`vp-graded-containers`]])},[w(e.$slots,`layout-top`,{},void 0,!0),o(_m,{inert:z(i)},null,8,[`inert`]),o(gn,{class:`backdrop`,show:z(t),onClick:z(r)},null,8,[`show`,`onClick`]),o(om,null,{"nav-bar-title-before":b(()=>[w(e.$slots,`nav-bar-title-before`,{},void 0,!0)]),"nav-bar-title-after":b(()=>[w(e.$slots,`nav-bar-title-after`,{},void 0,!0)]),"nav-bar-content-before":b(()=>[w(e.$slots,`nav-bar-content-before`,{},void 0,!0)]),"nav-bar-content-after":b(()=>[w(e.$slots,`nav-bar-content-after`,{},void 0,!0)]),"nav-screen-content-before":b(()=>[w(e.$slots,`nav-screen-content-before`,{},void 0,!0)]),"nav-screen-content-after":b(()=>[w(e.$slots,`nav-screen-content-after`,{},void 0,!0)]),_:3}),o(hc,{open:z(t),onOpenMenu:z(n),inert:z(i)},null,8,[`open`,`onOpenMenu`,`inert`]),o(hm,{open:z(t),inert:z(i)},{"sidebar-nav-before":b(()=>[w(e.$slots,`sidebar-nav-before`,{},void 0,!0)]),"sidebar-nav-after":b(()=>[w(e.$slots,`sidebar-nav-after`,{},void 0,!0)]),_:3},8,[`open`,`inert`]),o(ls,{inert:z(i)},{"page-top":b(()=>[w(e.$slots,`page-top`,{},void 0,!0)]),"page-bottom":b(()=>[w(e.$slots,`page-bottom`,{},void 0,!0)]),"not-found":b(()=>[w(e.$slots,`not-found`,{},void 0,!0)]),"home-hero-before":b(()=>[w(e.$slots,`home-hero-before`,{},void 0,!0)]),"home-hero-info-before":b(()=>[w(e.$slots,`home-hero-info-before`,{},void 0,!0)]),"home-hero-info":b(()=>[w(e.$slots,`home-hero-info`,{},void 0,!0)]),"home-hero-info-after":b(()=>[w(e.$slots,`home-hero-info-after`,{},void 0,!0)]),"home-hero-actions-after":b(()=>[w(e.$slots,`home-hero-actions-after`,{},void 0,!0)]),"home-hero-actions-before-actions":b(()=>[w(e.$slots,`home-hero-actions-before-actions`,{},void 0,!0)]),"home-hero-image":b(()=>[w(e.$slots,`home-hero-image`,{},void 0,!0)]),"home-hero-after":b(()=>[w(e.$slots,`home-hero-after`,{},void 0,!0)]),"home-features-before":b(()=>[w(e.$slots,`home-features-before`,{},void 0,!0)]),"home-features-after":b(()=>[w(e.$slots,`home-features-after`,{},void 0,!0)]),"doc-footer-before":b(()=>[w(e.$slots,`doc-footer-before`,{},void 0,!0)]),"doc-before":b(()=>[w(e.$slots,`doc-before`,{},void 0,!0)]),"doc-after":b(()=>[w(e.$slots,`doc-after`,{},void 0,!0)]),"doc-top":b(()=>[w(e.$slots,`doc-top`,{},void 0,!0)]),"doc-bottom":b(()=>[w(e.$slots,`doc-bottom`,{},void 0,!0)]),"aside-top":b(()=>[w(e.$slots,`aside-top`,{},void 0,!0)]),"aside-bottom":b(()=>[w(e.$slots,`aside-bottom`,{},void 0,!0)]),"aside-outline-before":b(()=>[w(e.$slots,`aside-outline-before`,{},void 0,!0)]),"aside-outline-after":b(()=>[w(e.$slots,`aside-outline-after`,{},void 0,!0)]),"aside-ads-before":b(()=>[w(e.$slots,`aside-ads-before`,{},void 0,!0)]),"aside-ads-after":b(()=>[w(e.$slots,`aside-ads-after`,{},void 0,!0)]),_:3},8,[`inert`]),o(hs,{inert:z(i)},null,8,[`inert`]),w(e.$slots,`layout-bottom`,{},void 0,!0)],2))}}},[[`__scopeId`,`data-v-7aa807ef`]]),enhanceApp:({app:e})=>{e.component(`Badge`,mn)}};r();var th={class:`hint-text`},nh=1500,rh=t(e({__name:`EmbeddedHylimoEditor`,props:{code:{type:String,required:!0}},setup(e){let t=he(()=>ft(()=>import(`./HylimoEditor.C3HrGj7D.js`),__vite__mapDeps([4,2,1,5,6,3,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]))),n=m(`wrapper`),r=R(!1),i=R(!1),a=R(`Click to interact`),s;function c(e){r.value||(n.value?.contains(oe?.activeElement??null)??!1)||(e.stopPropagation(),i.value=!0,clearTimeout(s),s=setTimeout(()=>{i.value=!1},nh))}return j(n,`wheel`,c,{capture:!0}),j(n,`touchmove`,c,{capture:!0}),j(oe,`pointerdown`,e=>{n.value?.contains(e.target)?e.pointerType===`touch`?a.value=`Tap to interact`:r.value=!0:r.value=!1},{capture:!0}),j(n,`click`,()=>{r.value=!0}),ne(()=>{clearTimeout(s)}),(r,s)=>(x(),A(`div`,{ref_key:`wrapper`,ref:n,class:`wrapper vp-raw`},[o(z(t),{class:`editor`,"model-value":decodeURIComponent(e.code),horizontal:``},null,8,[`model-value`]),k(`div`,{class:L([`hint`,{visible:i.value}]),"aria-hidden":`true`},[k(`span`,th,N(a.value),1)],2)],512))}}),[[`__scopeId`,`data-v-c5804824`]]),ih={class:`static-diagram`},ah=[`innerHTML`],oh=[`title`,`aria-label`],sh=t(e({__name:`StaticDiagram`,props:{source:{type:String,required:!0},svg:{type:String,required:!0}},setup(e){let{copy:t,copied:n}=fe({legacy:!0});return(r,i)=>(x(),A(`figure`,ih,[k(`div`,{class:`diagram`,innerHTML:e.svg},null,8,ah),k(`button`,{type:`button`,class:L([`copy-source`,{copied:z(n)}]),title:z(n)?`Copied`:`Copy source code`,"aria-label":z(n)?`Copied`:`Copy source code`,onClick:i[0]||=n=>z(t)(decodeURIComponent(e.source))},null,10,oh)]))}}),[[`__scopeId`,`data-v-c1fd1a68`]]),ch=[{id:`class`,title:`Class diagram`,description:`The domain model of a small shop`,group:`Diagram types`,source:`classDiagram {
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

    chevrotain = customPackage("Chevrotain") styles {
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

    renderSvg --> diagram with {
        over = start(top).axisAligned(
            -0.5,
            rpos(languageServer, 150, 25),
            -0.16,
            end([3, 0.25])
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
`,docs:{text:`Diagram DSL`,link:`/docs/diagram`}}],lh=e({__name:`DiagramExample`,props:{id:{type:String,required:!0}},setup(e){let t=e,n=P(()=>encodeURIComponent(function(e){let t=ch.find(t=>t.id===e);if(t==null)throw Error(`Unknown diagram example: ${e}`);return t}(t.id).source));return(e,t)=>(x(),H(rh,{code:n.value},null,8,[`code`]))}}),uh={class:`gallery`},dh={class:`group-title`},fh={class:`entries`},ph=[`aria-pressed`,`onClick`],mh={class:`entry-title`},hh={class:`entry-description`},gh={class:`caption`},_h=[`href`],eg=t(e({__name:`DiagramGallery`,setup(e){let t=R(ch[0].id),n=P(()=>ch.find(e=>e.id===t.value)),r=P(()=>encodeURIComponent(n.value.source)),a=P(()=>[...new Set(ch.map(e=>e.group))].map(e=>({name:e,examples:ch.filter(t=>t.group===e)})));return(e,s)=>(x(),A(`div`,uh,[(x(!0),A(B,null,i(a.value,e=>(x(),A(`div`,{key:e.name,class:`group`},[k(`p`,dh,N(e.name),1),k(`div`,fh,[(x(!0),A(B,null,i(e.examples,e=>(x(),A(`button`,{key:e.id,class:L([`entry`,{active:e.id===t.value}]),"aria-pressed":e.id===t.value,onClick:n=>t.value=e.id},[k(`span`,mh,N(e.title),1),k(`span`,hh,N(e.description),1)],10,ph))),128))])]))),128)),o(rh,{code:r.value},null,8,[`code`]),k(`p`,gh,[k(`span`,null,N(n.value.title)+` - `+N(n.value.description),1),n.value.docs?(x(),A(`a`,{key:0,href:z(ht)(n.value.docs.link)},N(n.value.docs.text),9,_h)):U(``,!0)])]))}}),[[`__scopeId`,`data-v-d685f0b7`]]),tg=[`id`],ng=t(e({__name:`NavTeleportTarget`,props:{targetId:{type:String,required:!0}},setup(e){return(t,n)=>(x(),A(`div`,{id:e.targetId,class:`nav-teleport-target`},null,8,tg))}}),[[`__scopeId`,`data-v-2745cdb1`]]),rg=[`title`],ig={class:`screen-menu-label`},ag=t(e({__name:`IconButton`,props:{label:{type:String,required:!0},icon:{type:String,required:!0},screenMenu:{type:Boolean,default:!1},iconColor:{type:String,default:void 0}},setup(e){return(t,n)=>(x(),A(`button`,{type:`button`,class:L([`icon-button`,{"screen-menu":e.screenMenu}]),title:e.screenMenu?void 0:e.label,style:hn({"--icon-color":e.iconColor})},[e.screenMenu?(x(),A(B,{key:0},[k(`span`,ig,N(e.label),1),n[0]||=k(`span`,{class:`spacer`},null,-1)],64)):U(``,!0),k(`span`,{class:L([e.icon])},null,2)],14,rg))}}),[[`__scopeId`,`data-v-e10acba7`]]),og={class:`vp-code-group settings-tabs`},sg={class:`tabs`},cg=[`id`,`checked`,`onChange`],lg=[`for`,`onClick`],ug=t(e({__name:`SettingsTabs`,props:n({tabs:{type:Array,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`);return(n,r)=>(x(),A(`div`,og,[k(`div`,sg,[(x(!0),A(B,null,i(e.tabs,e=>(x(),A(B,null,[k(`input`,{type:`radio`,id:`tab-${e.id}`,checked:e.id==t.value,onChange:n=>t.value=e.id},null,40,cg),k(`label`,{for:`tab-${e.id}`,onClick:n=>t.value=e.id},N(e.name),9,lg)],64))),256))]),w(n.$slots,`default`,{},void 0,!0)]))}}),[[`__scopeId`,`data-v-5c607a0c`]]),dg=Symbol(`languageClient`),fg=Symbol(`languageServerConfig`),pg=Symbol(`diagramIdProvider`),mg=t(e({__name:`BaseInput`,props:n({isValid:{type:Boolean,default:!0},defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=e,n=h(e,`modelValue`);function r(){n.value=t.defaultValue}return(t,i)=>(x(),A(B,null,[F(k(`input`,{"onUpdate:modelValue":i[0]||=e=>n.value=e,class:L([`text-field`,{invalid:!e.isValid}])},null,2),[[lt,n.value]]),o(ag,{icon:`vpi-rotate-cw`,label:`Reset`,class:`reset-button`,onClick:r})],64))}}),[[`__scopeId`,`data-v-0f9bceaf`]]),hg=e({__name:`NumberInput`,props:n({defaultValue:{type:Number,required:!0}},{modelValue:{type:Number,required:!1},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`),n=R(!0),r=R(``);return D(t,e=>{Number.parseFloat(r.value)!=e&&(r.value=e?.toString()??``)},{immediate:!0}),D(r,e=>{if(e.trim()===``)n.value=!0,t.value=void 0;else if(n.value=/^(0|[1-9][0-9]*)?(\.[0-9]*)?$/.test(e.trim()),n.value){let n=Number.parseFloat(e);t.value!==n&&(t.value=n)}},{immediate:!0}),(t,i)=>(x(),H(mg,{modelValue:r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e,"is-valid":n.value,"default-value":e.defaultValue.toString()},null,8,[`modelValue`,`is-valid`,`default-value`]))}}),gg={class:`subtitle`},_g={class:`wrapper`},e_=t(e({__name:`SettingsItem`,props:{subtitle:{type:String,required:!0}},setup(e){return(t,n)=>(x(),A(`div`,null,[k(`p`,gg,N(e.subtitle),1),k(`div`,_g,[w(t.$slots,`default`,{},void 0,!0)])]))}}),[[`__scopeId`,`data-v-d5d9aa9b`]]),Q=e({__name:`NumberInputItem`,props:n({subtitle:{type:String,required:!0},defaultValue:{type:Number,required:!0}},{modelValue:{type:Number,required:!1},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`);return(n,r)=>(x(),H(e_,{subtitle:e.subtitle},{default:b(()=>[o(hg,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,"default-value":e.defaultValue},null,8,[`modelValue`,`default-value`])]),_:1},8,[`subtitle`]))}}),t_={class:`color-input-wrapper`},n_=t(e({__name:`ColorInput`,props:n({defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`),n=R(!0),r=R(``);return D(t,e=>{r.value!==e&&(r.value=e)},{immediate:!0}),D(r,e=>{n.value=/^#[0-9a-fA-F]{6}$/.test(e.trim()),n.value&&(t.value=e.trim())},{immediate:!0}),(i,a)=>(x(),A(`div`,t_,[k(`div`,{class:`color-picker-wrapper`,style:hn({backgroundColor:t.value})},[F(k(`input`,{"onUpdate:modelValue":a[0]||=e=>r.value=e,type:`color`,class:`color-picker`},null,512),[[lt,r.value]])],4),o(mg,{modelValue:r.value,"onUpdate:modelValue":a[1]||=e=>r.value=e,"is-valid":n.value,"default-value":e.defaultValue},null,8,[`modelValue`,`is-valid`,`default-value`])]))}}),[[`__scopeId`,`data-v-92296929`]]),r_=e({__name:`ColorInputItem`,props:n({subtitle:{type:String,required:!0},defaultValue:{type:String,required:!0}},{modelValue:{type:String,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`);return(n,r)=>(x(),H(e_,{subtitle:e.subtitle},{default:b(()=>[o(n_,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,"default-value":e.defaultValue},null,8,[`modelValue`,`default-value`])]),_:1},8,[`subtitle`]))}}),i_=t(e({__name:`BooleanInputItem`,props:n({subtitle:{type:String,required:!0}},{modelValue:{type:Boolean,required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=h(e,`modelValue`);return(n,r)=>(x(),H(e_,{subtitle:e.subtitle},{default:b(()=>[o(tu,{class:L({checked:t.value}),onClick:r[0]||=e=>t.value=!t.value},null,8,[`class`])]),_:1},8,[`subtitle`]))}}),[[`__scopeId`,`data-v-6e25ab24`]]),$={translationPrecision:1,resizePrecision:1,linePointPosPrecision:.001,linePointDistancePrecision:.1,axisAlignedPosPrecision:.001,rotationPrecision:1},a_={lightPrimaryColor:`#000000`,lightBackgroundColor:`#ffffff`,darkPrimaryColor:`#ffffff`,darkBackgroundColor:`#1e1e1e`,enableFontSubsetting:!0,enableExternalFonts:!1},o_={toolboxEnabled:!0,snappingEnabled:!0,gridEnabled:!0},s_={class:`content`},c_=t(e({__name:`SettingsContent`,setup(e){let t=y(fg),n=t.settings,r=t.diagramConfig,i=t.editorConfig,a=[{name:`Graphical editor`,id:`graphical-editor`},{name:`Theme`,id:`theme`},{name:`Diagram`,id:`diagram`}],s=R(`graphical-editor`);return(e,t)=>(x(),A(B,null,[t[15]||=k(`p`,{class:`title`},`Settings`,-1),o(ug,{modelValue:s.value,"onUpdate:modelValue":t[14]||=e=>s.value=e,tabs:a,class:`settings-tabs`},{default:b(()=>[k(`div`,s_,[s.value==`graphical-editor`?(x(),A(B,{key:0},[o(Q,{subtitle:`Absolute/relative point translation precision`,modelValue:z(n).translationPrecision,"onUpdate:modelValue":t[0]||=e=>z(n).translationPrecision=e,"default-value":z($).translationPrecision},null,8,[`modelValue`,`default-value`]),o(Q,{subtitle:`Resize precision`,modelValue:z(n).resizePrecision,"onUpdate:modelValue":t[1]||=e=>z(n).resizePrecision=e,"default-value":z($).resizePrecision},null,8,[`modelValue`,`default-value`]),o(Q,{subtitle:`Line point pos precision`,modelValue:z(n).linePointPosPrecision,"onUpdate:modelValue":t[2]||=e=>z(n).linePointPosPrecision=e,"default-value":z($).linePointPosPrecision},null,8,[`modelValue`,`default-value`]),o(Q,{subtitle:`Line point distance precision`,modelValue:z(n).linePointDistancePrecision,"onUpdate:modelValue":t[3]||=e=>z(n).linePointDistancePrecision=e,"default-value":z($).linePointDistancePrecision},null,8,[`modelValue`,`default-value`]),o(Q,{subtitle:`Axis aligned pos precision`,modelValue:z(n).axisAlignedPosPrecision,"onUpdate:modelValue":t[4]||=e=>z(n).axisAlignedPosPrecision=e,"default-value":z($).axisAlignedPosPrecision},null,8,[`modelValue`,`default-value`]),o(Q,{subtitle:`Rotation precision`,modelValue:z(n).rotationPrecision,"onUpdate:modelValue":t[5]||=e=>z(n).rotationPrecision=e,"default-value":z($).rotationPrecision},null,8,[`modelValue`,`default-value`]),o(i_,{subtitle:`Grid`,modelValue:z(i).gridEnabled,"onUpdate:modelValue":t[6]||=e=>z(i).gridEnabled=e},null,8,[`modelValue`]),o(i_,{subtitle:`Snap to elements/points`,modelValue:z(i).snappingEnabled,"onUpdate:modelValue":t[7]||=e=>z(i).snappingEnabled=e},null,8,[`modelValue`])],64)):s.value==`theme`?(x(),A(B,{key:1},[o(r_,{subtitle:`Light mode primary color`,modelValue:z(r).lightPrimaryColor,"onUpdate:modelValue":t[8]||=e=>z(r).lightPrimaryColor=e,"default-value":z(a_).lightPrimaryColor},null,8,[`modelValue`,`default-value`]),o(r_,{subtitle:`Light mode background color`,modelValue:z(r).lightBackgroundColor,"onUpdate:modelValue":t[9]||=e=>z(r).lightBackgroundColor=e,"default-value":z(a_).lightBackgroundColor},null,8,[`modelValue`,`default-value`]),o(r_,{subtitle:`Dark mode primary color`,modelValue:z(r).darkPrimaryColor,"onUpdate:modelValue":t[10]||=e=>z(r).darkPrimaryColor=e,"default-value":z(a_).darkPrimaryColor},null,8,[`modelValue`,`default-value`]),o(r_,{subtitle:`Dark mode background color`,modelValue:z(r).darkBackgroundColor,"onUpdate:modelValue":t[11]||=e=>z(r).darkBackgroundColor=e,"default-value":z(a_).darkBackgroundColor},null,8,[`modelValue`,`default-value`])],64)):s.value==`diagram`?(x(),A(B,{key:2},[o(i_,{subtitle:`Font subsetting`,modelValue:z(r).enableFontSubsetting,"onUpdate:modelValue":t[12]||=e=>z(r).enableFontSubsetting=e},null,8,[`modelValue`]),o(i_,{subtitle:`External fonts`,modelValue:z(r).enableExternalFonts,"onUpdate:modelValue":t[13]||=e=>z(r).enableExternalFonts=e},null,8,[`modelValue`])],64)):U(``,!0)])]),_:1},8,[`modelValue`])],64))}}),[[`__scopeId`,`data-v-574c0955`]]),l_={class:`modal-mask`},u_=t(e({__name:`Settings`,props:{screenMenu:{type:Boolean,default:!1}},setup(e){let t=R(!1),n=R(null);return c(n,()=>{t.value=!1}),(r,i)=>{let a=d(`ClientOnly`);return x(),A(B,null,[o(ag,{icon:`vpi-settings`,label:`Settings`,class:L([`settings-button`,{"screen-menu":e.screenMenu}]),"screen-menu":e.screenMenu,onClick:i[0]||=e=>t.value=!0},null,8,[`class`,`screen-menu`]),o(a,null,{default:b(()=>[(x(),H(mt,{to:`body`},[o(at,{name:`modal`,persisted:``},{default:b(()=>[F(k(`div`,l_,[k(`div`,{ref_key:`dialog`,ref:n,class:`modal-container`},[o(c_)],512)],512),[[ut,t.value]])]),_:1})]))]),_:1})],64)}}}),[[`__scopeId`,`data-v-31eb380a`]]);r();var d_={key:0,class:`pwa-snackbar`,role:`alertdialog`,"aria-labelledby":`pwa-message`},f_=t(e({__name:`RegisterSW`,setup(e){let t=R(!1),n=R(100);function r(){t.value=!0,function(){let e=null;function r(i){e||=i;let a=i-e,o=Math.max(0,100-a/2500*100);o<=0?t.value=!1:(n.value=o,requestAnimationFrame(r))}requestAnimationFrame(r)}()}return _(async()=>{let{registerSW:e}=await ft(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register.uFdBV7_1.js`);return{registerSW:e}},[]);e({immediate:!0,onOfflineReady:r,onRegistered(){console.info(`Service Worker registered`)},onRegisterError(e){console.error(`Service Worker registration error!`,e)}})}),(e,r)=>t.value?(x(),A(`div`,d_,[r[0]||=k(`div`,{id:`pwa-message`,class:`snackbar-message`},`App ready to work offline`,-1),k(`div`,{class:`progress-bar`,style:hn({width:n.value+`%`})},null,4)])):U(``,!0)}}),[[`__scopeId`,`data-v-e1d935cb`]]),p_={install(e){let t=e.runWithContext(()=>a().isDark);D(t,e=>{m_(e)}),pe(()=>{m_(t.value)})}};function m_(e){let t=e?`#1B1B1F`:`#ffffff`,n=document.querySelector(`meta[name=theme-color]`);if(n)n.setAttribute(`content`,t);else{let e=document.createElement(`meta`);e.name=`theme-color`,e.content=t,document.head.appendChild(e)}}var h_=e({__name:`CustomNavBarMenuLink`,props:{item:{type:Object,required:!0},screenMenu:{type:Boolean,default:!1}},setup(e){let t=e,n=P(()=>({...t.item,target:t.item.target??(i.value?`_blank`:void 0)})),r=g(),i=P(()=>r.embedded!=null);return(t,r)=>(x(),H(up,{item:n.value,screen:e.screenMenu},null,8,[`item`,`screen`]))}});r();var g_={extends:eh,async enhanceApp({app:e}){e.component(`EmbeddedHylimoEditor`,rh),e.component(`StaticDiagram`,sh),e.component(`DiagramExample`,lh),e.component(`DiagramGallery`,eg),e.component(`NavTeleportTarget`,ng),e.component(`CustomNavBarMenuLink`,h_),e.component(`Settings`,u_);{e.use(p_);let{lspPlugin:t}=await ft(async()=>{let{lspPlugin:e}=await import(`./lspPlugin.C5bvFL50.js`);return{lspPlugin:e}},__vite__mapDeps([32,2,1,5,31,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,7,29,30,33]));e.use(t)}},Layout(){return s(eh.Layout,null,{"layout-bottom":()=>s(f_)})}};export{$ as a,fg as c,rd as d,ac as f,o_ as i,ag as l,f_ as n,pg as o,W as p,a_ as r,dg as s,g_ as t,om as u};