# AHQ Website — Chatbot Setup (5 minutes)

The chatbot uses a Cloudflare Worker as a middleman between your website
and the Groq AI. This fixes the CORS error and keeps your API key 100% safe.

```
Browser (GitHub Pages)
        ↓  POST (no key, no CORS issue)
Cloudflare Worker  ← Groq key stored here as Secret
        ↓  POST with key
Groq AI API
        ↓
Answer back to browser
```

---

## Step 1 — Get a fresh Groq API key

1. Go to https://console.groq.com → sign up free
2. Left sidebar → **API Keys** → **Create API Key**
3. Name: `AHQ Website`
4. Copy the key (`gsk_...`) — keep it safe, never paste in any file

---

## Step 2 — Create Cloudflare Worker (free)

1. Go to https://workers.cloudflare.com → sign up free (no credit card)
2. Click **Create a Worker**
3. Delete all the default code in the editor
4. Open the file `cloudflare-worker/worker.js` from this zip
5. Copy all of it and paste into the Cloudflare editor
6. Click **Save and Deploy**
7. Copy the worker URL — it looks like:
   `https://ahq-chat.yourname.workers.dev`

---

## Step 3 — Add your Groq key to Cloudflare (secret, never exposed)

1. In your Worker dashboard → **Settings** tab → **Variables**
2. Under **Environment Variables** → click **Add variable**
3. Variable name: `GROQ_API_KEY`
4. Value: your `gsk_...` key
5. Click **Encrypt** (turns it into a secret)
6. Click **Save and Deploy**

---

## Step 4 — Paste the Worker URL into chatbot.js

Open `js/chatbot.js`, find line ~15:

```js
const PROXY_URL = "https://ahq-chat.YOURNAME.workers.dev";
```

Replace `https://ahq-chat.YOURNAME.workers.dev` with your actual worker URL.

---

## Step 5 — Push to GitHub

Push everything to your `main` branch.
GitHub Actions deploys automatically. Your site will be live at:
`https://yourusername.github.io/your-repo-name`

---

## That's it! ✅

- Groq key: stored in Cloudflare Secrets only — never in any file
- Website: hosted free on GitHub Pages
- AI proxy: running free on Cloudflare Workers
- Total cost: $0 forever (both free tiers are very generous)
