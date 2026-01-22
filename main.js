const nicknameDisplay = document.getElementById('nickname-display');
const generateBtn = document.getElementById('generate-btn');

const adjectives = [
    'Happy', 'Silly', 'Clever', 'Brave', 'Funny', 'Kind', 'Quick', 'Wise', 'Lucky', 'Shy',
    'Gentle', 'Proud', 'Quiet', 'Witty', 'Sunny', 'Daring', 'Calm', 'Eager', 'Jolly', 'Fancy'
];

const nouns = [
    'Cat', 'Dog', 'Fox', 'Lion', 'Panda', 'Koala', 'Tiger', 'Bear', 'Rabbit', 'Eagle',
    'Whale', 'Shark', 'Penguin', 'Dolphin', 'Owl', 'Wolf', 'Dragon', 'Phoenix', 'Unicorn', 'Griffin'
];

function generateNickname() {
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    const nickname = `${randomAdjective} ${randomNoun}`;
    nicknameDisplay.textContent = nickname;
}

// Generate a nickname on initial page load
generateNickname();

// Add a click event listener to the button to generate a new nickname
generateBtn.addEventListener('click', generateNickname);