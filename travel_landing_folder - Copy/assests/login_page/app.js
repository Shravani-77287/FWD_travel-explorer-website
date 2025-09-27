let a= document.getElementById('login-btn')
let b= document.getElementById('register-btn')
let x= document.getElementById('login')
let y= document.getElementById('register')

function login(){
    x.style.left="4px"
    y.style.right = "-520px";
    let button=document.getElementById('login-btn');
    if(button.innerHTML==="Sign In"){
        button.innerHTML="LogOut";
    }else{
        button.innerHTML="Sign In";
    }
}


function register(){
    x.style.left="-510px"
    y.style.right = "5px";
    let button1=document.getElementById('Register-btn');
    if(button1.innerHTML==="Sign Up"){
        button1.innerHTML="Sign Out";
    }else{
        button1.innerHTML="Sign Up";
    }
}