# Worksheets

Print these, or copy them into a notes file.

---

## 1. Where does AI fit in MY website?

**Who visits my site?**
____________________________________________

**What do they want to do there?**
____________________________________________

**Where do they get stuck, bored, or need a human?**
____________________________________________

**Pick ONE pattern card:**
☐ 💬 Helper / FAQ bot ☐ ✍️ Writer ☐ 📄 Summarizer ☐ 🎯 Recommender ☐ 🧠 Quiz / tutor ☐ 🌐 Translator / simplifier

**My AI feature in one sentence:**

> On my ________ page, a visitor who wants ________ can ask the AI to ________ instead of ________.

*Keep it simple: one box, one button, one answer.*

---

## 2. Who does what?

Tick who does each job. Fill this in BEFORE the facilitator shows the answers.

| Job | My code | Gemini |
|---|---|---|
| Show the AI box on the page | ☐ | ☐ |
| Take what the visitor typed | ☐ | ☐ |
| Know my menu / event details | ☐ | ☐ |
| Understand the question | ☐ | ☐ |
| Write a natural, friendly answer | ☐ | ☐ |
| Follow my rules (stay on topic) | ☐ | ☐ |
| Show the answer, "Thinking...", errors | ☐ | ☐ |
| Remember earlier messages | ☐ | ☐ |

---

## 3. Experiments: prove how it works

Change ONE thing at a time. Restart the server after every change (`Ctrl + C`, then `npm start`).

| Try this | What I noticed |
|---|---|
| 1. Ask the same thing 3 times (change one word each time) | |
| 2. Delete the menu from the prompt, then ask a price | |
| 3. Delete the whole system prompt | |
| 4. Ask a question, then "What did I just ask?" | |
| 5. Make the prompt 3× longer (watch the token counts) | |
| 6. Stop the server or the Wi-Fi, then ask | |

---

## 4. The professional checklist

☐ Shows "Thinking..." while waiting
☐ Friendly error message, never a blank screen
☐ Input limited in the frontend AND checked in the backend
☐ Button disabled while waiting (one click = one call)
☐ Key only in `.env`, and `.env` is in `.gitignore`
☐ `textContent`, never `innerHTML`, for answers
☐ Stays on topic: passes the cricket and "ignore your instructions" tests
☐ Uses MY site's real data in the prompt
☐ Small note: "AI answers may be wrong"
☐ Looks like part of my site, not pasted on

⭐ Stretch: a second AI feature · conversation memory · a "What happened" developer panel

---

## 5. My 2-minute demo: "How our AI works"

1. **The problem:** (read your one-sentence pitch)
2. **Our prompt:** (read your system prompt aloud)
3. **Live demo:** one normal question, then the audience tries to break it
4. **How it works:**
   - **Input:** what does our page send to Gemini? ______________________
   - **Gemini's job:** what does the AI do that our code can't? ______________________
   - **Output:** what comes back, and which part do we show? ______________________
   - **One thing we discovered:** ______________________

---

**Today I learned that…** ______________________________________________
