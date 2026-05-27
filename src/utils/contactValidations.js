
export function contactValidations(form){
    const {firstName , lastName , age , gender , phoneNumber} = form
    const errors = {}

    // برسی نام
    if(firstName){
        if(firstName.trim().length < 3){
            errors.firstName = "Name must be no less than three characters."
        }
        if(firstName.trim().length > 15){
            errors.firstName = "Name must not be longer than fifteen characters."
        }
    }else{errors.firstName = "Please enter the name." }

    // برسی نام خانوادگی
    if(lastName){
        if(lastName.trim().length < 3){
            errors.lastName = "Last name must be no less than three characters."
        }
        if(lastName.trim().length > 15){
            errors.lastName = "Last name should not be longer than fifteen characters."
        }
    }else{errors.lastName = "Please enter last name." }

    // برسی سن
    if(age){
        if(age < 6 || age > 110){
            errors.age = "Age is invalid."
        } 
    }else{errors.age = "Please enter age."}
    
    // برسی جنسیت 
    if(gender){
        if(gender != "male" && gender != "female"){
            errors.gender = "Gender is invalid."        
        }
    }else{errors.gender = "Please specify gender." }

    // برسی شماره موبایل 
    if(phoneNumber){
        if(!phoneNumber.trim().match(/^09\d{9}$/)){
            errors.phoneNumber = "Mobile number is invalid."         
        }
    }else{ errors.phoneNumber = "Please enter mobile number."}

     // خروجی
    return Object.keys(errors).length === 0
        ? { error: false }
        : { error: true, errors };

}