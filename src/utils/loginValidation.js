export function loginValidation(form){
    const {emailOrNumber , password} = form
    const errors = {}     
    
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const phoneNumberRegex = /^09\d{9}$/

    // برسی ایمیل یا شماره همراه
    if(!emailOrNumber.trim() || !password.trim()){
        errors.message = "please fill up all the fields."
    }
    else if(!emailOrNumber.trim().match(emailRegex) && !emailOrNumber.trim().match(phoneNumberRegex)){
        errors.message = "email or phonenumber is not valid."        
    }    
    // برسی پسورد    
    else if(password.trim().length < 6 || password.trim().length > 15){
        errors.message = "user not found."        
    }

    
    return errors.message 
    ? {...errors , error : true} 
    : {error : false}

}