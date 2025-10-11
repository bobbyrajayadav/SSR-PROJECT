const express = require("express")
const authControllers = require("../controllers/auth.controller")
const router = express.Router()
const isLoggedIn = require('../middleware/isLoggedIn') // required isLoggedIn middleware 


// router.get("/",authControllers.indexController )

router.get("/", isLoggedIn, authControllers.indexController)













// // Define the homepage route and PROTECT it with the isLoggedIn middleware
// app.get("/", isLoggedIn, async(req, res) => {
//     try {
//         const posts = await postModel.find().populate("user");
//         res.render("index", { posts, user: req.session.user }); // Pass the user from session
//     } catch (error) {
//         console.log(error.message);
//         res.status(500).send("Server Error");
//     }
// });

module.exports = router