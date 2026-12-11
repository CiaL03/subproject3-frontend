// Imports
import Card from './Card.jsx';
import { Outlet, useParams } from 'react-router';

/*              User page             */

export function UserOverview({user}) {
    // Username + EditUser button
    // Member since [created_at]
    // No. bookmarks
    // No. ratings

    const { uconst } = useParams();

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
            <Outlet/>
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
export function Bookmarks({user}) {
    // 2 views: Bookmarked titles & Bookmarked persons

    return(
        <div>
            <p>Hello from User.jsx - Bookmarks</p>
        </div>
    );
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

export function Ratings({user}) {
    // Card with title img, name, user's rating of title

    return(
        <div>
            <p>Hello from User.jsx - Ratings</p>
        </div>
    );
}

/*              Edit user page/functionality             */

function EditUser({user}) {
    // Change: first_name, last_name, email -> update_user function
    // Change: password -> update_user_password function
}

export default UserOverview