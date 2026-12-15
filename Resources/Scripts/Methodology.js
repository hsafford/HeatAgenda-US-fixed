import ScorecardActions from '../JSON/ScorecardActions-120926.json' with { type: 'json' }
import { priorityFor } from './RecommendationPriority.js'

const PILLAR_ORDER = ['Safe Homes', 'Safe Workplaces', 'Safe Schools and Childcare', 'Safe Communities']

const container = document.querySelector('#MethodologyAccordion')

function escapeHtml(str){
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Mid-sentence clauses (e.g. after splitting on ";") start lowercase in the
// source text; capitalize just the leading letter once they become their
// own bullet.
function capitalizeFirst(str){
    return str.replace(/^[a-z]/, c => c.toUpperCase())
}

// Criteria text is written two ways: "(1) ...(2) ..." or semicolon-separated
// clauses. Both are really bulleted lists wearing inconsistent punctuation,
// so split either form into real list items instead of leaving plain prose.
function splitCriteria(text){
    if(/\(\d+\)/.test(text)){
        const items = text.split(/\s*\(\d+\)\s*/).map(s => s.trim()).filter(Boolean)
        return { intro: null, items }
    }
    if(text.includes(';')){
        let working = text
        let intro = null
        const firstSemi = working.indexOf(';')
        const firstPart = working.slice(0, firstSemi)
        const colonIdx = firstPart.indexOf(':')
        if(colonIdx !== -1){
            intro = working.slice(0, colonIdx + 1).trim()
            working = working.slice(colonIdx + 1).trim()
        }
        const items = working.split(';')
            .map((s, i) => {
                let t = s.trim()
                if(i > 0) t = t.replace(/^(or|and)\s+/i, '')
                return t
            })
            .filter(Boolean)
        return { intro, items }
    }
    return null
}

function renderCriteria(text){
    const split = splitCriteria(text)
    if(!split) return escapeHtml(text)
    const intro = split.intro ? `<p class="MethodologyCriteria-Intro">${escapeHtml(split.intro)}</p>` : ''
    const list = `<ul class="MethodologyCriteria-List">${split.items.map(i => `<li>${escapeHtml(capitalizeFirst(i))}</li>`).join('')}</ul>`
    return intro + list
}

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
        const priorityTags = action['Recommendations']
            .slice().sort((a, b) => priorityFor(a) - priorityFor(b))
            .map(name => `<span class="PriorityTag" title="${escapeHtml(name)}">Heat Agenda Priority #${priorityFor(name)}</span>`)
            .join('')
        item.innerHTML = `
            <h3 class="MethodologyAction-Name">${action['Agenda Policy']}</h3>
            <p class="MethodologyAction-Links">${priorityTags}</p>
            <dl class="MethodologyCriteria">
                <dt data-status="in-place">In Place</dt>
                <dd>${renderCriteria(action['In Place'])}</dd>
                <dt data-status="partial">Partial</dt>
                <dd>${renderCriteria(action['Partial'])}</dd>
                <dt data-status="gap">Fastest First Step</dt>
                <dd>${renderCriteria(action['Fastest First Step'])}</dd>
            </dl>
        `
        list.append(item)
    })
    section.append(list)
    container.append(section)
})
