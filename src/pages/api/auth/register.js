import { connectMongoose } from "@/utils/mongooseUtils";
import User from "../../../../models/User";
import { registerValidation } from "@/utils/registerValidation";
import bcrypt from "bcrypt";


export default async function handler(req , res){   
    await connectMongoose()
    
    if(req.method === "POST"){
        const {userName , password , email , phoneNumber} = req.body
                

        if(userName && password && email && phoneNumber){
            // اعتبار سنجی 
            if(registerValidation(req.body).error){
                return res.status(400).json({message : "validation failed"})
            }else{
                try{
                    // برسی تکراری نبودن ایمیل 
                    const user = await User.findOne({$or : [{email} , {phoneNumber}]})
                    if(user){
                        return res.status(409).json({ message: "email or phone number already exists" });
                    }else{
                        // هش کردن پسورد
                       const hashedPassword = await bcrypt.hash(password, 10)
                       //   شمارش داکیومنت ها 
                       const countUsers = await User.countDocuments()
                       // ذخیره‌ی کاربر جدید                        
                       const register = await User.create({
                        userName,
                        email,
                        phoneNumber,
                        password: hashedPassword ,
                        role : countUsers > 0 ? "user" : "admin"
                        })

                       return res.status(200).json({message : "register successfully"})                   
                    }                
                }catch(error){
                   return res.status(400).json({message : error}) 
                }
            }          
             


        }else{                      
           return res.status(422).json({message : "Unprocessable Entity"})
        }

            
    }else{
        res.status(405).json({message : "Method Not Allowed"})
    }

}