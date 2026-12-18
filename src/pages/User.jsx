
import { Stack, Tabs, Tab } from 'react-bootstrap'
import "bootstrap-icons/font/bootstrap-icons.min.css"
import { useState } from "react";

function UserPage({ user }) {
    
    const [value,   setValue]   = useState(0);
    console.log(user);
    console.log(user.firstName)
    console.log(value);
    return (
        <div>

            <Stack  className='align-items-center' gap={5}>

                <h2>Hello, {user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)}!</h2>

                <Tabs defaultActiveKey={"user-info"} >
                    <Tab eventKey={"user-info"} title="User Information">
                        <Stack gap={5}>
                            <div style={{width: 300}}></div>

                            <Stack direction="horizontal" gap={5}>
                                <p><b>First Name:</b> {user.firstName}</p>
                                <p><b>Last Name:</b> {user.lastName}</p>
                            </Stack>

                            <p><b>Email:</b> {user.email}</p>

                            <Stack direction="horizontal" gap={5}>
                                <p><b>Username:</b> {user.username}</p>
                                <p><b>Created At:</b> {user.createdAt.split('T')[0]}</p>  
                            </Stack>
                                        
                        </Stack>
                    </Tab>
                    <Tab variant="contained" icon={<i className="bi bi-person-fill"   style={{ fontsize: 24}}/>} label='Your information'/>
                    <Tab variant="contained" icon={<i className="bi bi-star-fill"     style={{ fontsize: 24}}/>} label='Ratings'/>
                    <Tab variant="contained" icon={<i className="bi bi-bookmark-fill" style={{ fontsize: 24}}/>} label='Bookmarks'/>
                    <Tab variant="contained" icon={<i className="bi bi-clock-history" style={{ fontsize: 24}}/>} label='History'/>
                    <Tab variant="contained" icon={<i className="bi bi-gear-fill"     style={{ fontsize: 24}}/>} label='Settings'/>
                </Tabs> 
                

            </Stack>
   
        </div>
    )
}

export default UserPage;