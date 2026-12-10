// Resources page, sketch C (simplified): services, resources by pillar, contact.
import { PILLARS, SERVICES, RESOURCES, pillarSlug } from './ResourcesMock.js'

const $ = (s, el = document) => el.querySelector(s)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

/* Services: one short link each */
SERVICES.forEach(s => {
  const li = document.createElement('li')
  li.className = 'ServiceCard'
  const links = s.key === 'clearinghouse'
    ? s.links.map(l => `<a class="LinkArrow" href="${l.href}">${esc(l.label)}</a>`).join('')
    : `<a class="LinkArrow" href="#contact" data-request="${s.key}">Contact us</a>`
  li.innerHTML = `<h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><div class="ServiceLinks">${links}</div>`
  $('#Services').append(li)
})

/* Resources grouped by pillar: featured first, then FAS, then external */
const rank = r => (r.featured ? 0 : r.source === 'FAS' ? 1 : 2)

PILLARS.forEach(p => {
  const items = RESOURCES.filter(r => r.pillar === p).sort((a, b) => rank(a) - rank(b) || b.year - a.year)
  const sec = document.createElement('section')
  sec.className = 'PillarList'
  sec.dataset.pillar = p
  sec.id = pillarSlug(p)
  sec.innerHTML = `<h3 class="PillarListHead">${esc(p)}</h3>
    <ul>${items.map(r => `
      <li data-text="${esc((r.title + ' ' + r.desc + ' ' + (r.org || '')).toLowerCase())}">
        <a href="${r.url}"${r.source === 'External' ? ' target="_blank" rel="noopener"' : ''}>${esc(r.title)}</a>
        <span class="ResSource ResSource--${r.source}">${r.source === 'FAS' ? 'FAS' : esc(r.org) + ' ↗'}</span>
        <p>${esc(r.desc)}</p>
      </li>`).join('')}
    </ul>`
  $('#Groups').append(sec)
})

/* One filter row: pillar chips + search */
let pillar = ''
;['', ...PILLARS].forEach(p => {
  const b = document.createElement('button')
  b.className = 'PolicyChip PillarChip' + (p ? '' : ' is-active')
  b.dataset.v = p
  if (p) b.dataset.pillar = p
  b.textContent = p || 'All'
  $('#Chips').append(b)
})

function update() {
  const q = $('#Q').value.trim().toLowerCase()
  let shown = 0
  document.querySelectorAll('.PillarList').forEach(sec => {
    let n = 0
    sec.querySelectorAll('li').forEach(li => {
      const ok = !q || li.dataset.text.includes(q)
      li.hidden = !ok
      if (ok) n++
    })
    sec.hidden = (pillar && sec.dataset.pillar !== pillar) || n === 0
    if (!sec.hidden) shown += n
  })
  $('#Empty').hidden = shown > 0
}

$('#Chips').addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  pillar = b.dataset.v
  document.querySelectorAll('#Chips button').forEach(x => x.classList.toggle('is-active', x === b))
  update()
})
$('#Q').addEventListener('input', update)

/* Request form */
const STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Puerto Rico','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','Multi-state / national']
const formState = $('#FormState')
formState.append(new Option('Select…', ''))
STATES.forEach(s => formState.append(new Option(s, s)))

const formSvc = $('#FormService')
SERVICES.forEach(s => formSvc.append(new Option(s.title, s.key)))
formSvc.append(new Option('Something else', 'other'))

// "Contact us" on a service card preselects that service
document.addEventListener('click', e => {
  const a = e.target.closest('[data-request]')
  if (!a) return
  formSvc.value = a.dataset.request
  setTimeout(() => $('#RequestForm [name=name]').focus({ preventScroll: true }), 400)
})

$('#RequestForm').addEventListener('submit', e => {
  e.preventDefault()
  $('#FormNote').hidden = false
})
