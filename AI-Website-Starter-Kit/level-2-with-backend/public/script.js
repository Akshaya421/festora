/*
  public/script.js — LEVEL 2 frontend code
  =========================================
  Compare with Level 1's ai.js:
    - NO API key, NO model name, NO prompt here. The frontend knows nothing secret.
    - We call OUR backend (/api/ask), not Google.
    - We only send { question } and only get back { answer } or { error }.
    - We show text with textContent (safe) instead of innerHTML (Lab 2).

  Watch it work: F12 → Network → click "ask" → look at Payload and Response.
*/

const input = document.getElementById("ai-input");
const button = document.getElementById("ai-send");
const out = document.getElementById("ai-answer");

async function ask() {
  const question = input.value.trim();
  if (!question) return;

  button.disabled = true;           // one click = one call (saves quota)
  out.textContent = "Thinking...";

  try {
    // Send the question to OUR backend. Same website, so the address is just "/api/ask".
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: question })
    });

    // The backend always answers with JSON: { answer: "..." } or { error: "..." }
    const data = await res.json();

    // textContent shows text AS TEXT. Even if it contains <img onerror=...>,
    // the browser will never run it as code. This is the fix from Lab 2.
    out.textContent = data.answer || data.error;
  } catch {
    // fetch failed completely: the server is probably not running.
    out.textContent = "Can't reach the server. Is it running? (npm start)";
  }

  button.disabled = false;
}

button.onclick = ask;
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") ask();
});
