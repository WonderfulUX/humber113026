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
        image: './solarlamp.jpg',
        altText: 'Bottle light bulbs, one of the 10 innovations that are changing the world',
        category: 'Energy',
        description: 'Bringing sustainable lighting to communities is the goal of “A Liter of Light”. This project open sources a simple and innovative technology to create affordable solar light bulbs.',
    },
    {
        title: 'Solar Power Station',
        image: './innovation-2.png',
        altText: 'A rendering of the Noor solar reflectors and central tower of the Noor Ouarzazate Solar Power Station',
        category: 'Energy',
        description: 'Spanning 7,400 acres of the Sahara Desert in Morocco, the Noor Solar Power Station near the city of Ouarzazate is one of the largest and most innovative solar power facilities in the world.',
    }
]
let HTMLcards = ''
const grid = document.querySelector('#grid')

const createDynamicCards = () => {
    DATA.forEach(project => {
        HTMLcards +=
            `<article>
                <img width="320" height="320" class="article-img" src="${project.image}"
                    alt="A rendering of the Noor solar reflectors and central tower of the Noor Ouarzazate Solar Power Station">
                <div class="article-content">
                    <h2 class="article-title">${project.title}</h2>
                    <span class="article-category">${project.category} </span>
                    <p class="article-description">${project.description}</p>
                </div>
                <button>View project</button>
            </article>`
    })
    grid.innerHTML = HTMLcards
}

createDynamicCards()