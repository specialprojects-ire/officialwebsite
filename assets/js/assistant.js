/* Trinethra AI Assistant.
   Pre-written answers (TOPICS / FAQ below) come first. Questions they don't cover go to the
   Cloudflare Worker at AI_URL, which answers with Workers AI. If it fails, we offer an expert. */
(function () {
    'use strict';

    const contactEmail = () => (typeof SITE !== 'undefined' && SITE.email && SITE.email.contact) || 'contact@trinethra.com';
    const careersEmail = () => (typeof SITE !== 'undefined' && SITE.email && SITE.email.careers) || 'careers@trinethra.com';

    const AI_URL = 'https://senthilkumarbio-ai.senthilkumarbio.workers.dev';

    // ---------- Content ----------
    const SERVICES = [
        { id: 'svc-coding', icon: 'fa-brain', name: 'AI-Enabled CAC Coding', text: 'Computer-assisted coding where AI suggests codes and certified coders validate every one. Standard turnaround is 24–48 hours with a 95%+ accuracy benchmark.' },
        { id: 'svc-rcm', icon: 'fa-arrows-spin', name: 'Revenue Cycle Management', text: 'End-to-end revenue cycle support, from eligibility checks and charge capture to claims, denials and collections, with clear KPI reporting.' },
        { id: 'svc-billing', icon: 'fa-file-invoice-dollar', name: 'Medical Billing & Coding', text: 'Practice billing that reduces denials and speeds up cash flow, with specialty-specific coding.' },
        { id: 'svc-cdi', icon: 'fa-notes-medical', name: 'Clinical Documentation (CDI)', text: 'Concurrent and retrospective CDI with compliant physician queries, so documentation reflects true patient acuity.' },
        { id: 'svc-risk', icon: 'fa-scale-balanced', name: 'Risk Adjustment & HCC', text: 'Defensible HCC capture for Medicare Advantage, ACA and value-based programs, with RADV readiness.' },
        { id: 'svc-audit', icon: 'fa-clipboard-check', name: 'Coding Audit & Compliance', text: 'Pre-bill, post-bill and E/M audits, with education for your coders and providers.' },
        { id: 'svc-engineering', icon: 'fa-code', name: 'Healthcare Software & AI', text: 'Software products, EHR integrations (HL7, FHIR), automation and clinical NLP for healthcare and health-tech teams.' },
    ];

    const TOOLS = [
        ['raf', 'Medicare HCC RAF Calculator'], ['em', 'E/M Utilization Benchmarking'], ['icd', 'ICD-10 → HCC Lookup'],
        ['denial', 'Claim Denial Impact Calculator'], ['cdi', 'CDI Query ROI Estimator'], ['rcm', 'RCM Outsourcing Savings'], ['ar', 'AR Days & Cash Flow'],
    ];

    // Free-text search: each entry has keywords and an answer.
    const FAQ = [
        { k: 'price pricing cost quote rate fee charge how much budget', topic: 'pricing' },
        { k: 'security hipaa secure privacy phi data protect compliance iso soc baa dpdp encryption', topic: 'security' },
        { k: 'career job jobs hiring vacancy apply work join cv resume opening', topic: 'careers' },
        { k: 'tool tools calculator calculators raf estimate free', topic: 'tools' },
        { k: 'service services offer do provide solutions', topic: 'services' },
        { k: 'contact talk expert call demo meeting consultation sales speak human person', topic: 'expert' },
        { k: 'turnaround tat fast speed how long accuracy quality accurate', a: '<p>Our standard coding turnaround is <b>24–48 hours</b>, with a <b>95%+ coding accuracy benchmark</b>. Every engagement runs with a second-level QA sample and transparent reporting.</p>' },
        { k: 'start onboard onboarding begin engage process pilot transition how work', a: '<p>We work in four steps:</p><ul><li><b>Discovery & assessment</b>: we review your workflows, volumes and KPIs.</li><li><b>Pilot</b>: a time-boxed pilot on a sample of your work.</li><li><b>Transition</b>: structured knowledge transfer and access setup.</li><li><b>Optimize</b>: monthly reviews and automation as volumes grow.</li></ul>' },
        { k: 'hours time zone timezone 24/7 overnight us usa india location where based office', a: '<p>Our delivery teams are in <b>India</b> and work <b>24/7</b>: we overlap with US business hours for live collaboration and process high-volume work overnight, so it is ready by your morning.</p>' },
        { k: 'who serve clients hospital hospitals physician groups health plan aco payer billing company healthtech customers', a: '<p>We work with <b>hospitals and health systems</b>, <b>physician groups</b>, <b>health plans and ACOs</b>, <b>billing companies</b> and <b>health-tech companies</b>.</p>' },
        { k: 'ai artificial intelligence nlp machine learning automation human loop', a: '<p>Our AI reads clinical documentation and suggests codes with the evidence behind them. A <b>certified coder reviews every suggestion</b>, so nothing is finalised by AI alone.</p>' },
        { k: 'certified certification aapc ahima coders credentials team staff trained', a: '<p>Our coders hold <b>AAPC and AHIMA</b> credentials, and <b>100% of our workforce is HIPAA-trained</b>.</p>' },
        { k: 'ehr epic cerner athena integration hl7 fhir systems software', a: '<p>We work inside the major <b>EHR and practice management systems</b>, and our engineers build integrations using <b>HL7 v2, FHIR R4 and X12</b> (837, 835, 270–271).</p>' },
        { k: 'login log in sign in account portal password', a: '<p>Use <b>Log in</b> at the top right of the page. One Trinethra account signs you in to all our products. If you cannot sign in, leave your details and our team will help.</p>' },
    ];

    const TOPICS = {
        services: () => {
            bot('<p>Here is what we do. Pick one to learn more:</p>');
            chips(SERVICES.map(s => ({ label: s.name, icon: s.icon, go: () => service(s) })).concat([{ label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert') }]));
        },
        pricing: () => {
            bot('<p>Pricing depends on the service, your volumes, specialties and turnaround needs, so we prepare a quote for each client.</p><p>Share a few details and a specialist will send you an estimate, usually within one business day.</p>');
            chips([{ label: 'Get a quote', icon: 'fa-file-invoice', main: true, go: () => topic('expert', 'Quote request') }, { label: 'Try the savings calculator', icon: 'fa-piggy-bank', go: () => openTool('rcm', 'RCM Outsourcing Savings') }, back()]);
        },
        security: () => {
            bot('<p>Patient data is protected at every step:</p><ul><li><b>HIPAA & HITECH</b> compliant processes, and we sign <b>BAAs</b></li><li><b>India DPDP Act 2023</b> compliance</li><li>Controls aligned to <b>ISO 27001 and SOC 2</b></li><li><b>AES-256</b> encryption at rest and TLS 1.2+ in transit</li><li>No PHI stored on local workstations; secure facilities with biometric entry</li></ul>');
            chips([{ label: 'Read more', icon: 'fa-shield-halved', go: () => goTo('compliance') }, { label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert') }, back()]);
        },
        careers: () => {
            bot(`<p>We are hiring for roles such as <b>Certified Medical Coder / Auditor</b>, <b>AR & Denial Management Specialist</b>, <b>Senior AI / ML Engineer</b> and <b>Information Security Analyst</b>.</p><p>See open roles below, or send your CV to <a href="mailto:${careersEmail()}">${careersEmail()}</a>.</p>`);
            chips([{ label: 'See open roles', icon: 'fa-briefcase', main: true, go: () => goTo('careers') }, back()]);
        },
        tools: () => {
            bot('<p>We have seven free calculators for coding, risk and revenue cycle leaders. Which one would you like to open?</p>');
            chips(TOOLS.map(([id, name]) => ({ label: name, icon: 'fa-calculator', go: () => openTool(id, name) })).concat([back()]));
        },
        expert: (subject) => {
            bot('<p>Happy to connect you with a specialist. Leave your details and we will reply within one business day.</p>');
            leadForm(subject || 'Website assistant enquiry');
        },
    };

    const START = [
        { label: 'Our services', icon: 'fa-layer-group', go: () => topic('services') },
        { label: 'Pricing', icon: 'fa-tag', go: () => topic('pricing') },
        { label: 'Security & HIPAA', icon: 'fa-shield-halved', go: () => topic('security') },
        { label: 'Free tools', icon: 'fa-calculator', go: () => topic('tools') },
        { label: 'Careers', icon: 'fa-briefcase', go: () => topic('careers') },
        { label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert') },
    ];

    // ---------- UI ----------
    const root = document.createElement('div');
    root.className = 'ta-root';
    root.innerHTML = `
        <button class="ta-launch" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="ta-panel">
            <img class="ta-ai" src="assets/img/trinethra-ai.svg?v=20261218e" alt=""><span class="ta-dot" aria-hidden="true"></span>Ask Trinethra AI
        </button>
        <div class="ta-panel" id="ta-panel" role="dialog" aria-modal="false" aria-labelledby="ta-title">
            <header class="ta-head">
                <img class="ta-ai" src="assets/img/trinethra-ai.svg?v=20261218e" alt="">
                <div><h2 id="ta-title">Trinethra AI Assistant</h2><p>Here to help, 24/7</p></div>
                <button class="ta-x" type="button" aria-label="Close Trinethra AI Assistant"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
            </header>
            <div class="ta-log" aria-live="polite"></div>
            <form class="ta-foot" novalidate>
                <div class="ta-bar">
                    <label for="ta-q" class="sr-only">Type your question</label>
                    <input id="ta-q" type="text" autocomplete="off" placeholder="Type your question…" maxlength="200">
                    <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i></button>
                </div>
                <p class="ta-priv"><i class="fa-solid fa-lock" aria-hidden="true"></i>Please don't share patient information here.</p>
            </form>
        </div>`;
    document.body.appendChild(root);

    const launch = root.querySelector('.ta-launch');

    // Wave hello: a small greeting bubble next to the launcher, shown once after the page loads
    const hello = document.createElement('button');
    hello.type = 'button'; hello.className = 'ta-hello'; hello.tabIndex = -1; hello.setAttribute('aria-hidden', 'true');
    hello.innerHTML = '<span class="ta-hand">👋</span><span><b>Hi there!</b> Need help? Ask me.</span>';
    root.appendChild(hello);
    const hideHello = () => { hello.classList.remove('is-on'); window.removeEventListener('scroll', onScroll); };
    const onScroll = () => { if (window.scrollY > 300) hideHello(); };
    hello.addEventListener('click', () => { hideHello(); open(); });
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) menuBtn.addEventListener('click', hideHello); // never cover the open mobile menu
    setTimeout(() => {
        if (root.classList.contains('is-open') || (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true')) return;
        hello.classList.add('is-on'); launch.classList.add('is-waving');
        window.addEventListener('scroll', onScroll, { passive: true });
        setTimeout(hideHello, 8000);
    }, 1200);
    const log = root.querySelector('.ta-log');
    const input = root.querySelector('#ta-q');
    let started = false;

    function open() {
        hello.classList.remove('is-on');
        root.classList.add('is-open');
        launch.setAttribute('aria-expanded', 'true');
        if (!started) { started = true; greet(); }
        setTimeout(() => input.focus({ preventScroll: true }), 250);
    }
    function close() {
        root.classList.remove('is-open');
        launch.setAttribute('aria-expanded', 'false');
        launch.focus({ preventScroll: true });
    }
    launch.addEventListener('click', open);
    root.querySelector('.ta-x').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('is-open')) close(); });

    const scroll = () => { log.scrollTop = log.scrollHeight; };
    const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function add(cls, html) { const d = document.createElement('div'); d.className = 'ta-msg ' + cls; d.innerHTML = html; log.appendChild(d); scroll(); return d; }
    function bot(html) { return add('ta-bot', html); }
    function user(text) { return add('ta-user', '<p>' + esc(text) + '</p>'); }
    function back() { return { label: 'Main menu', icon: 'fa-house', go: () => { bot('<p>What else can I help with?</p>'); chips(START); } }; }

    function chips(list) {
        log.querySelectorAll('.ta-chips').forEach(c => c.remove()); // only the latest options stay clickable
        const wrap = document.createElement('div'); wrap.className = 'ta-chips';
        list.forEach(c => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'ta-chip' + (c.main ? ' ta-main' : '');
            b.innerHTML = `<i class="fa-solid ${c.icon}" aria-hidden="true"></i>${esc(c.label)}`;
            b.addEventListener('click', () => { user(c.label); think(c.go); });
            wrap.appendChild(b);
        });
        log.appendChild(wrap); scroll();
    }

    function think(fn) {
        log.querySelectorAll('.ta-chips').forEach(c => c.remove());
        const t = add('ta-bot ta-typing', '<span></span><span></span><span></span>');
        setTimeout(() => { t.remove(); fn(); }, 450);
    }

    function greet() {
        const hero = document.createElement('div'); hero.className = 'ta-hero';
        hero.innerHTML = '<img src="assets/img/trinethra-ai.svg?v=20261218e" alt="Trinethra AI"><h3>Trinethra AI Assistant</h3><p>Answers on coding, revenue cycle, security and careers</p>';
        log.appendChild(hero);
        bot('<p>Hi, I\'m the Trinethra AI Assistant. I can tell you about our services, security, pricing and careers, or connect you with a specialist.</p><p>What can I help you with?</p>');
        chips(START);
        requestAnimationFrame(() => { log.style.scrollBehavior = 'auto'; log.scrollTop = 0; log.style.scrollBehavior = ''; }); // show the welcome image first
    }

    function topic(name, arg) { TOPICS[name](arg); }

    function service(s) {
        bot(`<p><b>${esc(s.name)}</b></p><p>${s.text}</p>`);
        chips([{ label: 'Read more', icon: 'fa-arrow-right', go: () => goTo(s.id) }, { label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert', s.name + ' enquiry') }, { label: 'Other services', icon: 'fa-layer-group', go: () => topic('services') }]);
    }

    function goTo(id) {
        const el = document.getElementById(id);
        bot('<p>Taking you there now. I\'ll be here if you need anything else.</p>');
        chips([back()]);
        if (el) setTimeout(() => { if (window.matchMedia('(max-width: 640px)').matches) close(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 500);
    }

    function openTool(id, name) {
        if (typeof window.switchTool === 'function') window.switchTool(id);
        bot(`<p>Opening the <b>${esc(name)}</b>.</p>`);
        chips([back()]);
        const el = document.getElementById('tools');
        if (el) setTimeout(() => { if (window.matchMedia('(max-width: 640px)').matches) close(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 500);
    }

    function leadForm(subject) {
        const f = document.createElement('form'); f.className = 'ta-form'; f.noValidate = true;
        f.innerHTML = `
            <label>Your name<input name="name" type="text" autocomplete="name" required></label>
            <label>Work email<input name="email" type="email" autocomplete="email" required></label>
            <label>How can we help?<textarea name="msg" required placeholder="Services, volumes or questions. No patient information, please."></textarea></label>
            <p class="ta-err" hidden></p>
            <button type="submit">Send to a specialist</button>`;
        f.addEventListener('submit', e => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(f));
            const err = f.querySelector('.ta-err');
            if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email) || !d.msg.trim()) { err.textContent = 'Please add your name, a valid work email and your question.'; err.hidden = false; return; }
            const body = `Name: ${d.name}\nEmail: ${d.email}\n\n${d.msg}\n\n(Sent from the Trinethra AI Assistant)`;
            window.location.href = `mailto:${contactEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            f.remove();
            bot(`<p>Thanks, ${esc(d.name.trim().split(' ')[0])}. Your email app will open with your message ready to send to our team. We reply within one business day.</p>`);
            chips([back()]);
        });
        log.appendChild(f); scroll();
    }

    // Common words that must not trigger a pre-written answer on their own (e.g. "in" matching "log in")
    const STOP = new Set('a an and are as at be by can could do does for from have how i in is it me my of on or our please should so that the this to us we what when where which who why will with would you your help about much long work time free start join offer provide'.split(' '));

    // Free-text questions: match keywords against the FAQ; anything unmatched goes to the AI
    function answer(q) {
        const words = q.toLowerCase().replace(/[^a-z0-9/ ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
        let best = null, score = 0;
        FAQ.forEach(f => {
            const keys = f.k.split(' ').filter(k => !STOP.has(k));
            const s = words.reduce((n, w) => n + (keys.some(k => k === w || (w.length > 3 && k.startsWith(w)) || (k.length > 3 && w.startsWith(k))) ? 1 : 0), 0);
            if (s > score) { score = s; best = f; }
        });
        if (!best) return askAI(q);
        if (best.topic) return topic(best.topic);
        bot(best.a);
        chips([{ label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert') }, back()]);
    }

    function noAnswer() {
        bot('<p>I don\'t have an answer for that yet. A specialist can help: leave your details, or choose a topic below.</p>');
        chips([{ label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert') }].concat(START.slice(0, 4)));
    }

    // Questions the pre-written answers don't cover go to the AI Worker
    async function askAI(q) {
        const t = add('ta-bot ta-typing', '<span></span><span></span><span></span>');
        let text = '';
        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 15000);
            const r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q.slice(0, 300) }), signal: ctrl.signal });
            clearTimeout(timer);
            if (r.ok) text = ((await r.json()).answer || '').trim();
        } catch (e) { /* network error or timeout: fall back below */ }
        t.remove();
        if (!text) return noAnswer();
        const paras = text.split(/\n{2,}/).map(p => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
        bot(paras + '<p class="ta-ainote"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>AI-generated answer. A specialist can confirm details.</p>');
        chips([{ label: 'Talk to an expert', icon: 'fa-user-doctor', main: true, go: () => topic('expert', 'Follow-up: ' + q.slice(0, 80)) }, back()]);
    }

    root.querySelector('.ta-foot').addEventListener('submit', e => {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        input.value = '';
        user(q);
        think(() => answer(q));
    });

    window.TrinethraAssistant = { open, close };
})();
