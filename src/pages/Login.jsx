import { useState } from "react";
import { useNavigate } from "react-router";

import { InputAdornment, FormControl, FormLabel, OutlinedInput, Stack, IconButton, Button, Snackbar, FormHelperText } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff } from '@mui/icons-material';
import PasswordIcon from '@mui/icons-material/Password';
import LoginIcon from '@mui/icons-material/Login';
import CloseIcon from '@mui/icons-material/Close';
import ReplayIcon from '@mui/icons-material/Replay';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';

import '../css/Login.css'

function Login ({ onLogin }) {
    const [userLogin,       setUserLogin]       = useState({password: '', username: ''});
    const [errors,          setErrors]          = useState({usernameError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    const [hasErrors,       setHasErrors]       = useState(false);
    const navigate                              = useNavigate();
    
    function handleReset () {
        setUserLogin({password: '', username: ''});
        setErrors({usernameError: '', passwordError: ''});
    }
    async function handleClick () {
        const newErrors = {usernameError: '', passwordError: ''};

        if(userLogin.username.trim() === '') {
           newErrors.usernameError = 'Username cannot be empty';
        } 

        if(userLogin.password.trim() === '') {
           newErrors.passwordError = 'Password cannot be empty';
        } 

        setErrors(newErrors);
        const checkErrors = newErrors.usernameError !== '' || newErrors.passwordError !== ''
        setHasErrors(checkErrors)

        if(checkErrors) return;

        try {
            const res = await fetch(`http://localhost:3000/api/auth/token`, {
                    method:         'POST',
                    headers:        {'Content-Type': 'application/json'},
                    credentials:    'include',
                    body:           JSON.stringify({ username: userLogin.username, password: userLogin.password})
                });
            if (!res.ok) {
                if (res.status === 401) {
                    setErrors({usernameError: 'Wrong username or password', passwordError: 'Wrong username or password'});
                } else {
                    const data = await res.json();
                    alert(data.message);
                }
                return;
            }

            const data = await res.json();
       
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
                <h1 >LOG IN</h1>

                <FormControl required  error={errors.usernameError !== ''} className="login-input">
                        <FormLabel  htmlFor='login-username'>Username</FormLabel>
                            <OutlinedInput 
                                id='login-username'
                                type="text"
                                placeholder="Enter Username..."
                                value={userLogin.username}
                                onChange={(c) => setUserLogin({...userLogin, username: c.target.value})}
                                startAdornment={
                                    <InputAdornment position="start">
                                        <AccountCircle/>
                                    </InputAdornment>
                                }
                            />
                        {errors.usernameError && <FormHelperText>{errors.usernameError}</FormHelperText>}
                </FormControl>

                <FormControl required  error={errors.passwordError !== ''} className="login-input">
                    <FormLabel  htmlFor='login-password'>Password</FormLabel>
                        <OutlinedInput 
                            id="login-password"
                            placeholder="Enter Password..."
                            type={showPassword ? 'text' : 'password'}
                            value={userLogin.password}
                            onChange={(c) => setUserLogin({...userLogin, password: c.target.value})}
                            startAdornment={
                                        <InputAdornment position="start">
                                            <PasswordIcon/>
                                        </InputAdornment>
                                    }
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
                    {errors.passwordError && <FormHelperText>{errors.passwordError}</FormHelperText>}
                </FormControl>

                
                <Stack direction='row' spacing={2} className="form-align">
                    <Button variant="contained" className='login-button-size' startIcon={<LoginIcon />} onClick={handleClick}> Log In</Button>
                    <Button variant="contained" className='login-button-size' color="warning" startIcon={<ReplayIcon />} onClick={handleReset}> Reset</Button>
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