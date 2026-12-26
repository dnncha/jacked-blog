(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,86623,e=>{var r=e.i(43476),t=e.i(71645),a=e.i(22016);let o=(0,e.i(86374).y)("blog_hub"),i="blog_hub_promise_v2",l=[["/most-attractive-male-muscles","Attractive muscles meta-analysis"],["/doggcrapp-training","Doggcrapp (DC) guide"],["/exercises","Exercise library"],["/muscles","Muscle groups"],["/programs","Free programs"],["/tools","Lifting calculators"],["/surpass-vs-hevy","Surpass vs Hevy"],["/import-workout-history","Import 5-app CSV"]],n=["alternatives-to-rp-hypertrophy-app","best-hypertrophy-app-ios-review","rpe-vs-rir-autoregulation-2025"],s=new Set(["newest","oldest","title"]);function c(e){return!e||Number.isNaN(new Date(e).getTime())?"":new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"}).format(new Date(e))}e.s(["default",0,function({allPosts:e,categories:d}){let[p,h]=(0,t.useState)(""),[g,m]=(0,t.useState)(""),[x,b]=(0,t.useState)("newest"),[u,f]=(0,t.useState)(24),y=(0,t.useRef)(!1);(0,t.useEffect)(()=>{let e=new URLSearchParams(window.location.search),r=e.get("search")||"",t=e.get("category")||"",a=e.get("sort")||"newest";r&&h(r),t&&d.includes(t)&&m(t),s.has(a)&&b(a),y.current=!0},[d]),(0,t.useEffect)(()=>{if(!y.current)return;let e=window.setTimeout(()=>{let e=new URL(window.location.href),r=p.trim();r?e.searchParams.set("search",r):e.searchParams.delete("search"),g?e.searchParams.set("category",g):e.searchParams.delete("category"),"newest"!==x?e.searchParams.set("sort",x):e.searchParams.delete("sort");let t=`${e.pathname}${e.search}${e.hash}`;t!==`${window.location.pathname}${window.location.search}${window.location.hash}`&&window.history.replaceState(null,"",t)},350);return()=>window.clearTimeout(e)},[p,g,x]);let w=!p&&!g,v=(0,t.useMemo)(()=>w?n.map(r=>e.find(e=>e.slug===r)).filter(Boolean).slice(0,3):[],[e,w]),j=(0,t.useMemo)(()=>new Set(v.map(e=>e.slug)),[v]),F=(0,t.useMemo)(()=>{let r=w?e.filter(e=>!j.has(e.slug)):e;if(g&&(r=r.filter(e=>e.category===g)),p){let e=p.toLowerCase().trim();r=r.filter(r=>r.title.toLowerCase().includes(e)||r.excerpt.toLowerCase().includes(e))}let t=[...r];return"oldest"===x?t.sort((e,r)=>new Date(e.date)-new Date(r.date)):"title"===x?t.sort((e,r)=>e.title.localeCompare(r.title)):t.sort((e,r)=>new Date(r.date)-new Date(e.date)),t},[e,j,p,g,w,x]),A=F.slice(0,u),k=F.slice(u),_=u<F.length;return(0,r.jsxs)("div",{className:"blog-page",children:[(0,r.jsx)("style",{children:`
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
      `}),(0,r.jsx)("section",{className:"blog-hero",children:(0,r.jsxs)("div",{className:"blog-wrap",children:[(0,r.jsx)("h1",{children:"Training library for smarter hypertrophy."}),(0,r.jsx)("p",{children:"Practical guides on progressive overload, RIR, deloads, exercise selection, recovery, evidence-backed fundamentals, workout imports, and programming decisions."}),(0,r.jsxs)("div",{className:"blog-metrics",children:[(0,r.jsxs)("span",{children:[e.length," guides"]}),(0,r.jsxs)("span",{children:[d.length," topics"]}),(0,r.jsx)("span",{children:"Built for Surpass lifters"})]}),(0,r.jsxs)("div",{className:"blog-hero-actions",children:[(0,r.jsx)("a",{href:o,target:"_blank",rel:"noopener noreferrer","data-global-cta":"blog_hub_hero","data-app-store-placement":"blog_hub_hero","data-app-store-campaign":"blog_hub","data-experiment":"blog_hub_cta","data-experiment-variant":"outcome_v1","data-copy-version":i,children:"Start free on iPhone"}),(0,r.jsx)(a.default,{href:"#library",children:"Browse articles"})]})]})}),(0,r.jsx)("section",{className:"blog-library",id:"library",children:(0,r.jsxs)("div",{className:"blog-wrap",children:[(0,r.jsxs)("div",{className:"library-top",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{children:"Find the reason behind the next set."}),(0,r.jsx)("p",{children:"Search the Surpass library when you want the training logic behind the app: how to progress, when to hold back, what to track, and how to move your history."})]}),(0,r.jsxs)("span",{children:[e.length," canonical guides"]})]}),(0,r.jsxs)("div",{className:"library-controls",children:[(0,r.jsx)("input",{type:"text","aria-label":"Search training articles",placeholder:"Search hypertrophy, RIR, creatine, deload...",value:p,onChange:e=>{h(e.target.value),f(24)}}),(0,r.jsxs)("select",{"aria-label":"Sort training articles",value:x,onChange:e=>{b(e.target.value),f(24)},children:[(0,r.jsx)("option",{value:"newest",children:"Newest"}),(0,r.jsx)("option",{value:"oldest",children:"Oldest"}),(0,r.jsx)("option",{value:"title",children:"A-Z"})]})]}),(0,r.jsxs)("div",{className:"category-row","aria-label":"Filter training articles by category",children:[(0,r.jsx)("button",{type:"button",onClick:()=>{m(""),f(24)},className:""===g?"selected":"",children:"All"}),d.map(e=>(0,r.jsx)("button",{type:"button",onClick:()=>{m(e),f(24)},className:g===e?"selected":"",children:e},e))]}),(0,r.jsx)("div",{className:"seo-links",children:l.map(([e,t])=>(0,r.jsx)(a.default,{href:e,children:t},e))}),v.length>0&&(0,r.jsx)("div",{className:"featured-row","aria-label":"Start here",children:v.map(e=>(0,r.jsxs)(a.default,{href:`/blog/${e.slug}`,className:"featured-card",children:[(0,r.jsx)("span",{children:"Start here"}),(0,r.jsx)("h3",{children:e.title}),e.excerpt&&(0,r.jsx)("p",{children:e.excerpt})]},e.slug))}),(0,r.jsx)("div",{className:"article-grid",children:A.map(e=>(0,r.jsx)(a.default,{href:`/blog/${e.slug}`,className:"article-card",children:(0,r.jsxs)("article",{children:[(0,r.jsx)("span",{children:e.category}),(0,r.jsx)("h3",{children:e.title}),e.excerpt&&(0,r.jsx)("p",{children:e.excerpt}),c(e.date)&&(0,r.jsx)("time",{dateTime:e.date,children:c(e.date)})]})},e.slug))}),A.length>11&&(0,r.jsxs)("section",{className:"blog-cta",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{children:"Use the research while you train."}),(0,r.jsx)("p",{children:"Surpass turns RIR, volume, rest timing, imports, and progress history into a faster iPhone workout log."})]}),(0,r.jsx)("a",{href:o,target:"_blank",rel:"noopener noreferrer","data-global-cta":"blog_hub_mid","data-app-store-placement":"blog_hub_mid","data-app-store-campaign":"blog_hub","data-experiment":"blog_hub_cta","data-experiment-variant":"outcome_v1","data-copy-version":i,children:"Start free on iPhone"})]}),_&&(0,r.jsx)("div",{className:"load-more-row",children:(0,r.jsx)("button",{type:"button",onClick:()=>f(e=>e+24),children:"Load more articles"})}),k.length>0&&(0,r.jsxs)("details",{className:"library-map",children:[(0,r.jsxs)("summary",{children:[(0,r.jsx)("span",{children:"Browse more articles in the archive"}),(0,r.jsxs)("span",{children:[k.length," more guides"]})]}),(0,r.jsx)("nav",{"aria-label":"Additional training library archive",children:(0,r.jsx)("div",{className:"library-map-grid",children:k.map(e=>(0,r.jsxs)(a.default,{href:`/blog/${e.slug}`,children:[(0,r.jsx)("small",{children:e.category}),e.title]},`library-map-${e.slug}`))})})]}),0===F.length&&0===v.length&&(0,r.jsx)("p",{className:"empty-state",children:"No articles found."})]})})]})}])},86374,e=>{function r(e){let r=String(e||"surpass_coach").replace(/[^a-zA-Z0-9_]/g,"_");if(r.length<=30)return r;let t=0;for(let r of String(e||""))t=Math.imul(t,31)+r.charCodeAt(0)>>>0;return r.slice(0,22)+"_"+t.toString(36)}function t(e){let r=String(e||"");return/import|hevy|strong_|csv/.test(r)?"17c620c3-741d-4a4e-9cbb-67c365eec41c":/volume|muscle_|hypertrophy|blog_alternatives_to_r|alternatives-to-rp|deload|split/.test(r)?"c4fbbea9-d083-44a4-bb75-dbd7ddd5fda0":/rest_time|warm_up|exercise_|^ex_|plates|logger/.test(r)?"0272684d-f87d-4283-941c-e7dea038e7cc":"4ce8ed5d-6cee-49a1-aae4-23bd5f8951db"}e.s(["y",0,function(e){let a=String(e||"surpass_coach"),o=new URLSearchParams({pt:"128406689",ct:r(a),mt:"8",ppid:t(a)});return`https://apps.apple.com/app/apple-store/id6757132605?${o.toString()}`},"e",0,r,"b",0,t])}])})();