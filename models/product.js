const mongoose = require('mongoose');
const Joi = require('joi');

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        min: 3,
        max: 1024
    },
    slug: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        enum: ['Clothing', 'Chains', 'Rings', 'Pendants', 'Bracelets' , 'Bracelets - Essential' , 'Bracelets - StoneBeads'],
        required: true
    },

    reviews: {
        type: Number
    },

    attributes: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    
    color: [String],

    stock: {
        type: Number,
        required : true
    },

    size: [String],
    
    isAvailable: {
        type: Boolean,
        required : true
    }

    // variants: [{

    //     color: [String],
    //     stock: {
    //         type: Number,
    //         required: true
    //     },
    //     size: [String]
    // }]
});

const Product = mongoose.model('products', productSchema);



function validateProduct(product) {

    const schema = Joi.object({
        title: Joi.string().min(3).max(1024).required(),
        price: Joi.number().required(),
        category: Joi.string()
            .valid("Clothing", "Chains", "Rings", "Pendants", "Bracelets")
            .required(),
        reviews: Joi.number().optional(),

        attributes: Joi.object()
            .pattern(
                Joi.string(),
                Joi.alternatives().try(Joi.string(), Joi.number(), Joi.boolean())
            )
            .optional(),
        color: Joi.array().optional(),
        stock: Joi.number().required(),
        size : Joi.array().required()

        // variants: Joi.array()
        //     .items(
        //         Joi.object({
        //             color: Joi.array().optional(),
        //             size: Joi.array().required(),
        //             stock: Joi.number().required(),
                
        //         })
        //     )
        //     .optional(),
    });

    return schema.validate(product);
}



exports.Product = Product;
exports.validate = validateProduct;

