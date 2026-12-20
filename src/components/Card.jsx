// Imports
import { getPersonPoster, getTitlePoster } from '../api/tmdb';
import '../css/Card.css'
import { useEffect, useState } from 'react'
import { Stack } from 'react-bootstrap';

const placeholder = '/img_not_found.png'


function Card({img_src, header, extra, footnote, id, type}) {
    const [src, setSrc] = useState(img_src);
    let getImg = null;

    if(type === 'persons') getImg = getPersonPoster;
    else getImg = getTitlePoster;

    async function handleError() {
        if (src === placeholder) return;

        const img_url = await getImg(id);

        if (img_url !== null && img_url !== src) setSrc(img_url);
        else setSrc(placeholder);
    }

    useEffect(() => {
        if(!img_src){
            getImg(id).then(img_url => setSrc(img_url || placeholder));
        }
    }, [img_src, id, getImg]);

    return(
        <div className="card text-start" title={header}>
            {src ? <div className='card-top'>
                <img
                    className="card-img"
                    src={src}
                    alt={header}
                    onError={handleError}
                />
            </div> : null}

            <div className='card-bottom'>
                <h3 className='fs-5 text-truncate'>{header}</h3>
                <p>{extra}</p>
            </div>

            <div className='card-footnote'>
                <p>{footnote}</p>
            </div>

        </div>
    );
}

export default Card