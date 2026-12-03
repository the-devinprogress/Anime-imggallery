const blackClover = document.querySelector('.black-clover');
const blackCloverCover = document.querySelector('.black-clover img:first-child');
blackCloverCover.addEventListener('click', function() {
    blackClover.classList.toggle('open');
});

const demon = document.querySelector('.demon');
const demonCover = document.querySelector('.demon img:first-child');
demonCover.addEventListener('click', function() {
    demon.classList.toggle('open');
});

const onepiece = document.querySelector('.one-piece');
const onepieceCover = document.querySelector('.one-piece img:first-child');
onepieceCover.addEventListener('click', function() {
    onepiece.classList.toggle('open');
});

const bleach = document.querySelector('.bleach');
const bleachCover = document.querySelector('.bleach img:first-child');
bleachCover.addEventListener('click', function() {
    bleach.classList.toggle('open');
});

const allPhotos = document.querySelectorAll('.gallery img')

let currentIndex = 0;

const lightboxImg = document.querySelector('#lightbox-img');
function showPhoto() {
    lightboxImg.src = allPhotos[currentIndex].src
}

const lightbox = document.querySelector('.lightbox');

allPhotos.forEach(function(photo, index) {
  photo.addEventListener('click', function() {
    currentIndex = index;
    showPhoto();
    lightbox.classList.add('active');
  });
});

const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const closeBtn = document.querySelector('.close');

nextBtn.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % allPhotos.length;
    showPhoto();
});

prevBtn.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + allPhotos.length) % allPhotos.length;
    showPhoto();
});

closeBtn.addEventListener('click', function() {
    lightbox.classList.remove('active');
    blackClover.classList.remove('open');
demon.classList.remove('open');
onepiece.classList.remove('open');
bleach.classList.remove('open');
    showPhoto();
});