const mongoose = require("mongoose");
const validator = require("validator");
const { Schema } = mongoose;
const userSchema = new mongoose.Schema(
  {
    
    firstName: { type: String, maxLength: 14 },
    lastName: { type: String, maxLength: 8 },
    emailId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Email not valid");
        }
      },
    },
    password: {
      type: String,
      required: "true",
      validate(value){
        if(!validator.isStrongPassword(value)){
          throw new Error("Please Enter Strong Password")
        }
      }
    },
    age: { type: Number },
    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "other"].includes(value)) {
          throw new Error("gender not valid");
        }
      },
    },
    photoUrl: {
      type: String,
      validate(value) {
        const isURL=validator.isURL(value)
        const isBase64=value.startsWith(("data:image"))
        if (!isURL&&!isBase64) {
          throw new Error("photo url invalid");
        }
      },
    },
    About: {
      type: String,
      default: "Here some default entry takes place",
    },
    Skills: {
      type: [String],
    },
  },
  {
    timestamps: true,
  }
);
//const UserModel=mongoose.model("User",userSchema);
module.exports = mongoose.model("User", userSchema);
