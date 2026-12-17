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

export async function logOut() {

    await fetch(`http://localhost:3000/api/auth/token`, {
        method:         'DELETE',
        credentials:    'include'});

}