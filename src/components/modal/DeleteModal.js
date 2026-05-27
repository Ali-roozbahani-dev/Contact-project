import { useEffect } from "react"
import styles from "@/styles/deleteModal.module.css"


export default function DeleteModal({setShowDelete , setAlertMessage , deleteId , liveContacts , setLiveContacts}){
    const contact = liveContacts.find((con)=> con._id === deleteId)


    useEffect(()=>{
        document.body.style.overflow = "hidden"

        return ()=> document.body.style.overflow = "auto"
    },[])

    const deleteHandler = async ()=>{
        try{
            const res = await fetch(`http://localhost:3000/api/contacts/${contact._id}` , {method : "DELETE"})            
            if(res.status === 200){
                const updatedContacts = liveContacts.filter((con)=> con._id != contact._id)
                setLiveContacts(updatedContacts)                
                setShowDelete(false)
                setAlertMessage("contact deleted successfully")
            }else{
                setAlertMessage("failed to delete contact")
            } 

        }catch(e){
             setAlertMessage("failed to delete contact")
        }
    }
    
 return(
    <div className={styles.modalContainer}>
        <div className={styles.modalCard}>
            <p>Are you sure to delete contact ?</p>
            <div className={styles.btnContainer}>
                <button className="bg-red-400" onClick={deleteHandler}>Yes</button>
                <button className="bg-blue-500" onClick={()=> setShowDelete(false)}>No</button>
            </div>
        </div>
    </div>
 )   
}