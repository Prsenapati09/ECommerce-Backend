const model = require('../model/AddTocart.model')

const addToCart = async (req, res) => {
  
  try {
    const { productId, quantity} = req.body;
    const userid = req.userinfo.id;

    const cart = await model.findOne({userid:userid})
   
    if(!cart){
      const newCart = await model.create({
        userid,
        items: [{ productId, quantity }]
      });
      return res.status(201).json(newCart);
    }

    // Check if product already exists in the cart
    const itemIndex = cart.items.findIndex((product)=>
      product.productId.toString() === productId
    );
    if (itemIndex > -1) {

      cart.items[itemIndex].quantity += quantity;

    } else {
      cart.items.push({
         productId:productId,
         quantity:Number(quantity) || 1
        });
    }
    await cart.save()
    return res.status(200).send(cart)
  }
   catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


const getCart = async (req, res) => {
  try {
    const userid = req.userinfo.id
    const cart = await model.findOne({ userid: userid })
      // .populate('items.productId', 'name price image category'); 
    if (!cart) {
      return res.status(200).json({ 
        items: [],
        message:"your cart is Empty!  Add items"
      });
    }

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart", error: err.message });
  }
};

// 2. Remove Item from Cart
const removeFromCart = async (req, res) => {
  const { productId } = req.params; // Common to pass ID in the URL
  const userId = req.userinfo.id;

  try {
    let cart = await model.findOne({userid:userId});

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Filter out the item to be removed
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();
    res.status(200).json({
      message:"Item removed form cart",
      cart
  });
  } catch (err) {
    res.status(500).json({ message: "Error removing item", error: err.message });
  }
};


module.exports = {
    addToCart,
    getCart,
    removeFromCart
}