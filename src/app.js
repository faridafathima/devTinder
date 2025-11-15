const express = require("express");
const app = express();

app.use(function(req, res){
    res.send("Hello from server:");
});

app.listen(7777, () => {
    console.log("server is successfully listed:");
});