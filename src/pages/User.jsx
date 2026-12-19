
import { Stack, Tabs, Tab, Form, Button, Modal } from 'react-bootstrap'
import "bootstrap-icons/font/bootstrap-icons.min.css"
import { useState } from 'react';
import ScrollableRow from '../components/ScrollableRow';
import { useNavigate } from 'react-router';

import { loadOne, loadMultiple, deleteSomething } from '../api/fetch';

function UserPage({ user }, handleLogOut ) {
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
                    <Tab eventKey={"ratings"} title={<><i className="bi bi-star-fill"     style={{ fontSize: 24}}></i> Ratings</>}>
                        {ratedTitles.length === 0 ? <p>No ratings yet...</p> : <ScrollableRow items={ratedTitles} cardType={"titles"}/> }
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
                            <>
                                <Button onClick={checkAll}>{toDelete.length === searcHistory.length ? 'Deselect All' : 'Select All'}</Button>
                                {(toDelete.length > 0 && toDelete.length !== searcHistory.length) && <Button  variant='danger' onClick={() => setShow(true)}>Delete Selected</Button>} 
                                {(toDelete.length === 0 || toDelete.length === searcHistory.length) && <Button onClick={() => setShowAll(true)} variant='danger'>Delete ALL</Button>}
                                
                                 {/* modal */}
                                <Modal show={showAll} onHide={() => setShowAll(false)}>
                                    <Modal.Header closeButton>
                                        <Modal.Title>Delete ENTIRE Search History ?</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body>Are you sure you want to delete your search history ? This cannot be undone.</Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="secondary" onClick={() => setShowAll(false)}>
                                            Cancel
                                        </Button>
                                        <Button variant="danger" onClick={deleteAllHistory}>
                                            Yes, delete all
                                        </Button>
                                    </Modal.Footer>
                                </Modal>

                                <Modal show={show} onHide={() => setShow(false)}>
                                    <Modal.Header closeButton>
                                        <Modal.Title>Delete items from Search History ?</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body>Are you sure you want to delete {toDelete.length} item(s) from your search history ? This cannot be undone.</Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="secondary" onClick={() => setShow(false)}>
                                            Cancel
                                        </Button>
                                        <Button variant="danger" onClick={deleteHistory}>
                                            Yes, delete
                                        </Button>
                                    </Modal.Footer>
                                </Modal>

                                {searcHistory.map((h) => (
                                   <Form.Check key={h.url} type='checkbox' id={h.url} onChange={checkBoxHandler} checked={toDelete.includes(h.url)} label={h.createdAt.split('.')[0].replace('T', ' ') + ' | ' + h.searchString}/>
                                ))}
                            </>
                        
                        }
                    </Tab>
                    <Tab eventKey={"settings"}   title={<><i className="bi bi-gear-fill"     style={{ fontSize: 24}}></i> Settings</>}>
                        <Stack gap={5}>
                            <Stack direction='horizontal' gap={5}>
                                {/* TODO: implement this  */}
                                <Button size='lg'>Change User Details</Button>
                                {/* TODO: implement this  */}
                                <Button size='lg' onClick={() => navigate('change-password')}>Change Password</Button>
                            </Stack>
                            <Button variant='danger' onClick={() => setShowDeleteUser(true)}>DELETE ACCOUNT</Button>
                        </Stack>

                        <Modal show={showDeleteUser} onHide={() => setShowDeleteUser(false)}>
                            <Modal.Header closeButton>
                                <Modal.Title>Delete user account ?</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>Are you sure you want to delete your account ? This cannot be undone.</Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={() => setShowDeleteUser(false)}>
                                    Cancel
                                </Button>
                                <Button variant="danger" onClick={deleteUser}>
                                    Yes, delete
                                </Button>
                            </Modal.Footer>
                        </Modal>

                        

                    </Tab>
                </Tabs> 
                

            </Stack>
   
        </div>
    )
}

export default UserPage;