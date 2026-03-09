import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Login from "./Login";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/addstudent" element={<AddStudent/>}/>
<Route path="/students" element={<StudentList/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;