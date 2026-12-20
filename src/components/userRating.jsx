import { Rating, IconButton } from "@mui/material";
import { useState } from "react";
import { Close } from "@mui/icons-material";

function UserRating ({value, onChange}) {
    const [rateButton,   setRateButton] = useState(false);
    return (
        <div>
            {rateButton ? 
                <div>
                    <Rating value={value} onChange={(event, newValue) => onChange(newValue)} name='title-rating' max={10} size="large"></Rating>
                    <IconButton aria-label="close" onClick={() => setRateButton(false)}>
                        <Close/>
                    </IconButton>
                </div> : 
                <Rating onClick={() => setRateButton(true)} name='title-rating' max={1} size="large"></Rating>
            }
        </div>
    );
}

export default UserRating;