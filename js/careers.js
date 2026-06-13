/* ════════════════════════════════════════════════════════════
   AHQ ASSOCIATES — CAREERS FORM
   Storage  : Supabase Storage (resume + transcript files)
   Database : Supabase Postgres (applicant record)
   Works perfectly on GitHub Pages — 100% client-side
════════════════════════════════════════════════════════════ */

/* ── SUPABASE CONFIG ────────────────────────────────────────
   Replace these values after you create your Supabase project:
   1. Go to https://supabase.com → New Project
   2. Settings → API → copy Project URL and anon/public key
   3. Create a Storage bucket named "applications" (set public = false)
   4. Create a table "applicants" (see README in dashboard)
─────────────────────────────────────────────────────────── */
const SUPABASE_URL  = "https://dwqfifnpdtfjtpmcceqt.supabase.co";
const SUPABASE_ANON = "sb_publishable_KRY8llXkKlBT54-BnvTT5w_VrIAYgV8";
const BUCKET        = "applications";

/* ── NOTIFICATION EMAILS ────────────────────────────────────
   Both services are tried in order — whichever succeeds first wins.
   This means you ALWAYS get an email when someone applies.
─────────────────────────────────────────────────────────── */
const NOTIFY_W3F_KEY     = "a435fcc4-f4be-4626-8680-bb644d6c1fe6"; // Web3Forms key
const NOTIFY_FORMSPREE   = "https://formspree.io/f/xvgayned";       // Formspree endpoint
const NOTIFY_TO_EMAIL    = "huzaifahaider2561@gmail.com";

/* ── FILE LIMITS ────────────────────────────────────────── */
const MAX_FILE_MB   = 5;
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
const ALLOWED_EXT   = ['.pdf', '.doc', '.docx'];

document.addEventListener('DOMContentLoaded', function () {

  /* ── DOM REFS ─────────────────────────────────────────── */
  const fullTimeRadio        = document.getElementById('full-time-radio');
  const internshipRadio      = document.getElementById('internship-radio');
  const fulltimeBlock        = document.getElementById('fulltime-position-block');
  const internshipBlock      = document.getElementById('internship-block');
  const positionRadios       = document.querySelectorAll('#fulltime-position-block input[name="position"]');
  const ftExperience         = document.getElementById('ft-experience');
  const internshipSelect     = document.getElementById('internship-position');
  const internshipOtherWrap  = document.getElementById('internship-other-wrap');
  const internshipOtherInput = document.getElementById('internship-other');
  const academicLevel        = document.getElementById('academic-level');
  const transcriptInput      = document.getElementById('transcript-file');
  const resumeInput          = document.getElementById('resume-file');
  const msgBox               = document.getElementById('career-form-msg');
  const form                 = document.getElementById('careerForm');

  function setRequired(el, req) {
    if (!el) return;
    req ? el.setAttribute('required','') : el.removeAttribute('required');
  }

  /* ── Radio pill highlight ─────────────────────────────── */
  document.querySelectorAll('.radio-pill input').forEach(inp => {
    inp.addEventListener('change', () => {
      document.querySelectorAll('.radio-pill').forEach(p => p.classList.remove('checked'));
      inp.closest('.radio-pill').classList.add('checked');
    });
  });

  /* ── Position pill highlight ──────────────────────────── */
  positionRadios.forEach(inp => {
    inp.addEventListener('change', () => {
      document.querySelectorAll('.position-pill').forEach(p => p.classList.remove('checked'));
      inp.closest('.position-pill').classList.add('checked');
    });
  });

  /* ── Employment type toggle ───────────────────────────── */
  function toggleEmploymentType() {
    const isInternship = internshipRadio.checked;
    fulltimeBlock.style.display   = isInternship ? 'none' : 'block';
    internshipBlock.style.display = isInternship ? 'block' : 'none';
    setRequired(ftExperience,     !isInternship);
    setRequired(internshipSelect,  isInternship);
    setRequired(academicLevel,     isInternship);
    setRequired(transcriptInput,   isInternship);
  }
  fullTimeRadio.addEventListener('change',   toggleEmploymentType);
  internshipRadio.addEventListener('change', toggleEmploymentType);
  toggleEmploymentType();

  /* ── Internship "other" toggle ────────────────────────── */
  internshipSelect.addEventListener('change', () => {
    const show = internshipSelect.value === 'Other';
    internshipOtherWrap.style.display = show ? 'block' : 'none';
    setRequired(internshipOtherInput, show);
  });

  /* ── "Hear about us" other toggle ────────────────────── */
  const hearAbout         = document.getElementById('hear-about');
  const hearAboutOtherWrap = document.getElementById('hear-about-other-wrap');
  const hearAboutOther    = document.getElementById('hear-about-other');
  hearAbout.addEventListener('change', () => {
    const show = hearAbout.value === 'Other';
    hearAboutOtherWrap.classList.toggle('show', show);
    setRequired(hearAboutOther, show);
  });

  /* ── File drop zones ──────────────────────────────────── */
  setupFileDrop('resume-drop',     'resume-file',     'resume-filename');
  setupFileDrop('transcript-drop', 'transcript-file', 'transcript-filename');

  function setupFileDrop(dropId, inputId, labelId) {
    const drop  = document.getElementById(dropId);
    const inp   = document.getElementById(inputId);
    const label = document.getElementById(labelId);
    if (!drop || !inp) return;

    drop.addEventListener('click', () => inp.click());
    inp.addEventListener('change', () => updateLabel(inp, label));

    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('drag-over'); });
    drop.addEventListener('dragleave', ()  => drop.classList.remove('drag-over'));
    drop.addEventListener('drop', e => {
      e.preventDefault();
      drop.classList.remove('drag-over');
      if (e.dataTransfer.files.length) {
        const dt = new DataTransfer();
        dt.items.add(e.dataTransfer.files[0]);
        inp.files = dt.files;
        updateLabel(inp, label);
      }
    });
  }

  function updateLabel(inp, label) {
    if (!inp.files.length) { if(label) label.textContent=''; return; }
    const file = inp.files[0];
    const ext  = '.' + file.name.split('.').pop().toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) {
      showMsg(`Invalid file type. Only PDF, DOC, and DOCX are accepted.`, 'error');
      inp.value = '';
      if(label) label.textContent = '';
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      showMsg(`"${file.name}" exceeds the ${MAX_FILE_MB}MB limit. Please compress it and try again.`, 'error');
      inp.value = '';
      if(label) label.textContent = '';
      return;
    }
    if (label) label.textContent = `✓ ${file.name} (${(file.size/1024/1024).toFixed(2)} MB)`;
  }

  /* ── SUPABASE HELPERS ─────────────────────────────────── */
  async function supabaseUpload(file, path) {
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
      method  : 'POST',
      headers : {
        'apikey'        : SUPABASE_ANON,
        'Authorization' : `Bearer ${SUPABASE_ANON}`,
        'Content-Type'  : file.type,
        'x-upsert'      : 'false'
      },
      body: file
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Upload failed (HTTP ${res.status})`);
    }
    return `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`;
  }

  async function supabaseInsert(record) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/applicants`, {
      method  : 'POST',
      headers : {
        'apikey'        : SUPABASE_ANON,
        'Authorization' : `Bearer ${SUPABASE_ANON}`,
        'Content-Type'  : 'application/json',
        'Prefer'        : 'return=minimal'
      },
      body: JSON.stringify(record)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `DB insert failed (HTTP ${res.status})`);
    }
  }

  /* ── NOTIFICATION EMAIL ──────────────────────────────────
     Fires after successful Supabase save.
     Tries Web3Forms first, falls back to Formspree.
  ─────────────────────────────────────────────────────── */
  async function sendNotificationEmail(record, isInternship) {
    const dashboardUrl = `${SUPABASE_URL.replace('.supabase.co','')}.supabase.co`.replace('https://','https://supabase.com/dashboard/project/');
    const typeLabel    = isInternship ? '🎓 Internship Application' : '💼 Full-Time Application';
    const subject      = `[AHQ Careers] New ${isInternship ? 'Internship' : 'Full-Time'} Application — ${record.full_name} (${record.position})`;

    const message = [
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  AHQ ASSOCIATES — NEW APPLICANT',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      `Type        : ${typeLabel}`,
      `Name        : ${record.full_name}`,
      `Email       : ${record.email}`,
      `Phone       : ${record.phone}`,
      `Position    : ${record.position}`,
      `Experience  : ${record.experience_level || '—'}`,
      `How Found   : ${record.hear_about_us || '—'}`,
      `Applied At  : ${new Date(record.submitted_at).toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })}`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  COVER LETTER',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      record.cover_letter || '(not provided)',
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  FILES (download from Supabase)',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      `Resume      : Saved in Supabase Storage`,
      `Transcript  : ${record.transcript_url ? 'Saved in Supabase Storage' : 'N/A (Full-time applicant)'}`,
      '',
      'View all applicants in your Supabase dashboard:',
      'https://supabase.com → Table Editor → applicants',
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'Sent automatically by AHQ Careers Form'
    ].join('\n');

    // ── Try Web3Forms first ──────────────────────────────
    let sent = false;
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method  : 'POST',
        headers : { 'Content-Type': 'application/json', Accept: 'application/json' },
        body    : JSON.stringify({
          access_key : NOTIFY_W3F_KEY,
          subject    : subject,
          email      : NOTIFY_TO_EMAIL,
          from_name  : 'AHQ Careers Form',
          message    : message,
          botcheck   : ''
        })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.success) { sent = true; console.log('Notification sent via Web3Forms'); }
    } catch (_) {}

    // ── Fallback: Formspree ──────────────────────────────
    if (!sent) {
      try {
        const r = await fetch(NOTIFY_FORMSPREE, {
          method  : 'POST',
          headers : { 'Content-Type': 'application/json', Accept: 'application/json' },
          body    : JSON.stringify({
            name    : record.full_name,
            email   : record.email,
            subject : subject,
            message : message
          })
        });
        const j = await r.json().catch(() => ({}));
        if (r.ok && (j.ok || j.next)) { sent = true; console.log('Notification sent via Formspree'); }
      } catch (_) {}
    }

    if (!sent) console.warn('Notification email failed on both services — check Supabase dashboard manually.');
  }

  /* ── FORM SUBMIT ──────────────────────────────────────── */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (msgBox) msgBox.className = 'form-msg';

    /* ─ Basic validation ─ */
    const name  = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!name || !phone || !email) {
      return showMsg('Please fill in all required personal details.', 'error');
    }

    const isInternship = internshipRadio.checked;

    /* Position */
    let position = '';
    if (isInternship) {
      position = internshipSelect.value;
      if (!position) return showMsg('Please select an internship position.', 'error');
      if (position === 'Other') {
        position = internshipOtherInput.value.trim();
        if (!position) return showMsg('Please specify your internship position.', 'error');
        position += ' (Internship)';
      }
    } else {
      const picked = document.querySelector('#fulltime-position-block input[name="position"]:checked');
      if (!picked) return showMsg('Please select the position you are applying for.', 'error');
      position = picked.value;
      if (!ftExperience.value) return showMsg('Please select your experience level.', 'error');
    }

    /* Resume */
    if (!resumeInput.files.length) return showMsg('Please upload your Resume/CV.', 'error');

    /* Transcript (internship only) */
    if (isInternship && !transcriptInput.files.length) {
      return showMsg('Please upload your academic transcript.', 'error');
    }

    /* ─ UI: loading ─ */
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Uploading files…';

    try {
      /* ─ Build a unique folder per applicant ─ */
      const ts     = Date.now();
      const safeName = name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const folder = `${ts}_${safeName}`;

      /* ─ Upload Resume ─ */
      const resumeFile = resumeInput.files[0];
      const resumeExt  = resumeFile.name.split('.').pop();
      const resumePath = `${folder}/resume.${resumeExt}`;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Uploading resume…';
      const resumeUrl = await supabaseUpload(resumeFile, resumePath);

      /* ─ Upload Transcript (if internship) ─ */
      let transcriptUrl = null;
      if (isInternship && transcriptInput.files.length) {
        const txFile = transcriptInput.files[0];
        const txExt  = txFile.name.split('.').pop();
        const txPath = `${folder}/transcript.${txExt}`;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Uploading transcript…';
        transcriptUrl = await supabaseUpload(txFile, txPath);
      }

      /* ─ Save applicant record to DB ─ */
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving application…';
      const record = {
        full_name        : name,
        email            : email,
        phone            : phone,
        employment_type  : isInternship ? 'Internship' : 'Full-time',
        position         : position,
        experience_level : isInternship ? (document.getElementById('academic-level').value || '') : ftExperience.value,
        cover_letter     : document.getElementById('cover-letter').value.trim(),
        hear_about_us    : hearAbout.value === 'Other' ? (hearAboutOther.value.trim()||'Other') : hearAbout.value,
        resume_url       : resumeUrl,
        transcript_url   : transcriptUrl,
        submitted_at     : new Date().toISOString()
      };
      await supabaseInsert(record);

      /* ─ Send notification email (fire-and-forget) ─ */
      sendNotificationEmail(record, isInternship).catch(e => console.warn('Notification error:', e));

      /* ─ Success ─ */
      showMsg(
        '✅ Application submitted successfully! Our HR team will review your documents and contact you within 1–2 weeks.',
        'success'
      );
      form.reset();
      document.querySelectorAll('.filename').forEach(f => f.textContent = '');
      document.querySelectorAll('.radio-pill, .position-pill').forEach(p => p.classList.remove('checked'));
      document.querySelector('.radio-pill').classList.add('checked');
      toggleEmploymentType();
      hearAboutOtherWrap.classList.remove('show');
      internshipOtherWrap.style.display = 'none';

    } catch (err) {
      console.error('Careers form error:', err);
      showMsg(
        `Submission failed: ${err.message}. Please try emailing your CV directly to huzaifahaider2561@gmail.com or mzhhuz@yahoo.com.`,
        'error'
      );
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalText;
    }
  });

  function showMsg(text, type) {
    if (!msgBox) return;
    msgBox.className = 'form-msg ' + type;
    msgBox.textContent = text;
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

});
