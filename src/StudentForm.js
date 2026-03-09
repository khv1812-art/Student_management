import React, { useState } from "react";
import { Link } from "react-router-dom";

function StudentForm(){

const [student,setStudent] = useState({
name:"",
regno:"",
dept:"",
year:"",
email:"",
phone:""
})

const handleChange = (e)=>{
setStudent({...student,[e.target.name]:e.target.value})
}

const submit = (e)=>{
e.preventDefault()
alert("Student Data Submitted")
}

return(

<div className="form-page">

<header className="header">

<h1>Student Management System</h1>

<nav>

<Link to="/">Dashboard</Link>
<Link to="/addstudent">Add Student</Link>

</nav>

</header>

<div className="form-container">

<h2>Add Student Details</h2>

<form onSubmit={submit}>

<input
name="name"
placeholder="Student Name"
value={student.name}
onChange={handleChange}
/>

<input
name="regno"
placeholder="Register Number"
value={student.regno}
onChange={handleChange}
/>

<input
name="dept"
placeholder="Department"
/>

<input
name="year"
placeholder="Year"
/>

<input
name="email"
placeholder="Email"
/>

<input
name="phone"
placeholder="Phone"
/>

<button>Add Student</button>

</form>

</div>

</div>

)

}

export default StudentForm;