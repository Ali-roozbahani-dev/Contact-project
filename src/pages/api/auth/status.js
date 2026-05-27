import { verify } from "jsonwebtoken"

export default async function handler(req , res) {
    
    if(req.method != "GET"){
        return res.status(405).json({message : "Method Not Allowed"})
    }

    const {token} = req.cookies

    if(!token){
        return res.status(401).json({message : "Unauthorized"})        
    }

    const isValidToken = verify(token , process.env.JWT_SECRET)
    if(isValidToken){
        res.status(200).json({message : "Authentication was successful."})        
    }else{
        res.status(401).json({message : "Unauthorized"})        
    }
}