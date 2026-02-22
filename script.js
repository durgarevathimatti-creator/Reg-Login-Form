function reg(e){
    e.preventDefault();
    let allForms=document.forms;
    let myForm=allForms.regForm;
    let nameElem=myForm.name;
    let numberElem=myForm.number;
    let emailElem=myForm.email;
    let passwordElem=myForm.password;
    let confirmPasswordElem=myForm.confirmPassword;


    let name=nameElem.value;
    let number=numberElem.value;
    let email=emailElem.value;
    let password=passwordElem.value;
    let confirmPassword=confirmPasswordElem.value;


    //validations
    if(name==""||number==""||email==""||password==""||confirmPassword==""){
        alert("please fill all the details");
        return;
    }


    if(password!=confirmPassword){
        alert("password not matching");
        return;
    }




    alert("reg success!!!");
    console.log(name,number,email,password,confirmPassword);


    nameElem.value="";
    numberElem.value="";
    emailElem.value="";
    passwordElem.value="";
    confirmPasswordElem.value="";
}
function login(e){
    e.preventDefault();
    let allForms=document.forms;
    let logForm=allForms.loginForm;
    
    let emailElem=logForm.email;
    let passElem=logForm.password;

   
    let email=emailElem.value;
    let password=passElem.value;
    alert("login success!!!");
    console.log(email,password);
    emailElem.value="";
    passElem.value="";
    
}
