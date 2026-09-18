const { model } = require("mongoose");
const ProductModel = require("../model/Product.model");
const { uploadTocloudinary } = require("../helper/cloudinary.helper");

// create or add new product

const NewProducts = async (req, res) => {
  try {
    const { productName, quantity, price, description, category, color } =
      req.body;

    const ProductImage = req.file;

    const existProduct = await ProductModel.findOne({ productName });
    if (existProduct) {
      return res.status(400).json({
        sucess: false,
        message: "Product alredy exist ! try with new Product",
      });
    }

    if (!ProductImage) {
      res.status(400).json({
        sucess: false,
        message: "No image upload atleast One image",
      });
    }
    console.log(ProductImage.path);
    const { url } = await uploadTocloudinary(ProductImage.path);
    const NewProduct = new ProductModel({
      productName,
      quantity,
      price,
      description,
      category,
      color,
      ProductImage: url,
    });

    await NewProduct.save();

    if (!NewProduct) {
      return res.status(400).json({
        sucess: false,
        message: "product not added",
      });
    }
    res.status(201).send(NewProduct);
  } catch (error) {
    res.status(500).send(error);
    console.log(error);
  }
};

// read all the product

const Products = async (req, res) => {
  try {
    const allproducts = await ProductModel.find({});

    if (allproducts.lenght < 0) {
      return res.status(404).json({
        sucess: false,
        message: "You have No Product",
      });
    }
    res.status(200).json(allproducts);
  } catch (error) {
    res.send(400).send(error);
  }
};

// find product by id
const Findproduct = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await ProductModel.findById(id);
    if(!data){
        return res.status(404).json({
            sucess:false,
            mesage:"Product Not in Database ."
        })
    }
    res.status(200).json({
      sucess: true,
      message: "Product find Sucessfully",
      products: data,
    });
  } catch (error) {
    res.status(500).json({
      sucess: false,
      mesage: "Internal Error",
    });
  }
};

//filter product by category
const ProductCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const product = await ProductModel.aggregate([
      {
        $match: {
          category: category,
        },
      },
    ]);

    return res.status(200).json({
      sucess: true,
      message: "Product filter Sucessfully",
      product: product,
    });
  } catch (error) {
    res.status(404).json({
      sucess: false,
      message: "Product Not found",
    });
  }
};

//update product

const UpdateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (!id) {
      return res.status(404).json({
        sucess: false,
        message: "Product Not found ! Try again",
      });
    }
    const editProduct = await ProductModel.findByIdAndUpdate(id, data);

    if (!editProduct) {
      return res.status(400).json({
        sucess: false,
        message: "Book Not edit",
      });
    }

    res.status(200).json({
      sucess: true,
      message: "Book Update Sucessfully",
    });
  } catch (error) {
    return res.status(500).json({
      sucess: false,
      message: "Internal error try again",
    });
  }
};

// Delete product

const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const deleteProduct = await ProductModel.findByIdAndDelete(id)
    if (!deleteProduct) {
      res.send("product not delete");
    }

    res.status(200).send("Product delete sucessfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  NewProducts,
  Products,
  Findproduct,
  UpdateProduct,
  deleteProduct,
  ProductCategory,
};
