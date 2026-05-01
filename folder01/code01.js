const express = require("express");
const app = express();

const users = [
    { id: 1, name: "Prashant", branch: "ESC" },
    { id: 2, name: "Nitin", branch: "ESC" }
];

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});