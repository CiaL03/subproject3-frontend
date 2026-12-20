import { tmdb_token } from "./token";

const img_url       = 'https://image.tmdb.org/t/p/w185';
const URL_find      = 'https://api.themoviedb.org/3/find/';
const URL_person    = 'https://api.themoviedb.org/3/person/';
const URL_tmdb      = 'https://api.themoviedb.org/3/';


async function getId(id) {
    try {
        const res = await fetch(`${URL_find}${id}?external_source=imdb_id`, {
            headers: {
                Authorization: `Bearer ${tmdb_token}`
            }});

        if (!res.ok) {
            return null;
        }

        const data = await res.json();

        return data;

    } catch (error) {
        console.error(error);
        return null;
    }

}


async function getTconst(title) {
    try {
        const res = await fetch(`${URL_tmdb}${title.media_type}/${title.id}/external_ids`, {
            headers: {
                Authorization: `Bearer ${tmdb_token}`
            }});

        if (!res.ok) {
            throw new Error('Status =' + res.status);
        }

        const data = await res.json();
        return data.imdb_id;

    } catch (error) {
        console.error(error);
        return null;
    }

}

export async function getTitlePoster(tconst) {
    try {

        const findTitle = await getId(tconst);

        if(findTitle === null) return null;

        let path = null;
        if (findTitle.movie_results.length > 0) 
            path = findTitle.movie_results[0].poster_path;

        else if (findTitle.tv_results.length > 0) 
            path = findTitle.tv_results[0].poster_path;

        else if (findTitle.tv_episode_results.length > 0)
            path = findTitle.tv_episode_results[0].still_path;
        
        if (path === null) {
            return null;
        }

        return(img_url + path);

    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function getPersonPoster(nconst) {
    try {
        const findPerson = await getId(nconst);
        if (findPerson === null || findPerson.person_results.length === 0) return null;

        const path = findPerson.person_results[0].profile_path;
        if (path === null){
            return null;
        }

        return (img_url + path);

    } catch (error) {
        console.error('Error: ' + error.message);
        return null;
    }
}

export async function getPersonImg(nconst) {
    try {
        const findPerson = await getId(nconst);
        if (findPerson === null || findPerson.person_results.length === 0) return [];

        const id = findPerson.person_results[0].id;
        

        const res = await fetch(`${URL_person}${id}/images`, {
            headers: {
                Authorization: `Bearer ${tmdb_token}`
            }});

        if (!res.ok) throw new Error('Status =' + res.status);

        const data = await res.json();
        return data.profiles;
        
    } catch(error) {
        console.error("Error: " + error.message);
        return [];
    }
}


export async function getKnownFor(nconst) {
    try {
        const findPerson = await getId(nconst);
        if (findPerson === null || findPerson.person_results.length === 0) return [];

        const titles = [];
        for (const t of findPerson.person_results[0].known_for) {
            const tconst = await getTconst(t);
            if( !tconst) continue;
            titles.push({
                url: '/api/titles/' + tconst,
                primaryTitle: t.title || t.name,
                posterUrl: t.poster_path && img_url + t.poster_path
            })
        }

        return titles;
    } catch (error) {
        console.error("Error: " + error.message);
        return [];
    }
    
}