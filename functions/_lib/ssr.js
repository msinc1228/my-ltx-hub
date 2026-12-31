const O=`<script>
(function () {
  try {
    var tm = localStorage.getItem('ltx.theme')
    var rt = tm === 'light' ? 'light' : tm === 'system' ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : 'dark'
    document.documentElement.dataset.theme = rt
    var tc = document.querySelector('meta[name="theme-color"]')
    if (tc) tc.content = rt === 'light' ? '#f5f6f8' : '#0f1013'
    var cs = document.querySelector('meta[name="color-scheme"]')
    if (cs) cs.content = rt
  } catch (e) {}
  try {
    var p = JSON.parse(localStorage.getItem('ltx.prefs') || '{}')
    if (p && p.coverMode === 'landscape') document.documentElement.dataset.cover = 'landscape'
    var hide = !!(p && (p.hideDownloaded || p.hideOwned || p.hideWanted))
    if (!hide) {
      var ba = JSON.parse(localStorage.getItem('ltx.blockedActors') || '[]')
      if (Array.isArray(ba) && ba.length) hide = true
    }
    if (!hide) {
      var dm = JSON.parse(localStorage.getItem('ltx.dismiss') || '[]')
      if (Array.isArray(dm) && dm.length) hide = true
    }
    if (!hide) {
      var st = JSON.parse(localStorage.getItem('ltx.sort') || 'null')
      if (st && st.field === 'recommend') hide = true
    }
    if (hide) document.documentElement.dataset.ssrCountsPending = '1'
  } catch (e) {}
  try {
    if (localStorage.getItem('ltx.sideCollapsed') === '1') document.documentElement.classList.add('side-collapsed')
  } catch (e) {}
})()
<\/script>`,M=`<script>
(function () {
  var T = { 'zh-CN': ['资源库', '加载中…'], 'zh-TW': ['資源庫', '載入中…'],
    en: ['Library', 'Loading…'], ja: ['ライブラリ', '読み込み中…'], ko: ['라이브러리', '불러오는 중…'] }
  var l = null
  try { l = localStorage.getItem('ltx.lang') } catch (e) {}
  if (!T[l]) {
    l = 'en'
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']
    for (var i = 0; i < langs.length; i++) {
      var s = String(langs[i]).toLowerCase()
      if (s.indexOf('zh') === 0) { l = /hant|-tw|-hk|-mo/.test(s) ? 'zh-TW' : 'zh-CN'; break }
      if (s.indexOf('ja') === 0) { l = 'ja'; break }
      if (s.indexOf('ko') === 0) { l = 'ko'; break }
      if (s.indexOf('en') === 0) { l = 'en'; break }
    }
  }
  document.documentElement.lang = l
  if (!document.documentElement.dataset.ssr) document.title = 'Jasna-LTX ' + T[l][0]
  var name = document.querySelector('.sk-name'), note = document.querySelector('.sk-note')
  if (name) name.textContent = T[l][0]
  if (note) note.textContent = T[l][1]
})()
<\/script>`,A="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23ff5c7a'/%3E%3Cstop offset='1' stop-color='%23ff8f6b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='15' fill='url%28%23g%29'/%3E%3Cpath d='M20 14h10v27h16v9H20z' fill='%23fff'/%3E%3C/svg%3E",I="html,body{color:#e8e8ec;background:#0f1013;margin:0}html[data-theme=light],html[data-theme=light] body{color:#181a20;background:#f5f6f8}.sr-only{clip:rect(0 0 0 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}";let T=null,w=null;async function _(s,t,e){const r=new URL(t.url).origin;if(s&&s.ASSETS&&typeof s.ASSETS.fetch=="function"){const c=await s.ASSETS.fetch(new Request(r+e));if(c&&c.ok)return c.text()}const i=await fetch(r+e,{cf:{cacheTtl:300}});if(!i.ok)throw new Error("asset "+e+" unavailable");return i.text()}async function k(s,t){return T==null&&(T=await _(s,t,"/ssr/ssr.css")),T}async function B(s,t,e){return w==null&&(w=await _(s,t,"/ssr/shell.html")),w.split("__ORIGIN__").join(e)}function a(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function J(s){return JSON.stringify(s).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function q(s,t){const e=[...String(s||"")];return e.length<=t?e.join(""):e.slice(0,Math.max(1,t-1)).join("").trimEnd()+"…"}function b(s){const{lang:t="zh-CN",ssrAttr:e,title:r,description:i,canonical:c,robots:h="index,follow,max-image-preview:large",ogType:o="website",ogImage:n,jsonLd:l,ssrCss:m}=s,g=e?` data-ssr="${a(e)}"`:"";return`<!doctype html>
<html lang="${a(t)}"${g}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${a(r)}</title>
<meta name="description" content="${a(i)}">
<meta name="robots" content="${a(h)}">
<meta name="rating" content="adult">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="canonical" href="${a(c)}">
<meta property="og:type" content="${a(o)}">
<meta property="og:site_name" content="Jasna-LTX">
<meta property="og:title" content="${a(r)}">
<meta property="og:description" content="${a(i)}">
<meta property="og:url" content="${a(c)}">
<meta property="og:locale" content="zh_CN">
<meta property="og:locale:alternate" content="zh_TW">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:locale:alternate" content="ja_JP">
<meta property="og:locale:alternate" content="ko_KR">
<meta property="og:image" content="${a(n)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Jasna-LTX 资源库">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${a(r)}">
<meta name="twitter:description" content="${a(i)}">
<meta name="twitter:image" content="${a(n)}">
<script type="application/ld+json">${J(l)}<\/script>
<link rel="icon" type="image/svg+xml" href="${A}">
<meta name="theme-color" content="#0f1013">
<meta name="color-scheme" content="dark light">
<meta name="ltx-app" content="ltx-115">
<style>${I}</style>
${O}
  <script type="module" crossorigin src="/assets/index-CsqDEksL.js"><\/script>
  <link rel="modulepreload" crossorigin href="/assets/core-CAZ9oN9l.js">
  <link rel="stylesheet" crossorigin href="/assets/core-DQBHx4KA.css">
  <link rel="stylesheet" crossorigin href="/assets/index-BwrzRhJJ.css">
<style id="ltx-ssr-css">${m}</style>
</head>
<body>
<a class="hp-link" href="/api/export" rel="nofollow" tabindex="-1" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">export</a>
`}function C(s){return`<script type="application/json" id="__LTX_INIT__">${J(s)}<\/script>
${M}
</body>
</html>`}function S(s,t){const e=[{"@id":`${s}/#website`,"@type":"WebSite",alternateName:["Jasna-LTX","LTX"],name:"Jasna-LTX 资源库",potentialAction:{"@type":"SearchAction","query-input":"required name=search_term_string",target:`${s}/?q={search_term_string}`},url:`${s}/`}];return t&&e.push(t),{"@context":"https://schema.org","@graph":e}}function P(s){return q(s.title_zh||s.title||"",38)}function j(s,t={}){const e=a(s.code||""),r=a(s.title_zh||s.title||""),i=a(s.cover||""),c=a(`${s.code||""} ${s.title_zh||s.title||""}`),h=t.eager?' loading="eager" decoding="async" fetchpriority="high"':' loading="lazy" decoding="async"',o=typeof s.score=="number"&&!Number.isNaN(s.score)?`<span class="ssr-score">★ ${s.score.toFixed(2)}</span>`:"",n=[];Array.isArray(s.actors)&&n.push(...s.actors.slice(0,2)),s.date&&n.push(s.date);const l=a(n.join(" · "));return`<a class="ssr-card" href="/movie/${encodeURIComponent(s.code||"")}"><div class="ssr-thumb"><img src="${i}" alt="${c}"${h}><span class="ssr-code">${e}</span>${o}</div><div class="ssr-body"><h2 class="ssr-title">${r}</h2><div class="ssr-meta">${l}</div><div class="ssr-acts" aria-hidden="true"><span class="ssr-act-ph"></span><span class="ssr-act-ph"></span></div></div></a>`}function E(s,t,e){const r=[],i=Array.isArray(t.actorTotals)?t.actorTotals:s.actorTotals.slice(0,48);r.push(`<a class="ssr-actor-row sep${e?"":" on"}" href="/"><span class="ssr-ava ssr-ava-all">★</span><span class="ssr-actor-name">全部</span><span class="ssr-actor-cnt">${s.catalogTotal}</span></a>`);for(const[o,n]of i){const l=s.avatars[o],m=l?`<img class="ssr-ava" src="${a(l)}" alt="" loading="lazy" decoding="async">`:`<span class="ssr-ava ssr-ava-all">${a([...o][0]||"?")}</span>`;r.push(`<a class="ssr-actor-row${e===o?" on":""}" href="/?actor=${encodeURIComponent(o)}">${m}<span class="ssr-actor-name">${a(o)}</span><span class="ssr-actor-cnt">${n}</span></a>`)}const c=t.statusCounts,h=t.items.slice(0,24).map((o,n)=>j(o,{eager:n<6})).join("");return`<div class="ssr-app"><header class="ssr-head"><a class="ssr-brand" href="/"><span class="ssr-mark">Jasna-LTX</span><span class="ssr-brand-name">资源库</span></a><div class="ssr-search" aria-hidden="true"></div><div class="ssr-sort" aria-hidden="true"></div><a class="ssr-nav-pill push" href="/playlist">片单广场</a></header><div class="ssr-layout"><aside class="ssr-side" aria-label="热门女优"><div class="ssr-side-head"><div class="ssr-side-input" aria-hidden="true"></div></div><nav class="ssr-side-list">${r.join("")}</nav></aside><main class="ssr-main"><div class="ssr-toolbar"><div class="ssr-segs"><span class="ssr-seg on">全部 ${c.all}</span><span class="ssr-seg">已确认 ${c.ok}</span><span class="ssr-seg">待确认 ${c.pending}</span></div></div><div class="ssr-score-bar" aria-hidden="true"><div class="ssr-score-info"><span class="ssr-score-head"><span class="ssr-score-star">★</span><span>综合评分</span></span><span class="ssr-score-desc">优先展示近 24 小时入库高分 · 多维度算法评分排序</span></div><div class="ssr-score-wins"><span class="ssr-score-win on">今日</span><span class="ssr-score-win">本周</span><span class="ssr-score-win">本月</span></div></div><section class="ssr-grid">${h}</section></main></div></div>`}async function F({origin:s,catalog:t,firstPage:e,actor:r,env:i,request:c}){const h=await k(i,c),o=`${s}/og-image.png`;if(r){const d=`${s}/?actor=${encodeURIComponent(r)}`,u=e.items.slice(0,6).map(x=>x.code).filter(Boolean),f=`${r} 作品合集 (${e.total}部) - Jasna-LTX 资源库`,v=`${r} 在 Jasna-LTX 资源库收录 ${e.total} 部作品${u.length?`，代表番号：${u.join("、")}`:""}，查看高清封面、评分、截图与完整片目。`,y=S(s,{"@type":"CollectionPage",name:f,description:v,url:d,isPartOf:{"@id":`${s}/#website`},inLanguage:["zh-CN","zh-TW","en","ja","ko"]});return b({ssrAttr:"actor",title:f,description:v,canonical:d,ogImage:e.items[0]?.cover||o,jsonLd:y,ssrCss:h})+`<div id="app">
${E(t,e,r)}</div>
`+C({actor:r,firstPage:e,gated:!1,mode:"actor"})}const n=`${s}/`,l="Jasna-LTX 资源库",m="Jasna-LTX 资源库：按番号、标题、女优、片商与分类检索作品，查看封面、评分与截图。",g=S(s,{"@type":"CollectionPage",description:m,isPartOf:{"@id":`${s}/#website`},name:l,numberOfItems:t.catalogTotal,url:n});return b({ssrAttr:"home",title:l,description:m,canonical:n,ogImage:o,jsonLd:g,ssrCss:h})+`<div id="app">
${E(t,e,null)}</div>
`+C({firstPage:e,gated:!1,mode:"home"})}async function W({origin:s,catalog:t,item:e,related:r,env:i,request:c,code:h}){const o=await k(i,c),n=e?e.code:String(h||"").toUpperCase(),l=`${s}/movie/${encodeURIComponent(n)}`,m=e?P(e):"",g=e?`${n} ${e.title_zh||e.title||""}`.trim():"",d=e&&e.cover?e.cover:`${s}/og-image.png`;if(!e){const p=`${n} - 未找到该作品 - Jasna-LTX 资源库`,$=`${n} · 未找到该作品 - Jasna-LTX 资源库`;return{status:404,html:b({ssrAttr:"movie",title:p,description:$,canonical:l,robots:"noindex,nofollow",ogType:"website",ogImage:d,jsonLd:{"@context":"https://schema.org","@type":"Movie",name:p,url:l},ssrCss:o})+`<div id="app">
<main class="ssr-shell"><header class="ssr-bar"><a class="ssr-bar-brand" href="/"><span class="ssr-mark">Jasna-LTX</span><span>资源库</span></a><nav class="ssr-nav"><a href="/">首页</a><a href="/playlist">片单广场</a></nav></header><nav class="ssr-crumb" aria-label="Breadcrumb"><a href="/">首页</a><span>/</span><span>${a(n)}</span></nav><h1>未找到该作品 - Jasna-LTX 资源库</h1><p>${a(n)}</p></main>
</div>
`+C({code:n,firstPage:{items:[],total:0,offset:0,limit:1,snapshot:t.snapshot,metadataIncluded:!1,catalogTotal:t.catalogTotal,baseTotal:0,hasPending:t.hasPending,detailsPending:t.globalCounts?t.globalCounts.detailsPending:0,statusCounts:{all:0,ok:0,pending:0},actorCounts:[],genreCounts:[],makerCounts:[],typeCounts:[],subCount:0,soloCount:0,t98Count:0,actors:[],actorTotals:[],genreTotals:[],updated_at:t.updatedAt,nyaa:null,avatars:{},genres:{}},gated:!1,mode:"movie"})}}const u=`${n} ${m} - Jasna-LTX 资源库`,f=`${n} · Jasna-LTX 资源库 · ${e.title_zh||e.title||""}`,v={"@context":"https://schema.org","@type":"Movie",name:`${n} ${m} - Jasna-LTX 资源库`,url:l},y=Array.isArray(e.actors)&&e.actors[0]?e.actors[0]:null,x=[];for(const p of(e.genres||[]).slice(0,4)){const $=t.genres[p]&&t.genres[p][0]||p;x.push(`<a class="ssr-chip" href="/?genre=${encodeURIComponent(p)}">${a($)}</a>`)}const N=y?`<a href="/?actor=${encodeURIComponent(y)}">${a(y)}</a><span>/</span>`:"",X=r.slice(0,6).map((p,$)=>j(p,{eager:$<3})).join(""),z=`<main class="ssr-shell"><header class="ssr-bar"><a class="ssr-bar-brand" href="/"><span class="ssr-mark">Jasna-LTX</span><span>资源库</span></a><nav class="ssr-nav"><a href="/">首页</a><a href="/playlist">片单广场</a></nav></header><nav class="ssr-crumb" aria-label="Breadcrumb"><a href="/">首页</a><span>/</span>${N}<span>${a(n)}</span></nav><article class="ssr-detail"><div><img class="ssr-detail-cover" src="${a(e.cover||"")}" alt="${a(g)}" fetchpriority="high"></div><div><span class="ssr-chip">${a(n)}</span><h1>${a(g)}</h1><div class="ssr-chips">${x.join("")}</div></div></article><h2 class="ssr-sec-h">相关作品</h2><section class="ssr-grid">${X}</section></main>`,L={};for(const p of e.genres||[])t.genres[p]&&(L[p]=t.genres[p]);const R={items:[e],total:1,offset:0,limit:1,snapshot:t.snapshot,metadataIncluded:!1,catalogTotal:t.catalogTotal,baseTotal:1,hasPending:t.hasPending,detailsPending:t.globalCounts.detailsPending,statusCounts:{all:1,ok:e.pending?0:1,pending:e.pending?1:0},actorCounts:[],genreCounts:[],makerCounts:[],typeCounts:[],subCount:e.subtitle?1:0,soloCount:(e.actors||[]).length===1?1:0,t98Count:(e.linkType==="ed2k"||/^ed2k:/i.test(String(e.link||"")))&&/98T/i.test(String(e.link||""))?1:0,actors:[],actorTotals:[],genreTotals:[],updated_at:t.updatedAt,nyaa:null,avatars:{},genres:L};return{status:200,html:b({ssrAttr:"movie",title:u,description:f,canonical:l,ogType:"video.movie",ogImage:d,jsonLd:v,ssrCss:o})+`<div id="app">
${z}</div>
`+C({code:n,firstPage:R,gated:!1,mode:"movie"})}}async function H({origin:s,env:t,request:e,listsPage:r,canonicalPath:i="/playlist"}){const c=await k(t,e),h=`${s}${i}`,o="片单广场 - Jasna-LTX 资源库",n="浏览 Jasna-LTX 热门公开片单与精选合集。",l=S(s),g=`<main class="ssr-shell"><header class="ssr-bar"><a class="ssr-bar-brand" href="/"><span class="ssr-mark">Jasna-LTX</span><span>资源库</span></a><nav class="ssr-nav"><a href="/">首页</a><a href="/playlist">片单广场</a></nav></header><section class="ssr-list-grid">${(r.items||[]).map(d=>{const u=d.description?`<p class="ssr-meta">${a(d.description)}</p>`:"",f=Number(d.itemCount??d.itemsCount??d.count??0),v=Number(d.likes??d.likeCount??0);return`<a class="ssr-list-card" href="/playlist?id=${encodeURIComponent(d.id)}"><h2 class="ssr-title">${a(d.title)}</h2>${u}<div class="ssr-meta">${f} · ♥ ${v}</div></a>`}).join("")}</section></main>`;return b({ssrAttr:"lists",title:o,description:n,canonical:h,ogImage:`${s}/og-image.png`,jsonLd:l,ssrCss:c})+`<div id="app">
${g}</div>
`+C({gated:!1,listsPage:r,mode:"lists"})}function D({origin:s}){return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>找不到页面</title>
<meta name="robots" content="noindex">
<link rel="icon" type="image/svg+xml" href="${A}">
<meta name="theme-color" content="#0f1013">
<meta name="color-scheme" content="dark light">
<style>${I}body{font:14px/1.6 -apple-system,BlinkMacSystemFont,system-ui,"PingFang SC","Microsoft YaHei",sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center}.nf{text-align:center;padding:24px}.nf h1{font-size:56px;margin:0;letter-spacing:.06em}.nf p{color:#8c8f9a;margin:8px 0 20px}.nf a{display:inline-block;padding:8px 18px;border:1px solid #2a2c34;border-radius:999px;color:inherit;text-decoration:none;background:#17181d}</style>
</head>
<body>
<div class="nf"><h1>404</h1><p>找不到页面</p><a href="/">返回首页</a></div>
</body>
</html>`}export{a as esc,B as getShell,k as getSsrCss,J as jsonForScript,F as renderHome,W as renderMovie,D as renderNotFound,H as renderPlaylist};
