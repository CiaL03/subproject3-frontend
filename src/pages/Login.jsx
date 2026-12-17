import { InputAdornment, OutlinedInput, Stack, IconButton, Button } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff } from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import LoginIcon from '@mui/icons-material/Login';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';

import { useState } from "react";

import '../css/Login.css'
import { Link } from "react-router";

function Login () {
    const [userLogin,       setUserLogin]       = useState({password: '', username: ''});
    const [errors,          setErrors]          = useState({usernameError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    const [hasErrors,       setHasErrors]       = useState(false);
    
    async function handleClick () {
        setHasErrors(false);

        if(userLogin.password.trim() === '') {
            setErrors({...errors, passwordError: 'Password cannot be empty'})
            setHasErrors(true);
        } else setErrors({...errors, passwordError: ''})

        if(userLogin.username.trim() === '') {
            setErrors({...errors, usernameError: 'Password cannot be empty'})
            setHasErrors(true);
        } else setErrors({...errors, usernameError: ''})

        if (hasErrors) alert('ERROR');

    }
    return (
        <div className="login-page">
            <Stack spacing={2} className="form-align">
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

                
                <Stack direction='row' spacing={3} className="form-align">
                    <Button className='login-button-size' startIcon={<LoginIcon />} onClick={handleClick}> Log In</Button>
                    <Link to={'/'}>
                        <Button className='login-button-size' color='error' startIcon={<CloseIcon />}>Cancel</Button>
                    </Link>

                </Stack>
            </Stack>
            
            <Snackbar 
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={hasErrors}
                    autoHideDuration={6000}
                    onClose={() => setHasErrors(false)}
                    message='Please fill in all the fields'
            />
        </div>
    )
}

export default Login