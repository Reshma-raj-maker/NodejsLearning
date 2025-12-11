const express = require("express");
const app = express();
const { validateSignUpData } = require("./utils/validate.js");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cors = require("cors");
const connectDB = require("./config/database.js");
const UserModel = require("./model/user.js");
app.use(express.json());
app.use(cors());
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
    if(!validator.isEmail(emailId)){
      throw new Error("Invalid credentials")
    }
    const user = await UserModel.findOne({ emailId: emailId });
    if(!user){
      throw new Error("EmailId is not available please sign up")
    }
    const isPassword=bcrypt.compare(password, user.password)
    if(isPassword){
      res.send("successfully logged In")
    }
    else{
      throw new Error("Failed")
    }
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
});
app.get("/user/:id", async (req, res) => {
  //const userEmail = req.query.emailId;
  try {
    const users = await UserModel.findById(req.params.id);
    res.send(users);
  } catch (err) {
    res.status(400).send("cannot find");
  }
});
app.get("/feed", async (req, res) => {
  try {
    const users = await UserModel.find({});
    res.send(users);
  } catch (err) {
    res.status(400).send("cannot find");
  }
});
app.delete("/user", async (req, res) => {
  const userId = req.body.userId;
  try {
    const users = await UserModel.findByIdAndDelete(userId);
    res.send("successfully deleted");
  } catch (err) {
    res.status(400).send("cannot find");
  }
});

app.patch("/user/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  try {
    const allowed = [
      "firstName",
      "lastName",
      "age",
      "about",
      "photoUrl",
      "Skills",
    ];
    const allowedEntry = Object.keys(data).every((k) => allowed.includes(k));
    if (!allowedEntry) {
      throw new Error("Update not allowed");
    }
    if (data.Skills.length > 10) {
      throw new Error("no entries allowed");
    }
    const users = await UserModel.findByIdAndUpdate(id, data, {
      returnDocument: "before",
      runValidators: true,
    });
    console.log(users);
    res.send("updated successfully");
  } catch (err) {
    res.status(400).send(err.message);
  }
});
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
