// // relationship

const { string } = require("joi");

// // using normalization  -> consistency



// // using embedded approach (denormaliztion)


// const mongoose = require('mongoose');
// const slugify = require('slugify');

// mongoose
//     .connect("mongodb://127.0.0.1:27017/playground")
//     .then(() => console.log("connected to mongodb..."))
//     .catch((ex) => console.log(ex.message));



// const productSchema = new mongoose.Schema({
//     title: String,
//     slug: String,
//     price: Number,

// });

// const Product = mongoose.model('product', productSchema);

// const Chain = mongoose.model('chain', new mongoose.Schema({

//     product: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref : 'Product'
//     },
//     color : String
    
// }));

// async function addChain(color, product) {
    
//     const chain = new Chain({
//         product,
//         color
//     });

//     await chain.save();

//     console.log(chain);
// }

// async function addProduct(title, slug, price) {
    
//     const product = new Product({
//         title,
//         slug,
//         price
//     });

//     await product.save();

//     console.log(product);
// }

// const title = "Snake 1.5mm Chain Silver";
// const slug = slugify(title, { lower: true });
// // addProduct(title, slug, 123);

// addChain("red", "68170ff63408e941a83d86db");


const str = '18';
console.log(str - 10);