// Resources page, sketch C (simplified): services, resources by pillar, contact.
import { PILLARS, SERVICES, RESOURCES, pillarSlug } from './ResourcesMock.js'

const $ = (s, el = document) => el.querySelector(s)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

/* Services: one short link each */
SERVICES.forEach(s => {
  const li = document.createElement('li')
  li.className = 'ServiceCard'
  const links = s.request
    ? `<a class="LinkArrow" href="#contact" data-request="${s.key}">Contact us</a>`
    : s.links.map(l => `<a class="LinkArrow" href="${l.href}">${esc(l.label)}</a>`).join('')
  li.innerHTML = `<h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><div class="ServiceLinks">${links}</div>`
  $('#Services').append(li)
})

/* Resources grouped by pillar: FAS first, then external, otherwise in listed order */
const rank = r => (r.source === 'FAS' ? 0 : 1)

PILLARS.forEach(p => {
  const items = RESOURCES.filter(r => r.pillar === p).sort((a, b) => rank(a) - rank(b))
  const sec = document.createElement('section')
  sec.className = 'PillarList'
  sec.dataset.pillar = p
  sec.id = pillarSlug(p)
  sec.innerHTML = `<h3 class="PillarListHead">${esc(p)}</h3>
    <ul>${items.map(r => `
      <li data-text="${esc((r.title + ' ' + r.desc + ' ' + (r.org || '')).toLowerCase())}">
        <a href="${r.url}" target="_blank" rel="noopener">${esc(r.title)}</a>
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

/*
  Paging: with "All" pillars selected, show PAGE_SIZE resources per page,
  in the same pillar order. A single pillar shows all of its resources.
*/
const PAGE_SIZE = 16
let page = 1

function update() {
  const q = $('#Q').value.trim().toLowerCase()

  // Every resource that matches the pillar and search, in page order
  const matches = []
  document.querySelectorAll('.PillarList').forEach(sec => {
    const inPillar = !pillar || sec.dataset.pillar === pillar
    sec.querySelectorAll('li').forEach(li => {
      const ok = inPillar && (!q || li.dataset.text.includes(q))
      li.hidden = true
      if (ok) matches.push(li)
    })
  })

  const paged = !pillar && matches.length > PAGE_SIZE
  const pages = paged ? Math.ceil(matches.length / PAGE_SIZE) : 1
  page = Math.min(Math.max(page, 1), pages)
  const start = paged ? (page - 1) * PAGE_SIZE : 0
  const visible = paged ? matches.slice(start, start + PAGE_SIZE) : matches
  visible.forEach(li => { li.hidden = false })

  // Hide pillar headings with nothing showing on this page
  document.querySelectorAll('.PillarList').forEach(sec => {
    sec.hidden = !sec.querySelector('li:not([hidden])')
  })

  $('#Empty').textContent = pillar && !q
    ? `${pillar} resources are coming soon.`
    : 'No resources match your search.'
  $('#Empty').hidden = matches.length > 0
  renderPager(paged, pages, start, visible.length, matches.length)
}

function renderPager(paged, pages, start, count, total) {
  const pager = $('#Pager')
  pager.hidden = !paged
  if (!paged) { pager.innerHTML = ''; return }
  const nums = Array.from({ length: pages }, (_, i) => i + 1).map(n =>
    `<button class="PagerNum${n === page ? ' is-active' : ''}" data-page="${n}"${n === page ? ' aria-current="page"' : ''}>${n}</button>`).join('')
  pager.innerHTML = `
    <span class="PagerCount">Showing ${start + 1}–${start + count} of ${total}</span>
    <div class="PagerBtns">
      <button class="PagerStep" data-page="${page - 1}"${page === 1 ? ' disabled' : ''}>← Previous</button>
      ${nums}
      <button class="PagerStep" data-page="${page + 1}"${page === pages ? ' disabled' : ''}>Next →</button>
    </div>`
}

$('#Pager').addEventListener('click', e => {
  const b = e.target.closest('button[data-page]')
  if (!b || b.disabled) return
  page = Number(b.dataset.page)
  update()
  $('#library').scrollIntoView({ behavior: 'smooth' })
})

$('#Chips').addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  pillar = b.dataset.v
  page = 1
  document.querySelectorAll('#Chips button').forEach(x => x.classList.toggle('is-active', x === b))
  update()
})
$('#Q').addEventListener('input', () => { page = 1; update() })
update()

/* Request form */
const STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Puerto Rico','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','Multi-state / national']
const formState = $('#FormState')
formState.append(new Option('Select…', ''))
STATES.forEach(s => formState.append(new Option(s, s)))

// Only services you request from FAS (not the self-serve link-outs)
const formSvc = $('#FormService')
SERVICES.filter(s => s.request).forEach(s => formSvc.append(new Option(s.title, s.key)))
formSvc.append(new Option('Something else', 'other'))

// "Other" role reveals a box to describe it
const roleSel = $('#RequestForm [name=role]')
const roleOther = $('#RoleOther')
roleSel.addEventListener('change', () => {
  const isOther = roleSel.value === 'Other'
  roleOther.hidden = !isOther
  roleOther.querySelector('input').required = isOther
  if (isOther) roleOther.querySelector('input').focus()
})

// "Contact us" on a service card preselects that service
document.addEventListener('click', e => {
  const a = e.target.closest('[data-request]')
  if (!a) return
  formSvc.value = a.dataset.request
  setTimeout(() => $('#RequestForm [name=name]').focus({ preventScroll: true }), 400)
})

/*
  Where requests go. For now the button opens an email to FORM_EMAIL in the
  visitor's own mail app, filled in from the form, and they press send there.
  To send straight from the page instead, paste a form-service URL (for example
  https://formspree.io/f/xxxxxxx) into FORM_ENDPOINT; it takes priority.
*/
const FORM_EMAIL = 'gwickerson@fas.org'
const FORM_ENDPOINT = ''

function requestMailto(form) {
  const f = form.elements
  const role = f.role.value === 'Other' ? `Other: ${f.role_other.value}` : f.role.value
  const support = f.service.selectedOptions[0].text
  const body = [
    ['Name', f.name.value],
    ['Email', f.email.value],
    ['Organization or office', f.org.value],
    ['Role', role],
    ['State', f.state.value],
    ['Type of support', support],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  if (f.msg.value) body.push('', 'What they need:', f.msg.value)
  const subject = `Heat policy support request: ${support}`
  return `mailto:${FORM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\n').replace(/\r?\n/g, '\r\n'))}`
}

const note = $('#FormNote')
const showNote = (text, isError = false) => {
  note.textContent = text
  note.classList.toggle('FormNote--error', isError)
  note.hidden = false
}

$('#RequestForm').addEventListener('submit', async e => {
  e.preventDefault()
  const form = e.target
  if (!FORM_ENDPOINT) {
    const link = document.createElement('a')
    link.href = requestMailto(form)
    link.click()
    showNote(`Your request should open in your email app. Press send there to finish. If nothing opens, email us at ${FORM_EMAIL}.`)
    return
  }
  const btn = form.querySelector('button[type=submit]')
  btn.disabled = true
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error(res.status)
    form.reset()
    roleOther.hidden = true
    showNote('Thanks! Your request was sent. We typically respond within a few business days.')
  } catch {
    showNote('Something went wrong sending your request. Please try again.', true)
  } finally {
    btn.disabled = false
  }
})
