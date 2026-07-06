const express = require("express");
const app = express();
const PORT = 3000;

app.use("/homepage", (req, res) => {
  res.send({ message: "Home page!" })
});

app.get("/bookjson", (req, res) => {
  res.send({
    "title": "Book",
    "author": "Somebody",
    "page": 360,
    "price": 20
  })
});

app.get("/bookyaml", (req, res) => {
  res.send(`
    title: Book
    author: Somebody
    page: 360
    price: 20
  `)
})

app.listen(PORT, 
console.log(`The server is running on port ${PORT}`));