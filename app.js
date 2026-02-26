/* ═══════════════════════════════════════════════
   SALES PLAN PLAYGROUND — APP LOGIC
   Vanilla JS replacing React state management
   ═══════════════════════════════════════════════ */

/* ─── DATA ─── */
const CSM_FACTORS = [
    { id: "leads", label: "Number of Leads", desc: "How many potential clients exist?", weight: 15 },
    { id: "quality", label: "Lead Quality (A/B/C)", desc: "Proportion of high-volume, solvent Type A leads?", weight: 15 },
    { id: "density", label: "Lead Density", desc: "How geographically concentrated? Dense = efficient to serve.", weight: 10 },
    { id: "price", label: "Price Point of Market", desc: "What price is this market accustomed to paying? Higher = more attractive.", weight: 15 },
    { id: "comp", label: "Competition Strength", desc: "Score LOW if competition is tough (invert: 1=very tough, 10=weak).", weight: 15 },
    { id: "barriers", label: "Entry Barriers", desc: "Score LOW if barriers are high (invert: 1=many barriers, 10=easy entry).", weight: 10 },
    { id: "distance", label: "Distance & Notoriety", desc: "Transport cost vs product value. Is your brand already known there?", weight: 5 },
    { id: "adaptation", label: "Adaptation Required", desc: "Score LOW if lots of adaptation needed (invert: 1=many changes, 10=no changes).", weight: 10 },
    { id: "infra", label: "Local Infrastructure", desc: "Quality of roads, ports, internet, last-mile logistics.", weight: 5 },
];

const ENTRY_MODES = [
    { n: "Exporting", icon: "📦", risk: 15, control: 15, cost: 10, desc: "Produce at home, sell abroad through local distributors or agents. No physical presence needed.", pros: ["Lowest risk and investment", "Easy to test market demand", "No need for local infrastructure", "Fast to start — minimal setup"], cons: ["Lowest control over how product is sold", "Relies entirely on local partner quality", "Tariffs and transport costs erode margins", "No direct relationship with end customer"] },
    { n: "Licensing", icon: "📜", risk: 25, control: 25, cost: 20, desc: "Grant a foreign company the right to produce or sell your product in exchange for royalty fees.", pros: ["Low cost and risk for licensor", "No capital investment in foreign operations", "Access to local market knowledge", "Royalty income with minimal operational cost"], cons: ["Loss of control over quality and brand", "Licensee may become a future competitor", "Returns are limited (royalties only)", "Risk of IP leakage or misuse"] },
    { n: "Franchising", icon: "🏷️", risk: 35, control: 50, cost: 35, desc: "Franchisee pays fees and royalties to use your brand, model and systems. You provide ongoing support.", pros: ["Rapid international expansion", "Franchisee invests their own capital", "Maintain brand standards through contract", "Training centres create consistency (Granier model)"], cons: ["Quality control is complex across locations", "Franchisee may not enforce brand standards rigorously", "Requires a proven and fully documented model", "Upfront investment to build the 'franchise package'"] },
    { n: "Joint Venture", icon: "🤝", risk: 60, control: 60, cost: 60, desc: "Two companies create a new shared entity in the target market. Risk and reward are split between partners.", pros: ["Shared costs and risks", "Local partner brings market knowledge and connections", "Political connections and local trust", "Often required by law in certain countries"], cons: ["Loss of control over technology and IP", "Conflicts between partners on strategy and direction", "Profits are shared", "Joint ventures often dissolve after a few years"] },
    { n: "FDI / Wholly Owned", icon: "🏢", risk: 100, control: 100, cost: 100, desc: "Full ownership. Either build from scratch (greenfield) or acquire an existing local company (M&A).", pros: ["Maximum control over brand, quality and strategy", "100% of profits stay with parent company", "Full market intelligence and learning", "Can build long-term sustainable competitive advantage"], cons: ["Highest investment and risk of all modes", "Slowest entry — most complex regulatory setup", "Fully exposed to political and economic risk", "Hardest to exit if the market fails"] },
];

const KPIS = [
    { n: "Desertion Rate (Dr)", c: "var(--c-red)", f: "Dr = Lost Clients ÷ Total Clients at Start", i: "Your teacher's formula. The churn rate — what fraction of clients are leaving. A rising Dr is a red flag: you're losing the base faster than you build it. Monitor monthly per territory." },
    { n: "New Client Rate (Nr)", c: "var(--c-green)", f: "Nr = New Clients ÷ Total Clients", i: "Are you growing your base? Healthy: Nr > Dr. If Nr < Dr, you are shrinking overall. Segment Nr by territory, channel, and client type to find where growth is coming from." },
    { n: "Customer Retention Rate (CRR)", c: "var(--c-gold)", f: "CRR = ((End clients − New clients) ÷ Start clients) × 100", i: "The % of existing clients kept. Inverse of Dr. A 5% increase in CRR can increase profits by 25% (Harvard Business Review). Retaining costs 5–25× less than acquiring." },
    { n: "Customer Lifetime Value (CLV)", c: "var(--c-purple)", f: "CLV = Avg Purchase Value × Purchase Frequency × Avg Lifespan", i: "Total revenue one client generates over their relationship with you. Determines how much you can spend on acquisition. A Type A client has a very high CLV — treat them accordingly." },
    { n: "Conversion Rate", c: "var(--c-blue)", f: "CR = Closed Deals ÷ Total Leads × 100", i: "What % of leads become clients? Low CR = sales process problem. High CR with low revenue = you're closing small deals. Use this to evaluate individual salespeople and territories." },
    { n: "Average Deal Size", c: "var(--c-pink)", f: "ADS = Total Revenue ÷ Number of Deals", i: "Are you closing big or small deals? Declining ADS may mean discounting too aggressively or targeting smaller (Type C/D) clients. Segment by client type." },
    { n: "Sales Cycle Length", c: "var(--c-orange)", f: "SCL = Total days to close ÷ Number of deals", i: "How long from first contact to signed contract? Long cycles = complex B2B, many stakeholders, high price. Use to forecast pipeline and plan sales force workload." },
    { n: "Net Promoter Score (NPS)", c: "var(--c-green)", f: "NPS = % Promoters (9–10) − % Detractors (0–6) → range: −100 to +100", i: "Ask clients: 'How likely to recommend us (0–10)?'. High NPS = strong word-of-mouth and retention signal. Correlates with long-term revenue growth." },
];

const QUIZ = [
    { q: "Before drafting the 5-step sales plan, what must exist FIRST?", opts: ["A sales team", "A defined target, product, price, communications strategy and distribution channel mix", "A budget", "A finished product"], a: 1, exp: "The 5-step plan is tactical. It only works AFTER strategic decisions: who is the target, what is the product/brand, what price, how to communicate, which channels. Strategy before tactics." },
    { q: "A company sells low-value, heavy bricks. Should they target distant markets?", opts: ["Yes — global reach is always better", "No — transport cost vs. product value kills margins", "Only with strong brand awareness", "Yes, via sea freight only"], a: 1, exp: "Transport cost vs. product value is a key product constraint. Heavy, low-value products (bricks, cardboard, cement) rarely make economic sense to ship long distances." },
    { q: "What's the difference between marketing PULL and sales PUSH?", opts: ["Marketing pushes product; sales pulls customers in", "Marketing attracts broad audiences (pull); sales converts one-on-one (push)", "They are the same thing", "Marketing is short-term; sales is long-term"], a: 1, exp: "PULL = marketing creates demand and draws customers in. PUSH = sales actively goes out and converts individual leads into revenue. Always use these terms in the exam." },
    { q: "Tous opened corners in El Corte Inglés before flagship stores. Why?", opts: ["ECI required it contractually", "Test market with lower investment + leverage ECI brand prestige", "It was cheaper than selling online", "To avoid taxes"], a: 1, exp: "Shop-in-shop = TEST MARKET strategy. Lower investment, brand halo from ECI, and real sales data before committing €2M to a flagship. Always de-risk before scaling." },
    { q: "If you sell your product online BEFORE securing physical store shelf space, what happens?", opts: ["Nothing — omnichannel is always best", "Physical retailers will refuse to carry you (you become their competitor)", "You gain distribution faster", "Your brand prestige increases"], a: 1, exp: "Order of penetration matters. Physical retailers won't give shelf space to brands selling online directly. Fight for shelf space first, THEN open online channels." },
    { q: "In the CSM, a higher price point in a territory is:", opts: ["Bad — consumers expect lower prices", "Good — local buyers are accustomed to paying more for this product category", "Neutral", "Bad — it signals more competition"], a: 1, exp: "High price point = the market already pays premium prices in your category. ATTRACTIVE — no need to fight on price, healthier margins, less race to the bottom." },
    { q: "Type C clients get HIGHER % discounts than Type A clients. Why?", opts: ["To reward their loyalty", "To incentivize larger orders and compensate for higher credit risk", "It's an accounting error", "They negotiate harder"], a: 1, exp: "Type A gets the best BASE PRICE (already buy in volume). Type C gets high % discounts to INCENTIVIZE bigger orders — the discount is a carrot, not a reward. Discounts and base price are different levers." },
    { q: "What is 'rappel'?", opts: ["A discount for early payment", "A volume-based rebate given at end of period when purchase thresholds are met", "A penalty for late orders", "A consumer-facing promotion"], a: 1, exp: "Rappel = volume discount/rebate. The more a client buys in a given period, the bigger the rebate. It is a loyalty and volume incentive tool in B2B commercial conditions." },
    { q: "Which market entry mode offers the LOWEST risk and LOWEST control?", opts: ["Wholly-owned subsidiary (FDI)", "Joint Venture", "Exporting", "Franchising"], a: 2, exp: "Exporting = lowest risk AND lowest control. You don't invest heavily in the market, but you rely on others (distributors) for last-mile sales. Risk and control always scale together." },
    { q: "Granier's entry into the US market was:", opts: ["FDI — built all stores from own capital", "Exporting — shipped products from Spain", "Franchising — piloted 3 stores, proved model, then recruited local franchisees", "Licensing — gave a US company their recipes"], a: 2, exp: "Granier opened 3 pilot stores with different models, proved which worked, built training centers, then expanded via franchising. Franchisees invest their own capital; Granier takes royalties." },
    { q: "Trade Marketing is different from consumer marketing because it targets:", opts: ["End consumers at point of sale", "Wholesalers, distributors, and retailers (the supply chain)", "Social media audiences", "Only digital channels"], a: 1, exp: "Trade marketing = B2B marketing UP the supply chain. The goal is shelf space, retailer buy-in, and partner promotion — so the product is available and visible when the consumer arrives." },
    { q: "The Dr (Desertion Rate) formula is:", opts: ["New clients / Total clients", "Lost clients / Total clients at start of period", "Revenue lost / Total revenue", "Churned revenue / New revenue"], a: 1, exp: "Dr = Lost clients ÷ Total clients. This is the churn rate. Its inverse is the retention rate. A rising Dr is a red flag: you're losing clients faster than gaining them. Always monitor alongside Nr." },
    { q: "What is 'capillarity' in distribution?", opts: ["The speed of your fastest delivery vehicle", "How deep and fine your distribution network reaches (last-mile access)", "The number of SKUs in your catalog", "Your digital marketing reach"], a: 1, exp: "Capillarity = how far and fine your distribution network penetrates — like blood capillaries reaching every cell. Amazon has extreme capillarity. A startup has near-zero. Building it requires local warehouses and logistics investment." },
    { q: "Customer satisfaction depends on which FOUR factors?", opts: ["Price, branding, advertising, social proof", "Product/service quality, sales process quality, logistics/delivery quality, after-sales quality", "Speed, price, availability, social media", "Brand awareness, retention, acquisition, product range"], a: 1, exp: "The 4-factor model: 1) The product/service itself, 2) The purchase experience (sales process), 3) Logistics and delivery, 4) After-sales: speed of problem-solving and relational marketing post-sale." },
    { q: "What does 'glocalization' mean?", opts: ["Selling globally with zero adaptation", "Adapting your global product/mix to local needs (language, format, regulations, cultural preferences)", "Using local staff only", "Only selling in your home country"], a: 1, exp: "Glocalization = Think Global, Act Local. Adapt the mix (labels, plug formats, flavours, sizing, symbols, regulations) to each local market. More adaptation needed = higher cost = less attractive CSM score." },
];

/* ─── NAVIGATION ─── */
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.section;
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        sections.forEach(s => {
            s.classList.remove('active');
            if (s.id === target) s.classList.add('active');
        });
        // scroll nav button into view
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

/* ─── GENERIC TAB SYSTEM ─── */
document.querySelectorAll('.tabs').forEach(tabGroup => {
    const btns = tabGroup.querySelectorAll('.tab-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // find sibling tab-content elements
            const parent = tabGroup.parentElement;
            parent.querySelectorAll(':scope > .tab-content').forEach(tc => {
                tc.classList.remove('active');
                if (tc.id === tabId) tc.classList.add('active');
            });
        });
    });
});

/* ─── CSM INTERACTIVE SCORER ─── */
(function initCSM() {
    const container = document.getElementById('csm-sliders');
    if (!container) return;
    const scores = {};

    CSM_FACTORS.forEach(f => {
        scores[f.id] = 5;
        const row = document.createElement('div');
        row.className = 'csm-row';
        row.innerHTML = `
      <div>
        <div class="csm-label">${f.label}</div>
        <div class="csm-desc">${f.desc}</div>
      </div>
      <div>
        <div class="csm-weight">weight ${f.weight}%</div>
        <input type="range" min="1" max="10" value="5" class="slider" data-id="${f.id}">
      </div>
      <div class="csm-value" id="val-${f.id}">5/10</div>
    `;
        container.appendChild(row);
    });

    function updateScore() {
        let total = 0;
        CSM_FACTORS.forEach(f => { total += (scores[f.id] * f.weight / 10); });
        const pct = Math.round(total);
        const scoreEl = document.getElementById('csm-score');
        const ratingEl = document.getElementById('csm-rating');
        scoreEl.textContent = `${pct}/100`;

        if (pct >= 75) {
            scoreEl.style.color = 'var(--c-green)';
            ratingEl.style.color = 'var(--c-green)';
            ratingEl.textContent = '🟢 High Priority';
        } else if (pct >= 50) {
            scoreEl.style.color = 'var(--c-gold)';
            ratingEl.style.color = 'var(--c-gold)';
            ratingEl.textContent = '🟡 Consider';
        } else {
            scoreEl.style.color = 'var(--c-red)';
            ratingEl.style.color = 'var(--c-red)';
            ratingEl.textContent = '🔴 Low Priority';
        }
    }

    container.addEventListener('input', e => {
        if (e.target.classList.contains('slider')) {
            const id = e.target.dataset.id;
            scores[id] = +e.target.value;
            document.getElementById(`val-${id}`).textContent = `${e.target.value}/10`;
            updateScore();
        }
    });

    updateScore();
})();

/* ─── ENTRY MODES ─── */
(function initEntryModes() {
    const container = document.getElementById('entry-panels');
    if (!container) return;

    ENTRY_MODES.forEach((m, i) => {
        const panel = document.createElement('div');
        panel.className = `tab-content${i === 0 ? ' active' : ''}`;
        panel.id = `entry-${i}`;

        const prosHtml = m.pros.map(p => `<li>${p}</li>`).join('');
        const consHtml = m.cons.map(c => `<li>${c}</li>`).join('');

        panel.innerHTML = `
      <div class="card mb-md">
        <div class="card-title">${m.icon} ${m.n}</div>
        <div class="card-desc mb-md">${m.desc}</div>
        <div class="meter-group">
          <div>
            <div class="meter-label">Risk</div>
            <div class="meter-track"><div class="meter-fill red" style="width:${m.risk}%"></div></div>
            <div class="meter-value red">${m.risk}%</div>
          </div>
          <div>
            <div class="meter-label">Control</div>
            <div class="meter-track"><div class="meter-fill green" style="width:${m.control}%"></div></div>
            <div class="meter-value green">${m.control}%</div>
          </div>
          <div>
            <div class="meter-label">Cost / Investment</div>
            <div class="meter-track"><div class="meter-fill gold" style="width:${m.cost}%"></div></div>
            <div class="meter-value gold">${m.cost}%</div>
          </div>
        </div>
        <div class="grid-2">
          <div>
            <div class="sub-label">Pros</div>
            <ul class="check-list green">${prosHtml}</ul>
          </div>
          <div>
            <div class="sub-label">Cons</div>
            <ul class="check-list red">${consHtml}</ul>
          </div>
        </div>
      </div>
    `;
        container.appendChild(panel);
    });

    // Wire up entry tabs
    const tabs = document.querySelectorAll('#entry-tabs .tab-btn');
    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            container.querySelectorAll('.tab-content').forEach(tc => {
                tc.classList.remove('active');
                if (tc.id === tabId) tc.classList.add('active');
            });
        });
    });
})();

/* ─── KPIs ─── */
(function initKPIs() {
    const grid = document.getElementById('kpi-grid');
    if (!grid) return;

    KPIS.forEach(k => {
        const card = document.createElement('div');
        card.className = 'kpi-card';
        card.style.borderTopColor = k.c;
        card.innerHTML = `
      <div class="kpi-name" style="color:${k.c}">${k.n}</div>
      <div class="kpi-formula">${k.f}</div>
      <div class="kpi-insight">${k.i}</div>
    `;
        grid.appendChild(card);
    });
})();

/* ─── QUIZ ─── */
(function initQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    let idx = 0, sel = null, score = 0, done = false;

    function render() {
        if (done) {
            const pct = Math.round(score / QUIZ.length * 100);
            const gr = pct >= 80 ? "🏆 Exam-ready!" : pct >= 60 ? "✅ Getting there" : "📚 Keep reviewing";
            container.innerHTML = `
        <div class="card quiz-score">
          <div class="score-label">Final Score</div>
          <div class="quiz-score-value">${score}/${QUIZ.length}</div>
          <div class="quiz-grade">${gr}</div>
          <div class="quiz-pct">${pct}% correct</div>
          <button class="quiz-reset-btn" id="quiz-reset">Try Again →</button>
        </div>
      `;
            document.getElementById('quiz-reset').addEventListener('click', () => {
                idx = 0; sel = null; score = 0; done = false; render();
            });
            return;
        }

        const q = QUIZ[idx];
        const pctProgress = (idx / QUIZ.length) * 100;

        let optsHtml = q.opts.map((opt, i) => {
            let cls = 'quiz-option';
            if (sel !== null) {
                if (i === q.a) cls += ' correct';
                else if (i === sel) cls += ' wrong';
            }
            const disabled = sel !== null ? ' disabled' : '';
            const letter = String.fromCharCode(65 + i);
            return `<button class="${cls}"${disabled} data-idx="${i}"><span class="opt-letter">${letter}.</span>${opt}</button>`;
        }).join('');

        let feedbackHtml = '';
        if (sel !== null) {
            const isCorrect = sel === q.a;
            feedbackHtml = `
        <div class="callout ${isCorrect ? 'callout-tip' : 'callout-danger'} mb-md">${isCorrect ? '✅ Correct! ' : '❌ Wrong — '}${q.exp}</div>
        <button class="quiz-next-btn" id="quiz-next">${idx < QUIZ.length - 1 ? 'Next Question →' : 'See Results →'}</button>
      `;
        }

        container.innerHTML = `
      <div class="progress-bar"><div class="progress-fill" style="width:${pctProgress}%"></div></div>
      <div class="quiz-counter">Question ${idx + 1} of ${QUIZ.length}</div>
      <div class="card mb-md">
        <div class="quiz-question">${q.q}</div>
        ${optsHtml}
      </div>
      ${feedbackHtml}
    `;

        // bind option clicks
        container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => {
                if (sel !== null) return;
                sel = +btn.dataset.idx;
                if (sel === q.a) score++;
                render();
            });
        });

        // bind next
        const nextBtn = document.getElementById('quiz-next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (idx < QUIZ.length - 1) { idx++; sel = null; }
                else done = true;
                render();
            });
        }
    }

    render();
})();
