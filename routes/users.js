var express = require('express');
var router = express.Router();
const bcrypt = require('bcrypt');
var User = require('../models/user');
var nodemailer = require('nodemailer');
const { text } = require('stream/consumers');
const jwt = require('jsonwebtoken');


/* GET users listing. */
router.get('/allusers', (req, res) => {
  User.find({})
    .then((data) => res.send(data))
    .catch((err) => res.send(err))

});

router.post("/registration", (req, res) => {
  var newuser = new User();
  User.findOne({ username: req.body.username })
    .then(async (data) => {
      if (data) {
        res.send({ status: "user already exist " })
      }
      else {
        newuser.username = req.body.username;
        newuser.password = await bcrypt.hash(req.body.password, 10);
        newuser.email = req.body.email;
        newuser.phone = req.body.phone
        newuser.role = req.body.role
        var transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: "bantuyashwanth4@gmail.com",
            pass: "nhin ufdv pcbb wrvh"
          }
        })
        var mailoptions = {
          from: "bantuyashwanth4@gmail.com",
          to: `${req.body.email}`,
          subject: "registration successful with AMAZONE",
          text: `hey ${req.body.username} you had placed in amazone & your password is 8919004`
        }
        transporter.sendMail(mailoptions, function (err, info) {
          if (err) {
            console.log(err)
          } else {
            console.log("email sent" + info)
          }
        })

        newuser.save()
          .then((data) => res.send({ status: "user register successful" }))
          .catch((err) => res.send({ status: "error in registration" }))
      }
    })
})


router.post("/login", (req, res) => {
  User.findOne({ username: req.body.username })
    .then(async (data) => {
      if (data) {
        if (await bcrypt.compare(req.body.password, data.password)) {
          const token =jwt.sign({ id: data._id }, process.env.secret, { expiresIn: '1h' });

          if (data.role == "user")
            res.send({ status: "login success", role: "user", id: data._id, token: token })
          else {
            res.send({status: "login success",role: "admin",id: data._id,token: token});
          }
        }
        else {
          res.send({ status: "username or password incorrect" });
        }
      } 
      else {
        res.send({ status: "user not found" });
      }
    });
});

module.exports = router;