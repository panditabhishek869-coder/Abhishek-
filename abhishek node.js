const express = require("express");
const mongoose = require("mongoose");
const { nanoid } = require("nanoid");
const Url = require("./models/url");

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/url_shortener")
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.log("MongoDB Connection Error:", err));

app.get("/", (req, res) => {
    res.send("URL Shortener API Running...");
});

app.post("/shorten", async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: "Please provide a valid URL"
            });
        }

        const existingUrl = await Url.findOne({ originalUrl });

        if (existingUrl) {
            return res.json({
                shortUrl: `http://localhost:${PORT}/${existingUrl.shortCode}`
            });
        }

        const shortCode = nanoid(7);

        const newUrl = new Url({
            originalUrl,
            shortCode
        });

        await newUrl.save();

        res.status(201).json({
            originalUrl,
            shortUrl: `http://localhost:${PORT}/${shortCode}`
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
});

app.get("/:code", async (req, res) => {
    try {
        const url = await Url.findOne({
            shortCode: req.params.code
        });

        if (!url) {
            return res.status(404).send("Short URL not found");
        }

        res.redirect(url.originalUrl);

    } catch (error) {
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});