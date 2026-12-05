# Prompts for a free chat AI (ChatGPT, Gemini or Claude in the browser)

Use these to get a free chat AI to help you **build** and to **teach** you.

**Tips**
- Paste your real code and the real error. The AI can't see your screen.
- Say "I'm a beginner" so the explanation is simple.
- Ask it to keep the security checks, or it may "simplify" them away.
- 🔑 **Never paste your real API key into a chat AI.** Replace it with `PASTE_YOUR_KEY_HERE` first.
- Read and test what it gives you. AI helpers make mistakes too.

## 🛠️ Builder prompts

**🎨 Make it fit my site**
```text
I'm a beginner. Here is my index.html and style.css: [paste]. Style the AI box (#ai-input, #ai-send, #ai-answer) to match my site's colours and fonts. Don't change the JavaScript. Tell me exactly where to paste things.
```

**🔄 Change the feature**
```text
Here is my server.js: [paste]. Change the system prompt so the app becomes a [quiz maker / caption writer / ...]. Keep all security checks. Explain what you changed in simple words.
```

**🐍 My backend uses another language**
```text
My backend is in [Python Flask / PHP]. Rewrite this server.js in that language, keeping the key in .env, the length check, the rate limit and the cache: [paste server.js]
```

**🐞 Fix an error**
```text
I get this error: [paste from the terminal or the browser console]. Here is my code: [paste]. Explain in simple words why it happens and how to fix it.
```

**🧠 Add conversation memory (stretch goal)**
```text
Here is my server.js and script.js: [paste]. Add conversation memory by re-sending the earlier messages in "contents". Keep it limited to the last 6 messages so it doesn't use too many tokens. Keep all security checks.
```

## 📚 Learning prompts: understand, don't just copy

**📖 Explain my code, then quiz me**
```text
Explain this code line by line like I'm a beginner: [paste]. Then ask me 3 quiz questions to check I understood. Don't give the answers until I reply.
```

**🏗️ Frontend vs backend**
```text
What is the difference between frontend and backend? Explain using my project as the example: [paste both files].
```

**🛡️ Security review**
```text
Act as a security reviewer. Find security problems in this code and explain each one with a simple attack example: [paste Level 1 ai.js].
```

**💉 XSS**
```text
What is XSS? Show me a safe example on my own page and how textContent prevents it.
```

**📋 OWASP for AI apps**
```text
Explain the OWASP Top 10 for LLM applications in simple words, with one example each.
```
