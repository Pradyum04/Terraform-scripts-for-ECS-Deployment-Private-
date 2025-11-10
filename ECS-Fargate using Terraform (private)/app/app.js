const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send("Welcome to my Application");
});

// ⛔ If you have app.listen(3000) — that’s the problem
// ✅ Use this instead:
app.listen(3000, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});

