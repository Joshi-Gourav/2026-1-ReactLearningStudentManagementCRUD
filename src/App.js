import React from "react";
import Home from "./pages/Home"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentsList from "./pages/StudenstList";
import AddStudents from "./pages/AddStudents"



const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/studentList" element={<StudentsList />} />
                <Route path="/addStudents" element={<AddStudents />} />
            </Routes>
        </BrowserRouter>

    )
}

export default App