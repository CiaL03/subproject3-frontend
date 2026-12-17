import { Box, OutlinedInput, Stack } from "@mui/material";
import { AccountCircle}from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import { useState } from "react";

import '../css/Login.css'

function Login () {
    const [userLogin,   setUserLogin]   = useState({password: '', username: ''});
    const [errors,      setErrors]      = useState({usernameError: '', passwordError: ''});

    function handleError () {
        console.log(errro)
    }
    return (
        <div className="login-page">
            <Stack spacing={1} >
                <Stack direction="row" spacing={1} className="form-align">
                    <AccountCircle fontSize="large"/>
                    <OutlinedInput 
                        required
                        id='login-username'
                        type="text"
                        placeholder="Enter Username..."
                        value={userLogin.username}
                        onChange={(c) => setUserLogin({...userLogin, username: c.target.value})}
                        error={errors.usernameError !== ''}
                        onError={handleError}
                    />
                </Stack>

                <Stack direction="row" spacing={1} className="form-align">
                    <PasswordIcon fontSize="large"/>
                    <OutlinedInput
                        required
                        id="login-password"
                        placeholder="Enter Password..."
                        value={userLogin.password}
                        onChange={(c) => setUserLogin({...userLogin, password: c.target.value})}
                        error={errors.passwordError !== ''}
                        onError={handleError}

                    /> 
                </Stack>
            </Stack>

        </div>
    )
}

export default Login