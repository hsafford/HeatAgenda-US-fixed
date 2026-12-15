import Descriptions from '../JSON/Descriptions-062626.json' with { type: 'json' }

// The 15 Agenda recommendations get a stable "Heat Agenda Priority" number
// from the order they appear in Descriptions-062626.json — the same file
// explore.html pulls recommendation copy from, so this stays in sync with
// the Agenda's own ordering instead of inventing a second one.
const ORDER = Descriptions.filter(d => d.Element === 'Recommendation').map(d => d.Name)
const PRIORITY_BY_NAME = new Map(ORDER.map((name, i) => [name, i + 1]))

export function priorityFor(name){
    return PRIORITY_BY_NAME.get(name) || null
}
