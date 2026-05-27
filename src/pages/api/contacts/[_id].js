import { connectMongoose } from "@/utils/mongooseUtils"
import Contact from "../../../../models/Contact"
import { isValidObjectId } from "mongoose"


export default async function handler(req, res) {
const {_id} = req.query
await connectMongoose()

// ID validation
if(isValidObjectId(_id)){
  // GET method
  if(req.method === "GET"){
    try{
      const contact = await Contact.findById(_id)
      contact ? 
      res.json(contact) : 
      res.json({message : "contact not found"})
    }catch(e){
      res.status(500).json({error : e.message})
    }
    
  // DELETE method    
  }else if(req.method === "DELETE"){
      try{
        const contacts = await Contact.findByIdAndDelete(_id)
        contacts ? 
        res.status(200).json({message : "contact deleted successfully"}) : 
        res.status(404).json({message : "contact not found"})
  
      }catch(e){
        return res.status(500).json({error : e.message})
      }   
    
    // PUT method
    }else if(req.method === "PUT"){
      try{        
        const updatedContact = await Contact.findByIdAndUpdate(_id, req.body, { new: true , runValidators: true});
        
        updatedContact ?
        res.status(200).json(updatedContact) :
        res.status(404).json({ message: "Contact not found" })

      } catch(e){ 
        if(e.name === "ValidationError"){
          return res.status(400).json({message : "invalid request"})         
        }       
        return res.status(500).json({message : "An error occurred while updating the contact."});
      }
  } else if (req.method === "PATCH") {
      try {
        const contact = await Contact.findById(_id);
        if (!contact) {
          return res.status(404).json({ message: "Contact not found" });
        }

        contact.favorite = !contact.favorite;
        await contact.save();

        return res.status(200).json(contact);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }
  }
  else{
    return res.status(400).json({message : "invalid request"})
  }
}else{
   return res.status(400).json({message : "invalid id"})
}

}