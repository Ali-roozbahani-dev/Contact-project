import { serialize } from "cookie"


export default async function handler(req , res) {
    
    if(req.method != "GET"){
        return res.status(405).json({message : "Method Not Allowed"})
    }

    try{
        // delete cookie 
        res.setHeader("Set-Cookie" , 
            serialize("token" , "" , {
                httpOnly : true ,
                path : "/",
                maxAge : 0 ,
                sameSite : "strict"
            })
        ) 
        return res.status(200).json({message : "logout successfully"})
    }catch(error){
        res.status(500).json({message : "connection error"})        
    }
}