// LAB 4: spam the backend and drain the quota
// --------------------------------------------
// Keep MOCK=1 in .env for this lab, so the spam costs no real quota.
// Where: open http://localhost:3000, press F12 → Console, paste this, press Enter.
// What it does: fires 8 questions at the same time.
// Expected: "1 200" ... "5 200", then "6 429", "7 429", "8 429"
//           429 = "Too Many Requests": the rate limit in server.js stopped the spam.

for (let i = 1; i <= 8; i++) {
  fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: "test " + i })   // different text, so the cache doesn't answer
  }).then((r) => console.log(i, r.status));           // print the request number and status code
}
