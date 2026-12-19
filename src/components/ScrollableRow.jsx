import { Tabs, Tab } from '@mui/material';
import Card from './Card';

function ScrollableRow({ items, cardType }) {
    return(
        <div>
            <Tabs variant='scrollable' scrollButtons value={false} sx={{ maxWidth: "90vw"}}> 
                {items.map((i) => <Tab key={i.url} label={<Card img_src={i.posterUrl} header={i.primaryTitle || i.primaryName} id={i.url.split('/').pop()} type={cardType}/>}/>)}
            </Tabs>
        </div>
    )
}

export default ScrollableRow;