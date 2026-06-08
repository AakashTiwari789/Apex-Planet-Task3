const IMAGES = [
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
    'https://images.unsplash.com/photo-1660118248632-103511f9b337',
    'https://images.unsplash.com/photo-1684868265714-fd2300637c23',
    'https://images.unsplash.com/photo-1659489003434-7f9fbd41201b',
]

const carousel = document.getElementById('carousel-container');
const imgElement = document.getElementById('carousel-image');
let currIdx = 0;

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function updateCarousel() {
    imgElement.src = IMAGES[currIdx];
    console.log(`Displaying image ${currIdx + 1} of ${IMAGES.length}`);
}

prevBtn.addEventListener('click', () => {
    currIdx = (currIdx - 1 + IMAGES.length) % IMAGES.length;
    updateCarousel();
});

nextBtn.addEventListener('click', () => {
    currIdx = (currIdx + 1) % IMAGES.length;
    updateCarousel();
});

// Initialize the carousel with the first image
updateCarousel();

const setUpElement = document.getElementById('set-up');
const punchlineElement = document.getElementById('punchline');
const fetchBtn = document.getElementById('fetchBtn');

fetchBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const joke = await response.json();
        setUpElement.textContent = joke.setup;
        punchlineElement.textContent = joke.punchline;
    } catch (error) {
        console.error('Error fetching joke:', error);
        setUpElement.textContent = 'Failed to fetch joke. Please try again.';
        punchlineElement.textContent = '';
    }
});