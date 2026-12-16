const api_key = '191f299a81baf1dd6504e9f13be31819';
const img_url = 'http://image.tmdb.org/t/p/w185';
const URL     = 'http://api.themoviedb.org/3/find/';

export async function getImg(id) {
    try {
        const res = await fetch(`${URL}${id}?external_source=imdb_id&api_key=${api_key}`);

        if (!res.ok) {
            return;
        }

        const data = await res.json();

        let path = null;
        if (data.movie_results.length > 0) path = data.movie_results[0].poster_path;
        else if (data.tv_results.length > 0) path = data.tv_results[0].poster_path;
        else if (data.person_results.length > 0 && data.person_results[0].profile_path !== null) path = data.person_results[0].profile_path;
        if (path === null) {
            return null;
        }
        return(img_url + path);
    } catch (error) {
        console.log(error);
        return null;
    }
}

