import { InputAdornment, OutlinedInput, Stack, IconButton, Button, FormLabel, InputLabel, FormHelperText } from "@mui/material";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import LoginIcon from '@mui/icons-material/Login';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';
import ReplayIcon from '@mui/icons-material/Replay';

import { useState } from "react";

import '../css/Registration.css'
import { useNavigate } from "react-router";

function Registration () {
    const [newUser,         setNewUser]         = useState({firstName:'', lastName:'', username:'', email:'', password:""});
    const [errors,          setErrors]          = useState({firstNameError: '', lastNameError: '', usernameError: '', emailError: '', passwordError: ''});
    const [showPassword,    setShowPassword]    = useState(false);
    const [hasErrors,       setHasErrors]       = useState(false);
    const navigate                              = useNavigate();
    
    async function handleClick () {
        const newErrors = {firstNameError: '', lastNameError: '', usernameError: '', emailError: '', passwordError: ''};

        if(newUser.firstName.trim() === '') newErrors.firstNameError    = 'First Name cannot be empty';

        if(newUser.lastName.trim() === '')  newErrors.lastNameError     = 'Last Name cannot be empty';

        if(newUser.username.trim() === '')  newErrors.usernameError     = 'Username cannot be empty';

        if(newUser.email.trim() === '')     newErrors.emailError        = 'Email cannot be empty';

        if(newUser.password.trim() === '')  newErrors.passwordError     = 'Password cannot be empty';


        setErrors(newErrors);
        setHasErrors(newErrors.firstNameError !== '' ||  newErrors.lastNameError !== '' || 
                    newErrors.usernameError   !== '' ||  newErrors.passwordError !== '' ||
                    newErrors.emailError      !== '')

        if(hasErrors) return;

        try {
            const res = await fetch(`http://localhost:3000/api/users`, {
                    method:         'POST',
                    headers:        {'Content-Type': 'application/json'},
                    body:           JSON.stringify(newUser)
                });

            if (!res.ok){

                if (res.status === 409) {
                    setErrors({...newErrors, usernameError: 'Username or email already taken', passwordError: 'Username or email already taken'});
                } else {
                    const data = await res.json();
                    alert(data.message)
                }
                return;

            }
            
            setNewUser({firstName:'', lastName:'', username:'', email:'', password:''});
            navigate('/');
        } catch (error) {
            console.error("Error :" + error.message);
        }
    }
    return (
        <div className="register-page ">
    
            <Stack spacing={2} className="register-form-align">
                <h1 className="register-title">REGISTER</h1>
               
                <Stack direction="row" spacing={2} >
                    <FormLabel htmlFor="register-firsName">
                        <InputLabel htmlFor='registration-firstName'>First Name</InputLabel>
                        <OutlinedInput className="register-form-size-small"
                            required
                            id='register-firsName'
                            type="text"
                            placeholder="First Name..."
                            value={newUser.firstName}
                            onChange={(c) => setNewUser({...newUser, firstName: c.target.value})}
                            error={errors.firstNameError !== ''}
                        />
                        {errors.firstNameError && <FormHelperText>{errors.emailError}</FormHelperText>}
                    </FormLabel>

                    <OutlinedInput className="register-form-size-small"
                        required
                        id='register-lastName'
                        type="text"
                        placeholder="Last Name..."
                        value={newUser.lastName}
                        onChange={(c) => setNewUser({...newUser, lastName: c.target.value})}
                        error={errors.lastNameError !== ''}
                    />
                </Stack>

                    
          

                <OutlinedInput 
                    required
                    id='register-email'
                    type="text"
                    placeholder="Email..."
                    value={newUser.email}
                    onChange={(c) => setNewUser({...newUser, email: c.target.value})}
                    error={errors.emailError !== ''}
                />

                <Stack direction="row" spacing={1}>
                    <OutlinedInput className="register-form-size-small"
                        required
                        id='register-username'
                        type="text"
                        placeholder="Enter Username..."
                        value={newUser.username}
                        onChange={(c) => setNewUser({...newUser, username: c.target.value})}
                        error={errors.usernameError !== ''}
                    />

                    <OutlinedInput className="register-form-size-small"
                        required
                        id="login-password"
                        placeholder="Enter Password..."
                        type={showPassword ? 'text' : 'password'}
                        value={newUser.password}
                        onChange={(c) => setNewUser({...newUser, password: c.target.value})}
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
                            </InputAdornment>}
                    /> 
                </Stack>

                <Stack direction='row' spacing={3} className="register-form-align" >
                    <Button startIcon={<LoginIcon />} onClick={handleClick}>Register</Button>
                    <Button color="warning" startIcon={<ReplayIcon />} onClick={() => setNewUser({firstName:'', lastName:'', username:'', email:'', password:""})}> Reset</Button>
                    <Button color='error' startIcon={<CloseIcon />} onClick={() => {navigate('/')}}>Cancel</Button>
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

export default Registration