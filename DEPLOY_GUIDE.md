# AHQ Associates — Complete Deployment Guide
## Make your website live on GitHub Pages (Free)

---

## WHAT YOU HAVE
- GitHub Pages → hosts your website (free)
- Cloudflare Worker → proxy that hides your Groq key (free)
- Supabase → stores career applications + files (free)
- Groq → AI that powers the chatbot (free)

---

# STEP 1 — SET UP SUPABASE (store job applications)

Your credentials are already in js/careers.js:
  URL  : https://dwqfifnpdtfjtpmcceqt.supabase.co
  KEY  : sb_publishable_KRY8llXkKlBT54-BnvTT5w_VrIAYgV8

### Create the Storage Bucket
1. Go to https://supabase.com → open your project
2. Left sidebar → Storage → New Bucket
3. Name: applications
4. Public bucket: OFF (keep private)
5. Click Create

### Set Storage Policy (allow file uploads)
1. Click applications bucket → Policies → New Policy
2. Choose: For full customization
3. Policy name: allow-insert
4. Allowed operation: INSERT only
5. Target roles: anon
6. WITH CHECK expression: true
7. Save policy

### Create the Applicants Table
1. Left sidebar → Table Editor → New Table
2. Name: applicants
3. Disable Row Level Security (RLS) for now
4. Add these columns:

   full_name       | text        | not null
   email           | text        | not null
   phone           | text        | not null
   employment_type | text        | nullable
   position        | text        | nullable
   experience_level| text        | nullable
   cover_letter    | text        | nullable
   hear_about_us   | text        | nullable
   resume_url      | text        | nullable
   transcript_url  | text        | nullable
   submitted_at    | timestamptz | nullable

5. Save

### Allow table inserts from browser
1. Authentication → Policies → applicants table → New Policy
2. Policy name: allow-anon-insert
3. Operation: INSERT
4. Target roles: anon
5. WITH CHECK: true
6. Save

✅ Supabase is ready. Applications will appear in Table Editor.

---

# STEP 2 — SET UP CLOUDFLARE WORKER (chatbot AI proxy)

### Create free account
1. Go to https://workers.cloudflare.com
2. Sign up free — no credit card needed

### Create the Worker
1. Click Create a Worker
2. Delete ALL the default code in the editor
3. Open cloudflare-worker/worker.js from this zip
4. Copy everything → paste into Cloudflare editor
5. Click Save and Deploy
6. COPY your worker URL — looks like:
   https://ahq-worker.yourname.workers.dev

### Add your Groq API key as a secret
1. In your worker → Settings tab → Variables
2. Click Add variable
3. Variable name : GROQ_API_KEY
4. Value         : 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
5. ✅ Click Encrypt (hides the key forever)
6. Click Save and Deploy

### Paste worker URL into chatbot.js
1. Open js/chatbot.js
2. Find line ~15:
   const PROXY_URL = "https://ahq-chat.YOUR_SUBDOMAIN.workers.dev";
3. Replace the URL with your actual worker URL
4. Save the file

✅ Cloudflare is ready. The chatbot can now call Groq securely.

---

# STEP 3 — UPLOAD TO GITHUB

### If you don't have a GitHub account
1. Go to https://github.com → Sign up free

### Create your repository
1. Click the + button (top right) → New repository
2. Repository name: ahq-associates  (or any name you like)
3. Set to: Public  ← IMPORTANT for free GitHub Pages
4. Click Create repository

### Upload your files
OPTION A — Upload via browser (easiest):
1. In your new repo → click Add file → Upload files
2. Drag and drop ALL files and folders from the zip
   (index.html, css/, js/, html/, images/, etc.)
   ⚠️ Also drag the .github/ folder (hidden — make sure it's included)
3. Write commit message: "Initial upload"
4. Click Commit changes

OPTION B — Using GitHub Desktop app:
1. Download https://desktop.github.com
2. Clone your repo → copy files in → commit → push

OPTION C — Git command line:
   git init
   git add .
   git commit -m "Initial upload"
   git remote add origin https://github.com/YOURNAME/ahq-associates.git
   git push -u origin main

---

# STEP 4 — ENABLE GITHUB PAGES

1. In your GitHub repo → Settings (top tab)
2. Left sidebar → Pages
3. Source → select: GitHub Actions
4. Save

GitHub will automatically deploy your site using
the workflow in .github/workflows/deploy.yml

Your site will be live at:
https://YOURUSERNAME.github.io/ahq-associates

(Takes about 2-3 minutes on first deploy)

---

# STEP 5 — CHECK IT'S WORKING

### Check deployment status
1. In your repo → Actions tab (top)
2. You should see a green ✅ next to your workflow run
3. If red ❌, click it to see the error

### Test the chatbot
1. Open your live site
2. Click the robot mascot (bottom right)
3. Ask: "Who is Anas?" → should answer correctly
4. Ask: "What services do you offer?" → should list all services

### Test careers form
1. Go to Careers page → fill the form → attach a PDF
2. Go to Supabase → Table Editor → applicants
3. You should see your test entry appear

---

# SUMMARY — Everything at a glance

| Service     | What it does          | Cost | Dashboard                          |
|-------------|----------------------|------|------------------------------------|
| GitHub      | Hosts your website   | Free | github.com/YOURNAME/ahq-associates |
| Cloudflare  | Chatbot AI proxy     | Free | dash.cloudflare.com                |
| Supabase    | Job applications     | Free | supabase.com → your project        |
| Groq        | AI brain (chatbot)   | Free | console.groq.com                   |

---

# HOW TO UPDATE YOUR WEBSITE LATER

Just edit any file → go to GitHub → find the file → click ✏️ Edit
→ make changes → click Commit changes
GitHub automatically redeploys in ~1 minute.

