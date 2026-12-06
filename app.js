console.log("Web serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();


// MongoDB connect
const db = require("./server").db("Reja");
// 1 Kirish kodlari 
app.use(express.static("public"));
app.use(express.json());  // json formatno object holatiga ugirib beradi
app.use(express.urlencoded({ extended: true })); // html formdan post qilingan narsalarni express qabul qilishi uchun

// 2: Session code

// 3 Views code
app.set("views", "views"); // folder ichidagi ejs fileni uqiydi 
app.set("view engine", "ejs");

// 4 Routing code
app.post("/create-item",  (req, res) => {
    // console.log("user entered /create-item");
    console.log(req.body);
    const new_reja = req.body.reja;  // reja urniga item yozdim
    db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
        if(err) {
            console.log(err);
            res.end(`something went wrong`)
        } else {
            res.end("successfully added");
        }
    });
});  

app.get(`/author`, (req, res) => {
    res.render("author", { user: user });
});
app.get("/", function (req, res) {
    console.log(`user intered /`)
    db.collection("plans").find().toArray((err, data) => {
        if(err) {
            console.log(err);
            res.end("something went wrong");
        } else {
            console.log(data);
            res.render("reja", { items: data});
        }
    });
  
});  
// xato git 

module.exports = app;



