// Imports
import Card from './Card.jsx';

export async function getUser(user_path) {
    const res = await fetch(`http://localhost:3000${user_path}`, {
        credentials: 'include'
    });

    if (!res.ok) {
        return null;
    }

    return await res.json();
    
}

/*              User page             */

export function UserOverview({user}) {
    // Username + EditUser button
    // Member since [created_at]
    // No. bookmarks
    // No. ratings

    return(
        <div>
            <Card/>
            <p>
                Username + EditUser button
                Member since: [created_at]
                No. bookmarks
                No. ratings
            </p>
            <BookmarkOverview/>
            <RatingsOverview/>
        </div>
    );
}

/*              User page components             */

// Overview of recent bookmarks
function BookmarkOverview({user}) {

}

// Overview of recent ratings
function RatingsOverview({user}) {

}

/*              Bookmarks page             */

// TODO: Figure out how to display/set up the Bookmarks-page. The page should have 2 views/tabs: 1 for bookmarked titles and 1 for bookmarked persons
function Bookmarks({user}) {
    // 2 views: Bookmarked titles & Bookmarked persons
}

// TODO: Add BookmarkedTitle and BookmarkedPerson components to Bookmarks component above
function BookmarkedTitle({user}) {
    
    return(
        <div>
            <Card/>
        </div>
    );
}

function BookmarkedPerson({user}) {

    return(
        <div>
            <Card/>
        </div>
    );
}

/*              Ratings page             */

function Ratings({user}) {
    // Card with title img, name, user's rating of title
}

/*              Edit user page/functionality             */

function EditUser({user}) {
    // Change: first_name, last_name, email -> update_user function
    // Change: password -> update_user_password function
}

export default UserOverview