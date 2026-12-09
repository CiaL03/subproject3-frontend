// Imports
import { useEffect, useState } from 'react';
import Card from './Card.jsx';

/*              User page             */

export function UserOverview({user}) {
    // Username + EditUser button
    // Member since [created_at]
    // No. bookmarks
    // No. ratings

    return(
        <div>
            <div>
                <img src="/user_icon.png"/>
            </div>
            <div>
                <p>Username: {user.username}</p>
                <p>Member since: {user.created_at}</p>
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
    const [bookmarkPersons, setBookmarkPersons] = useState({});
    const URL = 'http://localhost:3000/'

    useEffect (() => {
        async function loadTitles() {
            try {
                const res = await fetch(`${URL}/${user.url}/bookmarks/titles`, {  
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
                const res = await fetch(`${URL}/${user.url}/bookmarks/persons`, {  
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
    const URL = 'http://localhost:3000/'

    useEffect (() => {
        async function loadRatings() {
            try {
                const res = await fetch(`${URL}/${user.url}/ratings`, {  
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
function BookmarkedPerson({user}) {
    return(
        <p>{JSON.stringify(user)}</p>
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
            {bookmarks.map((b) => <BookmarkedTitle bookmark={b} />)}
        </div>
    );
}

function BookmarkedPersons({ bookmarks }) {
    return(
        <div>
            {bookmarks.map((b) => <BookmarkedPerson bookmark={b} />)}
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
            {ratings.map((r) => <Rating rating={r} />)}
        </div>
    );
}

/*              Edit user page/functionality             */

function EditUser({user}) {
    // Change: first_name, last_name, email -> update_user function
    // Change: password -> update_user_password function
}

export default UserOverview