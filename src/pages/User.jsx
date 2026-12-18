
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
                <h2>Hello, {user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)}</h2>
                <Tabs variant="fullwidth" value={value} onChange={(event, newValue) => {setValue(newValue)}} >
                    <Tab variant="contained" icon={<PersonIcon />} label='Your information'/>
                    <Tab variant="contained" icon={<StarIcon />} label='Ratings'/>
                    <Tab variant="contained" icon={<BookmarkIcon />} label='Bookmarks'/>
                    <Tab variant="contained" icon={<HistoryIcon />} label='History'/>
                    <Tab variant="contained" icon={<SettingsIcon />} label='Settings'/>
                </Tabs>
                

            </Stack>
   
        </div>
    )
}

export default UserPage;