import styles from "@/styles/loginPage.module.css";
import { registerValidation } from "@/utils/registerValidation";
import { useEffect, useState } from "react";
import { auth } from "@/utils/auth"
import { useRouter } from "next/router";
import { FaSpinner, FaUserPlus } from "react-icons/fa";
import Link from "next/link";


export default function RegisterPage({setAlertMessage}){  
    const [loading , setLoading] = useState(false)  
    const router = useRouter()
    const [formInfo , setFormInfo] = useState({
        userName : "" ,
        password : "" ,
        email : "" ,
        phoneNumber : ""        
    })
    // حالت اکتیواینپوت ها
    const [isActive , setIsActive] = useState({
        userName : false ,
        password : false ,
        email : false ,
        phoneNumber : false         
    })
    const [errorMessage , setErrorMessage] = useState("")
    const [inpsError , setInpsError] = useState({})
    const [isSubmit , setIsSubmit] = useState(false)

    useEffect(()=>{
        // مدیریت ارور
        setErrorMessage("")
        const errorHandler = () =>{
            if(registerValidation(formInfo).error){
                setInpsError(registerValidation(formInfo).errors)    //             
            }else{
                setInpsError({})            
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
    } 

    // ثبت نام
    const registerHandler = async ()=>{
        setIsSubmit(true)
        setIsActive({
        userName : true ,
        password : true ,
        email : true ,
        phoneNumber : true         
        })
        if(!registerValidation(formInfo).error){
            setLoading(true)
            try{
                const res = await fetch("http://localhost:3000/api/auth/register" , {
                    method : "POST" , 
                    body : JSON.stringify(formInfo),
                    headers : {"Content-Type" : "application/json"}                
                })
                if(res.status === 200){                    
                    setIsSubmit(false)
                    setFormInfo({
                        userName : "" ,
                        password : "" ,
                        email : "" ,
                        phoneNumber : ""        
                    })
                    setAlertMessage("Registered Successfully")   
                    setLoading(false) 
                router.push("/login")    
                }else{
                    setErrorMessage("Email or Phone Number Already Exist .") 
                    setLoading(false)                   
                }
            }catch(error){
                setAlertMessage("Error Connection .")
            }
        }
    }


    return (
        <>
        <div className="container-1 mt-13">
            <FaUserPlus size={"100px"} color="#bfbfbf" className="mx-auto"/>
            <div className={styles.formCard}>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    value={formInfo.userName}
                    className={(isSubmit && isActive.userName && inpsError.userName) ? styles.errorInp : ""} 
                    type="text" 
                    name="userName" 
                    id="userName" 
                    placeholder="Username"/>
                    {(isSubmit && isActive.userName && inpsError.userName) && 
                    <p className={styles.errorMessage}>* {inpsError.userName}</p>}
                </div>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    value={formInfo.password}
                    className={(isSubmit && isActive.password && inpsError.password) ? styles.errorInp : ""} 
                    type="password" 
                    name="password" 
                    id="password" 
                    placeholder="Password"/>
                    {(isSubmit && isActive.password && inpsError.password) && 
                    <p className={styles.errorMessage}>* {inpsError.password}</p>}
                </div>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    value={formInfo.email}
                    className={(isSubmit && isActive.email && inpsError.email) || errorMessage ?
                    styles.errorInp : ""} 
                    type="email" 
                    name="email" 
                    id="email" 
                    placeholder="Email"/>
                    {(isSubmit && isActive.email && inpsError.email) && 
                    <p className={styles.errorMessage}>* {inpsError.email}</p>}
                </div>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    value={formInfo.phoneNumber}
                    className={(isSubmit && isActive.phoneNumber && inpsError.phoneNumber) || errorMessage ?
                    styles.errorInp : ""} 
                    type="text" 
                    name="phoneNumber" 
                    id="phoneNumber" 
                    placeholder="Phone Number"/>
                    {(isSubmit && isActive.phoneNumber && inpsError.phoneNumber) && 
                    <p className={styles.errorMessage}>* {inpsError.phoneNumber}</p>}

                    {errorMessage && <p className={`mt-3 ${styles.errorMessage}`}>* {errorMessage}</p>}
                </div>

                <button onClick={registerHandler}>
                    {loading ? 
                    <FaSpinner size={"20px"} className="mx-auto"/> : 
                    <span>REGISTER</span>
                    }
                </button>
                <p><span>Already have an account ?</span> <Link href={"/login"}>Login</Link></p>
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