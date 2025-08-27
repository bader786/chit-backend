const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(".")); // serve html files

// Get chitti data
app.get("/chittiData", (req, res) => {
  fs.readFile("chittiData.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");
    res.json(JSON.parse(data));
  });
});

// Update chitti data
app.post("/chittiData", (req, res) => {
  fs.writeFile("chittiData.json", JSON.stringify(req.body, null, 2), err => {
    if (err) return res.status(500).send("Error saving file");
    res.send({ message: "Chitti data updated successfully!" });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
