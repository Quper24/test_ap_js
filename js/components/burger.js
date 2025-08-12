
const mainMenuEl = document.querySelector('.main-menu')

export default function initBurger() {
    const buttonBurgerEl = document.querySelector('.header__catalog-btn')   
    buttonBurgerEl.addEventListener('click', function() {
        mainMenuEl.classList.add('main-menu--active')
    })
    
    const buttonCloseBurgerEl = document.querySelector('.main-menu__close')
    buttonCloseBurgerEl.addEventListener('click', function() {
        mainMenuEl.classList.remove('main-menu--active')
        })
}


