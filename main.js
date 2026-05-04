const API_URL = 'https://api.freeapi.app/api/v1/public/quotes';
let quotes = [];
let currentIndex = -1;

const quoteContainer = document.querySelector('.quote-container');
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteTag = document.getElementById('quote-tag');
const nextBtn = document.getElementById('next-btn');
const copyBtn = document.getElementById('copy-btn');
const loader = document.getElementById('loader');

async function init() {
    await fetchInitialQuotes();
    showNextQuote();
    
    // Hide loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 800);
    }, 1000);
}

async function fetchInitialQuotes() {
    try {
        const response = await fetch(`${API_URL}?page=1&limit=20`);
        const result = await response.json();
        if (result.success) {
            quotes = result.data.data;
        }
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

function showNextQuote() {
    quoteContainer.classList.remove('active');
    
    setTimeout(() => {
        currentIndex++;
        
        // If we run out of quotes in the current batch, fetch more or loop
        if (currentIndex >= quotes.length) {
            currentIndex = 0;
            // Optionally fetch next page here
        }

        const quote = quotes[currentIndex];
        quoteText.textContent = `“${quote.content}”`;
        quoteAuthor.textContent = quote.author;
        quoteTag.textContent = quote.tags[0] || 'WISDOM';
        
        quoteContainer.classList.add('active');
        
        // Shift background orbs slightly for dynamic feel
        updateOrbs();
    }, 600);
}

function updateOrbs() {
    const orbs = document.querySelectorAll('.orb');
    orbs.forEach(orb => {
        const x = Math.random() * 40 - 20;
        const y = Math.random() * 40 - 20;
        orb.style.transform = `translate(${x}%, ${y}%)`;
    });
}

function copyToClipboard() {
    const text = `${quoteText.textContent} — ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(text).then(() => {
        const originalSvg = copyBtn.innerHTML;
        copyBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        setTimeout(() => copyBtn.innerHTML = originalSvg, 2000);
    });
}

nextBtn.addEventListener('click', showNextQuote);
copyBtn.addEventListener('click', copyToClipboard);

document.addEventListener('DOMContentLoaded', init);
