// Sample data for the Resources page sketches (resources-option-a/b/c.html).
// Titles marked "sample" are placeholders, not real publications.

export const PILLARS = [
  'Safe Workplaces',
  'Safe Homes',
  'Safe Schools and Childcare',
  'Safe Communities',
]

export const TYPES = [
  'Model Policy',
  'Issue Brief',
  'Memo',
  'Toolkit',
  'Testimony & Comments',
  'Data & Tools',
]

export const SERVICES = [
  {
    key: 'clearinghouse',
    title: 'Policy clearinghouse',
    body: 'Find best practices and model policies from jurisdictions across the country in the Policy Clearinghouse and State Scorecards.',
    links: [
      { label: 'Policy Clearinghouse', href: './explore.html' },
      { label: 'State Scorecards', href: './map.html' },
    ],
  },
  {
    key: 'drafting',
    title: 'Drafting & rapid response',
    body: 'On request, FAS can provide bill and rule language, comment letters, testimony, and analysis of existing legal authority.',
    links: [{ label: 'Request drafting support', href: '#contact' }],
  },
  {
    key: 'peer',
    title: 'Peer learning',
    body: 'Through the Heat Policy Network, FAS can connect you with officials, practitioners, and experts working on similar challenges.',
    links: [{ label: 'Get connected', href: '#contact' }],
  },
  {
    key: 'narrative',
    title: 'Narrative support',
    body: 'Frame your asks around health, affordability, and wellbeing outcomes that hold up across political contexts.',
    links: [{ label: 'Talk to our team', href: '#contact' }],
  },
]

export const RESOURCES = [
  // Safe Workplaces
  { title: 'Model State Heat Illness Prevention Standard', type: 'Model Policy', pillar: 'Safe Workplaces', source: 'FAS', year: 2026, featured: true,
    desc: 'Bill language for indoor and outdoor worker protections: rest, shade, water, acclimatization, and heat illness prevention plans.' },
  { title: 'Protecting Workers When Federal Rules Stall', type: 'Issue Brief', pillar: 'Safe Workplaces', source: 'FAS', year: 2026,
    desc: 'What states and cities can do under existing authority while a federal heat standard is pending.' },
  { title: 'Sample Testimony: State Workplace Heat Standard', type: 'Testimony & Comments', pillar: 'Safe Workplaces', source: 'FAS', year: 2025,
    desc: 'Adaptable testimony template for legislative hearings on occupational heat protections.' },
  { title: 'OSHA National Emphasis Program on Heat', type: 'Data & Tools', pillar: 'Safe Workplaces', source: 'External', org: 'U.S. Department of Labor', year: 2022,
    desc: 'Federal enforcement program for heat-related hazards, a reference point for state plans.' },

  // Safe Homes
  { title: 'Model Ordinance: Maximum Indoor Temperature for Rentals', type: 'Model Policy', pillar: 'Safe Homes', source: 'FAS', year: 2026, featured: true,
    desc: 'Ordinance language setting a cooling standard for rental housing, with enforcement and tenant-protection provisions.' },
  { title: 'Utility Shutoff Protections During Extreme Heat', type: 'Memo', pillar: 'Safe Homes', source: 'FAS', year: 2026,
    desc: 'Options for regulators and legislatures to pause disconnections during heat events.' },
  { title: 'Cooling as a Basic Need: Funding Options for States', type: 'Issue Brief', pillar: 'Safe Homes', source: 'FAS', year: 2025,
    desc: 'How LIHEAP, Medicaid flexibilities, and state funds can pay for cooling access.' },
  { title: 'Heat-Ready Housing Checklist', type: 'Toolkit', pillar: 'Safe Homes', source: 'External', org: 'Partner organization', year: 2025,
    desc: 'Practical checklist for housing authorities and landlords preparing for heat season.' },

  // Safe Schools and Childcare
  { title: 'Back-to-School in Extreme Heat Toolkit', type: 'Toolkit', pillar: 'Safe Schools and Childcare', source: 'FAS', year: 2026, featured: true,
    desc: 'Guidance for districts and state agencies on heat-safe school openings, athletics, and facilities.' },
  { title: 'Model Policy: Heat Action Plans for School Districts', type: 'Model Policy', pillar: 'Safe Schools and Childcare', source: 'FAS', year: 2026,
    desc: 'State statute requiring district heat plans, with indoor temperature thresholds and activity guidance.' },
  { title: 'Comment Letter: Childcare Licensing and Heat', type: 'Testimony & Comments', pillar: 'Safe Schools and Childcare', source: 'FAS', year: 2025,
    desc: 'Example comments on adding heat safety to childcare licensing rules.' },
  { title: 'Heat and Learning: Research Summary', type: 'Data & Tools', pillar: 'Safe Schools and Childcare', source: 'External', org: 'Research partner', year: 2024,
    desc: 'Evidence on how classroom heat affects learning outcomes and attendance.' },

  // Safe Communities
  { title: 'The Extreme Heat Tech Stack: The Solutions Leaders Urgently Need', type: 'Issue Brief', pillar: 'Safe Communities', source: 'FAS', year: 2026, featured: true,
    desc: 'The data, forecasting, and early-warning tools state and local leaders need to manage heat risk.' },
  { title: 'Model Policy: Chief Heat Officer and Heat Response Plan', type: 'Model Policy', pillar: 'Safe Communities', source: 'FAS', year: 2026,
    desc: 'Executive order and ordinance language creating a heat lead and a coordinated response plan.' },
  { title: 'NWS HeatRisk', type: 'Data & Tools', pillar: 'Safe Communities', source: 'External', org: 'NOAA / CDC', year: 2024,
    desc: 'Health-based heat forecast to trigger alerts, cooling centers, and outreach.' },
  { title: 'Heat.gov Planning & Preparedness', type: 'Data & Tools', pillar: 'Safe Communities', source: 'External', org: 'NIHHIS', year: 2024,
    desc: 'Federal hub of heat planning guides, maps, and funding opportunities.' },
]

// Real external links for the External items (used by sketch C).
const EXT_URLS = {
  'OSHA National Emphasis Program on Heat': 'https://www.osha.gov/enforcement/directives/cpl-03-00-024',
  'NWS HeatRisk': 'https://www.wpc.ncep.noaa.gov/heatrisk/',
  'Heat.gov Planning & Preparedness': 'https://www.heat.gov',
}
RESOURCES.forEach(r => {
  r.url = EXT_URLS[r.title] || '#'
  r.format = r.source === 'External' ? 'Web' : (r.type === 'Model Policy' ? 'DOCX + PDF' : 'PDF')
})

export const pillarSlug =(p) => p.toLowerCase().replace(/[^a-z]+/g, '-')

export const typeIcon = {
  'Model Policy': '§',
  'Issue Brief': '◧',
  'Memo': '✎',
  'Toolkit': '⚒',
  'Testimony & Comments': '❝',
  'Data & Tools': '▦',
}

export function resourceCard(r, { showPillar = true } = {}) {
  const li = document.createElement('li')
  li.className = 'ResCard'
  li.dataset.pillar = r.pillar
  li.dataset.type = r.type
  li.dataset.source = r.source
  li.innerHTML = `
    <a class="ResCardLink" href="${r.url || '#'}"${r.source === 'External' ? ' target="_blank" rel="noopener"' : ''}>
      <div class="ResCardTop">
        <span class="ResType">${r.type}</span>
        <span class="ResSource ResSource--${r.source}">${r.source === 'FAS' ? 'FAS' : (r.org || 'External')}</span>
      </div>
      <h3 class="ResCardTitle">${r.title}</h3>
      <p class="ResCardDesc">${r.desc}</p>
      <div class="ResCardMeta">
        ${showPillar ? `<span class="ResPillarDot">${r.pillar}</span>` : ''}
        <span>${r.year}</span>
      </div>
    </a>`
  return li
}
