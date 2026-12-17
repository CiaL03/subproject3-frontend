import { InputAdornment, OutlinedInput, Stack, IconButton, Button } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff }from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import LoginIcon from '@mui/icons-material/Login';
import { useState } from "react";

import '../css/Login.css'

function Login () {
    const [userLogin,       setUserLogin]       = useState({password: '', username: ''});
    const [errors,          setErrors]          = useState({usernameError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    function handleError () {
        console.log(errro)
    }
    return (
        <div className="login-page">
            <Stack spacing={1}>
                <Stack direction="row" spacing={1} className="form-align">
                    <AccountCircle fontSize="large"/>
                    <OutlinedInput className="login-input"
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
                    <OutlinedInput className="login-input"
                        required
                        id="login-password"
                        placeholder="Enter Password..."
                        type={showPassword ? 'text' : 'password'}
                        value={userLogin.password}
                        onChange={(c) => setUserLogin({...userLogin, password: c.target.value})}
                        error={errors.passwordError !== ''}
                        endAdornment= {
                            <InputAdornment position="end">
                                <IconButton
                                aria-label={
                                    showPassword ? 'hide the password' : 'display the password'
                                }
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                                >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        }/> 
                </Stack>

                <Button startIcon={<LoginIcon />}> Log In</Button>
            </Stack>

        </div>
    )
}

export default Login