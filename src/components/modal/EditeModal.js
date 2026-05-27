import styles from "@/styles/editeModal.module.css"
import { useEffect, useState } from "react"
import { contactValidations } from "@/utils/contactValidations"
import { LuCircleX } from "react-icons/lu";
import { FaSpinner } from "react-icons/fa6";





export default function EditeModal({setShowEdite , editeId , setAlertMessage , liveContacts , setLiveContacts}){
    const [loading , setLoading] = useState(false)
    const contact = liveContacts.find((con)=> con._id === editeId)
    const [editeInfo , setediteInfo] = useState(contact)
    const [inpsError , setInpsError] = useState({})
    const [isSubmit , setIsSubmit] = useState(false)
    // حالت اکتیواینپوت ها
    const [isActive , setIsActive] = useState({
        firstName : false,
        lastName : false,
        age : false,        
        phoneNumber : false        
    })
    

    useEffect(()=>{
        // مدیریت ارور
        const errorHandler = () =>{
            if(contactValidations(editeInfo).error){
                setInpsError(contactValidations(editeInfo).errors)
            }else{
                setInpsError({})            
            }
        }
        errorHandler()
    },[editeInfo])

    useEffect(()=>{
        document.body.style.overflow = "hidden"

        return ()=> document.body.style.overflow = "auto"
    },[])  

    const changeHandler = (e)=>{
        const {name , value} = e.target
        setediteInfo((prev)=> ({...prev , [name] : value})) 
        if(isActive[name]){
            setIsActive((prev)=> ({...prev , [name] : false}))
        }             
    } 

    const handleSubmit = (e) => {
        e.preventDefault(); 
        editHandler();     
    };

    const editHandler = async ()=>{
        setIsSubmit(true)
        setIsActive({
            firstName : true,
            lastName : true,
            age : true,        
            phoneNumber : true        
        })
        if(!contactValidations(editeInfo).error){                                    
            setLoading(true)
            try{
                const res = await fetch(`http://localhost:3000/api/contacts/${contact._id}` , {
                    method : "PUT" ,
                    body : JSON.stringify(editeInfo) ,
                    headers : {
                        "Content-type" : "application/json"
                    }
                    })
                if(res.status === 200){
                    const updatedContacts = liveContacts.map((con)=>{
                        if(con._id === contact._id){
                            return {_id : con._id , ...editeInfo}
                        }else{
                            return con
                        }
                    }      
                    )
                    setLiveContacts(updatedContacts)
                    setAlertMessage("contact edited successfully")
                    setLoading(false)   
                }else{
                    setAlertMessage("failed to edite contact")
                }    
    
            }catch(e){
                setAlertMessage("failed to edited contact")
            }
        }
    }



return (
<>
    <div onClick={() => setShowEdite(false)} className={styles.modalContainer}>
    <div className={styles.modalClose}>
        <button onClick={() => setShowEdite(false)}><LuCircleX /></button>
    </div>

    {contact && (
        <form className={styles.formCard} onSubmit={handleSubmit} onClick={(e)=> e.stopPropagation()}>
            <div className={styles.inpContainer}>
                <input 
                onChange={changeHandler}
                className={(isSubmit && isActive.firstName &&  inpsError.firstName) ? styles.errorInp : ""} 
                type="text" 
                value={editeInfo.firstName} 
                name="firstName" 
                id="firstName" 
                placeholder="First Name"/>
                {(isSubmit && isActive.firstName &&  inpsError.firstName) && 
                <p className={styles.errorMessage}>{inpsError.firstName}</p>}
            </div>
            <div className={styles.inpContainer}>
                <input 
                onChange={changeHandler}
                className={(isSubmit && isActive.lastName &&  inpsError.lastName) ? styles.errorInp : ""} 
                type="text" 
                value={editeInfo.lastName} 
                name="lastName" 
                id="lastName" 
                placeholder="Last Name"/>
                {(isSubmit && isActive.lastName &&  inpsError.lastName) && 
                <p className={styles.errorMessage}>{inpsError.lastName}</p>}
            </div>
            <div className={styles.inpContainer}>
                <input 
                onChange={changeHandler}
                className={(isSubmit && isActive.age &&  inpsError.age) ? styles.errorInp : ""} 
                type="number" 
                value={editeInfo.age} 
                name="age" 
                id="age" 
                placeholder="Age"/>
                {(isSubmit && isActive.age &&  inpsError.age) && 
                <p className={styles.errorMessage}>{inpsError.age}</p>}
            </div>
            <div className={styles.inpContainer}>
                <select value={editeInfo.gender} onChange={changeHandler} name="gender" id="gender" className="focus:outline-0 cursor-pointer">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
            </div>
            <div className={styles.inpContainer}>
                <input 
                onChange={changeHandler}
                className={(isSubmit && isActive.phoneNumber &&  inpsError.phoneNumber) ? styles.errorInp : ""} 
                type="text" 
                value={editeInfo.phoneNumber} 
                name="phoneNumber" 
                id="phoneNumber" 
                placeholder="Phone Number"/>
                {(isSubmit && isActive.phoneNumber &&  inpsError.phoneNumber) && 
                <p className={styles.errorMessage}>{inpsError.phoneNumber}</p>}
            </div>

            <button  onClick={editHandler}>
                {loading ? 
                <FaSpinner size={"20px"} className="mx-auto"/> : 
                <span>APPLY</span>
                }
            </button>
        </form>
    )}
    </div>
</>
);

}