import styles from "@/styles/loginPage.module.css";
import { loginValidation } from "@/utils/loginValidation";
import Link from "next/link";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { auth } from "@/utils/auth"
import { AuthContext } from "@/Context/AuthContext";
import { FiLogIn } from "react-icons/fi";
import { RiLoginBoxLine } from "react-icons/ri";
import { FaSpinner } from "react-icons/fa";


export default function LoginPage({setAlertMessage}){
    const [loading , setLoading] = useState(false)
    const {isAuth , setIsAuth} = useContext(AuthContext)
    const router = useRouter()
    const [formInfo , setFormInfo] = useState({
        emailOrNumber : "" ,
        password : ""       
    })
    // حالت اکتیواینپوت ها
    const [isActive , setIsActive] = useState({
        emailOrNumber : false ,
        password : false       
    })
    const [errorMessage , setErrorMessage] = useState("")
    const [isSubmit , setIsSubmit] = useState(false)

    useEffect(()=>{
        // مدیریت ارور
        const errorHandler = () =>{
            if(loginValidation(formInfo).error){
                setErrorMessage(loginValidation(formInfo).message)    //             
            }else{
                setErrorMessage("")            
            }
        }
        errorHandler()
    },[formInfo])

        const changeHandler = (e)=>{
        const {name , value} = e.target
        setFormInfo((prev)=> ({...prev , [name] : value}))        
        if(isActive[name]){
            setIsActive((prev)=> ({...prev , [name] : false}))
        }
        if(isSubmit){
            setIsSubmit(false)
        }
    } 

    // ورور
    const loginHandler = async ()=>{
        setIsSubmit(true)
        setIsActive({
        emailOrNumber : true ,
        password : true       
    })
        if(!loginValidation(formInfo).error){
            setLoading(true)
            try{
                const res = await fetch("http://localhost:3000/api/auth/login" , {
                    method : "POST" , 
                    body : JSON.stringify(formInfo),
                    headers : {"Content-Type" : "application/json"}                
                }) 
                if(res.status === 200){
                    setIsSubmit(false)
                    setFormInfo({
                        emailOrNumber : "" ,
                        password : ""       
                    })
                    setIsAuth(true)
                    setAlertMessage("Login successfully")
                    setLoading(false)
                    router.push("/dashbord")
                }else{
                    setErrorMessage("user not found.")
                    setLoading(false)                    
                }              
            }catch(error){
                setAlertMessage("error connection")
            }
        }
    }


    return (
        <>
        <div className="container-1 mt-20">
            <RiLoginBoxLine size={"100px"} color="#bfbfbf" className="mx-auto"/>
            <div className={styles.formCard}>
                <div className={styles.inpContainer}>                    
                    <input 
                    onChange={changeHandler}
                    onKeyDown={(e)=> e.key === "Enter" && loginHandler()}
                    className={(isSubmit && errorMessage) ? styles.errorInp : ""}
                    value={formInfo.emailOrNumber}
                    type="text" 
                    name="emailOrNumber" 
                    id="emailOrNumber" 
                    placeholder="email or phone number"/>
                </div>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    onKeyDown={(e)=> e.key === "Enter" && loginHandler()}
                    className={(isSubmit && errorMessage) ? styles.errorInp : ""}
                    value={formInfo.password}
                    type="password" 
                    name="password" 
                    id="password" 
                    placeholder="Password"/>
                    {(isSubmit && errorMessage) && 
                    <p className={`mt-3 ${styles.errorMessage}`}>* {errorMessage}</p>}
                </div>                               

                <button onClick={loginHandler}>
                    {loading ? 
                    <FaSpinner size={"20px"} className="mx-auto"/> : 
                    <span>LOGIN</span>
                    }
                </button>
                <p><span>Dont have an account ?</span> <Link href={"/register"}>Create Accont</Link></p>                
            </div>
        </div>
        </>
    )
}


export async function getServerSideProps(context) {

    const tokenPayload = auth(context)
    
       if(tokenPayload){
        return {
            redirect : {destination : "/dashbord"}
        }
       }


    return {
        props : {}
    }
    
}