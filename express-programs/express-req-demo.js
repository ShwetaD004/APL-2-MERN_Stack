const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

app.get("/example", (req, res) => {
  // 1️⃣ req.method - returns HTTP method (GET, POST, etc.)
  const method = req.method;

  // 2️⃣ req.url - returns the full URL path
  const url = req.url;

  // 3️⃣ req.query - returns query parameters (?name=Pranav)
  const query = req.query;

  // 4️⃣ req.protocol - returns the protocol (http or https)
  const protocol = req.protocol;

  // 5️⃣ req.get() - gets the value of a specific header
  const userAgent = req.get("User-Agent");

  // Send output to browser
  res.type("html");
  res.send(`
    <h2>Request Object Functions Demo</h2>
    <p><b>1. req.method:</b> ${method}</p>
    <p><b>2. req.url:</b> ${url}</p>
    <p><b>3. req.query:</b> ${JSON.stringify(query)}</p>
    <p><b>4. req.protocol:</b> ${protocol}</p>
    <p><b>5. req.get("User-Agent"):</b> ${userAgent}</p>
  `);
});

app.listen(4001, () => {
  console.log("✅ Server is running on http://localhost:4001");
});
