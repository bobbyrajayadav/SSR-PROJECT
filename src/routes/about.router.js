// src/routes/about.router.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("about", { title: "About Page" }); // render EJS page
});

module.exports = router;