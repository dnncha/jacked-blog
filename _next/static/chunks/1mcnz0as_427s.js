(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[86374,e=>{e.s(["e",0,function(e){let a=e.replace(/[^a-zA-Z0-9_]/g,"_");if(a.length<=30)return a;let r=0;for(let a of e)r=Math.imul(r,31)+a.charCodeAt(0)>>>0;return a.slice(0,22)+"_"+r.toString(36)},"b",0,function(e){return/import|hevy|strong_|csv/.test(e)?"17c620c3-741d-4a4e-9cbb-67c365eec41c":/volume|muscle_|hypertrophy|blog_alternatives_to_r|alternatives-to-rp|deload|split/.test(e)?"c4fbbea9-d083-44a4-bb75-dbd7ddd5fda0":/rest_time|warm_up|exercise_|^ex_|plates|logger/.test(e)?"0272684d-f87d-4283-941c-e7dea038e7cc":"4ce8ed5d-6cee-49a1-aae4-23bd5f8951db"}])},48580,e=>{var a=e.i(43476),r=e.i(86374),n=e.i(22016),t=e.i(71645),s=e.i(18566),i=e.i(59027);function l(e,a,r=`${a}s`){return`${e} ${1===e?a:r}`}function o({deepLink:e="",campaign:t="plan_share_web"}){let s=new URL("https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=plan_share_web&mt=8");return s.searchParams.set("ct",t),s.searchParams.set("ppid",(0,r.b)(t)),(0,a.jsxs)("div",{className:"shared-plan-actions",children:[e?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("a",{className:"shared-plan-button shared-plan-button-primary",href:e,onClick:()=>window.mixpanel?.track?.("workout_open_requested",{campaign:t}),children:"Open in Surpass"}),(0,a.jsx)("a",{className:"shared-plan-button shared-plan-button-secondary",href:s.href,"data-global-cta":"plan_share_store","data-app-store-placement":"plan_share_web","data-app-store-campaign":t,children:"Start free on iPhone"})]}):(0,a.jsx)("a",{className:"shared-plan-button shared-plan-button-primary",href:s.href,"data-global-cta":"plan_share_invalid_store","data-app-store-placement":"plan_share_invalid","data-app-store-campaign":t,children:"Start free on iPhone"}),(0,a.jsx)(n.default,{className:"shared-plan-button shared-plan-button-ghost",href:"/",children:"See how Surpass works"})]})}function p(){return(0,a.jsxs)("section",{className:"shared-plan-shell",role:"alert",children:[(0,a.jsx)("p",{className:"shared-plan-eyebrow",children:"PLAN LINK UNAVAILABLE"}),(0,a.jsx)("h1",{children:"This plan link is invalid or incomplete."}),(0,a.jsx)("p",{className:"shared-plan-lede",children:"Ask the person who shared it to send the link again, or start a new plan in Surpass."}),(0,a.jsx)(o,{})]})}function d({plan:e,query:n}){let t=new URLSearchParams(n),s=t.get("ct"),i=s&&/^[a-zA-Z0-9_]{1,30}$/.test(s)?(0,r.e)(s):"plan_share_web",p="jacked://plan?"+new URLSearchParams({p:t.get("p"),c:t.get("c"),utm_campaign:"plan_share"});return(0,a.jsxs)("section",{className:"shared-plan-shell","aria-live":"polite",children:[(0,a.jsx)("p",{className:"shared-plan-eyebrow",children:"READ-ONLY PLAN SHARE"}),(0,a.jsx)("h1",{children:e.t}),(0,a.jsx)("p",{className:"shared-plan-lede",children:"New here? Install Surpass free, then return to this page and tap Open in Surpass. Confirming the import makes this your active plan."}),(0,a.jsx)("div",{className:"shared-plan-days",children:e.d.map((e,r)=>(0,a.jsxs)("article",{className:"shared-plan-day",children:[(0,a.jsxs)("div",{className:"shared-plan-day-heading",children:[(0,a.jsxs)("span",{className:"shared-plan-day-number",children:["DAY ",String(r+1).padStart(2,"0")]}),(0,a.jsx)("h2",{children:e.n})]}),(0,a.jsxs)("p",{className:"shared-plan-meta",children:[l(e.c,"exercise")," · ",l(e.s,"working set","working sets")]}),(e.r||e.q)&&(0,a.jsx)("p",{className:"shared-plan-targets",children:[e.r,e.q].filter(Boolean).join(" · ")}),(0,a.jsx)("ul",{className:"shared-plan-exercises",children:e.x.map((e,r)=>(0,a.jsx)("li",{children:e},`${e}-${r}`))})]},`${e.n}-${r}`))}),(0,a.jsx)(o,{deepLink:p,campaign:i}),(0,a.jsx)("p",{className:"shared-plan-notice",children:"This preview includes plan prescriptions only. It does not include private notes, logged history, account details, or independent training verification."})]})}e.s(["default",0,function(){let e=(0,s.useSearchParams)(),[r,n]=(0,t.useState)(null);(0,t.useEffect)(()=>{let e=()=>n(window.location.hash.slice(1));return e(),window.addEventListener("hashchange",e),()=>window.removeEventListener("hashchange",e)},[]);let l=e.toString()||r,[o,c]=(0,t.useState)({status:"loading",plan:null});return(0,t.useEffect)(()=>{if(null===l)return;let e=!1;return async function(){try{let a=await (0,i.O)({query:new URLSearchParams(l),href:window.location.href});e||(window.mixpanel?.track?.("plan_share_web_opened",{campaign:/^[a-zA-Z0-9_]{1,30}$/.test(new URLSearchParams(l).get("ct")||"")?new URLSearchParams(l).get("ct"):"plan_share",source:"web_link"}),c({status:"ready",plan:a}))}catch{e||c({status:"invalid",plan:null})}}(),()=>{e=!0}},[l]),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:`
        .shared-plan-shell {
          width: min(760px, calc(100% - 32px));
          margin: 0 auto;
          padding: clamp(56px, 9vw, 92px) 0 84px;
          color: var(--bone);
        }
        .shared-plan-eyebrow {
          margin: 0 0 14px;
          color: var(--signal);
          font-family: var(--font-mono), monospace;
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .shared-plan-shell h1 {
          max-width: 700px;
          margin: 0;
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: clamp(2.4rem, 6vw, 4.2rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.04em;
          color: var(--bone);
        }
        .shared-plan-lede {
          max-width: 620px;
          margin: 18px 0 32px;
          color: var(--fog);
          font-size: 1.04rem;
          line-height: 1.62;
        }
        .shared-plan-days {
          display: grid;
          gap: 16px;
        }
        .shared-plan-day {
          padding: 24px;
          border: 1px solid var(--hairline-strong);
          border-radius: var(--radius-lg);
          background: var(--ink);
          box-shadow: var(--specular);
        }
        .shared-plan-day-heading {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 8px;
        }
        .shared-plan-day-number {
          color: var(--signal);
          font-family: var(--font-mono), monospace;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
        }
        .shared-plan-day h2 {
          margin: 0;
          color: var(--bone);
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: -0.025em;
        }
        .shared-plan-meta {
          margin: 0 0 14px;
          color: var(--muted);
          font-family: var(--font-mono), monospace;
          font-size: 0.8rem;
        }
        .shared-plan-targets {
          margin: -4px 0 14px;
          color: var(--bone);
          font-size: 0.88rem;
          font-weight: 600;
        }
        .shared-plan-exercises {
          display: grid;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .shared-plan-exercises li {
          padding-top: 10px;
          border-top: 1px solid var(--hairline);
          color: var(--bone);
          line-height: 1.5;
        }
        .shared-plan-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }
        .shared-plan-button {
          display: inline-flex;
          box-sizing: border-box;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          padding: 0 22px;
          border-radius: 999px;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out), transform 120ms var(--ease-out);
        }
        .shared-plan-button:active {
          transform: scale(0.97);
        }
        .shared-plan-button-primary {
          color: var(--void);
          background: var(--signal);
          border: 1px solid var(--signal);
        }
        .shared-plan-button-secondary {
          border: 1px solid var(--hairline-strong);
          background: var(--graphite);
          color: var(--bone);
        }
        .shared-plan-button-ghost {
          border: 1px solid var(--hairline);
          background: transparent;
          color: var(--fog);
        }
        .shared-plan-notice {
          margin: 22px 0 0;
          padding: 18px;
          border: 1px solid var(--hairline);
          border-radius: var(--radius-md);
          background: var(--ink);
          color: var(--muted);
          font-size: 0.82rem;
          line-height: 1.55;
        }
        @media (max-width: 560px) {
          .shared-plan-shell { width: min(100% - 28px, 760px); }
          .shared-plan-day { padding: 20px; }
          .shared-plan-actions { display: grid; }
          .shared-plan-button { width: 100%; }
        }
      `}),"ready"===o.status&&o.plan?(0,a.jsx)(d,{plan:o.plan,query:l}):"invalid"===o.status?(0,a.jsx)(p,{}):(0,a.jsxs)("section",{className:"shared-plan-shell","aria-live":"polite",children:[(0,a.jsx)("p",{className:"shared-plan-eyebrow",children:"READ-ONLY PLAN SHARE"}),(0,a.jsx)("h1",{children:"Loading shared plan…"}),(0,a.jsx)("p",{className:"shared-plan-lede",children:"New here? Install Surpass free, then return to this page and tap Open in Surpass. Confirming the import makes this your active plan."})]})]})}])},59027,e=>{function a(e,a){return"string"==typeof e&&e.length<=a&&!/[\u0000-\u001f\u007f]/.test(e)}function r(e){return e&&"string"==typeof e.i&&e.i.length>=1&&e.i.length<=96&&/^[A-Za-z0-9_.-]+$/.test(e.i)&&Number.isInteger(e.s)&&e.s>=1&&e.s<=20&&Number.isInteger(e.a)&&e.a>=1&&e.a<=100&&Number.isInteger(e.b)&&e.b>=1&&e.b<=100&&e.a<=e.b&&Number.isFinite(e.r)&&e.r>=0&&e.r<=5&&Number.isInteger(e.t)&&e.t>=0&&e.t<=1800}async function n(e,a){if(!a?.digest)throw Error("checksum unavailable");return Array.from(new Uint8Array(await a.digest("SHA-256",e)).slice(0,8)).map(e=>e.toString(16).padStart(2,"0")).join("")}function t(e){if(!e||1!==e.v||!a(e.t,96)||!Array.isArray(e.d)||e.d.length<1||e.d.length>6)return!1;let n=0;return e.d.every(e=>!!e&&!!a(e.n,72)&&!!Number.isInteger(e.c)&&!(e.c<0)&&!!Number.isInteger(e.s)&&!(e.s<0)&&!!Array.isArray(e.x)&&!(e.x.length>12)&&(null==e.p||!!Array.isArray(e.p)&&!(e.p.length>12)&&!!e.p.every(r))&&(null==e.r||!!a(e.r,32))&&(null==e.q||!!a(e.q,32))&&(n+=e.c,e.x.every(e=>a(e,220))))&&n<=48}async function s({query:e,href:a,subtle:r=globalThis.crypto?.subtle}){let i=e instanceof URLSearchParams?e:new URLSearchParams(e),l=i.get("p"),o=i.get("c");if(!l||l.length>8e3||!o)throw Error("missing payload");let p=function(e){if(!/^[A-Za-z0-9_-]+$/.test(e))throw Error("invalid payload");let a=atob(e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4));return Uint8Array.from(a,e=>e.charCodeAt(0))}(l);if(p.byteLength>6e3)throw Error("payload too large");if("string"!=typeof a||new TextEncoder().encode(a).byteLength>12e3)throw Error("url too large");if(!/^[0-9a-f]{16}$/i.test(o)||o.toLowerCase()!==await n(p,r))throw Error("checksum mismatch");let d=JSON.parse(new TextDecoder().decode(p));if(!t(d))throw Error("invalid plan");return d}e.s(["O",0,s,"Y",0,t])}],18566,(e,a,r)=>{a.exports=e.r(76562)}]);