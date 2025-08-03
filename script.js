const typed = new Typed('#typed-text', {
  strings: [
    "Hey love, it's your special day!",
    "We've crossed 2000+ beautiful days together 💑",
    "From school days to long distance — every moment is precious 💕",
    "This is just the beginning... Happy Birthday 🎉",
    "Hey love, it's your special day! 🎂",
    "We've crossed 2000+ beautiful days together 💑",
    "From school days to long distance — every moment is precious 💕",
    "Remember our Kathmandu days? Best 3 months ever ✨",
    "Even when miles apart, you're in my heart 💗",
    "You light up my world just like this screen is glowing now 😄",
    "You’re not just my girlfriend, you’re my home 🏠",
    "Each day with you is a page of our beautiful story 📖",
    "From silly selfies to deep talks... I love it all ❤️",
    "I love your laugh, your eyes, and even your drama 😜",
    "You're my peace in chaos, my sunshine in rain 🌈",
    "Happy Birthday my cutie, my constant, my forever 💝"
  ],
  typeSpeed: 50,
  backSpeed: 25,
  backDelay: 2000,
  loop: true
});
document.getElementById('surpriseBtn').addEventListener('click', () => {
  const surprise = document.getElementById('surprise');
  surprise.style.display = 'block';
  
});
const toggleButton = document.getElementById('toggleTheme');
const body = document.body;

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  toggleButton.textContent = '☀️';
} else {
  body.classList.add('light-mode');
}

toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  body.classList.toggle('light-mode');

  if (body.classList.contains('dark-mode')) {
    toggleButton.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    toggleButton.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});