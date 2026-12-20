
import { Stack, Tabs, Tab, Form, Button } from 'react-bootstrap'
import "bootstrap-icons/font/bootstrap-icons.min.css"
import { useState } from 'react';
import ScrollableRow from '../components/ScrollableRow';
import { useNavigate } from 'react-router';

import { loadOne, loadMultiple, deleteSomething } from '../api/fetch';
import AreYouSureModal from '../components/AreYouSureModal';

import '../css/Buttons.css'
import '../css/User.css'

function UserPage({ user , handleLogOut } ) {
    const [ratedTitles,         setRatedTitles]         =  useState([]);
    const [bookmarkedTitles,    setBookmarkedTitles]    =  useState([]);
    const [bookmarkedPersons,   setBookmarkedPersons]   =  useState([]);
    const [searcHistory,        setSearchHistory]       =  useState([]);
    const [toDelete,            setToDelete]            =  useState([]);
    const [showAll,             setShowAll]             =  useState(false);
    const [show,                setShow]                =  useState(false);
    const [showDeleteUser,      setShowDeleteUser]      =  useState(false);

    const navigate                                      = useNavigate();
    async function  loadRatedTitles() {
        const ratings = await loadMultiple(user.url + '/ratings', { credentials: 'include'});
        const combined = []
        for (const rating of ratings) {
            const titleInfo = await loadOne(rating.title);
            if(titleInfo) combined.push({...titleInfo, userRating: rating.rating, lastChange: rating.lastChange});
        }
        setRatedTitles(combined);
    }
    async function loadBookmarks() {
        const bookmarkPerson = await loadMultiple(user.url + '/bookmarks/persons', { credentials: 'include'});
        const bookmarkTitle = await loadMultiple(user.url + '/bookmarks/titles', { credentials: 'include'});

        setBookmarkedPersons(bookmarkPerson);
        setBookmarkedTitles(bookmarkTitle);
    }

    async function loadHistory() {
        const searchHistory = await loadMultiple(user.url + '/search-history', { credentials: 'include'});

        setSearchHistory(searchHistory);

    }

    async function deleteUser() {
        setShowDeleteUser(false);
        const deleted = await deleteSomething(user.url);
        if (deleted) {
            handleLogOut();
            navigate('/');
        }
    }

    function loadTab (key) { 
        if (key === "ratings"   && ratedTitles.length === 0)                                        loadRatedTitles(); 
        if (key === "bookmarks" && bookmarkedPersons.length === 0 && bookmarkedTitles.length === 0) loadBookmarks();
        if (key === "history"   && searcHistory.length === 0)                                       loadHistory();
    }

    function checkBoxHandler(e) {
        let isSelected = e.target.checked;
        let url = e.target.id;
        if (isSelected) {
            setToDelete([...toDelete, url])
        } else {
            setToDelete(toDelete.filter((u) => u !== url));
        }
    }

    function checkAll() {
        if(toDelete.length === searcHistory.length) setToDelete([]);
        else setToDelete(searcHistory.map((h) => h.url));
    }

    async function deleteHistory () {
        setShow(false);
        for(const url of toDelete) {
            await deleteSomething(url);
        }
        setToDelete([]);
        loadHistory();
    }

    async function deleteAllHistory() {
        setShowAll(false);
        await deleteSomething(user.url + '/search-history');
        setToDelete([]);
        loadHistory();
    }
    return (
        <div>
            <Stack  className='align-items-center' gap={5}>

                <h2>Hello, {user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)}!</h2>

                <Tabs defaultActiveKey={"user-info"} 
                      onSelect={loadTab}   
                >
                    <Tab eventKey={"user-info"} title={<><i className="bi bi-person-fill" style={{ fontSize: 24}}></i> User Info</>}>
                        <Stack gap={5}>
                            <h3 className="d-flex justify-content-center">USER INFORMATION</h3>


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
                    <Tab eventKey={"ratings"} title={<><i className="bi bi-star-fill"     style={{ fontSize: 24}}></i> Ratings</>}>
                        <Stack>
                            <h3 className="d-flex justify-content-center">USER'S RATINGS</h3>

                            {ratedTitles.length === 0 ? <p>No ratings yet...</p> : <ScrollableRow items={ratedTitles} cardType={"titles"}/>}
                        </Stack> 
                    </Tab>
                    <Tab eventKey={"bookmarks"}   title={<><i className="bi bi-bookmark-fill" style={{ fontSize: 24}}></i> Bookmarks</>}>
                        {bookmarkedPersons.length === 0 && bookmarkedTitles.length === 0 ?   
                            <p>No bookmarks yet...</p> : 
                            <>  
                                <p>Bookmarked Persons</p>
                                <ScrollableRow items={bookmarkedPersons} cardType={"persons"}/>
                                <p>Bookmarked Titles</p>
                                <ScrollableRow items={bookmarkedTitles} cardType={"titles"}/>
                            </> }
                    </Tab>
                    <Tab eventKey={"history"}   title={<><i className="bi bi-clock-history" style={{ fontSize: 24}}></i> History</>}>
                        {searcHistory.length === 0 ? 
                            <p>No history yet...</p> : 
                            <Stack gap={2}>
                                <h3 className="d-flex justify-content-center">SEARCH HISTORY</h3>
                                <Stack gap={3} direction='horizontal' className="history-row justify-content-center">  
                                    <Button className='button' onClick={checkAll}>{toDelete.length === searcHistory.length ? 'Deselect All' : 'Select All'}</Button>
                                    {(toDelete.length > 0 && toDelete.length !== searcHistory.length) && <Button className='button' variant='danger' onClick={() => setShow(true)}>Delete Selected</Button>} 
                                    {(toDelete.length === 0 || toDelete.length === searcHistory.length) && <Button className='button' onClick={() => setShowAll(true)} variant='danger'>Delete ALL</Button>}
                                </Stack>
                                
                                 {/* modal */}
                                <AreYouSureModal showBool={showAll} showFunction={setShowAll} onClickFunction={deleteAllHistory} whatToDelete={'your ENTIRE search history'}/>

                                <AreYouSureModal showBool={show} showFunction={setShow} onClickFunction={deleteHistory} whatToDelete={toDelete.length + ' item(s) from your search history'}/>


                                {searcHistory.map((h) => (
                                   <Form.Check key={h.url} type='checkbox' id={h.url} onChange={checkBoxHandler} checked={toDelete.includes(h.url)} label={h.createdAt.split('.')[0].replace('T', ' ') + ' | ' + h.searchString}/>
                                ))}
                            </Stack>
                        
                        }
                    </Tab>
                    <Tab eventKey={"settings"}   title={<><i className="bi bi-gear-fill"     style={{ fontSize: 24}}></i> Settings</>}>
                        <Stack gap={5}>
                            <Stack direction='horizontal' gap={5}>
                                <Button size='lg' onClick={() => navigate('edit-user')}>Change User Details</Button>
                                <Button size='lg' onClick={() => navigate('change-password')}>Change Password</Button>
                            </Stack>
                            <Button variant='danger' onClick={() => setShowDeleteUser(true)}>DELETE ACCOUNT</Button>
                        </Stack>

                        <AreYouSureModal showBool={showDeleteUser} showFunction={setShowDeleteUser} onClickFunction={deleteUser}  whatToDelete={'your ACCOUNT'}/>

                    </Tab>
                </Tabs> 
                

            </Stack>
   
        </div>
    )
}

export default UserPage;