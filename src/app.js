const express = require("express")
const userRouter = require("../src/routes/user.router")
const authRouter = require("../src/routes/auth.router")
const postRouter = require("../src/routes/post.router")
    // const aboutRouter = require("../src/routes/about.router")

const aboutRouter = require("./routes/about.router"); // require about router 


var session = require('express-session')
const path = require("path")
const config = require("./config/config")

// const postModel = require("./models/posts.model") // Import the post model
// const { isLoggedIn } = require("./middleware/protected") // Import our new middleware

require("dotenv").config()

const app = express()


// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// express-session middleware
app.use(session({
    secret: config.JWT_SECRET,
    saveUninitialized: true,
    resave: false
}))

// ejs setup 
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// public folder path setup
app.use(express.static(path.join(__dirname, "../public/css")))

// // static files
// app.use(express.static(path.join(__dirname, "../public")))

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



// Make user variable available in all EJS templates
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});



// base url
app.use("/", authRouter)
app.use("/users", userRouter)
app.use("/posts", postRouter)

app.use("/about", aboutRouter); // ✅ this is your about route

// app.use("/about", aboutRouter)




module.exports = app