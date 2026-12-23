// Content for the Implementation Support page (resources-option-c.html).
//
// To add a resource, copy an entry in RESOURCES and edit it:
//   source: 'FAS' for work FAS led or co-led, otherwise 'External' plus org
//   Within each pillar, FAS items show first, then the order below.

export const PILLARS = [
  'Safe Workplaces',
  'Safe Homes',
  'Safe Schools and Childcare',
  'Safe Communities',
]

export const SERVICES = [
  {
    key: 'clearinghouse',
    title: 'Policy clearinghouse',
    body: 'Find best practices and model policies from jurisdictions across the country in the Policy Clearinghouse.',
    links: [{ label: 'Policy Clearinghouse', href: './explore.html' }],
  },
  {
    key: 'drafting',
    title: 'Drafting & rapid response',
    body: 'On request, FAS can provide bill and rule language, comment letters, testimony, and analysis of existing legal authority.',
    request: true,
  },
  {
    key: 'state',
    title: 'State of your state',
    body: 'Understand your state’s strengths and weaknesses to identify opportunities for policy action.',
    links: [{ label: 'State Scorecards', href: './map.html' }],
  },
  {
    key: 'peer',
    title: 'Peer learning',
    body: 'Through the Heat Policy Network, FAS can connect you with officials, practitioners, and experts working on similar challenges.',
    request: true,
  },
]

export const RESOURCES = [
  // Safe Homes
  { title: 'Air Conditioning Prevalence and Heat Risk', pillar: 'Safe Homes', source: 'FAS',
    url: 'https://fas.org/publication/uneven-heat-death-risk-despite-air-conditioning/',
    desc: 'FAS and Groundswell published a report modeling how access to residential air conditioning can reduce heat-related deaths in three cities: Boston, Minneapolis, and Houston.' },
  { title: 'Too Hot Not to Handle', pillar: 'Safe Homes', source: 'FAS',
    url: 'https://fas.org/publication/too-hot-not-to-handle/',
    desc: 'This toolkit introduces policy principles for resilient cooling and outlines policy options state and local governments can use to expand access to it.' },
  { title: 'Extreme Heat and Urban Heat Island Code Overlay', pillar: 'Safe Homes', source: 'External', org: 'New Buildings Institute',
    url: 'https://newbuildings.org/resource/extreme-heat-and-urban-heat-island-code-overlay/',
    desc: 'The New Buildings Institute offers model building code language on cool surfaces and maximum indoor temperatures that jurisdictions can adapt into an ordinance, zoning code, or incentive program.' },
  { title: 'Utility Disconnections Dashboard', pillar: 'Safe Homes', source: 'External', org: 'Energy Justice Lab',
    url: 'https://utilitydisconnections.org/',
    desc: 'The Energy Justice Lab, co-directed by researchers at Indiana University and the University of Pennsylvania, tracks utility disconnections across the country and the state policies that protect customers, including during hot weather.' },

  // Safe Workplaces
  { title: 'Protect Workers from Heat', pillar: 'Safe Workplaces', source: 'FAS',
    url: 'https://protectworkersfromheat.org/',
    desc: 'Partnership of FAS, BlueGreen Alliance, and the Natural Resources Defense Council to showcase the best workplace heat protections; assist partners in drafting legislation, regulations, and bargaining language; and help advocates pursue worker heat protections.' },
  { title: 'Model Occupational Heat Standard', pillar: 'Safe Workplaces', source: 'External', org: 'Harvard Law School',
    url: 'https://emmettclinic.law.harvard.edu/publication/model-occupational-heat-standard/',
    desc: 'Harvard Law School’s Emmett Environmental Law & Policy Clinic partnered with FAS and other organizations on this annotated model standard, which gives policymakers regulatory language they can adapt to protect workers from heat in their own jurisdictions.' },
  { title: 'Preventing Heat Illness in Agricultural Settings', pillar: 'Safe Workplaces', source: 'External', org: 'Vermont Law and Graduate School',
    url: 'https://cafs.vermontlaw.edu/wp-content/uploads/preventing-heat-illness-in-agricultural-workplace-2025.pdf',
    desc: 'Vermont Law and Graduate School’s Center for Agriculture and Food Systems, in partnership with Farmworker Justice, reviews state measures to address heat in the workplace and offers a template rule policymakers can use as a starting point.' },

  // Safe Schools and Childcare
  { title: 'Back to School in Extreme Heat Toolkit', pillar: 'Safe Schools and Childcare', source: 'FAS',
    url: './Resources/Assets/Documents/back-to-school-in-extreme-heat-toolkit.pdf',
    desc: 'The toolkit outlines a week of action messaging framework, provides scripts and sample language for various stakeholders, and highlights a few policy options to protect students, teachers, and staff in schools.' },
  { title: 'Play It Cool', pillar: 'Safe Schools and Childcare', source: 'External', org: 'Aspen Institute',
    url: 'https://www.aspeninstitute.org/programs/energy-and-environment-program/play-it-cool/',
    desc: 'The Aspen Institute launched its Play It Cool public service campaign to keep children safe as extreme heat increasingly affects youth sports and outdoor play.' },
  { title: 'HeatReady Schools', pillar: 'Safe Schools and Childcare', source: 'External', org: 'Arizona State University',
    url: 'https://globalfutures.asu.edu/heatready/schools/about/',
    desc: 'Arizona State University’s HeatReady Schools program offers an educator toolkit and 30 recommendations, spanning training, prevention, school policy, community, and environment, to help schools prepare for and respond to heat.' },
  { title: 'Exertional Heat Illness Policy Template', pillar: 'Safe Schools and Childcare', source: 'External', org: 'Korey Stringer Institute',
    url: 'https://koreystringer.institute.uconn.edu/templates/',
    desc: 'The University of Connecticut’s Korey Stringer Institute provides policy templates for athletic programs, including a fill-in policy for preventing and treating exertional heat illness.' },

  // Safe Communities
  { title: 'Heat Plan Database', pillar: 'Safe Communities', source: 'FAS',
    url: 'https://heatplans.urbantech.info/',
    desc: 'FAS, in collaboration with Cornell Public Health, the Jacobs Technion-Cornell Institute, and the Redstone Global Center at George Washington University, created a database compiling local action plans across US states and cities.' },
  { title: 'Smart Surfaces Policy Tracker', pillar: 'Safe Communities', source: 'External', org: 'Smart Surfaces Coalition',
    url: 'https://smartsurfacespolicy.org/policies/',
    desc: 'The Smart Surfaces Coalition’s tracker offers model ordinance language, compares regulatory metrics across communities, and analyzes the U.S. policy landscape around cool and green roofs, porous and permeable pavements, low-carbon concrete, urban forestry, and more.' },
  { title: 'Building Heat Resilient Communities', pillar: 'Safe Communities', source: 'External', org: 'UCLA',
    url: 'https://innovation.luskin.ucla.edu/publication/building-heat-resilient-communities/',
    desc: 'UCLA, Arizona State University, and the University of Arizona created this toolkit, with a planning framework and workbook, to help communities assess, plan for, and implement strategies to address extreme heat.' },
  { title: 'HeatRisk Tool', pillar: 'Safe Communities', source: 'External', org: 'National Weather Service',
    url: 'https://heat.gov/data-tools/heatrisk-tool/',
    desc: 'The National Weather Service forecasts the potential heat risk over a 24-hour period.' },
  { title: 'Heat.gov', pillar: 'Safe Communities', source: 'External', org: 'NIHHIS',
    url: 'https://heat.gov/',
    desc: 'The National Integrated Heat Health Information System (NIHHIS)’s website compiles science, resources, and information about federal programs to reduce heat risk.' },
]

export const pillarSlug = (p) => p.toLowerCase().replace(/[^a-z]+/g, '-')
