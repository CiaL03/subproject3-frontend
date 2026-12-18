import { InputAdornment, OutlinedInput, Stack, IconButton, Button } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff } from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import LoginIcon from '@mui/icons-material/Login';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';
import ReplayIcon from '@mui/icons-material/Replay';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';

import { useState } from "react";

import '../css/Login.css'
import { Link, useNavigate } from "react-router";

function Login ({ onLogin }) {
    const [userLogin,       setUserLogin]       = useState({password: '', username: ''});
    const [errors,          setErrors]          = useState({usernameError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    const [hasErrors,       setHasErrors]       = useState(false);
    const navigate                              = useNavigate();
    
    async function handleClick () {
        const newErrors = {usernameError: '', passwordError: ''};

        if(userLogin.username.trim() === '') {
           newErrors.usernameError = 'Username cannot be empty';
        } 

        if(userLogin.password.trim() === '') {
           newErrors.passwordError = 'Password cannot be empty';
        } 

        setErrors(newErrors);
        setHasErrors(newErrors.usernameError !== '' || newErrors.passwordError !== '')

        if(hasErrors) return;

        try {
            const res = await fetch(`http://localhost:3000/api/auth/token`, {
                    method:         'POST',
                    headers:        {'Content-Type': 'application/json'},
                    credentials:    'include',
                    body:           JSON.stringify({ username: userLogin.username, password: userLogin.password})
                });
            if (!res.ok) {
                if (res.status === 401) {
                    setErrors('Wrong username or password');
                } else {
                    const data = await res.json();
                    alert(data.message);
                }
                return;
            }

            const data = await res.json();
            console.log(data)
            onLogin(data.user);
            setUserLogin({username:'', password:''});
            navigate('/');
        } catch (error) {
            console.error("Error :" + error.message);
        }
    }
    return (
        <div className="login-page">
            <Stack spacing={2} className="form-align">
                <h1 className="login-title">LOG IN</h1>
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

                
                <Stack direction='row' spacing={2} className="form-align">
                    <Button variant="contained" className='login-button-size' startIcon={<LoginIcon />} onClick={handleClick}> Log In</Button>
                    <Button variant="contained" className='login-button-size' color="warning" startIcon={<ReplayIcon />} onClick={() => setUserLogin({username:'', password:''})}> Reset</Button>
                    <Button variant="contained" className='login-button-size' color='error' startIcon={<CloseIcon />} onClick={() => {navigate('/')}}>Cancel</Button>
                </Stack>

                <Button variant="contained" startIcon={<DriveFileRenameOutlineIcon />} onClick={() => {navigate('/register')}}>Not a User yet ? Register now...</Button>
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