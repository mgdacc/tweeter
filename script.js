// Espera a que el DOM cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    
    const tweetInput = document.getElementById('tweet-input');
    const charCountLabel = document.getElementById('char-count');
    const tweetBtn = document.getElementById('tweet-btn');
    
    // Límite de caracteres
    const MAX_CHARS = 160;

    // Función que se llama cada vez que el usuario escribe
    function validateTweetInput() {
        const currentLength = tweetInput.value.length;
        const remainingChars = MAX_CHARS - currentLength;

        // Si estamos dentro del límite
        if (remainingChars >= 0) {
            charCountLabel.textContent = `${remainingChars} char remaining`;
            charCountLabel.classList.remove('error'); // Quitar estilo de error
            tweetBtn.disabled = false; // Habilitar botón
        } 
        // Si nos excedemos del límite
        else {
            // Mostrar un mensaje claro sobre el límite
            charCountLabel.textContent = `Limit exceeded by ${Math.abs(remainingChars)} chars`;
            charCountLabel.classList.add('error'); // Agregar estilo de error en rojo
            tweetBtn.disabled = true; // Deshabilitar botón para prevenir envío
        }
    }

    // Agregar el event listener al textarea
    tweetInput.addEventListener('input', validateTweetInput);
});