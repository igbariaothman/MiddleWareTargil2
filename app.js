//עותמאן אגבאריה 327809190
//214626913 אחמד חבשי
const express = require("express");
const app = express();
const port = 3000;

// Logger middleware: logs request method, path, and time
function logger(req, res, next) {
  const now = new Date().toLocaleString();
  console.log(`[${req.method}] ${req.path} - ${now}`);
  next(); // move to next middleware or route
}

// Admin check middleware: allows access only if user=admin
function checkAdmin(req, res, next) {
  if (req.query.user === "admin") {
    console.log("User authorized");
    next(); // allow access
  } else {
    res.status(403).send("Access Denied."); // block access
  }
}

// Apply logger middleware to all routes
app.use(logger);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Home Page.");
});

// Public route (no authorization needed)
app.get("/public", (req, res) => {
  res.send("This is a public page.");
});

// Admin route (protected by checkAdmin middleware)
app.get("/admin", checkAdmin, (req, res) => {
  res.send("Welcome to the Admin Page!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
