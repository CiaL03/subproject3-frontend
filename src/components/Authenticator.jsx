// Imports
import { TextField, InputAdornment, IconButton, Button } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff, Logout }from '@mui/icons-material';
import { useState } from 'react';

// npm install @mui/material @emotion/react @emotion/styled
// npm install @mui/icons-material
// TODO: Add components: Login, Create_user, Logout

export function LogIn() {
    const [password, setPassword]           = useState('');
    const [passwordError, setPasswordError] = useState('');

    function handleClick() {
        if (password.trim() === '') {
            setPasswordError('Password cannot be empty');
            return;
        }
        setPasswordError('');
        alert("Logging in")
    }

    return(
        <div>
            <div>
                <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5}}/>
                <TextField id="outlined-basic" label="Username" variant="outlined"/>
            </div>

            <div>
                <TextField
                    id="outlined-password-input" 
                    label="Password" 
                    type="password" 
                    autoComplete="current-password"
                    value={password}
                    onChange={ (c) => setPassword(c.target.value)}
                    error={passwordError !== ''}
                    helperText={passwordError}
                />
            </div>
            
            <button onClick={handleClick}>Log In</button>
        </div>
    );
}

export function Register() {
    const [user, setUser] = useState({firstName:'', lastName:'', username:'', email:'', password:""});
    const [errors, setErrors] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    function handleClick() {
        const newErrors = {};
        if (user.firstName.trim() === ''){
            newErrors.firstName = 'First Name cannot be empty'
        }
        if (user.lastName.trim() === ''){
            newErrors.lastName = 'Last Name cannot be empty'
        }
        if (user.username.trim() === ''){
            newErrors.username = 'Username cannot be empty'
        }
        if (user.email.trim() === ''){
            newErrors.email = 'Email cannot be empty'
        }
        if (user.password.trim() === ''){
            newErrors.password = 'Password cannot be empty'
        }
        
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            return;
        }
    }

    return(
        <div>
            <div>
                <TextField
                    required
                    id="outlined-required" 
                    label="First Name"
                    value={user.firstName}
                    onChange={ (c) => setUser({...user, firstName: c.target.value})}
                    error={errors.firstName !== '' && errors.firstName !== undefined}
                    helperText={errors.firstName}
                />
            </div>

            <div>
                <TextField
                    required
                    id="outlined-required" 
                    label="Last Name"
                    value={user.lastName}
                    onChange={ (c) => setUser({...user, lastName: c.target.value})}
                    error={errors.lastName !== '' && errors.lastName !== undefined}
                    helperText={errors.lastName}
                />
            </div>

            <div>
                <TextField
                    required
                    id="outlined-required" 
                    label="Username"
                    value={user.username}
                    onChange={ (c) => setUser({...user, username: c.target.value})}
                    error={errors.username !== '' && errors.username !== undefined}
                    helperText={errors.username}
                />
            </div>

            <div>
                <TextField
                    required
                    id="outlined-required" 
                    label="Email"
                    value={user.email}
                    onChange={ (c) => setUser({...user, email: c.target.value})}
                    error={errors.email !== '' && errors.email !== undefined}
                    helperText={errors.email}
                />
            </div>

            <div>
                <TextField
                    required
                    id="register-password" 
                    label="Password"
                    type={showPassword ? 'text' : "password" }
                    autoComplete="new-password"
                    value={user.password}
                    onChange={ (c) => setUser({...user, password: c.target.value})}
                    error={errors.password !== '' && errors.password !== undefined}
                    helperText={errors.password}
                    slotProps={{
                        input: {
                            endAdornment: (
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
                    
                            ),
                        },
                    }}
                />
            </div>

            <button onClick={handleClick}>Register</button>
        </div>
    )

}
// TODO: Add components: Login, Create_user, Logout

export function LogOut({ onLogout }) {
    return (
        <div>
            <Button variant="outlined" startIcon={<Logout />} onClick={{onLogout}}>
                Sign Out
            </Button>
        </div>
    )
}

// TODO: Discuss: Do we need component "Authenticator"???
function Authenticator() {

    return(
        <div>

        </div>
    );
}

export default Authenticator