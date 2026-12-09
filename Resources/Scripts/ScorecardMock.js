import ScorecardActions from '../JSON/ScorecardActions-120926.json' with { type: 'json' }
import StateScores from '../JSON/StateScores-120926.json' with { type: 'json' }

// SCORING MODULE
// The scored unit here is the 13 discrete "Agenda policy" actions from
// FINAL_STATE_Heat_Policy_Checklist 1.0 (ScorecardActions-120926.json) —
// more concrete steps than the site's 15 higher-level Recommendations, which
// each action's `Recommendations` field links back to for traceability.
//
// Real per-state research lives in StateScores-120926.json (initially 35
// states). For any state/action not yet in that file, `statusFor` falls back
// to a deterministic placeholder derived from state + action name (not real
// research), just so the remaining states feel populated and stay stable
// across reloads.

const PILLAR_ORDER = ['Safe Homes', 'Safe Workplaces', 'Safe Schools and Childcare', 'Safe Communities']

export const STATUS_ORDER = ['in-place', 'partial', 'gap']

export const STATUS = {
    'in-place': { label: 'In Place', short: 'In Place', symbol: '●', weight: 2 },
    'partial': { label: 'Partial', short: 'Partial', symbol: '◐', weight: 3 },
    'gap': { label: 'Gap', short: 'Gap', symbol: '○', weight: 2 }
}

const TOTAL_WEIGHT = STATUS_ORDER.reduce((sum, key) => sum + STATUS[key].weight, 0)

const CRITERIA_BY_ACTION = Object.fromEntries(ScorecardActions.map(a => [
    a['Agenda Policy'],
    { inPlace: a['In Place'], partial: a['Partial'], firstStep: a['Fastest First Step'] }
]))

export function criteriaFor(actionName){
    return CRITERIA_BY_ACTION[actionName] || null
}

export function actionsByPillar(pillar){
    return ScorecardActions.filter(a => a.Pillar === pillar)
}

export function isStateScored(state){
    return Boolean(StateScores[state])
}

function hashString(str){
    let h = 0
    for(let i = 0; i < str.length; i++){
        h = (h << 5) - h + str.charCodeAt(i)
        h |= 0
    }
    return Math.abs(h)
}

export function statusFor(state, actionName){
    const n = hashString(`${state}::${actionName}`) % TOTAL_WEIGHT
    let acc = 0
    for(const key of STATUS_ORDER){
        acc += STATUS[key].weight
        if(n < acc) return key
    }
    return STATUS_ORDER[STATUS_ORDER.length - 1]
}

export function scorecardForState(state){
    const scored = StateScores[state] || null
    return PILLAR_ORDER.map(pillar => ({
        pillar,
        recommendations: actionsByPillar(pillar).map(action => {
            const name = action['Agenda Policy']
            const real = scored?.[name]
            if(real){
                return {
                    name,
                    linkedRecommendations: action['Recommendations'],
                    status: real.status,
                    isReal: true,
                    justificationLabel: real.label,
                    justification: real.text,
                    sourceUrl: real.sourceUrl
                }
            }
            return {
                name,
                linkedRecommendations: action['Recommendations'],
                status: statusFor(state, name),
                isReal: false
            }
        })
    }))
}

export function summarize(scorecard){
    const counts = { 'in-place': 0, 'partial': 0, 'gap': 0 }
    let total = 0
    scorecard.forEach(({ recommendations }) => {
        recommendations.forEach(r => { counts[r.status]++; total++ })
    })
    return { counts, total }
}
