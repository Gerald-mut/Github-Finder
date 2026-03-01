export async function getUsername(username) {
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);   
        if(!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
    
        }
        const data = await response.json();
        return data;
    } catch(error) {
        console.error(`Error fetching data: ${error.message}`);
        return null;
    }
}