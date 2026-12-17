import { OutlinedInput, Stack } from "@mui/material";
import { AccountCircle}from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import { useState } from "react";



function Login () {
    const [userLogin,   setUserLogin]   = useState({password: '', username: ''});
    const [errors,      setErrors]      = useState({usernameError: '', passwordError: ''});


    return (
        <Stack spacing={1} >
            <Stack direction="row" spacing={1} alignItems="center">
                <AccountCircle fontSize="large"/>
                <OutlinedInput 
                    required
                    id='username'
                    name='username'
                    type="text"
                    placeholder="Enter Username..."
                    value={userLogin.username}
                    onChange={(c) => setUserLogin({...userLogin, username: c.target.value})}
                    error={errors.usernameError !== ''}
                />
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
                <PasswordIcon fontSize="large"/>
                <OutlinedInput
                    placeholder="Enter Password..."
                /> 
            </Stack>
        </Stack>
    )
}

export default Login