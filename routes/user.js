const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require('passport');
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router.route("/signup")
    .get(userController.RenderSignUpForm)
    .post(wrapAsync(userController.signup))

router.route("/login")
    .get(userController.RenderLoginForm)
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: '/login', failureFlash: true }),
        userController.login)


router.get("/logout", userController.logout);


module.exports = router;

