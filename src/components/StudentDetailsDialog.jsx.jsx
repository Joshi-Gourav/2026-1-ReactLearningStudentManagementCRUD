import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Divider,
  Button,
  TextField
} from "@mui/material";
import { putStudent } from "../services/api";

const StudentDetailsDialog = ({ open, handleClose, studentData, mode }) => {
  const { name, username, email, phone, website, address, company, id } = studentData;
  const [editForm, setEditForm] = React.useState({
    id: id,
    name: name,
    username: username,
    email: email,
    phone: phone,
    website: website,
  })
  const [success, setSuccess] = React.useState(null)
  const handleChange = (field, value) => {
    setEditForm({ ...editForm, [field]: value })

  }
  const handleEdit = () => {
    putStudent(editForm.id, editForm)
      .then((response) => {
        setSuccess("Student data edited successfully!!!")
        setTimeout(() => {
          handleClose();
          setSuccess(null)

        }, 2000)
      })
      .catch((error) => {

      })
  }
  const arr = [
    {
      id: 1,
      label: "UserName",
      value: editForm.username,
      action: "username"
    },
    {
      id: 2,
      label: "Email",
      value: editForm.email,
      action: "email"
    },
    {
      id: 3,
      label: "Phone",
      value: editForm.phone,
      action: "phone"
    },
    {
      id: 4,
      label: "Website",
      value: editForm.website,
      action: "website"
    }
  ]
  if (!studentData) return null;
  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      {mode === "details" ? (
        <>
          <DialogTitle>{name}</DialogTitle>
        </>
      ) : (
        <>
          <TextField value={editForm.name} onChange={(e) => handleChange("name", e.target.value)} variant="standard" style={{ padding: "10px 20px" }} />
        </>
      )}
      {mode === "details" ? (
        <DialogContent>
          <Typography><b>Username:</b> {username}</Typography>
          <Typography><b>Email:</b> {email}</Typography>
          <Typography><b>Phone:</b> {phone}</Typography>
          <Typography><b>Website:</b> {website}</Typography>
          <Divider sx={{ my: 1.5 }} />
          <Typography>
            <b>Address:</b> {address.street}, {address.city} – {address.zipcode}
          </Typography>
          <Divider sx={{ my: 1.5 }} />
          <Typography>
            <b>Company:</b> {company.name}
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {company.catchPhrase}
          </Typography>
        </DialogContent>
      ) : (
        <DialogContent>
          {arr.map((formfields) => {
            return (
              <>
                <Typography marginBottom="10px">
                  <b>{formfields.label}: </b>
                  <TextField
                    size="small"
                    value={formfields.value}
                    variant="standard"
                    onChange={(e) => handleChange(formfields.action, e.target.value)}
                  />
                </Typography>
              </>
            )
          })}
        </DialogContent>
      )
      }
      <DialogActions>
        {mode === "details" ? (
          <button onClick={handleClose}>
            Close
          </button>
        ) : (
          <button onClick={handleEdit}>
            Save
          </button>
        )}
      </DialogActions>
      {success && <Typography textAlign={"center"}>{success}</Typography>}
    </Dialog >
  );
};

export default StudentDetailsDialog;
