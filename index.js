const express = require ("express");
const app = express();
const productRoutes= require("./routes/product.routes");


app.use(express.json());

app.use("/product",productRoutes);

app.listen(8081, () =>{
    console.log("Server is Running")
});
