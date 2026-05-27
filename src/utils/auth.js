import { verify } from "jsonwebtoken"

export function auth(context){

    const {token} = context.req.cookies

    if(!token){
        return false
    }

    try{
        const tokenPayload = verify(token , process.env.JWT_SECRET)
        return tokenPayload
    }catch(error){
        return false        
    }
}