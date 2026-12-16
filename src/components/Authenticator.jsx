// Imports
import { TextField, InputAdornment, IconButton, Button } from "@mui/material";
import { AccountCircle, Visibility, VisibilityOff, Logout }from '@mui/icons-material';
import { useState } from 'react';

// npm install @mui/material @emotion/react @emotion/styled
// npm install @mui/icons-material
// TODO: Add components: Login, Create_user, Logout
const API = 'http://localhost:3000/api'

export function LogIn({ onLogin }) {
    const [password, setPassword]           = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [username, setUsername]           = useState('');
    const [usernameError, setUsernameError] = useState('');
    const [showPassword, setShowPassword]   = useState(false);

    async function handleClick() {
        let hasError = false;

        if (password.trim() === '') {
            setPasswordError('Password cannot be empty');
            hasError = true;
        } else {
            setPasswordError('');
        }

        if (username.trim() === '') {
            setUsernameError('Username cannot be empty');
            hasError = true;
        } else {
            setUsernameError('');
        }

        if (hasError) {
            return;
        }

        try {
            const res = await fetch(`${API}/auth/token`, {
                    method:         'POST',
                    headers:        {'Content-Type': 'application/json'},
                    credentials:    'include',
                    body:           JSON.stringify({ username, password})
                }
            )

            if (!res.ok) {
                if (res.status === 401) {
                    setPasswordError('Wrong username or password');
                } else {
                    const data = await res.json();
                    alert(data.message);
                }
                return;
            }
            
            alert("log in success")
            setPassword("");
            setUsername("");
            const data = await res.json();
            onLogin(data.user);
        
        } catch (error) {
            console.error(error)
            alert('Cannot reach the server');
        }
    }

    return(
        <div>
            <div>
                <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5}}/>
                <TextField 
                    required
                    id="login-username" 
                    label="Username" 
                    variant="outlined"
                    value={username}
                    onChange={(c) => setUsername(c.target.value)}
                    error={usernameError !== ''}
                    helperText={usernameError}/>
            </div>

            <div>
                <TextField
                    required
                    id="login-password" 
                    label="Password" 
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={ (c) => setPassword(c.target.value)}
                    error={passwordError !== ''}
                    helperText={passwordError}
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
            
            <button onClick={handleClick}>Log In</button>
        </div>
    );
}

export function Register() {
    const [user, setUser] = useState({firstName:'', lastName:'', username:'', email:'', password:""});
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    

    async function handleClick() {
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

        try {
            const res = await fetch(`${API}/users`,{
                    method:     'POST',
                    headers:    {'Content-Type': 'application/json'},
                    body:       JSON.stringify(user)
                }
            )

            
            if (!res.ok){

                if (res.status === 409) {
                    setErrors({username: 'Username or email already taken'});
                } else {
                    const data = await res.json();
                    alert(data.message)
                }
                return;

            }

            alert("registration successful");
            setUser({firstName:'', lastName:'', username:'', email:'', password:''});
        }catch (err) {
            alert('Cannot reach the server', err);
        }
    }

    return(
        <div>
            <div>
                <TextField
                    required
                    id="register-first-name" 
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
                    id="register-last-name" 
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
                    id="register-username" 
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
                    id="register-email" 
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

export function LogOut({onLogOut}) {
    async function handleClick() {
        try {
            await fetch(`${API}/auth/token`, {
                method:         'DELETE',
                credentials:    'include',
                headers:        {'Content-Type': 'application/json'}
            });
            onLogOut();
        } catch (error) {
            console.error(error);
            alert('Cannot reach the server');
        }
    }
    return (
        <div>
            <Button variant="outlined" startIcon={<Logout />} onClick={handleClick}>
                Sign Out
            </Button>
        </div>
    )
}

// TODO: Discuss: Do we need component "Authenticator"???
export function LogIn() {

    return(
        <div>
            <p>Hello from Authenticator.jsx - LogIn</p>
        </div>
    );
}

export function Register() {

    return(
        <div>
            <p>Hello from Authenticator.jsx - Register</p>
        </div>
    );
}

export function LogOut() {

    return(
        <div>
            <p>Hello from Authenticator.jsx - LogOut</p>
        </div>
    );
}

// export default Authenticator