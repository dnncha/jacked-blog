(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,48580,a=>{"use strict";var e=a.i(43476),r=a.i(22016),n=a.i(71645),s=a.i(18566);function t(a,e){return"string"==typeof a&&a.length<=e&&!/[\u0000-\u001f\u007f]/.test(a)}function i(a){return a&&"string"==typeof a.i&&a.i.length>=1&&a.i.length<=96&&/^[A-Za-z0-9_.-]+$/.test(a.i)&&Number.isInteger(a.s)&&a.s>=1&&a.s<=20&&Number.isInteger(a.a)&&a.a>=1&&a.a<=100&&Number.isInteger(a.b)&&a.b>=1&&a.b<=100&&a.a<=a.b&&Number.isFinite(a.r)&&a.r>=0&&a.r<=5&&Number.isInteger(a.t)&&a.t>=0&&a.t<=1800}async function l(a,e){if(!e?.digest)throw Error("checksum unavailable");return Array.from(new Uint8Array(await e.digest("SHA-256",a)).slice(0,8)).map(a=>a.toString(16).padStart(2,"0")).join("")}async function o({query:a,href:e,subtle:r=globalThis.crypto?.subtle}){let n=a instanceof URLSearchParams?a:new URLSearchParams(a),s=n.get("p"),d=n.get("c");if(!s||s.length>8e3||!d)throw Error("missing payload");let p=function(a){if(!/^[A-Za-z0-9_-]+$/.test(a))throw Error("invalid payload");let e=atob(a.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-a.length%4)%4));return Uint8Array.from(e,a=>a.charCodeAt(0))}(s);if(p.byteLength>6e3)throw Error("payload too large");if("string"!=typeof e||new TextEncoder().encode(e).byteLength>12e3)throw Error("url too large");if(!/^[0-9a-f]{16}$/i.test(d)||d.toLowerCase()!==await l(p,r))throw Error("checksum mismatch");let h=JSON.parse(new TextDecoder().decode(p));if(!function(a){if(!a||1!==a.v||!t(a.t,96)||!Array.isArray(a.d)||a.d.length<1||a.d.length>6)return!1;let e=0;return a.d.every(a=>!!a&&!!t(a.n,72)&&!!Number.isInteger(a.c)&&!(a.c<0)&&!!Number.isInteger(a.s)&&!(a.s<0)&&!!Array.isArray(a.x)&&!(a.x.length>12)&&(null==a.p||!!Array.isArray(a.p)&&!(a.p.length>12)&&!!a.p.every(i))&&(null==a.r||!!t(a.r,32))&&(null==a.q||!!t(a.q,32))&&(e+=a.c,a.x.every(a=>t(a,220))))&&e<=48}(h))throw Error("invalid plan");return h}let d="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=plan_share_web&mt=8";function p(a,e,r=`${e}s`){return`${a} ${1===a?e:r}`}function h({deepLink:a=""}){return(0,e.jsxs)("div",{className:"shared-plan-actions",children:[a?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("a",{className:"shared-plan-button shared-plan-button-primary",href:a,children:"Open in Surpass"}),(0,e.jsx)("a",{className:"shared-plan-button shared-plan-button-secondary",href:d,"data-global-cta":"plan_share_store","data-app-store-placement":"plan_share_web","data-app-store-campaign":"plan_share_web",children:"Start free on iPhone"})]}):(0,e.jsx)("a",{className:"shared-plan-button shared-plan-button-primary",href:d,"data-global-cta":"plan_share_invalid_store","data-app-store-placement":"plan_share_invalid","data-app-store-campaign":"plan_share_web",children:"Start free on iPhone"}),(0,e.jsx)(r.default,{className:"shared-plan-button shared-plan-button-ghost",href:"/",children:"See how Surpass works"})]})}function c(){return(0,e.jsxs)("section",{className:"shared-plan-shell",role:"alert",children:[(0,e.jsx)("p",{className:"shared-plan-eyebrow",children:"PLAN LINK UNAVAILABLE"}),(0,e.jsx)("h1",{children:"This plan link is invalid or incomplete."}),(0,e.jsx)("p",{className:"shared-plan-lede",children:"Ask the person who shared it to send the link again, or start a new plan in Surpass."}),(0,e.jsx)(h,{})]})}function m({plan:a,query:r}){let n=r?`jacked://plan?${r}`:"";return(0,e.jsxs)("section",{className:"shared-plan-shell","aria-live":"polite",children:[(0,e.jsx)("p",{className:"shared-plan-eyebrow",children:"READ-ONLY PLAN SHARE"}),(0,e.jsx)("h1",{children:a.t}),(0,e.jsx)("p",{className:"shared-plan-lede",children:"A clear plan for the work ahead, shared from Surpass."}),(0,e.jsx)("div",{className:"shared-plan-days",children:a.d.map((a,r)=>(0,e.jsxs)("article",{className:"shared-plan-day",children:[(0,e.jsxs)("div",{className:"shared-plan-day-heading",children:[(0,e.jsxs)("span",{className:"shared-plan-day-number",children:["DAY ",String(r+1).padStart(2,"0")]}),(0,e.jsx)("h2",{children:a.n})]}),(0,e.jsxs)("p",{className:"shared-plan-meta",children:[p(a.c,"exercise")," · ",p(a.s,"working set","working sets")]}),(a.r||a.q)&&(0,e.jsx)("p",{className:"shared-plan-targets",children:[a.r,a.q].filter(Boolean).join(" · ")}),(0,e.jsx)("ul",{className:"shared-plan-exercises",children:a.x.map((a,r)=>(0,e.jsx)("li",{children:a},`${a}-${r}`))})]},`${a.n}-${r}`))}),(0,e.jsx)(h,{deepLink:n}),(0,e.jsx)("p",{className:"shared-plan-notice",children:"This preview includes plan prescriptions only. It does not include private notes, logged history, account details, or independent training verification."})]})}a.s(["default",0,function(){let a=(0,s.useSearchParams)().toString(),[r,t]=(0,n.useState)({status:"loading",plan:null});return(0,n.useEffect)(()=>{let e=!1;return async function(){try{let r=await o({query:new URLSearchParams(a),href:window.location.href});e||(window.mixpanel?.track?.("plan_share_web_opened",{campaign:"plan_share",source:"web_link"}),t({status:"ready",plan:r}))}catch{e||t({status:"invalid",plan:null})}}(),()=>{e=!0}},[a]),(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{children:`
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
      `}),"ready"===r.status&&r.plan?(0,e.jsx)(m,{plan:r.plan,query:a}):"invalid"===r.status?(0,e.jsx)(c,{}):(0,e.jsxs)("section",{className:"shared-plan-shell","aria-live":"polite",children:[(0,e.jsx)("p",{className:"shared-plan-eyebrow",children:"READ-ONLY PLAN SHARE"}),(0,e.jsx)("h1",{children:"Loading shared plan…"}),(0,e.jsx)("p",{className:"shared-plan-lede",children:"A clear plan for the work ahead, shared from Surpass."})]})]})}],48580)},18566,(a,e,r)=>{e.exports=a.r(76562)}]);