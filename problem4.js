const express = require("express");
const session = require("express-session");

const app = express();

app.use(express.json());
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true
  })
);


app.post("/login", (req, res) => {
  const { role } = req.body;

  if (role !== "admin" && role !== "client") {
    return res.status(400).json({
      message: "Role must be admin or client"
    });
  }

  req.session.role = role;

  if (role === "admin") {
    return res.json({ message: "Admin LoggedIn" });
  } else {
    return res.json({ message: "Client LoggedIn" });
  }
});



function isAuthenticated(req, res, next) {
  if (!req.session.role) {
    return res.status(401).json({
      message: "Unauthorized. Please login first."
    });
  }
  next();
}



app.get("/dashboard", isAuthenticated, (req, res) => {
  if (req.session.role === "admin") {
    return res.json({ message: "Welcome Admin" });
  } else {
    return res.json({ message: "Welcome Client" });
  }
});


app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out successfully" });
  });
});



app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});