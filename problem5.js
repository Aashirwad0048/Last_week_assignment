const express = require("express");
const mongoose = require("mongoose");

const {MONGO_URI} = require("../Mongodb-1");
const app = express();
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const productSchema = new mongoose.Schema({
  name: String,
  price: Number
});

const Product = mongoose.model("Product", productSchema);


app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});


app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});


app.put("/products/:id", async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedProduct);
});


app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});