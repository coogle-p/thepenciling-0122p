const generateBtn = document.getElementById('generate');
const dogImage = document.getElementById('dog-image');

function fetchRandomDogImage() {
    // Using place.dog as it's simple and reliable
    // Appending a timestamp to ensure a new image is fetched each time
    const imageUrl = 'https://place.dog/500/500?t=' + new Date().getTime();
    dogImage.src = imageUrl;
}

// Fetch a random image on initial page load
fetchRandomDogImage();

// Add a click event listener to the button to fetch a new image
generateBtn.addEventListener('click', fetchRandomDogImage);
