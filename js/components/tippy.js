export default function initTippy(cardEl) {
    const tooltipTrigger = cardEl.querySelector('.tooltip__btn')

    const tooltipContent = cardEl.querySelector('.tooltip__content')
    const clonedContent = tooltipContent.cloneNode(true);

    clonedContent.style.display = 'block'
    
    // innerHTML - работает, outerHTML - не работает. Сам DOM элемент передать - не работает.

    tippy(tooltipTrigger, {
      content: clonedContent,
      allowHTML: true,
    })
}