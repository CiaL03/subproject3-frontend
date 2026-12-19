import { Button, Stack } from "react-bootstrap";
import PasswordForm from "../components/PasswordForm";
import { useState } from "react";
import { useNavigate } from "react-router";

function ChangePassword() {
    const [currentPassword,         setCurrentPassword]      = useState('');
    const [currentPasswordError,    setCurrentPasswordError] = useState([])
    const [newPassword,             setNewPassword]          = useState('');
    const [newPasswordError,        setNewPasswordError]     = useState([])
    const navitate                                           = useNavigate();
    return (
        <div>
            <Stack gap={5}>
                <h3>CHANGE PASSWORD</h3>
                <PasswordForm id='currentPassword' label={'Current Password'} placeholder={'Enter Current Password'} value={currentPassword} onChange={setCurrentPassword} error={currentPasswordError.join(', ')}/>
                <PasswordForm id='newPassword'     label={'New Password'}     placeholder={'Enter New Password'}     value={newPassword}     onChange={setNewPassword}     error={newPasswordError.join(', ')}/>

                <Stack direction="horizontal" gap={5}>
                    <Button>Change Password</Button>
                    <Button variant="danger" onClick={() => navitate('/')}>Cancel</Button>
                </Stack>
            </Stack>
        </div>
    )
}

export default ChangePassword;