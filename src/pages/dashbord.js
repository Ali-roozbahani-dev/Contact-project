import styles from "@/styles/dashbord.module.css"
import { auth } from "@/utils/auth"
import { connectMongoose } from "@/utils/mongooseUtils";
import User from "../../models/User";
import Navbar from "@/components/Navbar";

export default function DashbordPage({user , setAlertMessage}){
    const {userName , email , phoneNumber} = user 
       

    return(
        <>
        <Navbar setAlertMessage={setAlertMessage}/>
        <div className={styles.dashbordCard}>
            <h1>Hi <span className="font-bold">{userName}</span></h1>
            <div>Welcome To Dashbord .</div>
        </div>
        </>
    )
}


export async function getServerSideProps(context) {

   const tokenPayload = auth(context)
   let user = {}

   if(!tokenPayload){
    return {
        redirect : {destination : "/login"}
    }
   }

// جستوجوی کاربر در دیتا بیس   
try{
    await connectMongoose()
    const req = await User.findOne({
        $or : [{email : tokenPayload.emailOrNumber} , {phoneNumber : tokenPayload.emailOrNumber}]
    },{
        password : 0 , 
        __v : 0
    })  
    user = req  

}catch(e){
    return {
    redirect : {destination : "/login"}
}        
}
   


    return {
        props : {
            user : JSON.parse(JSON.stringify(user))        }
    }
    
}