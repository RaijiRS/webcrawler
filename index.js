import express from "express";
import quotes from "./src/routes/quotes.js"
const app = express();
const PORT = process.env.PORT || 3000;

// JSON middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/",quotes)

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
