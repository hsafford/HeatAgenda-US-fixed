import * as Parser from './JsonParser.js'
import * as Cmpnt from './Components.js'

const PillarTeasers = {
    "Safe Homes": "Guarantee every family a cool, safe place to live.",
    "Safe Workplaces": "Protect workers from dangerous heat on the job.",
    "Safe Schools and Childcare": "Keep kids learning and playing at safe temperatures.",
    "Safe Communities": "Prepare infrastructure and services for a hotter future."
}

const slugify = (pillar) => pillar.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function addHomeStats(){
    const statContainer = document.querySelector('#HomeStats')
    if(!statContainer) return

    const introStats = Parser.pullAllOf(Parser.Data.PullQuotes, 'StatFor', 'Agenda Introduction')
        .map((stat) => stat.StatText.includes('organizations')
            ? { ...stat, StatNum: String(Parser.Data.Signitories.length) }
            : stat)
    const costStat = Parser.pullAllOf(Parser.Data.PullQuotes, 'StatFor', 'Safe Communities')
        .find((stat) => stat.StatNum.includes('162'))

    const stats = costStat ? [...introStats, costStat] : introStats
    stats.forEach((stat) => {
        statContainer.append(Cmpnt.statBlock(stat.StatNum, stat.StatText))
    })
}

function addPillarCards(){
    const grid = document.querySelector('.HomePillarsGrid')
    if(!grid) return

    Parser.List.Pillars.forEach((pillar) => {
        const card = document.createElement('a')
        card.classList.add('HomePillarCard')
        card.dataset.pillar = pillar
        card.href = `./agenda.html#${slugify(pillar)}`

        const titleLineBreak = pillar === 'Safe Schools and Childcare'
            ? 'Safe Schools<br>and Childcare'
            : pillar

        card.innerHTML = `
            <h3>${titleLineBreak}</h3>
            <p>${PillarTeasers[pillar] ?? ''}</p>
            <span class="LinkArrow">Learn more</span>
        `
        grid.append(card)
    })
}

function updateSignatoryCounts(){
    document.querySelectorAll('.SignatoryCount').forEach((el) => {
        el.textContent = Parser.Data.Signitories.length
    })
}

addHomeStats()
addPillarCards()
updateSignatoryCounts()
