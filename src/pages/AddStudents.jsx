import { Button, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { postStudent } from "../services/api";
import { useNavigate } from "react-router-dom";

const AddStudents = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        website: ""
    });
    const [text, setText] = useState("")
    const [redirect, setRedirect] = useState("")
    const handleChange = (field, value) => {
        setForm({ ...form, [field]: value })

    }
    const handleAddStudent = (e) => {
        e.preventDefault();
        postStudent(form)
            .then((response) => {
                setText("Student added successfully!");
                setTimeout(() => {
                    setText("")
                    setRedirect("Redirecting you to main page")
                    setForm({
                        name: "",
                        username: "",
                        email: "",
                        phone: "",
                        website: ""
                    });
                    setTimeout(() => {
                        setRedirect("")
                        navigate("/studentList")
                    }, 1000)
                }, 2000)

            })
            .catch((err) => console.log(err));
    }
    return (
        <div style={{
            textAlign: "center",
            width: "100%",
            marginTop: "30px"
        }}>
            <h1>Add Student</h1>
            <form style={{ width: "400px", margin: "25px auto" }} onSubmit={handleAddStudent}>
                <TextField label="Name" fullWidth
                    margin="normal" required value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
                <TextField label="Username" fullWidth
                    margin="normal" required value={form.username} onChange={(e) => handleChange("username", e.target.value)} />
                <TextField label="Email" fullWidth
                    margin="normal" required value={form.email} onChange={(e) => handleChange("email", e.target.value)} />
                <TextField label="Phone" fullWidth
                    margin="normal" required value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                <TextField label="Website" fullWidth
                    margin="normal" required value={form.website} onChange={(e) => handleChange("website", e.target.value)} />
                <button>Submit</button>
                <p color="green">{text && text}</p>
            </form>
            {redirect && <h4>{redirect}</h4>}
        </div>
    )
}
export default AddStudents