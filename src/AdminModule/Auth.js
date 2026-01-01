const jwt = require("jsonwebtoken");
const UserModel=require("../model/user")
const AuthenticationUser = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    const decodedObj = await jwt.verify(token, "DevTinder@reshma");
    const { _id } = decodedObj;
    const user = await UserModel.findById(_id);
    console.log(user)
    if (!user) {
      throw new Error("user not found");
    }
    req.user=user;
    next();
  } catch (err) {
    res.status(400).send(err)
  }
};
module.exports = { AuthenticationUser };
