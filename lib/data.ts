export interface Story {
  id: string;
  section: string;
  title: string;
  dek: string;
  author: string;
  image: string | null;
  body: string[];
}

export const STORIES: Story[] = [
  {
    "id": "orbit",
    "section": "Science",
    "title": "Private Rocket Clears a Key Test, Opening a New Race to Orbit",
    "dek": "A successful fueling rehearsal puts a first launch within weeks, and rivals are taking notice.",
    "author": "Dana Whitfield",
    "image": "rocket",
    "body": [
      "Engineers loaded the vehicle with propellant and ran the countdown to its final seconds on Saturday, the last major hurdle before flight.",
      "The company says its booster is designed to land and fly again, which could sharply lower the cost of reaching orbit.",
      "Outside analysts urge caution. A rehearsal is not a launch, and first flights often slip.",
      "The test began before dawn, with crews clearing the pad and chilling the lines that feed the tanks. A sticking valve caused a forty-minute hold.",
      "“The vehicle told us what it needed to,” the launch director said, adding that the team would spend a week on the data.",
      "At stake is a market for small satellites that has grown faster than the rockets able to carry them. Customers often wait more than a year for a ride.",
      "Regulators must still issue a license. The company hopes to have it by February."
    ]
  },
  {
    "id": "housing",
    "section": "Politics",
    "title": "Lawmakers Strike a Late-Night Deal on Housing",
    "dek": "The compromise trades faster permits for new protections for tenants.",
    "author": "Marcus Bell",
    "image": null,
    "body": [
      "Negotiators emerged after midnight with an agreement neither side called perfect.",
      "A vote is expected early in January.",
      "Under the draft, cities would have ninety days to rule on most residential applications, after which they would count as approved.",
      "In exchange, landlords would have to give longer notice before large rent increases and state a reason for ending a lease.",
      "Builders’ groups called the timeline workable. Tenant advocates said the protections stop short of what was promised.",
      "Both chambers still need to pass the text, and several members have not said how they will vote."
    ]
  },
  {
    "id": "coffee",
    "section": "Business",
    "title": "Your Morning Coffee Is About to Cost More. Again.",
    "dek": "Poor harvests and higher shipping costs are squeezing roasters.",
    "author": "Priya Raman",
    "image": "coffee",
    "body": [
      "Independent cafes say they have absorbed increases for as long as they can.",
      "Several plan to raise prices after the new year.",
      "A dry season in major growing regions cut the harvest, and containers have become more expensive to book.",
      "Small roasters feel it first, because they buy in modest lots and cannot lock in prices far ahead.",
      "Some are changing blends. Others are shrinking the large cup rather than raising its price.",
      "Traders expect relief only if the next harvest is strong, which will not be known for months."
    ]
  },
  {
    "id": "heritage",
    "section": "World",
    "title": "To Save Ancient Sites, Cities Begin Turning Visitors Away",
    "dek": "Timed tickets and daily caps are spreading.",
    "author": "Elena Sorova",
    "image": "temple",
    "body": [
      "Stone steps wear down and timber halls sag under the weight of record crowds.",
      "Officials say limits protect both the buildings and the visit.",
      "At one hilltop pavilion, visitors once queued along a staircase built for a few dozen people at a time.",
      "Now tickets are sold in half-hour slots, and the upper floor opens only on alternate days.",
      "Guides say the change was unpopular for about a month. Then people noticed they could hear themselves think.",
      "Vendors outside are less pleased, and want some of the ticket money spent on the streets below."
    ]
  },
  {
    "id": "bloom",
    "section": "Climate",
    "title": "Gardens Are Blooming in December. Scientists Are Watching.",
    "dek": "A mild autumn has confused the calendar.",
    "author": "Theo Lindqvist",
    "image": "flower",
    "body": [
      "Volunteers have logged flowers weeks or months out of season.",
      "Researchers want several more years of records before drawing firm conclusions.",
      "The sightings come from a volunteer network that has recorded first flowers in the same gardens for years.",
      "A warm spell can trick buds into opening, only for a hard frost to take them.",
      "The greater worry is timing: insects that depend on spring blossom may not adjust at the same pace.",
      "Gardeners are advised to leave the plants alone and write down what they see."
    ]
  },
  {
    "id": "cats",
    "section": "Culture",
    "title": "The Indoor Cat Has Become a Design Client",
    "dek": "Architects are adding ledges, perches and hidden doors.",
    "author": "June Adebayo",
    "image": "cat",
    "body": [
      "What began as a few shelves is now a line in renovation budgets.",
      "The clients, designers report, remain hard to please."
    ]
  },
  {
    "id": "deep",
    "section": "Science",
    "title": "In One Tiny Patch of Sky, Thousands of Galaxies",
    "dek": "Long exposures reveal how crowded the dark really is.",
    "author": "Dana Whitfield",
    "image": "space",
    "body": [
      "Nearly every point of light in a deep-field image is an entire galaxy.",
      "Some of that light set out billions of years ago.",
      "To make such an image, a telescope stares at one dark region for many hours and adds the faint light together.",
      "The reddest smudges are generally the most distant, their light stretched on the long journey here.",
      "Astronomers count, measure and sort them to learn how galaxies grew and merged.",
      "The patch looks empty to the eye, which is exactly why it was chosen."
    ]
  },
  {
    "id": "border",
    "section": "World",
    "title": "Two Neighbors Reopen a Crossing After Nine Years",
    "dek": "Families lined up before dawn.",
    "author": "Elena Sorova",
    "image": null,
    "body": [
      "The first travelers crossed on foot shortly after six.",
      "Trade trucks are due to follow next month."
    ]
  },
  {
    "id": "port",
    "section": "World",
    "title": "Port Strike Ends as Both Sides Claim Gains",
    "dek": "Cargo begins moving Monday.",
    "author": "Sam Okoro",
    "image": null,
    "body": [
      "The deal covers pay and the use of automated cranes.",
      "Clearing the backlog may take two weeks."
    ]
  },
  {
    "id": "rates",
    "section": "Business",
    "title": "Central Bank Holds Rates and Signals Patience",
    "dek": "Officials want more proof that inflation is cooling.",
    "author": "Priya Raman",
    "image": null,
    "body": [
      "Policymakers left borrowing costs unchanged.",
      "Markets had largely expected the pause."
    ]
  },
  {
    "id": "week",
    "section": "Business",
    "title": "The Four-Day Week Gets Its Biggest Trial Yet",
    "dek": "Sixty employers will test it for a year.",
    "author": "Sam Okoro",
    "image": null,
    "body": [
      "Pay stays the same while hours fall.",
      "Researchers will track output, sickness and staff turnover."
    ]
  },
  {
    "id": "mayors",
    "section": "Politics",
    "title": "A New Class of Mayors Bets on Being Boring",
    "dek": "Pipes, buses and sidewalks come first.",
    "author": "Marcus Bell",
    "image": null,
    "body": [
      "Several newly elected leaders are promising repairs over grand projects.",
      "Voters appear willing to give them time."
    ]
  },
  {
    "id": "courts",
    "section": "Politics",
    "title": "Courts Face a Backlog Measured in Years",
    "dek": "Judges say staffing is the core problem.",
    "author": "Marcus Bell",
    "image": null,
    "body": [
      "Some civil cases now wait years for a hearing.",
      "A funding request goes to lawmakers in spring."
    ]
  },
  {
    "id": "novels",
    "section": "Culture",
    "title": "Why Very Long Novels Are Selling Again",
    "dek": "Readers say they want to stay somewhere.",
    "author": "June Adebayo",
    "image": null,
    "body": [
      "Booksellers report strong holiday demand for doorstop fiction.",
      "Book clubs are splitting them into seasons."
    ]
  },
  {
    "id": "theater",
    "section": "Culture",
    "title": "A Tiny Theater Sells Out by Saying Less",
    "dek": "Its hit play has almost no dialogue.",
    "author": "June Adebayo",
    "image": null,
    "body": [
      "The 60-seat house has added performances through March.",
      "The cast rehearsed in silence for a month."
    ]
  },
  {
    "id": "o1",
    "section": "Opinion",
    "title": "Our Cities Need More Benches",
    "dek": "A place to sit is a public service.",
    "author": "Nadia Ferrer",
    "image": null,
    "body": [
      "A bench asks nothing of the person using it.",
      "We should build far more of them."
    ]
  },
  {
    "id": "o2",
    "section": "Opinion",
    "title": "The Case for Doing One Thing at a Time",
    "dek": "Attention is worth defending.",
    "author": "Owen Castell",
    "image": null,
    "body": [
      "Switching tasks feels productive and rarely is.",
      "Try finishing one before opening the next."
    ]
  },
  {
    "id": "o3",
    "section": "Opinion",
    "title": "Orbit Is Not a Junkyard. Not Yet.",
    "dek": "Launch rules should require cleanup plans.",
    "author": "Ravi Menon",
    "image": null,
    "body": [
      "Every dead satellite is a hazard to the next one.",
      "The time to write rules is before the crowding."
    ]
  },
  {
    "id": "o4",
    "section": "Opinion",
    "title": "I Gave Up Phone Maps for a Month",
    "dek": "I got lost, and learned my town.",
    "author": "Clara Voss",
    "image": null,
    "body": [
      "The first week was humbling.",
      "By the fourth, I knew which streets caught the evening sun."
    ]
  },
  {
    "id": "w4",
    "section": "World",
    "title": "Drought Talks Resume Along a Shared River",
    "dek": "Three governments return to the table.",
    "author": "Elena Sorova",
    "image": null,
    "body": [
      "Reservoirs remain well below normal.",
      "Negotiators hope for terms before spring."
    ]
  },
  {
    "id": "w5",
    "section": "World",
    "title": "A Capital Votes to Close Its Center to Cars",
    "dek": "The ban begins with weekends.",
    "author": "Sam Okoro",
    "image": null,
    "body": [
      "Shop owners were split on the plan.",
      "The council will review it after a year."
    ]
  },
  {
    "id": "c2",
    "section": "Climate",
    "title": "Cities Race to Plant Shade Before Summer",
    "dek": "Young trees need a head start.",
    "author": "Theo Lindqvist",
    "image": null,
    "body": [
      "Crews are planting along the hottest streets first.",
      "Watering them is the harder part."
    ]
  },
  {
    "id": "c3",
    "section": "Climate",
    "title": "Home Batteries Move Into the Mainstream",
    "dek": "Outages are changing minds.",
    "author": "Theo Lindqvist",
    "image": null,
    "body": [
      "Installers report waiting lists.",
      "Price remains the main barrier."
    ]
  },
  {
    "id": "u4",
    "section": "Culture",
    "title": "Museums Stay Open Late, and Crowds Follow",
    "dek": "Evenings draw a younger public.",
    "author": "June Adebayo",
    "image": null,
    "body": [
      "Several galleries now close at ten on Fridays.",
      "Cafes nearby have noticed."
    ]
  },
  {
    "id": "u5",
    "section": "Culture",
    "title": "The Quiet Return of the Dinner Party",
    "dek": "Hosts say simple is the point.",
    "author": "June Adebayo",
    "image": null,
    "body": [
      "One pot, mismatched chairs, no fuss.",
      "Guests tend to stay late."
    ]
  },
  {
    "id": "film",
    "section": "Culture",
    "title": "The Slow Art of Film Is Having a Second Life",
    "dek": "A new generation is learning to wait for its pictures.",
    "author": "June Adebayo",
    "image": "camera",
    "body": [
      "On a cold morning, a dozen beginners stand in a parking lot, each allowed exactly twelve frames.",
      "Nobody can check a screen. They meter the light, argue about it, and then, after a long pause, press the shutter.",
      "Labs that nearly closed a decade ago now quote waits of two weeks. Used cameras that sat in drawers have found eager buyers.",
      "The students say the limit is the appeal. With twelve frames, each one has to be worth something.",
      "Their teacher, who learned in a newspaper darkroom, is careful not to call digital photography worse. It is simply faster than thinking, she says.",
      "When the negatives come back, half are blurred or dark. The class studies those the longest."
    ]
  }
];

export const SECTIONS = ["World","Politics","Business","Science","Climate","Culture","Opinion"] as const;

export const story = (id: string) => STORIES.find(s => s.id === id);
export const sectionSlug = (name: string) => name.toLowerCase();
export const storiesIn = (section: string) => STORIES.filter(s => s.section === section);
