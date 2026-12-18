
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
                    <Tab eventKey={"user-info"} title={<><i class="bi bi-person-fill" style={{ fontsize: 24}}></i> User Info</>}>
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
                    <Tab eventKey={"ratings"}   title={<><i class="bi bi-star-fill"     style={{ fontsize: 24}}></i> Ratings</>}>
                        <p>RATINGS</p>
                    </Tab>
                    <Tab eventKey={"bookmarks"}   title={<><i class="bi bi-bookmark-fill" style={{ fontsize: 24}}></i> Bookmarks</>}>
                        <p>RATINGS</p>
                    </Tab>
                    <Tab eventKey={"history"}   title={<><i class="bi bi-clock-history" style={{ fontsize: 24}}></i> History</>}>
                        <p>RATINGS</p>
                    </Tab>
                    <Tab eventKey={"settings"}   title={<><i class="bi bi-gear-fill"     style={{ fontsize: 24}}></i> Settings</>}>
                        <p>RATINGS</p>
                    </Tab>
                </Tabs> 
                

            </Stack>
   
        </div>
    )
}

export default UserPage;