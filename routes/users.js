const mongoose = require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/usersData");

const userSchema = mongoose.Schema({
  username: {
    type: String
  },
  email: {
    type: String
  }
})

module.exports = mongoose.model("User", userSchema);