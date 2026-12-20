
export async function changePassword(url, options) {
    try {
            const res = await fetch('http://localhost:3000' + url, options);

            if(!res.ok) {

                if (res.status === 403 || res.status === 400) {
                    return res.status;
                } 
                throw new Error("Error: " + res.status);
            }

            return 200;
        } catch (error) {
            console.log(error);
        }
    
}

export async function createRating(url, options) {
    try {
        const res = await fetch('http://localhost:3000' + url, options);

        if(!res.ok) {
            throw new Error("Error: " + res.status);
        }

        return res.status;
    } catch (error) {
        console.log(error);
    }
}

export async function createBookmark(url, options) {
    try {
        const res = await fetch('http://localhost:3000' + url, options);

        if(!res.ok) {
            throw new Error("Error: " + res.status);
        }

        return res.status;
    } catch (error) {
        console.log(error);
    }
}