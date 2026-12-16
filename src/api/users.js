export async function getUser(user_path) {
    try {
        const res = await fetch(`http://localhost:3000${user_path}`, {
        credentials: 'include'
        });

        if (!res.ok) {
            return null;
        }

        return await res.json();
    } catch (error) {
        console.error(error);
        return null;
    }
    
}