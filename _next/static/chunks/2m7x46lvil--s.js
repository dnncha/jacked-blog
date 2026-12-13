(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,827,i=>{"use strict";let e;var a,o,r=i.i(43476),t=i.i(71645),s=i.i(22016);let n=(...i)=>i.filter((i,e,a)=>!!i&&""!==i.trim()&&a.indexOf(i)===e).join(" ").trim(),c=i=>{let e=i.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,e,a)=>a?a.toUpperCase():e.toLowerCase());return e.charAt(0).toUpperCase()+e.slice(1)};var l={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let d=(0,t.createContext)({}),p=(0,t.forwardRef)(({color:i,size:e,strokeWidth:a,absoluteStrokeWidth:o,className:r="",children:s,iconNode:c,...p},m)=>{let{size:u=24,strokeWidth:h=2,absoluteStrokeWidth:g=!1,color:x="currentColor",className:q=""}=(0,t.useContext)(d)??{},f=o??g?24*Number(a??h)/Number(e??u):a??h;return(0,t.createElement)("svg",{ref:m,...l,width:e??u??l.width,height:e??u??l.height,stroke:i??x,strokeWidth:f,className:n("lucide",q,r),...!s&&!(i=>{for(let e in i)if(e.startsWith("aria-")||"role"===e||"title"===e)return!0;return!1})(p)&&{"aria-hidden":"true"},...p},[...c.map(([i,e])=>(0,t.createElement)(i,e)),...Array.isArray(s)?s:[s]])}),m=(a="download",o=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],(e=(0,t.forwardRef)(({className:i,...e},r)=>(0,t.createElement)(p,{ref:r,iconNode:o,className:n(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,i),...e}))).displayName=c(a),e);var u=i.i(16116);function h({href:i,placement:e,children:a="Start free on iPhone",experimentName:o="",experimentVariant:t="",heroPresentation:s="",copyVersion:n="",className:c="",ariaLabel:l=""}){return(0,r.jsxs)("a",{className:`acquisition-store-link${c?` ${c}`:""}`,href:i,target:"_blank",rel:"noopener noreferrer","aria-label":l||void 0,"data-global-cta":e,"data-app-store-placement":e,"data-app-store-campaign":function(i){try{return new URL(i).searchParams.get("ct")||""}catch{return""}}(i),"data-experiment":o||void 0,"data-experiment-variant":t||void 0,"data-hero-presentation":s||void 0,"data-copy-version":n||void 0,children:[(0,r.jsx)(m,{"aria-hidden":"true",size:23,strokeWidth:2.2}),(0,r.jsxs)("span",{children:[(0,r.jsx)("small",{children:"Free on the App Store"}),a]})]})}i.s(["default",0,function({eyebrow:i,title:e,intro:a,campaignUrl:o,campaignKey:n,heroImage:c,heroImageAlt:l,benefits:d,steps:p,comparison:m,faqs:g,related:x,finalTitle:q,finalCopy:f,canonicalPath:b="/",heroPresentation:v="photo",benefitsTitle:w="Less admin between sets. More useful training context.",benefitsIntro:y="Surpass keeps the details that change your next decision inside the active workout.",flowTitle:j="From your last result to the next working set.",flowIntro:k="The app stays focused on the workout you are running, not a feed or a generic dashboard.",comparisonTitle:N="A training log should help with the next decision.",comparisonIntro:S="History is most useful when it is visible before the set it affects.",comparisonLabel:z="Basic workout log and Surpass comparison",comparisonLeftLabel:$="Basic log",comparisonMomentLabel:A="Training moment",comparisonRightLabel:_="Surpass",faqTitle:C="Questions lifters ask before switching.",sources:L=[],sourcesNote:P="",dockTitle:F="Keep your next set clear."}){let O,W="acquisition_promise_v2",B=(0,t.useRef)(null),[T,I]=(0,t.useState)(!1);(0,t.useEffect)(()=>{let i=B.current;if(!i)return;if(!("IntersectionObserver"in window))return void I(!0);let e=new IntersectionObserver(([i])=>{I(!i.isIntersecting)},{threshold:.15});return e.observe(i),()=>e.disconnect()},[]);let R={"@context":"https://schema.org","@type":"WebPage",name:e,description:a,url:`https://jacked.coach${"/"===b?"/":`${b.replace(/\/$/,"")}/`}`,isPartOf:{"@type":"WebSite",name:"Surpass",url:"https://jacked.coach"},about:{"@type":"SoftwareApplication",name:"Surpass",operatingSystem:"iOS",applicationCategory:"HealthApplication"}},V={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Surpass",item:"https://jacked.coach/"},{"@type":"ListItem",position:2,name:e,item:`https://jacked.coach${b}`}]};return(0,r.jsxs)("div",{className:"acquisition-page",children:[(0,r.jsx)("style",{children:`
        :root {
          --acq-gold: #FFD60A;
          --acq-gold-bright: #ffe047;
          --acq-text: #F2F4F8;
          --acq-muted: #A8B3C2;
          --acq-tertiary: #808A99;
          --acq-line: #2A2E38;
          --acq-panel: #12141A;
          --acq-carbon: #1A1D24;
        }

        .acquisition-page,
        .acquisition-page * { box-sizing: border-box; }

        .acquisition-page {
          color: var(--acq-text);
          background: #050507;
        }

        .acquisition-wrap {
          width: min(1120px, calc(100% - 32px));
          margin: 0 auto;
        }

        .acquisition-hero {
          min-height: 620px;
          display: grid;
          align-items: center;
          border-bottom: 1px solid var(--acq-line);
          background:
            linear-gradient(90deg, rgba(5,5,7,0.98) 0%, rgba(5,5,7,0.88) 46%, rgba(5,5,7,0.34) 80%, rgba(5,5,7,0.18) 100%),
            linear-gradient(180deg, transparent 52%, #050507 100%),
            var(--acq-hero-image) 68% center / cover no-repeat;
        }

        .acquisition-hero.screen {
          background:
            linear-gradient(90deg, rgba(5,5,7,1) 0%, rgba(5,5,7,0.94) 48%, rgba(5,5,7,0.24) 74%, rgba(5,5,7,0.06) 100%),
            linear-gradient(180deg, transparent 64%, #050507 100%),
            var(--acq-hero-image) calc(100% - 8vw) center / auto 82% no-repeat,
            #050507;
        }

        .acquisition-hero-copy { max-width: 680px; padding: 64px 0 76px; }

        .acquisition-eyebrow {
          margin: 0 0 12px;
          color: var(--acq-gold);
          font-size: 0.85rem;
          font-weight: 700;
        }

        .acquisition-hero h1 {
          max-width: 760px;
          margin: 0;
          font-size: clamp(2.6rem, 6vw, 4.8rem);
          line-height: 0.98;
          letter-spacing: -0.028em;
          font-weight: 850;
        }

        .acquisition-hero-copy > p:not(.acquisition-eyebrow) {
          max-width: 640px;
          margin: 20px 0 0;
          color: var(--acq-muted);
          font-size: clamp(1.04rem, 1.9vw, 1.2rem);
          line-height: 1.62;
        }

        .acquisition-actions { margin-top: 28px; }

        .acquisition-store-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 0 24px;
          border: 1px solid var(--acq-gold);
          border-radius: 999px;
          color: #0b0c0e;
          background: var(--acq-gold);
          text-decoration: none;
          font-size: 0.96rem;
          font-weight: 600;
          transition: background-color 140ms ease, transform 140ms ease;
        }
        .acquisition-store-link:active { transform: scale(0.97); }

        .acquisition-store-link > svg { flex: 0 0 auto; }
        .acquisition-store-link > span:last-child { display: grid; line-height: 1.15; }
        .acquisition-store-link small { font-size: 0.74rem; font-weight: 700; color: #272419; }

        .acquisition-store-note {
          margin: 12px 0 0;
          color: var(--acq-tertiary);
          font-size: 0.88rem;
          font-weight: 600;
        }

        .acquisition-section { padding: 72px 0; border-bottom: 1px solid var(--acq-line); }
        .acquisition-section.soft { background: #0A0C10; }

        .acquisition-heading { max-width: 740px; margin-bottom: 32px; }
        .acquisition-heading h2 {
          margin: 0;
          font-size: clamp(1.9rem, 3.6vw, 3rem);
          line-height: 1.08;
          letter-spacing: -0.025em;
        }
        .acquisition-heading p { margin: 14px 0 0; color: var(--acq-muted); font-size: 1.02rem; }

        .acquisition-benefits {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .acquisition-card {
          padding: 24px;
          border: 1px solid var(--acq-line);
          border-radius: 14px;
          background: var(--acq-panel);
        }
        .acquisition-card span {
          display: inline-block;
          margin-bottom: 12px;
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--acq-gold);
          letter-spacing: 0.06em;
        }
        .acquisition-card h3 { margin: 0; font-size: 1.16rem; line-height: 1.25; }
        .acquisition-card p { margin: 10px 0 0; color: var(--acq-muted); line-height: 1.62; }

        .acquisition-flow { display: grid; grid-template-columns: 0.82fr 1.18fr; gap: 48px; align-items: center; }
        .acquisition-photo {
          width: 100%;
          min-height: 500px;
          object-fit: cover;
          border: 1px solid var(--acq-line);
          border-radius: 18px;
        }
        .acquisition-photo.screen {
          max-height: 660px;
          padding: 16px;
          object-fit: contain;
          background: #0A0C10;
        }
        .acquisition-steps { display: grid; gap: 10px; }
        .acquisition-step { display: grid; grid-template-columns: 44px 1fr; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--acq-line); }
        .acquisition-step > strong { color: var(--acq-gold); font-size: 1.12rem; }
        .acquisition-step h3 { margin: 0; font-size: 1.1rem; }
        .acquisition-step p { margin: 6px 0 0; color: var(--acq-muted); }

        .acquisition-comparison { overflow: hidden; border: 1px solid var(--acq-line); border-radius: 14px; background: var(--acq-panel); }
        .acquisition-comparison-row { display: grid; grid-template-columns: 0.72fr 1fr 1fr; }
        .acquisition-comparison-row + .acquisition-comparison-row { border-top: 1px solid var(--acq-line); }
        .acquisition-comparison-row > * { padding: 18px 20px; }
        .acquisition-comparison-row > * + * { border-left: 1px solid var(--acq-line); }
        .acquisition-comparison-row strong { color: var(--acq-text); }
        .acquisition-comparison-row span { color: var(--acq-muted); }
        .acquisition-comparison-head { background: var(--acq-carbon); font-size: 0.84rem; font-weight: 750; }
        .acquisition-comparison-head > *:last-child { color: var(--acq-gold); }

        .acquisition-sources { margin-top: 22px; color: var(--acq-tertiary); font-size: 0.88rem; }
        .acquisition-sources p { margin: 0 0 8px; }
        .acquisition-sources ul { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 0; padding: 0; list-style: none; }
        .acquisition-sources a { color: var(--acq-muted); text-decoration: underline; text-underline-offset: 3px; }

        .acquisition-faq { display: grid; gap: 10px; }
        .acquisition-faq details { padding: 18px 22px; border: 1px solid var(--acq-line); border-radius: 12px; background: var(--acq-panel); }
        .acquisition-faq summary { cursor: pointer; font-weight: 750; color: var(--acq-text); }
        .acquisition-faq p { margin: 12px 0 0; color: var(--acq-muted); }

        .acquisition-related { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px; }
        .acquisition-related a {
          padding: 8px 14px;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          background: var(--ink, #0f1116);
          border-radius: 999px;
          color: var(--fog, #9da6b5);
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 500;
          transition: border-color 140ms ease, color 140ms ease;
        }
        .acquisition-related a:hover,
        .acquisition-related a:focus-visible {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--bone, #f4f6f9);
        }

        .acquisition-final { padding: 84px 0; text-align: center; background: #050507; }
        .acquisition-final h2 { max-width: 760px; margin: 0 auto; font-size: clamp(2rem, 4.4vw, 3.6rem); line-height: 1.04; letter-spacing: -0.025em; }
        .acquisition-final p { max-width: 620px; margin: 18px auto 26px; color: var(--acq-muted); font-size: 1.06rem; }

        .acquisition-mobile-dock {
          display: none;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateY(calc(100% + 20px));
          transition: opacity 180ms ease, transform 180ms ease, visibility 180ms ease;
        }

        .acquisition-mobile-dock[aria-hidden="true"] { display: none; }

        @media (max-width: 820px) {
          .acquisition-page { padding-bottom: 78px; }
          .acquisition-hero {
            min-height: 580px;
            background:
              linear-gradient(180deg, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.86) 70%, #050507 100%),
              var(--acq-hero-image) 61% center / cover no-repeat;
          }
          .acquisition-hero-copy { padding: 56px 0; }
          .acquisition-benefits { grid-template-columns: 1fr; }
          .acquisition-flow { grid-template-columns: 1fr; gap: 30px; }
          .acquisition-photo { min-height: 380px; }
          .acquisition-comparison-row { grid-template-columns: 1fr; }
          .acquisition-comparison-row > * + * { border-left: 0; border-top: 1px solid var(--acq-line); }
          .acquisition-comparison-head { display: none; }
          .acquisition-comparison-row span[data-label]::before { content: attr(data-label); display: block; margin-bottom: 4px; color: var(--acq-gold); font-size: 0.78rem; font-weight: 750; }
          .acquisition-hero.screen {
            min-height: 980px;
            align-items: start;
            background:
              linear-gradient(180deg, rgba(5,5,7,1) 0%, rgba(5,5,7,0.96) 42%, rgba(5,5,7,0.2) 60%, rgba(5,5,7,0.06) 82%, #050507 100%),
              var(--acq-hero-image) center calc(100% - 18px) / auto 35% no-repeat,
              #050507;
          }
          .acquisition-hero.screen .acquisition-hero-copy { padding: 48px 0 410px; }
          .acquisition-mobile-dock {
            position: fixed;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: 90;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
            border-top: 1px solid var(--acq-line);
            background: #1A1D24;
          }
          .acquisition-mobile-dock.acquisition-mobile-dock-visible {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
          }
          @media (prefers-reduced-motion: reduce) {
            .acquisition-mobile-dock { transition: none; }
          }
          .acquisition-mobile-dock-copy {
            min-width: 0;
            flex: 1 1 auto;
          }
          .acquisition-mobile-dock-copy strong,
          .acquisition-mobile-dock-copy span {
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .acquisition-mobile-dock-copy strong { color: #F2F4F8; font-size: 0.88rem; }
          .acquisition-mobile-dock-copy span { margin-top: 2px; color: #A8B3C2; font-size: 0.76rem; }
          .acquisition-mobile-dock-link {
            flex: 0 0 auto;
            min-height: 48px;
            padding: 0 14px;
            border-radius: 10px;
            font-size: 0.88rem;
          }
          .acquisition-mobile-dock-link > span:first-child { display: none; }
          .acquisition-mobile-dock-link small { display: none; }
          .acquisition-mobile-dock-link > span:last-child { display: block; color: #11100c; }
        }
      `}),(0,r.jsx)("link",{rel:"preload",as:"image",href:c,fetchPriority:"high",precedence:"default"}),(0,r.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(R)}}),(0,r.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(V)}}),(0,r.jsx)("section",{className:`acquisition-hero ${v}`,style:{"--acq-hero-image":`url('${c}')`},children:(0,r.jsx)("div",{className:"acquisition-wrap",children:(0,r.jsxs)("div",{className:"acquisition-hero-copy",children:[(0,r.jsx)("p",{className:"acquisition-eyebrow",children:i}),(0,r.jsx)("h1",{children:e}),(0,r.jsx)("p",{children:a}),/^seo_import_(hevy|strong|workout_history)$/.test(n)&&(0,r.jsx)("p",{children:(0,r.jsx)(s.default,{href:"/training-audit/",style:{color:"var(--signal)",textDecoration:"underline"},children:"Analyse your Hevy or Strong CSV free →"})}),(0,r.jsx)("div",{ref:B,className:"acquisition-actions",children:(0,r.jsx)(h,{href:o,placement:`${n}_hero`,experimentName:"acquisition_hero_cta",experimentVariant:"outcome_v1",heroPresentation:v,copyVersion:W})}),(0,r.jsx)("p",{className:"acquisition-store-note",children:"Free to download. No account required. Workout history stays on your iPhone."})]})})}),(0,r.jsx)("section",{className:"acquisition-section",children:(0,r.jsxs)("div",{className:"acquisition-wrap",children:[(0,r.jsxs)("div",{className:"acquisition-heading",children:[(0,r.jsx)("h2",{children:w}),(0,r.jsx)("p",{children:y})]}),(0,r.jsx)("div",{className:"acquisition-benefits",children:d.map((i,e)=>(0,r.jsxs)("article",{className:"acquisition-card",children:[(0,r.jsx)("span",{children:e+1}),(0,r.jsx)("h3",{children:i.title}),(0,r.jsx)("p",{children:i.copy})]},i.title))})]})}),(0,r.jsx)("section",{className:"acquisition-section soft",children:(0,r.jsxs)("div",{className:"acquisition-wrap acquisition-flow",children:[(O=c.match(/surpass-(web-)?(\d{2})-/))?(0,r.jsx)(u.default,{className:`acquisition-photo ${v}`,index:Number(O[2]),variant:O[1]?"web":"store",alt:l,sizes:"(max-width: 760px) 70vw, 280px"}):(0,r.jsx)("img",{className:`acquisition-photo ${v}`,src:c,alt:l,width:1287,height:2796,loading:"lazy",decoding:"async"}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{className:"acquisition-heading",children:[(0,r.jsx)("h2",{children:j}),(0,r.jsx)("p",{children:k})]}),(0,r.jsx)("div",{className:"acquisition-steps",children:p.map((i,e)=>(0,r.jsxs)("div",{className:"acquisition-step",children:[(0,r.jsxs)("strong",{children:["0",e+1]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:i.title}),(0,r.jsx)("p",{children:i.copy})]})]},i.title))})]})]})}),(0,r.jsx)("section",{className:"acquisition-section",children:(0,r.jsxs)("div",{className:"acquisition-wrap",children:[(0,r.jsxs)("div",{className:"acquisition-heading",children:[(0,r.jsx)("h2",{children:N}),(0,r.jsx)("p",{children:S})]}),(0,r.jsxs)("div",{className:"acquisition-comparison",role:"table","aria-label":z,children:[(0,r.jsxs)("div",{className:"acquisition-comparison-row acquisition-comparison-head",role:"row",children:[(0,r.jsx)("span",{role:"columnheader",children:A}),(0,r.jsx)("span",{role:"columnheader",children:$}),(0,r.jsx)("span",{role:"columnheader",children:_})]}),m.map(([i,e,a])=>(0,r.jsxs)("div",{className:"acquisition-comparison-row",role:"row",children:[(0,r.jsx)("strong",{role:"cell",children:i}),(0,r.jsx)("span",{role:"cell","data-label":$,children:e}),(0,r.jsx)("span",{role:"cell","data-label":_,children:a})]},i))]}),L.length>0&&(0,r.jsxs)("div",{className:"acquisition-sources",children:[P&&(0,r.jsx)("p",{children:P}),(0,r.jsx)("ul",{children:L.map(([i,e])=>(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:e})},i))})]})]})}),(0,r.jsx)("section",{className:"acquisition-section soft",children:(0,r.jsxs)("div",{className:"acquisition-wrap",children:[(0,r.jsx)("div",{className:"acquisition-heading",children:(0,r.jsx)("h2",{children:C})}),(0,r.jsx)("div",{className:"acquisition-faq",children:g.map(({question:i,answer:e})=>(0,r.jsxs)("details",{children:[(0,r.jsx)("summary",{children:i}),(0,r.jsx)("p",{children:e})]},i))}),(0,r.jsx)("div",{className:"acquisition-related","aria-label":"Related Surpass guides",children:x.map(([i,e])=>(0,r.jsx)(s.default,{href:i,children:e},i))})]})}),(0,r.jsx)("section",{className:"acquisition-final",children:(0,r.jsxs)("div",{className:"acquisition-wrap",children:[(0,r.jsx)("h2",{children:q}),(0,r.jsx)("p",{children:f}),(0,r.jsx)(h,{href:o,placement:`${n}_final`,copyVersion:W})]})}),(0,r.jsxs)("div",{className:`acquisition-mobile-dock${T?" acquisition-mobile-dock-visible":""}`,"aria-hidden":!T,"aria-label":"Start Surpass on iPhone",children:[(0,r.jsxs)("div",{className:"acquisition-mobile-dock-copy",children:[(0,r.jsx)("strong",{children:F}),(0,r.jsx)("span",{children:"Free on the App Store · no account required"})]}),(0,r.jsx)(h,{href:o,placement:`${n}_mobile_dock`,experimentName:"acquisition_mobile_cta",experimentVariant:"sticky_outcome_v1",className:"acquisition-mobile-dock-link",ariaLabel:"Start free with Surpass on iPhone",heroPresentation:v,copyVersion:W,children:"Start free"})]})]})}],827)},16116,i=>{"use strict";var e=i.i(43476);let a=[320,480,640,960];i.s(["default",0,function({index:i,alt:o,sizes:r="(max-width: 760px) 72vw, 320px",priority:t=!1,className:s="",variant:n="store"}){let c=function(i,e="store"){let o=String(i).padStart(2,"0"),r="web"===e?"surpass-web":"surpass";return{avif:a.map(i=>`/marketing/screens/${r}-${o}-${i}.avif ${i}w`).join(", "),webp:a.map(i=>`/marketing/screens/${r}-${o}-${i}.webp ${i}w`).join(", "),fallback:`/marketing/screens/${r}-${o}-640.webp`,preload:`/marketing/screens/${r}-${o}-480.webp`}}(i,n);return(0,e.jsxs)("picture",{children:[(0,e.jsx)("source",{type:"image/avif",srcSet:c.avif,sizes:r}),(0,e.jsx)("source",{type:"image/webp",srcSet:c.webp,sizes:r}),(0,e.jsx)("img",{className:s,src:c.fallback,width:"web"===n?1080:1320,height:"web"===n?2040:2868,alt:o,decoding:t?"sync":"async",loading:t?"eager":"lazy",fetchPriority:t?"high":"low"})]})}])}]);