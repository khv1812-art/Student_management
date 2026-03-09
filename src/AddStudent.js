import React,{useState} from "react";
import {Link} from "react-router-dom";

function AddStudent(){

const [student,setStudent] = useState({
regno:"",
name:"",
dept:"",
year:"",
email:"",
phone:""
});

const handleChange = (e)=>{
setStudent({...student,[e.target.name]:e.target.value});
};

const submit = (e)=>{

e.preventDefault();

let students = JSON.parse(localStorage.getItem("students")) || [];

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

alert("Student Added");

setStudent({
regno:"",
name:"",
dept:"",
year:"",
email:"",
phone:""
});
};

return(

<div className="container">

<h2>Add Student</h2>

<form onSubmit={submit}>

<input name="regno" placeholder="Register Number" value={student.regno} onChange={handleChange}/>

<input name="name" placeholder="Student Name" value={student.name} onChange={handleChange}/>

<input name="dept" placeholder="Department" value={student.dept} onChange={handleChange}/>

<input name="year" placeholder="Year" value={student.year} onChange={handleChange}/>

<input name="email" placeholder="Email" value={student.email} onChange={handleChange}/>

<input name="phone" placeholder="Phone" value={student.phone} onChange={handleChange}/>

<button>Add Student</button>

</form>

<br/>

<Link to="/students">View Students</Link>

</div>

)

}

export default AddStudent;