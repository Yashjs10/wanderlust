const User = require("../models/user.js");


module.exports.RenderSignUpForm = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signup=async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, err => {
            if (err) return next(err);
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
        
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("signup");
    }

};

module.exports.RenderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.login= async (req, res, next) => {
    req.flash("success","You are logged in");
    res.redirect(res.locals.redirectUrl || "/listings");
 };

 module.exports.logout= (req, res,next) => {
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are logged out");
        res.redirect("/listings");
    })
    };