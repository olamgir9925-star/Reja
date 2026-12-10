console.log("Web serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();


// MongoDB connect
const db = require("./server").db("Reja");
const mongodb = require("mongodb")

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
       console.log(data.ops);
        res.json(data.ops[0]);
    });
});  

app.get(`/author`, (req, res) => {
    res.render("author", { user: user });
});

app.post("/delete-item", (req, res) => {
const id = req.body.id;
db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)},
 function(err,data) {
 res.json({state: "success"});  
})
});
// step2axios orqali qilngan post edit-itemga kelyabdi 
app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log(data);
    db.collection("plans").findOneAndUpdate( //step3databasedan malumot uzgaryabdi finoneupdate databaseni uzagrtirish komandasi
        {_id: new mongodb.ObjectId(data.id)}, 
        {$set: {reja: data.new_input}}, // reja yangi text bilan nomlanishi
        function(err, data) {
            res.json({ state: "success" }); // step4 muvafffaqqiyatli amalga oshsa rejson orqali success qaytadi 
        }
    );
    // res.end("done");
});


app.post("/delete-all", (req, res) =>{
    if(req.body.delete_all) {
        db.collection("plans").deleteMany(function() {
            res.json({state: "hamma rejalar delete bulsinmi"});
        })
    }
})
app.get("/", function (req, res) {
    // STEP 2 frontenddan backkendga kirish
    console.log(`user intered /`)

    // STEP-3 Backkenddan databasega junatish
    db.collection("plans")
    .find()
    .toArray((err, data) => {

        // STEP - 4 Databasedan dan backkendga qaytish
        if(err) {
            console.log(err);
            res.end("something went wrong");
        } else {
            console.log(data);
            res.render("reja", { items: data});
            // STEP-5 Backendda HTML qurib Frontendga junatadi 
        }
    });
  
});  
// xato git

module.exports = app;



