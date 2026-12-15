// Imports
import '../css/Card.css'
import { useState } from 'react'

const placeholder = '/img_not_found.png'


function Card({img_src, header, extra, footnote}) {
    const [src, setSrc] = useState(img_src || placeholder);

    function handleError() {
        console.log('no pic found')
    }

    return(
        <div className="card">
            {img_src ? <div className='card-top'>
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