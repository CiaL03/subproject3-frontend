import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Button, Stack, } from "react-bootstrap";

import { changePassword } from "../api/put";

import PasswordForm from "../components/PasswordForm";
import ToasterInfo from "../components/ToasterInfo";

import "../css/Buttons.css"

function ChangePassword({ user }) {
    const [currentPassword,         setCurrentPassword]      = useState('');
    const [currentPasswordError,    setCurrentPasswordError] = useState('')
    const [newPassword,             setNewPassword]          = useState('');
    const [newPasswordError,        setNewPasswordError]     = useState('');
    const [show,                    setShow]                 = useState(false);
    const navitate                                           = useNavigate();
    const {uconst}                                           = useParams();

    async function handleClick() {
        let hasErrors = false;
        setCurrentPasswordError('');
        setNewPasswordError('');

        if (currentPassword.trim() === ''){
            setCurrentPasswordError('Current Password cannot be empty');
            hasErrors = true;
        }
        if (newPassword.trim() === '') {
            setNewPasswordError('New Password cannot be empty');
            hasErrors = true;

        }
        if (newPassword.trim() !== '' && currentPassword === newPassword) {
            setCurrentPasswordError("Current Password cannot be the same as the new one");
            setNewPasswordError("New Password cannot be the same as the old one");
            hasErrors = true;

        }


        if (hasErrors) return;

        const res = await changePassword(user.url + '/password/', {
                method:         'PUT',
                headers:        {'Content-Type': 'application/json'},
                credentials:    'include',
                body:           JSON.stringify({currentPassword, newPassword})
        });

        if (res === 200) {

            setShow(true);
            setCurrentPassword('');
            setNewPassword('');

        } else if (res === 403) {
            setCurrentPasswordError('Currnet Password is Wrong!');
        } else if (res === 400) {
            setNewPasswordError('New password must include: 1-128 characters, lowercase/uppercase characters, number, special characters');
        } else {
            setNewPasswordError('Something Went Wrong. Please Try Again!');
        }    

    }

    function handleToast() {
            setShow(false);
            navitate(-1);
    }
    
    return (
        <div>
            <Stack gap={4}>
                <h3 className="d-flex justify-content-center">CHANGE PASSWORD</h3>
                <PasswordForm id='currentPassword' label={'Current Password'} placeholder={'Enter Current Password...'} value={currentPassword} onChange={setCurrentPassword} error={currentPasswordError}/>
                <PasswordForm id='newPassword'     label={'New Password'}     placeholder={'Enter New Password...'}     value={newPassword}     onChange={setNewPassword}     error={newPasswordError}/>

                <Stack direction="horizontal" gap={5} className="d-flex justify-content-center">
                    <Button className="button" onClick={handleClick}>Change Password</Button>
                    <Button className="button" variant="danger" onClick={() => navitate('/users/' + uconst)}>Cancel</Button>
                </Stack>
            </Stack>

            <ToasterInfo show={show} setShow={handleToast} header={'SUCCESS'} body={"Password changed successfully!"}/>

        </div>
    )
}

export default ChangePassword;