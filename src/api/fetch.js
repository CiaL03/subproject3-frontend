
export async function loadOne(url, options) {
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

export async function loadMultiple(url, options) {
    try {
        const res = await fetch('http://localhost:3000' + url, options);
        if(!res.ok) throw new Error("Error: " + res.status);

        const data = await res.json();
        console.log(data.items)
        return data.items;
        
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function deleteSomething(url) {
    try {
        const res = await fetch('http://localhost:3000' + url, { method: 'DELETE', credentials: 'include'});
        if(!res.ok) throw new Error("Error: " + res.status);

        
    } catch (error) {
        console.error(error);
    }
    
}