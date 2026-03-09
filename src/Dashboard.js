import React from "react";
import { Link } from "react-router-dom";

function Dashboard(){

return(

<div className="dashboard">

<header className="header">

<h1>Student Management System</h1>

<nav>

<Link to="/">Dashboard</Link>
<Link to="/addstudent">Add Student</Link>
<a href="#">Profile</a>

</nav>

</header>

<div className="dashboard-content">

<h2>Student Dashboard</h2>

<p>Manage student records and details here.</p>

<div className="cards">

<div className="card">
<h3>Total Students</h3>
<p>120</p>
</div>

<div className="card">
<h3>Departments</h3>
<p>5</p>
</div>

<div className="card">
<h3>Active Users</h3>
<p>10</p>
</div>

</div>

</div>

</div>

)

}

export default Dashboard;