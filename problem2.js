const express = require("express");
const app = express();

app.use(express.json());


let products = [
  { id: 1, name: "Mobile", price: 20000 },
  { id: 2, name: "Tablet", price: 15000 }
];

let nextId = 3;


function logger(req, res, next) {
  console.log("----- Request Log -----");
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Time:", new Date().toLocaleString());
  console.log("-----------------------");
  next();
}

app.use(logger);



function validateProduct(req, res, next) {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: "Name and price are required"
    });
  }

  if (typeof price !== "number") {
    return res.status(400).json({
      message: "Price must be a number"
    });
  }

  next(); 
}


app.get("/product", (req, res) => {
  res.json(products);
});


app.post("/product", validateProduct, (req, res) => {
  const { name, price } = req.body;

  const newProduct = {
    id: nextId++,
    name,
    price
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});



app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});