const validator=require("validator")
const validateSignUpData=(req)=>{
const {firstName,lastName,emailId,password}=req.body
if(!firstName||!lastName){
    throw new Error("Name Field is Empty")
}
else if(!validator.isEmail(emailId)){
throw new Error("Not a valid Email Id")
}
else if(!validator.isStrongPassword(password)){
    throw new Error("Enter Strong Password")
}
}
module.exports={validateSignUpData}