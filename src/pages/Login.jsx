import { Box, OutlinedInput, Stack } from "@mui/material";
import { AccountCircle}from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import { useState } from "react";

import '../css/Login.css'

function Login () {
    const [userLogin,   setUserLogin]   = useState({password: '', username: ''});
    const [errors,      setErrors]      = useState({usernameError: '', passwordError: ''});


    return (
        <div>
            <Box className='login-box'>
            <Stack spacing={1} >
                <Stack direction="row" spacing={1} className="form-align">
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

                <Stack direction="row" spacing={1} className="form-align">
                    <PasswordIcon fontSize="large"/>
                    <OutlinedInput
                        placeholder="Enter Password..."
                    /> 
                </Stack>
            </Stack>
            </Box>
        </div>
    )
}

export default Login