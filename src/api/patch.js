
export async function updateUser(url, options) {
    try {
        const res = await fetch('http://localhost:3000' + url, options)
        
        if (!res.ok) {
            if(res.status === 409 || res.status === 400) {
                return res.status
            }
            throw new Error("Error: " + res.status);
        }

        const data = await res.json();
        return data;


    } catch (error) {
        console.log(error);
    }
}