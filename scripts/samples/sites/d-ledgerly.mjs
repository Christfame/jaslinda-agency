import { doc, fonts } from "../kit.mjs";

// SaaS product site: the "art" is the product UI itself, built in HTML.
const bars = [38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 83, 96];
const appUI = `
<div class="app"><aside><div class="lg">◆ Ledgerly</div>${["Overview", "Invoices", "Expenses", "Payroll", "Reports", "Tax", "Settings"].map((x, i) => `<div class="nv${i === 0 ? " on" : ""}">${x}</div>`).join("")}</aside>
<main><div class="ah"><div><small>Good morning</small><h4>Cash overview</h4></div><div class="chip">This quarter ▾</div></div>
<div class="kpis">${[["Cash in bank", "$84,210", "+6.2%"], ["Owed to you", "$12,940", "9 invoices"], ["Bills due", "$4,380", "3 this week"], ["Runway", "14 mo", "at current burn"]].map(([a, b, c]) => `<div class="k"><small>${a}</small><b>${b}</b><span>${c}</span></div>`).join("")}</div>
<div class="charts"><div class="ch"><div class="ct"><b>Cash flow</b><span>In vs out</span></div><div class="bars">${bars.map((h, i) => `<i style="height:${h}%"><em style="height:${Math.max(20, h - 30 + (i % 3) * 6)}%"></em></i>`).join("")}</div></div>
<div class="ch"><div class="ct"><b>Invoices</b><span>Latest</span></div>${[["Northwind Studio", "$2,400", "Paid"], ["Atlas Fitness", "$1,150", "Due 3d"], ["Bloom & Co", "$3,800", "Overdue"], ["Harbor Cafe", "$640", "Paid"]].map(([n, a, s]) => `<div class="inv"><span>${n}</span><b>${a}</b><em class="${s.toLowerCase().split(" ")[0]}">${s}</em></div>`).join("")}</div></div></main></div>`;

const css = `
body{font-family:"Bricolage Grotesque";color:#16133a;background:#fff}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:84px}
.logo{font-weight:800;font-size:24px;letter-spacing:-.03em}.logo i{color:#5b4cf0;font-style:normal}
.links{display:flex;gap:32px;font-size:15px;font-weight:500;color:#4a4770}
.btn{display:inline-flex;align-items:center;gap:8px;background:#5b4cf0;color:#fff;border-radius:12px;padding:14px 22px;font-weight:600;font-size:15px}.btn.l{background:#f1effe;color:#3b2fd0}
.hero{background:radial-gradient(1200px 600px at 50% -10%,#e9e6ff,transparent 70%);padding:70px 0 0;text-align:center}
.badge{display:inline-flex;gap:8px;align-items:center;border:1px solid #dcd7ff;background:#fff;border-radius:999px;padding:6px 14px 6px 6px;font-size:14px;color:#4a4770}.badge b{background:#5b4cf0;color:#fff;border-radius:999px;padding:3px 10px;font-size:12px}
h1{font-size:88px;line-height:.98;letter-spacing:-.05em;font-weight:700;margin:26px auto 22px;max-width:960px}
h1 span{background:linear-gradient(90deg,#5b4cf0,#c04cf0);-webkit-background-clip:text;color:transparent}
.lede{font-size:20px;color:#55527a;max-width:640px;margin:0 auto;line-height:1.55}
.ctas{display:flex;gap:12px;justify-content:center;margin-top:34px}
.shot{margin:70px auto 0;max-width:1160px;border-radius:22px 22px 0 0;padding:14px 14px 0;background:linear-gradient(180deg,#d9d4ff,#f4f2ff);box-shadow:0 -10px 60px -20px rgba(91,76,240,.4)}
.app{display:grid;grid-template-columns:210px 1fr;background:#fff;border-radius:12px 12px 0 0;overflow:hidden;text-align:left;height:560px;border:1px solid #e4e1fb}
aside{background:#faf9ff;border-right:1px solid #eeecfb;padding:20px 14px;font-size:14px}.lg{font-weight:800;margin:0 8px 22px}.nv{padding:10px 12px;border-radius:8px;color:#5c5985;margin-bottom:2px}.nv.on{background:#ece9ff;color:#3b2fd0;font-weight:600}
main{padding:24px 28px}.ah{display:flex;justify-content:space-between;align-items:center}.ah small{color:#8a87a8;font-size:13px}.ah h4{font-size:24px;letter-spacing:-.02em}.chip{border:1px solid #e4e1fb;border-radius:8px;padding:8px 12px;font-size:13px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0}.k{border:1px solid #eeecfb;border-radius:12px;padding:16px}.k small{color:#8a87a8;font-size:12px}.k b{display:block;font-size:26px;letter-spacing:-.03em;margin:6px 0 2px}.k span{font-size:12px;color:#18a06b}
.charts{display:grid;grid-template-columns:1.3fr 1fr;gap:12px}.ch{border:1px solid #eeecfb;border-radius:12px;padding:16px;height:300px}.ct{display:flex;justify-content:space-between;font-size:14px;margin-bottom:14px}.ct span{color:#8a87a8}
.bars{display:flex;align-items:end;gap:10px;height:230px}.bars i{flex:1;background:#e2ddff;border-radius:6px 6px 2px 2px;position:relative;display:flex;align-items:end}.bars em{display:block;width:100%;background:#5b4cf0;border-radius:6px 6px 2px 2px}
.inv{display:grid;grid-template-columns:1fr auto 80px;gap:10px;align-items:center;padding:13px 0;border-bottom:1px solid #f1effa;font-size:14px}.inv em{font-style:normal;font-size:12px;text-align:center;border-radius:999px;padding:4px 8px;background:#e6f7ef;color:#11875a}.inv em.due{background:#fff4dc;color:#a46a00}.inv em.overdue{background:#ffe5e8;color:#c32a3c}
section{padding:110px 0}
.logos{border-top:1px solid #efedf8;border-bottom:1px solid #efedf8;padding:34px 0}.logos .wrap{display:flex;justify-content:space-between;align-items:center;color:#a19ebd;font-size:14px}.logos b{font-size:22px;color:#b6b3cf;letter-spacing:-.02em}
.ey{color:#5b4cf0;font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
h2{font-size:58px;letter-spacing:-.045em;line-height:1;font-weight:700;margin-top:14px;max-width:720px}
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.f{border:1px solid #ebe8fb;border-radius:22px;padding:30px;background:linear-gradient(180deg,#fff,#faf9ff)}.f .ic{width:48px;height:48px;border-radius:14px;background:#5b4cf0;display:grid;place-items:center;color:#fff;font-size:22px}.f h3{font-size:22px;margin:22px 0 8px;letter-spacing:-.02em}.f p{color:#5c5985;line-height:1.6}
.dark{background:#16133a;color:#fff}.dark h2{max-width:none}
.split{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.auto{background:#221e52;border-radius:22px;padding:28px;display:grid;gap:12px}
.rule{background:#2c2766;border-radius:14px;padding:16px 18px;display:flex;gap:14px;align-items:center;font-size:15px}.rule i{width:34px;height:34px;border-radius:10px;background:#5b4cf0;display:grid;place-items:center;font-style:normal}.rule small{display:block;color:#a7a2e0}
.dark p.l{color:#bdb8ee;font-size:18px;line-height:1.6;margin-top:18px}
.price{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.p{border:1px solid #ebe8fb;border-radius:22px;padding:32px}.p.hi{background:#5b4cf0;color:#fff;border-color:#5b4cf0}.p h4{font-size:18px}.p .amt{font-size:56px;letter-spacing:-.04em;font-weight:700;margin:16px 0}.p .amt small{font-size:16px;font-weight:400;opacity:.7}.p ul{list-style:none;display:grid;gap:10px;margin:20px 0 26px;font-size:15px}.p li:before{content:"✓  ";color:#18a06b;font-weight:800}.p.hi li:before{color:#fff}.p.hi .btn{background:#fff;color:#3b2fd0}
footer{padding:60px 0;border-top:1px solid #efedf8;color:#7a77a0;font-size:14px}footer .wrap{display:flex;justify-content:space-between}
@media(max-width:700px){.wrap{padding:0 20px}.links,nav .btn{display:none}h1{font-size:48px}.lede{font-size:17px}.ctas{flex-direction:column;padding:0 20px}.shot{margin:40px 12px 0}.app{grid-template-columns:1fr;height:520px}aside{display:none}.kpis{grid-template-columns:1fr 1fr}.charts{grid-template-columns:1fr}
.logos .wrap{flex-wrap:wrap;gap:16px}h2{font-size:38px}.feat,.split,.price{grid-template-columns:1fr}section{padding:70px 0}footer .wrap{flex-direction:column;gap:10px}}
`;
const html = doc({
  title: "Ledgerly", head: fonts("bricolage-grotesque"), css, body: `
<nav><div class="wrap"><div class="logo"><i>◆</i> Ledgerly</div><div class="links"><a>Product</a><a>Pricing</a><a>Integrations</a><a>Resources</a></div><div style="display:flex;gap:10px"><a class="btn l">Sign in</a><a class="btn">Start free trial</a></div></div></nav>
<header class="hero"><span class="badge"><b>New</b> Automatic bank reconciliation</span><h1>Bookkeeping that <span>does itself.</span></h1>
<p class="lede">Ledgerly connects to your bank, matches every transaction and keeps invoices, bills and tax in one calm dashboard — built for small teams.</p>
<div class="ctas"><a class="btn">Start your 14-day trial →</a><a class="btn l">Watch a 2-min demo</a></div><div class="shot">${appUI}</div></header>
<div class="logos"><div class="wrap"><span>Connects with the tools you already use</span><b>Bank feeds</b><b>Stripe</b><b>PayPal</b><b>Shopify</b><b>Gusto</b></div></div>
<section><div class="wrap"><div class="ey">Features</div><h2>Everything your accountant asks for, ready on day one.</h2><div class="feat">
<div class="f"><div class="ic">⇄</div><h3>Auto-matching</h3><p>Transactions are matched to invoices and receipts the moment they land.</p></div>
<div class="f"><div class="ic">✉</div><h3>Smart invoicing</h3><p>Branded invoices with card payments and polite automatic reminders.</p></div>
<div class="f"><div class="ic">◷</div><h3>Tax-ready reports</h3><p>Profit & loss, balance sheet and tax summaries in one click.</p></div></div></div></section>
<section class="dark"><div class="wrap split"><div><div class="ey" style="color:#a99fff">Automation</div><h2>Set the rules once. Ledgerly handles the rest.</h2><p class="l">Categorise recurring spend, chase late invoices and flag anything unusual — without opening a spreadsheet.</p></div>
<div class="auto"><div class="rule"><i>↻</i><div>When a payment from <b>Stripe</b> arrives<small>Match to open invoice and mark as paid</small></div></div><div class="rule"><i>!</i><div>When an invoice is 7 days late<small>Send a friendly reminder with a pay link</small></div></div><div class="rule"><i>#</i><div>When spend is from <b>AWS</b><small>Categorise as Software · Hosting</small></div></div></div></div></section>
<section><div class="wrap" style="text-align:center"><div class="ey">Pricing</div><h2 style="margin:14px auto 0">Simple plans that grow with you.</h2><div class="price" style="text-align:left">
<div class="p"><h4>Starter</h4><div class="amt">$12<small>/mo</small></div><ul><li>1 user</li><li>Invoicing & bank feeds</li><li>Basic reports</li></ul><a class="btn l">Start free</a></div>
<div class="p hi"><h4>Growth</h4><div class="amt">$29<small>/mo</small></div><ul><li>5 users</li><li>Automation rules</li><li>Tax-ready reports</li></ul><a class="btn">Start free</a></div>
<div class="p"><h4>Scale</h4><div class="amt">$59<small>/mo</small></div><ul><li>Unlimited users</li><li>Multi-currency</li><li>Priority support</li></ul><a class="btn l">Talk to sales</a></div></div></div></section>
<footer><div class="wrap"><span class="logo" style="font-size:18px;color:#16133a"><i>◆</i> Ledgerly</span><span>A fictional SaaS product — website design sample. Prices are illustrative.</span></div></footer>`,
});
export default [{ id: "ledgerly", html }];
