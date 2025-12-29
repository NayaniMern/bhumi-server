const mongoose = require("mongoose");
const ServiceSchema = mongoose.Schema({
    name:String,
   shortDes: String,
    longDes : String,
    category : String,
    price : String,
    sampleReq : String,
    days : String,
    report : String,
    features : String,
    sampleIn : String,
    image : String,
   
    
})

module.exports = mongoose.model("services", ServiceSchema)