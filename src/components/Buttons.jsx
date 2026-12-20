// Imports
import { IconButton } from "@mui/joy";
import { Bookmark, BookmarkBorder } from "@mui/icons-material";

export function BookmarkButton({value, handleClick}) {
    return(
        <IconButton onClick={() => { handleClick(!value)}} size="lg">
            {value ? <Bookmark/> : <BookmarkBorder/>}
        </IconButton>
    );
}