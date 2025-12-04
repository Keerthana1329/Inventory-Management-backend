const productModel = require("../models/product.model");

// GET all Products

const allProducts = (req,res) => {
    res.status(200).json(productModel);
};

//POST API

const createProduct = (req,res) => {
    const{ productName,description,stock,supplier,brand } = req.body;

    if(!productName || !description || !stock || !supplier || !brand){
        return res.status(400).json({message:"All fields are required"});
    };
    const newProduct = {
        id:productModel.length ? productModel[productModel.length - 1].id +1 :1,
        productName,description,stock,supplier,brand
    };
    productModel.push(newProduct);
    res.status(201).json(newProduct);
}

//Update Api

const updateProduct = (req,res) => {
    const id = parseInt(req.params.id);
    const {productName,description,stock,supplier,brand} = req.body;

    const product = productModel.find(existingData => existingData.id === id);

    if(product) {
        product.productModel = productName ?? product.productName;
        product.description = description ?? product.description;
        product.stock = stock ?? product.stock;
        product.supplier = supplier ?? product.supplier;
        product.brand = brand ?? product.brand;

        res.status(200).json({message:"Product updated",product});     
    }else{
        res.status(404).json({message:"product not found"});
    }
};

//Delete Api

const deleteProduct = (req,res) =>{
    const id = parseInt(req.params.id);
    const productIndex = productModel.findIndex(existingData => existingData.id === id);
    
    if(productIndex !== -1 ) {
        const deletedProduct = productModel.splice(productIndex,1);
        res.status(200).json({message:"Product Deleted"});
    }else{
        res.status(400).json({message:"Product not found"});
    }
};

module.exports = {allProducts,createProduct,updateProduct,deleteProduct};