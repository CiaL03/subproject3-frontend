
export async function load(url, options) {
    try {
        const res = await fetch('http://localhost:3000' + url, options);
        if(!res.ok) throw new Error("Error: " + res.status);

        const data = await res.json();
        console.log(data);
        return data;
        
    } catch (error) {
        console.error(error);
        return;
    }
        
}



export async function deleteSomething(url) {
    try {
        const res = await fetch('http://localhost:3000' + url, { method: 'DELETE', credentials: 'include'});
        if(!res.ok) throw new Error("Error: " + res.status);

        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
    
}