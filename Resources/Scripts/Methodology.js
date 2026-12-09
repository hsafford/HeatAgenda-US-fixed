import ScorecardActions from '../JSON/ScorecardActions-120926.json' with { type: 'json' }

const PILLAR_ORDER = ['Safe Homes', 'Safe Workplaces', 'Safe Schools and Childcare', 'Safe Communities']

const container = document.querySelector('#MethodologyAccordion')

PILLAR_ORDER.forEach((pillar, i) => {
    const actions = ScorecardActions.filter(a => a.Pillar === pillar)
    if(!actions.length) return

    const section = document.createElement('details')
    section.classList.add('MethodologyPillarSection')
    if(i === 0) section.open = true

    const summary = document.createElement('summary')
    summary.classList.add('MethodologyPillarSummary')
    summary.innerHTML = `
        <span class="MethodologyPillarSummary-Name">${pillar}</span>
        <span class="MethodologyPillarSummary-Meta">${actions.length} actions <span class="ScorecardPillarSummary-Chevron"></span></span>
    `
    section.append(summary)

    const list = document.createElement('div')
    list.classList.add('MethodologyActionList')
    actions.forEach(action => {
        const item = document.createElement('article')
        item.classList.add('MethodologyAction')
        item.innerHTML = `
            <h3 class="MethodologyAction-Name">${action['Agenda Policy']}</h3>
            <p class="MethodologyAction-Links">Supports: ${action['Recommendations'].join('; ')}</p>
            <dl class="MethodologyCriteria">
                <dt data-status="in-place">In Place</dt>
                <dd>${action['In Place']}</dd>
                <dt data-status="partial">Partial</dt>
                <dd>${action['Partial']}</dd>
                <dt data-status="gap">Fastest First Step</dt>
                <dd>${action['Fastest First Step']}</dd>
            </dl>
        `
        list.append(item)
    })
    section.append(list)
    container.append(section)
})
