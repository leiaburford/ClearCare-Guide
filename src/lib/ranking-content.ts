export type FaqItem = {
  question: string;
  answer: string;
};

export type RankingSection = {
  h1: string;
  heading: string;
  paragraphs: string[];
  faq: FaqItem;
};

export type ContextualLink = {
  href: string;
  anchor: string;
};

export const RANKING_SECTIONS: Record<string, RankingSection> = {
  "/states/florida/sarasota": {
    h1: "Memory Care & Senior Living in Sarasota, FL",
    heading: "How Sarasota Families Can Compare Memory Care Communities",
    paragraphs: [
      "Rather than relying on a single ranking, compare Sarasota memory care communities against the needs of the person who will live there. Write down which daily activities require help, any mobility concerns, and whether the person has wandered or become confused in unfamiliar places.",
      "On each tour, ask how the community secures exits, whether residents can spend time outdoors safely, and how staff respond when a resident becomes agitated. Ask about staffing during evenings and weekends, not only during the daytime tour. Visit at a mealtime if possible to see how residents are offered help and whether the atmosphere feels calm.",
      "In Sarasota, ask for the community's hurricane plan. Find out how families are notified, whether the community shelters in place or evacuates, and how it handles medications and backup power. Sarasota County publishes evacuation information that can help families understand the location.",
      "Check the facility's license and inspection history with Florida's Agency for Health Care Administration. Ask for a written quote that separates the base monthly rate from additional care charges, and find out what happens if the resident later needs more care than the community can provide. This directory does not rank the communities as best overall.",
    ],
    faq: {
      question: "How can I check a Sarasota memory care facility's license?",
      answer:
        "Search for the facility through Florida's Agency for Health Care Administration, which licenses assisted living facilities and publishes inspection information. Ask the community to confirm its license type and any memory care specialty.",
    },
  },
  "/communities/aravilla-sarasota": {
    h1: "Aravilla Sarasota Assisted Living & Memory Care",
    heading: "What to Ask When Touring Aravilla Sarasota",
    paragraphs: [
      "Aravilla Sarasota is listed in this directory as offering assisted living and memory care. The directory does not currently show a published monthly price for this community, so request a written quote directly from Aravilla Sarasota and note the date you received it.",
      "During a tour, ask to see the type of room or apartment that would be available to your family member, as well as dining and common areas. If memory care may be needed now or later, ask whether a resident can move between assisted living and memory care within the community and how that decision is made.",
      "Bring a short list of daily care needs, including bathing, dressing, mobility, and medication. Ask which of these are included in the base rate and which are billed separately. Also ask about one-time move-in fees, rate increases, and refund terms if a resident leaves.",
      "Online reviews and directory descriptions can give you questions to raise, but they are not a substitute for checking current information. Review Florida's Agency for Health Care Administration records for licensing and inspections, and ask the community for its latest resident agreement. Confirm that any information you read refers to the Sarasota community specifically, rather than another location with a similar name.",
    ],
    faq: {
      question: "Does ClearCare Guide publish reviews of Aravilla Sarasota?",
      answer:
        "This listing summarizes community information and is not a review or endorsement. Ask the community for current details, tour if possible, and check the state's licensing and inspection records.",
    },
  },
  "/states/colorado/denver": {
    h1: "Assisted Living & Senior Living in Denver, CO",
    heading: "Comparing Assisted Living Communities in Denver",
    paragraphs: [
      "Start by listing the help your family member needs each day and the activities they want to keep doing independently. Denver communities can differ in the level of assistance included in a quoted monthly price, so ask each one to assess the same list of needs.",
      "Ask for the written residency agreement before paying a deposit. Check the base rate, medication assistance fees, charges for additional care, and the notice required before moving out or raising rates. If public benefits may be needed to pay for care, ask the community which programs it accepts and confirm eligibility with the relevant Colorado agency.",
      "Colorado regulates assisted living residences through the Colorado Department of Public Health and Environment. Look up the community there to review licensing information and available inspection findings.",
      "During winter months, ask how Denver communities keep entrances, sidewalks, and parking areas clear of snow and ice, and whether transportation continues during bad weather. Year-round, consider how easily family members can visit and how residents get to medical appointments. Ask whether transportation is included, limited to scheduled routes, or available for an extra fee. Touring at least one community during a meal or activity can help you compare daily life beyond the appearance of the rooms.",
    ],
    faq: {
      question: "Where can I check a Denver assisted living community's license?",
      answer:
        "The Colorado Department of Public Health and Environment regulates assisted living residences. Use its health facility information to check licensing and available inspection records.",
    },
  },
  "/states/arizona": {
    h1: "Cost of Assisted Living in Arizona & Senior Living Prices",
    heading: "What Makes Up the Monthly Cost of Assisted Living in Arizona",
    paragraphs: [
      "The monthly cost of assisted living in Arizona depends on the community, the type of accommodation, and the amount of care a resident needs. Prices shown in this directory are starting points from the listed communities, not a quote for a particular person.",
      "When requesting estimates, ask each community to price the same care needs. A base rate may cover housing, meals, and housekeeping, while help with bathing, dressing, or medication may be charged in additional care levels. Ask whether the community reassesses residents regularly and how reassessment can change the bill.",
      "Also ask about one-time community or move-in fees, deposits, and whether any part of those payments is refundable. Find out how often rates increase and what notice residents receive.",
      "For Arizona, include a few location-specific questions in the tour: whether electricity or air conditioning is included in the monthly rate, how the community handles power outages during extreme heat, and whether outdoor spaces are usable in different seasons. Families moving to Arizona from another state should ask when payment begins and whether a short-term stay is available.",
      "Check licensing and inspection information through the Arizona Department of Health Services. If you expect to use the Arizona Long Term Care System to help pay for care, confirm both eligibility and whether the community participates.",
    ],
    faq: {
      question: "Why can two Arizona assisted living quotes differ for the same person?",
      answer:
        "Communities package housing, meals, medication help, and personal care differently. Compare itemized written quotes based on the same care needs, including one-time fees.",
    },
  },
  "/states/north-carolina": {
    h1: "Senior Living Costs & Communities in North Carolina",
    heading: "Comparing Senior Living Costs in Charlotte, Raleigh, and Elsewhere",
    paragraphs: [
      "Senior living costs in North Carolina vary with the type of community and the services included. Independent living generally centers on housing, meals, and activities. Assisted living adds help with daily tasks, and memory care is designed for people with dementia who need additional supervision.",
      "The price ranges on this page reflect listings in this directory. They should not be read as a statewide statistical average. To compare actual costs, ask each community for an itemized quote based on the same description of care needs.",
      "North Carolina licenses both assisted living homes and other residential care settings. Ask the community which type of license it holds, and check records with the North Carolina Department of Health and Human Services, Division of Health Service Regulation. When visiting communities in Charlotte or Raleigh, ask whether the quoted rate includes transportation, and consider the distance to the family members who expect to visit regularly.",
      "Make a simple comparison sheet with columns for monthly base rate, care charges, medication fees, move-in fees, and refund terms. Note the expiration date of each quote. Ask what care needs would require a resident to move to another setting, because a later transfer can change both the cost and the location of care.",
    ],
    faq: {
      question: "Are the prices on this page an official North Carolina average?",
      answer:
        "No. They are ranges drawn from the communities listed in this directory. Request current itemized quotes from individual communities for an accurate comparison.",
    },
  },
  "/communities/81-oaks-senior-living": {
    h1: "81 Oaks Senior Living in Sarasota, FL",
    heading: "Comparing Care Options During a Visit to 81 Oaks",
    paragraphs: [
      "81 Oaks Senior Living is listed here as a Sarasota community offering independent living, assisted living, and memory care. If your family is unsure which level of care fits, describe a typical day to the staff: whether help is needed with meals, bathing, dressing, medication, or getting around, and whether memory loss affects safety.",
      "Ask to tour the areas used by residents in the care level you are considering. Find out whether residents in different levels share dining or activities, and whether moving from one level to another requires changing apartments or signing a new agreement.",
      "This directory does not currently list a published price for 81 Oaks. Request a written estimate for the specific care level and apartment type, and ask which services cost extra. Confirm the deposit and refund policy before making a payment.",
      "Families choosing a Sarasota community may also want to ask how the community prepares for hurricanes, communicates with relatives during emergencies, and arranges medical transportation. Check current licensing and inspection records through Florida's Agency for Health Care Administration. Photos and online descriptions can become outdated, so use a visit to confirm the present condition of rooms and shared spaces.",
    ],
    faq: {
      question: "What types of care does 81 Oaks Senior Living offer?",
      answer:
        "The directory lists independent living, assisted living, and memory care for 81 Oaks in Sarasota, FL. Contact the community to confirm current availability and pricing for each.",
    },
  },
};

export const CONTEXTUAL_LINKS: Record<string, ContextualLink[]> = {
  "/": [
    { href: "/states/florida/sarasota", anchor: "memory care facilities in Sarasota, Florida" },
    { href: "/states/colorado/denver", anchor: "assisted living in Denver, CO" },
    { href: "/states/arizona", anchor: "cost of assisted living in Arizona" },
    { href: "/states/north-carolina", anchor: "senior living costs in North Carolina" },
  ],
  "/directory": [
    { href: "/states/florida/sarasota", anchor: "Sarasota, FL memory care communities" },
    { href: "/communities/aravilla-sarasota", anchor: "Aravilla in Sarasota, FL" },
    { href: "/states/colorado/denver", anchor: "Denver assisted living communities" },
    { href: "/states/arizona", anchor: "Arizona assisted living costs" },
    { href: "/states/north-carolina", anchor: "North Carolina senior living prices" },
    { href: "/communities/81-oaks-senior-living", anchor: "81 Oaks senior living care options" },
  ],
  "/states/florida/tampa": [
    { href: "/states/florida/sarasota", anchor: "compare Sarasota memory care" },
    { href: "/communities/81-oaks-senior-living", anchor: "81 Oaks in Sarasota" },
  ],
  "/states/florida/orlando": [
    { href: "/states/florida/sarasota", anchor: "senior and memory care in Sarasota" },
  ],
  "/states/florida": [
    { href: "/communities/aravilla-sarasota", anchor: "Aravilla Sarasota assisted living and memory care" },
    { href: "/communities/81-oaks-senior-living", anchor: "81 Oaks Senior Living in Sarasota" },
  ],
  "/communities/brookdale-the-heights": [
    { href: "/communities/aravilla-sarasota", anchor: "Aravilla Sarasota memory care options" },
  ],
  "/communities/arden-courts-at-tampa": [
    { href: "/communities/aravilla-sarasota", anchor: "compare Aravilla Sarasota" },
  ],
  "/states/colorado": [
    { href: "/states/colorado/denver", anchor: "compare assisted living in Denver" },
  ],
  "/communities/the-sage-oak-lakewood": [
    { href: "/states/colorado/denver", anchor: "assisted living options in nearby Denver" },
  ],
  "/states/colorado/denver": [
    { href: "/states/arizona", anchor: "compare assisted living costs in Arizona" },
  ],
  "/states/georgia/atlanta": [
    { href: "/states/north-carolina", anchor: "compare North Carolina senior living costs" },
  ],
  "/communities/aravilla-sarasota": [
    { href: "/communities/81-oaks-senior-living", anchor: "compare 81 Oaks Senior Living" },
  ],
};

export function rankingSection(path: string) {
  return RANKING_SECTIONS[path] ?? null;
}

export function rankingH1(path: string, fallback: string) {
  return RANKING_SECTIONS[path]?.h1 ?? fallback;
}

export function contextualLinks(path: string) {
  return CONTEXTUAL_LINKS[path] ?? [];
}

export function faqJsonLd(faq: FaqItem) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      },
    ],
  };
}
