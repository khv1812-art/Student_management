import React from "react";
import {useNavigate} from "react-router-dom";

function Login(){

const navigate = useNavigate();

const login = (e)=>{
e.preventDefault();
navigate("/addstudent");
};

return(

<div>

<div className="banner">

<h1><span>STUDENT</span> INFORMATION SYSTEM</h1>

</div>

<div className="login-container">

<h2>SignIn To Your Account</h2>

<form onSubmit={login}>

<input type="text" placeholder="Register no or Empcode"/>

<select>
<option>Select User</option>
<option>Admin</option>
<option>Student</option>
</select>

<input type="password" placeholder="Password"/>

<button>SIGNIN</button>

</form>

<p className="forgot">Forgotten or Set password?</p>

</div>

</div>

)

}

export default Login;