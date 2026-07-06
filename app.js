const express = require("express");
const yaml = require("js-yaml");
const app = express();
const PORT = 3000;

const book = {
  title: "Book",
  author: "Somebody",
  page: 360,
  price: 20
}

app.use("/homepage", (req, res) => {
  res.send({ message: "Home page!" })
});

app.get("/bookjson", (req, res) => {
  res.send(JSON.stringify(book))
});

app.get("/bookyaml", (req, res) => {
  res.send(yaml.dump(book))
});

app.listen(PORT, 
console.log(`The server is running on port ${PORT}`));