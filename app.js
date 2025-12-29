require("./db")
const express = require ("express");
const app = express();
const cors = require("cors")
const User = require("./model/UserModel");
const jwt = require("jsonwebtoken");
const Enquiry = require("./model/EnquiryModel")
const Report = require("./model/ReportModel")
const Service = require("./model/ServiceModel")
app.use(cors())
app.use(express.json())
const auth = require("./auth");

/*SignUp*/
app.post("/signup", async (req, res) => {
  const { email, password, confirmpassword } = req.body;
  let exist = await User.findOne({ email: email });
  //Already exists
  if (exist) {
    return res.status(400).json({ Message: "Email Already Exist" });
  }
  //Password confirmation
  if (password !== confirmpassword) {
    return res
      .status(400)
      .json({ Message: "Password and Confirm Password doesn't Match" });
  }
  const signup = new User(req.body);
  const result = await signup.save();
  res.json({ Message: "Signup Successfull", result: result });
});

/*Login*/

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const exists = await User.findOne({ email: email });
  if (!exists) {
    return res.status(400).json({ Message: "Email doesn't Exist" });
  }
  //Password Match

  if (exists.password !== password) {
    return res.status(400).json({ Message: "Password doesn't Exist" });
  }
    /* res.json({ Message :"Login Successfull"}) */

  //PayLoad

  const payload = {
    user: {
      id: exists._id,
    },
  };
  //JWT Creation
  const token = jwt.sign(payload, "jsonSecret", { expiresIn: "1h" });
  res.json({ Message: "Login Successfull", token: token });
});

app.get("/dashboard" , auth , async (req,res) => {
  const exists = await User.findOne({_id: req.user.id})
  if (!exists) {
    return res.status(400).json({ Message: "You are Not Authorized" })
  }
  else{
    res.json(exists)
  }
  
}) 




/*ENQUIRIES*/

app.post("/Enquiries", async(req, res) => {
  const enquiry = new Enquiry(req.body);
  const result = await enquiry.save();
  res.send(result);
});
app.get("/Enquiries", async (req, res) => {
  const enquiries = await Enquiry.find();
  if (enquiries.length > 0) {
    res.send(enquiries);
  } else {
    res.send("No Enquiries Found");
  }
});

app.get("/Enquiries/:_id", async (req, res) => {
  const _id = req.params._id;
  const enquiry = await Enquiry.findOne({ _id: _id });
  res.send(enquiry);
});

app.put("/Enquiries/:_id", async (req, res) => {
  const _id = req.params._id;
  const enquiry = await Enquiry.updateOne({ _id: _id }, { $set: req.body });
  res.send(enquiry);
});

app.delete("/Enquiries/:_id", async (req, res) => {
  const _id = req.params._id;
  const enquiry = await Enquiry.deleteOne({ _id: _id });
  res.send(enquiry);
})

/*REPORTS*/

app.post("/Reports", async(req, res) => {
  const report = new Report(req.body);
  const result = await report.save();
  res.send(result);
});
app.get("/Reports", async (req, res) => {
  const reports = await Report.find();
  if (reports.length > 0) {
    res.send(reports);
  } else {
    res.send("No Reports Found");
  }
});

app.get("/Reports/:_id", async (req, res) => {
  const _id = req.params._id;
  const report = await Report.findOne({ _id: _id });
  res.send(report);
});

app.put("/Reports/:_id", async (req, res) => {
  const _id = req.params._id;
  const report = await Report.updateOne({ _id: _id }, { $set: req.body });
  res.send(report);
});

app.delete("/Reports/:_id", async (req, res) => {
  const _id = req.params._id;
  const report = await Report.deleteOne({ _id: _id });
  res.send(report);
})

/*SERVICE*/

app.post("/services", async(req, res) => {
  const service = new Service(req.body);
  const result = await service.save();
  res.send(result);
});
app.get("/services", async (req, res) => {
  const services = await Service.find();
  if (services.length > 0) {
    res.send(services);
  } else {
    res.send("No Services Found");
  }
});

app.get("/services/:_id", async (req, res) => {
  const _id = req.params._id;
  const service = await Service.findOne({ _id: _id });
  res.send(service);
});

app.put("/services/:_id", async (req, res) => {
  const _id = req.params._id;
  const service = await Service.updateOne({ _id: _id }, { $set: req.body });
  res.send(service);
});

app.delete("/services/:_id", async (req, res) => {
  const _id = req.params._id;
  const service = await Service.deleteOne({ _id: _id });
  res.send(service);
})


app.listen(9000,()=>console.log('API STARTED'))

