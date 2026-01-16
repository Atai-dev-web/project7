// MODAL

const modal = document.querySelector('.modal')
const modalOpenButton = document.querySelector('#btn-get')
const modalCloseButton = document.querySelector('.modal_close')

let modalOpenedByScroll = false

const openModal = () => {
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    modal.style.display = 'none'
    document.body.style.overflow = ''
}

modalOpenButton.onclick = openModal
modalCloseButton.onclick = closeModal
modal.onclick = (event) => {
    if (event.target === modal) {
        closeModal()
    }
}

const showModalByScroll = () => {
    if (
        !modalOpenedByScroll &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
    ) {
        modalOpenedByScroll = true
        openModal()
        window.removeEventListener('scroll', showModalByScroll)
    }
}

window.addEventListener('scroll', showModalByScroll)

setTimeout(() => {
    openModal()
}, 10000)
