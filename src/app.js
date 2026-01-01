const express = require("express");
const app = express();
const { validateSignUpData } = require("./utils/validate.js");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/database.js");
const UserModel = require("./model/user.js");
const jwt = require("jsonwebtoken");
const user = require("./model/user.js");
const {AuthenticationUser}=require("./AdminModule/Auth.js")
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, emailId, password } = req.body;

    //password Encryption
    const PasswordHashed = await bcrypt.hash(password, 10);
    const user = new UserModel({
      firstName,
      lastName,
      emailId,
      password: PasswordHashed,
    });

    await user.save();
    res.send("successfully saved");
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
});
app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid credentials");
    }
    const user = await UserModel.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("EmailId is not available please sign up");
    }
    const isPassword = bcrypt.compare(password, user.password);
    if (isPassword) {
      const token = await jwt.sign({ _id: user._id }, "DevTinder@reshma");
      console.log(token);
      res.cookie("token", token);
      res.send("successfully logged In");
    } else {
      throw new Error("Failed");
    }
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
});
app.get("/profile",AuthenticationUser, async (req, res) => {

  const user = req.user;
  console.log(user)
  res.send(user);
});
app.post("/sendConnectionRequest",AuthenticationUser,async(req,res)=>{
  res.send(req.user.firstName+"send connection request")
})
connectDB()
  .then(() => {
    console.log("connected successfully");
    app.listen(3000, () => {
      console.log("working");
    });
  })
  .catch((err) => {
    console.log("not connected");
  });
