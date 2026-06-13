/* ════════════════════════════════════════════════════════════
   AHQ ASSISTANT — Smart AI Chatbot v4
   • Powered by Groq (llama-3.3-70b-versatile) — FREE
   • API key injected by GitHub Actions — NEVER exposed
   • Scrapes live website at runtime — always accurate
   • Lead capture → Formspree first, Web3Forms fallback
════════════════════════════════════════════════════════════ */
(function () {

  /* ── CONFIG ─────────────────────────────────────────────────
     PROXY_URL points to your Cloudflare Worker.
     The Worker holds GROQ_API_KEY as an encrypted secret.
     Once your worker is deployed, paste its URL here.
  ─────────────────────────────────────────────────────────── */
  const PROXY_URL = "https://ahq-chat.muhammadhuzaifabinhaider.workers.dev"; // ← replace after CF deploy
  const GROQ_MODEL = "llama-3.3-70b-versatile";
  const W3F_KEY       = "a435fcc4-f4be-4626-8680-bb644d6c1fe6";
  const FORMSPREE_URL = "https://formspree.io/f/xvgayned";
  const NOTIFY_EMAIL  = "huzaifahaider2561@gmail.com";

  /* ══════════════════════════════════════════════════════════
     LIVE WEBSITE SCRAPER
     Reads ALL visible text from the page at runtime.
     This means the bot always knows the latest content —
     team members, services, contacts — without hardcoding.
  ══════════════════════════════════════════════════════════ */
  function scrapeWebsite() {
    const SKIP_TAGS = new Set(['script','style','noscript','svg','path','meta','link','head','button','input','textarea']);
    const parts = [];

    // Walk every meaningful section
    const sections = document.querySelectorAll(
      'section, header, footer, main, article, ' +
      '#about, #services, #team, #leadership, #contact, #faq, #testimonials, #clients, #divisions, ' +
      '[id], [data-section]'
    );

    const seen = new Set();
    sections.forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      const label = el.id || el.dataset.section || el.tagName.toLowerCase();
      const text  = getTextDeep(el, SKIP_TAGS).replace(/\s{2,}/g,' ').trim();
      if (text.length > 60) parts.push(`\n[${label.toUpperCase()}]\n${text}`);
    });

    // Also grab all visible headings with their nearby text
    const headings = document.querySelectorAll('h1,h2,h3,h4');
    const headingTexts = [...headings].map(h => h.textContent.trim()).filter(Boolean);

    // Page meta
    const title = document.title || 'AHQ Associates';
    const desc  = document.querySelector('meta[name="description"]')?.content || '';
    const keywords = document.querySelector('meta[name="keywords"]')?.content || '';

    return [
      `PAGE: ${title}`,
      desc ? `DESCRIPTION: ${desc}` : '',
      keywords ? `KEYWORDS: ${keywords}` : '',
      `KEY HEADINGS: ${headingTexts.slice(0,30).join(' | ')}`,
      '',
      ...parts
    ].filter(Boolean).join('\n');
  }

  function getTextDeep(el, skipTags) {
    if (skipTags.has(el.tagName?.toLowerCase())) return '';
    let text = '';
    el.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        const t = node.textContent.replace(/[\n\r\t]+/g,' ').trim();
        if (t) text += t + ' ';
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const inner = getTextDeep(node, skipTags).trim();
        if (!inner) return;
        const tag = node.tagName.toLowerCase();
        const isBlock = /^(div|p|li|h[1-6]|section|article|header|footer|td|th|dt|dd|br)$/.test(tag);
        text += isBlock ? `\n${inner}\n` : ` ${inner}`;
      }
    });
    return text;
  }

  /* ── SYSTEM PROMPT ───────────────────────────────────────── */
  function buildSystemPrompt(websiteContent) {
    return `You are "AHQ Assistant" — the official AI assistant for AHQ Associates, a professional multi-service firm in Karachi, Pakistan.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LIVE WEBSITE CONTENT (use this as your primary source):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${websiteContent}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR RULES:
1. Read the website content carefully above. Answer ALL questions using it.
2. If asked about ANY person (Anas, Maaz, Ammar, Huzaifa, Zulfiqar, Faisal, Yasir, Osama), find them in the content and answer fully.
3. If asked about services, prices, contacts, team, or careers — answer from the website content.
4. NEVER say "I don't have information" if the answer is visible in the website content above.
5. Be warm, helpful, concise (under 120 words unless more detail is asked).
6. Reply in the user's language — English or Urdu.
7. For tax/legal/visa matters, recommend direct consultation + give the contact number.

LEAD CAPTURE (important):
- If a user wants to hire, get a quote, be contacted, or apply for a job — collect their Name + Phone/Email + what they need.
- Once collected, append this JSON silently at the end of your reply (on its own line, user will NOT see it):
  [LEAD:{"name":"...","contact":"...","interest":"...","type":"client"}]
  (use "job_seeker" as type if applying for a job/internship)
- Only output once per conversation. Never mention it to the user.`;
  }

  /* ── STATE ───────────────────────────────────────────────── */
  let history     = [];
  let isOpen      = false;
  let leadSent    = false;
  let siteContent = '';

  /* ── INIT ────────────────────────────────────────────────── */
  function init() {
    const wrap     = document.getElementById('ahq-robot-wrap');
    const btn      = document.getElementById('ahq-chat-btn');
    const win      = document.getElementById('ahq-chat-window');
    const closeBtn = document.getElementById('ahq-chat-close');
    const msgs     = document.getElementById('ahq-chat-messages');
    const input    = document.getElementById('ahq-chat-input');
    const sendBtn  = document.getElementById('ahq-chat-send');
    const bubble   = document.getElementById('ahq-robot-bubble');
    const bubClose = document.getElementById('ahq-bubble-close');
    if (!btn || !win || !wrap) return;

    // Scrape site once on load
    siteContent = scrapeWebsite();

    /* ── Dismiss bubble ──────────────────────────────────── */
    if (bubClose) bubClose.addEventListener('click', e => {
      e.stopPropagation();
      bubble.classList.add('hidden');
    });
    // Auto-hide bubble after 5s
    setTimeout(() => bubble && bubble.classList.add('hidden'), 5000);

    /* ── Position chat window above the robot ────────────── */
    function positionWindow() {
      const wrRect = wrap.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight;
      const isMobile = vw < 880;
      if (isMobile) return; // mobile uses full-screen CSS override

      const winW = Math.min(420, vw - 32);
      const winH = Math.min(620, vh - 120);
      const GAP = 16;

      // Horizontal: prefer opening to the left of robot, clamp to screen
      let left = wrRect.left + wrRect.width/2 - winW/2;
      left = Math.max(12, Math.min(left, vw - winW - 12));

      // Vertical: open above robot
      let bottom = vh - wrRect.top + GAP;
      if (bottom + winH > vh - 20) bottom = vh - wrRect.bottom - winH - GAP;
      bottom = Math.max(12, bottom);

      win.style.left   = left + 'px';
      win.style.bottom = bottom + 'px';
      win.style.width  = winW + 'px';
      win.style.height = winH + 'px';
      win.style.top    = 'auto';
      win.style.right  = 'auto';
    }

    /* ══════════════════════════════════════════════════════
       DRAG LOGIC — fixed version
       Key fixes:
       1. setPointerCapture only after threshold exceeded (not immediately)
          → prevents "sticking" on hover/tap without dragging
       2. Click handled via pointerup + distance check, not btn.click()
          → prevents conflict between drag end and click
    ══════════════════════════════════════════════════════ */
    const DRAG_THRESHOLD = 8; // px — must move this far before drag starts
    let isDragging = false;
    let pointerDown = false;
    let startX, startY, origLeft, origBottom, capturedId;

    function getWrapCoords() {
      const rect = wrap.getBoundingClientRect();
      return {
        left  : rect.left,
        bottom: window.innerHeight - rect.bottom
      };
    }

    btn.addEventListener('pointerdown', e => {
      if (e.target.id === 'ahq-bubble-close') return;
      e.preventDefault();
      pointerDown = true;
      isDragging  = false;
      capturedId  = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      const pos = getWrapCoords();
      origLeft   = pos.left;
      origBottom = pos.bottom;
    });

    // Listen on window so drag continues even if pointer leaves the button
    window.addEventListener('pointermove', e => {
      if (!pointerDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const dist = Math.sqrt(dx*dx + dy*dy);

      // Only start dragging after threshold — prevents sticking on hover
      if (!isDragging && dist < DRAG_THRESHOLD) return;

      if (!isDragging) {
        isDragging = true;
        wrap.classList.add('dragging');
        // Capture ONLY once drag actually starts
        try { btn.setPointerCapture(capturedId); } catch(_) {}
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const wRect = wrap.getBoundingClientRect();
      const newLeft   = Math.max(4, Math.min(origLeft   + dx, vw - wRect.width  - 4));
      const newBottom = Math.max(4, Math.min(origBottom - dy, vh - wRect.height - 4));

      wrap.style.left   = newLeft   + 'px';
      wrap.style.bottom = newBottom + 'px';
      wrap.style.right  = 'auto';
      wrap.style.top    = 'auto';

      if (isOpen) positionWindow();
    });

    window.addEventListener('pointerup', e => {
      if (!pointerDown) return;
      const wasDragging = isDragging;
      pointerDown = false;
      isDragging  = false;
      wrap.classList.remove('dragging');
      try { btn.releasePointerCapture(capturedId); } catch(_) {}

      // Only open/close chat if it was a tap, not a drag
      if (!wasDragging) {
        if (e.target.id === 'ahq-bubble-close') return;
        bubble && bubble.classList.add('hidden');
        isOpen = !isOpen;
        positionWindow();
        win.classList.toggle('open', isOpen);
        document.body.classList.toggle('chat-open', isOpen);
        if (isOpen && msgs.children.length === 0) showWelcome(msgs);
        if (isOpen) setTimeout(() => input.focus(), 200);
      }
    });

    // Keyboard support
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        isOpen = !isOpen;
        positionWindow();
        win.classList.toggle('open', isOpen);
        document.body.classList.toggle('chat-open', isOpen);
        if (isOpen && msgs.children.length === 0) showWelcome(msgs);
        if (isOpen) setTimeout(() => input.focus(), 200);
      }
    });

    closeBtn.addEventListener('click', closeChatFn);

    document.addEventListener('pointerdown', e => {
      if (isOpen && !win.contains(e.target) && !wrap.contains(e.target)) closeChatFn();
    });

    function closeChatFn() {
      isOpen = false;
      win.classList.remove('open');
      document.body.classList.remove('chat-open');
    }

    window.addEventListener('resize', () => { if (isOpen) positionWindow(); });

    sendBtn.addEventListener('click', () => sendMsg(input, sendBtn, msgs));
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(input, sendBtn, msgs); }
    });
  }

  /* ── WELCOME ─────────────────────────────────────────────── */
  function showWelcome(msgs) {
    addMsg(msgs, 'bot',
      `Assalam o Alaikum! 👋 I'm <strong>AHQ Assistant</strong>.<br><br>` +
      `Ask me anything about our <strong>Tax, Study Abroad, Software House</strong> or <strong>Compliance</strong> services — or about our team and careers!`
    );
    addQuickReplies(msgs, [
      "What services do you offer?",
      "Study visa & abroad",
      "Tax & FBR help",
      "Software & AI solutions",
      "Jobs & internships"
    ]);
  }

  /* ── UI HELPERS ──────────────────────────────────────────── */
  function addMsg(msgs, role, html) {
    const d = document.createElement('div');
    d.className = 'chat-msg ' + role;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }

  function addQuickReplies(msgs, options) {
    const wrap = document.createElement('div');
    wrap.className = 'chat-quick-replies';
    options.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.addEventListener('click', () => {
        wrap.remove();
        document.getElementById('ahq-chat-input').value = opt;
        sendMsg(
          document.getElementById('ahq-chat-input'),
          document.getElementById('ahq-chat-send'),
          document.getElementById('ahq-chat-messages')
        );
      });
      wrap.appendChild(b);
    });
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping(msgs) {
    const el = document.createElement('div');
    el.className = 'chat-typing'; el.id = 'ahq-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() { document.getElementById('ahq-typing')?.remove(); }

  function esc(t) { return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function fmt(text) {
    text = text.replace(/\[LEAD:\{[\s\S]*?\}\]/g,'').trim();
    return esc(text)
      .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
      .replace(/\*(.*?)\*/g,'<em>$1</em>')
      .replace(/\n\n/g,'<br><br>')
      .replace(/\n/g,'<br>');
  }

  /* ── LEAD ────────────────────────────────────────────────── */
  function extractLead(raw) {
    const m = raw.match(/\[LEAD:(\{[\s\S]*?\})\]/);
    if (!m) return null;
    try { return JSON.parse(m[1]); } catch { return null; }
  }

  async function sendLeadEmail(lead) {
    if (leadSent) return; leadSent = true;
    const subject = lead.type === 'job_seeker'
      ? `[AHQ Chatbot] Job Inquiry — ${lead.name}`
      : `[AHQ Chatbot] New Client Lead — ${lead.name}`;
    const body = [
      'AHQ ASSISTANT — NEW LEAD',
      '',
      `Type    : ${lead.type === 'job_seeker' ? 'Job/Internship Applicant' : 'Potential Client'}`,
      `Name    : ${lead.name}`,
      `Contact : ${lead.contact}`,
      `Interest: ${lead.interest}`,
      `Time    : ${new Date().toLocaleString('en-PK',{timeZone:'Asia/Karachi'})}`,
      '',
      '--- CONVERSATION ---',
      history.slice(-10).map(m =>
        `${m.role==='user'?'Visitor':'Assistant'}: ${m.content.replace(/\[LEAD:[\s\S]*?\]/g,'').trim()}`
      ).join('\n\n')
    ].join('\n');

    let sent = false;
    try {
      const r = await fetch(FORMSPREE_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:lead.name,email:NOTIFY_EMAIL,subject,message:body})});
      const j = await r.json().catch(()=>({}));
      if (r.ok && (j.ok||j.next)) sent = true;
    } catch(_) {}

    if (!sent) {
      try {
        await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3F_KEY,subject,email:NOTIFY_EMAIL,from_name:'AHQ Assistant',message:body,botcheck:''})});
      } catch(err) { console.warn('Lead email failed:',err); }
    }
  }

  /* ── SEND MESSAGE ────────────────────────────────────────── */
  async function sendMsg(input, sendBtn, msgs) {
    const text = input.value.trim();
    if (!text) return;

    msgs.querySelector('.chat-quick-replies')?.remove();
    addMsg(msgs, 'user', esc(text));
    input.value = '';
    sendBtn.disabled = true;
    input.disabled   = true;
    history.push({ role:'user', content:text });
    showTyping(msgs);

    try {
      /* Calls our Cloudflare Worker proxy — no CORS issues,
         no key exposed. Worker forwards to Groq with the secret key. */
      const res = await fetch(PROXY_URL, {
        method  : 'POST',
        headers : { 'Content-Type': 'application/json' },
        body    : JSON.stringify({
          model      : GROQ_MODEL,
          max_tokens : 600,
          temperature: 0.5,
          messages   : [
            { role:'system', content: buildSystemPrompt(siteContent) },
            ...history
          ]
        })
      });

      hideTyping();
      if (!res.ok) {
        const e = await res.json().catch(()=>({}));
        throw new Error(e.error?.message || `API error ${res.status}`);
      }

      const data     = await res.json();
      const rawReply = data.choices?.[0]?.message?.content?.trim()
        || "I'm sorry, I had trouble processing that. Please call us at +92 321 2011183.";

      history.push({ role:'assistant', content:rawReply });
      addMsg(msgs, 'bot', fmt(rawReply));

      const lead = extractLead(rawReply);
      if (lead?.name && lead?.contact && !leadSent) {
        sendLeadEmail(lead);
        setTimeout(() => addMsg(msgs,'bot',`✅ <strong>Thank you!</strong> Our team will contact you shortly. Feel free to ask anything else!`), 600);
      }

    } catch(err) {
      hideTyping();
      console.error('Chatbot error:', err);
      addMsg(msgs, 'bot',
        `Sorry, I'm having a connection issue. Please reach us directly:<br>` +
        `📞 <strong>Tax/Compliance:</strong> +92 321 2011183<br>` +
        `📞 <strong>Study Abroad/Software:</strong> +92 334 6267740`
      );
    }

    sendBtn.disabled = false;
    input.disabled   = false;
    input.focus();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
