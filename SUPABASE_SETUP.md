# Supabase Setup Guide for AHQ Associates Careers Form

Follow these steps once. Takes about 10 minutes.

---

## Step 1 — Create a Free Supabase Project

1. Go to https://supabase.com and sign up (free)
2. Click **New Project**
3. Name it: `ahq-associates`
4. Pick a strong database password (save it)
5. Region: choose nearest (e.g. Southeast Asia)
6. Click **Create Project** and wait ~2 minutes

---

## Step 2 — Get Your API Keys

1. In your project → click **Settings** (gear icon, left sidebar)
2. Click **API**
3. Copy two values:
   - **Project URL** → looks like `https://abcdefgh.supabase.co`
   - **anon / public key** → long string starting with `eyJ...`

4. Open `js/careers.js` and paste them:
```js
const SUPABASE_URL  = "https://YOUR_PROJECT.supabase.co";   // ← paste here
const SUPABASE_ANON = "YOUR_ANON_PUBLIC_KEY";               // ← paste here
```

---

## Step 3 — Create the Storage Bucket

1. Left sidebar → **Storage**
2. Click **New Bucket**
3. Name: `applications`
4. Toggle **Public bucket** → **OFF** (keep files private)
5. Click **Create Bucket**

### Set Storage Policy (allow uploads from browser)

1. Click the `applications` bucket → **Policies** tab
2. Click **New Policy** → **For full customization**
3. Policy name: `allow-anon-insert`
4. Allowed operation: check **INSERT** only
5. Target roles: `anon`
6. Policy definition (USING expression): leave blank
7. WITH CHECK expression: `true`
8. Click **Review** → **Save policy**

---

## Step 4 — Create the Applicants Table

1. Left sidebar → **Table Editor**
2. Click **New Table**
3. Name: `applicants`
4. Disable **Row Level Security (RLS)** for now (you can enable later)
5. Add these columns (click **Add Column** for each):

| Column Name       | Type        | Default | Nullable |
|-------------------|-------------|---------|----------|
| id                | int8        | auto    | No       |
| full_name         | text        |         | No       |
| email             | text        |         | No       |
| phone             | text        |         | No       |
| employment_type   | text        |         | Yes      |
| position          | text        |         | Yes      |
| experience_level  | text        |         | Yes      |
| cover_letter      | text        |         | Yes      |
| hear_about_us     | text        |         | Yes      |
| resume_url        | text        |         | Yes      |
| transcript_url    | text        |         | Yes      |
| submitted_at      | timestamptz |         | Yes      |

6. Click **Save**

### Set Table Policy (allow inserts from browser)

1. Left sidebar → **Authentication** → **Policies**
2. Find `applicants` table → **New Policy**
3. Policy name: `allow-anon-insert`
4. Operation: **INSERT**
5. Target roles: `anon`
6. WITH CHECK: `true`
7. Save

---

## Step 5 — Deploy to GitHub Pages

1. Push your website folder to a GitHub repository
2. Go to repo → **Settings** → **Pages**
3. Source: **Deploy from a branch** → `main` → `/ (root)`
4. Save — your site will be live at `https://yourusername.github.io/repo-name`

---

## Viewing Applications

- **Files (resumes/transcripts)**: Supabase Dashboard → Storage → `applications` bucket
- **Applicant records**: Supabase Dashboard → Table Editor → `applicants` table
- You can export as CSV anytime from the Table Editor

---

## File Size Limits

- Max 5 MB per file (resume or transcript)
- Accepted formats: PDF, DOC, DOCX
- Supabase free tier gives 1 GB storage — enough for thousands of applications

---

## Chatbot Lead Emails

The chatbot sends visitor contact info via:
1. **Formspree** (primary) — `https://formspree.io/f/xvgayned`
2. **Web3Forms** (automatic fallback if Formspree fails)

Both go to `huzaifahaider2561@gmail.com`
