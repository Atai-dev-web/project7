//GMAIL CHECKER

const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegExp = /^[a-zA-Z0-9._%+-]{3,}@gmail\.com$/

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value

    if (gmailRegExp.test(value)) {
        gmailResult.innerHTML = 'OK'
        gmailResult.style.color = 'green'
    } else {
        gmailResult.innerHTML = 'ERROR'
        gmailResult.style.color = 'red'
    }
})

//MOVING BLOCK

const parentBlock = document.querySelector('.parent_block')
const childBlock = document.querySelector('.child_block')


let positionX = 0
let positionY = 0

let dx = 1
let dy = 0

const offsetWidth = parentBlock.clientWidth - childBlock.offsetWidth
const offsetHeight = parentBlock.clientHeight - childBlock.offsetHeight

const moveBlock = () => {
    if (positionX < offsetWidth && positionY === 0) {
        positionX++
        childBlock.style.left = positionX + 'px'
        requestAnimationFrame(moveBlock)
    } else if (positionX >= offsetWidth && positionY < offsetHeight) {
        positionY++
        childBlock.style.top = positionY + 'px'
        requestAnimationFrame(moveBlock)
    } else if (positionY >= offsetHeight && positionX > 0) {
        positionX--
        childBlock.style.left = positionX + 'px'
        requestAnimationFrame(moveBlock)
    } else if (positionX === 0 && positionY > 0) {
        positionY--
        childBlock.style.top = positionY + 'px'
        requestAnimationFrame(moveBlock)
    }
}
moveBlock()

//TIMER

const secondsBlock = document.getElementById('seconds');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let seconds = 0;
let intervalId = null;

startBtn.addEventListener('click', () => {
    if (intervalId !== null) return;

    intervalId = setInterval(() => {
        seconds++;
        secondsBlock.textContent = seconds;
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
    seconds = 0;
    secondsBlock.textContent = seconds;
});



// CARDS


// CHARACTERS JSON

const charactersContainer = document.querySelector('.characters-list');

if (charactersContainer) {

    const createCharacterCard = (character) => {

        const card = document.createElement('div');
        card.classList.add('character-card');

        const photoWrapper = document.createElement('div');
        photoWrapper.classList.add('character-photo');

        const img = document.createElement('img');
        img.src = character.photo;
        img.alt = character.name;

        const name = document.createElement('h3');
        name.textContent = character.name;

        photoWrapper.append(img);
        card.append(photoWrapper, name);

        return card;
    };

    const loadCharacters = () => {
        const request = new XMLHttpRequest();

        request.open('GET', '../data/characters.json');
        request.setRequestHeader('Content-type', 'application/json');
        request.send();

        request.onload = () => {
            const data = JSON.parse(request.response);

            charactersContainer.innerHTML = '';

            data.forEach(character => {
                charactersContainer.append(
                    createCharacterCard(character)
                );
            });
        };
    };

    loadCharacters();
}


// ANY.JSON

const loadAnyJson = () => {
    const request = new XMLHttpRequest();

    request.open('GET', '../data/any.json');
    request.setRequestHeader('Content-type', 'application/json');
    request.send();

    request.onload = () => {
        const data = JSON.parse(request.response);
        console.log('Any JSON data:', data);
    };
};

loadAnyJson();
