import { useState } from "react";

import { Rating, IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

function UserRating ({value, onChange}) {
    const [rateButton,   setRateButton] = useState(false);
    return (
        <div>
            {rateButton ? 
                <div>
                    <Rating value={value} onChange={(event, newValue) => {onChange(newValue ?? value); setRateButton(false)}} name='title-rating' max={10} size="large"></Rating>
                    <IconButton aria-label="delete rating" onClick={() => {onChange(0); setRateButton(false) }}>
                        <DeleteIcon/>
                    </IconButton>
                </div> : 
                <Rating value={value ? 1 : 0} onClick={() => setRateButton(true)} name='title-rating' max={1} size="large"></Rating>
            }
        </div>
    );
}

export default UserRating;