import { model , models , Schema } from "mongoose";

const userSchema = new Schema({
    userName : {
        type : String , 
        minLength : 3 , 
        maxLength : 15 ,
        trim : true ,        
        required : true
    } ,
    password : {
        type : String ,        
        trim : true ,
        required : true
    } ,
    email : {
        type : String ,
        trim : true ,
        match : /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ,
        required : true
    },
    phoneNumber : {
        type : String , 
        minLength : 11 ,
        trim : true ,
        match : /^09\d{9}$/ ,
        required : true 
    },
    role : {
        type : String ,
        enum : ["user" , "admin"]
    }
})

const User = models.User || model("User" , userSchema)

export default User