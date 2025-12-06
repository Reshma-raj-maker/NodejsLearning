const Authentication=(req, res, next) => {
  const token = "aabbccdd";
  const isvalid = token === "aabbccdd";
  if (!isvalid) {
    res.status(401).send("invalid");
  } else {
    next();
  }
}

const AuthenticationUser=(req, res, next) => {
  const token = "user";
  const isvalid = token === "userd";
  if (!isvalid) {
    res.status(401).send("invalid");
  } else {
    next();
  }
}
module.exports={Authentication,AuthenticationUser}