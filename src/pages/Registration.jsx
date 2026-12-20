import { useState } from "react";
import { useNavigate } from "react-router";

import { InputAdornment, OutlinedInput, Stack, IconButton, Button, FormControl, FormLabel, FormHelperText } from "@mui/material";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import LoginIcon from '@mui/icons-material/Login';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';
import ReplayIcon from '@mui/icons-material/Replay';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';

import '../css/Registration.css'

function Registration () {
    const [newUser,         setNewUser]         = useState({firstName:'', lastName:'', username:'', email:'', password:""});
    const [errors,          setErrors]          = useState({firstNameError: '', lastNameError: '', usernameError: '', emailError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    const [hasErrors,       setHasErrors]       = useState(false);
    const navigate                              = useNavigate();
    
    function handleReset () {
        setNewUser({firstName:'', lastName:'', username:'', email:'', password:""});
        setErrors({firstNameError: '', lastNameError: '', usernameError: '', emailError: '', passwordError: ''});
    }
    async function handleClick () {
        const newErrors     = {firstNameError: '', lastNameError: '', usernameError: '', emailError: '', passwordError: ''};
        
        if(newUser.firstName.trim() === '') newErrors.firstNameError    = 'First Name cannot be empty';

        if(newUser.lastName.trim() === '')  newErrors.lastNameError     = 'Last Name cannot be empty';

        if(newUser.username.trim() === '')  newErrors.usernameError     = 'Username cannot be empty';

        if(newUser.email.trim() === '')     newErrors.emailError        = 'Email cannot be empty';

        if(newUser.password.trim() === '')  newErrors.passwordError     = 'Password cannot be empty';


        setErrors(newErrors);
        const checkErrors   =   newErrors.firstNameError  !== '' ||  newErrors.lastNameError !== '' || 
                                newErrors.usernameError   !== '' ||  newErrors.passwordError !== '' ||
                                newErrors.emailError      !== ''

        setHasErrors(checkErrors)

        if(checkErrors) return;

        try {
            const res = await fetch(`http://localhost:3000/api/users`, {
                    method:         'POST',
                    headers:        {'Content-Type': 'application/json'},
                    body:           JSON.stringify(newUser)
                });

            if (!res.ok){

                if (res.status === 409) {
                    setErrors({...newErrors, usernameError: 'Username or email already taken', emailError: 'Username or email already taken'});
                } else {
                    const data = await res.json();
                    alert(data.message)
                }
                return;

            }
            
            setNewUser({firstName:'', lastName:'', username:'', email:'', password:''});
            navigate('/login');
        } catch (error) {
            console.error("Error :" + error.message);
        }
    }
    return (
        <div className="register-page ">
    
            <Stack spacing={2} className="register-form-align">
                <h1 className="register-title">REGISTER</h1>
               
                <Stack direction="row" spacing={2} >

                    <FormControl required  error={errors.firstNameError !== ''} className="register-form-size-small">
                        <FormLabel  htmlFor='register-firsName'>First Name</FormLabel>
                        <OutlinedInput 
                            id='register-firsName'
                            type="text"
                            placeholder="First Name..."
                            value={newUser.firstName}
                            onChange={(c) => setNewUser({...newUser, firstName: c.target.value})}
                        />
                        {errors.firstNameError && <FormHelperText>{errors.firstNameError}</FormHelperText>}
                    </FormControl>

                    <FormControl required error={errors.lastNameError !== ''} className="register-form-size-small">
                        <FormLabel  htmlFor='register-lastName'>Last Name</FormLabel>
                        <OutlinedInput 
                            id='register-lastName'
                            type="text"
                            placeholder="Last Name..."
                            value={newUser.lastName}
                            onChange={(c) => setNewUser({...newUser, lastName: c.target.value})}
                        />
                        {errors.lastNameError && <FormHelperText>{errors.lastNameError}</FormHelperText>}
                    </FormControl>

                    
                </Stack>

                    
                <FormControl required error={errors.emailError !== ''}>
                        <FormLabel  htmlFor='register-email'>Email</FormLabel>
                        <OutlinedInput fullWidth
                            id='register-email'
                            type="text"
                            placeholder="Email..."
                            value={newUser.email}
                            onChange={(c) => setNewUser({...newUser, email: c.target.value})}
                        />
                        {errors.emailError && <FormHelperText>{errors.emailError}</FormHelperText>}
                    </FormControl>

                

                <Stack direction="row" spacing={1}>
                    <FormControl required  error={errors.usernameError !== ''} className="register-form-size-small">
                        <FormLabel  htmlFor='register-username'>Username</FormLabel>
                        <OutlinedInput 
                            id='register-username'
                            type="text"
                            placeholder="Username..."
                            value={newUser.username}
                            onChange={(c) => setNewUser({...newUser, username: c.target.value})}
                        />
                        {errors.usernameError && <FormHelperText>{errors.usernameError}</FormHelperText>}
                    </FormControl>

                    <FormControl required error={errors.passwordError !== ''} className="register-form-size-small">
                        <FormLabel  htmlFor='register-password'>Password</FormLabel>
                        <OutlinedInput
                            id="register-password"
                            placeholder="Enter Password..."
                            type={showPassword ? 'text' : 'password'}
                            value={newUser.password}
                            onChange={(c) => setNewUser({...newUser, password: c.target.value})}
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
                                </InputAdornment>}
                        /> 
                        {errors.passwordError && <FormHelperText>{errors.passwordError}</FormHelperText>}
                    </FormControl>
                    
                    
                </Stack>

                <Stack direction='row' spacing={3} className="register-form-align" >
                    <Button variant="contained" startIcon={<LoginIcon />} onClick={handleClick}>Register</Button>
                    <Button variant="contained" color="warning" startIcon={<ReplayIcon />} onClick={handleReset}> Reset</Button>
                    <Button variant="contained" color='error' startIcon={<CloseIcon />} onClick={() => {navigate('/')}}>Cancel</Button>
                </Stack>

                <Button variant="contained" startIcon={<DriveFileRenameOutlineIcon />} onClick={() => {navigate('/login')}}>Already a User ? Log In...</Button>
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

export default Registration