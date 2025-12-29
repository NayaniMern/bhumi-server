const mongoose = require("mongoose");
const ReportSchema = mongoose.Schema({
    name:String,
    mobile: String,
    date : String,
    sampleNumber : String,
    testType : String,
    crop : String,
    location : String,
    status : String,
    message : String,
    farmerID:String
    
})

module.exports = mongoose.model("reports", ReportSchema)