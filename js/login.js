// ============================
// LOGIN
// ============================

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

let user=JSON.parse(localStorage.getItem("user"));

if(user==null){

alert("Please Register First");

return;

}

if(email===user.email && password===user.password){

alert("Login Successful");

window.location.href="index.html";

}else{

alert("Invalid Email or Password");

}

});

}

// ============================
// REGISTER
// ============================

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

let inputs=registerForm.querySelectorAll("input");

let user={

name:inputs[0].value,

email:inputs[1].value,

mobile:inputs[2].value,

password:inputs[3].value

};

localStorage.setItem("user",JSON.stringify(user));

alert("Registration Successful");

window.location.href="login.html";

});

}