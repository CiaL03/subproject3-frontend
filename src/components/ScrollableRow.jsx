import { Tabs, Tab } from '@mui/material';
import Card from './Card';
import { Link } from 'react-router';

function ScrollableRow({ items, cardType }) {
   
    return(
        <div>
            <Tabs variant='scrollable' scrollButtons value={false} sx={{ maxWidth: "90vw"}}> 
                {items.map((i) => {
                    const id = i.url.split('/').pop();
                    return <Tab sx={{ justifyContent: 'flex-start'}}
                            key={i.url} component={Link} 
                            to={'/' + cardType + '/' + id} 
                            label={
                                <Card 
                                    img_src={i.posterUrl} 
                                    header={i.primaryTitle || i.primaryName || i.name} 
                                    extra={(i.userRating ? "Rating: " + i.userRating: i.role || i.extra)} 
                                    footnote={i.footnote}
                                    id={i.url.split('/').pop()} 
                                    type={cardType}
                                />
                            }
                            />
                })}
            </Tabs>
        </div>
    )
}

export default ScrollableRow;