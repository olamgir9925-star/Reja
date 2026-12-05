console.log("Web serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();
const http = require("http"); // server requere qilish 
const fs = require("fs"); // file systemni requere qilish

let user;
fs.readFile("database/user.json", "utf-8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);

    } else {
        user = JSON.parse(data);
    }
});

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

const server = http.createServer(app); // server qurish 
let PORT = 3000; // malum bir portga listen qilamiz 
server.listen(PORT, function () {
    console.log(`The server is running successfully on port ${PORT}, http://localhost:${PORT}`);
});

