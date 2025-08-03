const express = require('express');
const { Product, validate } = require('../models/product');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const slugify = require('slugify');
const router = express.Router();

// getting all the products

router.get('/collections', [auth, admin], async (req, res) => {
  
  try {
    
    const products = await Product.find().select('-attributes');
    res.json(products);
  }
  catch (ex) {
    
    res.status(500).json('error : failet to fetch products');
  }

});

// product by id

router.get('/:id', async (req, res) => {

  try {
    
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json('not found');
    res.json(product);
  }
  catch {
    res.status(500).json('internal server error');
  }
});

// add products
router.post('/', [auth, admin], async (req, res) => {

  try {
    
    const { error } = validate(req.body);
    if (error) return res.status(400).json(error.details[0].message);

    let product = await Product.findOne({ title: req.body.title });
    if (product) return res.status(400).json('product is already there');



    product = new Product({
      title: req.body.title,
      price: req.body.price,
      slug: slugify(req.body.title, { lower: true }),
      category: req.body.category,
      reviews: req.body.reviews,
      attributes: req.body.attributes,
      color: req.body.color,
      stock: req.body.stock,
      size: req.body.size,
      
    
    });
    
    if (req.body.stock > 0) product.isAvailable = true
    else product.isAvailable = false;
    
   

    await product.save();

    res.json(product);
  }

  catch (ex) {
    res.status(500).json('internal server error');
  }
  
});

// delete product

router.delete('/:id', [auth, admin], async (req, res) => {
  
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json('product not found');
    res.json(product);
  }

  catch (ex) {
    res.status(500).json('internal server error');
  }

});

// update a product

router.put('/:id', [auth, admin], async (req, res) => {

  try {
    
    const product = await Product.findByIdAndUpdate({ _id: req.params.id },
      {
        $set: {
          price: req.body.price,
          attributes: req.body.attributes
        }
      },
      { new: true }
  
    );
    await product.save();

    res.json(product);
  }

  catch (ex) {
    res.status(500).json('internal server error');
  }
  

});

module.exports = router;


// // filters
// router.get('/', async (req, res) => {


//   try {
    
//     const { category, isAvailable , minPrice , maxPrice} = req.query;

//     let filter = {};

//     if (category) filter.category = category;

//     if (isAvailable) filter.isAvailable = isAvailable === 'true';

//     if (minPrice || maxPrice) {

//       filter.price = {};

//       if (minPrice) filter.price.$gte = parseFloat(minPrice);
//       if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
//     }

    


//     // console.log(filter);
    

//     const product = await Product.find(filter);
//     res.send(product);
//   }

//   catch (ex) {
//     res.status(500).send('internal server error');
//   }
  

 
// });


// // GET /api/products?category=Chains&minPrice=500&maxPrice=1000&inStock=true&sort=price

// router.get('/products', async (req, res) => {
//   try {
//     const { category, minPrice, maxPrice, inStock, sort } = req.query;

//     // Build filter object dynamically
//     let filter = {};

//     if (category) filter.category = category;

//     if (inStock) {
//       filter.isAvailable = inStock === 'true';
//     }

//     if (minPrice || maxPrice) {
//       filter.price = {};
//       if (minPrice) filter.price.$gte = parseFloat(minPrice);
//       if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
//     }

//     // Sorting
//     let sortOption = {};
//     if (sort === 'price') sortOption.price = 1; // ascending
//     if (sort === '-price') sortOption.price = -1; // descending

//     const products = await Product.find(filter).sort(sortOption);
//     res.json(products);

//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch products' });
//   }
// });

// /api/products?category=Chains

// /api/products?inStock=true

// /api/products?minPrice=500&maxPrice=1500

// /api/products?sort=-price

