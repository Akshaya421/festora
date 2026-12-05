# Give Your Website a Brain: starter kit

Add a **free** AI feature (Google Gemini) to the website you already built, then learn how frontend, backend and security really work.

No paid subscription is needed: only a Google account, VS Code and Node.js.

## What's inside

| Folder | What it's for |
|---|---|
| `level-1-frontend-only/` | The quick way: your page talks to Gemini directly. **Practice only**, because your key is visible. |
| `level-2-with-backend/` | The professional way: a small backend (`server.js`) keeps the key secret, checks every request and saves quota. |
| `security-labs/` | 5 attacks to try on your OWN app, with fixes (`LAB-GUIDE.md`). |
| `prompts/` | The R-T-C-F-R prompt recipe, ready-made prompts, and prompts that make a chat AI help you build and learn. |
| `worksheets/` | Idea finding, "Who does what?", experiments, the professional checklist, and your demo plan. |

Every code file has comments explaining what each part does. Read them!

## Before you start

1. **A Google account:** to get a free API key at https://aistudio.google.com ("Get API key").
2. **VS Code:** https://code.visualstudio.com
3. **Node.js LTS** (Level 2 only): https://nodejs.org. Check it in a terminal:
   ```
   node -v
   ```
   It must show **v20.6 or newer**.

> 🔑 **Your API key is a password.** Don't share it in groups or chats, don't upload it to GitHub, don't show it in screenshots. One key per student.

---

## Level 1: frontend only (about 20 minutes)

1. Open `level-1-frontend-only/ai.js` and replace the three `PASTE...` values:
   - `API_KEY`: your key from AI Studio
   - `MODEL`: the exact name of a current **Flash** model, as shown in AI Studio
   - `SYSTEM_PROMPT`: your own prompt (see `prompts/system-prompts.md`)
2. Open `index.html` in the browser (double-click it, or use VS Code's Live Server).
3. Ask a question. Click **🔍 What happened** to see exactly what was sent to Gemini and what came back.
4. Copy the AI box (between `AI BOX START` and `AI BOX END`) and `ai.js` into **your own website**.

⚠ Then press `Ctrl + U`: your key is visible to everyone. That's why Level 2 exists.

---

## Level 2: add a backend (about 60 minutes)

1. Open the `level-2-with-backend` folder in VS Code (**File → Open Folder**).
2. Put **your own website** (HTML, CSS, JS, images) into `public/`, and copy the AI box from the sample `public/index.html` plus `public/script.js` into it.
3. Open `.env` and paste your key and the model name. Leave `MOCK=1` for now.
4. Open a terminal (**Terminal → New Terminal**) and run:
   ```
   npm install
   ```
   then
   ```
   npm start
   ```
5. Open **http://localhost:3000**. Ask something: you should see `(Mock AI) You asked: ...`
6. When everything works, set `MOCK=0` in `.env`, press `Ctrl + C` in the terminal, and run `npm start` again. Now it's real AI!

**See both halves working:**
- **Browser:** F12 → Network → click `ask`. It sends only `{ "question": ... }`: no key, no prompt.
- **Terminal:** `📥 Frontend sent` and `🤖 Gemini replied` (the full reply, including token counts).

> After every change to `server.js` or `.env`: press `Ctrl + C`, then `npm start` again.

---

## Save your quota

1. **Mock mode first** (`MOCK=1`): build and debug with fake answers.
2. **One click = one call:** the button is disabled while waiting.
3. **Short answers:** put "max X words" in your prompt.
4. **Cache:** the same question returns the saved answer.
5. **Rate limit:** max 5 questions per minute per visitor.

## Common problems

| What you see | Fix |
|---|---|
| `'node' is not recognized` | Install Node.js LTS, then close and reopen VS Code |
| `Cannot find module 'express'` | Run `npm install` inside `level-2-with-backend` |
| `.env: not found` | You're in the wrong folder; `cd` into `level-2-with-backend` |
| 404 / model not found | Copy the exact Flash model name from AI Studio |
| 400 or 403 / API key not valid | Fix the key in `.env` (no quotes, no spaces) and restart |
| 429 Too Many Requests | Wait a minute; use your own key; use `MOCK=1` while testing |
| "Can't reach the server" | Run `npm start` and open http://localhost:3000 (not the file directly) |
| Empty or cut-off answer | Check `finishReason` in the terminal (`MAX_TOKENS` or `SAFETY`) |
| `EADDRINUSE` / port 3000 in use | Another server is still running: press `Ctrl + C` in the other terminal |

## Before you put your site online

- Use **Level 2 only**. Never publish Level 1 (it contains your key).
- Make sure `.env` is in `.gitignore`.
- If your key was ever shown on screen, shared or uploaded: **delete it in AI Studio and create a new one.**

---

*Gemini is the brain. Your prompt is its training. Your data is its knowledge. Your code is its body. You built the body and wrote the training.*
