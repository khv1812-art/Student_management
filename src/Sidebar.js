import React from "react";
import {Link} from "react-router-dom";

function Sidebar(){

return(

<div className="sidebar">

<Link to="/">Dashboard</Link>
<Link to="/add">Add Student</Link>
<Link to="/students">Student List</Link>

</div>

)

}

export default Sidebar