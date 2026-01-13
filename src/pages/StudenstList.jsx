import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudentsList } from "../services/api"
import StudentTable from "../components/StudentTable"
const StudentsList = () => {
    const navigate = useNavigate()
    const [students, setStudents] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const getStudents = () => {
        setLoading(true)
        getStudentsList()
            .then((response) => {
                setStudents(response.data)
                setLoading(false)
            })
            .catch((error) => {
                setError("Failed to add student. Try again!");
                setTimeout(() => {
                    setLoading(false)
                    setError("")
                }, 2000)
            })
    }
    const handleAdd = () => {
        navigate("/addStudents")
        setStudents([""])
    }

    return (
        <div
            style={{
                textAlign: "center",
                width: "100%",
                marginTop: "30px"
            }}
        >
            <h1>Student List</h1>
            <button
                style={{ marginRight: "10px" }}
                onClick={getStudents}
                disabled={students.length}
            >
                Get Student List
            </button>
            <button onClick={handleAdd}>Add Student</button>
            {loading ? <h1>Loading...</h1> : ""}
            <StudentTable students={students} />
            {error && <h1>{error}</h1>}
        </div>
    );
};

export default StudentsList;
