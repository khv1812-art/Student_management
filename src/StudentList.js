import React,{useState,useEffect} from "react";

function StudentList(){

const [students,setStudents] = useState([]);

useEffect(()=>{

let data = JSON.parse(localStorage.getItem("students")) || [];

setStudents(data);

},[]);

return(

<div className="container">

<h2>Student List</h2>

<table>

<thead>

<tr>
<th>Reg No</th>
<th>Name</th>
<th>Dept</th>
<th>Year</th>
<th>Email</th>
<th>Phone</th>
</tr>

</thead>

<tbody>

{students.map((s,index)=>(

<tr key={index}>
<td>{s.regno}</td>
<td>{s.name}</td>
<td>{s.dept}</td>
<td>{s.year}</td>
<td>{s.email}</td>
<td>{s.phone}</td>
</tr>

))}

</tbody>

</table>

</div>

)

}

export default StudentList;