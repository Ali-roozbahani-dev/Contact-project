import mongoose, { model , models , Schema } from "mongoose";

const contactSchema = new Schema({
    firstName : {
        type : String , 
        minLength : 3 , 
        maxLength : 15 ,
        trim : true
    } ,
    lastName : {
        type : String ,
        minLength : 3 , 
        maxLength : 15 ,
        trim : true
    } ,
    age : {
        type : Number ,        
        min: 6,
        max: 110,
    } ,
    gender : {
        type : String ,
        enum: {
            values: ["male" , "female"],
            message: 'gender must be male or female'
        } 
    } ,
    phoneNumber : {
        type : String , 
        minLength : 11 ,
        trim : true ,
        match : /^09\d{9}$/ 
    } ,
    userId : {
        type : mongoose.Types.ObjectId ,
        ref : "User"
    } , 
    favorite : {
        type : Boolean ,
        default : false
    }
})

const Contact = models.Contact || model("Contact" , contactSchema)

export default Contact