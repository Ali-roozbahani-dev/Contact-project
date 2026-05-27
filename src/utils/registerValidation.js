export function registerValidation(form){
    const {userName , password , email , phoneNumber} = form
    const errors = {} 

    // برسی نام کاربری
    if(userName.trim().length === 0){
        errors.userName = "Please enter your username."
    }else if(userName.trim().length < 3){
        errors.userName = "username must be more than 3 character."
    }else if(userName.trim().length > 15){
        errors.userName = "username must be less than 15 character."
    }

    // برسی پسورد
    if(password.trim().length === 0){
        errors.password = "Please enter your password."
    }
    else if(password.trim().length < 6 || password.trim().length > 15){
        errors.password = "password must be more than 3 and less than 15 character."        
    }

    // برسی ایمیل
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(email.trim().length === 0){
        errors.email = "Please enter your email."
    }
    else if(!email.trim().match(emailRegex)){
        errors.email = "invalid email."        
    }

    // برسی شماره همراه 
    const phoneNumberRegex = /^09\d{9}$/
    if(phoneNumber.trim().length === 0){
        errors.phoneNumber = "Please enter your phone Number."
    }
    else if(!phoneNumber.trim().match(phoneNumberRegex)){
        errors.phoneNumber = "invalid phone number."        
    }

     // خروجی
    return Object.keys(errors).length === 0
        ? { error: false }
        : { error: true, errors };

}
