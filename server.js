const http = require("http");  // server requere qilish 
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://olamgir9925_db_user:G6GNxIuulkVqiDJS@cluster0.lpgwqcd.mongodb.net/"

mongodb.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
 }, (err, client) => {
    if(err) console.log("ERROR on connection MomgiDB");
    else {
      console.log("MongoDB connection succees");
     module.exports = client;
      const app = require("./app")
      const server = http.createServer(app); // server qurish 
      let PORT = 3000; // malum bir portga listen qilamiz 
      server.listen(PORT, function () {
           console.log(`The server is running successfully on port ${PORT}, http://localhost:${PORT}`);
        });
    }

 });

