var mongoose = require('mongoose');
var productSchema = new mongoose.Schema({
    username : String,
    productDescription : String,
    productPrice : String,
    productImage : String,
    productCategory : String

})

module.exports = mongoose.model('products',productSchema)