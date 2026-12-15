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
export function BookmarkedTitles({user}) {
    
    return(
        <div>
            <Card/>
        </div>
    );
}

export function BookmarkedPersons({user}) {

    return(
        <div>
            <Card/>
        </div>
    );
}

/*              Ratings page             */

export function RatingsPage({user}) {
    // Card with title img, name, user's rating of title

    return(
        <div>
            <p>Hello from User.jsx - RatingsPage</p>
        </div>
    );
}

/*              Edit user page/functionality             */

export function EditUser({user}) {
    // Change: first_name, last_name, email -> update_user function
    // Change: password -> update_user_password function
}

export function ChangePassword({user}) {

}

export default UserOverview