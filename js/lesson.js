// PHONE CHECKER

const phoneInput = document.querySelector('#phone_input')
const phoneButton = document.querySelector('#phone_button')
const phoneResult = document.querySelector('#phone_result')

const regExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.innerHTML = 'OK'
        phoneResult.style.color = 'green'
    } else {
        phoneResult.innerHTML = 'ERROR'
        phoneResult.style.color = 'red'
    }
}


// TAB SLIDER

const tabContentBlocks = document.querySelectorAll('.tab_content_block')
const tabContentItems = document.querySelectorAll('.tab_content_item')
const tabContentItemsParent = document.querySelector('.tab_content_items')

let currentIndex = 0
let interval = null

const hideTabContent = () => {
    tabContentBlocks.forEach((block) => {
        block.style.display = 'none'
    })
    tabContentItems.forEach((item) => {
        item.classList.remove('tab_content_item_active')
    })
}

const showTabContent = (i = 0) => {
    hideTabContent()
    tabContentBlocks[i].style.display = 'block'
    tabContentItems[i].classList.add('tab_content_item_active')
    currentIndex = i
}

const startAutoSlider = () => {
    clearInterval(interval)
    interval = setInterval(() => {
        currentIndex++
        if (currentIndex >= tabContentBlocks.length) {
            currentIndex = 0
        }
        showTabContent(currentIndex)
    }, 3000)
}

showTabContent()
startAutoSlider()

tabContentItemsParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabContentItems.forEach((item, index) => {
            if (event.target === item) {
                showTabContent(index)
                startAutoSlider()
            }
        })
    }
}


// CONVERTER


const somInput = document.querySelector('#som')
const usdInput = document.querySelector('#usd')
const eurInput = document.querySelector('#eur')

const convert = element => {
    element.oninput = () => {
        const xhr = new XMLHttpRequest()
        xhr.open('GET', '../data/converter.json')
        xhr.setRequestHeader('Content-type', 'application/json')
        xhr.send()

        xhr.onload = () => {
            const data = JSON.parse(xhr.response)
            const val = parseFloat(element.value)

            if (!element.value) {
                somInput.value = ''
                usdInput.value = ''
                eurInput.value = ''
                return
            }

            if (element.id === 'som') {
                usdInput.value = (val / data.usd).toFixed(2)
                eurInput.value = (val / data.eur).toFixed(2)
            }

            if (element.id === 'usd') {
                somInput.value = (val * data.usd).toFixed(2)
                eurInput.value = ((val * data.usd) / data.eur).toFixed(2)
            }

            if (element.id === 'eur') {
                somInput.value = (val * data.eur).toFixed(2)
                usdInput.value = ((val * data.eur) / data.usd).toFixed(2)
            }
        }
    }
}

convert(somInput)
convert(usdInput)
convert(eurInput)



//CARD-SWITHER

const card = document.querySelector('.card')
const btnNext = document.querySelector('#btn-next')
const btnPrev = document.querySelector('#btn-prev')

let cardId = 1
const MAX_CARD_ID = 200

function fetchCard(id) {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
        .then(response => response.json())
        .then(data => {
            const { title, completed, id } = data
            card.style.borderColor = completed ? 'green' : 'red'
            card.innerHTML = `
                <p>${title}</p>
                <span>ID: ${id}</span>
            `
        })
        .catch(err => console.error(err))
}

fetchCard(cardId)

btnNext.onclick = () => {
    cardId++
    if (cardId > MAX_CARD_ID) cardId = 1
    fetchCard(cardId)
}

btnPrev.onclick = () => {
    cardId--
    if (cardId < 1) cardId = MAX_CARD_ID
    fetchCard(cardId)
}



fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(posts => {
        posts.forEach(post => console.log(post))
    })
    .catch(err => console.error(err))
