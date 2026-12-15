import * as Parser from './JsonParser.js'
import * as Cmpnt from './Components.js'

const PillarTeasers = {
    "Safe Homes": "Guarantee every family a cool, safe place to live.",
    "Safe Workplaces": "Protect workers from dangerous heat on the job.",
    "Safe Schools and Childcare": "Keep kids learning and playing at safe temperatures.",
    "Safe Communities": "Prepare infrastructure and services for a hotter future."
}

const slugify = (pillar) => pillar.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const StatIcons = {
    organizations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.2c2.4.5 4.5 2.6 4.5 5.8"/></svg>`,
    temperature: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.5V4a2 2 0 0 0-4 0v10.5a4 4 0 1 0 4 0Z"/><path d="M10 8h2"/></svg>`,
    cost: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v12M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1-3 2.3c0 3 6 1.4 6 4.4 0 1.4-1.3 2.3-3 2.3s-3-1-3-2.3"/></svg>`
}

const iconFor = (statText) => {
    if(statText.includes('organizations')) return StatIcons.organizations
    if(statText.includes('temperature records')) return StatIcons.temperature
    if(statText.includes('cost of extreme heat')) return StatIcons.cost
    return null
}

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
        statContainer.append(Cmpnt.statBlock(stat.StatNum, stat.StatText, iconFor(stat.StatText)))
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

addHomeStats()
addPillarCards()
