/**
 * Source of truth for all translated UI strings.
 *
 * Translations live in en.json, vi.json, es.json — keep them in sync when
 * adding new keys here.
 */

export const STRINGS = {
  // Banner at top
  banner: {
    title: "⚠ UNOFFICIAL SNAPSHOT — not an emergency authority.",
    sub: "For current orders, call {phone} or visit {url}. News feed below auto-refreshes from public sources every 60 seconds.",
  },

  // Quick nav buttons
  nav: {
    countdown: "⏱ Countdown",
    liveVideo: "📺 Watch live",
    ocfa: "📣 Live updates",
    map: "🗺 Map",
    shelters: "🏠 Shelters",
    call: "📞 Call",
    analysis: "🔮 Analysis",
    faq: "❓ FAQ",
  },

  // Page header
  header: {
    activePill: "ACTIVE",
    siteLabel: "GKN Aerospace, 12122 Western Ave",
  },

  // "What we know so far" section
  status: {
    title: "What we know so far — the basics",
    chemicalLabel: "What's in the tank",
    chemicalValue: "A chemical used to make plastic (called MMA)",
    volumeLabel: "How much",
    volumeValue: "{n} gallons — enough to fill a swimming pool",
    secondTankLabel: "Second tank nearby",
    secondTankValue: "{n} gallons — crews working to neutralize it so it can't be triggered",
    tempLabel: "How hot it is",
    tempValue: "About 90°F, getting hotter by 1°F every hour",
    evacuatedLabel: "People told to leave",
    evacuatedValue: "About {n}",
    governorLabel: "Governor's response",
    governorValue: "Declared an emergency",
  },

  // Call tiles
  call: {
    title: "Call — emergency numbers",
    gardenGroveLabel: "Garden Grove 24-hr Emergency",
    ocPublicInfoLabel: "OC Public Information",
    emergency911Label: "Life-threatening only",
    officialUpdatesLabel: "Official updates",
    ocSheriffLabel: "OC Sheriff shelter list",
    ocCountyLabel: "OC County Emergency hub",
  },

  // Evacuation zone section
  zone: {
    title: "Evacuation zone — what streets",
    northSouth: "North–South",
    eastWest: "East–West",
    citiesLabel: "Cities affected",
  },

  // Shelters section
  shelters: {
    title: "Shelters — where to go",
    verifiedNote:
      "Cross-checked against the OC Sheriff Resources page (county-run shelters) plus individual city emergency alerts (city-run sites). For live capacity, call OC public info {phone}.",
    overnight: "Overnight shelters",
    dayUse: "Day-use care centers",
    statusOpen: "OPEN",
    statusFull: "FULL",
    statusUnknown: "STATUS UNKNOWN",
    petsChip: "🐾 Pets OK",
    managedBy: "Managed by",
    driveHere: "Drive here →",
    otherOptions:
      "Other reported options: Planet Fitness OC locations are letting evacuees use showers, Wi-Fi, and outlets free of charge; several Anaheim hotels are offering discounted emergency rates.",
  },

  // Share bar
  share: {
    label: "Share this page:",
    native: "↗ Share…",
    copy: "🔗 Copy link",
    copied: "✓ Copied",
    sms: "💬 Text",
    email: "✉ Email",
  },

  // Language switcher
  lang: {
    label: "Language",
    en: "English",
    vi: "Tiếng Việt",
    es: "Español",
  },

  // Footer
  footer: {
    text: "Built from public reporting",
  },

  // Report form
  report: {
    cta: "📝 Spot something wrong? Tell me.",
    sub: "Wrong phone number, closed shelter, stale info, broken link — send a note and I'll fix it.",
    title: "Report a correction",
    messageLabel: "What's wrong? (required)",
    messagePlaceholder: "e.g. 'Cypress Recreation Center is actually still open. Source: their Facebook post 2 hours ago.'",
    nameLabel: "Your name (optional)",
    namePlaceholder: "Your name",
    contactLabel: "Contact (optional)",
    contactPlaceholder: "email or phone, if you want a reply",
    send: "Send",
    sending: "Sending…",
    cancel: "Cancel",
    minLengthError: "Tell me a bit more — at least 10 characters.",
    thanksTitle: "✓ Thanks — got it.",
    thanksSub: "I'll review and update the page if it's a real issue.",
    done: "Done",
  },

  // Countdown component
  countdown: {
    title: "How long until the tank gets this hot?",
    bigUnit: "hh:mm:ss",
    crosses: "At the rate it's heating up, the tank would hit {temp}°F around {time} PT.",
    lastReadingLabel: "Last temperature reported",
    lastReadingValue: "90°F (this morning, 8am)",
    rateLabel: "How fast it's heating up",
    rateValue: "about {rate}°F every hour",
    bestGuessLabel: "Best guess for right now",
    adjustNote: "If you hear a new number on the news, change it here:",
    rateUnit: "°F per hour",
    howCalculated: "How this countdown is calculated",
    notLiveThermometer: "This is a guess, not a live thermometer.",
    explanation:
      "We only have two confirmed readings (above) and a rate firefighters mentioned out loud. The math draws a straight line from the latest reading using that rate. If the rate speeds up — which can happen as it gets hotter — these countdowns get shorter. Reaching one of these temperatures doesn't automatically mean an explosion; it means things are getting worse.",
    readingsHeading: "Temperatures we've heard so far:",
    fri: "Fri morning — first reading",
    sat: "Sat morning — gauge re-read",
    rateObserved: "That's {rate}°F/hr over {hrs}h",
    rateStated: "Officials now say ~{rate}°F/hr",
    threshold104Label: "Safety chemical stops working",
    threshold104Meaning:
      "There's a special chemical mixed into the tank that keeps the stuff calm. Above this temperature it stops doing its job, and the chemical inside can start reacting on its own.",
    threshold140Label: "Tank heats itself up",
    threshold140Meaning:
      "The chemical starts making its own heat — faster than firefighters can cool it down with water. Once this loop starts, it's really hard to stop.",
    threshold212Label: "Boils — tank could burst",
    threshold212Meaning:
      "Same temperature as boiling water. Gas builds up inside the sealed tank, pushing on the walls until something gives. That's when an explosion becomes possible.",
  },

  // Live video section
  liveVideo: {
    title: "Watch live",
    autoplayNote: "Autoplays muted — tap the unmute icon for audio.",
    otherCoverageLabel: "Other coverage (opens off-site)",
  },

  // Map / SiteMap section
  map: {
    title: "Map — am I in the zone?",
    intro:
      "Red box = official evacuation zone (Trask Ave → Ball Rd, Valley View St → Dale St). Red dot = the tank. Green dots = shelters. Paste an address below to see exactly where it falls.",
    addressPlaceholder: "Your address — am I in the zone?",
    check: "Check",
    checking: "Checking…",
    inZone: "⚠ INSIDE the evacuation zone — evacuate immediately.",
    outsideZone: "✓ Outside the evacuation zone.",
    addressNotFound: "Couldn't find that address. Try adding the city or ZIP.",
    boundariesNote:
      "Zone boundaries are approximate — drawn between the four named streets in the official orders. For block-level decisions, call {phone}.",
    driveShelter: "Drive to nearest shelter",
    driveShelterDest: "Oceanview HS, Huntington Beach",
    tankFullscreen: "Tank location, full screen",
    openInMaps: "Open in Google Maps",
  },

  // OCFA feed
  ocfaFeed: {
    title: "Live news updates",
    intro:
      "Verbatim posts from OCFA (Orange County Fire Authority), the incident-command agency. Polled every 60 seconds.",
    blockedFallback:
      "Our scraper is blocked from this server right now — showing the most-recent briefing post below.",
    openOnX: "Open @OCFireAuthority on X",
    forLatest: "for the latest.",
    transcriptLabel: "📝 Transcript",
    transcriptNote: "Auto-generated by Whisper. May contain minor errors.",
  },

  // Live news feed (Google News articles)
  liveFeed: {
    title: "News articles",
  },

  // FAQ section (each entry has summary + body paragraphs)
  faq: {
    title: "Why — what's happening, in plain words",
    intro1:
      "The tank holds a liquid that really wants to turn into plastic. To stop that from happening, the company mixes in a tiny amount of a \"safety chemical\" that keeps it calm. That safety chemical only works when the liquid stays cool and has air mixed in.",
    intro2:
      "The tank is heating up. As it heats, the air gets pushed out and the safety chemical stops working. Once that happens, the liquid starts turning into plastic — and that process gives off heat. More heat means it turns into plastic faster. Faster means even more heat. That's the loop firefighters are trying to break.",
    twoTanksQ: "Wait, there are two tanks?",
    twoTanksA1:
      "Yes. Per OCFA Incident Commander Craig Covey's Saturday-morning briefing (we transcribed it from his X video update — it's not in most press coverage):",
    twoTanksA2:
      "Tank #1 (the failing one): ~7,000 gallons of MMA still in the original 34,000-gal storage tank. Heating up, can't be accessed normally because of the broken valve. This is the one the countdown is about.",
    twoTanksA3:
      "Tank #2 (nearby): ~15,000 gallons. Friday night, crews went \"offensive\" with the chemical manufacturer's emergency response team to start neutralizing this second tank — meaning making it inert so it can't be triggered if Tank #1 explodes. This is good and important work, because the worst-case scenario (Tank #1 BLEVE setting off Tank #2) would be much bigger.",
    smellQ: "What does the chemical smell like? How would I know if it reached me?",
    smellA1:
      "MMA has a strong, sweet, fruity smell — OCFA's own description. If you're outside the evacuation zone but suddenly notice a sweet/fruity odor in the air, that may be vapor drifting from the tank. Don't stand around to investigate: move indoors, close windows, turn off any AC that pulls in outside air, and call the OC public info line ({phone}).",
    smellA2:
      "The fruity smell is detectable at very low concentrations — you'll smell it well before it reaches a level that's actually dangerous to breathe. So smelling it isn't the same as being in immediate harm — but it is a signal to take precautions.",
    colorsQ: "What do the colors on OCFA's map mean?",
    colorsA1:
      "OCFA's briefing map has six zones — three circles for \"if it explodes\" and three outer zones for \"if the gas leaks\":",
    colorsA2: "Blast damage circles (closest to the tank):",
    colorsA2a: "Innermost — severe structural damage",
    colorsA2b: "Middle — moderate damage",
    colorsA2c: "Outer — light damage still possible",
    colorsA3: "Gas/vapor zones (broader area):",
    colorsA3a: "Red — flammable; could catch fire or flash if vapor reaches this area",
    colorsA3b: "Orange — immediate health danger; breathing this would cause injury",
    colorsA3c: "Yellow — odor threshold; you'd smell it but it's not harmful at this level",
    colorsA4:
      "OCFA hasn't published the actual distances yet — there's no way to tell from outside which circle your address falls in.",
    valveQ: "Where is the broken valve? Can't they just fix it?",
    valveA1:
      "Officials haven't shown a picture or said exactly which valve. All we know from press conferences is that OCFA Chief Craig Covey described it as \"broken and gummed up,\" and that the damage stops crews from safely getting to the chemical inside.",
    valveA2:
      "Big chemical tanks like this one have several valves — usually on top (for adding chemicals or venting pressure), on the side (sampling ports), and on the bottom (draining). For this kind of tank in an aerospace plant, the broken valve is most likely the one they would normally use to drain the tank or add a stabilizer. Without it working, they can't offload the liquid, can't pump in fresh \"safety chemical,\" and can't relieve the pressure that's building up inside.",
    valveA3:
      "Why not just send someone in to swap the valve? Three reasons: (1) the area right next to the tank has poisonous fumes leaking out, so anyone close enough to touch the valve is in serious danger; (2) the gas around the tank is flammable, so a single spark from a wrench could start a fire or set off the explosion everyone is trying to prevent; (3) the heat may have warped the tank itself, which can seize the valves into the metal so they can't be removed even with the right tools.",
    heatingQ: "Why is it heating up in the first place?",
    heatingA1:
      "A valve on the tank broke. That let a tiny bit of warming start — maybe from sun on the tank, maybe from a small reaction inside. Once the liquid got a little warmer, the air mixed into it started bubbling out. The \"safety chemical\" only works when there's air mixed in, so it stopped doing its job.",
    heatingA2:
      "Now the liquid is slowly turning into plastic, which gives off heat. That heat pushes more air out, which makes more plastic, which makes more heat. It's a feedback loop — the warmer it gets, the faster it gets warmer. Firefighters can't open the tank to pour in fresh safety chemical because the broken valve is in the way and the gas inside could catch fire.",
    waterQ: "Why are they spraying water on it?",
    waterA:
      "To pull heat out faster than the chemical is making it. If gas starts leaking, the water also catches the gas in the air so it doesn't drift over neighborhoods.",
    failQ: "What could actually go wrong?",
    failA1:
      "The tank leaks: a seam pops and 6,000–7,000 gallons spill into the parking lot. The fumes are poisonous and can catch fire, but it's a smaller problem.",
    failA2:
      "The tank explodes: if the heat loop wins, pressure builds up inside until the tank bursts. That's a much bigger blast, with a much bigger poison cloud.",
  },
};

export type Strings = typeof STRINGS;
export type Locale = "en" | "vi" | "es";

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
}
