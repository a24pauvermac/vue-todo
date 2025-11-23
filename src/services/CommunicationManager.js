export async function getTodo(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const json = await response.json();
        console.log(json);
        return json;
    } catch (error) {
        console.error('Error fetching todo:', error);
    }
}
