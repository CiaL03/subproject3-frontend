// Imports
import { getPersonPoster, getTitlePoster } from '../api/tmdb';
import { load } from '../api/fetch';
import '../css/Card.css'
import { useEffect, useState } from 'react'

const placeholder = '/img_not_found.png'


export function Poster({img_src, id, type, alt, className}) {
    const [src, setSrc] = useState(img_src);
    let getImg = null

    if(type === 'persons') getImg = getPersonPoster;
    else getImg = getTitlePoster;

    async function handleError() {
        if (src === placeholder) return;

        const img_url = await getImg(id);

        if (img_url !== null && img_url !== src) setSrc(img_url);
        else setSrc(placeholder);
    }

    useEffect(() => {
        async function load_img() {
            let img_url = null;
            if (img_src === undefined && type !== 'persons') {
                const title = await load('/api/titles/' + id);
                if(title) img_url = title.posterUrl; 
            }
            
            if(!img_url) img_url = await getImg(id);

            setSrc(img_url || placeholder);
        }
        if (!img_src) load_img();
    }, [img_src, id, type, getImg]);

    return <img className={className} src={src} alt={alt} onError={handleError}/>;
}

function Card({img_src, header, extra, footnote, id, type}) {
    return(
        <div className="card text-start" title={header}>
            <div className='card-top'>
                <Poster className='card-img' img_src={img_src} id={id} type={type} alt={header}/>
            </div> 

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