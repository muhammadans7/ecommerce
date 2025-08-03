const mongoose = require("mongoose");
const express = require("express");
const Joi = require("joi");
Joi.objectId = require("joi-objectid")(Joi);

const config = require("config");

const user = require("./routes/login/users");
const verify = require("./routes/login/verifyOtp");
const login = require("./routes/admin/login");
const product = require('./routes/products');
const chains = require('./routes/collections/chains');
const rings = require('./routes/collections/rings');
const pendants = require('./routes/collections/pendants');
const clothing = require('./routes/collections/clothing');
const bracelets = require('./routes/collections/Bracelet/bracelets');
const braceletsEssential = require('./routes/collections/Bracelet/braceletsEssential');
const braceletsStoneBead = require('./routes/collections/Bracelet/braceletsStoneBead');

const app = express();
app.use(express.json());

app.use("/api/login", login);

app.use("/api/users", user);
app.use("/api/verify-otp", verify);

app.use('/api/products', product);

app.use('/api/collections/chains', chains);
app.use('/api/collections/rings', rings);
app.use('/api/collections/pendants', pendants);
app.use('/api/collections/clothing', clothing);
app.use('/api/collections/bracelets', bracelets);
app.use('/api/collections/bracelets - Essential', braceletsEssential);
app.use('/api/collecions/bracelets - StoneBeads', braceletsStoneBead);
// if (!(config.get('jwtwebtoken'))) {
//   console.error("jwt not defined");
//   process.exit(1);
// }
// if (!(config.get('EMAIL_USER')) && !(config.get('EMAIL_PASS'))) {

//     console.error('email or password not defined');
//     process.exit(1);
// }

mongoose
  .connect("mongodb://127.0.0.1:27017/ecommercess")
  .then(() => console.log("Connected successfully!"))
  .catch((err) => console.error("Connection failed:", err.message));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on port ${port}...`));
