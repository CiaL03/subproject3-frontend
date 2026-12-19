
import { Stack, Tabs, Tab } from 'react-bootstrap'
import "bootstrap-icons/font/bootstrap-icons.min.css"
import { useState } from 'react';
import ScrollableRow from '../components/ScrollableRow';

import { loadOne, loadMultiple } from '../api/fetch';

function UserPage({ user }) {
    const [ratedTitles,         setRatedTitles]         =  useState([]);
    const [bookmarkedTitles,    setBookmarkedTitles]    =  useState([]);
    const [bookmarkedPersons,   setBookmarkedPersons]   =  useState([]);
    const [searcHistory,        setSearchHistory]       =  useState([]);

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

    function loadTab (key) { 
        if (key === "ratings"   && ratedTitles.length === 0)                                        loadRatedTitles(); 
        if (key === "bookmarks" && bookmarkedPersons.length === 0 && bookmarkedTitles.length === 0) loadBookmarks();
        if (key === "history"   && searcHistory.length === 0)                                       loadHistory();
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
                        {bookmarkedPersons.length === 0 ?   <p>No bookmarks yet...</p> : 
                                                            <>  
                                                                <p>Bookmarked Persons</p>
                                                                <ScrollableRow items={bookmarkedPersons} cardType={"persons"}/>
                                                                <p>Bookmarked Titles</p>
                                                                <ScrollableRow items={bookmarkedTitles} cardType={"titles"}/>
                                                            </> }
                    </Tab>
                    <Tab eventKey={"history"}   title={<><i className="bi bi-clock-history" style={{ fontSize: 24}}></i> History</>}>
                        {searcHistory.length === 0 ? <p>No history yet...</p> : searcHistory.map((h) => <p key={h.url}>{h.searchString}</p>) }

                    </Tab>
                    <Tab eventKey={"settings"}   title={<><i className="bi bi-gear-fill"     style={{ fontSize: 24}}></i> Settings</>}>
                        <p>RATINGS</p>
                    </Tab>
                </Tabs> 
                

            </Stack>
   
        </div>
    )
}

export default UserPage;