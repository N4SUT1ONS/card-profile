//satu fungsi untuk mobile menu
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
    //Tuggle class.hidden (jika ada dihapus,jika tidak ada ditambahkan)
    mobileMenu.classList.toggle("hidden");
})

function toggleMenu() {
    mobileMenu.classList.add('hidden');
}

//fungsi untuk kontak from
const contactForm = document.getElementById('contactform');
contactForm.addEventListener('submit', function (e) {


    e.preventDefault();

    const nama = document.getElementById('nameinput').value;

    alert('Terima kasih ${nama}!` pesan anda telah dikirim (Simulasi).');

    contactForm.reset();
});

//efek nafbar saat scroll
window.addEventListener('submit', function (e) {
    const navbar = document.getElementsById('navbar');
    if (this.window.scrolly > 50){
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});


