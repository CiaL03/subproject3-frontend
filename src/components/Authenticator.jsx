// Imports
import { TextField } from "@mui/material";
import { AccountCircle }from '@mui/icons-material';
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
// TODO: Add components: Login, Create_user, Logout

// TODO: Discuss: Do we need component "Authenticator"???
function Authenticator() {

    return(
        <div>

        </div>
    );
}

export default Authenticator