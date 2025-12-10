const express = require("express");
const app = express();
// app.get(/.*fly$/, (req, res) => {
//   res.send("it works if b is present or not");
// });

// app.get("/hehe", (req, res) => res.send("hehe is here"));
// app.get("/user/:id/:uname/:pswd", (req, res) => {
//   console.log(req.params)
//   res.send({ firstName: "Reshma", LastName: "raj" });
// });
// app.post("/user", (req, res) => {
//   res.send("data posted successfully");
// });

// app.use("/hi", (req, res) => res.send("Hi Reshma"));
// app.use("/helloo", (req, res) => res.send("hellooo"));
// app.use((req, res) => res.send("listening"));

// app.use("/user", (req, res,next) => {
//   console.log("start working");
//   res.send("hello")
//   next()
// },
// (req,res)=>{res.send("second")}
// );
// app.use("/admin", (req, res, next) => {
//   const token = "aabbccdd";
//   const isvalid = token === "aabbccdd";
//   if (!isvalid) {
//     res.status(401).send("invalid");
//   } else {
//     next();
//   }
// });

// app.get("/admin/getdata", (req, res) => {
//   res.send("hello");
// });

// app.delete("/admin/delete", (req, res) => {
//   res.send("data deleted");
// });
// app.listen(3000, () => {
//   console.log("working");
// });
// const {Authentication,AuthenticationUser}=require("./AdminModule/Auth")

// app.use("/admin",Authentication);
// app.use("/user",AuthenticationUser);
// app.get("/admin/getdata", (req, res) => {
//   res.send("hello");
// });

// app.delete("/admin/delete", (req, res) => {
//   res.send("data deleted");
// });
// app.get("/user",(req,res)=>{
//   res.send("user data")
// })
// app.get("/user/data",(req,res)=>{
//   res.send("user data data data data")
// })
const cors = require("cors");
const connectDB = require("./config/database.js");
const UserModel = require("./model/user.js");
app.use(express.json());
app.use(cors());
app.post("/signup", async (req, res) => {
  const user = new UserModel(req.body);
  try {
    await user.save();
    res.send("successfully saved");
  } catch (err) {
    res.status(400).send(err);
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

app.patch("/user", async (req, res) => {
  const email = req.body.emailId;
  const data = req.body;
  try {
    const users = await UserModel.findOneAndUpdate({email}, data,{returnDocument:'before'});
    console.log(users)
    res.send("updated successfully");
  } catch (err) {
    res.status(400).send("couldnt update");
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
