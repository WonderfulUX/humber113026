const DATA = [
    {
        title: 'The Smile',
        image: './construction.webp',
        altText: 'A 34-meter-long and 3-meter upside down which is doubly cantilevered - Straddled architecture, public art and pavilion at Chelsea College of Art Parade ground that showcases the potential use of CLT',
        category: 'Environment',
        description: 'A 34-meter-long and 3-meter upside down which is doubly cantilevered - Straddled architecture, public art and pavilion at Chelsea College of Art Parade ground that showcases the potential use of CLT.',
    },
    {
        title: 'Solar Lamp',
        image: './solarlamp.webp',
        altText: 'Bottle light bulbs, one of the 10 innovations that are changing the world',
        category: 'Energy',
        description: 'Bringing sustainable lighting to communities is the goal of “A Liter of Light”. This project open sources a simple and innovative technology to create affordable solar light bulbs.',
    },
    {
        title: 'Solar Power Station',
        image: './innovation-2.webp',
        altText: 'A rendering of the Noor solar reflectors and central tower of the Noor Ouarzazate Solar Power Station',
        category: 'Energy',
        description: 'Spanning 7,400 acres of the Sahara Desert in Morocco, the Noor Solar Power Station near the city of Ouarzazate is one of the largest and most innovative solar power facilities in the world.',
    }
]

const grid = document.querySelector('#grid')
const notFoundMessage = document.querySelector('.notFound')
const resultsMessage = document.querySelector('.indicator')

const createDynamicCards = (dataArray) => {
    grid.innerHTML = ''
    if (dataArray.length > 0) {
        notFoundMessage.classList.add('dnone')
        resultsMessage.innerText = `${dataArray.length} project${dataArray.length > 1 ? 's' : ''} found`
        HTMLcards = buildGridHTMLcontent(dataArray)
        grid.innerHTML = HTMLcards
    }
    else {
        notFoundMessage.classList.remove('dnone')
        resultsMessage.innerText = `${dataArray.length} project found`
    }
}

function buildGridHTMLcontent(projects) {
    let HTMLcards = ''
    projects.forEach(project => {
        HTMLcards +=
            `<article>
                <img width="320" height="320" class="article-img" src="${project.image}" fetchpriority=high
                    alt="A rendering of the Noor solar reflectors and central tower of the Noor Ouarzazate Solar Power Station">
                <div class="article-content">
                    <h2 class="article-title">${project.title}</h2>
                    <span class="article-category">${project.category} </span>
                    <p class="article-description">${project.description}</p>
                </div>
                <button>View project</button>
            </article>`
    })
    return HTMLcards
}

createDynamicCards(DATA)

const search = document.querySelector("#filter input[type='text']")
search.addEventListener('keyup', (e) => {
    const filtervalue = e.target.value.toLowerCase()
    const filteredData = DATA.filter(project => project.title.toLowerCase().includes(filtervalue))

    createDynamicCards(filteredData)
})

