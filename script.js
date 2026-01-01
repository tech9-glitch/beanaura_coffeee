
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

const filterBtns = document.querySelectorAll('.btn-filter');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        productCards.forEach(card => {
            if(filter === 'all' || card.dataset.category === filter){
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

let slideIndex = 0;
const slides = document.querySelectorAll('.hero-slide');

function showSlides(){
    slides.forEach((s,i) => s.classList.remove('active'));
    slides[slideIndex].classList.add('active');
    slideIndex = (slideIndex + 1) % slides.length;
}
setInterval(showSlides, 4000);
