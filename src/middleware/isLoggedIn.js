// This middleware function will check if user data exists

function isLoggedIn(req, res, next) {
    // Check if the user object exists in the session
    if (req.session.user) {
        // If the user is logged in, continue to the next function (the route handler)
        next();
    } else {
        // If the user is not logged in, redirect them to the login page
        res.redirect("/users/login");
    }
}


module.exports = isLoggedIn