export async function getUser(user_path) {
    const res = await fetch(`http://localhost:3000${user_path}`, {
        credentials: 'include'
    });

    if (!res.ok) {
        return null;
    }

    return await res.json();
    
}