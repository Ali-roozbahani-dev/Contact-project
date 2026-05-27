import styles from "@/styles/contactCard.module.css" 
import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { LuSquarePen , LuTrash2} from "react-icons/lu";


export default function ContactCard ({setShowEdite , setSourceContacts , setDeleteId , setShowDelete 
    , setEditeId , contact , sourceContacts}){

    const [like , setLike] = useState(contact.favorite)
    
    

    const editeBtn = ()=>{
        setShowEdite(true)    
        setEditeId(contact._id)    
    }

    const deleteBtn = ()=>{
        setShowDelete(true)
        setDeleteId(contact._id)            
    }
    
    const likeHandler = async ()=>{
        setLike(!like)
        try{
            const res = await fetch(`http://localhost:3000/api/contacts/${contact._id}` , {method : "PATCH" }) 
            if(res.status === 200){
                const updatedContacts = sourceContacts.map((con)=>{
                    if(con._id ===  contact._id){
                        return ({...con , favorite : !con.favorite})
                    }else{
                        return con
                    }
                })
                setSourceContacts(updatedContacts)
            }           
        }catch(error){
            setLike(!like)
        }
    }

    return (
        <div className={styles.contactCard}>
            <p>
                <span>First Name : </span>
                <span>{contact.firstName}</span>
            </p>
            <p>
                <span>Last Name : </span>
                <span>{contact.lastName}</span>
            </p>
            <p>
                <span>Age : </span>
                <span>{contact.age}</span>
            </p>
            <p>
                <span>Gender : </span>
                <span>{contact.gender}</span>
            </p>
            <p>
                <span>Phone Number : </span>
                <span>{contact.phoneNumber}</span>
            </p>  
            <div className={styles.btnsContainer}>
                <button onClick={editeBtn}><LuSquarePen /></button>
                <button onClick={deleteBtn}><LuTrash2 /></button>
                {like 
                ? <button onClick={likeHandler}><FaHeart fill="red"/></button>                
                : <button onClick={likeHandler}><FaRegHeart /></button> 
                }
            </div>          
        </div>
    )
}