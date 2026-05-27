import Navbar from "@/components/Navbar";
import styles from "@/styles/loginPage.module.css";
import { auth } from "@/utils/auth";
import { contactValidations } from "@/utils/contactValidations"
import { useEffect, useState } from "react";
import { FaSpinner } from "react-icons/fa6";
import { LuUserRoundPlus } from "react-icons/lu";

export default function AddContactsPage({userId , setAlertMessage}){ 
    const [loading , setLoading] = useState(false)
    const [formInfo , setFormInfo] = useState({
        firstName : "",
        lastName : "",
        age : "",
        gender : "",
        phoneNumber : ""        
    })
   
    // حالت اکتیواینپوت ها
    const [isActive , setIsActive] = useState({
        firstName : false,
        lastName : false,
        age : false,
        gender : false,
        phoneNumber : false        
    })
    const [inpsError , setInpsError] = useState({})
    const [isSubmit , setIsSubmit] = useState(false)

    useEffect(()=>{
        // مدیریت ارور
        const errorHandler = () =>{
            if(contactValidations(formInfo).error){
                setInpsError(contactValidations(formInfo).errors)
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

    const handleSubmit = (e) => {
        e.preventDefault(); 
        addHandler();     
    };

    const addHandler = async ()=>{        
        setIsSubmit(true)
        setIsActive({
            firstName : true,
            lastName : true,
            age : true,
            gender : true,
            phoneNumber : true        
         })
        if(!contactValidations(formInfo).error){
            setLoading(true)
            setIsSubmit(false)
            try{
                const res = await fetch("http://localhost:3000/api/contacts" , {
                    method : "POST" ,
                    body : JSON.stringify({...formInfo , userId}) ,
                    headers : {
                        "Content-type" : "application/json"
                    }
                    })
                if(res.status === 201){
                    setFormInfo({
                        firstName : "",
                        lastName : "",
                        age : "",
                        gender : "",
                        phoneNumber : "" 
                    })                    
                    setAlertMessage("contact added successfully")
                    setLoading(false)   
                }else{
                    setAlertMessage("failed to added contact")
                }    
    
            }catch(e){
                setAlertMessage("failed to edited contact")
            }
        }
    }


    return (
        <>
        <Navbar setAlertMessage={setAlertMessage}/>
        <LuUserRoundPlus size={"100px"} color="#bfbfbf" className="mx-auto mt-5"/>
        <div className="container-1 mt-7">
            <form className={styles.formCard} onSubmit={handleSubmit}>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    className={(isSubmit && isActive.firstName && inpsError.firstName) ? styles.errorInp : ""} 
                    value={formInfo.firstName} 
                    type="text" name="firstName" 
                    id="firstName" 
                    placeholder="First Name"/>
                    {(isSubmit && isActive.firstName && inpsError.firstName) && 
                    <p className={styles.errorMessage}>* {inpsError.firstName}</p>}
                </div>

                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    className={(isSubmit && isActive.lastName && inpsError.lastName) ? styles.errorInp : ""} 
                    value={formInfo.lastName} 
                    type="text" name="lastName" 
                    id="lastName" 
                    placeholder="Last Name"/>
                    {(isSubmit && isActive.lastName && inpsError.lastName) && 
                    <p className={styles.errorMessage}>* {inpsError.lastName}</p>}
                </div>
                <div className={styles.inpContainer}>                    
                    <input 
                    onChange={changeHandler}
                    className={(isSubmit && isActive.age && inpsError.age) ? styles.errorInp : ""} 
                    value={formInfo.age} 
                    type="number" 
                    name="age" 
                    id="age" 
                    placeholder="Age"/>
                    {(isSubmit && isActive.age && inpsError.age) && 
                    <p className={styles.errorMessage}>* {inpsError.age}</p>}
                </div>
                <div className={styles.inpContainer}>
                    <select 
                    onChange={changeHandler}
                    className={`focus:outline-0 cursor-pointer ${(isSubmit && isActive.gender && inpsError.gender) ? styles.errorInp : ""}`} 
                    value={formInfo.gender} 
                    name="gender" 
                    id="gender">                     
                        <option value="">GENDER</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {(isSubmit && isActive.gender && inpsError.gender) && 
                    <p className={styles.errorMessage}>* {inpsError.gender}</p>}
                </div>
                <div className={styles.inpContainer}>
                    <input 
                    onChange={changeHandler}
                    className={(isSubmit && isActive.phoneNumber && inpsError.phoneNumber) ? styles.errorInp : ""} 
                    value={formInfo.phoneNumber} 
                    type="text" 
                    name="phoneNumber" 
                    id="phoneNumber" 
                    placeholder="Phone Number"/>
                    {(isSubmit && isActive.phoneNumber && inpsError.phoneNumber) && 
                    <p className={styles.errorMessage}>* {inpsError.phoneNumber}</p>}
                </div>

                <button type="submit" onClick={addHandler}>
                    {loading ? 
                    <FaSpinner size={"20px"} className="mx-auto"/> : 
                    <span>ADD</span>
                    }
                </button>
            </form>
        </div>        
        </>
    )
}


export async function getServerSideProps(context) {
    
    const tokenPayload =  auth(context)
    
    if(!tokenPayload){
    return {
        redirect : {destination : "/login"}
    }
    }    
    

    return {
        props : {userId : tokenPayload.userId}
    }
}




