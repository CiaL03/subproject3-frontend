import { Link } from 'react-router';

import { Tabs, Tab } from '@mui/material';

import Card from './Card';

function ScrollableRow({ items, cardType, card }) {
   
    return(
        <div>
            <Tabs variant='scrollable' scrollButtons value={false} sx={{ maxWidth: "90vw"}}> 
                {items.map((i) => {
                    const id = i.id || i.url.split('/').pop();
                    return <Tab sx={{ justifyContent: 'flex-start'}}
                            key={i.url} component={Link} 
                            to={i.link || '/' + cardType + '/' + id} 
                            label={ card ? card(i) :
                                <Card 
                                    img_src={i.posterUrl} 
                                    header={i.primaryTitle || i.primaryName || i.name} 
                                    extra={(i.userRating ? "Rating: " + i.userRating: i.role || i.extra)} 
                                    footnote={i.footnote}
                                    id={id} 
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