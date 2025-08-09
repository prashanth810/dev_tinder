const express = require("express");

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Well some to the backend server");
})

app.listen(PORT, (req, res) => {
    console.log(`Server is running on port ${PORT}`);
})