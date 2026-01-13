import React, { useState } from "react";
import StudentDetailsDialog from "./StudentDetailsDialog.jsx"
import { deleteStudent } from "../services/api.js"

const StudentTable = ({ students }) => {
    const [open, setOpen] = useState(false)
    const [studentData, setStudentData] = useState({})
    const [mode, setMode] = useState(null)
    const GetDetails = (action, stu) => {
        setMode(action)
        setStudentData(stu)
        setOpen(true)
    }
    const handleDelete = (action, id) => {
        console.log(id)
        deleteStudent(id)
            .then((response) => {
                console.log("deleted count", response)
            })
    }
    const handleClose = () => {
        setOpen(false);
        setMode(null)
        setStudentData({})
    };
    return (
        <>
            {
                students.length > 0 && (
                    <table border="1" style={{ margin: "20px auto" }}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>NAME</th>
                                <th>EMAIL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((stu) => (
                                <tr key={stu.id}>
                                    <td>{stu.id}</td>
                                    <td>{stu.name}</td>
                                    <td>{stu.email}</td>
                                    <td><button onClick={() => GetDetails("details", stu)}>Get Details</button></td>
                                    <td><button onClick={() => GetDetails("edit", stu)}>Edit</button></td>
                                    <td><button onClick={() => handleDelete("delete", stu.id)}>Delete</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )
            }
            {
                open &&
                <StudentDetailsDialog
                    handleClose={handleClose}
                    open={open}
                    studentData={studentData}
                    mode={mode}
                />}


        </>

    )
}

export default StudentTable