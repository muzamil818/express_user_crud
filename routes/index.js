var express = require('express');
var router = express.Router();
const userModel = require("./users");


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});
router.get('/remove', function(req, res, next) {
  res.render('remove');
});

router.post("/submit",  async function(req, res){
  try{
  const {username, email} = req.body;
  const newUser = new userModel({username, email})

  await newUser.save()

  res.send("done")
}catch(err){
  console.error(err);
  
}
})


router.post("/remove", async function(req, res){
  try {
      const {username} = req.body
   const deletedUser =  await userModel.findOneAndDelete({username});
   if (!deletedUser) {
      res.send("user not found in database")
   }
  res.send("user deleted");
  
} catch (error) {
  console.error(error);

    
  }

  

})

module.exports = router;
