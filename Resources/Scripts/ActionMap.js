import * as Cmpnt from './Components.js'
import * as Scorecard from './ScorecardMock.js'
import ActionMemos from '../JSON/ActionMemos-120926.json' with { type: 'json' }
import { priorityFor } from './RecommendationPriority.js'

const statesLayout = [
  { State:'Alaska', Abbreviation:'AK', Pos:[1,1] },
  { State:'Washington', Abbreviation:'WA', Pos:[1,3] },
  { State:'Oregon', Abbreviation:'OR', Pos:[1,4] },
  { State:'California', Abbreviation:'CA', Pos:[1,5] },
  { State:'Hawaii', Abbreviation:'HI', Pos:[1,8] },

  { State:'Idaho', Abbreviation:'ID', Pos:[2,3] },
  { State:'Utah', Abbreviation:'UT', Pos:[2,4] },
  { State:'Nevada', Abbreviation:'NV', Pos:[2,5] },
  { State:'Arizona', Abbreviation:'AZ', Pos:[2,6] },

  { State:'Montana', Abbreviation:'MT', Pos:[3,3] },
  { State:'Wyoming', Abbreviation:'WY', Pos:[3,4] },
  { State:'Colorado', Abbreviation:'CO', Pos:[3,5] },
  { State:'New Mexico', Abbreviation:'NM', Pos:[3,6] },

  { State:'North Dakota', Abbreviation:'ND', Pos:[4,3] },
  { State:'South Dakota', Abbreviation:'SD', Pos:[4,4] },
  { State:'Nebraska', Abbreviation:'NE', Pos:[4,5] },
  { State:'Kansas', Abbreviation:'KS', Pos:[4,6] },
  { State:'Oklahoma', Abbreviation:'OK', Pos:[4,7] },

  { State:'Minnesota', Abbreviation:'MN', Pos:[5,3] },
  { State:'Iowa', Abbreviation:'IA', Pos:[5,4] },
  { State:'Missouri', Abbreviation:'MO', Pos:[5,5] },
  { State:'Arkansas', Abbreviation:'AR', Pos:[5,6] },
  { State:'Louisiana', Abbreviation:'LA', Pos:[5,7] },
  { State:'Texas', Abbreviation:'TX', Pos:[5,8] },

  { State:'Wisconsin', Abbreviation:'WI', Pos:[6,4] },
  { State:'Illinois', Abbreviation:'IL', Pos:[6,5] },
  { State:'Indiana', Abbreviation:'IN', Pos:[6,6] },
  { State:'Mississippi', Abbreviation:'MS', Pos:[6,7] },

  { State:'Michigan', Abbreviation:'MI', Pos:[7,3] },
  { State:'Ohio', Abbreviation:'OH', Pos:[7,4] },
  { State:'West Virginia', Abbreviation:'WV', Pos:[7,5] },
  { State:'Kentucky', Abbreviation:'KY', Pos:[7,6] },
  { State:'Alabama', Abbreviation:'AL', Pos:[7,7] },

  { State:'Pennsylvania', Abbreviation:'PA', Pos:[8,4] },
  { State:'Virginia', Abbreviation:'VA', Pos:[8,5] },
  { State:'Tennessee', Abbreviation:'TN', Pos:[8,6] },
  { State:'Georgia', Abbreviation:'GA', Pos:[8,7] },

  { State:'New York', Abbreviation:'NY', Pos:[9,3] },
  { State:'New Jersey', Abbreviation:'NJ', Pos:[9,4] },
  { State:'Maryland', Abbreviation:'MD', Pos:[9,5] },
  { State:'North Carolina', Abbreviation:'NC', Pos:[9,6] },
  { State:'South Carolina', Abbreviation:'SC', Pos:[9,7] },
  { State:'Florida', Abbreviation:'FL', Pos:[9,8] },

  { State:'Vermont', Abbreviation:'VT', Pos:[10,2] },
  { State:'Massachusetts', Abbreviation:'MA', Pos:[10,3] },
  { State:'Connecticut', Abbreviation:'CT', Pos:[10,4] },
  { State:'Delaware', Abbreviation:'DE', Pos:[10,5] },

  { State:'Maine', Abbreviation:'ME', Pos:[11,1] },
  { State:'New Hampshire', Abbreviation:'NH', Pos:[11,2] },
  { State:'Rhode Island', Abbreviation:'RI', Pos:[11,3] }
]

const STATUS_LABELS = {
    'in-place': 'In Place',
    'partial': 'Partial',
    'gap': 'Gap'
}

// Partial actions count as a half step for now, so a state with only
// partial progress (no full "in place" actions yet) doesn't score 0.
function weightedScore(counts){
    return counts['in-place'] + counts['partial'] * 0.5
}

function formatScore(n){
    return Number.isInteger(n) ? String(n) : n.toFixed(1)
}

function escapeHtml(str){
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Justification text can carry Markdown-style links — [label](https://...) —
// so a sentence can cite zero, one, or several sources inline, right where
// the fact appears, instead of a single trailing "Source" link.
const MARKDOWN_LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g

function renderInlineLinks(text){
    let out = ''
    let lastIndex = 0
    for(const match of text.matchAll(MARKDOWN_LINK)){
        const [full, label, url] = match
        out += escapeHtml(text.slice(lastIndex, match.index))
        out += `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`
        lastIndex = match.index + full.length
    }
    out += escapeHtml(text.slice(lastIndex))
    return out
}

// ---------------------------------------------------------------
// Choropleth tiers — only computed for states that have been
// scored. Unscored states get no tier at all (rendered plain white)
// instead of being mixed into the shading scale. See ScorecardMock.js.
// ---------------------------------------------------------------

const scoredStates = statesLayout.filter(({ State }) => Scorecard.isStateScored(State))

const stateFractions = scoredStates.map(({ State }) => {
    const { counts, total } = Scorecard.summarize(Scorecard.scorecardForState(State))
    const score = weightedScore(counts)
    return { State, fraction: total ? score / total : 0, score, total }
})
const statsByState = new Map(stateFractions.map(s => [s.State, s]))
// 8 fixed, even eighths of the full 0–13 point scale (not quantiles of the
// states' actual scores), so a state's color reflects its absolute progress
// against the whole agenda rather than its rank among other states. Finer
// than a 4-tier split so real differences among today's low scores still
// show up as different colors, even though the top tiers go unused for now.
const TIER_COUNT = 8
const breaks = Array.from({ length: TIER_COUNT - 1 }, (_, i) => (i + 1) / TIER_COUNT)
function tierFor(fraction){
    for(let tier = 0; tier < breaks.length; tier++){
        if(fraction <= breaks[tier]) return tier
    }
    return TIER_COUNT - 1
}
const tierByState = new Map(stateFractions.map(s => [s.State, tierFor(s.fraction)]))

// ---------------------------------------------------------------
// Map + selection state
// ---------------------------------------------------------------

const mapSelect = document.querySelector('.mapSelect');

const snapshotTooltip = document.createElement('div')
snapshotTooltip.classList.add('StateSnapshotTooltip')
snapshotTooltip.hidden = true
document.body.append(snapshotTooltip)

function positionSnapshot(box){
    const rect = box.getBoundingClientRect()
    const tipRect = snapshotTooltip.getBoundingClientRect()
    let left = rect.left + rect.width / 2 - tipRect.width / 2
    left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8))
    let top = rect.top - tipRect.height - 10
    if(top < 8) top = rect.bottom + 10
    snapshotTooltip.style.left = `${left}px`
    snapshotTooltip.style.top = `${top}px`
}

function showSnapshot(box, stateName){
    const stats = statsByState.get(stateName)
    if(stats){
        const { counts, total } = Scorecard.summarize(Scorecard.scorecardForState(stateName))
        const score = weightedScore(counts)
        snapshotTooltip.innerHTML = `
            <div class="StateSnapshotTooltip-Name">${stateName}</div>
            <div class="StateSnapshotTooltip-Score">
                <span class="StateSnapshotTooltip-ScoreNum">${formatScore(score)}</span>
                <span class="StateSnapshotTooltip-ScoreDenom">of ${total}</span>
            </div>
            <div class="StateSnapshotTooltip-Breakdown">
                <span><span class="ScorecardSwatch" data-status="in-place"></span> ${counts['in-place']} In Place</span>
                <span><span class="ScorecardSwatch" data-status="partial"></span> ${counts['partial']} Partial</span>
                <span><span class="ScorecardSwatch" data-status="gap"></span> ${counts['gap']} Gap</span>
            </div>
            <div class="StateSnapshotTooltip-Hint">Click for the full scorecard</div>
        `
    } else {
        snapshotTooltip.innerHTML = `
            <div class="StateSnapshotTooltip-Name">${stateName}</div>
            <div class="StateSnapshotTooltip-Hint">Not yet scored</div>
        `
    }
    snapshotTooltip.hidden = false
    positionSnapshot(box)
}

function hideSnapshot(){
    snapshotTooltip.hidden = true
}

window.addEventListener('scroll', hideSnapshot, true)

statesLayout.forEach((state)=>{
    const box = Cmpnt.StateBox(state)
    const stats = statsByState.get(state.State)
    if(stats){
        box.dataset.tier = tierByState.get(state.State)
    }
    box.dataset.state = state.State
    box.addEventListener('mouseenter', () => showSnapshot(box, state.State))
    box.addEventListener('mouseleave', hideSnapshot)
    const input = box.querySelector('input.filterValue')
    input.addEventListener('focus', () => showSnapshot(box, state.State))
    input.addEventListener('blur', hideSnapshot)
    mapSelect.append(box)
})

const selectionLabel = document.querySelector('#MapSelection')
const viewingPrompt = document.querySelector('.StateMapPrompt-Viewing')
const ScorecardContainer = document.querySelector('#Scorecard')

// The selected state lives in the URL (?state=...) so a link to this page
// can point straight at a specific state's scorecard. Selecting a state
// pushes a history entry so the back button steps back through selections.
function stateFromUrl(){
    return new URLSearchParams(location.search).get('state')
}

function syncSelection(state){
    const checked = mapSelect.querySelector('input.filterValue:checked')
    if(checked) checked.checked = false
    if(state){
        const input = mapSelect.querySelector(`input.filterValue[value="${CSS.escape(state)}"]`)
        if(input) input.checked = true
    }
    selectionLabel.textContent = state || ''
    viewingPrompt.hidden = !state
    renderScorecardPanel(state)
}

mapSelect.addEventListener('change', (e) => {
    if(!e.target.classList.contains('filterValue')) return
    const selectedState = e.target.value
    const url = new URL(location.href)
    if(selectedState) url.searchParams.set('state', selectedState)
    else url.searchParams.delete('state')
    history.pushState({ state: selectedState }, '', url)
    syncSelection(selectedState)
})

window.addEventListener('popstate', (e) => {
    syncSelection(e.state ? e.state.state : stateFromUrl())
})

const initialState = stateFromUrl()
history.replaceState({ state: initialState }, '', location.href)
syncSelection(initialState)

function renderScorecardPanel(state){
    ScorecardContainer.innerHTML = ''

    if(!state){
        const empty = document.createElement('p')
        empty.classList.add('ScorecardEmpty')
        empty.textContent = 'Select a state on the map to preview its policy scorecard.'
        ScorecardContainer.append(empty)
        return
    }

    if(!Scorecard.isStateScored(state)){
        const header = document.createElement('div')
        header.classList.add('ScorecardHeader')
        header.innerHTML = `<h2>State Policy Scorecard — <span class="ScorecardHeader-State">${state}</span></h2>`
        ScorecardContainer.append(header)

        const empty = document.createElement('p')
        empty.classList.add('ScorecardEmpty')
        empty.textContent = `${state} hasn't been scored yet.`
        ScorecardContainer.append(empty)
        return
    }

    const scorecard = Scorecard.scorecardForState(state)
    const { counts, total } = Scorecard.summarize(scorecard)
    const score = weightedScore(counts)

    const header = document.createElement('div')
    header.classList.add('ScorecardHeader')
    header.innerHTML = `<h2>State Policy Scorecard — <span class="ScorecardHeader-State">${state}</span></h2>`
    const methodologyLink = document.createElement('a')
    methodologyLink.classList.add('ScorecardMethodologyLink')
    methodologyLink.href = './methodology.html'
    methodologyLink.textContent = 'How we scored this'
    header.append(methodologyLink)
    ScorecardContainer.append(header)

    const badgeRow = document.createElement('div')
    badgeRow.classList.add('ScorecardBadgeRow')
    badgeRow.innerHTML = `
        <div class="ScorecardBadge">
            <span class="ScorecardBadge-Num">${formatScore(score)}</span>
            <span class="ScorecardBadge-Denom">of ${total}</span>
        </div>
        <div class="ScorecardBadgeBreakdown">
            <span class="ScorecardBadgeBreakdown-Item"><span class="ScorecardSwatch" data-status="in-place"></span> ${counts['in-place']} In Place</span>
            <span class="ScorecardBadgeBreakdown-Item"><span class="ScorecardSwatch" data-status="partial"></span> ${counts['partial']} Partial</span>
            <span class="ScorecardBadgeBreakdown-Item"><span class="ScorecardSwatch" data-status="gap"></span> ${counts['gap']} Gap</span>
        </div>
    `
    ScorecardContainer.append(badgeRow)

    const actionMemoUrl = ActionMemos[state]
    if(actionMemoUrl){
        const actionMemoLink = document.createElement('a')
        actionMemoLink.classList.add('ScorecardActionMemoBtn')
        actionMemoLink.href = actionMemoUrl
        actionMemoLink.target = '_blank'
        actionMemoLink.rel = 'noopener'
        actionMemoLink.textContent = `Download ${state}'s action memo`
        ScorecardContainer.append(actionMemoLink)
    }

    const accordion = document.createElement('div')
    accordion.classList.add('ScorecardAccordion')
    scorecard.forEach(({ pillar, recommendations }, i) => {
        const section = document.createElement('details')
        section.classList.add('ScorecardPillarSection')
        section.dataset.pillar = pillar
        if(i === 0) section.open = true

        const pillarCounts = { 'in-place': 0, 'partial': 0, 'gap': 0 }
        recommendations.forEach(r => pillarCounts[r.status]++)
        const pillarScore = weightedScore(pillarCounts)

        const summary = document.createElement('summary')
        summary.classList.add('ScorecardPillarSummary')
        summary.innerHTML = `
            <span class="ScorecardPillarSummary-Name">${pillar}</span>
            <span class="ScorecardPillarSummary-Meta">${formatScore(pillarScore)}/${recommendations.length} <span class="ScorecardPillarSummary-Chevron"></span></span>
        `
        section.append(summary)

        const list = document.createElement('ul')
        list.classList.add('ScorecardChecklist')
        recommendations.forEach(action => {
            const li = document.createElement('li')
            li.classList.add('ScorecardChecklistItem')
            const justification = `<span class="ScorecardChecklistItem-Detail">${escapeHtml(action.justificationLabel)}: ${renderInlineLinks(action.justification)}</span>`
            const priorityTags = action.linkedRecommendations
                .slice().sort((a, b) => priorityFor(a) - priorityFor(b))
                .map(name => `<span class="PriorityTag" title="${escapeHtml(name)}">Heat Agenda Priority #${priorityFor(name)}</span>`)
                .join('')
            li.innerHTML = `
                <span class="ScorecardStatusIcon" data-status="${action.status}" role="img" aria-label="${STATUS_LABELS[action.status]}"></span>
                <span class="ScorecardChecklistItem-Text">
                    <span class="ScorecardChecklistItem-Name">${action.name}</span>
                    ${justification}
                    <span class="ScorecardChecklistItem-Links">${priorityTags}</span>
                </span>
            `
            list.append(li)
        })
        section.append(list)
        accordion.append(section)
    })
    ScorecardContainer.append(accordion)
}
