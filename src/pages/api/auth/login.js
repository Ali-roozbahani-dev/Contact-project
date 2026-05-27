import { connectMongoose } from "@/utils/mongooseUtils";
import User from "../../../../models/User";
import { loginValidation } from "@/utils/loginValidation";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { serialize } from "cookie";


export default async function handler(req , res){   
    await connectMongoose()

    if(req.method === "POST"){
        const {emailOrNumber , password} = req.body

        if(emailOrNumber && password){
            if(!loginValidation(req.body).error){
                try{
                    // جستوجوی کاربر                
                    const user = await User.findOne(
                        {$or : [{email : emailOrNumber} , {phoneNumber : emailOrNumber}]}
                    )
                                       
                    if(user){
                        // چک کردن پسورد
                        const isValidPassword = await bcrypt.compare(password , user.password)
                        if(isValidPassword){
                            // register
                            const token = jwt.sign({emailOrNumber , userId : user._id} , process.env.JWT_SECRET , {
                                expiresIn : "60min"
                            })
                            // set cookie 
                            res.setHeader("Set-Cookie" , 
                                serialize("token" , token , {
                                    httpOnly : true ,
                                    path : "/",
                                    maxAge : 60 * 60 ,
                                    sameSite : "strict"
                                })
                            ) 
                            return res.status(200).json({message : "login successfully" , token})
                        }else{
                            return res.status(404).json({message : "user not found ."})                            
                        }
                    }else{                    
                        return res.status(404).json({message : "user not found ."})                   
                    }                
                }catch(error){
                    return res.status(400).json(error) 
                }

            }else{
                return res.status(422).json({message : "Unprocessable Entity"}) 
            }            

        }else{
           return res.status(422).json({message : "Unprocessable Entity"})           
        }

            
    }else{
        res.status(405).json({message : "Method Not Allowed"})
    }

}



