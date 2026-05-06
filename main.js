const API_URL = 'https://api.freeapi.app/api/v1/public/randomjokes/joke/random';

const jokeContent = document.getElementById('joke-content');
const jokeId = document.getElementById('joke-id');
const newJokeBtn = document.getElementById('new-joke-btn');
const btnText = document.getElementById('btn-text');
const loader = document.getElementById('loader');
const copyBtn = document.getElementById('copy-btn');
const toast = document.getElementById('toast');
const jokeCard = document.getElementById('joke-card');

async function fetchJoke() {
    // UI State: Loading
    setLoading(true);
    jokeCard.style.opacity = '0.5';
    jokeCard.style.transform = 'scale(0.98)';

    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (result.success && result.data) {
            displayJoke(result.data);
        } else {
            jokeContent.innerText = "Oops! Couldn't find a joke. Try again.";
        }
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeContent.innerText = "Connection lost. Check your internet.";
    } finally {
        setLoading(false);
        jokeCard.style.opacity = '1';
        jokeCard.style.transform = 'scale(1)';
    }
}

function displayJoke(data) {
    jokeContent.innerText = data.content;
    jokeId.innerText = `JOKE #${data.id || 'N/A'}`;
    
    // Simple animation effect
    jokeContent.classList.remove('fade-in');
    void jokeContent.offsetWidth; // Trigger reflow
    jokeContent.classList.add('fade-in');
}

function setLoading(isLoading) {
    if (isLoading) {
        btnText.style.display = 'none';
        loader.style.display = 'block';
        newJokeBtn.disabled = true;
    } else {
        btnText.style.display = 'block';
        loader.style.display = 'none';
        newJokeBtn.disabled = false;
    }
}

function copyToClipboard() {
    const text = jokeContent.innerText;
    navigator.clipboard.writeText(text).then(() => {
        showToast();
    });
}

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Event Listeners
newJokeBtn.addEventListener('click', fetchJoke);
copyBtn.addEventListener('click', copyToClipboard);

// Initial Fetch
window.addEventListener('DOMContentLoaded', fetchJoke);

// Add some CSS class via JS for animation
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeIn 0.5s ease-out forwards;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
