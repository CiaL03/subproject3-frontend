// Imports
import Card from './Card.jsx';
import { Outlet, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff }from '@mui/icons-material';

const URL = 'http://localhost:3000'
/*              User page             */

export function UserOverview({user}) {
    // Username + EditUser button
    // Member since [created_at]
    // No. bookmarks
    // No. ratings

    const { uconst } = useParams();

    return(
        <div>
            <div>
                <img src="/user_icon.png"/>
            </div>
            <div>
                <p>Username: {user.username}</p>
                <p>Member since: {user.createdAt}</p>
            </div>
                
                
            <BookmarkOverview user={user}/>
            <RatingsOverview user={user}/>
        </div>
    );
}

/*              User page components             */

// Overview of recent bookmarks
function BookmarkOverview({user}) {
    const [bookmarkTitles, setBookmarkTitles]   = useState([]);
    const [bookmarkPersons, setBookmarkPersons] = useState([]);
    

    useEffect (() => {
        async function loadTitles() {
            try {
                const res = await fetch(`${URL}${user.url}/bookmarks/titles?limit=3`, {  
                    credentials:    'include'
                })

                if (!res.ok) {
                    return;
                }
                const data = await res.json();
                setBookmarkTitles(data.items);
            } catch (error) {
                console.error(error);
            }
        }

        async function loadPersons() {
            try {
                const res = await fetch(`${URL}${user.url}/bookmarks/persons?limit=3`, {  
                    credentials:    'include'
                })

                if (!res.ok) {
                    return;
                }
                const data = await res.json();
                setBookmarkPersons(data.items);
            } catch (error) {
                console.error(error);
            }
        }

        loadTitles();
        loadPersons();
    }, [user]);
    return (
        <div>
            BOOKMARK TITLES
            {bookmarkTitles.length > 0 ? <BookmarkedTitles bookmarks={bookmarkTitles}/> : <p>No bookmarks yet</p> }


            BOOKMARK PERSONS
            {bookmarkPersons.length > 0 ? <BookmarkedPersons bookmarks={bookmarkPersons}/> : <p>No bookmarks yet</p> }
        </div>
    );
}

// Overview of recent ratings
function RatingsOverview({user}) {
    const [ratings, setRatings]   = useState([]);

    useEffect (() => {
        async function loadRatings() {
            try {
                const res = await fetch(`${URL}${user.url}/ratings?limit=3`, {  
                    credentials:    'include'
                })

                if (!res.ok) {
                    return;
                }
                const data = await res.json();
                setRatings(data.items);
            } catch (error) {
                console.error(error);
            }
        }
        loadRatings();
    }, [user]);
    return (
        <div>

            RATINGS
            {ratings.length > 0 ? <Ratings ratings={ratings}/> : <p>No ratings yet</p> }
        </div>
    );
}

/*              Bookmarks page             */

// TODO: Figure out how to display/set up the Bookmarks-page. The page should have 2 views/tabs: 1 for bookmarked titles and 1 for bookmarked persons
function BookmarkedPerson({ bookmark }) {
    return(
        <p>{JSON.stringify(bookmark)}</p>
    );
}

function BookmarkedTitle({ bookmark }) {
    return(
        <p>{JSON.stringify(bookmark)}</p>
    );
}

// TODO: Add BookmarkedTitle and BookmarkedPerson components to Bookmarks component above
function BookmarkedTitles({ bookmarks }) {
    
    return(
        <div>
            {bookmarks.map((b) => <BookmarkedTitle key={b.url} bookmark={b} />)}
        </div>
    );
}

function BookmarkedPersons({ bookmarks }) {
    return(
        <div>
            {bookmarks.map((b) => <BookmarkedPerson key={b.url} bookmark={b} />)}
        </div>
    );
}

/*              Ratings page             */
function Rating( { rating }){
    return(
        <p>{JSON.stringify(rating)}</p>
    );
}

function Ratings({ ratings }) {

    return(
        <div>
            {ratings.map((r) => <Rating key={r.url} rating={r} />)}
        </div>
    );
}

export function RatingsPage({ user }){
    const [ratings, setRatings] = useState([]);


    useEffect(() => {
        async function loadRatings() {
            try {
                const res = await fetch(`${URL}${user.url}/ratings`, {
                    credentials: 'include'
                });

                if(!res.ok){
                    return;
                }

                const data = await res.json();
                setRatings(data.items)
            } catch (error) {
                console.error(error);
            }
            
        }

        loadRatings();
    }, [user]);

    return (
        <div>
            <h2>MY RATINGS</h2>
            {ratings.length > 0 ? <Ratings ratings={ratings} /> : <p>No ratings yet</p>}
        </div>
    )
}

/*              Edit user page/functionality             */

export function EditUser({user, onUpdate}) {
    // Change: first_name, last_name, email -> update_user function
    // Change: password -> update_user_password function
    const [changedUser, setChangedUser] = useState(user);
    const [errors,      setErrors]      = useState({});

    async function handleClick() {
        const newErrors = {};
        if (changedUser.firstName.trim() === ''){
            newErrors.firstName = 'First Name cannot be empty'
        }
        if (changedUser.lastName.trim() === ''){
            newErrors.lastName = 'Last Name cannot be empty'
        }
        if (changedUser.email.trim() === ''){
            newErrors.email = 'Email cannot be empty'
        }
        
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        if(changedUser === user) {
            alert("Nothing to change");
            return;
        }
        
        try {
            const res = await fetch(`${URL}${user.url}`, {
                method:         'PATCH',
                headers:        {'Content-Type': 'application/json'},
                credentials:    'include',
                // only sending these 3 since they can be changed
                body:           JSON.stringify({
                                    firstName: changedUser.firstName,
                                    lastName:  changedUser.lastName,
                                    email:     changedUser.email
                                })
            })
            
            if (!res.ok) {
                if(res.status === 409) {
                    setErrors({email: 'Email already taken'});
                } else {
                    const data = await res.json();
                    alert(data.message);
                }
                return;
            }

            const data = await res.json();
            alert('Profile updated');
            onUpdate(data);


        } catch (error) {
            console.log(error);
            alert('Cannot reach the server');
        }
    }

    function handleReset() {
        setChangedUser(user);
        return;
        
    }

    return(
        <div>
            <h3>Edit Profile</h3>
            <p>Username {user.username}</p>

            <div>
                <TextField
                    id="edit-first-name"
                    label="First Name"
                    placeholder={user.firstName}
                    value={changedUser.firstName}
                    onChange={(c) => setChangedUser({...changedUser, firstName: c.target.value})}
                    error={errors.firstName !== '' && errors.firstName !== undefined}
                    helperText={errors.firstName}
                />
            </div>

            <div>
                <TextField
                    id="edit-last-name"
                    label="Last Name"
                    placeholder={user.lastName}
                    value={changedUser.lastName}
                    onChange={(c) => setChangedUser({...changedUser, lastName: c.target.value})}
                    error={errors.lastName !== '' && errors.lastName !== undefined}
                    helperText={errors.lastName}
                />
            </div>

            <div>
                <TextField
                    id="edit-email"
                    label="Email"
                    placeholder={user.email}
                    value={changedUser.email}
                    onChange={(c) => setChangedUser({...changedUser, email: c.target.value})}
                    error={errors.email !== '' && errors.email !== undefined}
                    helperText={errors.email}
                />
            </div>

            <button onClick={handleClick}>SUBMIT</button>
            <button onClick={handleReset}>RESET</button>
            <button>CANCEL</button>


        </div>
    )
}

export function ChangePassword({user}) {
    const [currentPassword,    setcurrentPassword]    = useState('');
    const [newPassword,     setNewPassword]     = useState('');
    const [errors,          setErrors]          = useState({});
    const [showPassword,    setShowPassword]    = useState(false);

    async function handleClick() {
        const newErrors = {};

        if (currentPassword.trim() === ''){
            newErrors.currentPassword = 'Current Password cannot be empty';
        }
        if (newPassword.trim() === '') {
            newErrors.newPassword = "New Password cannot be empty";
        }
        if (newPassword.trim() !== '' && currentPassword === newPassword) {
            newErrors.newPassword = "New Password cannot be the same as the old one"
        }

        setErrors(newErrors);

        if(Object.keys(newErrors).length > 0) {
            return;
        }

        try {
            const res = await fetch(`${URL}${user.url}/password`, {
                method:         'PUT',
                headers:        {'Content-Type': 'application/json'},
                credentials:    'include',
                body:           JSON.stringify({currentPassword, newPassword})
            });

            if(!res.ok) {
                if (res.status === 403) {
                    setErrors({currentPassword: "Wrong Password"});
                } else {
                    const data = await res.json();
                    alert(data.message);
                }
                return;
            }

            setcurrentPassword('');
            setNewPassword('');
            alert("Password successfully changed");
        } catch (error) {
            console.log(error);
            alert('Cannot reach the server');
        }

        
    }

    return(
        <div>
            <h3>CHANGE PASSWORD</h3>

            <div>
                <div>
                    <TextField
                        required
                        id="edit-current-password"
                        label="Current Password"
                        type={showPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(c) => setcurrentPassword(c.target.value)}
                        error={errors.currentPassword !== '' && errors.currentPassword !== undefined}
                        helperText={errors.currentPassword}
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

                <div>
                    <TextField
                        required
                        id="edit-new-password"
                        label="New Password"
                        type={showPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(c) => setNewPassword(c.target.value)}
                        error={errors.newPassword !== '' && errors.newPassword !== undefined}
                        helperText={errors.newPassword}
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

                <button onClick={handleClick}>SUBMIT</button>
                <button>CANCEL</button>
            </div>
        </div>
    );
}

export function ChangePassword({user}) {

}

export default UserOverview