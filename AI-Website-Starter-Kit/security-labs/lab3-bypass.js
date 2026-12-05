// LAB 3: skip the frontend completely
// ------------------------------------
// Where: open http://localhost:3000, press F12 → Console, paste this, press Enter.
// What it does: sends a 1000-character question straight to the backend,
// without using your input box (so maxlength="300" can't stop it).
// Expected: {"error":"Please type 1–300 characters."}  ← the backend's own check
// Bonus: change 1000 to 5000 → status 413 (the 2 KB body limit in server.js).

fetch("/api/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question: "A".repeat(1000) })
})
  .then((r) => r.text())      // read the reply as plain text
  .then(console.log);         // print it in the Console
