// Imports
import { getImg } from '../api/tmdb';
import '../css/Card.css'
import { useEffect, useState } from 'react'

const placeholder = '/img_not_found.png'


function Card({img_src, header, extra, footnote, id}) {
    const [src, setSrc] = useState(img_src);

    async function handleError() {
        const img_url = await getImg(id);
        setSrc(img_url || placeholder);
    }

    useEffect(() => {
        if(!img_src){
            getImg(id).then(img_url => setSrc(img_url || placeholder));
        }
    }, [img_src, id]);

    return(
        <div className="card">
            {src ? <div className='card-top'>
                <img
                    className="card-img"
                    src={src}
                    alt={header}
                    onError={handleError}
                />
            </div> : null}

            <div className='card-bottom'>
                <h3>{header}</h3>
                <p>{extra}</p>
            </div>

            <div className='card-footnote'>
                <p>{footnote}</p>
            </div>

        </div>
    );
}

export default Card