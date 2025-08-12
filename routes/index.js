var express = require('express');
var router = express.Router();

var products = require('../models/product');
router.get("/products",(req,res)=>{
  products.find()
  .then((data)=>res.send(data))
  .catch((err)=>console.log(err))
})

router.post("/addproducts",(req,res)=>{
  var myproducts = new products(req.body);
  myproducts.save()
  .then(()=>res.send({status:"product added successfully"}))
  .catch(()=>res.send({status:"something went wrong"}))
})

router.delete("/products/:id",(req,res)=>{
  var pid = req.params.id;
  products.findOneAndDelete(pid)
  .then((data)=>res.send({status:"product deleted successfully"}))
  .catch((err)=>res.send({status:"something went wrong"}))
})

router.patch("/products/:id",(req,res)=>{
  var pid = req.params.id;
  console.log(req.body)
  products.findOneAndUpdate({_id:pid},{pid,...req.body})
  .then(()=>res.send({status:"product was updated"}))
  .catch((err)=>{console.log(err);res.send({status:"something get wrong"})})
})

router.put("/products/:id",(req,res)=>{
  var pid = req.params.id;
  products.findOneAndReplace({_id:pid},{pid,...req.body})
  .then(()=>res.send({status:"product modified successfully"}))
  .catch((err)=>{console.log(err);res.send({status:"something went wrong"})})
})

router.post("/addmany",(req,res)=>{
  product.insertmany(req.body)
  .then(()=>res.send({status:"product added successfully"}))
  .catch(()=>res.send({status:"something went wrong"}))
})

router.get("/greaterthan",(req,res)=>{
  var price = req.query.price;
  console.log(price)
  .then((data)=>res.send({data}))
  .catch(()=>res.send({status:"something went wrong"}))
})


module.exports = router;
