import React from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {
    const navigate = useNavigate()
    const handleClick = () => {
        navigate("/studentList")
    }
    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100vh", flexDirection: "column" }}>
            <h1 style={{ color: "green", }}>WELCOME TO STUDENTS MANAGEMENT SYSTEM</h1>
            <button onClick={handleClick}>Move to students list table</button>
        </div>
    )
}
export default Home