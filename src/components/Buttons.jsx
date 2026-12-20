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

export function BookmarkButton({value, handleClick}) {
    return(
        <IconButton onClick={() => { handleClick(!value)}} size="lg">
            {value ? <Bookmark/> : <BookmarkBorder/>}
        </IconButton>
    );
}


export default Buttons