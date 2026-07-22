const pages = [document.getElementById('hero-page'), document.getElementById('gift-page'), document.getElementById('diary-page')];
const diaryPhoto = document.getElementById('diary-photo');
const diaryQuote = document.getElementById('diary-quote');
const pageCounter = document.getElementById('page-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
let currentPage = 0;
let currentDiaryIndex = 0;

const diaryEntries = [
  { photo: 'assets/joy.jpg', quote: 'Your laughter turns ordinary moments into a warm, lasting treasure.', animation: 'pop-in' },
  { photo: 'assets/admiration.jpg', quote: 'Every smile from you lights a memory I hold close forever.', animation: 'fade-in' },
  { photo: 'assets/grace.jpg', quote: 'You make every ordinary day feel like a beautiful blessing.', animation: 'rotate-in' },
  { photo: 'assets/dreams.jpg', quote: 'Dreams are sweeter with you there, filling each page with hope.', animation: 'slide-up' },
  { photo: 'assets/warmth.jpg', quote: 'Your warmth is the glow that makes hearts feel safe and cherished.', animation: 'pop-in' },
  { photo: 'assets/strength.jpg', quote: 'Your quiet strength makes every moment brighter and more meaningful.', animation: 'fade-in' },
  { photo: 'assets/kindness.jpg', quote: 'Every act of your kindness becomes a lovely, unforgettable story.', animation: 'rotate-in' },
  { photo: 'assets/legacy.jpg', quote: 'This day is a page in the beautiful story only you can write.', animation: 'slide-up' },
  { photo: 'assets/inspiration.jpg', quote: 'You inspire smiles, courage, and the sweetest memories every day.', animation: 'pop-in' },
  { photo: 'assets/celebration.jpg', quote: 'Celebrating you feels like opening the most precious gift of all.', animation: 'fade-in' }
];

function setPage(index){
  pages.forEach((page,i)=> page.classList.toggle('page-visible', i===index));
  currentPage = index;
}

function updateDiary(){
  const entry = diaryEntries[currentDiaryIndex];
  diaryPhoto.src = entry.photo;
  diaryQuote.textContent = entry.quote;
  pageCounter.textContent = `${currentDiaryIndex + 1} / ${diaryEntries.length}`;
  diaryPhoto.className = '';
  diaryQuote.className = `diary-quote ${entry.animation}`;
  void diaryPhoto.offsetWidth;
  diaryPhoto.classList.add(entry.animation);
}

function showNextDiary(){
  currentDiaryIndex = (currentDiaryIndex + 1) % diaryEntries.length;
  updateDiary();
}

function showPrevDiary(){
  currentDiaryIndex = (currentDiaryIndex - 1 + diaryEntries.length) % diaryEntries.length;
  updateDiary();
}

const bgMusic = document.getElementById('bg-music');
const enterBtn = document.getElementById('enter-btn');
const giftBtn = document.getElementById('gift-btn');

function playBackgroundMusic() {
  if (!bgMusic) return;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      document.addEventListener('click', playBackgroundMusic, { once: true, passive: true });
      document.addEventListener('touchstart', playBackgroundMusic, { once: true, passive: true });
    });
  }
}

window.addEventListener('load', playBackgroundMusic);

enterBtn.addEventListener('click', () => {
  playBackgroundMusic();
  setPage(1);
});

giftBtn.addEventListener('click', () => {
  playBackgroundMusic();
  setPage(2);
});
nextBtn.addEventListener('click', showNextDiary);
prevBtn.addEventListener('click', showPrevDiary);

nextBtn.addEventListener('click', showNextDiary);
prevBtn.addEventListener('click', showPrevDiary);

updateDiary();

// Audio toggle control wiring
const audioToggle = document.getElementById('audio-toggle');
function updateAudioButton() {
  if (!audioToggle || !bgMusic) return;
  audioToggle.textContent = bgMusic.paused ? 'Play music' : 'Pause music';
  audioToggle.setAttribute('aria-pressed', (!bgMusic.paused).toString());
}

if (audioToggle) {
  audioToggle.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
    } else {
      bgMusic.pause();
    }
    updateAudioButton();
  });
  if (bgMusic) {
    bgMusic.addEventListener('play', updateAudioButton);
    bgMusic.addEventListener('pause', updateAudioButton);
    if (bgMusic.readyState >= 2) updateAudioButton();
    else bgMusic.addEventListener('loadedmetadata', updateAudioButton);
  }
}

// Hero sparkle animation
const heroHeader = document.querySelector('.hero-header h1');
if(heroHeader){
  heroHeader.innerHTML = heroHeader.textContent.split('').map((ch, i) => `<span style="animation-delay:${i*50}ms">${ch}</span>`).join('');
}

// Remove old unused sections if present
const oldGift = document.getElementById('gift-box');
if(oldGift) oldGift.remove();
const oldLayers = document.getElementById('layers');
if(oldLayers) oldLayers.remove();
