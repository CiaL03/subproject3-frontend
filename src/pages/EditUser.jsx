
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Stack, Button } from "react-bootstrap";

import { updateUser } from "../api/patch";

import InputForm from "../components/InputForm";
import ToasterInfo from "../components/ToasterInfo";

import '../css/Buttons.css'

function EditUser({user, handleUpdate}){
    const [editUser,    setEditUser]    = useState(user);
    const [errors,      setErrors]      = useState({});
    const [show,        setShow]        = useState(false)
    const navitate                      = useNavigate();
    const {uconst}                      = useParams();

    async function handleClick(){
        const newErrors = {};

        if (editUser.firstName.trim() === ''){
            newErrors.firstName = 'First Name cannot be empty'
        }
        if (editUser.firstName.length > 50){
            newErrors.firstName = 'First Name must be under 50 characters'
        }
        if (editUser.lastName.length > 50){
            newErrors.lastName = 'Last Name must be under 50 characters'
        }
        if (editUser.lastName.trim() === ''){
            newErrors.lastName = 'Last Name cannot be empty'
        }
        if (editUser.email.trim() === ''){
            newErrors.email = 'Email cannot be empty'
        }
        if (editUser.firstName === user.firstName && editUser.lastName === user.lastName && editUser.email === user.email) {
            newErrors.firstName = 'Nothing to change'
            newErrors.lastName  = 'Nothing to change'
            newErrors.email     = 'Nothing to change'

        }
        
        setErrors(newErrors);

        if(newErrors.firstName || newErrors.lastName || newErrors.email) return;

        const data = await updateUser(user.url, {
            method:         'PATCH',
            headers:        {'Content-Type': 'application/json'},
            credentials:    'include',
            // only sending these 3 since they can be changed
            body:           JSON.stringify({
                                firstName: editUser.firstName,
                                lastName:  editUser.lastName,
                                email:     editUser.email
                            })
        })

        if (data === 409) {
            setErrors({email: "Email already taken"})
        } else if (data === 400) {
            setErrors({email: "Check if email is correct"})
        } else if (data) {
            setShow(true);
            handleUpdate(data);
        }

        

    }

    function handleReset() {
        setEditUser(user);
        setErrors({});
    }

    function handleToast() {
            setShow(false);
            navitate(-1);
    }

    
    return(
        <div>
            <Stack gap={3}>
                <h3 className="d-flex justify-content-center">EDIT USER</h3>
                <InputForm id="editFirstName" label={"First Name"} placeholder={"Enter First Name..."} value={editUser.firstName} onChange={(value) => setEditUser({...editUser, firstName: value})} error={errors.firstName} req={true}/>
                <InputForm id="editLastName"  label={"Last Name"}  placeholder={"Enter Last Name..."}  value={editUser.lastName}  onChange={(value) => setEditUser({...editUser, lastName: value})}  error={errors.lastName}  req={true}/>
                <InputForm id="editEmail"     label={"Email"}      placeholder={"Enter Email..."}      value={editUser.email}     onChange={(value) => setEditUser({...editUser, email: value})}     error={errors.email}     req={true}/>

                <Stack direction="horizontal" gap={5} className="d-flex justify-content-center">
                    <Button className="button" onClick={handleClick}>Edit User</Button>
                    <Button className="button" variant="warning" onClick={handleReset}>Reset</Button>
                    <Button className="button" variant="danger" onClick={() => navitate('/users/' + uconst)}>Cancel</Button>
                </Stack>

            </Stack>

            <ToasterInfo show={show} setShow={handleToast} header={'SUCCESS'} body={'User Information changed successfuly'}/>
        </div>
    )
}

export default EditUser;