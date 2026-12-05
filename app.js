console.log("Web serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();


// MongoDB connect
const db = require("./server").db();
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
    console.log(req.body);
    res.json({test: "success"})
});  

app.get(`/author`, (req, res) => {
    res.render("author", { user: user });
});
app.get("/", function (req, res) {
    res.render("reja");
});  
// xato git 

module.exports = app;



