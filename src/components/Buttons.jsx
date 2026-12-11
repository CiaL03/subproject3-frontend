// Imports
import { useState } from "react";
import { IconButton } from "@mui/joy";
import { Bookmark, BookmarkBorder } from "@mui/icons-material";
// TODO: Add buttons: Bookmark x, rate title, cancel, go back, login, signup, etc.
function Buttons() {

    return(
        <div>

        </div>
    );
}

export function BookmarkButton() {
    const [isSaved, setIsSaved] = useState(false);

    function handleClick() {
        setIsSaved(!isSaved);
    }

    return(
        <IconButton onClick={handleClick} size="lg">
            {isSaved ? <Bookmark/> : <BookmarkBorder/>}
        </IconButton>
    );
}


export default Buttons