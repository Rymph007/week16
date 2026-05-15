const express = require("express");
const fs = require("fs");

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {

    const data = JSON.parse(fs.readFileSync("data.json"));

    res.render("index", { cv: data });

});

app.listen(port, () => {
    console.log("Server töötab portil " + port);
});