/**
 * Single source of truth for incident data on this page.
 * Change a value here once and every component picks it up.
 *
 * Live/dynamic data (OCFA posts, news feed, polygon) is fetched from the API
 * — those endpoints also import from this file.
 */

export const SITE = {
  url: "https://gardengrove.vercel.app",
  shareTitle: "Garden Grove Chemical Tank — live status",
  shareText:
    "Live updates, shelters, evacuation map, and countdown for the Garden Grove (GKN Aerospace) hazmat incident.",
};

export const INCIDENT = {
  title: "Garden Grove Chemical Tank",
  facility: "GKN Aerospace",
  street: "12122 Western Ave",
  city: "Garden Grove",
  state: "CA",
  zip: "92841",
  chemical: { full: "Methyl methacrylate", short: "MMA" },
  tankGallons: 34000,
  atRiskGallons: { min: 6000, max: 7000 },
  /** A second nearby tank that crews are working to neutralize so it can't be triggered if the failing tank explodes. */
  secondTankGallons: 15000,
  evacuatedCount: 16000,
  citiesAffected: [
    "Garden Grove",
    "Stanton",
    "Cypress",
    "Anaheim (W)",
    "Buena Park",
    "Westminster",
  ],
  governorStatus: "Declared an emergency",
  siteCoords: [33.7866120, -118.0013973] as [number, number],
};

export function fullAddress(): string {
  return `${INCIDENT.street}, ${INCIDENT.city}, ${INCIDENT.state} ${INCIDENT.zip}`;
}

export const ZONE = {
  // Contracted zone as of Mon May 25, 2026 6 PM PT per ggcity.org/emergency.
  north: "Orangewood Ave",
  south: "Garden Grove Blvd",
  east: "Dale St",
  west: "Knott St",
  /** Fallback rectangle used if /api/zone polygon fetch fails */
  fallbackBounds: [
    [33.7706, -118.0392],
    [33.8217, -117.9647],
  ] as [[number, number], [number, number]],
};

/**
 * Previous (pre-contraction) evacuation zone — kept for comparison overlay
 * on the map so residents can see what area was released.
 * Set to null once the incident fully closes out.
 *
 * `osmNames` lists the explicit OSM-name variants we know exist for the area
 * (some streets get tagged with multiple suffixes — e.g., "Dale Street",
 * "Dale Avenue", "South Dale Avenue" all refer to the same physical road).
 */
export const PREVIOUS_ZONE: {
  north: string;
  south: string;
  east: string;
  west: string;
  osmNames?: { north?: string[]; south?: string[]; east?: string[]; west?: string[] };
} | null = {
  north: "Ball Rd",
  south: "Trask Ave",
  east: "Dale St",
  west: "Valley View St",
  osmNames: {
    north: ["Ball Road", "West Ball Road"],
    south: ["Trask Avenue"],
    east: ["Dale Street", "Dale Avenue", "South Dale Avenue"],
    west: ["Valley View Street"],
  },
};

export const TEMPERATURE_READINGS = [
  { iso: "2026-05-22T08:00:00-07:00", f: 77, label: "Fri morning — first reading" },
  { iso: "2026-05-23T08:00:00-07:00", f: 90, label: "Sat morning — gauge re-read" },
  { iso: "2026-05-24T17:00:00-07:00", f: 100, label: "Sun ~5pm — OCFA gauge maxed (actual >100°F)" },
  { iso: "2026-05-25T08:00:00-07:00", f: 93, label: "Mon ~8am — cooling reported; BLEVE \"off the table\"" },
];

export const STATED_RATE_F_PER_HR = 1;

/**
 * Heating-rate model assumptions used by the countdown.
 * Derived from public data — see Countdown's "How calculated" section for
 * the reasoning trail. Update these (with new prediction-history entry) when
 * a fresh OCFA temperature reading lets us refine them.
 */
export const PRE_CRACK_RATE_F_PER_HR = 0.54; // (90-77)/24 from Fri→Sat readings
export const POST_CRACK_RATE_F_PER_HR = 0.3; // estimate from McGovern "potentially relieving pressure" framing
export const CRACK_DISCOVERY_ISO = "2026-05-24T10:47:00-07:00"; // McGovern's Sunday briefing

export const HOTLINES = {
  ggEmergency: {
    number: "714-741-5444",
    label: "Garden Grove 24-hr Emergency",
  },
  ocPublicInfo: {
    number: "714-628-7085",
    label: "OC Public Information",
  },
  emergency911: {
    number: "911",
    label: "Life-threatening only",
  },
  officialUpdatesUrl: "https://ggcity.org/emergency",
  officialUpdatesLabel: "Official updates",
  /** OC Sheriff's authoritative shelter / resource page */
  ocSheriffUrl: "https://www.ocsheriff.gov/resources-during-disaster",
  /** County-level emergency hub */
  ocCountyEmergencyUrl: "https://www.ocgov.com/Emergency",
};

export type PersonCategory =
  | "command"
  | "health"
  | "law"
  | "state_federal"
  | "press";

export type Person = {
  name: string;
  title: string;
  agency: string;
  category: PersonCategory;
  /** What they've done specifically in this incident */
  contribution: string;
  /** External link — X profile, agency bio, or official page */
  link?: string;
  linkLabel?: string;
};

export const PEOPLE: Person[] = [
  // === Incident command ===
  {
    name: "TJ McGovern",
    title: "Interim Fire Chief",
    agency: "Orange County Fire Authority (OCFA)",
    category: "command",
    contribution:
      "Delivered the Sunday 10:47 AM PT \"Critical Incident Update\" — the first briefing to confirm an overnight recon mission found a crack in the tank that's \"potentially relieving some of the pressure.\" Calm, cautiously optimistic framing (\"step in the right direction,\" \"positive intel\"). His briefing materially shifted the analysis: BLEVE risk down, controlled-cure largely off the table, slow-leak / managed-spill now the active scenario.",
    link: "https://ocfa.org",
    linkLabel: "ocfa.org",
  },
  {
    name: "Craig Covey",
    title: "Division Chief / Unified Incident Commander",
    agency: "Orange County Fire Authority (OCFA)",
    category: "command",
    contribution:
      "Public face of the response Friday and Saturday. Delivered the Saturday morning briefing (offensive operations, 15k tank neutralization) and Saturday 5:58 PM update (state-level experts, controlled-cure framing). Honest about walking back his Friday cooling-success claim. Sunday's public briefing was led by McGovern instead.",
    link: "https://ocfa.org",
    linkLabel: "ocfa.org",
  },
  {
    name: "Nick Freeman",
    title: "Division Chief / HAZMAT Branch",
    agency: "Orange County Fire Authority (OCFA)",
    category: "command",
    contribution:
      "Delivered the blast-zone map briefing — explained the 6-zone diagram (3 blast damage circles, 3 toxic-impact zones). Operating as the on-scene hazmat technical lead.",
    link: "https://ocfa.org",
    linkLabel: "ocfa.org",
  },
  {
    name: "Brian Fennessy",
    title: "Fire Chief",
    agency: "Orange County Fire Authority (OCFA)",
    category: "command",
    contribution:
      "Overall OCFA chief. Has remained mostly behind-the-scenes for this incident — Covey is the public commander.",
    link: "https://x.com/OCFAChief",
    linkLabel: "@OCFAChief",
  },

  // === Health & environment ===
  {
    name: "Dr. Regina Chinsio-Kwong",
    title: "County Health Officer (goes by \"Dr. CK\")",
    agency: "Orange County Health Care Agency",
    category: "health",
    contribution:
      "Health authority for the response. Appeared alongside Nick Freeman in the blast-map briefing to explain health risks. Has been clear that residents outside the evacuation zone don't need masks.",
  },
  {
    name: "Dr. Jason Lowe",
    title: "Air-quality scientist",
    agency: "South Coast AQMD (Air Quality Management District)",
    category: "health",
    contribution:
      "Leading mobile air-quality measurements with a van around the evacuation zone since Friday. Reported clean readings at the 9:18 PM PT briefing.",
    link: "https://www.aqmd.gov",
    linkLabel: "aqmd.gov",
  },
  {
    name: "Harry Allen",
    title: "Air-quality / emergency response",
    agency: "US Environmental Protection Agency (EPA)",
    category: "health",
    contribution:
      "Joined the incident response Friday. Deployed 24 stationary air monitors operating 24/7. Reported no contaminants at the 9:18 PM PT briefing.",
    link: "https://www.epa.gov",
    linkLabel: "epa.gov",
  },

  // === Law enforcement & local government ===
  {
    name: "Amir El-Farra",
    title: "Police Chief",
    agency: "Garden Grove Police Department",
    category: "law",
    contribution:
      "Made the reverse-911 call that triggered the initial mass evacuation. Coordinating local law enforcement support to OCFA's incident command.",
  },
  {
    name: "Stephanie Klopfenstein",
    title: "Mayor",
    agency: "City of Garden Grove",
    category: "law",
    contribution:
      "Public face of city government during the response. Direct quote: \"We understand it is frightening — people who are worried about their homes, their businesses, their pets and loved ones. But this is a serious situation and now is not the time to wait.\"",
    link: "https://ggcity.org",
    linkLabel: "ggcity.org",
  },
  {
    name: "Ashleigh Aitken",
    title: "Mayor",
    agency: "City of Anaheim",
    category: "law",
    contribution:
      "Mayor of one of the affected cities. Anaheim opened Savanna High School independently as a city-run shelter (which the county-coordinated lists missed). She has not made a high-profile public statement on the incident itself as of Saturday evening.",
    link: "https://www.anaheim.net",
    linkLabel: "anaheim.net",
  },
  {
    name: "Todd Spitzer",
    title: "District Attorney",
    agency: "Orange County",
    category: "law",
    contribution:
      "Launched a criminal probe into the cause of the GKN tank failure on Saturday. Said his office is \"not getting satisfactory answers.\" Urged GKN employees to come forward with information — early cooperators will be \"treated differently.\" Tip line: 714-347-8714, tipster@ocdistrictattorney.gov.",
    link: "https://orangecountyda.org",
    linkLabel: "orangecountyda.org",
  },

  // === State & federal ===
  {
    name: "Gavin Newsom",
    title: "Governor",
    agency: "State of California",
    category: "state_federal",
    contribution:
      "Declared a state of emergency for Orange County on Saturday, May 23, 2026 — unlocking state resources (Cal OES) and authorizing access to additional shelter facilities.",
    link: "https://www.gov.ca.gov",
    linkLabel: "gov.ca.gov",
  },
  {
    name: "Caroline Thomas Jacobs",
    title: "Director",
    agency: "Cal OES (California Governor's Office of Emergency Services)",
    category: "state_federal",
    contribution:
      "Statewide emergency response lead. Said Cal OES is coordinating resources and ensuring local responders have what they need. Quote: \"committed to a unified, whole-of-government response\" to keep Garden Grove and surrounding areas safe.",
    link: "https://www.caloes.ca.gov",
    linkLabel: "caloes.ca.gov",
  },
  {
    name: "Derek Tran",
    title: "U.S. Representative, CA-45",
    agency: "U.S. House of Representatives",
    category: "state_federal",
    contribution:
      "Represents the affected district. Issued a public statement about the incident response.",
  },
  {
    name: "Janet Nguyen",
    title: "Supervisor, 1st District (covers Garden Grove)",
    agency: "Orange County Board of Supervisors",
    category: "state_federal",
    contribution:
      "Most visible elected official on evacuee logistics. Personally touring shelters, posted a video update Sunday 1 PM PT covering shower deployments (La Palma already has mobile units), special pet accommodations through OC Animal Care, OCFA personnel visiting shelters in person for in-shelter briefings, and ballot delivery for evacuees who left ballots at home. Operational tells (mobile showers, ballot delivery) suggest multi-day evacuation footing.",
    link: "https://x.com/SenJanetNguyen",
    linkLabel: "@SenJanetNguyen",
  },

  // === Press / reporters ===
  {
    name: "Alexandra Datig",
    title: "Independent credentialed press (LASD/LAPD)",
    agency: "Front Page Index",
    category: "press",
    contribution:
      "Has been at the OCFA Command Post in Cypress documenting response staging. Independently identified Goodwin Co. as an adjacent chemical facility — we then verified via EPA TRI filings that Goodwin stores up to ~1.9M lb of ethylene glycol plus methanol and other flammables 0.27 mi from GKN.",
    link: "https://x.com/alexdatig",
    linkLabel: "@alexdatig",
  },
];

export type ShelterStatus = "open" | "full" | "unknown";

export type Shelter = {
  name: string;
  address: string;
  city: string;
  status: ShelterStatus;
  phone?: string;
  petsAllowed?: boolean;
  petsNote?: string;
  note?: string;
  managedBy?: string;
  /** Optional pin coordinates for the map */
  coords?: [number, number];
  /** Care centers (day-use, shorter hours) vs full shelters */
  kind?: "shelter" | "care_center";
  /** Hours info for care centers */
  hours?: string;
};

/**
 * TRI-reporting (EPA Toxic Release Inventory) facilities within ~1.5 mi of GKN.
 * Source: EPA TRI_FACILITY + TRI_REPORTING_FORM API queries.
 * Distances calculated via haversine from GKN's verified coordinates.
 * Chemicals listed = most-recently reported on-site inventory categories (max range).
 */
export type NearbyFacility = {
  name: string;
  address: string;
  distFt: number;
  coords: [number, number];
  /** EPA TRI facility ID. Optional — some hazard facilities (e.g. propane distribution) aren't TRI-reporting. */
  triId?: string;
  /** EPA Facility Registry Service ID — used for ECHO links. Optional same as triId. */
  epaRegistryId?: string;
  /** Recent EPA-reported chemicals + max-on-site range. Empty = TRI-listed but no specific 2020+ filings. */
  chemicals: { name: string; year: number; range: string }[];
  /** Risk note for display */
  note?: string;
  /** Where this facility was identified — defaults to EPA TRI cross-reference. */
  source?: "epa_tri" | "community_report";
};

export const NEARBY_FACILITIES: NearbyFacility[] = [
  {
    name: "Laminating Co. of America (LCOA)",
    address: "7311 Doig Dr, Garden Grove",
    distFt: 1147,
    coords: [33.7843, -118.0044],
    triId: "92641LCLMN7311D",
    epaRegistryId: "110001175558",
    chemicals: [],
    note: "Closest non-GKN TRI facility. Laminating operations typically use solvents/adhesives — no recent specific chemical filings retrievable.",
  },
  {
    name: "Vogel Peterson Furniture Co.",
    address: "7373 Hunt Ave, Garden Grove",
    distFt: 1367,
    coords: [33.7847, -118.0053],
    triId: "92641VGLPT7373H",
    epaRegistryId: "110001137225",
    chemicals: [
      { name: "1,1,1-Trichloroethane", year: 1996, range: "1k–9,999 lb" },
    ],
    note: "Old 1996 filing. May not be active — furniture finishing plants are commonly retired or repurposed.",
  },
  {
    name: "Goodwin Co.",
    address: "12361 Monarch St, Garden Grove",
    distFt: 1439,
    coords: [33.7828, -118.0065],
    triId: "92641GDWNC12361",
    epaRegistryId: "110000479973",
    chemicals: [
      { name: "Ethylene glycol", year: 2024, range: "1M–9.9M lb" },
      { name: "Methanol", year: 2024, range: "10k–99,999 lb" },
      { name: "Certain glycol ethers", year: 2024, range: "1k–9,999 lb" },
      { name: "Nitrate compounds", year: 2006, range: "10k–99,999 lb" },
    ],
    note: "Up to ~1.9 MILLION lb of ethylene glycol. Chemical contract manufacturer flagged by independent reporter Alex Datig.",
  },
  {
    name: "Southern California Carton, Inc.",
    address: "7340 Lampson Ave, Garden Grove",
    distFt: 2022,
    coords: [33.7826, -118.0040],
    triId: "92641STHRN7340L",
    epaRegistryId: "110041097657",
    chemicals: [],
    note: "TRI-listed but no recent specific chemical filings retrievable. Carton/packaging plants typically use inks and adhesives.",
  },
  {
    name: "Holcim Solutions & Products US LLC",
    address: "12271 Monarch St, Garden Grove",
    distFt: 2557,
    coords: [33.7820, -118.0080],
    triId: "92641PCFCP12271",
    epaRegistryId: "110000479982",
    chemicals: [
      { name: "Toluene diisocyanate (mixed isomers)", year: 2024, range: "1k–9,999 lb" },
      { name: "Diisocyanates", year: 2024, range: "1k–9,999 lb" },
      { name: "1,2,4-Trimethylbenzene", year: 2024, range: "1k–9,999 lb" },
      { name: "Toluene-2,4-diisocyanate", year: 2024, range: "1k–9,999 lb" },
    ],
    note: "TDI is acutely toxic — known asthma trigger + suspected carcinogen. Any release would be a serious vapor hazard.",
  },
  {
    name: "WestAir Propane Distribution Center",
    address: "12600 Western Ave, Garden Grove",
    distFt: 2814,
    coords: [33.77896, -118.0012],
    chemicals: [
      { name: "Propane (LPG)", year: 2026, range: "large bulk-storage tanks visible on satellite" },
    ],
    note: "Propane distribution — large bulk-storage tanks visible from satellite. Not in EPA TRI (propane isn't typically TRI-reportable at distribution scale), so this facility was missed by our initial EPA-TRI cross-reference. Identified by a community report. Propane tanks within the moderate damage zone would have been a BLEVE-cascade risk; nearby transmission line infrastructure increases the secondary-fire concern in any explosion scenario.",
    source: "community_report",
  },
  {
    name: "Linfinity Microelectronics",
    address: "11652 Markon Dr, Garden Grove",
    distFt: 2973,
    coords: [33.7812, -118.0090],
    triId: "92641SLCNG11652",
    epaRegistryId: "110000480006",
    chemicals: [
      { name: "Ammonia", year: 2000, range: "1k–9,999 lb" },
      { name: "Hydrogen fluoride", year: 2000, range: "100–999 lb" },
    ],
    note: "Old 2000 filings. Hydrogen fluoride is extremely dangerous — verify current status separately.",
  },
  {
    name: "Air Industries Co. (PCC)",
    address: "12570 Knott St, Garden Grove",
    distFt: 3564,
    coords: [33.7790, -118.0030],
    triId: "92641RNDST12570",
    epaRegistryId: "110000479991",
    chemicals: [],
    note: "Aerospace metal-finishing operation.",
  },
  {
    name: "Bazz Houston Co.",
    address: "12700 Western Ave, Garden Grove",
    distFt: 3622,
    coords: [33.7767, -118.0007],
    triId: "92641BZZHS12700",
    epaRegistryId: "110000479964",
    chemicals: [],
    note: "Metal stamping / fabrication.",
  },
];

/**
 * Verified against OC Sheriff's "Resources During Disaster" page (county-coordinated
 * Red Cross sites) AND individual city emergency-alert pages (city-run sites like
 * Anaheim's Savanna HS). OC Sheriff's list alone is incomplete — it doesn't include
 * city-run Care & Reception Centers.
 */
export const SHELTERS: Shelter[] = [
  {
    name: "Mile Square Regional Park — Freedom Hall",
    address: "16801 Euclid Street",
    city: "Fountain Valley",
    status: "full",
    phone: "714-973-6600",
    petsAllowed: true,
    petsNote: "OC Animal Care AKC trailer on-site",
    note: "Reported at capacity per CBS LA Sat 10:24 PM PT broadcast.",
    kind: "shelter",
  },
  {
    name: "John F. Kennedy High School",
    address: "8281 Walker Street",
    city: "La Palma",
    status: "open",
    phone: "714-220-4101",
    petsAllowed: true,
    petsNote: "OC Animal Care AKC trailer on-site",
    coords: [33.8478, -118.0411],
    kind: "shelter",
  },
  {
    name: "Oceanview High School",
    address: "17071 Gothard Street",
    city: "Huntington Beach",
    status: "open",
    phone: "714-848-0656",
    petsAllowed: true,
    coords: [33.7194, -117.9994],
    kind: "shelter",
  },
  {
    name: "Golden West College (Gymnasium — North Entrance)",
    address: "15744 Goldenwest Street",
    city: "Huntington Beach",
    status: "open",
    phone: "714-628-7060",
    petsAllowed: false,
    note: "No pets allowed at this location. Just added to the official list per OC Sheriff.",
    kind: "shelter",
  },
  {
    name: "Savanna High School (Care & Reception Center)",
    address: "301 N. Gilbert St.",
    city: "Anaheim",
    status: "open",
    petsAllowed: true,
    managedBy: "City of Anaheim",
    note: "Open Saturday per Anaheim emergency alert; reported some room available + pets allowed as of 3 PM Sat.",
    kind: "shelter",
  },
  {
    name: "Ehlers Center",
    address: "8150 Knott Ave",
    city: "Buena Park",
    status: "open",
    phone: "714-236-3870",
    petsAllowed: true,
    kind: "care_center",
    hours: "Closes at 8:00 PM",
  },
  {
    name: "Westminster Senior Center",
    address: "8200 Westminster Ave.",
    city: "Westminster",
    status: "open",
    phone: "714-895-2878",
    kind: "care_center",
    hours: "Closes at 8:00 PM",
  },
];
