// Importing the express module
const express = require("express");

// Creating an instance of express app
const app = express();
// to use user.js we will require that
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
// const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
    secret: "mysupersecretstring",
     resave: false,
    saveUninitialized: true,
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req, res, next) =>{
     res.locals.successMsg = req.flash("success");
     res.locals.errorMsg = req.flash("error");
     next();
});

app.get("/register", (req, res) =>{
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    if(name == "anonymous"){
          req.flash("error", "user not registered");
    } else{
         req.flash("success", "user registered successfully!");
    }
    res.redirect("/hello");
})


// app.get("/hello",(req, res) =>{
//     res.locals.successMsg = req.flash("success");
//     res.locals.errorMsg = req.flash("error");
//     res.render("page.ejs", {name: req.session.name,});
// })



// app.get("/reqcount", (req, res) =>{
//     if(req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`You sent a request ${req.session.count}x times`);
// });

// This route increases count every time the same user visits.
// The count is stored in the session, not in the browser.
// So, user-specific data can be remembered across requests.

//  This way, your app remembers how many times you visited the page — only using the session (not cookies).





// app.get("/test", (req, res) =>{
//     res.send("test successful!");
// })



// app.use(cookieParser());

// app.get("/getsignedcookie", (req, res) =>{
//     res.cookie("made-in", "India", { signed: true});
//     res.send("signed cookie sent");
// });

// app.get("/verify", (req, res) =>{
//     console.log(req.signedCookies);
//     res.send("verified");
// })

// app.get("/getcookies", (req, res) =>{
//     res.cookie("greet", "namaste");
//     res.cookie("madeIn", "India");
//     res.send("sent you some cookies!");
// })

// app.get("/greet", (req, res) =>{
//     let { name = "anonymous"} = req.cookies;
//     res.send(`Hi, ${name}`);
// })

// app.get("/", (req, res) =>{
//     console.dir(req.cookies);
//     res.send("Hi, I am root!");
// })

// app.use("/users", users);
// app.use("/posts", posts);


app.listen(3000, () =>{
    console.log("server is listening to 3000");
})


// In this code, we used cookie-parser to send and read cookies.
// When user visits /getcookies, we set some cookies.
// When user visits /greet, we read cookies and respond.
// Cookies help the server remember the user across different requests.