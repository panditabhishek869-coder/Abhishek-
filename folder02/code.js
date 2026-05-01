const express = require("express");
const app = express();

const users = [
    { id: 1, name: "Prashant", branch: "ESC" },
    { id: 2, name: "Nitin", branch: "ESC" }
];

app.get("/api/users", (req, res) => {
    const html = `
    <ul>
        ${users.map(user => `<li>${user.id} - ${user.name} - ${user.branch}</li>`).join("")}
    </ul>
    `;
    
    res.send(html);
});

app.post(n )
app.listen(3000, () => {
    console.log("Server is start");
});