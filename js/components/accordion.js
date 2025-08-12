export function initAccordion() {
    const accrodionList = document.querySelectorAll('.accordion__btn')
    let activeBtn = null

    accrodionList.forEach(btn => {
        btn.addEventListener('click', function() {
        if (activeBtn && activeBtn !== btn) {
            activeBtn.classList.remove('accordion__btn--active')
        }      
        activeBtn = btn
        activeBtn.classList.toggle('accordion__btn--active')
    })
})
}