import ContactCard from "@/components/ContactCard"
import EditeModal from "@/components/modal/EditeModal"
import Navbar from "@/components/Navbar"
import Search from "@/components/Search"
import NotFoundSearch from "@/components/NotFoundSearch"
import { useEffect, useState } from "react"
import DeleteModal from "@/components/modal/DeleteModal"
import { redirect } from "next/dist/server/api-utils"
import { auth } from "@/utils/auth"
import Contact from "../../models/Contact"
import { connectMongoose } from "@/utils/mongooseUtils"
import NoContact from "@/components/NoContact"

export default function Home({contacts , setAlertMessage}) {
  const [sourceContacts , setSourceContacts] = useState(contacts)
  const [liveContacts , setLiveContacts] = useState(contacts)  
  const [showEdite , setShowEdite] = useState(false)
  const [showDelete , setShowDelete] = useState(false)
  const [editeId, setEditeId] = useState("")
  const [deleteId, setDeleteId] = useState("")  
  const [filterResult , setFilterResult] = useState(false)
  const [filterItem , setFilterItem] = useState({
        search : "" ,
        gender : ""
    })
    

  const searchHandler = ()=>{
    // در صورت خالی بودن فیلد ها تمام مخاطب ها رو برمیگردونه 
    if( !filterItem.search && !filterItem.gender){
        setFilterResult(false)        
    }else{
        if(filterItem.search && filterItem.gender){
            setFilterResult(
               liveContacts.filter((contact)=> {
                return ((contact.firstName.toLowerCase() === filterItem.search.toLowerCase() ||
                contact.lastName.toLowerCase() === filterItem.search.toLowerCase()) &&
                contact.gender === filterItem.gender)        
                } )
            )  
        }else if(filterItem.search){
            setFilterResult(
             liveContacts.filter((contact)=> {
                return (contact.firstName.toLowerCase() === filterItem.search.toLowerCase() ||
                        contact.lastName.toLowerCase() === filterItem.search.toLowerCase()
                        )        
                } )
            )
        }else if(filterItem.gender){
            setFilterResult(
               liveContacts.filter((contact)=>  contact.gender === filterItem.gender  )
            )
        }
    }  
  }  
  
  useEffect(()=>{
    if(filterResult) searchHandler()    
  },[liveContacts])
  

  return (
    <>
    <Navbar setAlertMessage={setAlertMessage}/>
        <div className="container-1 mt-5">
            <div className="flex-center max-w-250 mx-auto  flex-wrap">
                <Search 
                setFilterItem={setFilterItem}
                searchHandler={searchHandler}
                sourceContacts={sourceContacts}                
                setLiveContacts={setLiveContacts}
                />
                {liveContacts.length === 0 && <NoContact /> }
                <div className="w-full row">
                    {filterResult.length > 0 &&
                        filterResult.map((contact) => (
                            <ContactCard 
                            key={contact._id} 
                            setEditeId={setEditeId}
                            setDeleteId={setDeleteId}
                            setShowDelete={setShowDelete} 
                            contact={contact}
                            sourceContacts={sourceContacts} 
                            setShowEdite={setShowEdite}
                            setSourceContacts={setSourceContacts} 
                            />
                        ))                                                 
                    }
                    {!filterResult && 
                        liveContacts.map((contact) => (
                        <ContactCard 
                        key={contact._id}
                        setShowDelete={setShowDelete} 
                        setEditeId={setEditeId}
                        setDeleteId={setDeleteId} 
                        contact={contact}
                        sourceContacts={sourceContacts} 
                        setShowEdite={setShowEdite}
                        setSourceContacts={setSourceContacts} 
                        />
                    ))}
                    {(liveContacts.length != 0 && filterResult.length === 0) && <NotFoundSearch />}
                </div>

            </div>
        </div> 
        {showEdite && <EditeModal         
        liveContacts={liveContacts}  
        setLiveContacts={setLiveContacts}
        setAlertMessage={setAlertMessage} 
        editeId={editeId}         
        setShowEdite={setShowEdite}/>}        

        {showDelete && <DeleteModal        
        liveContacts={liveContacts}  
        setLiveContacts={setLiveContacts} 
        deleteId={deleteId} setAlertMessage={setAlertMessage} 
        setShowDelete={setShowDelete}/>}    
    </>
  )
}

export async function getServerSideProps(context) {

    
    const tokenPayload = auth(context)
    
    if(!tokenPayload){
        return {
            redirect : {destination : "/login"}
        }
    }
    const {userId} = tokenPayload
    
    await connectMongoose()
    const contacts = await Contact.find({userId} , "-__v")    
    

    return {
        props : {contacts : JSON.parse(JSON.stringify(contacts))}
    }
}





