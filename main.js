const generateBtn = document.getElementById('generate');
const cuteImage = document.getElementById('cute-image');

function fetchRandomCuteImage() {
    // The Unsplash API URL for a random cute image
    const imageUrl = 'https://source.unsplash.com/random/500x500/?cute';

    // Fetch the image
    fetch(imageUrl)
        .then(response => {
            if (response.ok) {
                cuteImage.src = response.url;
            } else {
                console.error('Failed to fetch image:', response.statusText);
            }
        })
        .catch(error => {
            console.error('Error fetching image:', error);
        });
}

// Fetch a random image on initial page load
fetchRandomCuteImage();

// Add a click event listener to the button to fetch a new image
generateBtn.addEventListener('click', fetchRandomCuteImage);
