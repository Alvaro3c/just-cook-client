// models.js

async function getRandomRecipe() {
    try {
        // Llamada al backend que hace la petición a Spoonacular
        const response = await fetch('/proyecto/api.php');

        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.status}`);
        }

        const data = await response.json();
        return data; // Devuelve el JSON tal cual lo devuelve Spoonacular
    } catch (error) {
        console.error('Error al obtener la receta:', error);
        return null;
    }
}

getRandomRecipe()
