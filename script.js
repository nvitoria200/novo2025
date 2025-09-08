document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.getElementById('greeting');
    const dynamicImage = document.getElementById('dynamicImage');
    const currentHour = new Date().getHours(); // Pega a hora atual do computador (0-23)

    let greetingText = '';
    let imageUrl = '';
    let altText = '';

    if (currentHour >= 5 && currentHour < 12) {
        greetingText = 'Bom dia!';
        imageUrl = 'manhã.png'; // Nome do arquivo da imagem de manhã
        altText = 'Xícara de café quente com vapor';
    } else if (currentHour >= 12 && currentHour < 18) {
        greetingText = 'Boa tarde!';
        imageUrl = 'tarde.png'; // Nome do arquivo da imagem de tarde
        altText = 'Pessoa em uma varanda com plantas, na luz do entardecer';
    } else {
        greetingText = 'Boa noite!';
        imageUrl = 'noite.png'; // Nome do arquivo da imagem de noite
        altText = 'Céu noturno com estrelas e uma Via Láctea dentro de um pote';
    }

    // Atualiza o texto da saudação
    greetingElement.textContent = greetingText;

    // Atualiza o src e alt da imagem
    dynamicImage.src = imageUrl;
    dynamicImage.alt = altText;
});