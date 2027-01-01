(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[86623,e=>{var t=e.i(43476),r=e.i(71645),a=e.i(22016),i=e.i(86374),o=e.i(17635);let l=(0,i.y)("blog_hub"),n="blog_hub_promise_v2",s=[["/most-attractive-male-muscles","Attractive muscles meta-analysis"],["/doggcrapp-training","Doggcrapp (DC) guide"],["/exercises","Exercise library"],["/muscles","Muscle groups"],["/programs","Free programs"],["/tools","Lifting calculators"],["/surpass-vs-hevy","Surpass vs Hevy"],["/import-workout-history","Import 5-app CSV"]],c=["alternatives-to-rp-hypertrophy-app","best-hypertrophy-app-ios-review","rpe-vs-rir-autoregulation-2025"],d=new Set(["newest","oldest","title"]);function h(e){return!e||Number.isNaN(new Date(e).getTime())?"":new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"}).format(new Date(e))}e.s(["default",0,function({allPosts:e,categories:i}){let[u,p]=(0,r.useState)(""),[g,m]=(0,r.useState)(""),[f,x]=(0,r.useState)("newest"),[b,w]=(0,r.useState)(24),y=(0,r.useRef)(!1);(0,r.useEffect)(()=>{let e=new URLSearchParams(window.location.search),t=e.get("search")||"",r=e.get("category")||"",a=e.get("sort")||"newest";t&&p(t),r&&i.includes(r)&&m(r),d.has(a)&&x(a),y.current=!0},[i]),(0,r.useEffect)(()=>{if(!y.current)return;let e=window.setTimeout(()=>{let e=new URL(window.location.href),t=u.trim();t?e.searchParams.set("search",t):e.searchParams.delete("search"),g?e.searchParams.set("category",g):e.searchParams.delete("category"),"newest"!==f?e.searchParams.set("sort",f):e.searchParams.delete("sort");let r=`${e.pathname}${e.search}${e.hash}`;r!==`${window.location.pathname}${window.location.search}${window.location.hash}`&&window.history.replaceState(null,"",r)},350);return()=>window.clearTimeout(e)},[u,g,f]);let v=!u&&!g,E=(0,r.useMemo)(()=>v?c.map(t=>e.find(e=>e.slug===t)).filter(Boolean).slice(0,3):[],[e,v]),A=(0,r.useMemo)(()=>new Set(E.map(e=>e.slug)),[E]),C=(0,r.useMemo)(()=>{let t=v?e.filter(e=>!A.has(e.slug)):e;if(g&&(t=t.filter(e=>e.category===g)),u){let e=u.toLowerCase().trim();t=t.filter(t=>t.title.toLowerCase().includes(e)||t.excerpt.toLowerCase().includes(e))}let r=[...t];return"oldest"===f?r.sort((e,t)=>new Date(e.date)-new Date(t.date)):"title"===f?r.sort((e,t)=>e.title.localeCompare(t.title)):r.sort((e,t)=>new Date(t.date)-new Date(e.date)),r},[e,A,u,g,v,f]),M=C.slice(0,b),N=C.slice(b),F=b<C.length;return(0,t.jsxs)("div",{className:"blog-page",children:[(0,t.jsx)("style",{children:`
        .blog-page {
          min-height: 100vh;
          background: #050507;
          color: #F2F4F8;
        }

        .blog-wrap {
          width: min(1160px, calc(100% - 32px));
          margin: 0 auto;
        }

        .blog-hero {
          padding: 58px 0 44px;
          border-bottom: 1px solid #2A2E38;
          background: #050507;
        }

        .blog-hero h1 {
          max-width: 820px;
          margin: 0;
          color: #F2F4F8;
          font-size: clamp(2.5rem, 6vw, 4.6rem);
          line-height: 0.98;
          font-weight: 850;
          letter-spacing: -0.025em;
        }

        .blog-hero p {
          max-width: 68ch;
          margin: 18px 0 0;
          color: #A8B3C2;
          font-size: 1.08rem;
          line-height: 1.65;
        }

        .blog-metrics {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .blog-metrics span {
          border: 1px solid #2A2E38;
          border-radius: 10px;
          padding: 8px 13px;
          color: #FFD60A;
          background: #12141A;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .blog-hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .blog-hero-actions a {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          padding: 0 18px;
          text-decoration: none;
          font-weight: 800;
        }

        .blog-hero-actions a:first-child {
          background: #FFD60A;
          color: #050507;
        }

        .blog-hero-actions a:last-child {
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
        }

        .blog-library {
          padding: 44px 0 84px;
          background: #0A0C10;
          color: #F2F4F8;
        }

        .library-top {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 22px;
        }

        .library-top h2 {
          margin: 0;
          color: #F2F4F8;
          font-size: clamp(1.75rem, 3.6vw, 2.5rem);
          line-height: 1.08;
          letter-spacing: -0.02em;
        }

        .library-top p {
          max-width: 70ch;
          margin: 10px 0 0;
          color: #A8B3C2;
          font-size: 1rem;
          line-height: 1.6;
        }

        .library-top > span {
          color: #808A99;
          font-weight: 700;
          white-space: nowrap;
        }

        .library-controls {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .library-controls input,
        .library-controls select {
          min-height: 46px;
          border-radius: 10px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
          font-size: 0.96rem;
          font-weight: 600;
        }

        .library-controls input {
          flex: 1 1 300px;
          padding: 0 14px;
        }

        .library-controls select {
          padding: 0 14px;
        }

        .category-row,
        .seo-links {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 10px;
          margin-bottom: 14px;
        }

        .category-row button {
          min-height: 40px;
          padding: 0 15px;
          border-radius: 999px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #A8B3C2;
          cursor: pointer;
          font-weight: 700;
          white-space: nowrap;
        }

        .category-row button.selected {
          border-color: #FFD60A;
          background: #FFD60A;
          color: #050507;
        }

        .seo-links {
          flex-wrap: wrap;
          overflow: visible;
          margin-bottom: 24px;
        }

        .seo-links a {
          padding: 7px 13px;
          border-radius: 999px;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          background: var(--ink, #0f1116);
          color: var(--fog, #9da6b5);
          font-size: 0.84rem;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 140ms ease, color 140ms ease;
        }

        .seo-links a:hover,
        .seo-links a:focus-visible {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--bone, #f4f6f9);
        }

        .featured-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin: 0 0 24px;
        }

        .featured-card {
          display: block;
          min-height: 165px;
          padding: 20px;
          border-radius: 14px;
          border: 1px solid #2A2E38;
          background: #1A1D24;
          color: #F2F4F8;
          text-decoration: none;
          transition: border-color 140ms ease;
        }

        .featured-card:hover {
          border-color: #FFD60A;
        }

        .featured-card span {
          color: #FFD60A;
          font-size: 0.8rem;
          font-weight: 750;
        }

        .featured-card h3 {
          margin: 10px 0 10px;
          font-size: 1.08rem;
          line-height: 1.3;
          color: #F2F4F8;
        }

        .featured-card p {
          margin: 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .article-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 14px;
        }

        .article-card {
          color: inherit;
          text-decoration: none;
        }

        .article-card article {
          display: flex;
          flex-direction: column;
          min-height: 185px;
          height: 100%;
          border-radius: 14px;
          padding: 18px;
          border: 1px solid #2A2E38;
          background: #12141A;
          transition: border-color 140ms ease;
        }

        .article-card:hover article {
          border-color: #FFD60A;
        }

        .article-card span {
          color: #FFD60A;
          font-weight: 700;
          font-size: 0.8rem;
          margin-bottom: 10px;
        }

        .article-card h3 {
          margin: 0 0 12px;
          color: #F2F4F8;
          font-size: 1.04rem;
          line-height: 1.34;
        }

        .article-card p {
          margin: 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .article-card time {
          margin-top: auto;
          padding-top: 14px;
          color: #808A99;
          font-size: 0.8rem;
          font-weight: 650;
        }

        .blog-cta {
          margin: 32px 0;
          padding: 26px;
          border-radius: 16px;
          border: 1px solid #2A2E38;
          background: #12141A;
          color: #F2F4F8;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .blog-cta h2 {
          margin: 0 0 8px;
          font-size: 1.4rem;
          line-height: 1.15;
        }

        .blog-cta p {
          margin: 0;
          color: #A8B3C2;
          line-height: 1.55;
        }

        .blog-cta a {
          flex: 0 0 auto;
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          padding: 0 18px;
          background: #FFD60A;
          color: #050507;
          text-decoration: none;
          font-weight: 800;
        }

        .load-more-row {
          margin-top: 28px;
          text-align: center;
        }

        .load-more-row button {
          min-height: 46px;
          padding: 0 23px;
          border-radius: 10px;
          border: 1px solid #2A2E38;
          background: #1A1D24;
          color: #F2F4F8;
          cursor: pointer;
          font-weight: 750;
        }

        .library-map {
          margin-top: 34px;
          border-top: 1px solid #2A2E38;
          border-bottom: 1px solid #2A2E38;
        }

        .library-map summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          min-height: 58px;
          color: #F2F4F8;
          cursor: pointer;
          font-weight: 750;
          list-style: none;
        }

        .library-map summary::-webkit-details-marker {
          display: none;
        }

        .library-map summary::after {
          content: '+';
          color: #A8B3C2;
          font-size: 1.4rem;
          line-height: 1;
        }

        .library-map[open] summary::after {
          content: '−';
        }

        .library-map summary span:last-child {
          color: #808A99;
          font-size: 0.84rem;
          font-weight: 650;
        }

        .library-map nav {
          padding: 4px 0 24px;
        }

        .library-map-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 8px 18px;
        }

        .library-map-grid a {
          display: block;
          padding: 8px 0;
          color: #A8B3C2;
          font-size: 0.9rem;
          line-height: 1.35;
          text-decoration: underline;
          text-decoration-color: #2A2E38;
          text-underline-offset: 3px;
        }

        .library-map-grid a:hover {
          color: #FFD60A;
          text-decoration-color: #FFD60A;
        }

        .library-map-grid small {
          display: block;
          margin-bottom: 2px;
          color: #808A99;
          font-size: 0.74rem;
          font-weight: 700;
        }

        .empty-state {
          padding: 38px;
          text-align: center;
          color: #A8B3C2;
          font-weight: 700;
        }

        @media (max-width: 760px) {
          .blog-hero {
            padding: 44px 0 36px;
          }

          .library-top {
            align-items: flex-start;
            flex-direction: column;
          }

          .featured-row {
            grid-template-columns: 1fr;
          }

          .blog-cta {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}),(0,t.jsx)("section",{className:"blog-hero",children:(0,t.jsxs)("div",{className:"blog-wrap",children:[(0,t.jsx)("h1",{children:"Training library for smarter hypertrophy."}),(0,t.jsx)("p",{children:"Practical guides on progressive overload, RIR, deloads, exercise selection, recovery, evidence-backed fundamentals, workout imports, and programming decisions."}),(0,t.jsxs)("div",{className:"blog-metrics",children:[(0,t.jsxs)("span",{children:[e.length," guides"]}),(0,t.jsxs)("span",{children:[i.length," topics"]}),(0,t.jsx)("span",{children:"Built for Surpass lifters"})]}),(0,t.jsxs)("div",{className:"blog-hero-actions",style:{alignItems:"center"},children:[(0,t.jsx)("a",{href:l,target:"_blank",rel:"noopener noreferrer","data-global-cta":"blog_hub_hero","data-app-store-placement":"blog_hub_hero","data-app-store-campaign":"blog_hub","data-experiment":"blog_hub_cta","data-experiment-variant":"outcome_v1","data-copy-version":n,children:"Start free on iPhone"}),(0,t.jsx)(a.default,{href:"#library",children:"Browse articles"}),(0,t.jsx)(o.default,{url:l,title:"Scan on iPhone",caption:"Open Surpass directly in the App Store"})]})]})}),(0,t.jsx)("section",{className:"blog-library",id:"library",children:(0,t.jsxs)("div",{className:"blog-wrap",children:[(0,t.jsxs)("div",{className:"library-top",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{children:"Find the reason behind the next set."}),(0,t.jsx)("p",{children:"Search the Surpass library when you want the training logic behind the app: how to progress, when to hold back, what to track, and how to move your history."})]}),(0,t.jsxs)("span",{children:[e.length," canonical guides"]})]}),(0,t.jsxs)("div",{className:"library-controls",children:[(0,t.jsx)("input",{type:"text","aria-label":"Search training articles",placeholder:"Search hypertrophy, RIR, creatine, deload...",value:u,onChange:e=>{p(e.target.value),w(24)}}),(0,t.jsxs)("select",{"aria-label":"Sort training articles",value:f,onChange:e=>{x(e.target.value),w(24)},children:[(0,t.jsx)("option",{value:"newest",children:"Newest"}),(0,t.jsx)("option",{value:"oldest",children:"Oldest"}),(0,t.jsx)("option",{value:"title",children:"A-Z"})]})]}),(0,t.jsxs)("div",{className:"category-row","aria-label":"Filter training articles by category",children:[(0,t.jsx)("button",{type:"button",onClick:()=>{m(""),w(24)},className:""===g?"selected":"",children:"All"}),i.map(e=>(0,t.jsx)("button",{type:"button",onClick:()=>{m(e),w(24)},className:g===e?"selected":"",children:e},e))]}),(0,t.jsx)("div",{className:"seo-links",children:s.map(([e,r])=>(0,t.jsx)(a.default,{href:e,children:r},e))}),E.length>0&&(0,t.jsx)("div",{className:"featured-row","aria-label":"Start here",children:E.map(e=>(0,t.jsxs)(a.default,{href:`/blog/${e.slug}`,className:"featured-card",children:[(0,t.jsx)("span",{children:"Start here"}),(0,t.jsx)("h3",{children:e.title}),e.excerpt&&(0,t.jsx)("p",{children:e.excerpt})]},e.slug))}),(0,t.jsx)("div",{className:"article-grid",children:M.map(e=>(0,t.jsx)(a.default,{href:`/blog/${e.slug}`,className:"article-card",children:(0,t.jsxs)("article",{children:[(0,t.jsx)("span",{children:e.category}),(0,t.jsx)("h3",{children:e.title}),e.excerpt&&(0,t.jsx)("p",{children:e.excerpt}),h(e.date)&&(0,t.jsx)("time",{dateTime:e.date,children:h(e.date)})]})},e.slug))}),M.length>11&&(0,t.jsxs)("section",{className:"blog-cta",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{children:"Use the research while you train."}),(0,t.jsx)("p",{children:"Surpass turns RIR, volume, rest timing, imports, and progress history into a faster iPhone workout log."})]}),(0,t.jsx)("a",{href:l,target:"_blank",rel:"noopener noreferrer","data-global-cta":"blog_hub_mid","data-app-store-placement":"blog_hub_mid","data-app-store-campaign":"blog_hub","data-experiment":"blog_hub_cta","data-experiment-variant":"outcome_v1","data-copy-version":n,children:"Start free on iPhone"})]}),F&&(0,t.jsx)("div",{className:"load-more-row",children:(0,t.jsx)("button",{type:"button",onClick:()=>w(e=>e+24),children:"Load more articles"})}),N.length>0&&(0,t.jsxs)("details",{className:"library-map",children:[(0,t.jsxs)("summary",{children:[(0,t.jsx)("span",{children:"Browse more articles in the archive"}),(0,t.jsxs)("span",{children:[N.length," more guides"]})]}),(0,t.jsx)("nav",{"aria-label":"Additional training library archive",children:(0,t.jsx)("div",{className:"library-map-grid",children:N.map(e=>(0,t.jsxs)(a.default,{href:`/blog/${e.slug}`,children:[(0,t.jsx)("small",{children:e.category}),e.title]},`library-map-${e.slug}`))})})]}),0===C.length&&0===E.length&&(0,t.jsx)("p",{className:"empty-state",children:"No articles found."})]})})]})}])},86374,e=>{function t(e){let t=String(e||"surpass_coach").replace(/[^a-zA-Z0-9_]/g,"_");if(t.length<=30)return t;let r=0;for(let t of String(e||""))r=Math.imul(r,31)+t.charCodeAt(0)>>>0;return t.slice(0,22)+"_"+r.toString(36)}function r(e){let t=String(e||"");return/import|hevy|strong_|csv/.test(t)?"17c620c3-741d-4a4e-9cbb-67c365eec41c":/volume|muscle_|hypertrophy|blog_alternatives_to_r|alternatives-to-rp|deload|split/.test(t)?"c4fbbea9-d083-44a4-bb75-dbd7ddd5fda0":/rest_time|warm_up|exercise_|^ex_|plates|logger/.test(t)?"0272684d-f87d-4283-941c-e7dea038e7cc":"4ce8ed5d-6cee-49a1-aae4-23bd5f8951db"}e.s(["y",0,function(e){let a=String(e||"surpass_coach"),i=new URLSearchParams({pt:"128406689",ct:t(a),mt:"8",ppid:r(a)});return`https://apps.apple.com/app/apple-store/id6757132605?${i.toString()}`},"e",0,t,"b",0,r])},17635,e=>{var t=e.i(43476),r=e.i(28835),a=e.i(7991);e.s(["default",0,function({url:e,eyebrow:i="IPHONE HANDOFF",title:o="Scan with iPhone camera",caption:l="Open Surpass directly in the App Store",className:n=""}){return!e||e.length>1200?null:(0,t.jsxs)("aside",{className:`${a.default.card}${n?` ${n}`:""}`,"aria-label":o,children:[(0,t.jsx)("div",{className:a.default.code,children:(0,t.jsx)(r.f,{value:e,size:78,marginSize:1,bgColor:"#ffffff",fgColor:"#0a0b0d",level:"M",title:o})}),(0,t.jsxs)("div",{className:a.default.copy,children:[(0,t.jsx)("span",{className:a.default.eyebrow,children:i}),(0,t.jsx)("strong",{className:a.default.title,children:o}),(0,t.jsx)("span",{className:a.default.caption,children:l})]})]})}])},28835,e=>{let t,r;var a,i,o,l,n,s=e.i(71645),c=Object.defineProperty,d=Object.getOwnPropertySymbols,h=Object.prototype.hasOwnProperty,u=Object.prototype.propertyIsEnumerable,p=(e,t,r)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,g=(e,t)=>{for(var r in t||(t={}))h.call(t,r)&&p(e,r,t[r]);if(d)for(var r of d(t))u.call(t,r)&&p(e,r,t[r]);return e},m=(e,t)=>{var r={};for(var a in e)h.call(e,a)&&0>t.indexOf(a)&&(r[a]=e[a]);if(null!=e&&d)for(var a of d(e))0>t.indexOf(a)&&u.call(e,a)&&(r[a]=e[a]);return r};(e=>{let t=class t{constructor(e,r,a,o){if(this.version=e,this.errorCorrectionLevel=r,this.modules=[],this.isFunction=[],e<t.MIN_VERSION||e>t.MAX_VERSION)throw RangeError("Version value out of range");if(o<-1||o>7)throw RangeError("Mask value out of range");this.size=4*e+17;let l=[];for(let e=0;e<this.size;e++)l.push(!1);for(let e=0;e<this.size;e++)this.modules.push(l.slice()),this.isFunction.push(l.slice());this.drawFunctionPatterns();let n=this.addEccAndInterleave(a);if(this.drawCodewords(n),-1==o){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let r=this.getPenaltyScore();r<e&&(o=t,e=r),this.applyMask(t)}}i(0<=o&&o<=7),this.mask=o,this.applyMask(o),this.drawFormatBits(o),this.isFunction=[]}static encodeText(r,a){let i=e.QrSegment.makeSegments(r);return t.encodeSegments(i,a)}static encodeBinary(r,a){let i=e.QrSegment.makeBytes(r);return t.encodeSegments([i],a)}static encodeSegments(e,a,o=1,n=40,s=-1,c=!0){let d,h;if(!(t.MIN_VERSION<=o&&o<=n&&n<=t.MAX_VERSION)||s<-1||s>7)throw RangeError("Invalid value");for(d=o;;d++){let r=8*t.getNumDataCodewords(d,a),i=l.getTotalBits(e,d);if(i<=r){h=i;break}if(d>=n)throw RangeError("Data too long")}for(let e of[t.Ecc.MEDIUM,t.Ecc.QUARTILE,t.Ecc.HIGH])c&&h<=8*t.getNumDataCodewords(d,e)&&(a=e);let u=[];for(let t of e)for(let e of(r(t.mode.modeBits,4,u),r(t.numChars,t.mode.numCharCountBits(d),u),t.getData()))u.push(e);i(u.length==h);let p=8*t.getNumDataCodewords(d,a);i(u.length<=p),r(0,Math.min(4,p-u.length),u),r(0,(8-u.length%8)%8,u),i(u.length%8==0);for(let e=236;u.length<p;e^=253)r(e,8,u);let g=[];for(;8*g.length<u.length;)g.push(0);return u.forEach((e,t)=>g[t>>>3]|=e<<7-(7&t)),new t(d,a,g,s)}getModule(e,t){return 0<=e&&e<this.size&&0<=t&&t<this.size&&this.modules[t][e]}getModules(){return this.modules}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0),this.setFunctionModule(e,6,e%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let r=0;r<t;r++)for(let a=0;a<t;a++)(0!=r||0!=a)&&(0!=r||a!=t-1)&&(r!=t-1||0!=a)&&this.drawAlignmentPattern(e[r],e[a]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.errorCorrectionLevel.formatBits<<3|e,r=t;for(let e=0;e<10;e++)r=r<<1^(r>>>9)*1335;let o=(t<<10|r)^21522;i(o>>>15==0);for(let e=0;e<=5;e++)this.setFunctionModule(8,e,a(o,e));this.setFunctionModule(8,7,a(o,6)),this.setFunctionModule(8,8,a(o,7)),this.setFunctionModule(7,8,a(o,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,a(o,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,a(o,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,a(o,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;i(t>>>18==0);for(let e=0;e<18;e++){let r=a(t,e),i=this.size-11+e%3,o=Math.floor(e/3);this.setFunctionModule(i,o,r),this.setFunctionModule(o,i,r)}}drawFinderPattern(e,t){for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){let i=Math.max(Math.abs(a),Math.abs(r)),o=e+a,l=t+r;0<=o&&o<this.size&&0<=l&&l<this.size&&this.setFunctionModule(o,l,2!=i&&4!=i)}}drawAlignmentPattern(e,t){for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++)this.setFunctionModule(e+a,t+r,1!=Math.max(Math.abs(a),Math.abs(r)))}setFunctionModule(e,t,r){this.modules[t][e]=r,this.isFunction[t][e]=!0}addEccAndInterleave(e){let r=this.version,a=this.errorCorrectionLevel;if(e.length!=t.getNumDataCodewords(r,a))throw RangeError("Invalid argument");let o=t.NUM_ERROR_CORRECTION_BLOCKS[a.ordinal][r],l=t.ECC_CODEWORDS_PER_BLOCK[a.ordinal][r],n=Math.floor(t.getNumRawDataModules(r)/8),s=o-n%o,c=Math.floor(n/o),d=[],h=t.reedSolomonComputeDivisor(l);for(let r=0,a=0;r<o;r++){let i=e.slice(a,a+c-l+(r<s?0:1));a+=i.length;let o=t.reedSolomonComputeRemainder(i,h);r<s&&i.push(0),d.push(i.concat(o))}let u=[];for(let e=0;e<d[0].length;e++)d.forEach((t,r)=>{(e!=c-l||r>=s)&&u.push(t[e])});return i(u.length==n),u}drawCodewords(e){if(e.length!=Math.floor(t.getNumRawDataModules(this.version)/8))throw RangeError("Invalid argument");let r=0;for(let t=this.size-1;t>=1;t-=2){6==t&&(t=5);for(let i=0;i<this.size;i++)for(let o=0;o<2;o++){let l=t-o,n=(t+1&2)==0?this.size-1-i:i;!this.isFunction[n][l]&&r<8*e.length&&(this.modules[n][l]=a(e[r>>>3],7-(7&r)),r++)}}i(r==8*e.length)}applyMask(e){if(e<0||e>7)throw RangeError("Mask value out of range");for(let t=0;t<this.size;t++)for(let r=0;r<this.size;r++){let a;switch(e){case 0:a=(r+t)%2==0;break;case 1:a=t%2==0;break;case 2:a=r%3==0;break;case 3:a=(r+t)%3==0;break;case 4:a=(Math.floor(r/3)+Math.floor(t/2))%2==0;break;case 5:a=r*t%2+r*t%3==0;break;case 6:a=(r*t%2+r*t%3)%2==0;break;case 7:a=((r+t)%2+r*t%3)%2==0;break;default:throw Error("Unreachable")}!this.isFunction[t][r]&&a&&(this.modules[t][r]=!this.modules[t][r])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let a=!1,i=0,o=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]==a?5==++i?e+=t.PENALTY_N1:i>5&&e++:(this.finderPenaltyAddHistory(i,o),a||(e+=this.finderPenaltyCountPatterns(o)*t.PENALTY_N3),a=this.modules[r][l],i=1);e+=this.finderPenaltyTerminateAndCount(a,i,o)*t.PENALTY_N3}for(let r=0;r<this.size;r++){let a=!1,i=0,o=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]==a?5==++i?e+=t.PENALTY_N1:i>5&&e++:(this.finderPenaltyAddHistory(i,o),a||(e+=this.finderPenaltyCountPatterns(o)*t.PENALTY_N3),a=this.modules[l][r],i=1);e+=this.finderPenaltyTerminateAndCount(a,i,o)*t.PENALTY_N3}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let i=this.modules[r][a];i==this.modules[r][a+1]&&i==this.modules[r+1][a]&&i==this.modules[r+1][a+1]&&(e+=t.PENALTY_N2)}let r=0;for(let e of this.modules)r=e.reduce((e,t)=>e+ +!!t,r);let a=this.size*this.size,o=Math.ceil(Math.abs(20*r-10*a)/a)-1;return i(0<=o&&o<=9),i(0<=(e+=o*t.PENALTY_N4)&&e<=2568888),e}getAlignmentPatternPositions(){if(1==this.version)return[];{let e=Math.floor(this.version/7)+2,t=32==this.version?26:2*Math.ceil((4*this.version+4)/(2*e-2)),r=[6];for(let a=this.size-7;r.length<e;a-=t)r.splice(1,0,a);return r}}static getNumRawDataModules(e){if(e<t.MIN_VERSION||e>t.MAX_VERSION)throw RangeError("Version number out of range");let r=(16*e+128)*e+64;if(e>=2){let t=Math.floor(e/7)+2;r-=(25*t-10)*t-55,e>=7&&(r-=36)}return i(208<=r&&r<=29648),r}static getNumDataCodewords(e,r){return Math.floor(t.getNumRawDataModules(e)/8)-t.ECC_CODEWORDS_PER_BLOCK[r.ordinal][e]*t.NUM_ERROR_CORRECTION_BLOCKS[r.ordinal][e]}static reedSolomonComputeDivisor(e){if(e<1||e>255)throw RangeError("Degree out of range");let r=[];for(let t=0;t<e-1;t++)r.push(0);r.push(1);let a=1;for(let i=0;i<e;i++){for(let e=0;e<r.length;e++)r[e]=t.reedSolomonMultiply(r[e],a),e+1<r.length&&(r[e]^=r[e+1]);a=t.reedSolomonMultiply(a,2)}return r}static reedSolomonComputeRemainder(e,r){let a=r.map(e=>0);for(let i of e){let e=i^a.shift();a.push(0),r.forEach((r,i)=>a[i]^=t.reedSolomonMultiply(r,e))}return a}static reedSolomonMultiply(e,t){if(e>>>8!=0||t>>>8!=0)throw RangeError("Byte out of range");let r=0;for(let a=7;a>=0;a--)r=r<<1^(r>>>7)*285^(t>>>a&1)*e;return i(r>>>8==0),r}finderPenaltyCountPatterns(e){let t=e[1];i(t<=3*this.size);let r=t>0&&e[2]==t&&e[3]==3*t&&e[4]==t&&e[5]==t;return(r&&e[0]>=4*t&&e[6]>=t?1:0)+(r&&e[6]>=4*t&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,r){return e&&(this.finderPenaltyAddHistory(t,r),t=0),t+=this.size,this.finderPenaltyAddHistory(t,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(e,t){0==t[0]&&(e+=this.size),t.pop(),t.unshift(e)}};function r(e,t,r){if(t<0||t>31||e>>>t!=0)throw RangeError("Value out of range");for(let a=t-1;a>=0;a--)r.push(e>>>a&1)}function a(e,t){return(e>>>t&1)!=0}function i(e){if(!e)throw Error("Assertion error")}t.MIN_VERSION=1,t.MAX_VERSION=40,t.PENALTY_N1=3,t.PENALTY_N2=3,t.PENALTY_N3=40,t.PENALTY_N4=10,t.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],t.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],e.QrCode=t;let o=class e{constructor(e,t,r){if(this.mode=e,this.numChars=t,this.bitData=r,t<0)throw RangeError("Invalid argument");this.bitData=r.slice()}static makeBytes(t){let a=[];for(let e of t)r(e,8,a);return new e(e.Mode.BYTE,t.length,a)}static makeNumeric(t){if(!e.isNumeric(t))throw RangeError("String contains non-numeric characters");let a=[];for(let e=0;e<t.length;){let i=Math.min(t.length-e,3);r(parseInt(t.substring(e,e+i),10),3*i+1,a),e+=i}return new e(e.Mode.NUMERIC,t.length,a)}static makeAlphanumeric(t){let a;if(!e.isAlphanumeric(t))throw RangeError("String contains unencodable characters in alphanumeric mode");let i=[];for(a=0;a+2<=t.length;a+=2){let o=45*e.ALPHANUMERIC_CHARSET.indexOf(t.charAt(a));r(o+=e.ALPHANUMERIC_CHARSET.indexOf(t.charAt(a+1)),11,i)}return a<t.length&&r(e.ALPHANUMERIC_CHARSET.indexOf(t.charAt(a)),6,i),new e(e.Mode.ALPHANUMERIC,t.length,i)}static makeSegments(t){return""==t?[]:e.isNumeric(t)?[e.makeNumeric(t)]:e.isAlphanumeric(t)?[e.makeAlphanumeric(t)]:[e.makeBytes(e.toUtf8ByteArray(t))]}static makeEci(t){let a=[];if(t<0)throw RangeError("ECI assignment value out of range");if(t<128)r(t,8,a);else if(t<16384)r(2,2,a),r(t,14,a);else if(t<1e6)r(6,3,a),r(t,21,a);else throw RangeError("ECI assignment value out of range");return new e(e.Mode.ECI,0,a)}static isNumeric(t){return e.NUMERIC_REGEX.test(t)}static isAlphanumeric(t){return e.ALPHANUMERIC_REGEX.test(t)}getData(){return this.bitData.slice()}static getTotalBits(e,t){let r=0;for(let a of e){let e=a.mode.numCharCountBits(t);if(a.numChars>=1<<e)return 1/0;r+=4+e+a.bitData.length}return r}static toUtf8ByteArray(e){e=encodeURI(e);let t=[];for(let r=0;r<e.length;r++)"%"!=e.charAt(r)?t.push(e.charCodeAt(r)):(t.push(parseInt(e.substring(r+1,r+3),16)),r+=2);return t}};o.NUMERIC_REGEX=/^[0-9]*$/,o.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,o.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let l=o;e.QrSegment=o})(n||(n={})),i=(a=n||(n={})).QrCode||(a.QrCode={}),(t=class{constructor(e,t){this.ordinal=e,this.formatBits=t}}).LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),i.Ecc=t,l=(o=n||(n={})).QrSegment||(o.QrSegment={}),(r=class{constructor(e,t){this.modeBits=e,this.numBitsCharCount=t}numCharCountBits(e){return this.numBitsCharCount[Math.floor((e+7)/17)]}}).NUMERIC=new r(1,[10,12,14]),r.ALPHANUMERIC=new r(2,[9,11,13]),r.BYTE=new r(4,[8,16,16]),r.KANJI=new r(8,[8,10,12]),r.ECI=new r(7,[0,0,0]),l.Mode=r;var f=n,x={L:f.QrCode.Ecc.LOW,M:f.QrCode.Ecc.MEDIUM,Q:f.QrCode.Ecc.QUARTILE,H:f.QrCode.Ecc.HIGH},b="#FFFFFF",w="#000000";function y(e,t=0){let r=[];return e.forEach(function(e,a){let i=null;e.forEach(function(o,l){if(!o&&null!==i){r.push(`M${i+t} ${a+t}h${l-i}v1H${i+t}z`),i=null;return}if(l===e.length-1){if(!o)return;null===i?r.push(`M${l+t},${a+t} h1v1H${l+t}z`):r.push(`M${i+t},${a+t} h${l+1-i}v1H${i+t}z`);return}o&&null===i&&(i=l)})}),r.join("")}function v(e,t){return e.slice().map((e,r)=>r<t.y||r>=t.y+t.h?e:e.map((e,r)=>(r<t.x||r>=t.x+t.w)&&e))}function E({value:e,level:t,minVersion:r,includeMargin:a,marginSize:i,imageSettings:o,size:l,boostLevel:n}){let c=s.default.useMemo(()=>{let a=(Array.isArray(e)?e:[e]).reduce((e,t)=>(e.push(...f.QrSegment.makeSegments(t)),e),[]);return f.QrCode.encodeSegments(a,x[t],r,void 0,void 0,n)},[e,t,r,n]),{cells:d,margin:h,numCells:u,calculatedImageSettings:p}=s.default.useMemo(()=>{let e=c.getModules(),t=null!=i?Math.max(Math.floor(i),0):4*!!a,r=e.length+2*t,n=function(e,t,r,a){if(null==a)return null;let i=e.length+2*r,o=Math.floor(.1*t),l=i/t,n=(a.width||o)*l,s=(a.height||o)*l,c=null==a.x?e.length/2-n/2:a.x*l,d=null==a.y?e.length/2-s/2:a.y*l,h=null==a.opacity?1:a.opacity,u=null;if(a.excavate){let e=Math.floor(c),t=Math.floor(d),r=Math.ceil(n+c-e),a=Math.ceil(s+d-t);u={x:e,y:t,w:r,h:a}}return{x:c,y:d,h:s,w:n,excavation:u,opacity:h,crossOrigin:a.crossOrigin}}(e,l,t,o);return{cells:e,margin:t,numCells:r,calculatedImageSettings:n}},[c,l,o,a,i]);return{qrcode:c,margin:h,cells:d,numCells:u,calculatedImageSettings:p}}var A=function(){try{new Path2D().addPath(new Path2D)}catch(e){return!1}return!0}();s.default.forwardRef(function(e,t){let{value:r,size:a=128,level:i="L",bgColor:o=b,fgColor:l=w,includeMargin:n=!1,minVersion:c=1,boostLevel:d,marginSize:h,imageSettings:u}=e,p=m(e,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:f}=p,x=m(p,["style"]),C=null==u?void 0:u.src,M=s.default.useRef(null),N=s.default.useRef(null),F=s.default.useCallback(e=>{M.current=e,"function"==typeof t?t(e):t&&(t.current=e)},[t]),[R,S]=s.default.useState(!1),{margin:_,cells:P,numCells:j,calculatedImageSettings:k}=E({value:r,level:i,minVersion:c,boostLevel:d,includeMargin:n,marginSize:h,imageSettings:u,size:a});s.default.useEffect(()=>{if(null!=M.current){let e=M.current,t=e.getContext("2d");if(!t)return;let r=P,i=N.current,n=null!=k&&null!==i&&i.complete&&0!==i.naturalHeight&&0!==i.naturalWidth;n&&null!=k.excavation&&(r=v(P,k.excavation));let s=window.devicePixelRatio||1;e.height=e.width=a*s;let c=a/j*s;t.scale(c,c),t.fillStyle=o,t.fillRect(0,0,j,j),t.fillStyle=l,A?t.fill(new Path2D(y(r,_))):P.forEach(function(e,r){e.forEach(function(e,a){e&&t.fillRect(a+_,r+_,1,1)})}),k&&(t.globalAlpha=k.opacity),n&&t.drawImage(i,k.x+_,k.y+_,k.w,k.h)}}),s.default.useEffect(()=>{S(!1)},[C]);let z=g({height:a,width:a},f),I=null;return null!=C&&(I=s.default.createElement("img",{src:C,key:C,style:{display:"none"},onLoad:()=>{S(!0)},ref:N,crossOrigin:null==k?void 0:k.crossOrigin})),s.default.createElement(s.default.Fragment,null,s.default.createElement("canvas",g({style:z,height:a,width:a,ref:F,role:"img"},x)),I)}).displayName="QRCodeCanvas";var C=s.default.forwardRef(function(e,t){let{value:r,size:a=128,level:i="L",bgColor:o=b,fgColor:l=w,includeMargin:n=!1,minVersion:c=1,boostLevel:d,title:h,marginSize:u,imageSettings:p}=e,f=m(e,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:x,cells:A,numCells:C,calculatedImageSettings:M}=E({value:r,level:i,minVersion:c,boostLevel:d,includeMargin:n,marginSize:u,imageSettings:p,size:a}),N=A,F=null;null!=p&&null!=M&&(null!=M.excavation&&(N=v(A,M.excavation)),F=s.default.createElement("image",{href:p.src,height:M.h,width:M.w,x:M.x+x,y:M.y+x,preserveAspectRatio:"none",opacity:M.opacity,crossOrigin:M.crossOrigin}));let R=y(N,x);return s.default.createElement("svg",g({height:a,width:a,viewBox:`0 0 ${C} ${C}`,ref:t,role:"img"},f),!!h&&s.default.createElement("title",null,h),s.default.createElement("path",{fill:o,d:`M0,0 h${C}v${C}H0z`,shapeRendering:"crispEdges"}),s.default.createElement("path",{fill:l,d:R,shapeRendering:"crispEdges"}),F)});C.displayName="QRCodeSVG",e.s(["f",0,C])}],7991,e=>{e.v({caption:"H0mahW_caption",card:"H0mahW_card",code:"H0mahW_code",copy:"H0mahW_copy",eyebrow:"H0mahW_eyebrow",title:"H0mahW_title"})}]);