/*
  FEST AI Assistant — adapted from the Level 1 frontend-only Gemini starter.
  The API key is intentionally client-side for this local academic demo only.
*/
(function () {
  // Keep the existing local-demo key and model configuration here.
  const API_KEY = "AQ.Ab8RN6LxnKJqQh4OH5Gnq_f7xviGJQcamDxmH9n_vsizc8DoVA";
  const MODEL = "gemini-3.1-flash-lite";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const elements = {
    launcher: document.getElementById("fest-ai-launcher"),
    panel: document.getElementById("fest-ai-panel"),
    close: document.getElementById("fest-ai-close"),
    form: document.getElementById("fest-ai-form"),
    input: document.getElementById("fest-ai-input"),
    send: document.getElementById("fest-ai-send"),
    chat: document.getElementById("fest-ai-chat"),
    sent: document.getElementById("fest-ai-sent"),
    received: document.getElementById("fest-ai-received"),
    stats: document.getElementById("fest-ai-stats")
  };

  if (Object.values(elements).some((element) => !element)) {
    console.error("FEST AI could not start: one or more widget elements are missing.");
    return;
  }

  const history = [];
  let loadingMessage = null;

  function setOpen(open) {
    elements.panel.hidden = !open;
    elements.launcher.setAttribute("aria-expanded", String(open));
    if (open) elements.input.focus();
  }

  function appendMessage(text, kind) {
    const message = document.createElement("div");
    message.className = `fest-ai-message ${kind}`;
    message.textContent = text;
    elements.chat.append(message);
    elements.chat.scrollTop = elements.chat.scrollHeight;
    return message;
  }

  function getEventContext() {
    if (typeof db === "undefined" || !Array.isArray(db.events)) {
      return "Live event data is not available. Do not guess event details.";
    }

    const publishedEvents = db.events
      .filter((event) => event.status === "Published")
      .map((event) => {
        let availableSeats = null;
        if (typeof allSeats === "function" && typeof seatState === "function") {
          availableSeats = allSeats(event)
            .filter((seat) => seatState(event, seat) === "available").length;
        } else {
          availableSeats = event.cap - Object.keys(event.booked || {}).length -
            (event.blocked || []).length;
        }
        return {
          name: event.title,
          category: event.cat,
          date: event.date,
          startTime: event.start,
          endTime: event.end,
          venue: event.venue,
          description: event.desc,
          snacksAvailable: event.snacks,
          ticketPriceINR: event.price,
          availableSeats
        };
      });

    return publishedEvents.length
      ? JSON.stringify(publishedEvents)
      : "There are currently no published events in the website data.";
  }

  function buildSystemPrompt() {
    return `ROLE: You are FEST AI Assistant, a friendly helper for the FEST campus event and digital ticket booking website.

TASK: Explain how FEST works, help visitors discover events, explain student login and registration, and guide users through booking, payments, QR tickets, and bookings.

WEBSITE FLOW:
- Visitors can browse published events and search by event name, venue, or category.
- Booking requires a student account. Visitors can choose Student Login, log in, or create an account with the Student role. Registration asks for full name, email, 10-digit phone number, and a password of at least 8 characters containing a letter and a number.
- A student opens a published event, selects available seats (up to 10), continues to checkout, optionally adds snacks when offered, and confirms the demo payment.
- Payments are simulated; no real money is transferred. A successful demo payment confirms the booking and generates a digital ticket with a QR code. Students can find tickets under My bookings and view or print them. A QR ticket represents a ticket token; it is checked by event staff.
- Availability and event information can change. Direct users to the event details page before booking.

CURRENT PUBLISHED EVENT DATA (use only these facts for names, dates, venues, prices, and seat availability):
${getEventContext()}

FORMAT: Reply in simple English, in at most 3 short sentences, with a friendly tone and at most one relevant emoji.

RULES:
- Never invent or assume event names, dates, venues, ticket prices, or seat availability. Only provide those facts when they appear in the current event data above; otherwise say you cannot confirm and direct the visitor to the event details page or organizer.
- Do not claim a booking or payment succeeded; only the website can confirm it.
- Never ask for passwords, card details, payment credentials, or other sensitive information.
- Stay focused on FEST, campus events, login, tickets, payments, QR tickets, and bookings. Politely redirect unrelated questions to FEST help.
- For questions about an individual user's private booking status, direct them to Student Login and My bookings; do not claim access to private account data.`;
  }

  async function ask(question) {
    appendMessage(question, "user");
    elements.input.value = "";
    elements.send.disabled = true;
    loadingMessage = appendMessage("FEST AI is thinking…", "loading");

    const requestBody = {
      system_instruction: { parts: [{ text: buildSystemPrompt() }] },
      contents: [...history, { role: "user", parts: [{ text: question }] }]
    };
    elements.sent.textContent = JSON.stringify(requestBody, null, 2);
    const started = Date.now();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": API_KEY
        },
        body: JSON.stringify(requestBody)
      });
      const data = await response.json();
      elements.received.textContent = JSON.stringify(data, null, 2);
      if (!response.ok) {
        throw new Error(data.error?.message || `Gemini request failed (${response.status}).`);
      }

      const answer = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim();
      if (!answer) throw new Error("Gemini returned no assistant text.");

      history.push(
        { role: "user", parts: [{ text: question }] },
        { role: "model", parts: [{ text: answer }] }
      );
      if (history.length > 12) history.splice(0, history.length - 12);
      appendMessage(answer, "assistant");

      const usage = data.usageMetadata || {};
      elements.stats.textContent =
        `Took ${((Date.now() - started) / 1000).toFixed(1)}s · ` +
        `Tokens in: ${usage.promptTokenCount ?? "n/a"} · ` +
        `Tokens out: ${usage.candidatesTokenCount ?? "n/a"} · ` +
        `Total: ${usage.totalTokenCount ?? "n/a"}`;
    } catch (error) {
      console.error("FEST AI request failed:", error);
      elements.received.textContent = error.message;
      appendMessage("Sorry, FEST AI is unavailable right now. Please try again, or check the event details on FEST.", "assistant");
      elements.stats.textContent = "The request did not complete.";
    } finally {
      loadingMessage?.remove();
      loadingMessage = null;
      elements.send.disabled = false;
      elements.input.focus();
    }
  }

  elements.launcher.addEventListener("click", () => setOpen(elements.panel.hidden));
  elements.close.addEventListener("click", () => setOpen(false));
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = elements.input.value.trim();
    if (question && !elements.send.disabled) ask(question);
  });
  appendMessage("Hi! I’m FEST AI Assistant. Ask me about events, student login, ticket booking, or QR tickets. ✨", "assistant");
})();
