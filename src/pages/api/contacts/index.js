import { connectMongoose } from "@/utils/mongooseUtils";
import Contact from "../../../../models/Contact";


export default async function handler(req , res) {
  await connectMongoose()
  const { search, gender } = req.query;
  const {token} = req.cookies

// GET method
if (req.method === "GET") {
  try{
    let query = {};

    if (search && gender) {
      query = {        
          $or: [{ "firstName": {$regex : search , $options : 'i'} }, { "lastName": {$regex : search , $options : 'i'} }],
          "gender": {$regex : gender , $options : 'i'}        
      };
    } else if (search) {
      query = { $or: [{ "firstName": {$regex : search , $options : 'i'} }, 
        { "lastName": {$regex : search , $options : 'i'} }] };
        
      const contacts = await Contact.find(query)
      return res.status(200).json(contacts);

    } else if (gender) {
      query = { "gender": gender };
      const contacts = await Contact.find(query)
      return res.status(200).json(contacts);
    }

    // برگرداندن همه مخاطب ها 
    const contacts = await Contact.find({} , "-__v").populate("userId" , "-__v -password")
    return res.status(200).json(contacts);
    

  // GET Error
  }catch(e){
    return res.status(500).json({ message: "An error occurred while fetching contacts." });
  }

  // POST method  
  }else if(req.method === "POST"){ 

  const {firstName , lastName , age , gender , phoneNumber , userId} = req.body  
  if(firstName && lastName && age && gender && phoneNumber && userId){
    try{      
      const contacts = await Contact.create({...req.body})
      res.status(201).json({message : "contact added successfully"})

  // POST Error   
    }catch(error){
      if(error.name === "ValidationError"){
        return res.status(400).json({message : "invalid request"})        
      }      
      return res.status(500).json({ message: "An error occurred while creating the contact." });
    }   
  }else{
    return res.status(400).json({message : "invalid request"})
  }
  }else{
   res.status(400).json({message : "invalid request"})
  }
}
