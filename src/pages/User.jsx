
import { Stack, Tabs, Tab } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import StarIcon from '@mui/icons-material/Star';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { useState } from "react";
function UserPage({ user }) {
    
    const [value,   setValue]   = useState(0);
    console.log(user);
    console.log(user.firstName)
    console.log(value);
    return (
        <div>

            <Stack  direction="column"
                    spacing={5}
                    sx={{
                        justifyContent: "center",
                        alignItems: "center",
            }}>
                <h2>Hello, {user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)}!</h2>
                <Tabs  value={value} onChange={(event, newValue) => {setValue(newValue)}} fullwidth>
                    <Tab variant="contained" icon={<PersonIcon />} label='Your information'/>
                    <Tab variant="contained" icon={<StarIcon />} label='Ratings'/>
                    <Tab variant="contained" icon={<BookmarkIcon />} label='Bookmarks'/>
                    <Tab variant="contained" icon={<HistoryIcon />} label='History'/>
                    <Tab variant="contained"icon={<SettingsIcon />} label='Settings'/>
                </Tabs>
                
                {value === 0 &&
                    <Stack spacing={5}>
                        <div style={{width: 300}}></div>
                        <Stack direction={"row"} spacing={5}>
                            <p><b>First Name:</b> {user.firstName}</p>
                            <p><b>Last Name:</b> {user.lastName}</p>
                        </Stack>
                        <p><b>Email:</b> {user.email}</p>

                        <Stack direction={"row"} spacing={5}>
                            <p><b>Username:</b> {user.username}</p>
                            <p><b>Created At:</b> {user.createdAt.split('T')[0]}</p>  
                        </Stack>
                                      
                    </Stack>}

            </Stack>
   
        </div>
    )
}

export default UserPage;