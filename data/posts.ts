export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "callout"; label: string; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "two-col"; left: { label: string; text: string }; right: { label: string; text: string } }
  | { type: "stat-row"; stats: { label: string; value: string; note: string }[] }
  | { type: "table"; headers: string[]; rows: string[][]; caption?: string; emphasizeRows?: number[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO format: YYYY-MM-DD
  author: "Sarah" | "Brad";
  category: "Market Update" | "Buyer Tips" | "Seller Tips" | "Neighborhood" | "Team News";
  readTime: string;
  image?: string; // URL for hero/card image
  imageAlt?: string;
  relatedSlugs: string[];
  relatedCitySlugs: string[];
  content: ContentBlock[];
};

export const posts: Post[] = [
  {
    slug: "october-2026-southeast-michigan-market-update",
    title:
      "October 2026 Market Update: Prices Keep Climbing While Homes Take Longer to Sell",
    excerpt:
      "Five of the six counties we follow posted higher prices over the past year, but in most of them homes are taking longer to sell and buyers have more to choose from. Washtenaw and Livingston are the two stories worth watching.",
    date: "2026-11-02",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/october-2026-southeast-michigan-market-update.jpg",
    imageAlt:
      "October 2026 Southeast Michigan market update: prices keep climbing while homes take longer to sell",
    relatedSlugs: [
      "september-2026-southeast-michigan-market-update",
      "zillow-early-winter-metro-detroit-inventory-october-2026",
      "best-time-to-sell-a-house-southeast-michigan",
    ],
    relatedCitySlugs: [
      "rochester-hills-mi",
      "macomb-township-mi",
      "plymouth-mi",
      "brighton-mi",
      "ann-arbor-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Southeast Michigan home prices are still rising. That is the first thing the data through October says, and it holds in five of the six counties we follow. The second thing is more useful: almost everywhere, homes are taking longer to sell, and buyers have more of them to choose from than they did a year ago.",
      },
      {
        type: "paragraph",
        text: "Prices up and pace down is not a contradiction, and it is not a warning. It is what a market looks like when it moves from a sprint to a more measured stride. Understanding exactly where that shift is happening, and where it is not, is the difference between pricing a home well and pricing it against a memory.",
      },
      {
        type: "h2",
        text: "How to Read These Numbers",
      },
      {
        type: "paragraph",
        text: "The figures below cover the twelve months ending in October 2026, which smooths out the seasonal swings that can make any single month misleading. They include all price ranges and all property types, so condominiums and multifamily homes are part of each county's picture. Median sale price and median price per square foot describe the middle of the market. Days on market is an average, and it counts only homes that actually sold.",
      },
      {
        type: "h2",
        text: "The Region at a Glance",
      },
      {
        type: "table",
        headers: [
          "County",
          "Median Sale Price",
          "YoY",
          "Avg Days on Market",
          "YoY",
          "Median $/Sq Ft",
          "YoY",
        ],
        rows: [
          ["Livingston", "$410,000", "+3.4%", "33", "-8.3%", "$234", "+2.6%"],
          ["Oakland", "$375,000", "+2.7%", "29", "+7.4%", "$226", "+1.8%"],
          ["Macomb", "$271,000", "+2.3%", "33", "+6.5%", "$192", "+2.1%"],
          ["St. Clair", "$251,325", "+2.6%", "39", "0.0%", "$177", "+3.5%"],
          ["Wayne", "$210,000", "+5.0%", "36", "+9.1%", "$167", "+3.7%"],
          ["Entire MLS", "$285,000", "+4.0%", "40", "+5.3%", "$198", "+3.1%"],
        ],
        emphasizeRows: [5],
        caption:
          "Trailing twelve months ending October 2026, all price ranges and property types. Source: Realcomp/InfoSparks county statistics.",
      },
      {
        type: "paragraph",
        text: "The region as a whole gained 4.0% on price over the year. Wayne County led its peers at 5.0%, followed by Livingston at 3.4%. Oakland, St. Clair, and Macomb grew more modestly, between 2.3% and 2.7%. Washtenaw County is the one market that moved the other way. Its median sale price of $416,250, the highest of any county in this review, slipped 0.9% from a year ago, and its median price per square foot held flat at $245, also the highest in the group.",
      },
      {
        type: "h2",
        text: "Where the Pace Changed",
      },
      {
        type: "paragraph",
        text: "Look at the days-on-market column and a pattern emerges. Wayne homes took 9.1% longer to sell than a year ago, now averaging 36 days. Oakland rose 7.4% to 29 days. Macomb rose 6.5% to 33 days. None of those numbers is alarming on its own; Oakland remains the quickest county in the group. But they all point the same direction, and the direction matters more than the level.",
      },
      {
        type: "paragraph",
        text: "The reason is visible in the inventory figures. Months of supply, which measures how long it would take to sell every home currently listed if no new ones appeared, has climbed in every county:",
      },
      {
        type: "table",
        headers: ["County", "Months of Supply", "YoY"],
        rows: [
          ["Wayne", "3.5", "+16.7%"],
          ["Washtenaw", "2.7", "+17.4%"],
          ["St. Clair", "2.6", "+8.3%"],
          ["Oakland", "2.5", "+19.0%"],
          ["Macomb", "2.5", "+19.0%"],
          ["Livingston", "2.3", "+9.5%"],
          ["Entire MLS", "2.8", "+12.0%"],
        ],
        emphasizeRows: [6],
        caption:
          "Trailing twelve months ending October 2026, all price ranges and property types. Source: Realcomp/InfoSparks county statistics.",
      },
      {
        type: "paragraph",
        text: "Oakland and Macomb each gained 19% more supply than a year ago. Washtenaw added 17.4%. For context, a market is generally considered balanced between buyers and sellers at roughly five to six months of supply. Every county here remains well short of that mark, which is why prices continue to rise. But the gap is closing, and buyers who spent the last several years competing for a single listing are now comparing several.",
      },
      {
        type: "h2",
        text: "The County Moving the Other Way",
      },
      {
        type: "paragraph",
        text: "Livingston County is the outlier worth studying. It is the only county in this review where homes are selling faster than a year ago, with average days on market down 8.3% to 33. It also carries the second-highest median sale price of the group at $410,000, up 3.4%, and it has the tightest inventory at 2.3 months of supply.",
      },
      {
        type: "paragraph",
        text: "That combination is not a coincidence. When supply is limited and buyers are willing to act, homes move. Livingston shows what the rest of the region looked like when inventory was scarcer, and it is a useful reminder that these shifts are local. A seller in Livingston and a seller in Wayne are operating in measurably different conditions, even though they share a regional headline.",
      },
      {
        type: "paragraph",
        text: "St. Clair County sits between the two stories. Days on market held steady at 39, with price per square foot up 3.5%, the second strongest gain among the counties shown. It is a market that has absorbed more supply without losing momentum.",
      },
      {
        type: "h2",
        text: "Washtenaw: The Premium Market Pauses",
      },
      {
        type: "paragraph",
        text: "Washtenaw deserves its own mention. It has the highest median price and the highest price per square foot of the six counties, yet it is the only one where the median sale price is lower than a year ago. Its months of supply rose 17.4% to 2.7, one of the larger increases in the region.",
      },
      {
        type: "paragraph",
        text: "The pattern fits the rest of the data. Where more homes have come to market, price growth has cooled; where inventory remains scarce, as in Livingston, it has held up. A pause at the top of the range is not a decline in demand for exceptional homes. It is a sign that buyers in the most expensive markets are comparing options, and that a sale price depends on the specific home far more than on the county it sits in.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Selling",
      },
      {
        type: "paragraph",
        text: "Rising prices are real, and sellers across the region have benefited from them. But a longer selling window changes the strategy. In a market where homes sold quickly regardless of presentation, an ambitious list price cost little. In a market where buyers can compare several options and take an extra week to decide, a price set above the evidence tends to cost time, and time is where negotiating leverage quietly leaks away.",
      },
      {
        type: "paragraph",
        text: "The most dependable approach is to price against the most recent comparable closings in your immediate area, present the home with care, and treat the first two weeks on the market as the period of greatest attention. If you would like to understand where your own home sits against what has actually sold nearby, our complimentary home valuation at thepatrickgrp.com/home-valuation offers a current, specific answer rather than a county average.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Buying",
      },
      {
        type: "paragraph",
        text: "For buyers, the most important change is breathing room. More supply and slightly longer selling times mean more opportunity to tour thoughtfully, to ask for a proper inspection period, and to negotiate terms rather than simply match a price. In Oakland and Macomb in particular, where supply has grown fastest, patience is being rewarded in a way it was not a year ago.",
      },
      {
        type: "paragraph",
        text: "That said, the best homes still attract attention quickly in every county, including the ones where averages have drifted upward. Well-presented properties with distinctive character or architectural significance continue to sell ahead of the average. Buyers who see new listings early have a real advantage, which is the purpose of our VIP Buyer program at thepatrickgrp.com/vip-buyers, where curated listings and off-market opportunities reach members before they reach the public.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "October's data describes a market that is healthy and maturing. Prices are higher than last year in five of six counties, inventory is rebuilding steadily, and the speed of a sale now depends more on the individual home and the individual county than it has in years. Livingston is moving faster. Wayne and Oakland are moving a little slower. Washtenaw, the priciest county in the group, is the one place where the median price eased as supply grew.",
      },
      {
        type: "paragraph",
        text: "None of this calls for alarm. It calls for local, current information and a plan built around it. If you are weighing a move in the coming months, we would welcome the conversation at thepatrickgrp.com/contact.",
      },
      {
        type: "callout",
        label: "Unconditional Release Guarantee",
        text: "Sarah Patrick, Principal Broker. The Patrick Group at Oak & Stone Real Estate. 248.755.3545. Every engagement carries our Unconditional Release Guarantee. If our service ever falls short of the standard you expect, you may end the relationship at any time, no obligation.",
      },
    ],
  },
  {
    slug: "september-2026-southeast-michigan-market-update",
    title:
      "September 2026 Market Update: The Fall Shift Arrived on Schedule",
    excerpt:
      "Last month we said the seasonal slowdown was coming. In September it showed up: more homes for sale than any September in three years, homes taking a little longer to sell, and sellers giving up half a percent at the closing table. Here is what that means if you are buying or selling this fall.",
    date: "2026-10-06",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/september-2026-southeast-michigan-market-update.jpg",
    imageAlt:
      "September 2026 Southeast Michigan market update: the fall shift arrived on schedule",
    relatedSlugs: [
      "august-2026-southeast-michigan-market-update",
      "rates-7-28-october-listing-vs-spring-oakland-county-2026",
      "best-time-to-sell-a-house-southeast-michigan",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "sterling-heights-mi",
      "plymouth-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "In last month's update I wrote that August was likely one of the last easy months of the year, because every autumn the market slows and every January it reaches its slowest point. September's numbers are in, and the slowdown arrived right on time.",
      },
      {
        type: "paragraph",
        text: "None of it is dramatic. Prices are still higher than a year ago almost everywhere. But three things moved in the same direction at once, and together they tell you a great deal about how to approach the next few months.",
      },
      {
        type: "h2",
        text: "The Month in Three Numbers",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Months of Inventory",
            value: "3.5",
            note: "Highest September in three years",
          },
          {
            label: "Sale-to-List Price",
            value: "99.5%",
            note: "Down from 100% in August",
          },
          {
            label: "Average Days on Market",
            value: "37",
            note: "Up from 34 in August",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Inventory rose, sellers gave a little on price, and homes took a few more days to sell. That is what a market looks like when buyers start to have real choices, and it is exactly what the calendar predicted.",
      },
      {
        type: "h2",
        text: "More Choice Than Any Fall in Three Years",
      },
      {
        type: "paragraph",
        text: "Months of supply is the clearest single measure of who holds the advantage. It answers a simple question: if no new homes came on the market, how long would it take to sell everything currently listed? Here is September, three years apart:",
      },
      {
        type: "table",
        headers: ["County", "Sept 2023", "Sept 2025", "Sept 2026"],
        rows: [
          ["Oakland", "2.0", "2.6", "3.2"],
          ["Macomb", "1.6", "2.4", "3.0"],
          ["Wayne", "2.9", "3.7", "4.0"],
          ["Region overall", "2.3", "2.9", "3.5"],
        ],
        emphasizeRows: [3],
        caption:
          "Months of supply, all price ranges and property types. Source: Realcomp/InfoSparks.",
      },
      {
        type: "paragraph",
        text: "Every county we follow is now at its highest supply reading since at least early 2023. Washtenaw, which we added to this report in September, jumped 42.9% in a single year to 4.0 months. Oakland is up 23.1%, Macomb 25.0%.",
      },
      {
        type: "paragraph",
        text: "For perspective, a market is generally considered balanced somewhere around five to six months of supply. We are not there, and Southeast Michigan is still a seller's market. It is simply the mildest seller's market we have had in three years, and buyers can feel the difference.",
      },
      {
        type: "h2",
        text: "Where Prices Went",
      },
      {
        type: "table",
        headers: ["County", "Median Sale Price", "vs. Last September", "Months of Supply"],
        rows: [
          ["Livingston", "$418,610", "+3.4%", "2.9"],
          ["Washtenaw", "$405,000", "-8.0%", "4.0"],
          ["Oakland", "$380,000", "+1.3%", "3.2"],
          ["Macomb", "$281,000", "+3.3%", "3.0"],
          ["Genesee", "$234,500", "+2.0%", "3.4"],
          ["Wayne", "$218,000", "+3.8%", "4.0"],
          ["Region overall", "$295,000", "+4.3%", "3.5"],
        ],
        emphasizeRows: [6],
        caption:
          "September 2026, all price ranges and property types. Source: Realcomp/InfoSparks county statistics.",
      },
      {
        type: "paragraph",
        text: "If you compare these to August you will see lower numbers almost across the board. Oakland's median went from $395,000 to $380,000. Wayne went from $230,000 to $218,000. That is the normal seasonal pattern rather than a reversal: prices have softened every fall and firmed again every spring for three years running. The comparison that matters is the year-over-year column, and five of six counties are still up.",
      },
      {
        type: "paragraph",
        text: "The exception is the most useful lesson in the report. Washtenaw took on the most new inventory of any county, and it is the only one where the median price fell, down 8.0% from a year ago, with homes averaging 48 days to an accepted offer. Livingston sits at the other end: the tightest supply at 2.9 months, the fastest sales at 26 days, and price per square foot up 5.7%. Last month's conclusion holds. When buyers get more options, sellers lose pricing power, and the counties with the most new competition are the ones where prices are working hardest.",
      },
      {
        type: "h2",
        text: "The Half Percent",
      },
      {
        type: "paragraph",
        text: "In August, the typical home in every county we follow sold for 100% of its last asking price. In September the region slipped to 99.5%, with Oakland at 99.5% and Washtenaw at 99.4%. Region-wide, last September still closed at a full 100%, so the give arrived a little earlier this year.",
      },
      {
        type: "paragraph",
        text: "Half a percent sounds small. On a $380,000 Oakland home it is about $1,900, and it is the first sign that buyers are using their extra choices at the negotiating table. Remember too that this figure measures the final asking price, not the original one. Homes that cut their price before selling still count close to 100%. The real cost of overpricing never shows up in this number. It shows up in time.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Selling",
      },
      {
        type: "paragraph",
        text: "The calendar is the most important factor right now. A home listed in early October that sells at its county average, and then takes the usual 30 to 45 days from accepted offer to keys, closes in early to mid December. A home that misses on price in its first few weeks will be shown in January, when the region averaged 51 days on market this year, compared with 37 now.",
      },
      {
        type: "paragraph",
        text: "You are also competing with more homes than at any time in three years. Buyers are comparing, and they are noticing which listings are priced to the evidence and which are priced to last spring. Price against the last ninety days of closed sales in your neighborhood, prepare the home before the photos are taken, and you will very likely still get a strong result. If you would like to know where your own home stands, our complimentary home valuation at thepatrickgrp.com/home-valuation is the fastest way to find out.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Buying",
      },
      {
        type: "paragraph",
        text: "This is the most choice you have had in three autumns. In Oakland and Washtenaw, sellers have started closing below their asking price for the first time since spring, and in Washtenaw, with prices down from a year ago and homes averaging seven weeks to an offer, there is genuine room to negotiate.",
      },
      {
        type: "paragraph",
        text: "Do not assume that applies everywhere. Livingston homes are still selling in under four weeks, and a well prepared, well priced home in any county still draws attention fast. Choosing your battles matters. Buyers in our VIP Buyer program at thepatrickgrp.com/vip-buyers see our listings and off-market opportunities before the public does.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "September did exactly what the last three Septembers did, only with more homes for sale. Nothing about it suggests a weakening market. Prices are higher than a year ago in five of six counties, and sellers are still getting close to full asking price. What it does suggest is that the next three months reward preparation and accurate pricing more than they have in years. If you would like to talk through what these numbers mean for your plans, we would welcome the conversation at thepatrickgrp.com/contact.",
      },
      {
        type: "callout",
        label: "Unconditional Release Guarantee",
        text: "Sarah Patrick, Principal Broker. The Patrick Group at Oak & Stone Real Estate. 248.755.3545. Every engagement carries our Unconditional Release Guarantee. If our service ever falls short of the standard you expect, you may end the relationship at any time, no obligation.",
      },
    ],
  },
  {
    slug: "august-2026-southeast-michigan-market-update",
    title:
      "August 2026 Market Update: How Long It Really Takes to Sell a Home Right Now",
    excerpt:
      "Prices rose again in August and sellers got their full asking price in every county we follow. But homes are taking about a month to sell, and if the last three years are any guide, that number is about to get longer.",
    date: "2026-09-08",
    author: "Sarah",
    category: "Market Update",
    readTime: "7 min read",
    image: "/images/insights/august-2026-southeast-michigan-market-update.jpg",
    imageAlt:
      "August 2026 Southeast Michigan market update: about a month to sell, for now",
    relatedSlugs: [
      "fed-vote-september-2026-southeast-michigan-timing",
      "june-2026-southeast-michigan-market-update",
      "best-time-to-sell-a-house-southeast-michigan",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "sterling-heights-mi",
      "st-clair-shores-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "August was a good month to have sold a home in Southeast Michigan. Prices rose, buyers were active, and in every county we follow the typical seller got 100% of their asking price.",
      },
      {
        type: "paragraph",
        text: "It was also, in all likelihood, one of the last easy months of the year. Not because anything is wrong with the market, but because of a pattern that repeats every single fall and still manages to catch people off guard.",
      },
      {
        type: "paragraph",
        text: "Here is what August actually did, and what it suggests about the next few months.",
      },
      {
        type: "h2",
        text: "The Month in Three Numbers",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Median Sale Price",
            value: "$300,000",
            note: "+5.3% vs last August",
          },
          {
            label: "Months of Inventory",
            value: "3.4",
            note: "Up about 21% from a year ago",
          },
          {
            label: "Sale-to-List Price",
            value: "100%",
            note: "Every county, unchanged",
          },
        ],
      },
      {
        type: "paragraph",
        text: "The inventory figure deserves a plain translation: if no new homes came on the market at all, it would take about three and a half months to sell everything currently listed. A year ago that figure was closer to two and three quarters months.",
      },
      {
        type: "paragraph",
        text: "Read together, those three numbers describe a market that is healthy but no longer frantic. For perspective, most people consider a market genuinely balanced between buyers and sellers somewhere around five to six months of inventory. We are not there. Sellers still hold the advantage in Southeast Michigan. It is simply a smaller advantage than last year, and buyers notice, because for the first time in a while they have more than one house to choose from.",
      },
      {
        type: "h2",
        text: "Where the Growth Happened May Surprise You",
      },
      {
        type: "table",
        headers: ["County", "Median Sale Price", "vs. Last August", "Inventory Change"],
        rows: [
          ["Livingston", "$439,000", "+12.3%", "Down 3.8%"],
          ["Oakland", "$395,000", "+2.6%", "Up 20.0%"],
          ["St. Clair", "$283,500", "+16.9%", "Up 3.3%"],
          ["Macomb", "$281,000", "+1.3%", "Up 21.7%"],
          ["Genesee", "$239,900", "+6.6%", "Up 10.0%"],
          ["Wayne", "$230,000", "+7.0%", "Up 11.4%"],
        ],
        caption:
          "August 2026, all price ranges and property types. Source: Realcomp/InfoSparks county statistics.",
      },
      {
        type: "paragraph",
        text: "The two counties with the smallest price gains, Oakland and Macomb, are also the two that took on the most new competition. Livingston, the only county where the number of homes for sale actually went down, led the region on price.",
      },
      {
        type: "paragraph",
        text: "That is not a coincidence, and it is the clearest lesson in this month's data. When buyers get more options, sellers lose pricing power. Oakland's price per square foot rose just 1.2% over a full year. Macomb's median gained 1.3%. Neither county is weak; both simply absorbed most of the region's new listings, and their price growth is what paid for it.",
      },
      {
        type: "h2",
        text: "How Long Homes Are Actually Taking to Sell",
      },
      {
        type: "paragraph",
        text: "This is where I see the widest gap between what sellers expect and what the numbers show.",
      },
      {
        type: "paragraph",
        text: "In August, here is how long it took the typical home to go from listed to an accepted offer:",
      },
      {
        type: "table",
        headers: ["County", "Days on Market"],
        rows: [
          ["Oakland", "25"],
          ["Livingston", "27"],
          ["Macomb", "29"],
          ["Wayne", "31"],
          ["Genesee", "34"],
          ["St. Clair", "35"],
          ["Region overall", "34"],
        ],
        emphasizeRows: [6],
        caption: "Average days from listing to accepted offer, August 2026.",
      },
      {
        type: "paragraph",
        text: "Most homeowners I talk with guess something closer to a week. That expectation is a holdover from 2021 and it has not been accurate for some time. Even Oakland County, the fastest market in the region, takes about three and a half weeks.",
      },
      {
        type: "paragraph",
        text: "And August is one of the fastest stretches of the year. Every autumn the market slows, and every January it reaches its slowest point. This is not a forecast. It has happened three years running. Here is what this past January looked like against August:",
      },
      {
        type: "table",
        headers: ["County", "August 2026", "January 2026"],
        rows: [
          ["Oakland", "25 days", "43 days"],
          ["Macomb", "29 days", "42 days"],
          ["Wayne", "31 days", "44 days"],
          ["Region overall", "34 days", "51 days"],
        ],
        emphasizeRows: [3],
        caption: "Average days on market, August 2026 vs January 2026.",
      },
      {
        type: "paragraph",
        text: "Homes took roughly 50% to 70% longer to sell in January than they do right now. Sellers also accepted slightly less. In each of the last three Januaries, the typical home closed at about 98.5% of its most recent asking price rather than the flat 100% we saw last month.",
      },
      {
        type: "h3",
        text: "Three Things Worth Knowing About That Number",
      },
      {
        type: "bullets",
        items: [
          "It only counts homes that sold. Listings that sat for months and were eventually withdrawn are not in the average. The true wait, counting homes that never found a buyer, is longer than these figures suggest.",
          "It ends at the accepted offer, not at the closing. Add another 30 to 45 days for inspections, appraisal, and the lender. A home that sells in 25 days typically hands over keys closer to two months from listing.",
          "It is an average across everything. Well prepared, well priced homes beat it comfortably. Homes priced on optimism are what drag it upward.",
        ],
      },
      {
        type: "paragraph",
        text: "Put those together and the practical math is simple. A home listed in early September that performs at its county average is likely closing in late October or early November. A home listed at the end of October is being evaluated by buyers in December and January, the slowest and most price-sensitive weeks of the year.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Selling",
      },
      {
        type: "paragraph",
        text: "The 100%-of-asking figure is the most encouraging number in this report, and it is also the most frequently misunderstood, so it is worth being precise.",
      },
      {
        type: "paragraph",
        text: "It measures the sale price against the most recent asking price, not the original one. A home that lists too high, sits for a month, reduces twice, and then sells is still recorded as receiving 100% of asking. The owner lost real money and real time. The statistic never shows it.",
      },
      {
        type: "paragraph",
        text: "That is the entire lesson of August in one sentence. You will almost certainly get your asking price. The only question that determines your outcome is which asking price, and that gets decided before the sign goes in the yard rather than at the closing table.",
      },
      {
        type: "paragraph",
        text: "If you are considering waiting until spring, go in with clear eyes. You would be listing into January conditions first, when homes take about half again as long to sell and buyers negotiate harder. If you would like to know what August did to your particular home rather than to your county, our complimentary home valuation at thepatrickgrp.com/home-valuation is the fastest way to find out.",
      },
      {
        type: "h2",
        text: "What This Means If You Are Buying",
      },
      {
        type: "paragraph",
        text: "August handed buyers in Oakland and Macomb the best conditions they have seen in several years: more homes to choose from, no change in how quickly the market moves, and sellers who can see the competition building around them.",
      },
      {
        type: "paragraph",
        text: "There is one situation worth calling out specifically. If you own a home in Oakland County and want to move up within Oakland County, flat appreciation is quietly working in your favor. When prices rise only 2.6%, the gap between the home you own and the home you want stops widening, which means the cost of trading up holds steady. That window does not usually stay open long.",
      },
      {
        type: "paragraph",
        text: "The counties moving the other direction deserve more urgency. Livingston and St. Clair are appreciating several times faster than the corridor with tighter inventory, so waiting carries a real cost there. Buyers in our VIP Buyer program at thepatrickgrp.com/vip-buyers see our listings and off-market opportunities before the public does, which matters most in exactly those markets.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "August was not a soft month. Prices rose region-wide, every county paid full asking price, and homes sold as quickly as they did a year ago. What changed is that buyers finally have choices, and choices are what slow a market down and flatten price growth.",
      },
      {
        type: "paragraph",
        text: "None of that is cause for alarm. It is cause for accuracy. The sellers who do well this autumn will be the ones who price against the last ninety days of evidence rather than against a memory of 2021, and who understand that the calendar is working against them a little more with each passing week. If you would like to talk through what these numbers mean for your own plans, we would welcome the conversation at thepatrickgrp.com/contact.",
      },
      {
        type: "callout",
        label: "Unconditional Release Guarantee",
        text: "Sarah Patrick, Principal Broker. The Patrick Group at Oak & Stone Real Estate. 248.755.3545. Every engagement carries our Unconditional Release Guarantee. If our service ever falls short of the standard you expect, you may end the relationship at any time, no obligation.",
      },
    ],
  },
  {
    slug: "fed-vote-september-2026-southeast-michigan-timing",
    title: "Rates Finally Fell. Read the Fed Vote Before You Celebrate.",
    excerpt:
      "The 30-year dropped to 6.67 percent, snapping a six-week climb. But July's Fed vote was 9 to 3, and all three dissents wanted rates higher. For Southeast Michigan sellers, that changes the calendar more than the rate does.",
    date: "2026-08-17",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/fed-vote-timing-august-2026.jpg",
    imageAlt:
      "August 2026 Southeast Michigan market update: rates fell, but the Fed is not done",
    relatedSlugs: [
      "june-2026-southeast-michigan-market-update",
      "how-to-avoid-home-contract-collapse",
      "best-time-to-sell-a-house-southeast-michigan",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "sterling-heights-mi",
      "macomb-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The 30-year dropped to 6.67 percent, snapping a six-week climb. But July's Fed vote was 9 to 3, and all three dissents wanted rates higher. For Southeast Michigan sellers, that changes the calendar more than the rate does.",
      },
      {
        type: "paragraph",
        text: "For six straight weeks this summer, the 30-year fixed went up. Last week it finally went down, to 6.67 percent in Freddie Mac's survey, with the 15-year at 5.96 percent. It is a small move, two basis points, and it will not change anyone's monthly payment in a way they can feel.",
      },
      {
        type: "paragraph",
        text: "The interesting part is why it happened, and almost nobody covered that.",
      },
      {
        type: "h2",
        text: "The Vote Matters More Than the Number",
      },
      {
        type: "paragraph",
        text: "Rates eased because July's employment report showed the country unexpectedly shedding jobs, and because the inflation reading that followed came in on target rather than above it. Those two data points did not raise the odds of a rate cut. They lowered the odds of a rate increase.",
      },
      {
        type: "paragraph",
        text: "That distinction is the whole story. When the Federal Open Market Committee met in July and held its benchmark at 3.50 to 3.75 percent, the vote was 9 to 3. All three dissents wanted rates to go up. For most of this summer, the live debate inside the Fed has not been about when borrowing costs fall. It has been about whether they climb further.",
      },
      {
        type: "paragraph",
        text: "If you have been waiting to make a move because you assume rates drift lower from here, that assumption is doing more work than the evidence supports.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "30-Year Fixed",
            value: "6.67%",
            note: "First decline in six weeks (Freddie Mac, Aug 13)",
          },
          {
            label: "Metro Detroit Inventory",
            value: "+20%",
            note: "Year over year, up 7.6% from June (Realcomp)",
          },
          {
            label: "Metro Detroit Median",
            value: "$348,625",
            note: "Highest of 2026, up 4.8% (Realcomp)",
          },
        ],
      },
      {
        type: "h2",
        text: "Twenty Percent More Inventory, and a Record Median Anyway",
      },
      {
        type: "paragraph",
        text: "Now bring it home, because the local numbers are stranger than the national ones.",
      },
      {
        type: "paragraph",
        text: "Inventory across metro Detroit is up more than 20 percent from a year ago and more than 7.6 percent from June alone. Buyers have meaningfully more to choose from than they did last summer. And yet the median sale price in July was $348,625, up 4.8 percent year over year and the highest figure of 2026.",
      },
      {
        type: "paragraph",
        text: "Those two facts are supposed to contradict each other. More supply is supposed to soften price. It has not, and the reason is worth understanding: absorption has narrowed. Buyers are not paying more for everything. They are paying more for a smaller slice of the market, and passing on the rest.",
      },
      {
        type: "paragraph",
        text: "The county-level detail says the same thing. Oakland County posted a July median of $401,750, up 4.4 percent, on closings that eased 2.3 percent. Macomb County led the region on price with a median of $295,500 against $280,000 a year ago, a 5.5 percent gain, on the shallowest sales dip of the three counties at 1.4 percent. Prices are not breaking anywhere. Volume is simply thinner, and it is concentrating.",
      },
      {
        type: "h2",
        text: "What the Split Market Means for You",
      },
      {
        type: "h3",
        text: "If You Are Buying",
      },
      {
        type: "paragraph",
        text: "Selection is the best it has been in three years, and that is a real advantage that has nothing to do with your rate. Homes that have been listed past thirty days have sellers who have already recalibrated, and that is where terms live: a rate buydown, closing cost credits, a repair concession. Those move your actual monthly cost far more than waiting for a price correction the fundamentals do not support. Get fully underwritten rather than pre-qualified, because in a market with more inventory, the cleanest offer still wins the property worth having.",
      },
      {
        type: "h3",
        text: "If You Are Selling",
      },
      {
        type: "paragraph",
        text: "The 20 percent inventory number is your competition, and it has already arrived. Waiting for autumn to thin the field is a strategy built on a market that no longer exists. The homes clearing quickly right now are the prepared ones: priced to the last thirty days of closed comps rather than to a memory of 2022, and presented well enough that the first showing does the work. The gap between a prepared listing and an unprepared one on the same street has never been wider than it is this season.",
      },
      {
        type: "paragraph",
        text: "There is a second reason for sellers to pay attention to the Fed debate. Your own rate matters less than most people assume if you are carrying substantial equity into your next purchase, because the financed balance is small relative to the price. The rate that decides your timeline is the one available to the buyer standing behind you. If borrowing costs climb from here, that buyer's budget contracts, and your window narrows even though nothing about your own position changed.",
      },
      {
        type: "bullets",
        items: [
          "Buyers: target listings past thirty days and lead with terms before you push on price.",
          "Buyers: get fully underwritten, not just pre-qualified, so your offer carries weight against the added competition for well-prepared homes.",
          "Sellers: price to the last thirty days of closed comps in your specific city, not to the spring peak or to 2022.",
          "Sellers: put the money into prep and presentation before listing. In a 20 percent deeper market, the first showing is the only one you are guaranteed.",
          "Both: model your actual numbers with a lender before you build a plan around a rate forecast. We are glad to share our list of recommended service providers on request.",
        ],
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "The rate headline this week was a decline, and it was genuinely good news. But the mechanism behind it was a reduced chance of rates going higher, not a signal that they are headed lower. Meanwhile, Southeast Michigan is running a market with 20 percent more inventory and a record median price at the same time, which only makes sense once you accept that buyers have stopped rewarding sellers for simply being listed. Preparation is the variable now. It is the one you control, and it is the one the data keeps paying for.",
      },
      {
        type: "paragraph",
        text: "Thinking about a move while inventory is this deep? Let us look at the numbers for your specific city and price band. Request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "how-to-avoid-home-contract-collapse",
    title:
      "The Highest Offer Might Be Your Biggest Risk: How to Avoid a Home Contract Collapse",
    excerpt:
      "Nearly 1 in 7 home-sale agreements collapsed in January, a record high. In a market this shaky, the best offer is not the highest one. It is the one most likely to close. Here is how to vet the buyer and the agents before you accept.",
    date: "2026-07-08",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "5 min read",
    image: "/images/insights/how-to-avoid-home-contract-collapse.jpg",
    imageAlt:
      "A real estate purchase agreement stamped contract failed beside a set of house keys",
    relatedSlugs: [
      "cost-to-sell-a-house-michigan",
      "best-time-to-sell-a-house-southeast-michigan",
      "how-to-win-a-bidding-war-metro-detroit",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Recent real estate market data reveals a sobering reality for home sellers: nearly 1 in 7 home-sale agreements collapsed in January alone, marking a record high for contract cancellations. With buyer cold feet and financial anxiety stretching across the market, accepting the highest offer on the table is no longer a guaranteed win. Today, a successful sale requires looking far beyond the purchase price.",
      },
      {
        type: "paragraph",
        text: "To ensure your home actually makes it to the closing table, you need to look past the dollar signs and vet two critical components of the deal: the buyer's true readiness and the experience of the agents involved.",
      },
      {
        type: "h2",
        text: "Look Beyond the Price Tag: Vet the Buyer",
      },
      {
        type: "paragraph",
        text: "A massive offer looks great on paper, but it is completely worthless if the transaction falls apart during escrow. When evaluating incoming offers, you and your agent should look at these critical indicators of buyer commitment and stability:",
      },
      {
        type: "bullets",
        items: [
          "The strength of their financing: Are they fully pre-approved, or just pre-qualified? What is their down payment situation? In an uncertain economy, buyers using every last cent of their savings for a down payment are the most likely to panic and back out when facing unexpected costs.",
          "The earnest money deposit (EMD): How much skin in the game do they have? A high EMD shows seriousness and financial liquidity. A weak, low EMD makes it incredibly easy, and virtually painless, for a buyer to walk away over minor issues.",
          "Have they actually seen the house? Sight-unseen offers, or buyers who rushed through a five-minute walkthrough, are prime candidates for buyer's remorse once the due diligence period begins.",
          "Confidence versus hesitation: Pay close attention to their behavior early on. Are they moving forward smoothly, or do you have to constantly hand-hold, convince, and talk them into things during due diligence? If they are second-guessing everything before the appraisal even hits, it is a sign they are looking for an exit ramp.",
        ],
      },
      {
        type: "h2",
        text: "Vet the Agents: Experience Over Favoritism",
      },
      {
        type: "paragraph",
        text: "In a market where contracts are crashing at record rates, you cannot afford to hire an agent based on sentimentality. Both the listing agent and the buyer's agent need to be seasoned professionals, not just a well-meaning friend or family member.",
      },
      {
        type: "h3",
        text: "Vetting Your Listing Agent",
      },
      {
        type: "paragraph",
        text: "Your agent is your first line of defense. If they are not showing professional standards from day one, your sale is already at risk. Make sure your listing agent checks these boxes during your initial interview:",
      },
      {
        type: "bullets",
        items: [
          "Professionalism from the jump: Are they bringing polished, data-backed marketing materials to your listing appointment, or are they just winging it?",
          "High-quality presentation: Will they invest in professional photography and staging advice, or are they planning to take quick photos on their smartphone?",
          "Contract mastery: Are the contracts clean, and can the agent clearly explain every clause to you? If they cannot break down your risks and protections seamlessly, they will not be able to defend you when a deal starts to go sideways.",
          "Proving their experience: If an agent cannot prove their track record or explain the specific signs they look for to protect your transaction, consider it a major red flag.",
        ],
      },
      {
        type: "h3",
        text: "Vetting the Buyer's Agent",
      },
      {
        type: "paragraph",
        text: "Do not forget to look across the aisle. An experienced listing agent will actively vet the buyer's agent. An inexperienced agent representing the buyer often fails to manage their client's expectations, panics during home inspections, or mismanages contract deadlines, all of which can turn a perfectly salvageable deal into a collapse.",
      },
      {
        type: "callout",
        label: "The Big Takeaway",
        text: "In a market defined by stretched affordability and economic unease, the best offer is not the one that promises the most money. It is the one most likely to close. Protect your equity by partnering with an experienced professional who knows how to spot the red flags early.",
      },
      {
        type: "paragraph",
        text: "Thinking about selling this year? Before you accept an offer, get a strategy grounded in current market conditions and a team that vets every deal for you. Request a valuation at thepatrickgrp.com/home-valuation, or reach us directly at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "june-2026-southeast-michigan-market-update",
    title:
      "June 2026 Market Update: Prices Are Still Climbing, but Homes Are Sitting Longer",
    excerpt:
      "Median prices rose across all six Southeast Michigan counties in June. So did days on market almost everywhere. Here is what that combination means if you are buying or selling this summer.",
    date: "2026-07-01",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/june-2026-southeast-michigan-market-update.jpg",
    imageAlt:
      "Southeast Michigan homes in summer with median prices rising and homes taking longer to sell",
    relatedSlugs: [
      "may-2026-southeast-michigan-market-pulse",
      "best-time-to-sell-a-house-southeast-michigan",
      "spring-2026-southeast-michigan-market-update",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "sterling-heights-mi",
      "warren-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Two things happened in the Southeast Michigan market in June, and on the surface they seem to contradict each other. Median prices rose year-over-year in every county we track. At the same time, homes took longer to sell in almost every one of them. Rising prices usually signal a hot market and a shrinking clock; a lengthening clock usually signals cooling. In June, we got both at once.",
      },
      {
        type: "paragraph",
        text: "That combination is the whole story of this summer, and understanding it is the difference between pricing a home well and watching it sit.",
      },
      {
        type: "h2",
        text: "The June Numbers, County by County",
      },
      {
        type: "paragraph",
        text: "Here is where the six counties across our service area landed for June 2026, with the year-over-year change on each figure.",
      },
      {
        type: "table",
        headers: [
          "County",
          "Median Price",
          "YoY",
          "Avg. DOM",
          "YoY",
          "Median $/Sq Ft",
          "YoY",
        ],
        rows: [
          ["Washtenaw", "$422,000", "+2.2%", "46", "+9.5%", "$245", "+0.4%"],
          ["Livingston", "$400,000", "+2.0%", "35", "-5.4%", "$231", "+3.6%"],
          ["Oakland", "$370,000", "+3.1%", "29", "+7.4%", "$224", "+1.8%"],
          ["Macomb", "$270,000", "+3.8%", "33", "+10.0%", "$191", "+2.7%"],
          ["Monroe", "$267,400", "+6.8%", "46", "+12.2%", "$178", "+5.3%"],
          ["Wayne", "$208,500", "+6.9%", "35", "+6.1%", "$166", "+4.4%"],
        ],
        caption:
          "June 2026 closed-sale data across The Patrick Group service area. Source: Realcomp.",
      },
      {
        type: "paragraph",
        text: "Every county appreciated. The strongest year-over-year price gains came from the two most accessible markets, Wayne at 6.9 percent and Monroe at 6.8 percent, where demand continues to press against limited supply. Washtenaw remains the premium of the group at a $422,000 median and $245 per square foot, though its appreciation has flattened to a fraction of a percent on a price-per-foot basis, which is what a market near its ceiling tends to look like. Oakland and Macomb, the heart of our work, posted steady mid-single-digit gains that reflect health rather than froth.",
      },
      {
        type: "h2",
        text: "The Signal Worth Watching: Days on Market",
      },
      {
        type: "paragraph",
        text: "The price column is reassuring. The days-on-market column is the one that should shape your strategy.",
      },
      {
        type: "paragraph",
        text: "Average days on market rose year-over-year in five of the six counties, and in several by double digits: Monroe up 12.2 percent, Macomb up 10 percent, Washtenaw up 9.5 percent, Oakland up 7.4 percent, Wayne up 6.1 percent. Only Livingston moved the other way, improving 5.4 percent to 35 days. Homes are still selling, and the absolute numbers remain reasonable by historical standards. Oakland at 29 days is not a slow market. The point is the direction. Across the region, it is taking longer to get to a signed contract than it did a year ago.",
      },
      {
        type: "paragraph",
        text: "Put the two columns together and the picture resolves. Prices are being held up by owners who bought or refinanced at lower rates and have no urgency to sell, which keeps supply tight and the median firm. At the same time, buyers financing in the mid-6 percent range are more selective and more patient, which stretches the time a home spends on the market. The market is not cooling in price. It is cooling in pace.",
      },
      {
        type: "h2",
        text: "What Price per Square Foot Confirms",
      },
      {
        type: "paragraph",
        text: "Median price per square foot is the cleaner appreciation gauge because it strips out the effect of larger or smaller homes selling in a given month. In June it rose everywhere, from a nominal 0.4 percent in Washtenaw to 5.3 percent in Monroe. Nothing in that column suggests a market losing value. It suggests a market climbing at a measured, sustainable grade rather than the steep one of a few years ago. For owners, that is the healthier kind of appreciation. It holds.",
      },
      {
        type: "h2",
        text: "What This Means if You Are Buying",
      },
      {
        type: "paragraph",
        text: "You have more room than a buyer did a year ago, and it is showing up as time rather than price. Well-located homes are still moving, but the frenzy that forced instant, unconditional offers has eased in most segments. That gives you space to tour properly, to write a considered offer, and to keep an inspection contingency without automatically losing the house. What it does not give you is a falling market to wait out. Prices rose in June, and every leading indicator points to continued, if modest, appreciation. The cost of waiting is real. The better move is to buy the right home now on more favorable terms, not to hold out for a discount the data does not support. Our VIP buyer program is built to surface the right listings early and move decisively when they appear. Start at thepatrickgrp.com/vip-buyers.",
      },
      {
        type: "h2",
        text: "What This Means if You Are Selling",
      },
      {
        type: "paragraph",
        text: "The lengthening clock is the number that matters to you. A rising median can lull sellers into pricing on hope, and in a market where homes are taking longer to sell, an aggressive number is what turns into a price reduction and a stale listing. The homes clearing near their asking price in June were the ones priced correctly and presented well from day one. That is entirely within your control. Before you list, get a valuation grounded in current comparable sales rather than an automated estimate, and build a preparation plan that earns those first two weeks of attention. You can request a considered valuation of your home at thepatrickgrp.com/home-valuation, or reach us directly at thepatrickgrp.com/contact.",
      },
      {
        type: "paragraph",
        text: "The headline for June is not complicated once you hold both numbers at the same time. Southeast Michigan is still appreciating, and it is doing so at a pace that rewards preparation on both sides of the transaction. Prices are climbing. Patience is climbing with them. The people who plan around both are the ones who come out ahead this summer.",
      },
      {
        type: "callout",
        label: "Unconditional Release Guarantee",
        text: "Sarah Patrick, Principal Broker. The Patrick Group at Oak & Stone Real Estate. 248.755.3545. Every representation we take on is backed by our Unconditional Release Guarantee. If we are not meeting your expectations, you are free to walk away.",
      },
    ],
  },
  {
    slug: "spring-2026-southeast-michigan-market-update",
    title: "Spring 2026 Southeast Michigan Real Estate Market Update",
    excerpt:
      "Prices are up across all five counties, but homes are sitting longer than they did a year ago. Here's what that means if you're thinking about buying or selling this spring.",
    date: "2026-04-27",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/spring-2026-market-update.jpg",
    imageAlt: "Suburban homes in spring with green lawns and flowering trees",
    relatedSlugs: ["best-time-to-sell-a-house-southeast-michigan", "how-to-win-a-bidding-war-metro-detroit", "cost-to-sell-a-house-michigan"],
    relatedCitySlugs: ["birmingham-mi", "troy-mi", "rochester-hills-mi", "sterling-heights-mi", "warren-mi"],
    content: [
      {
        type: "paragraph",
        text: "Every spring the question is the same: is this the year the market finally softens? And every year, Southeast Michigan finds a way to surprise people. Spring 2026 is no different - but it's nuanced in ways that matter if you're deciding whether to list, buy, or wait.",
      },
      {
        type: "paragraph",
        text: "Here's what the data from March 2026 (our most recent complete month from Realcomp) is telling us, and how I'm thinking about what comes next.",
      },
      {
        type: "h2",
        text: "Prices Are Still Rising - Just More Slowly",
      },
      {
        type: "paragraph",
        text: "Median sale prices are up year-over-year in every county we track. That's the headline. But the pace of appreciation has come down significantly from the 2021–2023 run-up, and that's actually healthy. Double-digit appreciation isn't sustainable. What we're seeing now looks more like a normal, well-functioning market than the frenzy of a few years ago.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Oakland County", value: "$367,000", note: "+4.2% YoY" },
          { label: "Macomb County", value: "$270,000", note: "+4.7% YoY" },
          { label: "Washtenaw County", value: "$420,000", note: "+2.4% YoY" },
          { label: "Livingston County", value: "$404,000", note: "+2.3% YoY" },
          { label: "Wayne County", value: "$202,000", note: "+6.2% YoY" },
        ],
      },
      {
        type: "paragraph",
        text: "Wayne County's 6.2% gain stands out - that market has been quietly outperforming for a few years now as buyers price out of Oakland and push east and south. Macomb at +4.7% is similarly strong. Oakland and Washtenaw, which surged hardest in 2021–2022, are settling into a more measured growth pattern.",
      },
      {
        type: "h2",
        text: "Homes Are Taking Longer to Sell",
      },
      {
        type: "paragraph",
        text: "The more telling story is in days on market. Every county saw average DOM increase year-over-year in March - and in some cases significantly.",
      },
      {
        type: "bullets",
        items: [
          "Macomb County: 18 days average - up 28.6% from March 2025",
          "Livingston County: 17 days average - up 21.4% from March 2025",
          "Oakland County: 16 days average - up 14.3% from March 2025",
          "Wayne County: 17 days average - up 13.3% from March 2025",
          "Washtenaw County: 15 days average - up 6.3% from March 2025",
        ],
      },
      {
        type: "paragraph",
        text: "To be clear: 15–18 days is still a fast market by historical standards. But the direction matters. A year ago, a well-priced home in Oakland County might have had offers in 48–72 hours. Today, sellers who overprice or under-prepare are waiting - and that wait is costing them leverage.",
      },
      {
        type: "callout",
        label: "What this means",
        text: "Longer days on market doesn't mean the market is bad. It means the gap between priced-right and overpriced has widened. Homes that are well-prepared and accurately priced are still moving quickly. Homes that aren't are sitting.",
      },
      {
        type: "h2",
        text: "What I'm Seeing on the Ground",
      },
      {
        type: "paragraph",
        text: "Data tells you what happened. Let me tell you what I'm watching in real time.",
      },
      {
        type: "paragraph",
        text: "Inventory is still tight in the sub-$400k range in Oakland County. Birmingham, Troy, and Rochester Hills continue to see competitive offers on well-presented homes. We had a listing in Troy last month that drew four offers in the first weekend - but we priced it carefully and the sellers invested in a pre-market refresh.",
      },
      {
        type: "paragraph",
        text: "Above $600k, it's a different conversation. Buyers at that price point have options, they're taking their time, and they're negotiating. Sellers who priced optimistically in the fall have come down. That's not a crash - it's a recalibration.",
      },
      {
        type: "paragraph",
        text: "Macomb County is one to watch. The price appreciation there (+4.7%) combined with still-affordable entry prices makes it attractive to move-up buyers from Wayne and first-time buyers who've been priced out of Oakland. I expect that to continue through summer.",
      },
      {
        type: "h2",
        text: "What This Means for Buyers",
      },
      {
        type: "paragraph",
        text: "You have more breathing room than you did in 2022. Use it wisely - don't use it as an excuse to move slowly on something you genuinely want. The best homes at the right prices still attract competition.",
      },
      {
        type: "bullets",
        items: [
          "Get pre-approved before you start looking seriously. Sellers still expect it.",
          "In the under-$400k Oakland County range, be ready to move quickly.",
          "Above $500k, you have more negotiating room on price and terms than a year ago.",
          "Don't skip the inspection. Markets shift and you want to know what you're buying.",
        ],
      },
      {
        type: "h2",
        text: "What This Means for Sellers",
      },
      {
        type: "paragraph",
        text: "This is not a set-it-and-forget-it market anymore. The sellers who are winning right now are the ones who are doing the work: decluttering, addressing deferred maintenance, pricing based on data rather than optimism.",
      },
      {
        type: "two-col",
        left: {
          label: "Do this",
          text: "Price with the current data, not last year's comps. Invest in professional photography. Address anything a buyer's inspector will flag. Have your disclosures ready.",
        },
        right: {
          label: "Avoid this",
          text: "Pricing above market and planning to 'negotiate down.' Overpriced homes are getting ignored, not negotiated on. Buyers today are informed and patient.",
        },
      },
      {
        type: "paragraph",
        text: "The window to sell remains favorable - prices are up, buyer demand is real, and inventory is still relatively low by historical standards. But the sellers getting top dollar are the ones treating this like a competitive process, not a guaranteed windfall.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "Southeast Michigan real estate in spring 2026 is a good market - not a wild one. Prices are growing, not crashing. Buyers have slightly more leverage than they did a year ago. Sellers who do the work are still seeing strong results.",
      },
      {
        type: "paragraph",
        text: "If you're thinking about making a move this year, now is the time to have the conversation - not because the market is going to fall, but because spring is historically the best window to act, and that window is already open.",
      },
    ],
  },

  // ─── "Why Birmingham Keeps Appreciating" ─────────────────────────────────
  {
    slug: "why-birmingham-keeps-appreciating",
    title: "Why Birmingham Keeps Appreciating",
    image: "/images/insights/why-birmingham-keeps-appreciating.jpg",
    imageAlt: "Upscale residential neighborhood with mature trees and brick homes",
    excerpt:
      "A walkable downtown isn't just a lifestyle feature - it's a durable value driver that has held through every market cycle we've seen.",
    date: "2026-03-15",
    author: "Sarah",
    category: "Neighborhood",
    readTime: "5 min read",
    relatedSlugs: ["spring-2026-southeast-michigan-market-update", "rochester-hills-vs-troy-michigan", "moving-to-southeast-michigan-from-chicago"],
    relatedCitySlugs: ["birmingham-mi", "bloomfield-hills-mi", "royal-oak-mi"],
    content: [
      {
        type: "paragraph",
        text: "Birmingham is one of the few markets in Southeast Michigan where I consistently have to tell sellers not to anchor too low. Across every cycle I've worked through, this city has held its value in ways that other Oakland County markets haven't. That's not an accident.",
      },
      {
        type: "h2",
        text: "The Downtown Effect Is Real",
      },
      {
        type: "paragraph",
        text: "Birmingham's walkable downtown core along Old Woodward and Merrill Street isn't just a lifestyle amenity - it's a structural demand driver. Very few communities in Southeast Michigan offer the density of independently owned restaurants, retail, and year-round foot traffic that Birmingham does within walking distance of residential streets.",
      },
      {
        type: "paragraph",
        text: "That walkability has a direct effect on buyer behavior. Buyers who want this don't have close alternatives. You can't replicate a walkable downtown in a suburb. So when inventory in Birmingham is low - which it almost always is - buyers compete for it.",
      },
      {
        type: "h2",
        text: "Supply Is Structurally Constrained",
      },
      {
        type: "paragraph",
        text: "Birmingham is approximately 4.7 square miles. It doesn't have room to expand the way communities like Shelby Township or Novi do. When demand rises, there's limited new inventory to absorb it. That supply constraint is a core reason why prices hold and appreciate in ways that larger, more developable communities don't.",
      },
      {
        type: "paragraph",
        text: "New construction does happen in Birmingham, but it's infill - replacing older homes or building on the rare available lot. When new construction hits the market here, it typically sets new price floors rather than competing with existing homes on value.",
      },
      {
        type: "h2",
        text: "What the Numbers Show",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Median Sale Price", value: "$720,000", note: "+4.2% year-over-year" },
          { label: "Days on Market",    value: "11",       note: "Oakland avg: 16" },
          { label: "Price Per Sq Ft",  value: "$298",     note: "Among highest in Oakland Co." },
        ],
      },
      {
        type: "paragraph",
        text: "Eleven days on market. That number tells you what the demand curve looks like. In a county where the March 2026 average was 16 days, Birmingham's sub-two-week pace signals that well-priced homes here face real competition - and that buyers aren't waiting.",
      },
      {
        type: "h2",
        text: "Architectural Quality Holds Value",
      },
      {
        type: "paragraph",
        text: "Birmingham's housing stock includes Tudor revivals and colonials from the 1920s through the 1950s built with quality that shows up in resale. Solid brick construction, larger-than-usual lots for an inner-ring suburb, mature street trees. When buyers compare these homes to newer suburban construction, the quality differential justifies a meaningful premium for a large segment of the market.",
      },
      {
        type: "paragraph",
        text: "Buyers often tell me they didn't expect to love the older stock as much as they do. The bones are good. And when the bones are good, a renovation budget goes further than it does when you're trying to fix structural mediocrity.",
      },
      {
        type: "h2",
        text: "What I Watch for as a Listing Agent",
      },
      {
        type: "paragraph",
        text: "When I'm preparing a Birmingham listing, I'm looking at a handful of things: the condition of windows and mechanicals (buyers at this price point expect them to be updated), the lot size - even 15 feet of extra depth matters here - and the kitchen and primary suite. Buyers at $700K and above are comparing this home against renovated homes in other Oakland County markets. The listings that win are the ones that look genuinely ready.",
      },
      {
        type: "callout",
        label: "The pattern",
        text: "Birmingham has outperformed through the 2008 crash, the COVID spike, and the 2022 rate correction. Every time the market has softened, Birmingham has held firmer than comparable Oakland County communities. That consistency is what makes it one of the most reliable value stores in Southeast Michigan.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "If you're buying in Birmingham, understand that you're paying for one of the most durable markets in the region. Don't expect to steal it. Do expect that in 5–7 years, you'll have strong resale optionality. In most markets, that's not something I can promise.",
      },
      {
        type: "paragraph",
        text: "For sellers: your biggest risk is overpricing at the luxury tier above $1.5M. Below that, well-prepared homes continue to see competitive activity. The fundamentals here are as strong as they've been.",
      },
    ],
  },

  // ─── "A Buyer's Map to Grosse Pointe" ────────────────────────────────────
  {
    slug: "buyers-map-to-grosse-pointe",
    title: "A Buyer's Map to Grosse Pointe",
    image: "/images/insights/buyers-map-grosse-pointe.jpg",
    imageAlt: "Elegant home exterior with landscaped front yard",
    excerpt:
      "Five distinct communities, each with a different feel and price point. Here's how to navigate them before you tour a single home.",
    date: "2026-02-10",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "7 min read",
    relatedSlugs: ["how-to-win-a-bidding-war-metro-detroit", "what-a-home-inspection-covers-michigan", "new-construction-vs-resale-michigan"],
    relatedCitySlugs: ["grosse-pointe-mi", "st-clair-shores-mi", "detroit-mi"],
    content: [
      {
        type: "paragraph",
        text: "\"Grosse Pointe\" isn't one market - it's five. And if you're buying here without understanding the differences, you're navigating blind. I've helped buyers find the right fit across all five communities, and the answer almost always comes down to the same three things: budget, lifestyle, and how much proximity to Detroit matters to you.",
      },
      {
        type: "h2",
        text: "The Five Communities at a Glance",
      },
      {
        type: "h3",
        text: "Grosse Pointe Park - Most Urban, Most Accessible Entry Point",
      },
      {
        type: "paragraph",
        text: "Park is the most urban of the five, bordering Detroit to the west. Homes sit on smaller lots, and the architectural range is wide - solid brick colonials, Queen Anne revivals, bungalows. The neighborhood has a walkability that the other communities don't quite match. Entry points are the lowest of the five, and the upside for buyers who are comfortable with the proximity to Detroit is real.",
      },
      {
        type: "h3",
        text: "Grosse Pointe City - Village Center, Strongest Lifestyle Appeal",
      },
      {
        type: "paragraph",
        text: "What most people picture when they imagine \"Grosse Pointe\" is Grosse Pointe City - the village center along Kercheval, independent restaurants, boutiques, and a neighborhood feel that's more insular than Park. Prices run slightly higher than Park in the same size home. Well-maintained homes in the $400K–$650K range move quickly when they're priced right.",
      },
      {
        type: "h3",
        text: "Grosse Pointe Farms - Larger Lots, Premium Addresses",
      },
      {
        type: "paragraph",
        text: "Farms commands a premium for tangible reasons: larger lots, more architectural standouts, and addresses that carry weight with a certain buyer profile. The Farms also has access to private lakefront amenities through Pier Park, which matters to buyers who want Lake St. Clair access without owning waterfront. Above $800K, competition is real and inventory is consistently thin.",
      },
      {
        type: "h3",
        text: "Grosse Pointe Woods - Best Value Per Square Foot",
      },
      {
        type: "paragraph",
        text: "Woods is where I point first-time Grosse Pointe buyers who want the community feel on a tighter budget. Larger lots than Park, better value per square foot than Farms, and a residential character that feels more removed from the city. The tradeoff is distance from the main commercial corridors and a slightly longer drive to the waterfront amenities.",
      },
      {
        type: "h3",
        text: "Grosse Pointe Shores - Waterfront and Estate Territory",
      },
      {
        type: "paragraph",
        text: "Shores is the outlier - smaller in population, significant lakefront inventory, and estate-scale properties. If direct Lake St. Clair access is the priority, this is where you look. Expect to pay the waterfront premium, and expect that well-positioned waterfront homes sell in a compressed window when they come to market.",
      },
      {
        type: "h2",
        text: "The Detroit Proximity Question",
      },
      {
        type: "paragraph",
        text: "I'll be direct: Detroit's proximity is an asset for many buyers and a hesitation for others. If you're coming from outside the region, it can feel like a concern. What I consistently hear from buyers a year after they move in - especially those coming from Chicago or the coasts - is that the concern was unfounded. Grosse Pointe has maintained a clear identity and strong price performance through multiple cycles.",
      },
      {
        type: "paragraph",
        text: "For certain buyer profiles - remote workers, buyers who value easy city access for dining and culture, and buyers who simply want more house for the money - the proximity is a feature, not a liability.",
      },
      {
        type: "h2",
        text: "Before You Tour: The Practical Checklist",
      },
      {
        type: "bullets",
        items: [
          "Know which community fits your budget before you start. The price tiers are real and meaningful.",
          "If waterfront access matters, clarify upfront whether you want direct ownership or shared amenity access - they're priced very differently.",
          "Architecture varies more than you'd expect. Decide whether you want historic character or updated finishes before scheduling showings, or you'll burn weekends.",
          "Check the flood zone status on any property near the lake. It affects insurance cost and can affect financing.",
          "Grosse Pointe Park and City homes at the right price can sell quickly. Get pre-approved before you look seriously.",
        ],
      },
      {
        type: "h2",
        text: "My Take",
      },
      {
        type: "paragraph",
        text: "Grosse Pointe as a whole has outperformed my expectations as a market over the past five years. The Lake St. Clair waterfront gives the community a lifestyle asset with no real substitute in Southeast Michigan. And the value you get relative to comparable Oakland County markets is significant - you're getting more house, access to water, and a community with a strong sense of place.",
      },
      {
        type: "callout",
        label: "Practical advice",
        text: "Get pre-approved, know your community, and move when you find the right home. Grosse Pointe isn't the kind of market where waiting typically produces a better deal - especially on the Farms and Shores end of the price spectrum.",
      },
      {
        type: "paragraph",
        text: "If you're weighing Grosse Pointe against Northville, Rochester Hills, or Royal Oak, the conversation is worth having. The right answer depends on what matters most to you, and I'm happy to walk through it before you start touring.",
      },
    ],
  },

  // ─── "How Much Does It Cost to Sell a House in Michigan?" ──────────────────
  {
    slug: "cost-to-sell-a-house-michigan",
    title: "How Much Does It Cost to Sell a House in Michigan?",
    image: "/images/insights/cost-to-sell-michigan.jpg",
    imageAlt: "Calculator and documents on a desk representing home selling costs",
    excerpt:
      "Transfer taxes, title fees, commissions, and concessions, here's what Southeast Michigan sellers actually pay at closing, with a worked example on a $400K sale.",
    date: "2026-05-05",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    relatedSlugs: ["best-time-to-sell-a-house-southeast-michigan", "selling-a-house-during-divorce-michigan", "selling-a-parents-home-michigan"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "Most sellers focus on what their home will sell for. Fewer have a clear picture of what they'll actually walk away with. The gap between sale price and net proceeds is larger than most people expect, and understanding it in advance puts you in a much stronger position when it's time to make decisions.",
      },
      {
        type: "paragraph",
        text: "Here's a realistic breakdown of what it costs to sell a home in Southeast Michigan, with a worked example on a $400,000 sale.",
      },
      {
        type: "h2",
        text: "Agent Commission",
      },
      {
        type: "paragraph",
        text: "Commission is typically the largest line item. Under rules that took effect in 2024, the buyer's agent compensation is now negotiated separately from the listing commission, it's no longer automatically bundled. In practice, here's how it plays out: listing agents in Southeast Michigan generally charge 2.5–3% of the sale price. Sellers may also choose to offer a buyer agent concession, typically 2–2.5%, as a strategic tool to attract financed buyers. If you offer nothing toward the buyer's agent, some buyers will factor that into their offer or pass entirely.",
      },
      {
        type: "callout",
        label: "The practical reality",
        text: "On a $400,000 sale, a 3% listing fee plus a 2.5% buyer agent concession = $22,000. That's the commission side of the ledger. Some sellers in strong markets offer less on the buyer side; some offer more. It depends on demand and strategy.",
      },
      {
        type: "h2",
        text: "Michigan Transfer Taxes",
      },
      {
        type: "paragraph",
        text: "Michigan has both a state and county real estate transfer tax, and both are paid by the seller. The state transfer tax is $3.75 per $500 of sale price. The county transfer tax is $1.10 per $1,000 in most Lower Peninsula counties. Together they run approximately 0.86% of the sale price.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "State Transfer Tax", value: "$3,000", note: "on a $400K sale" },
          { label: "County Transfer Tax", value: "$440",   note: "on a $400K sale" },
          { label: "Total Transfer Tax",  value: "$3,440", note: "~0.86% of sale price" },
        ],
      },
      {
        type: "paragraph",
        text: "Note: Michigan principal residence exemption (PRE) holders may qualify for an exemption from the state transfer tax if the property is their primary residence. Ask your title company to verify eligibility early, this can save a meaningful amount.",
      },
      {
        type: "h2",
        text: "Title Insurance and Closing Fees",
      },
      {
        type: "paragraph",
        text: "In Michigan, it's customary for the seller to pay for the owner's title insurance policy. This protects the buyer against any future title claims and is required by most lenders. On a $400,000 sale, the owner's title policy typically runs $800–$1,200 depending on the title company. Add a closing/settlement fee of $300–$500, and title-related costs total roughly $1,100–$1,700.",
      },
      {
        type: "h2",
        text: "Repairs, Staging, and Pre-Market Prep",
      },
      {
        type: "paragraph",
        text: "This line item is entirely within your control, and it's where sellers make their biggest mistakes in both directions. Some over-invest in renovations that won't be recovered in the sale price. Others under-invest and leave money on the table.",
      },
      {
        type: "two-col",
        left: {
          label: "Worth doing",
          text: "Fixing anything a buyer's inspector will flag. Fresh paint in neutral tones. Deep cleaning and decluttering. Professional photography. Minor landscaping.",
        },
        right: {
          label: "Rarely worth it",
          text: "Full kitchen or bathroom renovations in hopes of a higher sale price. New flooring throughout. Roof replacement unless it's in genuinely poor condition.",
        },
      },
      {
        type: "paragraph",
        text: "A realistic pre-market budget for a well-maintained home in Southeast Michigan is $1,500–$5,000. Homes that need significant catch-up work can run $10,000–$20,000+, but those investments should be evaluated carefully against the expected return.",
      },
      {
        type: "h2",
        text: "Seller Concessions",
      },
      {
        type: "paragraph",
        text: "In today's market, buyers frequently ask sellers to contribute toward closing costs, typically 1–3% of the purchase price. In a competitive multiple-offer situation, concessions may be zero. In a slower market or on a home that's been sitting, concessions are often part of the negotiation. Plan for the possibility even if you don't end up paying them.",
      },
      {
        type: "h2",
        text: "The Full Picture: A $400,000 Sale",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Listing commission (3%)",      value: "$12,000", note: "" },
          { label: "Buyer agent concession (2.5%)", value: "$10,000", note: "if offered" },
          { label: "Transfer taxes",                value: "$3,440",  note: "state + county" },
          { label: "Title and closing fees",        value: "$1,400",  note: "estimate" },
          { label: "Pre-market prep",               value: "$3,000",  note: "estimate" },
        ],
      },
      {
        type: "paragraph",
        text: "Total estimated selling costs: approximately $29,840, or roughly 7.5% of the sale price before any seller concessions. That leaves a seller with a $400,000 sale walking away with approximately $370,000 before paying off their mortgage.",
      },
      {
        type: "h2",
        text: "How to Protect Your Net",
      },
      {
        type: "bullets",
        items: [
          "Get a net sheet before you list. Any agent should be able to produce one with your specific numbers.",
          "Understand the transfer tax exemption if this is your primary residence.",
          "Be surgical about pre-market repairs, fix what will come up in inspection, not what will make the home look renovated.",
          "Price accurately from the start. Overpriced homes sit, and price reductions cost more than the initial discount would have.",
          "In a competitive offer situation, push back on excessive concession requests before accepting.",
        ],
      },
    ],
  },

  // ─── "Best Time of Year to Sell a House in SE Michigan" ────────────────────
  {
    slug: "best-time-to-sell-a-house-southeast-michigan",
    title: "Best Time of Year to Sell a House in Southeast Michigan",
    image: "/images/insights/best-time-to-sell.jpg",
    imageAlt: "For sale sign in front of a well-maintained suburban home",
    excerpt:
      "Spring gets the most attention, but the real answer is more nuanced, and timing matters less than most sellers think.",
    date: "2026-04-18",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "5 min read",
    relatedSlugs: ["cost-to-sell-a-house-michigan", "spring-2026-southeast-michigan-market-update", "downsizing-southeast-michigan"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "Every seller asks some version of this question. The conventional answer is spring, and the conventional answer isn't wrong. But it's incomplete. Here's how I actually think about timing with clients, and what the data from Southeast Michigan says.",
      },
      {
        type: "h2",
        text: "Spring Is the Peak. With a Catch",
      },
      {
        type: "paragraph",
        text: "March through June is historically the strongest window for home sales in Michigan. More buyers are active, homes show better in natural light, curb appeal is at its best, and buyers working around the school calendar create real deadline pressure. The demand side is simply larger in spring than any other season.",
      },
      {
        type: "paragraph",
        text: "The catch: every other seller knows this too. Spring is peak listing season, which means peak competition. A well-priced, well-prepared home in April will likely see strong activity. A mediocre listing in April may get lost in the noise it wouldn't face in October.",
      },
      {
        type: "callout",
        label: "What the data shows",
        text: "In Oakland and Macomb counties, median sale prices and sale-to-list ratios are consistently highest in April, May, and June. Days on market are shortest. But the advantage disappears quickly for sellers who overprice or under-prepare.",
      },
      {
        type: "h2",
        text: "Summer: Good Demand, Attention Competes With Vacations",
      },
      {
        type: "paragraph",
        text: "July and August still see active buyers, particularly buyers on corporate relocation timelines, which are year-round. The volume is lower than spring, but motivated buyers are real. The problem is seller attention: people are traveling, contractors are busy, and the logistics of a summer showing schedule can be frustrating. If your home is turnkey and priced right, summer works fine. If it needs any prep work, summer timelines get squeezed.",
      },
      {
        type: "h2",
        text: "Fall: The Underrated Window",
      },
      {
        type: "paragraph",
        text: "September and October are consistently undervalued by sellers who assume spring is the only strong season. Here's what fall has going for it: fewer competing listings, serious buyers (people who've been looking since spring and still haven't found something), and homes that show beautifully in fall light with leaf color.",
      },
      {
        type: "paragraph",
        text: "The buyers who are actively searching in October in Southeast Michigan are not casual browsers. They have real motivation. Fall listings that are priced correctly often move faster than sellers expect, without the multiple-offer chaos that spring can produce.",
      },
      {
        type: "h2",
        text: "Winter: The Counterintuitive Case",
      },
      {
        type: "paragraph",
        text: "November through February is the slowest period, but slow doesn't mean dead. Buyer volume is lowest, but so is seller competition. The buyers who are looking in January in Michigan are serious. They are not driving around in the snow looking at houses for fun.",
      },
      {
        type: "paragraph",
        text: "For certain home types: condos, ranch homes, properties that show as well in winter as in summer, the winter window can produce a faster, less complicated sale than spring. The pool of buyers is smaller, but the pool of sellers is smaller too.",
      },
      {
        type: "h2",
        text: "What Matters More Than Season",
      },
      {
        type: "paragraph",
        text: "I've watched sellers obsess over timing and underinvest in the things that actually drive sale price and speed.",
      },
      {
        type: "bullets",
        items: [
          "Pricing accuracy: a correctly priced home sells in any season. An overpriced one doesn't sell in any season.",
          "Preparation: professional photography, decluttering, and addressing deferred maintenance matter more than the calendar.",
          "Days on market: the longer a home sits, the more buyers assume something is wrong. A clean launch beats a perfect-season launch.",
          "Your own timeline: if you're ready in November and your competition is in spring, the spring market might not be worth waiting for.",
        ],
      },
      {
        type: "h2",
        text: "The Real Answer",
      },
      {
        type: "paragraph",
        text: "The best time to list is when your home is genuinely ready and you're prepared to execute, not when the calendar says so. If that happens to be March, great. If it's October, that can work in your favor. What doesn't work is waiting for the \"right\" season while holding off on the preparation that actually moves homes.",
      },
      {
        type: "paragraph",
        text: "If you're thinking about selling in the next six months, the conversation to have now isn't about timing, it's about what the home needs to look its best, what comparable homes have sold for, and what your net proceeds will look like. That conversation is free and takes about 30 minutes.",
      },
    ],
  },

  // ─── "Selling a House During a Divorce in Michigan" ─────────────────────
  {
    slug: "selling-a-house-during-divorce-michigan",
    title: "Selling a House During a Divorce in Michigan",
    image: "/images/insights/selling-during-divorce.jpg",
    imageAlt: "House keys and legal documents on a table",
    excerpt:
      "Timing, authority, equity splits, and keeping the process from derailing, what Michigan sellers navigating a divorce actually need to know.",
    date: "2026-04-05",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "7 min read",
    relatedSlugs: ["cost-to-sell-a-house-michigan", "cash-offer-home-michigan-is-it-right-for-you", "selling-a-parents-home-michigan"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "Selling a home during a divorce is one of the most common situations we handle, and one of the most emotionally and logistically complex. The real estate part is straightforward. The human part is not. Here's what you need to understand before the listing agreement is signed.",
      },
      {
        type: "paragraph",
        text: "Note: this is real estate guidance, not legal advice. Every divorce involves specific facts that affect how property must be handled. Your family law attorney should be your primary advisor on anything involving your divorce proceedings.",
      },
      {
        type: "h2",
        text: "Both Spouses Must Sign. Unless There's a Court Order",
      },
      {
        type: "paragraph",
        text: "In Michigan, when a home is jointly owned, as most marital homes are: both spouses must sign the listing agreement, the purchase agreement, and the closing documents. There is no workaround for this. If one spouse refuses to cooperate, the home cannot be listed or sold without a court order directing the sale.",
      },
      {
        type: "paragraph",
        text: "Michigan courts can and do order the sale of a marital home when spouses cannot agree. If that's your situation, your attorney can file a motion with the court. The process takes time, but it is available. In the meantime, the home sits, which affects everyone's financial position.",
      },
      {
        type: "h2",
        text: "Timing: Before, During, or After the Divorce Is Final",
      },
      {
        type: "paragraph",
        text: "There is no universally right answer on timing, it depends on your financial situation, your attorney's guidance, and your ability to cooperate on the sale process. Here are the options:",
      },
      {
        type: "bullets",
        items: [
          "Sell before the divorce is final: proceeds can be held in escrow or distributed as part of the settlement. Avoids the uncertainty of what happens to the home in the judgment. Requires cooperation from both parties throughout the process.",
          "Sell as part of the divorce settlement: the sale is ordered or agreed upon in the divorce decree. Timing is tied to the legal process, which can be unpredictable. Often the cleanest outcome if both parties agree.",
          "One spouse buys out the other: one spouse refinances into their own name and pays the other their equity share. Requires that spouse to qualify for the mortgage independently. Avoids the sale entirely but requires lender approval.",
          "Sell after the divorce is final: can simplify the transaction since ownership may already be transferred to one party. But the home has been sitting through the divorce process, which can mean deferred maintenance and a stale listing.",
        ],
      },
      {
        type: "h2",
        text: "What Happens When Spouses Disagree on Price",
      },
      {
        type: "paragraph",
        text: "This is the most common friction point. One spouse wants to list at $450,000; the other wants $420,000. The home sits while they argue, accumulating carrying costs and losing the spring market window. Meanwhile, buyers who've been watching the listing assume something is wrong.",
      },
      {
        type: "paragraph",
        text: "A neutral comparative market analysis from an experienced agent, someone neither party has a prior relationship with, is often the cleanest way to resolve this disagreement. The data should drive the pricing decision, not whoever is more emotionally attached to a number.",
      },
      {
        type: "callout",
        label: "From experience",
        text: "The couples who sell quickly and cleanly are the ones who treat this as a business transaction from the first conversation. That doesn't mean it isn't painful, it is. It means they've agreed to make decisions based on data and their attorneys' guidance rather than the emotions of the moment.",
      },
      {
        type: "h2",
        text: "How Sale Proceeds Are Divided",
      },
      {
        type: "paragraph",
        text: "Sale proceeds are marital property in Michigan and are subject to equitable distribution, which means fair, but not necessarily 50/50. The divorce decree will specify how proceeds are divided. In most cases where both spouses contributed to the home, the split is close to equal after the mortgage is paid off, but your attorney will advise on your specific situation.",
      },
      {
        type: "paragraph",
        text: "One important note: if one spouse has been solely responsible for mortgage payments during the separation, that may affect how equity is ultimately divided. Document everything and let your attorney advise.",
      },
      {
        type: "h2",
        text: "Capital Gains Tax Considerations",
      },
      {
        type: "paragraph",
        text: "If you and your spouse have lived in the home as your primary residence for at least two of the last five years, you may qualify for the federal capital gains exclusion, up to $500,000 for married couples filing jointly. If the home is sold after the divorce is final and ownership transfers to one party, that individual's exclusion drops to $250,000. Timing the sale relative to the divorce finalization can have real tax consequences. Talk to a CPA before making this decision.",
      },
      {
        type: "h2",
        text: "Choosing the Right Agent for This Situation",
      },
      {
        type: "paragraph",
        text: "The agent you choose for a divorce sale needs to be able to communicate effectively with both parties without taking sides, stay emotionally neutral when conversations get difficult, and keep the transaction moving forward when either party is tempted to use the sale as leverage in the broader dispute.",
      },
      {
        type: "paragraph",
        text: "We've handled these transactions before. We work with both parties professionally, communicate transparently with each, and focus on getting the home sold at the best possible price, which ultimately serves everyone. If you're in this situation and want a confidential conversation about where to start, call us.",
      },
    ],
  },

  // ─── "New Construction vs. Resale in SE Michigan" ────────────────────────
  {
    slug: "new-construction-vs-resale-michigan",
    title: "New Construction vs. Resale in Southeast Michigan: What Buyers Need to Know",
    image: "/images/insights/new-construction-vs-resale.jpg",
    imageAlt: "Modern new construction home with clean lines and landscaping",
    excerpt:
      "The base price looks attractive until you see what the builder charges for everything else. Here's how to think through the decision honestly.",
    date: "2026-03-28",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "7 min read",
    relatedSlugs: ["how-to-win-a-bidding-war-metro-detroit", "rochester-hills-vs-troy-michigan", "what-a-home-inspection-covers-michigan"],
    relatedCitySlugs: ["troy-mi", "rochester-hills-mi", "northville-mi", "shelby-township-mi"],
    content: [
      {
        type: "paragraph",
        text: "The new construction vs. resale question comes up constantly with buyers in Southeast Michigan, and the answer is rarely obvious. Both have real advantages. Both have real traps. Here's how I walk clients through the decision.",
      },
      {
        type: "h2",
        text: "The Upgrade Trap: What the Base Price Actually Means",
      },
      {
        type: "paragraph",
        text: "This is the single most important thing to understand about new construction: the price on the sign is not the price you'll pay. Builder base prices reflect a stripped-down configuration that often doesn't match what you saw in the model home. The model home was built to sell: loaded with structural options, design center upgrades, and lot premiums that don't appear in the advertised starting price.",
      },
      {
        type: "paragraph",
        text: "In my experience, the gap between base price and what buyers actually spend runs 15–35% in Southeast Michigan. That means a community advertising homes from $380,000 may produce a realistic purchase price of $450,000–$515,000 once you add the options you actually want.",
      },
      {
        type: "callout",
        label: "Before you visit a model home",
        text: "Register with your buyer's agent before your first visit to the sales office. The moment you enter unrepresented, you may lose your right to have your own agent. The builder's on-site rep works for the builder, not for you.",
      },
      {
        type: "h2",
        text: "Timeline: What You're Committing To",
      },
      {
        type: "paragraph",
        text: "Production new construction in Southeast Michigan typically takes 6–12 months from contract signing to closing, depending on the builder and construction stage at the time you sign. Semi-custom and custom builds take longer. Builder contracts give the builder significant flexibility on delivery dates, read carefully what your remedies are if the timeline extends.",
      },
      {
        type: "paragraph",
        text: "Resale closes on a timeline you control, typically 30–45 days from accepted offer. If you have a lease ending, a job starting, or a home to sell, that flexibility matters.",
      },
      {
        type: "h2",
        text: "The Warranty Advantage in New Construction",
      },
      {
        type: "paragraph",
        text: "Michigan requires builders to provide statutory warranty coverage: one year on workmanship and materials, two years on mechanical systems (plumbing, electrical, HVAC), and 10 years on structural defects. That warranty is a genuine advantage over resale, where you're buying the home as-is relative to its history.",
      },
      {
        type: "paragraph",
        text: "The caveat: new construction is not immune to defects. I strongly recommend independent inspections at framing, rough-in, and final walkthrough, before the walls are closed and before the closing date. The warranty protects you after close; inspections protect you from inheriting defects that are much harder to fix once the home is finished.",
      },
      {
        type: "h2",
        text: "Negotiation: Very Different Games",
      },
      {
        type: "paragraph",
        text: "With resale, everything is negotiable: price, closing date, repairs, appliances. With a builder, price negotiation is limited. Builders in Southeast Michigan rarely move on base price, especially in active communities. Where there is room to negotiate: lot premiums, design center allowances, included upgrades, and closing cost contributions, particularly if the builder is closing out a community or has standing inventory.",
      },
      {
        type: "paragraph",
        text: "An experienced buyer's agent knows which builders have historically had flexibility and where. Without that context, you're negotiating blind.",
      },
      {
        type: "h2",
        text: "Established Neighborhood vs. New Development",
      },
      {
        type: "paragraph",
        text: "New construction communities are often in developing areas where the surrounding infrastructure is still catching up: retail, restaurants, and road capacity may take years to mature. Resale homes in established neighborhoods in Birmingham, Troy, Rochester Hills, or Northville come with the amenities already in place.",
      },
      {
        type: "two-col",
        left: {
          label: "New construction tends to win when...",
          text: "You want specific floor plan customization. You're comfortable with a 6–12 month timeline. You want a builder warranty on all systems. You're buying in a community where new construction represents a strong value relative to nearby resale.",
        },
        right: {
          label: "Resale tends to win when...",
          text: "You need to close in 45 days. You want an established neighborhood with mature trees and walkable character. You're buying in a community where resale is significantly better value than new. You want negotiating leverage on price and terms.",
        },
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "Neither option is universally better. The right answer depends on your timeline, your priorities, and the specific community and price point you're targeting. What matters most is that you understand what you're buying in both cases, not the version the builder's sales agent or a listing MLS photo projects.",
      },
      {
        type: "paragraph",
        text: "If you're weighing a specific new construction community against resale options in the same area, I can pull the numbers and walk through a comparison. That conversation takes 20 minutes and will tell you more than a dozen model home tours.",
      },
    ],
  },

  // ─── "How to Win a Bidding War in Metro Detroit" ─────────────────────────
  {
    slug: "how-to-win-a-bidding-war-metro-detroit",
    title: "How to Win a Bidding War in Metro Detroit",
    image: "/images/insights/how-to-win-bidding-war.jpg",
    imageAlt: "Couple reviewing an offer with their real estate agent",
    excerpt:
      "Escalation clauses and waiving inspections aren't the whole story. Here's how Brad actually advises buyers to compete, and win, in Southeast Michigan.",
    date: "2026-05-01",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "6 min read",
    relatedSlugs: ["new-construction-vs-resale-michigan", "what-a-home-inspection-covers-michigan", "spring-2026-southeast-michigan-market-update"],
    relatedCitySlugs: ["troy-mi", "rochester-hills-mi", "birmingham-mi"],
    content: [
      {
        type: "paragraph",
        text: "Multiple offers are a reality in Southeast Michigan, especially in the under-$450K range in Oakland and Macomb counties. I've helped buyers compete in some brutal situations and walked away from others. Here's how I actually approach it.",
      },
      {
        type: "h2",
        text: "Start Before You Find the House",
      },
      {
        type: "paragraph",
        text: "The biggest mistake buyers make in competitive markets is treating pre-approval as a formality. By the time you find the home you want, it's too late to upgrade your financial position. Here's what I push clients to do before they start seriously looking:",
      },
      {
        type: "bullets",
        items: [
          "Get fully underwritten, not just pre-approved. A fully underwritten pre-approval means the lender has verified your income, assets, and credit, and your file is conditionally approved pending the property appraisal. Sellers and listing agents recognize the difference.",
          "Know your ceiling before you tour. In a multiple-offer situation, you may have 24 hours to submit. That's not when you want to have a conversation with your lender about how high you can go.",
          "Have your earnest money liquid. In competitive offers, $5,000–$10,000 in earnest money is a baseline. Thinly liquid buyers who need time to pull funds together lose to buyers who don't.",
        ],
      },
      {
        type: "h2",
        text: "Escalation Clauses: Useful, Not Magic",
      },
      {
        type: "paragraph",
        text: "An escalation clause says: 'I'll pay $X, but if another offer comes in higher, I'll beat it by $Y up to a maximum of $Z.' Used correctly, they can get you the home without overpaying by a fixed amount. But there are things to know:",
      },
      {
        type: "bullets",
        items: [
          "The escalation cap is the number that matters. Set it at your true maximum, not a comfortable number. You can always walk away from a deal; you can't walk back into one after it's sold to someone else.",
          "Not all sellers or listing agents like them. Some sellers find them confusing or manipulative and prefer a clean highest-and-best. Your agent should know the listing agent's preferences before you escalate.",
          "Escalation clauses don't cover terms. If two offers escalate to the same price, the seller decides based on other terms: inspection contingency, closing date, financing type. Don't let the escalation make you lazy on the rest of the offer.",
        ],
      },
      {
        type: "h2",
        text: "The Inspection Question",
      },
      {
        type: "paragraph",
        text: "Waiving the inspection entirely is a risk I rarely recommend. A home with a foundation issue, a failing HVAC system, or hidden water damage can cost $20,000–$60,000+ to address. That's a lot of money to save a few days of negotiation.",
      },
      {
        type: "paragraph",
        text: "What I do recommend, when the market is competitive: offer to do an inspection for informational purposes only, or offer to accept the home with repairs only above a specific dollar threshold (say, $5,000). This tells the seller you're not going to use the inspection as a renegotiation tool for minor items, while preserving your right to walk away from something genuinely serious.",
      },
      {
        type: "h2",
        text: "What Sellers Actually Want",
      },
      {
        type: "paragraph",
        text: "Price matters. But it's not always the only thing that matters. Here's what moves sellers in Southeast Michigan:",
      },
      {
        type: "bullets",
        items: [
          "Closing date flexibility. If the sellers need 60 days before they have to be out, a buyer who gives them that is worth real money.",
          "Rent-back options. Sellers who haven't found their next home sometimes need to stay after closing. Offering a short rent-back period can break a tie.",
          "Fewer contingencies. A financing contingency is usually necessary. A home sale contingency 'I'll buy your house after mine sells', is a deal-killer in a competitive situation.",
          "Certainty of close. Cash offers win in part because they remove financing risk. If you're not paying cash, a strong underwriting approval closes the gap.",
        ],
      },
      {
        type: "callout",
        label: "On offer letters",
        text: "Many buyers want to write a personal letter to the seller. I advise against this. Seller letters introduce fair housing risk when they mention personal characteristics, and in Michigan, sellers and their agents are advised to avoid accepting decisions influenced by personal information unrelated to the transaction. A clean, strong offer tells the seller everything they need to know.",
      },
      {
        type: "h2",
        text: "The Real Advantage: Speed and Preparation",
      },
      {
        type: "paragraph",
        text: "The buyers who consistently win in competitive markets aren't the ones who overbid. They're the ones who are ready. Pre-approved with a real number. Comfortable with their maximum before they walk in the door. Working with an agent who can reach the listing agent, understand the seller's timeline, and put together a clean offer the same day.",
      },
      {
        type: "paragraph",
        text: "If you're serious about buying in Southeast Michigan this year, the conversation to have now is about preparation, not waiting until you find the right house to figure out how to compete for it.",
      },
    ],
  },

  // ─── "What to Know When Selling a Parent's Home in Michigan" ─────────────
  {
    slug: "selling-a-parents-home-michigan",
    title: "What to Know When Selling a Parent's Home in Michigan",
    image: "/images/insights/selling-parents-home.jpg",
    imageAlt: "Classic family home with mature landscaping",
    excerpt:
      "Whether your parent is downsizing, moving to memory care, or has passed away: selling their home involves legal authority, tax questions, and emotional weight that a standard sale doesn't.",
    date: "2026-04-22",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "7 min read",
    relatedSlugs: ["selling-a-house-during-divorce-michigan", "cost-to-sell-a-house-michigan", "cash-offer-home-michigan-is-it-right-for-you"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "This is one of the most common calls we get, and one of the most varied. Selling a parent's home looks very different depending on whether your parent is still living, has recently passed, or is moving into care. The common threads are legal authority, family coordination, and a property that may need work before it goes on the market.",
      },
      {
        type: "paragraph",
        text: "This is real estate guidance, not legal or tax advice. The specifics of your situation should be reviewed with a Michigan attorney and CPA.",
      },
      {
        type: "h2",
        text: "Scenario 1: Your Parent Is Living but No Longer Managing the Sale Themselves",
      },
      {
        type: "paragraph",
        text: "If your parent is in memory care, has cognitive decline, or simply can't manage the sale process, someone needs to have legal authority to act on their behalf. That typically means a durable power of attorney (POA) naming you or another family member as agent. Without a valid POA, children have no legal authority to list or sell a parent's home, even with the best intentions.",
      },
      {
        type: "paragraph",
        text: "If a POA is not in place and your parent lacks capacity to sign one, guardianship or conservatorship through the Michigan probate court may be required. This takes time. If you're in this situation, talk to a Michigan elder law attorney immediately.",
      },
      {
        type: "h2",
        text: "Scenario 2: Your Parent Has Recently Passed",
      },
      {
        type: "paragraph",
        text: "When a parent passes away, the path to selling their home depends on how the property was held. If the home was in a living trust, the successor trustee can typically proceed with the sale without court involvement. If the home was held outright in the parent's name, the estate must go through Michigan's probate process, which requires Letters of Authority from the probate court before a purchase agreement can be signed.",
      },
      {
        type: "paragraph",
        text: "The probate process in Michigan takes a minimum of five months from the date of death, though the practical timeline is often longer. Planning around this timeline, and making sure the home is maintained and secured during probate, is something we help families navigate.",
      },
      {
        type: "h2",
        text: "The Step-Up in Basis: A Tax Benefit Most Families Don't Know About",
      },
      {
        type: "paragraph",
        text: "When a parent passes and leaves real property to heirs, the heirs receive what's called a stepped-up cost basis, the property's fair market value at the date of death becomes the new basis, not the original purchase price.",
      },
      {
        type: "callout",
        label: "Why this matters",
        text: "If your parents bought their home for $90,000 in 1985, and it's worth $420,000 today when your parent passes, your basis as the heir is $420,000, not $90,000. If you sell for $420,000, there's no capital gains tax owed. This is a significant benefit that many heirs don't realize until their CPA tells them. Timing the sale relative to the date of death matters.",
      },
      {
        type: "paragraph",
        text: "This does not apply if you inherit through a living trust or as a joint tenant, the rules differ. Consult a CPA before you sell, not after.",
      },
      {
        type: "h2",
        text: "What the Property Looks Like",
      },
      {
        type: "paragraph",
        text: "Parent homes have usually been lived in for decades. That means deferred maintenance, dated finishes, and systems (furnace, water heater, roof, windows) that may be at or past their useful life. The question isn't whether to address these things, it's which ones move the needle on sale price and which ones don't.",
      },
      {
        type: "two-col",
        left: {
          label: "Typically worth addressing",
          text: "Systems that will fail inspection (furnace, roof, electrical panel). Anything that creates a safety concern. Deep cleaning and clearing the home. Fresh paint in dated colors.",
        },
        right: {
          label: "Often not worth it",
          text: "Full kitchen or bath renovations. New flooring throughout. Landscaping overhauls. Cosmetic updates that won't change what the home sells for in its market segment.",
        },
      },
      {
        type: "h2",
        text: "Managing Multiple Family Members",
      },
      {
        type: "paragraph",
        text: "If there are multiple adult children involved, expect some disagreement. About price. About what to fix. About timing. About what the home is worth emotionally versus financially. These conversations are hard, and they happen in the middle of grief.",
      },
      {
        type: "paragraph",
        text: "We stay neutral. We provide data. We communicate with the person who has legal authority to act, and we keep the process moving without fanning family conflict. This is something we've done before, and we know how to handle it.",
      },
      {
        type: "h2",
        text: "Where to Start",
      },
      {
        type: "paragraph",
        text: "The first step is almost always the same: figure out who has legal authority to sell. Once that's clear, the rest of the process is straightforward. Call us for a confidential conversation, we can walk through your specific situation and tell you exactly what the path forward looks like.",
      },
    ],
  },

  // ─── "Moving to SE Michigan from Chicago" ───────────────────────────────
  {
    slug: "moving-to-southeast-michigan-from-chicago",
    title: "Moving to Southeast Michigan from Chicago: What to Expect",
    image: "/images/insights/moving-from-chicago.jpg",
    imageAlt: "Tree-lined residential street in a Michigan suburb",
    excerpt:
      "Chicago buyers are consistently surprised by what their budget buys here, and by a few things they didn't expect. Here's an honest guide.",
    date: "2026-04-12",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    relatedSlugs: ["why-birmingham-keeps-appreciating", "rochester-hills-vs-troy-michigan", "new-construction-vs-resale-michigan"],
    relatedCitySlugs: ["birmingham-mi", "bloomfield-hills-mi", "rochester-hills-mi", "clarkston-mi", "northville-mi"],
    content: [
      {
        type: "paragraph",
        text: "We work with relocators from across the country, and Chicago buyers come up consistently. There's a reason: Metro Detroit's suburbs offer a lifestyle and a price point that's genuinely hard to find in the Chicago suburbs at comparable proximity to a major city. But there are also things that surprise Chicago buyers, in both directions. Here's what I tell them.",
      },
      {
        type: "h2",
        text: "What Your Budget Buys",
      },
      {
        type: "paragraph",
        text: "This is usually where the conversation starts. The same $600,000 that gets you a 1,600 sq ft townhouse in Naperville or a modest single-family in Western Springs buys a substantially different home in Southeast Michigan. In Rochester Hills, Clarkston, or Shelby Township at that price, you're looking at 3,000+ sq ft, a larger lot, newer construction, and likely a 3-car garage.",
      },
      {
        type: "paragraph",
        text: "In Birmingham, the closest thing Southeast Michigan has to a walkable, dining-and-retail-centric suburb like Hinsdale or Western Springs, $600K still buys a detached single-family on a real lot. That's not a comparison that holds in most major metro areas.",
      },
      {
        type: "h2",
        text: "Property Taxes: A Meaningful Difference",
      },
      {
        type: "paragraph",
        text: "Illinois property taxes are among the highest in the country. Effective rates in the Chicago suburbs typically run 2–3% of assessed value annually. Michigan's effective property tax rates are generally lower, typically 1.2–1.8% depending on the municipality. On a $500,000 home, that difference can be $5,000–$9,000 per year.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Illinois (typical suburb)", value: "2–3%",     note: "effective property tax rate" },
          { label: "Michigan (Oakland County)", value: "1.2–1.8%", note: "effective property tax rate" },
          { label: "Annual difference ($500K)", value: "$4K–$9K",  note: "estimated savings" },
        ],
      },
      {
        type: "paragraph",
        text: "Michigan also has a principal residence exemption (PRE) that reduces the taxable value of your primary residence. This takes effect in the tax year following your purchase, make sure your title company files the paperwork at closing.",
      },
      {
        type: "h2",
        text: "Neighborhoods Chicago Buyers Tend to Love",
      },
      {
        type: "paragraph",
        text: "Different Chicago buyers land in very different places in Southeast Michigan. Here's how I usually frame it:",
      },
      {
        type: "bullets",
        items: [
          "If you're coming from the North Shore (Winnetka, Kenilworth, Wilmette): look at Birmingham and Bloomfield Hills. The architecture, the scale of homes, and the premium real estate culture are comparable.",
          "If you're coming from the western suburbs (Naperville, Wheaton, Glen Ellyn): Rochester Hills, Clarkston, and Northville tend to feel most familiar: strong community identity, good infrastructure, varied housing.",
          "If you want acreage and privacy and don't mind being further out: Washington Township, Independence Township near Clarkston, and the northern Oakland County corridor.",
          "If walkability matters and you want the densest, most urban suburb: Birmingham is the answer.",
        ],
      },
      {
        type: "h2",
        text: "Things That Surprise Chicago Buyers",
      },
      {
        type: "paragraph",
        text: "Three things come up consistently after buyers move:",
      },
      {
        type: "bullets",
        items: [
          "Traffic is manageable. Southeast Michigan doesn't have anything close to Chicago-level congestion. Drive times feel dramatically shorter even though the geography is similar.",
          "The lake is everywhere. Lake St. Clair and the inland lake system in Oakland and Livingston counties mean water access is far more available than Chicago buyers expect at non-waterfront prices.",
          "Winters are similar, not worse. The Great Lakes climate in Southeast Michigan is cold and snowy, like Chicago, sometimes more. This doesn't surprise most Chicago buyers, but the occasional buyer from the South gets a reminder.",
        ],
      },
      {
        type: "h2",
        text: "How the Remote Buying Process Works",
      },
      {
        type: "paragraph",
        text: "Most Chicago buyers we work with start the process without visiting. We do a video call to understand your priorities, identify 3–4 specific neighborhoods worth your time, and give you an honest read on the market before you book a trip. When you're ready, we plan a focused 2-day showing trip that lets you see enough to make a real decision.",
      },
      {
        type: "paragraph",
        text: "Michigan allows remote closings, so you can technically complete the purchase without being here for every step, though we recommend being present for the final walkthrough. The entire process, from first conversation to keys, typically takes 60–120 days depending on your timeline and the market.",
      },
      {
        type: "paragraph",
        text: "If you're thinking about Southeast Michigan as a destination, the 15-minute call is the right first step. We can give you a specific picture of what your budget buys in each area and what the moving timeline looks like.",
      },
    ],
  },

  // ─── "Rochester Hills vs. Troy" ─────────────────────────────────────────
  {
    slug: "rochester-hills-vs-troy-michigan",
    title: "Rochester Hills vs. Troy: Choosing the Right Oakland County Suburb",
    image: "/images/insights/rochester-hills-vs-troy.jpg",
    imageAlt: "Split view of two different suburban neighborhoods",
    excerpt:
      "Two of Oakland County's top markets: different character, different commute patterns, different price floors. Here's how to decide.",
    date: "2026-03-22",
    author: "Brad",
    category: "Neighborhood",
    readTime: "6 min read",
    relatedSlugs: ["spring-2026-southeast-michigan-market-update", "new-construction-vs-resale-michigan", "why-birmingham-keeps-appreciating"],
    relatedCitySlugs: ["rochester-hills-mi", "troy-mi", "shelby-township-mi"],
    content: [
      {
        type: "paragraph",
        text: "Rochester Hills and Troy are the two most active markets in Oakland County for buyers in the $350K–$700K range. I show homes in both constantly, and the question of which to choose comes down to a handful of things: lifestyle, commute, what kind of neighborhood feel you want, and budget.",
      },
      {
        type: "h2",
        text: "The Character Difference",
      },
      {
        type: "paragraph",
        text: "Rochester Hills is anchored by the village of Rochester, a walkable downtown with independently owned restaurants, a farmers market, coffee shops, and Paint Creek Trail running through it. The community has a small-town identity even though it's a city of 80,000. Buyers who want a place with a neighborhood feel, trail access, and a functional town center tend to land here.",
      },
      {
        type: "paragraph",
        text: "Troy reads differently. It's a corporate hub, home to significant employer bases along the I-75 and Big Beaver corridors, the Somerset Collection, and some of the best road infrastructure in Oakland County. The residential neighborhoods are strong, but Troy doesn't have a downtown the way Rochester does. The payoff is proximity to employment, easy freeway access, and a housing market with strong resale history.",
      },
      {
        type: "h2",
        text: "Price Points",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Rochester Hills median",  value: "~$410K", note: "single-family, 2026" },
          { label: "Troy median",             value: "~$380K", note: "single-family, 2026" },
          { label: "Both markets DOM",        value: "14–18",  note: "days on market, 2026" },
        ],
      },
      {
        type: "paragraph",
        text: "Rochester Hills typically carries a slight price premium over comparable homes in Troy: reflecting the trail access, the village downtown, and the demand for that community feel. The gap narrows in the upper price ranges. Both markets move quickly; well-priced homes in either city rarely sit more than a couple of weeks.",
      },
      {
        type: "h2",
        text: "School Districts",
      },
      {
        type: "paragraph",
        text: "Most of Rochester Hills falls within Rochester Community Schools, one of the largest districts in Oakland County, serving Rochester Hills, the City of Rochester, and parts of Oakland Township. Troy is served by Troy School District.",
      },
      {
        type: "paragraph",
        text: "Note: small portions of Rochester Hills fall within the Avondale or Lake Orion school districts depending on the specific address. If school district boundaries matter to your search, verify the specific parcel, don't assume based on city alone. We always confirm this for buyers before they make an offer.",
      },
      {
        type: "h2",
        text: "Commute and Access",
      },
      {
        type: "paragraph",
        text: "Troy wins on commute access, full stop. The intersection of I-75, M-59, and Crooks/Big Beaver puts a huge portion of Oakland County and northern Wayne County within 25 minutes. For buyers who need to get to downtown Detroit, the airport, or major employment centers, Troy's location is hard to beat.",
      },
      {
        type: "paragraph",
        text: "Rochester Hills accesses M-59 and M-24 easily and connects north to Clarkston, south to Troy, and east to Macomb County. Commute times to downtown Detroit are longer than Troy, typically 35–50 minutes depending on route and time of day. For buyers whose employers are in the northern Oakland County corridor or Macomb, Rochester Hills can actually be more convenient.",
      },
      {
        type: "h2",
        text: "New Construction",
      },
      {
        type: "paragraph",
        text: "Rochester Hills has limited new construction, it's a largely built-out community, so new inventory is mostly infill or teardown-rebuild. Troy is similar. Buyers specifically seeking new construction communities are usually better served looking at Shelby Township, Macomb Township, Washington Township, or Northville/Plymouth.",
      },
      {
        type: "h2",
        text: "Who Each Is Right For",
      },
      {
        type: "two-col",
        left: {
          label: "Rochester Hills tends to fit buyers who...",
          text: "Want trail access and an active outdoor lifestyle. Value a walkable town center for daily errands and dining. Are comfortable with slightly longer freeway commutes. Want the community-feel of a smaller town in a larger city.",
        },
        right: {
          label: "Troy tends to fit buyers who...",
          text: "Commute to major employment centers and value access above all. Want proximity to Somerset Collection and the Big Beaver corridor. Are buying primarily on resale value and market fundamentals. Are comfortable in a more car-dependent, suburban layout.",
        },
      },
      {
        type: "paragraph",
        text: "For most buyers, the right answer comes out of a single conversation about what matters most. If you've narrowed it to these two and want to see both in a single day, I can set that up, usually 3–4 homes in each market gives you a clear sense of the difference.",
      },
    ],
  },

  // ─── "Is a Cash Offer Right for Your Situation?" ────────────────────────
  {
    slug: "cash-offer-home-michigan-is-it-right-for-you",
    title: "Is a Cash Offer Right for Your Situation? What Michigan Sellers Should Know",
    image: "/images/insights/cash-offer-right-for-you.jpg",
    imageAlt: "Person reviewing a cash offer letter at a kitchen table",
    excerpt:
      "Cash offers are faster and simpler, but you'll typically net less. Here's when the trade-off makes sense, and when it doesn't.",
    date: "2026-03-14",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "5 min read",
    relatedSlugs: ["cost-to-sell-a-house-michigan", "selling-a-parents-home-michigan", "brrrr-strategy-southeast-michigan"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "The pitch for cash offers is simple: skip the showings, skip the uncertainty, close in two weeks. That pitch works for some sellers. For others, it means leaving $30,000 to $60,000 on the table. The question isn't whether cash offers are good or bad, it's whether the trade-off makes sense for your specific situation.",
      },
      {
        type: "h2",
        text: "What You Give Up for Speed",
      },
      {
        type: "paragraph",
        text: "Cash buyers: whether institutional buyers, local investors, or iBuyers, price in margin. They're not paying full market value. They're paying a price that allows for repairs, carrying costs, and profit. In Southeast Michigan, cash offer programs typically come in 10–20% below what the property would fetch on the open market with professional marketing and proper preparation.",
      },
      {
        type: "paragraph",
        text: "On a home worth $380,000, that discount is $38,000–$76,000. Whether that's worth it depends entirely on your situation.",
      },
      {
        type: "h2",
        text: "When a Cash Offer Makes Genuine Sense",
      },
      {
        type: "bullets",
        items: [
          "The property needs significant work you don't want to manage. A home that needs a new roof, foundation work, major updates, or a complete renovation is difficult to sell at full market value without investing first. If you don't have the capital or appetite for that work, a cash sale avoids it entirely.",
          "You need to close fast and the timeline is non-negotiable. Job relocation in three weeks, a care facility deposit that's due, an estate that needs to settle quickly, these are real situations where the certainty of a cash close has genuine value.",
          "The home has a title or legal issue that makes financing difficult. Certain properties: those with unpermitted additions, estate complications, or title defects, are hard to finance. Cash buyers take on that complexity.",
          "You're a tired landlord and want out with minimal friction. Managing a vacant or tenant-occupied property while going through a traditional sale is stressful. A cash sale ends the obligation.",
        ],
      },
      {
        type: "h2",
        text: "When a Traditional Sale Is Almost Always Better",
      },
      {
        type: "paragraph",
        text: "If your home is in reasonable condition, you have 30–60 days of flexibility, and you're not in financial distress, a traditional listing with professional marketing will almost always net you more money. The difference isn't marginal. In a market like Southeast Michigan, where buyer demand is real and properly priced homes move quickly, the premium for going to market is significant.",
      },
      {
        type: "callout",
        label: "The comparison we offer",
        text: "We run a cash offer program. When sellers call us asking about cash offers, we give them both numbers: what a cash offer looks like and what a traditional listing would likely produce. Some sellers choose the cash offer. Most choose to list. But having the comparison in front of you is how you make the right decision for your situation.",
      },
      {
        type: "h2",
        text: "The 'List First, Cash as Backup' Strategy",
      },
      {
        type: "paragraph",
        text: "One approach that works well for sellers who are uncertain: list the home on the market for 2–3 weeks with a firm cash offer in hand as a fallback. If the market responds, and in Southeast Michigan, properly priced homes usually do, you capture the premium. If it doesn't, you have the certainty of the cash sale to fall back on.",
      },
      {
        type: "paragraph",
        text: "This requires working with an agent who can offer both options. We can. If you're trying to figure out which path makes sense for your home, the conversation takes about 20 minutes.",
      },
    ],
  },

  // ─── "BRRRR Strategy in Southeast Michigan" ─────────────────────────────
  {
    slug: "brrrr-strategy-southeast-michigan",
    title: "BRRRR Strategy in Oakland and Macomb Counties: What Investors Need to Know",
    image: "/images/insights/brrrr-strategy.jpg",
    imageAlt: "Investment property being renovated with tools and materials",
    excerpt:
      "Buy distressed, rehab, rent, refinance, repeat. Here's how the strategy actually works in Southeast Michigan, and where it breaks down.",
    date: "2026-03-05",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "7 min read",
    relatedSlugs: ["cash-offer-home-michigan-is-it-right-for-you", "how-to-win-a-bidding-war-metro-detroit", "spring-2026-southeast-michigan-market-update"],
    relatedCitySlugs: ["sterling-heights-mi", "warren-mi", "shelby-township-mi", "rochester-hills-mi", "troy-mi"],
    content: [
      {
        type: "paragraph",
        text: "The BRRRR strategy. Buy, Rehab, Rent, Refinance, Repeat, is one of the most discussed approaches in real estate investing. The theory is clean: buy a distressed property below market, force appreciation through rehab, rent it out, then pull your capital back out through a cash-out refinance based on the new after-repair value. Use that capital for the next deal.",
      },
      {
        type: "paragraph",
        text: "The theory is sound. The execution requires discipline at every step. Here's how it plays out in Southeast Michigan, and where investors get into trouble.",
      },
      {
        type: "h2",
        text: "Finding the Right Property",
      },
      {
        type: "paragraph",
        text: "The BRRRR only works if you buy right. In Oakland and Macomb counties, the inventory of genuinely distressed, off-market properties is limited, and the competition for it is real. There are local wholesalers, out-of-state investors, and iBuyer-adjacent platforms all fishing in the same pond.",
      },
      {
        type: "paragraph",
        text: "The best access points I've found: our cash offer program (which generates motivated seller leads before they hit MLS), the probate and estate pipeline (older homes in disrepair that heirs need to move quickly), and well-networked agents who know about properties before they list. The MLS is late to this conversation.",
      },
      {
        type: "h2",
        text: "The Rehab: Where Most BRRRR Deals Die",
      },
      {
        type: "paragraph",
        text: "Underestimating the rehab is the most common failure mode. Investors looking at a distressed home in Warren or Sterling Heights see a $130,000 purchase price and a $230,000 ARV and think the numbers work. They don't account for the true scope.",
      },
      {
        type: "bullets",
        items: [
          "Always get contractor bids before you close, not after. The surprise costs come from deferred structural issues, outdated electrical panels, galvanized plumbing, and roofs that looked okay until someone was actually on them.",
          "Budget a 15–20% contingency on every rehab. Something unexpected always comes up.",
          "Know the difference between cosmetic and structural rehab timelines. Cosmetic rehabs (paint, flooring, fixtures, kitchen refresh) can finish in 4–8 weeks. Structural work doubles or triples that.",
          "Carrying costs accumulate during rehab: mortgage, insurance, property taxes, utilities. A 3-month rehab that becomes 6 months eats margin.",
        ],
      },
      {
        type: "h2",
        text: "Rental Rates in Oakland and Macomb Counties",
      },
      {
        type: "paragraph",
        text: "Rental demand in Southeast Michigan is real and consistent. Single-family homes in the $1,400–$2,200/month range have strong tenant pools in Oakland and Macomb counties, particularly in suburban communities with good access to employment.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Sterling Heights / Warren", value: "$1,400–$1,700", note: "3BR single-family est." },
          { label: "Shelby / Macomb Township",  value: "$1,600–$2,000", note: "3BR single-family est." },
          { label: "Rochester Hills / Troy",    value: "$1,900–$2,400", note: "3BR single-family est." },
        ],
      },
      {
        type: "paragraph",
        text: "These are estimates for 3-bedroom single-family homes in good condition. Actual rents depend heavily on the specific property, condition, and micro-location. Pull active rental comps before you underwrite a deal, not the Zestimate.",
      },
      {
        type: "h2",
        text: "The Refinance: The Critical Math",
      },
      {
        type: "paragraph",
        text: "The refinance step is what separates BRRRR from a standard buy-and-hold. To pull capital out, you need the after-repair appraisal to support the numbers. Lenders typically allow 70–75% loan-to-value on investment property cash-out refinances.",
      },
      {
        type: "paragraph",
        text: "Here's the math on a simplified example: purchase $130K + rehab $40K = $170K all-in. ARV $240K. At 75% LTV, the refi loan is $180K. That covers your all-in cost and pulls $10K back out, not a full capital recycle, but you've deployed less than $10K of permanent capital into a cash-flowing rental. The deal works. If the ARV comes in at $210K instead of $240K, the math breaks down.",
      },
      {
        type: "callout",
        label: "The discipline required",
        text: "BRRRR math is sensitive to the ARV. Deals that look good at a $240K ARV often don't work at $210K. Underwrite conservatively, use comparable sales that are actually comparable, not the best-case examples. And get the property under contract with inspection rights before you commit to a number.",
      },
      {
        type: "h2",
        text: "Is Southeast Michigan a Good BRRRR Market?",
      },
      {
        type: "paragraph",
        text: "Selectively, yes. The entry prices in parts of Macomb County and northern Wayne County are low enough to make the math work in ways that coastal markets can't. Rental demand is steady. The rehab contractor ecosystem in Metro Detroit is mature, there are experienced crews who know what they're doing.",
      },
      {
        type: "paragraph",
        text: "The limiting factor is deal flow. If you're committed to the strategy, you need consistent access to off-market inventory. That's something we can help with. If you want to talk through a specific deal you're looking at, bring the numbers and we'll work through it.",
      },
    ],
  },

  // ─── "Downsizing in Southeast Michigan" ──────────────────────────────────
  {
    slug: "downsizing-southeast-michigan",
    title: "Downsizing in Southeast Michigan: How to Handle the Transition",
    image: "/images/insights/downsizing.jpg",
    imageAlt: "Cozy smaller home with welcoming front porch",
    excerpt:
      "The logistics of downsizing are more complex than most people expect: selling, buying, timing, and letting go of a home you've lived in for decades.",
    date: "2026-02-28",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    relatedSlugs: ["cost-to-sell-a-house-michigan", "best-time-to-sell-a-house-southeast-michigan", "selling-a-parents-home-michigan"],
    relatedCitySlugs: ["birmingham-mi", "bloomfield-hills-mi", "troy-mi"],
    content: [
      {
        type: "paragraph",
        text: "Downsizing is one of the most common and most emotionally layered moves we help clients make. The practical challenge is coordinating two transactions, selling a larger home and buying a smaller one, in a market where both sides of that equation have their own timing pressures. The emotional challenge is letting go of a home that holds decades of memory.",
      },
      {
        type: "paragraph",
        text: "Here's how I walk clients through it.",
      },
      {
        type: "h2",
        text: "Start with the Numbers, Not the Floor Plan",
      },
      {
        type: "paragraph",
        text: "Before you look at a single condo or ranch home, understand what your current home is worth and what you'll net after the sale. That number determines what you can realistically spend on the next home, and whether the downsize actually frees up the liquidity you're expecting.",
      },
      {
        type: "paragraph",
        text: "Many clients are surprised by how much equity they've accumulated. A home bought for $230,000 in 2002 might sell for $520,000 today. After selling costs and paying off a small remaining mortgage, the net proceeds can be substantial. Getting that number before you start looking changes how you approach the search.",
      },
      {
        type: "h2",
        text: "The Timing Problem: Selling and Buying at Once",
      },
      {
        type: "paragraph",
        text: "The central challenge of downsizing is sequencing. Sell before you buy, and you may be homeless for a period. Buy before you sell, and you're carrying two properties. In Southeast Michigan's current market, here are the options that work:",
      },
      {
        type: "bullets",
        items: [
          "Sell with a rent-back agreement. You sell your current home and negotiate the right to stay as a tenant for 30–60 days after closing while you close on the new home. This is common and generally accepted by buyers who have flexibility on move-in.",
          "Make an offer with a home sale contingency. You make an offer on the smaller home contingent on your current home selling first. This works in slower markets; in competitive markets, sellers often won't accept it.",
          "Bridge financing. Some lenders offer short-term bridge loans that let you buy before you sell. The interest cost is real, but for the right situation, the certainty is worth it.",
          "List and look simultaneously. Price and prepare your current home, and begin seriously touring smaller homes at the same time. With clear communication and good timing, you can get offers aligned.",
        ],
      },
      {
        type: "h2",
        text: "What Downsizers Are Actually Looking For in SE Michigan",
      },
      {
        type: "paragraph",
        text: "The most common request: a ranch or first-floor primary bedroom. Steps become a real concern for clients in their 60s and 70s, and the supply of ranch homes in Southeast Michigan is limited relative to demand. When a well-maintained ranch hits the market in Oakland or Macomb County at the right price, it doesn't sit.",
      },
      {
        type: "paragraph",
        text: "Condominiums are a strong option for downsizers who want to eliminate exterior maintenance: lawn, snow, exterior upkeep. Oakland County has a range of condo communities from entry-level maintenance-fee product up through luxury attached and detached condos in Birmingham, Bloomfield Hills, and Troy.",
      },
      {
        type: "h2",
        text: "The Emotional Side",
      },
      {
        type: "paragraph",
        text: "I'm going to say something that most agents don't: the emotional component of this move is real and it affects decision-making in ways that sometimes work against the seller's financial interest. Sellers price higher than the market supports because they're attached to a number tied to what the home means to them, not what buyers will pay. Or they delay the decision for years waiting until they 'feel ready.'",
      },
      {
        type: "callout",
        label: "What I've observed",
        text: "The clients who navigate this best are the ones who've decided the move is right for them, and then let the data drive the real estate decisions. The attachment to the home is real and valid. Separating it from the pricing and timing decisions is what keeps the transaction on track.",
      },
      {
        type: "h2",
        text: "The Practical Starting Point",
      },
      {
        type: "paragraph",
        text: "A walkthrough of your current home and a conversation about what you're looking for on the other side, that's where this starts. We'll give you a current market value assessment, walk through your net proceeds at different price points, and help you understand what the timing looks like in today's market. That conversation typically takes an hour and answers most of the questions that have been sitting unresolved.",
      },
    ],
  },

  // ─── "What a Home Inspection Covers in Michigan" ─────────────────────────
  {
    slug: "what-a-home-inspection-covers-michigan",
    title: "What a Home Inspection Actually Covers in Michigan",
    image: "/images/insights/home-inspection-michigan.jpg",
    imageAlt: "Home inspector examining a property exterior",
    excerpt:
      "Most buyers think a home inspection is a pass/fail test. It isn't, and misunderstanding what inspectors find (and don't find) leads to expensive surprises.",
    date: "2026-02-18",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "6 min read",
    relatedSlugs: ["how-to-win-a-bidding-war-metro-detroit", "new-construction-vs-resale-michigan", "buyers-map-to-grosse-pointe"],
    relatedCitySlugs: [],
    content: [
      {
        type: "paragraph",
        text: "Home inspections are one of the most misunderstood parts of the buying process. Buyers treat them like a seal of approval. They're not. A home inspection is a visual assessment of accessible systems and components by a licensed professional, not a guarantee that the home is defect-free, and not a structural engineering report. Here's what it actually covers and what to do with the results.",
      },
      {
        type: "h2",
        text: "What Michigan Home Inspectors Actually Look At",
      },
      {
        type: "paragraph",
        text: "Michigan home inspectors are licensed by the state and follow standards that define what's included in a standard inspection. A thorough home inspection covers:",
      },
      {
        type: "bullets",
        items: [
          "Roof: visible condition, flashing, gutters, and drainage, from the ground or with a ladder, not always walked",
          "Foundation and structure: visible foundation walls, basement or crawlspace, framing elements that are accessible",
          "Electrical: panel condition, visible wiring, outlets, GFCI protection, grounding",
          "Plumbing: supply and drain lines, water heater, fixtures, visible pipe condition",
          "HVAC: furnace, air conditioning, ductwork, filters, operational test at the time of inspection",
          "Insulation and ventilation: attic and crawlspace where accessible",
          "Windows and doors: operation, seals, visible damage",
          "Exterior: siding, grading, visible drainage, porches and decks",
        ],
      },
      {
        type: "h2",
        text: "What Home Inspections Don't Cover",
      },
      {
        type: "paragraph",
        text: "This is where buyers get into trouble. Standard home inspections do not include:",
      },
      {
        type: "bullets",
        items: [
          "Behind walls, under flooring, or inside inaccessible spaces",
          "Sewer line condition (requires a separate sewer scope, highly recommended on homes over 20 years old)",
          "Radon levels (separate test, ~$150, worth doing in Michigan where radon is common)",
          "Mold assessment beyond visual observation of moisture staining",
          "Chimney interior condition (separate chimney inspection if the home has a fireplace)",
          "Pest/termite inspection (common in other states, less standard in Michigan but available)",
          "Septic systems, wells, or private water quality",
        ],
      },
      {
        type: "callout",
        label: "My recommendation for most Michigan homes",
        text: "Standard inspection plus a sewer scope plus radon test. The sewer scope runs $150–$250 and can find $5,000–$20,000+ in problems in the line between the house and the street. Radon is common enough in Michigan that testing is worth the cost every time. Total added cost: $300–$400 for peace of mind that a lot of buyers skip.",
      },
      {
        type: "h2",
        text: "How to Read the Inspection Report",
      },
      {
        type: "paragraph",
        text: "A typical inspection report for a 30-year-old Michigan home will have 30–60 items flagged. Most of them are not deal-killers. Inspectors are trained to document everything: deferred caulk, minor grading issues, an outlet that needs a cover. Don't panic at the number of items.",
      },
      {
        type: "paragraph",
        text: "What actually matters is the category of defect: safety issues (exposed wiring, CO detector placement, gas leaks), major system failures (furnace at end of life, active water intrusion, significant structural cracks), and expensive deferred maintenance (roof within 2–3 years, aging water heater). Those items deserve attention and negotiation. The rest are context, not crises.",
      },
      {
        type: "h2",
        text: "What Happens After the Inspection in Michigan",
      },
      {
        type: "paragraph",
        text: "In Michigan, the standard purchase agreement gives buyers an inspection contingency period, typically 10 days from acceptance. Within that window, you can request repairs, ask for a price reduction, or walk away. Here's how I advise buyers to handle it:",
      },
      {
        type: "two-col",
        left: {
          label: "Request repairs for...",
          text: "Safety hazards. Major system failures. Active water intrusion. Anything the inspector flagged as needing immediate attention. These are legitimate negotiating points.",
        },
        right: {
          label: "Don't request repairs for...",
          text: "Cosmetic items. Minor maintenance. Things you knew about before making the offer. Items under $500 in a transaction that's already been negotiated. Nickel-and-diming on inspection kills deals and goodwill.",
        },
      },
      {
        type: "h2",
        text: "One More Thing",
      },
      {
        type: "paragraph",
        text: "Attend your inspection in person. Walk through the home with the inspector for the full 2–3 hours. The written report tells you what was found; the inspection itself tells you why it matters, how serious it is, and what to watch for after you move in. Buyers who skip the walkthrough and just read the report lose the most valuable part of the process.",
      },
    ],
  },

  // ─── "Mid-May 2026 Market Pulse" ────────────────────────────────────────
  {
    slug: "may-2026-southeast-michigan-market-pulse",
    title: "May 2026 Market Pulse: Midwest Markets Are Getting National Attention",
    image: "/images/insights/may-2026-market-pulse.jpg",
    imageAlt: "Aerial view of a residential neighborhood with tree-lined streets",
    excerpt:
      "Southeast Michigan just landed on multiple national hottest-markets lists. Here's what that means locally, and whether the hype matches reality on the ground.",
    date: "2026-05-11",
    author: "Sarah",
    category: "Market Update",
    readTime: "5 min read",
    relatedSlugs: ["spring-2026-southeast-michigan-market-update", "how-to-win-a-bidding-war-metro-detroit", "best-time-to-sell-a-house-southeast-michigan"],
    relatedCitySlugs: ["troy-mi", "birmingham-mi", "shelby-township-mi", "rochester-hills-mi", "livonia-mi", "clinton-township-mi"],
    content: [
      {
        type: "paragraph",
        text: "Something shifted in the national conversation this month. Fortune and Redfin both published their 2026 hottest-neighborhood rankings, and Michigan showed up twice in the top 10. Locally, the Detroit News ran its own analysis putting Livonia and Troy at the top of the state. Southeast Michigan is getting attention it hasn't had in years.",
      },
      {
        type: "paragraph",
        text: "That's the headline. Here's what it actually means if you're trying to buy or sell in Oakland or Macomb County right now.",
      },
      {
        type: "h2",
        text: "The National Rankings",
      },
      {
        type: "paragraph",
        text: "Redfin's 2026 hottest-neighborhoods list put two Michigan communities in the top 10 nationally. The rankings are based on year-over-year price growth, sale-to-list ratios, share of homes selling above asking, and days on market. Separately, the Detroit News analyzed Southeast Michigan cities using Redfin data and found that Livonia and Troy had the most competitive housing markets in the region.",
      },
      {
        type: "paragraph",
        text: "The common thread: Midwest affordability is pulling in buyers from higher-cost markets. A median home price under $400,000 in communities with strong infrastructure, employment access, and short commute times is compelling to buyers who've been priced out of coastal metros.",
      },
      {
        type: "h2",
        text: "Where Rates Stand This Week",
      },
      {
        type: "stat-row",
        stats: [
          { label: "30-Year Fixed", value: "6.25–6.45%", note: "as of May 11" },
          { label: "Oakland County Median", value: "~$355,000", note: "+2–3% YoY" },
          { label: "MI Inventory", value: "~2.5 mo.", note: "balanced = 5–6 months" },
        ],
      },
      {
        type: "paragraph",
        text: "Mortgage rates have been stubbornly range-bound since late winter, hovering between 6.25% and 6.45% on a 30-year fixed depending on the lender and borrower profile. The rate relief that some buyers were hoping for by spring hasn't materialized. That's keeping transaction volume lower than it would be otherwise, but it's not stopping motivated buyers from acting.",
      },
      {
        type: "h2",
        text: "Inventory: Up, but Not for the Reason You'd Hope",
      },
      {
        type: "paragraph",
        text: "Active listings across Metro Detroit are up roughly 13–17% year-over-year depending on the submarket. That sounds like good news for buyers, more to choose from. But the increase isn't driven by a wave of new listings hitting the market. It's driven by homes sitting longer. The listings that are priced right and well-prepared are still moving in under three weeks. The ones that aren't are accumulating.",
      },
      {
        type: "callout",
        label: "The split market",
        text: "This is the defining feature of spring 2026 in Southeast Michigan. There is no single market. There is a fast market for well-priced, well-prepared homes, and a slow market for everything else. The gap between the two is wider than it was a year ago.",
      },
      {
        type: "h2",
        text: "What I'm Watching This Month",
      },
      {
        type: "h3",
        text: "Oakland County: Still Competitive Under $450K",
      },
      {
        type: "paragraph",
        text: "The sub-$450K single-family market in Oakland County remains the most competitive segment in Southeast Michigan. Troy, Livonia, and Rochester Hills are seeing homes go under contract within two weeks when priced accurately. Above $600K, buyers have leverage they didn't have last year, especially in Bloomfield and parts of West Bloomfield where luxury inventory has been building.",
      },
      {
        type: "h3",
        text: "Macomb County: The Value Play Continues",
      },
      {
        type: "paragraph",
        text: "Shelby Township and Clinton Township continue to attract buyers who've been priced out of Oakland County. Macomb County's price appreciation has been quietly strong, up nearly 5% year-over-year in some pockets, and the demand from move-up buyers and first-time buyers is real. New construction activity in Washington Township and northern Macomb is adding inventory, but it's getting absorbed.",
      },
      {
        type: "h3",
        text: "The Rate Lock Question",
      },
      {
        type: "paragraph",
        text: "Multiple buyers have asked me this month whether they should wait for rates to drop before buying. My answer hasn't changed: if you find the right home at the right price, act. You can refinance a rate. You can't retroactively buy a home that sold to someone else. The buyers who are winning right now are the ones who've stopped trying to time rates and started focusing on finding the right property.",
      },
      {
        type: "h2",
        text: "For Sellers: The Window Is Open. Use It Well",
      },
      {
        type: "paragraph",
        text: "May through mid-June is historically the strongest stretch for sellers in Southeast Michigan. Buyer activity is at its seasonal peak, and homes that hit the market in the next four weeks get maximum exposure. But the market is less forgiving than it was in 2022 or 2023.",
      },
      {
        type: "bullets",
        items: [
          "Price with current data. The homes sitting longest this spring are the ones priced based on what the neighbor got six months ago rather than what comparable homes are closing at now.",
          "Invest in presentation. Professional photography, decluttering, and handling deferred maintenance before listing, not after the first price reduction.",
          "Expect negotiation above $500K. Buyers at the upper end of the market have options and are using them. The days of multiple offers on every luxury listing are over for now.",
        ],
      },
      {
        type: "h2",
        text: "For Buyers: You Have More Room Than You Think",
      },
      {
        type: "paragraph",
        text: "The national rankings validate what we've been telling relocators and local buyers: Southeast Michigan is fundamentally undervalued relative to comparable Midwest and coastal metros. The value here is real. But so is the competition in the most desirable price ranges.",
      },
      {
        type: "bullets",
        items: [
          "Get fully underwritten before you start. In a multiple-offer situation at $350K in Troy, a pre-approval letter isn't enough, a fully underwritten approval signals certainty.",
          "Don't sleep on Macomb County. The value-to-quality ratio in Shelby Township, Macomb Township, and even Sterling Heights is hard to beat.",
          "Move on the right house. Inventory is up, but the good inventory still goes fast. The increase in active listings is not an invitation to wait.",
        ],
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "Southeast Michigan getting national attention isn't hype, the fundamentals support it. Prices are appreciating at a healthy pace. Inventory is tight but workable. Employment is stable. And the cost of entry is still dramatically lower than comparable markets nationally. Whether you're buying, selling, or thinking about it for later this year, the May picture is clear: the market rewards preparation and punishes delay.",
      },
    ],
  },

  {
    slug: "sorting-by-preparation-may-2026",
    title: "Sorting by Preparation: Why the Corridor's DOM Is Diverging",
    image: "/images/insights/sorting-by-preparation.jpg",
    imageAlt: "Professionally staged home interior ready for market",
    excerpt:
      "Countywide days-on-market in Oakland have stretched to 32. A specific bracket of the market is still clearing in the high-20s. The spread between those two numbers is the entire story of late spring 2026.",
    date: "2026-05-18",
    author: "Sarah",
    category: "Market Update",
    readTime: "5 min read",
    relatedSlugs: ["may-2026-southeast-michigan-market-pulse", "spring-2026-southeast-michigan-market-update", "best-time-to-sell-a-house-southeast-michigan"],
    relatedCitySlugs: ["rochester-hills-mi", "shelby-township-mi", "troy-mi", "bloomfield-hills-mi"],
    content: [
      {
        type: "h2",
        text: "A late-spring read on the corridor",
      },
      {
        type: "paragraph",
        text: "The mortgage rate is not the most interesting number this month. Freddie Mac's 30-year fixed averaged 6.36% for the week ending May 14, with the 15-year at 5.71%, both down a single basis point from the prior week and roughly 45 basis points below where they sat at the same point in 2025. The Federal Reserve held the federal funds target at 3.50% to 3.75% at its April 29 meeting, and the four-member dissent recorded at that vote was the most divided FOMC reading since 1992. The next move on the calendar is the June 16 and 17 meeting, when the Committee refreshes its rate projections.",
      },
      {
        type: "paragraph",
        text: "What is more interesting is what those rates are now doing to seller behavior across the Woodward to M-59 corridor, and what they are no longer doing to the equity-rich move-up buyer.",
      },
      {
        type: "h2",
        text: "The leverage frame",
      },
      {
        type: "paragraph",
        text: "For the move-up buyer selling a $400K colonial in Royal Oak or Troy and moving into an $850K estate in Rochester Hills or Shelby Twp, the rate conversation has become a leverage conversation. Two hundred thousand dollars of cash equity migrating from the sale into the next purchase means the financed portion is modest. The monthly payment delta between a 6.0% and a 6.5% mortgage is real, but it rarely changes the buy-or-wait decision for a household with this kind of balance sheet behind them. We continue to advise clients to underwrite to the home and finance the rate.",
      },
      {
        type: "h2",
        text: "The divergence story",
      },
      {
        type: "paragraph",
        text: "The number worth watching this month is days-on-market, and specifically the spread between two readings of it.",
      },
      {
        type: "paragraph",
        text: "Countywide, Oakland County is now sitting on the market for about 32 days. A year ago at this point in the spring, the same figure was 23. That is a meaningful stretch.",
      },
      {
        type: "paragraph",
        text: "The $700K to $950K bracket of the corridor is telling a different story. Well-presented inventory in that range is still clearing in the high-20s. The bracket has not slowed in any structural sense.",
      },
      {
        type: "callout",
        label: "The split",
        text: "The gap between 32 and 27 days is not noise. It is the market sorting itself by preparation. Homes drifting into the 40-and-50-day window are almost universally un-updated 1990s product, or sellers priced against a Sunday headline rather than against the comps actually closing. Homes still moving in 27 days are turn-key, accurately priced, and presented by someone who understands what the bracket rewards.",
      },
      {
        type: "h2",
        text: "What's moving on the ground",
      },
      {
        type: "paragraph",
        text: "Three observations from this week's tours and conversations.",
      },
      {
        type: "h3",
        text: "Rochester Hills (48306 and 48307)",
      },
      {
        type: "paragraph",
        text: "Modernized colonials are pulling a turn-key premium of roughly 7 to 10% per square foot over their un-updated neighbors on the same blocks. The white-oak-and-quartz package is no longer a \"nice to have\" in this zip code; it is a pricing threshold.",
      },
      {
        type: "h3",
        text: "Shelby Twp (48316)",
      },
      {
        type: "paragraph",
        text: "Two off-market trades cleared in 48316 in the past week, both before the listings reached broker preview. The buyer pool here is patient, capitalized, and waiting for prepared product. Sellers who list ready are getting rewarded; sellers who wait for \"summer\" are not.",
      },
      {
        type: "h3",
        text: "Commerce Twp (48382)",
      },
      {
        type: "paragraph",
        text: "Deeded lake-access supply between $600K and $850K remains tight going into Memorial Day. The Work-From-Lake archetype, a renovated build with a dedicated office and a water view, continues to lead the bracket on a price-per-square-foot basis.",
      },
      {
        type: "h2",
        text: "The window",
      },
      {
        type: "paragraph",
        text: "The eight-week stretch between Memorial Day and Independence Day is historically the tightest selling window of the year in this corridor. It is also, in 2026, the window most ruthlessly sorting prepared listings from underprepared ones.",
      },
      {
        type: "paragraph",
        text: "If you are six weeks from listing and the kitchen still carries builder-grade granite or the photography is still scheduled for \"sometime next week,\" the question to answer this week is whether you finish those changes before the window closes or reset the timeline to a fall launch. Both are defensible. Neither is the answer most sellers default to without help.",
      },
      {
        type: "h2",
        text: "Where to start",
      },
      {
        type: "paragraph",
        text: "If you are weighing a move this season, the most useful first step is rarely a showing. It is a conversation about whether the timing serves you and what the comps in your zip code are actually rewarding right now.",
      },
      {
        type: "bullets",
        items: [
          "A current valuation at thepatrickgrp.com/home-valuation",
          "A 20-minute strategy call before you commit to a listing date at thepatrickgrp.com/contact",
          "Early access to inventory previews before MLS at thepatrickgrp.com/vip-buyers",
        ],
      },
    ],
  },

  {
    slug: "michigan-sb-971-investor-limit-what-buyers-sellers-need-to-know",
    title: "Michigan's SB 971 Could Cap Out-of-State Investors at 10 Homes. What It Means for You",
    image: "/images/insights/sb-971-investor-cap.jpg",
    imageAlt: "Residential street in Southeast Michigan with for sale sign",
    excerpt:
      "A new Michigan bill would prohibit out-of-state investment groups from owning more than 10 single-family homes in the state. Here's what it actually says, how it connects to the federal push, and what it means if you're buying or selling in Southeast Michigan.",
    date: "2026-05-22",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "6 min read",
    relatedSlugs: ["spring-2026-southeast-michigan-market-update", "how-to-win-a-bidding-war-metro-detroit", "sorting-by-preparation-may-2026"],
    relatedCitySlugs: ["sterling-heights-mi", "warren-mi", "detroit-mi", "clinton-township-mi", "shelby-township-mi"],
    content: [
      {
        type: "paragraph",
        text: "If you've been on TikTok or Instagram this month, you've probably seen it: creators and local housing advocates are buzzing about a Michigan bill that would cap how many single-family homes out-of-state investment groups can own in the state. The bill is Senate Bill 971, introduced by Senator Veronica Klinefelt (D-Eastpointe), and the core idea is simple, if you're an out-of-state investment entity, you cannot own more than 10 single-family homes in Michigan.",
      },
      {
        type: "paragraph",
        text: "The social media energy around this is real. But so is the nuance. Here's what SB 971 actually proposes, how it fits into a much bigger national conversation, and what it means if you're actively buying or selling in Southeast Michigan right now.",
      },
      {
        type: "h2",
        text: "What Senate Bill 971 Actually Says",
      },
      {
        type: "paragraph",
        text: "SB 971 was introduced on May 14, 2026, as part of a broader package of housing affordability legislation from Michigan Senate Democrats. The bill targets out-of-state investment groups specifically, not individual investors, not local landlords, not Michigan-based companies. The proposed cap is 10 single-family homes per entity.",
      },
      {
        type: "paragraph",
        text: "The goal, according to Senator Klinefelt, is to level the playing field for Michigan families who are competing against deep-pocketed institutional buyers that can make all-cash offers, waive inspections, and close in days. If you've ever lost a home to a cash buyer who never planned to live there, you understand the frustration this bill is trying to address.",
      },
      {
        type: "callout",
        label: "Key Detail",
        text: "SB 971 targets out-of-state investment groups, not individual investors or Michigan-based landlords. The 10-home cap applies per entity. The bill is currently in committee and has not yet been voted on.",
      },
      {
        type: "h2",
        text: "The Federal Picture: It's Bigger Than Michigan",
      },
      {
        type: "paragraph",
        text: "Michigan isn't acting in a vacuum. In January 2026, the White House issued an executive order titled 'Stopping Wall Street from Competing with Main Street Homebuyers.' Then in March, the U.S. Senate passed the 21st Century ROAD to Housing Act by a vote of 89-10, which includes a provision banning any investor that owns 350 or more homes from purchasing additional single-family properties.",
      },
      {
        type: "paragraph",
        text: "The House passed its own version in May 2026, though it takes a softer approach, dropping the outright ban in favor of other mechanisms. The two chambers will need to reconcile the differences before anything reaches the president's desk.",
      },
      {
        type: "paragraph",
        text: "Michigan's SB 971 is a state-level complement to that federal momentum. The 10-home threshold is significantly more aggressive than the federal 350-home cap, which tells you something about how seriously Michigan legislators are taking the issue locally.",
      },
      {
        type: "h2",
        text: "How Big Is the Problem in Southeast Michigan?",
      },
      {
        type: "paragraph",
        text: "Nationally, institutional investors (entities owning 100+ homes) account for a relatively small share of total home purchases, roughly 1-2% of transactions. But the impact is not evenly distributed. Sun Belt markets like Atlanta and Jacksonville have seen institutional ownership reach 18-25% of single-family rentals. The Midwest has been less affected overall, but Metro Detroit's affordability has made it increasingly attractive to out-of-state capital.",
      },
      {
        type: "paragraph",
        text: "Here's what we see on the ground: in Wayne and Macomb counties specifically, cash offers from entities with no local presence have become more common in the sub-$300,000 price range over the past two years. These aren't always massive institutional players, some are mid-sized out-of-state firms running portfolios of 50-200 homes across multiple states. But the effect on a first-time buyer trying to purchase a starter home in Warren or Clinton Township is the same: they lose.",
      },
      {
        type: "h2",
        text: "What This Means for Buyers",
      },
      {
        type: "paragraph",
        text: "If SB 971 passes, it would reduce one category of competition in the market, particularly at the entry-level price points where institutional interest is highest. That's meaningful. But it's not a silver bullet.",
      },
      {
        type: "bullets",
        items: [
          "The bill targets out-of-state groups only. Michigan-based investors and individual landlords are unaffected.",
          "It does not address the core supply problem. Southeast Michigan still needs more housing built, period.",
          "It will not lower home prices on its own. Prices are driven by supply, demand, rates, and local employment, not just investor activity.",
          "It could reduce the frequency of all-cash, no-inspection offers in certain price brackets, which would give financed buyers a better shot.",
        ],
      },
      {
        type: "paragraph",
        text: "The practical advice hasn't changed: get pre-approved, work with an agent who understands competitive offer strategy, and be ready to move when the right home appears. But if this bill passes, the playing field in certain neighborhoods gets a little more level.",
      },
      {
        type: "h2",
        text: "What This Means for Sellers",
      },
      {
        type: "paragraph",
        text: "If you're selling, the concern is obvious: does limiting investor buyers reduce your pool of potential offers? The honest answer is yes, marginally, but that's not the whole story.",
      },
      {
        type: "paragraph",
        text: "Investor offers are attractive because they're often cash and close fast. But they also tend to come in below market value, because the buyer is running a yield calculation, not an emotional one. A buyer who plans to live in the home for 10 years will almost always pay more than an entity calculating cap rate. For most sellers in Southeast Michigan, a deeper pool of qualified owner-occupant buyers is ultimately better for your bottom line.",
      },
      {
        type: "callout",
        label: "For Sellers",
        text: "A well-marketed home priced correctly will attract strong offers regardless of this legislation. The fundamentals of selling well: preparation, pricing, and professional marketing, matter far more than who is in your buyer pool.",
      },
      {
        type: "h2",
        text: "Will It Pass?",
      },
      {
        type: "paragraph",
        text: "SB 971 is currently in committee. Michigan has a Democratic trifecta (governor, state house, state senate), and the bill has strong party support. But 'introduced' and 'signed into law' are very different things. The real estate industry, property rights advocates, and investment groups will all weigh in. Even supportive legislators may push to modify the 10-home threshold or the definition of 'out-of-state investment group.'",
      },
      {
        type: "paragraph",
        text: "We'll be watching this closely and will update this article as the bill progresses. For now, the takeaway is that the political momentum, at both the state and federal level, is clearly moving toward restricting institutional ownership of single-family homes. Whether that becomes law in Michigan this session or next, the direction is set.",
      },
      {
        type: "h2",
        text: "The Bottom Line",
      },
      {
        type: "paragraph",
        text: "SB 971 is a real bill with real momentum, not just a TikTok talking point. It won't fix housing affordability on its own, but it addresses a genuine frustration that Michigan buyers, especially first-time buyers in the $200K-$300K range, feel every week. Whether you're buying or selling, the fundamentals haven't changed: work with someone who knows the local market, understands the competitive landscape, and can help you navigate whatever rules are in play.",
      },
      {
        type: "bullets",
        items: [
          "Buying? Get ahead of the competition with our VIP Coming Soon list at thepatrickgrp.com/vip-buyers",
          "Selling? Find out what your home is worth today at thepatrickgrp.com/home-valuation",
          "Questions about how this affects your situation? Call us at 248.755.3545",
        ],
      },
    ],
  },

  {
    slug: "michigan-homebuyer-grants-rates-how-to-afford-a-home-2026",
    title: "Grants, Rates, and Real Math: How Michigan Buyers Are Actually Affording Homes in 2026",
    image: "/images/insights/grants-rates-real-math.jpg",
    imageAlt: "Young couple reviewing paperwork at a kitchen table",
    excerpt:
      "Mortgage rates are in the mid-6s. Insurance is up 20%. And Michigan has thousands in grant money most buyers don't know about. Here's how to stack every advantage and actually close on a house this year.",
    date: "2026-05-22",
    author: "Brad",
    category: "Buyer Tips",
    readTime: "7 min read",
    relatedSlugs: ["michigan-sb-971-investor-limit-what-buyers-sellers-need-to-know", "how-to-win-a-bidding-war-metro-detroit", "spring-2026-southeast-michigan-market-update"],
    relatedCitySlugs: ["sterling-heights-mi", "warren-mi", "clinton-township-mi", "macomb-township-mi", "romulus-mi", "detroit-mi"],
    content: [
      {
        type: "paragraph",
        text: "Let's be honest about what first-time buyers are facing in 2026. The 30-year fixed mortgage rate is sitting around 6.5%. Michigan home insurance premiums jumped over 21% last year. Median home prices are up in every county we track. And if you're scrolling TikTok or Instagram, you're seeing a lot of people telling you the dream is dead.",
      },
      {
        type: "paragraph",
        text: "It's not dead. But it does require a different strategy than it did in 2019 when rates were in the 3s and nobody was talking about insurance costs. The buyers who are actually closing in Southeast Michigan right now aren't lucky, they're informed. They know what programs exist, they know how to stack them, and they have someone in their corner who's done it before.",
      },
      {
        type: "paragraph",
        text: "This article breaks down every financial lever available to Michigan homebuyers right now: grants, loan programs, rate strategies, and insurance realities. No fluff. Just the math.",
      },
      {
        type: "h2",
        text: "The Rate Reality: 6.5% Is Not the End of the World",
      },
      {
        type: "paragraph",
        text: "The average 30-year fixed rate as of late May 2026 is approximately 6.5%, with 15-year fixed rates around 5.7%. That's down from the 7%+ peaks of 2023-2024, but still well above the historically unusual sub-4% rates that shaped buyer expectations for a decade.",
      },
      {
        type: "paragraph",
        text: "Here's what I tell every buyer who walks into my office worried about rates: your grandparents bought their house at 8-12%. The average 30-year rate over the last 50 years is about 7.7%. We're below the historical average. What changed isn't the rate, it's the price of the house relative to wages, and that's exactly where grants and assistance programs become your leverage.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "30-Year Fixed", value: "~6.5%", note: "May 2026 avg" },
          { label: "15-Year Fixed", value: "~5.7%", note: "May 2026 avg" },
          { label: "50-Year Avg", value: "7.7%", note: "Historical norm" },
        ],
      },
      {
        type: "callout",
        label: "Rate Strategy",
        text: "Ask your lender about a 2-1 temporary rate buydown. On a $270,000 Macomb County home, a seller-paid 2-1 buydown drops your first-year rate to ~4.5% and your second-year rate to ~5.5%. That can mean $400/month in savings during the years you need it most. We regularly negotiate seller-paid buydowns into our offers.",
      },
      {
        type: "h2",
        text: "Michigan Grants Most Buyers Don't Know About",
      },
      {
        type: "paragraph",
        text: "This is where the real advantage is. Michigan has some of the most generous down payment assistance programs in the Midwest, and the vast majority of first-time buyers I talk to don't know they exist. We built a free grant qualification tool on our site that checks 12+ programs in about two minutes. But here's the breakdown of the biggest ones:",
      },
      {
        type: "h3",
        text: "MSHDA MI Home Loan + DPA ($7,500–$10,000)",
      },
      {
        type: "paragraph",
        text: "The Michigan State Housing Development Authority offers up to $7,500 in down payment assistance statewide, and up to $10,000 in targeted zip codes. This is a zero-interest, zero-monthly-payment loan that you only pay back when you sell, refinance, or pay off your mortgage. It stacks on top of FHA, conventional, VA, or USDA loans. You need a 640+ credit score and your household income must be under the county limit: roughly $95,000 to $121,000 depending on where you're buying.",
      },
      {
        type: "h3",
        text: "Detroit DPA (Up to $25,000)",
      },
      {
        type: "paragraph",
        text: "Buying in Detroit proper? The Detroit Down Payment Assistance Program offers up to $25,000 for down payments, closing costs, and related expenses. This is one of the most generous city-level programs in the entire country. Combined with MSHDA, a Detroit buyer could potentially access $35,000 in assistance before touching their own savings.",
      },
      {
        type: "h3",
        text: "USDA Rural Development (Zero Down Payment)",
      },
      {
        type: "paragraph",
        text: "Here's one that surprises people: 97% of Michigan is USDA-eligible. That means zero down payment required. You don't have to be buying a farm, plenty of suburban and small-town communities in Livingston County, northern Macomb County, and western Oakland County qualify. Income limits are generous too: $119,850 for a household of 1-4 in 2026. If you're buying outside the major metro cores, this should be your first conversation with a lender.",
      },
      {
        type: "h3",
        text: "VA Loans (Zero Down, No PMI)",
      },
      {
        type: "paragraph",
        text: "If you're a veteran or active-duty military, the VA loan remains the single best mortgage product available anywhere. Zero down payment, no private mortgage insurance, and competitive rates that are typically 0.25-0.5% below conventional. You can combine VA financing with MSHDA assistance in many cases.",
      },
      {
        type: "h3",
        text: "HomeReady and Home Possible (3% Down, Income-Based)",
      },
      {
        type: "paragraph",
        text: "Fannie Mae's HomeReady and Freddie Mac's Home Possible programs allow as little as 3% down with reduced mortgage insurance for borrowers at or below 80% of area median income. In Oakland County, that's a household income up to approximately $83,000. In Wayne County, it's lower. These programs are specifically designed for the buyer who has good credit but not a lot of cash saved.",
      },
      {
        type: "callout",
        label: "Check Your Eligibility",
        text: "We built a free tool that checks your eligibility for 12+ Michigan grant and assistance programs in about 2 minutes. No obligation, instant results. Try it at thepatrickgrp.com/grants",
      },
      {
        type: "h2",
        text: "The Insurance Problem Nobody's Talking About",
      },
      {
        type: "paragraph",
        text: "Here's the number that's quietly changing the affordability math: Michigan home insurance premiums increased 21.6% between 2024 and 2025, and projections show another 3-8% increase in 2026. The average Michigan homeowner is now paying roughly $2,200 per year, about $183/month, just for insurance.",
      },
      {
        type: "paragraph",
        text: "Most first-time buyers budget for principal, interest, and taxes. They forget insurance until the lender pulls it into the escrow estimate, and suddenly their comfortable monthly payment is $150-200 higher than expected. Don't let this happen to you.",
      },
      {
        type: "bullets",
        items: [
          "Get insurance quotes before you make an offer, not after. Your agent should help you factor this into your budget from day one.",
          "Bundle your auto and home insurance. In Michigan, bundling typically saves 15-25%.",
          "Ask about wind/hail deductible options. A higher deductible on weather-related claims can meaningfully reduce your premium.",
          "Newer homes and updated roofs get significantly better rates. Factor this into which homes you're targeting.",
        ],
      },
      {
        type: "h2",
        text: "Stacking the Advantages: A Real Example",
      },
      {
        type: "paragraph",
        text: "Let's run real numbers on a $270,000 home in Macomb County, right at the county median, for a first-time buyer with a 680 credit score and $65,000 household income.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Purchase Price", value: "$270,000", note: "Macomb County median" },
          { label: "MSHDA DPA", value: "$10,000", note: "Targeted zip" },
          { label: "Out of Pocket", value: "~$2,700", note: "1% minimum contribution" },
        ],
      },
      {
        type: "paragraph",
        text: "With MSHDA's DPA covering most of the down payment, this buyer needs roughly $2,700 of their own money plus closing costs, which can often be negotiated as seller concessions in the current market. Add a seller-paid 2-1 rate buydown and the first-year monthly payment drops by $300-400 compared to the sticker rate. That's the difference between 'I can't afford it' and 'I'm moving in next month.'",
      },
      {
        type: "h2",
        text: "The Competitive Edge: Why This Matters in a Bidding Situation",
      },
      {
        type: "paragraph",
        text: "Here's something the TikTok finance creators don't always mention: knowing these programs isn't just about affording the home. It's about winning the offer. When I write an offer for a buyer using MSHDA or a similar program, I make sure the offer is structured so the seller sees strength, not complexity. Pre-approval with DPA already confirmed. Clean terms. Fast close timeline. The seller doesn't care where your down payment comes from, they care that you can close.",
      },
      {
        type: "paragraph",
        text: "I've personally closed deals in Macomb and Wayne counties where my buyer was using full DPA and beat out a conventional offer because we presented it better. The program doesn't make you a weaker buyer, bad preparation makes you a weaker buyer.",
      },
      {
        type: "h2",
        text: "What to Do This Week",
      },
      {
        type: "paragraph",
        text: "If you're a first-time buyer in Southeast Michigan and you've been sitting on the sideline because the numbers feel impossible, here's your action list:",
      },
      {
        type: "bullets",
        items: [
          "Check your grant eligibility in 2 minutes, free, instant results at thepatrickgrp.com/grants",
          "Get pre-approved with an MSHDA-approved lender. We have a list of trusted local lenders we work with regularly.",
          "Get insurance quotes early. Know your real monthly cost before you start touring homes.",
          "Join our VIP Coming Soon list to see homes before they hit Zillow, thepatrickgrp.com/vip-buyers",
          "Call us at 248.755.3545, a 15-minute conversation about your situation costs nothing and could save you thousands.",
        ],
      },
      {
        type: "paragraph",
        text: "The buyers who are closing in 2026 aren't the ones with the most money. They're the ones with the most information. Now you have it.",
      },
    ],
  },

  // ─── "June 2026: The Quiet Buyer Window" ────────────────────────────────
  {
    slug: "june-2026-quiet-buyer-window-oakland-county",
    title: "The Quietest Buyer's Window Metro Detroit Has Had in Five Years",
    image: "/images/insights/may-2026-market-pulse.jpg",
    imageAlt: "Aerial view of a Southeast Michigan residential neighborhood with tree-lined streets",
    excerpt:
      "Inventory is up. Days on market are up. Prices in Oakland County are actually down year-over-year. Owning is now cheaper than renting in most of our service area, and almost no one is talking about it.",
    date: "2026-06-09",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    relatedSlugs: [
      "may-2026-southeast-michigan-market-pulse",
      "spring-2026-southeast-michigan-market-update",
      "how-to-win-a-bidding-war-metro-detroit",
      "michigan-homebuyer-grants-rates-how-to-afford-a-home-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "northville-mi",
      "royal-oak-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "There's a moment in every cycle when the data shifts before the headlines catch up. We're in one right now. Most buyers I talk to this month still think we're in the 2022 market: bidding wars, no inventory, paying over asking. That hasn't been true in Oakland County for several months, and the June numbers make it official.",
      },
      {
        type: "paragraph",
        text: "Lucido Real Estate ran their analysis last week and called it a \"choice without a crash\" market. That's the right frame. The market hasn't broken. Prices aren't collapsing. But the leverage has quietly moved to buyers in a way it hasn't since 2019, and most people haven't noticed yet.",
      },
      {
        type: "h2",
        text: "Three Numbers That Changed the Picture",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Oakland Inventory", value: "+12.2%", note: "YoY active listings" },
          { label: "Days on Market", value: "+18.5%", note: "Median, YoY" },
          { label: "Median List Price", value: "−3.6%", note: "Oakland County, YoY" },
        ],
      },
      {
        type: "paragraph",
        text: "Active listings in Oakland County are up 12% year over year. The median home is sitting almost three weeks before going under contract, up nearly 20% from this time last year. And the median list price has actually come down 3.6% YoY. Each of those numbers in isolation is mild. Stacked together, they say one thing: sellers are quietly repricing.",
      },
      {
        type: "paragraph",
        text: "You won't see that on the front page. You will see it the moment you start writing offers.",
      },
      {
        type: "h2",
        text: "The Math That Just Flipped",
      },
      {
        type: "paragraph",
        text: "Here's the one nobody's pointing out. The median Oakland County home, financed with 20% down at today's rate, comes in at about $1,869 a month in principal and interest. The median Oakland County rent is around $2,050.",
      },
      {
        type: "callout",
        label: "The flip",
        text: "Owning the median home is now roughly $180/month cheaper than renting it. That math hasn't been true in our market since before 2021.",
      },
      {
        type: "paragraph",
        text: "That doesn't account for taxes and insurance, and it doesn't make a renter's life harder than it needs to be. But for anyone debating whether to keep renting or finally buy, the gap is small enough that the long-term math of owning (building equity, fixing your housing cost, deducting interest) wins decisively over a 5-year hold. That's a conversation worth having with anyone you know who's been waiting for \"the right time.\"",
      },
      {
        type: "h2",
        text: "Why This Isn't a Crash",
      },
      {
        type: "paragraph",
        text: "When the numbers move like this (inventory up, DOM up, price down), people understandably get nervous about 2008. I've been through that cycle. This isn't it. Three reasons:",
      },
      {
        type: "bullets",
        items: [
          "Inventory is rebuilding from historic lows, not from oversupply. Oakland's active listing count is still well below where it sat in 2018–2019.",
          "Mortgage rates are actually lower than this time last year. The 30-year fixed averaged 6.36% in May, down from 6.81% in May 2025. Buyers think rates are punishing them. They're not. They're better.",
          "Demand hasn't disappeared. It's just become more selective. Well-priced, well-presented homes still move in under two weeks. The homes piling up DOM are the ones priced to 2024 comps.",
        ],
      },
      {
        type: "paragraph",
        text: "This is what a healthy, functional market looks like after four years of distortion. Not a crash. A reset.",
      },
      {
        type: "h2",
        text: "If You're Buying",
      },
      {
        type: "two-col",
        left: {
          label: "What's working",
          text: "Sellers are negotiating. Inspection objections are being addressed. Closing cost concessions are back. You can take a weekend to think about a house. That wasn't true 18 months ago. The serious buyer who's pre-approved and ready to write a clean offer has the most leverage of any point in the last five years.",
        },
        right: {
          label: "What to watch",
          text: "Don't confuse this window with a buyer's market across the board. Birmingham, Northville, and Bloomfield Hills under $700k are still tight. The shift is concentrated in the $400k–$1M range and in markets where inventory rebuilt fastest. Know which submarket you're in.",
        },
      },
      {
        type: "h2",
        text: "If You're Selling",
      },
      {
        type: "paragraph",
        text: "Two things. First: your home is still worth more than it was last year. Even in Oakland, with prices down 3.6% YoY, you're well above 2022 numbers, let alone 2019. The headline isn't \"prices crashed.\" The headline is \"the line stopped going straight up.\"",
      },
      {
        type: "paragraph",
        text: "Second: pricing discipline matters more right now than it has in five years. Homes priced to last summer's comps are the ones sitting. Homes priced to today's market are selling, and several are seeing competitive offers. The difference is rarely more than 3–5% in initial list price, but it's the difference between selling in 14 days and renegotiating after 60.",
      },
      {
        type: "callout",
        label: "The seller's takeaway",
        text: "Get your home priced right on day one. The market will tell you in the first two weeks. Listening to it early is the entire game.",
      },
      {
        type: "h2",
        text: "What I'd Actually Do This Month",
      },
      {
        type: "paragraph",
        text: "If you've been on the fence about buying, this is the cleanest window we've seen since the pandemic distorted everything. Get pre-approved this week. Walk three homes before the Fourth of July. Write an offer you can sleep with. There's room to negotiate that didn't exist last summer.",
      },
      {
        type: "paragraph",
        text: "If you're selling, list with discipline. The buyers are out there and they're qualified. They're just not paying for last year's market anymore.",
      },
      {
        type: "paragraph",
        text: "The window won't stay open forever. When rates drop another quarter point (and most economists still expect that before year-end), the demand side wakes up and the leverage shifts back. The buyers who move now will look back at June 2026 as the quietest moment of the cycle.",
      },
    ],
  },

  // ─── "Foreclosures Up 26%: Why This Isn't 2008" ────────────────────────
  {
    slug: "foreclosures-up-26-percent-2026-not-2008-michigan",
    title: "Foreclosures Are Up 26%. Here's Why That Headline Doesn't Mean What You Think.",
    image: "/images/insights/spring-2026-market-update.jpg",
    imageAlt: "Suburban Southeast Michigan homes on a quiet residential street",
    excerpt:
      "National foreclosure filings just hit a six-year high and the headlines smell like 2008. Meanwhile, Michigan's own foreclosure numbers have been falling for three straight years. Both things are true. Here's how.",
    date: "2026-06-10",
    author: "Sarah",
    category: "Market Update",
    readTime: "5 min read",
    relatedSlugs: [
      "june-2026-quiet-buyer-window-oakland-county",
      "spring-2026-southeast-michigan-market-update",
      "cash-offer-home-michigan-is-it-right-for-you",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "plymouth-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The scariest housing headline of the year landed this week: U.S. foreclosure filings rose 26% year-over-year in the first quarter, to roughly 119,000, the highest level in six years, according to ATTOM's national data. If you lived through 2008 in this market, that number hits something in your chest. I understand the reaction. I also think it's the wrong one, and the Michigan data is the reason why.",
      },
      {
        type: "paragraph",
        text: "Here's the part the national coverage skips: while the percentage jump looks dramatic, the base it's jumping from is one of the lowest foreclosure environments in modern history. A 26% increase off a historic floor still leaves filings at a small fraction of where they sat during the 2009–2010 crisis, when quarterly filings ran more than double today's pace for years on end.",
      },
      {
        type: "h2",
        text: "Michigan Is Telling the Opposite Story",
      },
      {
        type: "paragraph",
        text: "And then there's our own backyard, which is quietly moving the other direction. Michigan recorded roughly 12,500 foreclosures in 2023. In 2024, the year-end total came in around 2,600. Through October of 2025, the state logged fewer than 900 filings. As of this spring, Michigan's rate sits at about one foreclosure for every 3,700 homes. Wayne County, historically the epicenter of distress in this state, has been on a multi-year decline.",
      },
      {
        type: "stat-row",
        stats: [
          { label: "Michigan 2023", value: "~12,500", note: "Total foreclosure filings" },
          { label: "Michigan 2024", value: "~2,600", note: "Year-end estimate" },
          { label: "Michigan 2025", value: "<900", note: "Filings through October" },
        ],
      },
      {
        type: "paragraph",
        text: "A national six-year high and a three-year local decline, at the same time. Both are real. The question worth asking isn't \"which headline is right?\" It's \"what makes this cycle structurally different from the last one?\"",
      },
      {
        type: "h2",
        text: "The Equity Cushion Changes Everything",
      },
      {
        type: "paragraph",
        text: "In 2008, the typical distressed homeowner in Metro Detroit was underwater. They owed more than the house was worth, so when trouble hit, there was no exit except default. That mechanical link between hardship and foreclosure is what turned a recession into a housing collapse.",
      },
      {
        type: "callout",
        label: "The structural difference",
        text: "Today's homeowner in Oakland or Macomb County is sitting on years of accumulated equity. A homeowner who hits hardship in 2026 doesn't get foreclosed on. They sell, pay off the mortgage, and walk away with a check. Distress becomes a listing, not a filing.",
      },
      {
        type: "paragraph",
        text: "That's why local inventory can rise (as it has, with Oakland County active listings up about 12% year-over-year) while foreclosures keep falling. Some of those new listings are quiet hardship sales. The owner still wins, the neighborhood comp holds, and the bank never gets involved. That is what a functioning market does with stress.",
      },
      {
        type: "h2",
        text: "What This Means If You're In the Market",
      },
      {
        type: "two-col",
        left: {
          label: "For buyers",
          text: "Don't wait for a wave of foreclosure deals. In Southeast Michigan, the math says it isn't coming. The opportunity here is ordinary inventory from sellers who need to move and are priced to today's market, not a courthouse auction. If you're hunting value, motivated conventional sellers are the real story of summer 2026.",
        },
        right: {
          label: "For sellers",
          text: "If you're facing a genuine hardship (job loss, divorce, an estate you can't carry), your equity is the asset that gives you options the last cycle never offered. Selling early and on your own terms beats waiting until the timeline isn't yours anymore. That conversation is confidential, and it costs nothing.",
        },
      },
      {
        type: "h2",
        text: "The Pattern Worth Remembering",
      },
      {
        type: "paragraph",
        text: "Every cycle produces a moment where a scary national number collides with a calm local reality, and people make decisions based on the wrong one. The 26% headline will get the clicks this month. The Michigan data, three straight years of declining filings supported by real equity, is what should actually inform whether you buy, sell, or hold here.",
      },
      {
        type: "paragraph",
        text: "Headlines describe the country. Markets are local. In this corner of Michigan, the foundation under prices is the strongest it's been in a generation. That holds even, and especially, in a week when the national news says otherwise.",
      },
    ],
  },

  // ─── "The Rate Cut Just Got Pushed to 2027" ────────────────────────────
  {
    slug: "fannie-mae-rate-forecast-cost-of-waiting-2026",
    title: "The Rate Cut You're Waiting For Just Got Pushed to 2027",
    image: "/images/insights/grants-rates-real-math.jpg",
    imageAlt: "Calculator, mortgage paperwork, and a small model house on a desk representing monthly payment math",
    excerpt:
      "Fannie Mae just revised its forecast upward. The 30-year rate is now expected to hold near 6.4% into 2027. For Oakland County buyers sitting on the sidelines, the cost of waiting just changed shape.",
    date: "2026-06-15",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "7 min read",
    relatedSlugs: [
      "michigan-homebuyer-grants-rates-how-to-afford-a-home-2026",
      "june-2026-quiet-buyer-window-oakland-county",
      "how-to-win-a-bidding-war-metro-detroit",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "royal-oak-mi",
      "rochester-hills-mi",
      "clarkston-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Almost every buyer I've talked to this spring has some version of the same plan: wait for rates to come down, then buy. It's a reasonable instinct. It's also a plan that just got harder to justify, because the institution most people are quietly counting on to deliver that rate cut just told us it isn't coming on schedule.",
      },
      {
        type: "paragraph",
        text: "Last week Fannie Mae revised its mortgage rate forecast. Not down, the direction everyone's hoping for. Up. The 30-year fixed averaged 6.52% in the week ending June 12, and Fannie Mae now expects it to hold near 6.4% through the rest of this year and into the first quarter of 2027. That's a step back from the company's own May forecast, which had rates settling at 6.3% across 2026. Small number, big signal.",
      },
      {
        type: "h2",
        text: "What Fannie Mae Actually Said",
      },
      {
        type: "stat-row",
        stats: [
          { label: "30-Year Fixed", value: "6.52%", note: "Week ending June 12, 2026" },
          { label: "Fannie Mae Outlook", value: "~6.4%", note: "Held into Q1 2027, revised up" },
          { label: "Oakland Median", value: "$352K", note: "Up 3.5% year-over-year" },
        ],
      },
      {
        type: "paragraph",
        text: "Read past the decimal points and the message is simple. The people who model this for a living no longer see a meaningful rate drop in the next twelve months. Their reasoning is inflation that hasn't fully cooled and an economy that keeps adding jobs, both of which keep upward pressure on rates. You can disagree with the forecast. Forecasts miss. But you should at least stop building your purchase decision around a cut that the forecasters themselves just walked back.",
      },
      {
        type: "h2",
        text: "The Cost of Waiting Changed Shape",
      },
      {
        type: "paragraph",
        text: "For four years the cost of waiting was the rate. Buy now or pay a higher rate later. Now flip it. If rates are going to sit roughly where they are, the real cost of waiting isn't your interest rate anymore. It's the price. Run it on the median Oakland County home. At $352,000 with 20% down, you're financing about $281,600. At 6.52%, that's roughly $1,785 a month in principal and interest. Now wait a year.",
      },
      {
        type: "callout",
        label: "The math that flipped",
        text: "Even the most conservative metro Detroit appreciation forecasts I've seen this year, in the 3% to 5% range, add roughly $10,000 to $17,000 to the median Oakland home over twelve months. For a rate cut to offset just a modest 4% bump in price, rates would need to fall close to half a point. Fannie Mae just said they're moving the other way.",
      },
      {
        type: "paragraph",
        text: "And the price isn't the whole bill. A higher purchase price means a larger down payment in cash up front and a larger loan balance underneath whatever rate you eventually get. The waiting buyer is often chasing a payment that keeps getting further away, not closer. Forecasts for our market this year run from a cautious 3% to 5% to as high as 9.5% from the more bullish shops. I don't put much weight on the top of that range. I put a lot of weight on the fact that even the bottom of it costs a waiting buyer real money.",
      },
      {
        type: "bullets",
        items: [
          "A lower rate on a higher price is frequently a wash, and sometimes a higher payment than buying today.",
          "Every month you rent is a month the owner builds equity and you don't. In most of our service area, owning the median home now runs close to or below the cost of renting it.",
          "You can refinance a rate. You cannot refinance the price you paid. Buy the house at today's price, and refinance the rate if and when it ever drops.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "The wait-and-see case",
          text: "Rates feel high and the headlines say a cut is coming, so it seems smart to hold cash and pounce later. The flaw: you're betting on a rate move the forecasters just abandoned, while the price clock keeps running against you. If rates stay flat and prices rise even modestly, the math quietly works against the person standing still.",
        },
        right: {
          label: "The buy-now case",
          text: "Lock today's price, start building equity this month, and treat the rate as the one variable you can fix later through a refinance. Inventory in Oakland County is the healthiest it's been in years, so you have room to negotiate and time to choose. That combination of selection and seller flexibility doesn't usually survive a rate drop.",
        },
      },
      {
        type: "h2",
        text: "Why I'm Not Telling You Rates Will Rise",
      },
      {
        type: "paragraph",
        text: "I've watched enough cycles to know that nobody, including Fannie Mae, reliably calls the direction of rates a year out. They could fall. They could climb. The point isn't to predict them. The point is to stop letting an unpredictable variable run your timeline. Build a decision that works whether rates sit at 6.4% or drift lower, and you've taken the guesswork out of the part you can't control.",
      },
      {
        type: "h2",
        text: "What I'd Actually Do",
      },
      {
        type: "paragraph",
        text: "If you can comfortably carry the payment at today's rate and you plan to stay put for five years or more, the case for waiting got weaker last week, not stronger. Get pre-approved, look hard at what's actually on the market right now while inventory is generous, and buy the right house at a price you can defend. If rates fall in 2027 the way some hope, you refinance and your payment drops on a home you already own. If they don't, you still own the home, and the buyers who waited are paying more for it. Either way, you're not the one standing on the sidelines watching the price clock run.",
      },
    ],
  },
  {
    slug: "oakland-county-inventory-divergence-june-2026",
    title: "National Inventory Stalled This Month. Oakland County's Didn't.",
    image: "/images/insights/may-2026-market-pulse.jpg",
    imageAlt: "Aerial view of a Southeast Michigan suburban neighborhood with homes and tree-lined streets",
    excerpt:
      "The national headline this week is that inventory growth has flatlined. That is not the story playing out across metro Detroit, where listings are running well ahead of last year. The gap matters more than the average.",
    date: "2026-06-29",
    author: "Sarah",
    category: "Market Update",
    readTime: "7 min read",
    relatedSlugs: [
      "june-2026-quiet-buyer-window-oakland-county",
      "sorting-by-preparation-may-2026",
      "fannie-mae-rate-forecast-cost-of-waiting-2026",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "royal-oak-mi",
      "rochester-hills-mi",
      "birmingham-mi",
      "clarkston-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The housing story making the rounds this week is that inventory has run out of momentum. After two years of buyers being told that more homes were finally on the way, the national supply line has gone nearly flat. Active listings are up about 1.8% from a year ago, and in three of the last four weeks the year-over-year change actually went negative. One recent week posted growth of a quarter of one percent. For practical purposes, the national inventory recovery paused this month.",
      },
      {
        type: "paragraph",
        text: "Here is the part the national read misses. A countrywide average blends Phoenix and Tampa and Boise together with Detroit, and those markets are not moving in the same direction. When I look at our own backyard, the supply picture is not flat at all. Active listings across metro Detroit are running roughly 15% ahead of where they sat a year ago. That is not a rounding error against a 1.8% national figure. It is a different market behaving differently, and if you only read the headline you would manage your buying or selling decision off the wrong number.",
      },
      {
        type: "h2",
        text: "The National Number Everyone Is Quoting",
      },
      {
        type: "stat-row",
        stats: [
          { label: "30-Year Fixed", value: "6.49%", note: "Late June 2026, Freddie Mac" },
          { label: "U.S. Active Listings", value: "+1.8%", note: "Year-over-year, growth nearly stalled" },
          { label: "Metro Detroit Listings", value: "~+15%", note: "Year-over-year, the outlier" },
        ],
      },
      {
        type: "paragraph",
        text: "Rates are doing their part to keep the national picture stuck. The 30-year fixed sat at 6.49% in late June, and the cut a lot of people were penciling in for this year has quietly come off the table as inflation runs near the low fours. When rates hold in the mid sixes, owners who locked a 3% loan during the pandemic have little reason to list, and that lock-in effect is the single biggest reason national supply keeps stalling. The interesting question is why our market is shaking loose homes anyway.",
      },
      {
        type: "h2",
        text: "Why Southeast Michigan Is Running the Other Way",
      },
      {
        type: "paragraph",
        text: "Part of it is price. When a market never ran up to bubble territory, the lock-in effect bites less hard, because the gap between an old payment and a new one is smaller here than it is in a market where the median doubled. Part of it is who is selling. Estates, relocations, downsizers, and owners who simply outgrew or outlived a house do not wait for a rate cut to move on with life. Those listings come to market on their own clock, and there are more of them this year. The result is real selection returning to Oakland County at the same time the national story says the opposite.",
      },
      {
        type: "callout",
        label: "The read underneath the average",
        text: "Suburban Oakland County has held steady appreciation through all of this, with stronger pockets like Troy and Novi running near 8.5% over the past year. So this is not distressed supply or a market cracking. It is healthy turnover plus more choices, which is the combination buyers have been asking for and sellers need to take seriously.",
      },
      {
        type: "h2",
        text: "What More Supply Actually Means for You",
      },
      {
        type: "two-col",
        left: {
          label: "If you're buying",
          text: "More active listings means leverage you did not have a year ago. You can see five homes that fit instead of one, take a weekend to decide, and write an offer with an inspection contingency without losing the house to a frenzy. That room to negotiate exists right now. It does not usually survive the day rates drop and the sidelined buyers come flooding back in at once.",
        },
        right: {
          label: "If you're selling",
          text: "You are no longer the only house on the block, and the days of naming a price and waiting are over. Your competition just grew while the national headline tells buyers to expect scarcity. Price to the recent comps, not to what your neighbor got in 2022, and prepare the home properly. The well-priced, move-in-ready listings still sell quickly. The overpriced ones sit and then chase the market down.",
        },
      },
      {
        type: "bullets",
        items: [
          "National averages hide local reality. A flat U.S. inventory number can sit on top of a metro Detroit market that grew supply by double digits.",
          "More listings does not mean falling prices here. Appreciation has held while choices expanded, which is the rare window where both sides get something.",
          "Rates near 6.49% are not a reason to stall. The buyers waiting for a cut are competing with you for the same homes the moment one arrives.",
          "Watch your own corridor, not the national feed. Inventory in Birmingham looks nothing like inventory in Clarkston, and the right read is the one for your price band and town.",
        ],
      },
      {
        type: "h2",
        text: "What I'd Actually Do",
      },
      {
        type: "paragraph",
        text: "Stop letting a national average set your expectations for a local decision. If you are buying, this is the most genuine selection metro Detroit has offered in a few years, and you should use it before the next rate move erases it. Pull the listings in your actual towns and price range, get pre-approved so you can act, and let the extra supply work in your favor on price and terms. If you are selling, recognize that more competition means the lazy strategy of overpricing and waiting will cost you weeks and dollars. The market is balanced and active, not scarce, whatever the headline says. Read the number that describes your street, and build the decision around that.",
      },
    ],
  },
  {
    slug: "oakland-county-jobs-signal-housing-july-2026",
    title:
      "Everyone Is Watching Mortgage Rates. Oakland County's Real Signal Is on a Factory Floor.",
    excerpt:
      "The number that actually predicts where Oakland County home values are headed did not show up in a rate table this month. It showed up in an industrial real estate report, and almost no one buying a house read it.",
    date: "2026-07-06",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/spring-2026-market-update.jpg",
    imageAlt:
      "Oakland County housing market driven by employment and capital investment rather than mortgage rate headlines",
    relatedSlugs: [
      "oakland-county-inventory-divergence-june-2026",
      "june-2026-southeast-michigan-market-update",
      "why-birmingham-keeps-appreciating",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "rochester-hills-mi",
      "clarkston-mi",
      "royal-oak-mi",
      "bloomfield-hills-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The housing conversation this summer has one channel, and it is stuck on mortgage rates. The 30-year fixed slipped to 6.43 percent in early July, a seven-week low by Freddie Mac's reading, and nearly every buyer I talk to wants to know whether that number is finally about to break lower. It is a fair question. It is also the wrong one to build an Oakland County decision around.",
      },
      {
        type: "paragraph",
        text: "The signal that actually tells you where local values are headed did not show up in a rate table this month. It showed up in an industrial real estate report. And almost no one buying a house in Oakland County read it.",
      },
      {
        type: "h2",
        text: "The Number Everyone Missed",
      },
      {
        type: "paragraph",
        text: "A first-quarter Detroit industrial market report put the Southeastern Oakland County submarket at the top of the entire metro, with roughly 1.15 million square feet of positive absorption in a single quarter. Metro-wide industrial vacancy fell to 4.4 percent as that space filled. The report tied a meaningful share of the submarket's demand to General Motors retooling its Orion Assembly plant. Translated out of commercial-broker language: companies are committing capital and floor space in this specific corner of the county, and one of the region's largest employers is anchoring it.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "SE Oakland Absorption",
            value: "1.15M sq ft",
            note: "Top industrial submarket in metro Detroit, Q1 2026",
          },
          {
            label: "Metro Industrial Vacancy",
            value: "4.4%",
            note: "Declining as capital commits to space",
          },
          {
            label: "Oakland County Median",
            value: "$382,000",
            note: "Up 2.4% year over year, Redfin trailing read",
          },
        ],
      },
      {
        type: "h2",
        text: "Why a Factory Floor Predicts a Home Value",
      },
      {
        type: "paragraph",
        text: "Housing markets are lagging indicators of employment. Payroll comes first, then household formation, then the offer on a three-bedroom within a reasonable commute. When a major employer recommits to a site, it is not a one-year event. Retooling a plant is a multi-year bet that pulls suppliers, contractors, and salaried staff into the surrounding towns, and those people rent before they buy and buy before they trade up. I have watched that sequence play out through more than one cycle. The capital shows up quietly, in a report almost nobody outside commercial real estate opens, twelve to thirty-six months before it shows up in residential comparable sales. None of this argues for chasing a boom. Oakland County's median sat near $382,000 this spring, up a measured 2.4 percent year over year on Redfin's trailing read. That is healthy, sustainable appreciation, not a spike, and the industrial story does not change that grade. What it changes is your confidence about direction. A county absorbing jobs and capital is not one where you should expect prices to soften.",
      },
      {
        type: "two-col",
        left: {
          label: "If you are buying",
          text: "Do not wait for a rate cut to validate a market that its own job base is already validating. Rates near 6.4 percent paired with a firm local economy is a workable combination. Get pre-approved, focus on the towns inside the commute radius of where the capital is landing, and buy on fundamentals rather than headlines.",
        },
        right: {
          label: "If you are selling",
          text: "The economic backdrop supports your price. It does not excuse a lazy one. Buyers financing in the mid-6s are still selective. Price to current comparable sales, present the home well from day one, and let the strong local employment story do the rest. Leverage is not a license to overreach.",
        },
      },
      {
        type: "h2",
        text: "What I'd Read Instead of the Rate Headlines",
      },
      {
        type: "bullets",
        items: [
          "Whether the Orion Assembly commitment holds its timeline. A multi-year retool is what sustains the housing demand, not the announcement itself.",
          "Metro sales volume, which ran roughly 18.5 percent ahead of last year in the first quarter. That tells you buyers are actually transacting, not just browsing.",
          "The gap between the towns closest to the job growth and the county median. That gap is usually where the next leg of appreciation concentrates.",
        ],
      },
      {
        type: "paragraph",
        text: "The rate story will keep dominating the headlines, and it does matter. But rates are a national number that moves for reasons no one in Oakland County controls. Capital committing to a plant in your own county is a local number, and it is the one that has quietly predicted the direction of these neighborhoods for as long as I have worked in them. Read that number, and the rest of the noise gets easier to tune out.",
      },
      {
        type: "callout",
        label: "Unconditional Release Guarantee",
        text: "Sarah Patrick, Principal Broker. The Patrick Group at Oak & Stone Real Estate. 248.755.3545. Every representation we take on is backed by our Unconditional Release Guarantee. If we are not meeting your expectations, you are free to walk away.",
      },
    ],
  },
  {
    slug: "national-buyers-market-vs-oakland-county-reality-july-2026",
    title:
      "The Headlines Say Buyer's Market. Oakland County Homes Still Sell in 15 Days.",
    excerpt:
      "National prices hit a record high and the press is declaring a buyer's market. In Oakland County, homes still sell in about 15 days. Here is why the national story does not map onto Southeast Michigan.",
    date: "2026-07-13",
    author: "Sarah",
    category: "Market Update",
    readTime: "5 min read",
    image: "/images/insights/may-2026-market-pulse.jpg",
    imageAlt:
      "A residential street of homes in Southeast Michigan reflecting current local market conditions",
    relatedSlugs: [
      "june-2026-southeast-michigan-market-update",
      "oakland-county-inventory-divergence-june-2026",
      "fannie-mae-rate-forecast-cost-of-waiting-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "royal-oak-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "If you have read a housing headline in the last week, you already know the national story. The National Association of Realtors reported that the median price of an existing home hit an all-time high of $440,600 in June, even as sales slipped 2.4 percent from May to an annual pace of 4.09 million. That combination, record prices paired with cooling sales, has the national press confidently calling the start of a buyer's market. It makes for a clean headline. It also does not describe what is happening in Oakland County.",
      },
      {
        type: "paragraph",
        text: "Here is the number that got lost in the national coverage. Redfin's data shows homes across Oakland County are still selling in roughly 15 days, at a median price near $382,000, up about 2.4 percent year over year. Fifteen days is not a buyer's market. It is a market where correctly priced homes still move fast, and where the leverage buyers keep hearing about on cable news has not actually shown up at the curb in Birmingham, Troy, or Royal Oak.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "National median price",
            value: "$440,600",
            note: "All-time high in June, per the National Association of Realtors",
          },
          {
            label: "Oakland County days on market",
            value: "~15 days",
            note: "Redfin, three months ending May 2026",
          },
          {
            label: "30-year fixed rate",
            value: "6.43%",
            note: "Dipped to a two-month low over the July 4th weekend, per Freddie Mac",
          },
        ],
      },
      {
        type: "h2",
        text: "Two Housing Markets, One Set of Headlines",
      },
      {
        type: "paragraph",
        text: "National real estate coverage averages the entire country into a single number. That average is useful for economists and close to useless for someone deciding whether to list a house in Bloomfield Hills this month. The national figure blends soft Sun Belt markets that overbuilt during the pandemic with tight, supply-constrained metros like ours. When you hear that inventory is climbing and buyers are gaining power, that is largely a story about Texas, Florida, and Arizona. In Southeast Michigan, active listings remain thin, and the homes that are priced to the current data still draw competition.",
      },
      {
        type: "callout",
        label: "The Data Point Everyone Missed",
        text: "A market clearing in 15 days is not handing buyers the keys to negotiate. If you are waiting on the sidelines for Oakland County to flip into the buyer's market the national headlines describe, understand that our inventory shortage is structural, not seasonal. That wait could be a long one.",
      },
      {
        type: "h2",
        text: "What a Slowing National Market Actually Means Here",
      },
      {
        type: "paragraph",
        text: "None of this means rates and buyer fatigue are irrelevant locally. They are not. Sales volume is softer than the frenzy of a few years ago, and even here buyers are more price-sensitive and slower to commit than they were at the peak. Freddie Mac put the 30-year fixed near 6.5 percent for the week ending July 9, though it briefly touched 6.43 percent over the holiday weekend, its lowest in two months. Those rates cost real money on a monthly payment. The point is not that demand is limitless. It is that the correction the national story implies has not reached our price tiers, and both buyers and sellers need to plan for the market in front of them, not the one on the news.",
      },
      {
        type: "two-col",
        left: {
          label: "If you are buying",
          text: "Do not expect the discounts the national buyer's-market narrative promises. In the boutique cities, a correctly priced home can still see multiple offers. Come in pre-approved, know your ceiling, and be ready to move in days, not weeks. The buyers winning right now are prepared, not passive.",
        },
        right: {
          label: "If you are selling",
          text: "You still hold leverage, but it is conditional. Buyers are more discerning and less forgiving of overpricing than they were at the peak. Homes priced to the current data and shown well still move quickly. Homes priced to last year's optimism sit, and a stale listing invites the very discount you were trying to avoid.",
        },
      },
      {
        type: "h2",
        text: "How to Read This If You Are Making a Move",
      },
      {
        type: "bullets",
        items: [
          "Ignore the national median. A record $440,600 U.S. price tells you nothing about what your street in Troy or Rochester Hills will bear. Local comparable sales do.",
          "Watch days on market, not headlines. Roughly 15 days countywide means well-priced homes are still moving. That is your real read on who holds leverage.",
          "Respect the rate math. Mid-6 percent rates are the reality for the foreseeable future. Buyers who structure their offer and budget around today's rate, rather than waiting for a cut that may never come, are the ones closing deals.",
          "Price to the data, not to a neighbor's 2022 sale. The peak is no longer the benchmark. The last 60 days of comparable sales are.",
        ],
      },
      {
        type: "paragraph",
        text: "The national story and the Southeast Michigan story are two different things right now, and treating one as the other is how buyers overpay and sellers leave money on the table. If you want a read grounded in your specific city and price band rather than a cable-news average, request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "rate-spike-2026-high-oakland-county-sellers",
    title:
      "Rates Just Hit a 2026 High. The Pressure Landed on Sellers, Not Buyers.",
    excerpt:
      "Rates just hit a 2026 high, and the national read says buyers will freeze. In Oakland County the numbers say otherwise. The pressure is shifting to sellers, and pricing discipline now matters more than it has all year.",
    date: "2026-07-27",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    image: "/images/insights/best-time-to-sell.jpg",
    imageAlt:
      "A for sale sign in front of a Southeast Michigan home with a sold rider ready to attach",
    relatedSlugs: [
      "best-time-to-sell-a-house-southeast-michigan",
      "how-to-avoid-home-contract-collapse",
      "cost-to-sell-a-house-michigan",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "bloomfield-hills-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Mortgage rates just did the thing every seller dreads. Freddie Mac's weekly survey put the 30-year fixed at 6.58 percent for the week ending July 23, the highest reading since August of last year. Renewed tension in the Middle East pushed oil and inflation expectations up, and rates followed. The national headline wrote itself: buyers are about to freeze. If you are getting ready to sell a home in Oakland County, that headline is not your story.",
      },
      {
        type: "paragraph",
        text: "Here is what the local numbers say instead. Oakland County's median single-family price hit $395,000 in June, up 3.9 percent from $380,000 a year earlier, according to Realcomp data. Homes are still going under contract in roughly 15 days on average, and about three of every ten homes listed in June went pending within the same month. Even nationally, purchase applications rose 6 percent the same week rates climbed, the Mortgage Bankers Association reported. Demand did not disappear. It got more selective.",
      },
      {
        type: "h2",
        text: "The rate move is real. The demand is too.",
      },
      {
        type: "paragraph",
        text: "Both things are true at once, and that is the part the national coverage keeps flattening. A rate at 6.58 percent is not 2021, and any seller pricing off memories of the pandemic frenzy is in for a hard summer. But a rate at 6.58 percent has not emptied out the buyer pool in Southeast Michigan either. The people shopping right now are qualified, motivated, and paying close attention to what their monthly payment actually buys. That combination rewards sellers who read the market accurately and punishes the ones who do not.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Oakland County median",
            value: "$395,000",
            note: "Up 3.9% from a year ago (Realcomp, June)",
          },
          {
            label: "Active listings",
            value: "+15.2%",
            note: "Oakland County inventory vs. a year ago",
          },
          {
            label: "Time to contract",
            value: "~15 days",
            note: "County average; Royal Oak closer to 9",
          },
        ],
      },
      {
        type: "h2",
        text: "Why the pressure lands on sellers now",
      },
      {
        type: "paragraph",
        text: "When rates rise and inventory is thin, sellers hold the leverage because buyers have nowhere else to go. That is not this market. Oakland County active listings are up more than 15 percent from a year ago, and national inventory has held above 1.1 million for five straight weeks, a level not seen since 2019. So the higher rate is not landing on a scarce market. It is landing on the widest set of choices buyers have had in years. When a buyer's payment gets more expensive and the number of options in front of them grows at the same time, the seller who overprices is the one who gets skipped.",
      },
      {
        type: "callout",
        label: "The payment math moved",
        text: "At 6.58 percent, the principal and interest on a $395,000 home runs well over a hundred dollars a month more than it did at last year's lower rates. Buyers feel that at every showing. A listing priced to last spring's comps now sits above where a rate-conscious buyer can actually go, and it shows up as days on market, not offers.",
      },
      {
        type: "h2",
        text: "What this changes about how you list",
      },
      {
        type: "two-col",
        left: {
          label: "Priced to the moment",
          text: "Comps from the last 60 days, adjusted for condition, with a number a rate-conscious buyer can reach. These are the homes going pending in two weeks. Correct pricing plus real prep is doing the heavy lifting right now, not hope.",
        },
        right: {
          label: "Priced to last spring",
          text: "A number pulled from what a neighbor got in a hotter month, or from what you need to net rather than what the home is worth today. With 15 percent more competition on the market, this listing sits, ages, and eventually cuts anyway, usually to less than a sharp price would have brought.",
        },
      },
      {
        type: "bullets",
        items: [
          "Price against the last 60 days of closed sales, not last spring's peak. The market you list into is the one that matters.",
          "Get the prep done before you go live. Paint, declutter, and the obvious repairs pay for themselves when buyers have real choices.",
          "Treat your first two weeks as your best two weeks. The freshest listings draw the most attention, and a stale one is harder to reset than to price right the first time.",
          "Vet the offer, not just the number. With foreclosures up more than 20 percent nationally in the first half of the year, buyer financing is worth scrutinizing before you sign.",
        ],
      },
      {
        type: "paragraph",
        text: "None of this is a reason to sit out. Prices in Oakland County are still higher than a year ago, and well-prepared homes are still moving quickly. Rates rise and fall over every cycle, and waiting for a perfect one usually costs more than it saves. The sellers who do well in a market like this are not the ones who caught the top. They are the ones who priced honestly, prepped seriously, and let a market full of qualified buyers do the rest. If you want a read grounded in your specific city and price band, request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "oakland-county-days-on-market-negotiating-leverage-august-2026",
    title: "The Rate Grabbed the Headline. In Oakland County, Watch the 36.",
    excerpt:
      "The 30-year fixed just hit a one-year high of 6.66 percent, and it made every headline. But the number that actually moves your deal in Oakland County right now is 36. Here is why.",
    date: "2026-08-03",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/sorting-by-preparation.jpg",
    imageAlt:
      "A for-sale sign in front of an Oakland County home with a calendar overlay marking days on market",
    relatedSlugs: [
      "rate-spike-2026-high-oakland-county-sellers",
      "national-buyers-market-vs-oakland-county-reality-july-2026",
      "sorting-by-preparation-may-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "royal-oak-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The number moving markets this week is 6.66 percent. That is where the 30-year fixed mortgage landed in Freddie Mac's latest weekly survey, a fourth straight increase and the highest reading in a year. It made every national headline, and it earned the attention. But if you are buying or selling in Oakland County right now, it is not the number I would circle. I would circle 36.",
      },
      {
        type: "paragraph",
        text: "Thirty-six is the average number of days a home in Oakland County now takes to sell, according to recent Realcomp figures. A year ago that number was 27. Nine extra days does not sound dramatic. In practice, it is the quietest shift in local leverage we have seen in a while, and almost no one is talking about it because the rate headline is louder.",
      },
      {
        type: "h2",
        text: "Price Is Not Falling. Time Is Stretching.",
      },
      {
        type: "paragraph",
        text: "Here is what the national coverage gets wrong when it reaches Southeast Michigan. Higher rates and rising inventory are supposed to add up to price cuts. That is not what the data shows here. The tri-county median sits near $310,000, up roughly 5.4 percent year over year, and Oakland County still leads the region with a median around $395,000. Prices are not breaking. What is changing is how long sellers wait to get their number.",
      },
      {
        type: "paragraph",
        text: "That distinction matters because it tells you where your leverage actually lives. Buyers waiting for Oakland prices to crash are waiting for something the fundamentals do not support. Demand is real, boutique inventory is still thin, and appreciation is running near 2 to 4 percent this year, a cooldown from about 5 percent in 2025 but still positive. The opportunity is not a lower sticker price. It is a longer clock, and a longer clock buys you terms.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "30-Year Fixed",
            value: "6.66%",
            note: "Fourth straight weekly rise, a one-year high (Freddie Mac)",
          },
          {
            label: "Oakland Days on Market",
            value: "36",
            note: "Up from 27 a year ago (Realcomp)",
          },
          {
            label: "Oakland Median Price",
            value: "~$395K",
            note: "Still leads Southeast Michigan, up year over year",
          },
        ],
      },
      {
        type: "h2",
        text: "What the Longer Clock Actually Buys You",
      },
      {
        type: "two-col",
        left: {
          label: "If You're Buying",
          text: "A home that has sat past 30 days is a home whose seller has recalibrated. That is your window to negotiate a rate buydown, closing-cost credits, or repair concessions, the things that lower your real monthly cost far more than waiting for a price drop that is not coming. Write a clean offer, but do not overpay out of fear.",
        },
        right: {
          label: "If You're Selling",
          text: "The market that let you name a price and pick from five weekend offers is gone for now. Pricing to the last 30 days of comps, not last spring's peak, is what keeps you off that 36-day average. Homes priced right and prepped well are still moving quickly. The ones chasing the market down are the ones dragging that number up.",
        },
      },
      {
        type: "paragraph",
        text: "None of this is a crash signal. It is a normalization. We are drifting back toward a market that rewards preparation over urgency, and that is healthier than the frenzy buyers and sellers both survived over the past few years. National data backs the shift: pending sales slipped about 1.7 percent week over week to their lowest level in three months, and purchase applications fell 4 percent. Activity is cooling, but the floor under Oakland prices is holding.",
      },
      {
        type: "bullets",
        items: [
          "Buyers: get fully underwritten, not just pre-qualified, so a motivated seller takes your offer seriously even at 6.66 percent.",
          "Buyers: target listings past 30 days on market and lead with terms, a rate buydown or credits, before you push on price.",
          "Sellers: price to the last 30 days of closed comps in your specific city, not the spring peak.",
          "Sellers: invest in prep and presentation up front. The homes selling in under two weeks are almost always the ones that showed well on day one.",
        ],
      },
      {
        type: "callout",
        label: "The Bottom Line",
        text: "The 6.66 percent rate is real and it stings, but it is a national story. The local story is that time, not price, has become the negotiating lever in Oakland County. Buyers who understand that stop waiting for a discount that is not coming and start negotiating the one that is.",
      },
      {
        type: "paragraph",
        text: "Thinking about a move before rates and inventory shift again? Let us look at the numbers for your specific city and price band. Request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "oakland-county-permits-down-inventory-window-august-2026",
    title:
      "Inventory Is Up. New Construction Is Down 38 Percent. Only One of Those Lasts.",
    excerpt:
      "Sales jumped 7 percent in July and inventory keeps improving, so the buyer's window looks like the new normal. But Detroit-area permits are down 38 percent. The supply everyone is celebrating is borrowed, not built.",
    date: "2026-08-14",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/new-construction-vs-resale.jpg",
    imageAlt:
      "A stalled new-home construction site in Southeast Michigan with framing paused against rising resale inventory",
    relatedSlugs: [
      "oakland-county-inventory-divergence-june-2026",
      "national-buyers-market-vs-oakland-county-reality-july-2026",
      "june-2026-quiet-buyer-window-oakland-county",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "northville-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Here is the number everyone is repeating this month. Home sales rose 7 percent in July, the strongest annual gain of 2026, according to Zillow's July Market Report. Pair that with for-sale inventory that keeps climbing off its 2021 lows, and the story writes itself. The buyer finally has room to breathe, and Southeast Michigan has settled into a calmer, better-supplied market. That read is half right, and the half it misses is the one that decides where prices go next.",
      },
      {
        type: "paragraph",
        text: "There are two kinds of inventory, and the market treats them as if they were the same thing. They are not.",
      },
      {
        type: "h2",
        text: "Borrowed Supply Versus Built Supply",
      },
      {
        type: "paragraph",
        text: "The inventory improving right now is mostly borrowed. It is existing owners who finally decided to list, homes changing hands inside a fixed pool of houses. That kind of supply expands and contracts with rates and sentiment, and it can reverse in a single quarter. Built supply is different. It is new homes added to the total stock, and it is the only thing that permanently loosens a tight market. On that measure Southeast Michigan is heading the wrong way. New residential construction permits filed in Detroit are down roughly 38 percent year over year through mid-July, and Michigan's own statewide housing plan through MSHDA puts the shortage in the tens of thousands of homes a year. We are not building our way out of anything. We are trading the same houses back and forth.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "July home sales, year over year",
            value: "+7%",
            note: "Zillow's July Market Report, the strongest annual gain of 2026",
          },
          {
            label: "Detroit new residential permits, year to date",
            value: "-38%",
            note: "City permit filings versus the same period last year",
          },
          {
            label: "Newly pending listings, year over year",
            value: "+0.3%",
            note: "The sales pipeline is flattening even as closings rise",
          },
        ],
      },
      {
        type: "h2",
        text: "The Pipeline Is Already Flattening",
      },
      {
        type: "paragraph",
        text: "Watch the leading indicator, not the headline. That 7 percent sales gain reflects contracts signed weeks earlier, when the 30-year fixed was still in the low 6s. Since then rates have climbed to roughly 6.74 percent as of mid-August, the highest in more than a year, and newly pending listings are up just 0.3 percent from last year. Zillow flagged that the pipeline of future sales is running dry. So the closings look strong while the fuel behind them thins out. Layer the permit slowdown on top of that, and today's selection starts to look like a window rather than a floor.",
      },
      {
        type: "callout",
        label: "The Point Most Buyers Miss",
        text: "Rising inventory feels like a permanent shift toward the buyer. In a region that is chronically underbuilding, it is closer to a temporary thaw. When rates ease and the rate-locked owners stop feeling pressure to list, the borrowed supply dries up. The underbuilt stock is still underbuilt.",
      },
      {
        type: "h2",
        text: "How to Play a Market That Is Looser Than It Will Stay",
      },
      {
        type: "two-col",
        left: {
          label: "If you are buying",
          text: "This is real leverage, and it has a clock on it. You have more homes to choose from and more room to negotiate on price, repairs, and terms than you did a year ago in most Oakland County price bands. Use it now rather than waiting for a rate cut that also brings the competition back. Buyers who hold out for the perfect rate usually pay for it later in a thinner selection and a stronger field.",
        },
        right: {
          label: "If you are selling",
          text: "Do not read the extra listings as a reason to panic or to chase the market down. Read them as competition you have to beat on preparation and price. Well-prepared homes priced to current comps are still moving in Oakland County's stronger towns. The structural shortage supports your value over time. Sloppy pricing still gets punished in the moment.",
        },
      },
      {
        type: "bullets",
        items: [
          "Judge the market by your own city and price band, not a national sales headline.",
          "Separate borrowed supply (owners listing) from built supply (new construction) when you hear that inventory is up.",
          "If you are buying, treat the current selection and negotiating room as a window a rate cut can close.",
          "If you are selling, compete on preparation and honest pricing, not on hope that scarcity carries a weak listing.",
          "Watch permits and pending listings, not just closings, if you want to see the next move before it reaches prices.",
        ],
      },
      {
        type: "paragraph",
        text: "The national feed will keep telling you inventory is up and the pressure is off. In a region that is not building enough homes to meet its own demand, that comfort has a shelf life. If you want a read grounded in your specific city and price band rather than a countrywide average, request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "oakland-county-sales-down-prices-up-august-2026",
    title: "Sales Fell in Oakland County. The Median Still Cleared $400,000.",
    excerpt:
      "July closings in Oakland County came in 2.3 percent below last year, yet the median hit $401,750 and homes sold faster than anywhere else in the region. That combination is not a cooling market.",
    date: "2026-08-17",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/sorting-by-preparation.jpg",
    imageAlt:
      "Oakland County homes sorted by preparation as July sales volume fell and median prices rose",
    relatedSlugs: [
      "oakland-county-days-on-market-negotiating-leverage-august-2026",
      "sorting-by-preparation-may-2026",
      "best-time-to-sell-a-house-southeast-michigan",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "northville-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Metro Detroit closed 4,578 home sales in July, down from 4,654 a year earlier, according to Realcomp data reported in early August. That is a 1.6 percent decline, and it is the kind of number that gets read as a market running out of air. Oakland County looked worse than anyone on that measure: 1,628 closings against 1,667 last July, a 2.3 percent drop, the steepest of the five counties in the report.",
      },
      {
        type: "paragraph",
        text: "The same month, Oakland County's median sale price came in at $401,750, up 4.4 percent from $385,000 a year ago. Regionwide the median reached $348,625, a high for 2026. Fewer homes changed hands. The ones that did went for more money. Anyone telling you that is a cooling market is reading one column of the report.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Oakland County closings",
            value: "-2.3%",
            note: "1,628 in July 2026 vs 1,667 in July 2025",
          },
          {
            label: "Oakland County median",
            value: "$401,750",
            note: "up 4.4 percent year over year",
          },
          {
            label: "Days on market",
            value: "22",
            note: "fastest of the five counties Realcomp tracks",
          },
        ],
      },
      {
        type: "h2",
        text: "Volume and Price Answer Different Questions",
      },
      {
        type: "paragraph",
        text: "Sales volume tells you how many buyers cleared the financing hurdle. Price tells you what happened to the ones who did. Those two numbers move independently, and in a high rate environment they routinely move against each other. The 30-year climbed for six straight weeks this summer before easing slightly in mid August. Every step of that climb pushed a marginal buyer below the qualification line. That is your volume decline, and it is a lending story rather than a demand story.",
      },
      {
        type: "paragraph",
        text: "What remains after the marginal buyer exits is a smaller pool with more capacity, and that pool still faces the supply constraint Southeast Michigan has not solved. Oakland County homes sold in 22 days last month, the fastest pace of the five counties, while the regional average slipped to 25 days from 21 a year ago. Oakland got quicker while the region got slower. Fewer buyers, moving faster, paying more.",
      },
      {
        type: "h2",
        text: "The Livingston Tell",
      },
      {
        type: "paragraph",
        text: "One county posted a sales increase in July. Livingston rose 3.2 percent to 287 closings, with its median up 0.6 percent to $425,000, essentially flat. Compare that to Macomb, where the median jumped 5.5 percent to $295,500 on 1.4 percent fewer sales. Those two counties describe the same squeezed buyer from opposite ends. When payments tighten, some buyers push further out to hold their square footage at a price ceiling, and others trade down in geography to protect the payment. Livingston caught the first group. Macomb's price jump caught the second bidding on a thin supply of entry inventory.",
      },
      {
        type: "callout",
        label: "What the Headline Misses",
        text: "A 2.3 percent sales decline in Oakland County and a median above $400,000 in the same month are not in conflict. Volume measures how many buyers could qualify. Price measures what the qualified ones paid for a short supply of prepared homes. Only one of those sits inside a seller's control.",
      },
      {
        type: "h2",
        text: "What It Means If You Are Moving This Fall",
      },
      {
        type: "two-col",
        left: {
          label: "If you are buying",
          text: "You are competing against fewer people than you were in spring, and the 22-day figure says the well-prepared listings still move in about three weeks. Your leverage sits on homes that have aged past 30 days, not on the fresh, correctly priced ones. Get fully underwritten before you shop. In a market where volume is falling on qualification, a clean approval is a negotiating asset.",
        },
        right: {
          label: "If you are selling",
          text: "The 2026 price high is real, but it belongs to homes that presented well and priced to the current comp set rather than the spring one. Jeanette Schneider of RE/MAX of Southeastern Michigan put it plainly in the July report: well-priced, move-in-ready homes keep drawing buyers, while listings misaligned with expectations sit. With the pool thinner, a pricing mistake costs more weeks than it did in April.",
        },
      },
      {
        type: "bullets",
        items: [
          "Read closings and median price as two separate signals. A drop in one does not forecast the other.",
          "Oakland County at 22 days is still the quickest county in the region. Speed has not left the market, selection has.",
          "Livingston's sales gain on flat pricing is what buyer migration looks like before it reaches prices.",
          "Price to the last 60 days of comparable sales. Spring comps describe a different rate environment than the one your buyer is financing in.",
        ],
      },
      {
        type: "paragraph",
        text: "Cycles like this one sort a market rather than sink it. The deals that clear are the ones where the seller prepared and the buyer arrived financed, and that has been true through every rate environment worth remembering. If you want a read on your specific city and price band rather than a five-county average, request a valuation at thepatrickgrp.com/home-valuation, or reach the team at thepatrickgrp.com/contact.",
      },
    ],
  },
  {
    slug: "michigan-pop-up-tax-uncapping-oakland-county-2026",
    title: "Your Payment Quote Is Using the Seller's Tax Bill. That Is a Problem.",
    excerpt:
      "The property tax number in your payment quote belongs to the seller. Michigan resets it the year after you close, and on a median Oakland County sale that reset can cost more than a rate cut would save you.",
    date: "2026-08-24",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/grants-rates-real-math.jpg",
    imageAlt:
      "Michigan property tax uncapping math for Oakland County buyers in 2026",
    relatedSlugs: [
      "michigan-homebuyer-grants-rates-how-to-afford-a-home-2026",
      "cost-to-sell-a-house-michigan",
      "michigan-sb-971-investor-limit-what-buyers-sellers-need-to-know",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "royal-oak-mi",
      "birmingham-mi",
      "rochester-hills-mi",
      "west-bloomfield-mi",
      "plymouth-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Every payment quote you have seen on a Southeast Michigan home is built on a number that is about to expire. The property tax line comes from the seller's bill. The year after you close, Michigan resets it.",
      },
      {
        type: "paragraph",
        text: "This is not a loophole or a clerical error. It is Proposal A working exactly the way voters designed it in 1994. It is also the most expensive detail in a Michigan purchase that almost nobody prices before writing the offer.",
      },
      {
        type: "h2",
        text: "The Cap Protects the Seller, Not You",
      },
      {
        type: "paragraph",
        text: "Michigan taxes property on taxable value, which sits below state equalized value, and SEV is set at half of market value. As long as one owner holds the home, taxable value can rise only by the lesser of five percent or inflation. The State Tax Commission set the 2026 inflation multiplier at 1.027, so a current owner's taxable value could climb no more than 2.7 percent this year regardless of what the market did around them. Hold a house for a decade in an appreciating city and the gap between what it is worth and what it is taxed on gets wide. Transfer ownership and that gap closes in a single step. Assessors call it uncapping. Everyone else calls it the pop-up tax.",
      },
      {
        type: "callout",
        label: "The rule in one sentence",
        text: "Taxable value uncaps to the current SEV in the year following a transfer of ownership, which means the buyer inherits the home at market value and none of the seller's cap protection.",
      },
      {
        type: "h2",
        text: "Run the Number Before You Write the Offer",
      },
      {
        type: "paragraph",
        text: "Oakland County's median sale price came in at $401,750 in July, according to Realcomp data. Call the SEV on a home like that roughly $200,000. If the seller has owned long enough that their taxable value sits near $150,000, the buyer's taxable value uncaps by about $50,000. Run that gap through Troy's published homestead millage of 30.6705 and the annual bill rises roughly $1,530, about $128 a month. It arrives the year after closing, not at the closing table.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "2026 taxable value cap",
            value: "2.7%",
            note: "Michigan's Proposal A inflation multiplier for 2026, per the State Tax Commission. It stops applying the year after a sale.",
          },
          {
            label: "Illustrative uncapping cost",
            value: "$128 / mo",
            note: "A $50,000 uncapping gap at Troy's homestead rate of 30.6705 mills, roughly $1,530 a year.",
          },
          {
            label: "Rate equivalent",
            value: "0.6 points",
            note: "What that same monthly figure costs on a $320,000 loan, measured against Freddie Mac's 6.65 percent on August 20.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "That $128 is not a rounding error. On a $320,000 loan it costs about what six tenths of a percentage point on the mortgage rate costs. Buyers spent this summer refreshing Freddie Mac's weekly survey, which landed at 6.65 percent on August 20, waiting on a move a fraction of that size. The larger number was sitting in the tax record the whole time, and it does not need a Fed meeting to show up.",
      },
      {
        type: "h2",
        text: "Detroit Made This Visible. The Suburbs Hide It Better.",
      },
      {
        type: "paragraph",
        text: "The city has been the loud version of this story. An Outlier Media analysis of the 2026 assessment roll found Detroit homes would see an average property tax increase of about $1,403 if sold today, and even after stripping out the top one percent of cases, 1,208 homes would see estimated bills jump by more than $10,000. Wayne County and the city made the Pay As You Stay relief program permanent this week, as the Detroit News reported on August 20, which helps owners who have fallen behind and does nothing for the buyer who uncaps next year. The same mechanic runs quietly through Oakland, Macomb, Washtenaw, and Livingston counties, where the dollar amounts are larger and the coverage is thinner. Oakland County's median annual property tax bill already runs north of $4,200.",
      },
      {
        type: "two-col",
        left: {
          label: "If you are buying",
          text: "Do not accept the listing's tax figure as your tax figure. Pull the property record, find the current taxable value and the SEV, and treat the difference as your uncapping exposure. Multiply that gap by the local millage and underwrite the payment you will actually carry. Michigan's Treasury runs a property tax estimator that takes about two minutes. Then confirm your Principal Residence Exemption gets filed on time, because missing it adds roughly 18 mills in most communities.",
        },
        right: {
          label: "If you are selling",
          text: "Your buyer is going to find this number, and finding it late is what turns a signed contract into a renegotiation. Put the current taxable value, the SEV, and an honest estimate of the uncapped bill in your listing materials. A buyer who prices the increase up front closes. A buyer who discovers it during the loan process starts asking for concessions in the final week.",
        },
      },
      {
        type: "bullets",
        items: [
          "Taxable value uncaps the year after the transfer, not the day you close. Your first bill can look deceptively normal.",
          "The gap that matters is SEV minus current taxable value, not the sale price by itself.",
          "Millage across Oakland County generally runs in the 30 to 50 range depending on the community. The same uncapping gap costs meaningfully more in one city than another.",
          "Long tenure widens the gap. A home held through years of appreciation carries the biggest pop-up, which is exactly the listing that looks like a bargain on paper.",
          "Land contracts and many trust transfers trigger uncapping too. Certain transfers between close relatives are exempt, which is worth confirming before anyone restructures a title.",
        ],
      },
      {
        type: "paragraph",
        text: "Rate forecasts get the attention because they change every week. The tax record changes once, at closing, and then it stays. Buyers who run the uncapping math before they write the offer are underwriting the house they will actually own rather than the one the seller has been paying for. If you want the taxable value, the SEV, and an estimated uncapped bill on a specific address before you decide, reach the team at thepatrickgrp.com/contact or request a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "condo-full-review-rule-august-2026-oakland-county",
    title: "A Condo Rule Changed on August 3. Your Lender Now Underwrites the HOA.",
    excerpt:
      "Fannie Mae and Freddie Mac retired the shortcut condo review this month. Any project over 10 units now gets a full financial audit, and in Oakland County that quietly changes who can close.",
    date: "2026-08-31",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/downsizing.jpg",
    imageAlt:
      "Oakland County condo buyers and sellers facing new Fannie Mae and Freddie Mac full review rules in 2026",
    relatedSlugs: [
      "downsizing-southeast-michigan",
      "how-to-avoid-home-contract-collapse",
      "cash-offer-home-michigan-is-it-right-for-you",
    ],
    relatedCitySlugs: [
      "royal-oak-mi",
      "birmingham-mi",
      "troy-mi",
      "bloomfield-hills-mi",
      "northville-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The mortgage rate got the coverage again this week. The 30-year fixed sat at 6.66 percent in Freddie Mac's late August survey, roughly where it has camped all summer. Meanwhile a rule that took effect on August 3 is deciding which Southeast Michigan condo deals close and which ones come apart, and almost nobody outside a lender's office is discussing it.",
      },
      {
        type: "paragraph",
        text: "Fannie Mae retired Limited Review. Freddie Mac retired Streamlined Review. Same day. If you are financing a unit in a project with more than 10 units, your loan now runs through Full Review regardless of how much you put down.",
      },
      {
        type: "h2",
        text: "What Full Review Actually Means",
      },
      {
        type: "paragraph",
        text: "Under the old shortcut, a buyer with a substantial down payment could largely skip the interrogation of the association. The lender underwrote the unit and the borrower, not the building. That pathway is gone. Under Full Review, an underwriter reads the association budget, the reserve funding, pending litigation, and the master insurance policy, then decides whether the project is eligible at all. A borrower can have perfect credit and still get declined over a building they do not own a piece of yet.",
      },
      {
        type: "bullets",
        items: [
          "Full Review is now mandatory for any project with more than 10 units, no matter the down payment. Projects with 10 or fewer units can qualify for a waiver, which is genuinely good news for small buildings.",
          "Reserve studies can no longer rely on the baseline funding method, which let associations run reserves near zero on paper.",
          "Since July 1, master policy per-unit deductibles are capped at $50,000, and buyers must carry an HO-6 policy covering the gap. A project over that cap is treated as non-warrantable.",
          "On January 4, 2027, the replacement reserve requirement rises from 10 percent of annual assessment income to 15 percent. Associations with a current professional reserve study funded at the highest recommended level can work around the threshold.",
          "The 50 percent investor concentration cap was dropped for established projects in Full Review. That one cuts the other direction and helps some buildings.",
        ],
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "30-Year Fixed",
            value: "6.66%",
            note: "Freddie Mac survey, week of August 27, 2026",
          },
          {
            label: "Royal Oak Condo Median",
            value: "$264,250",
            note: "June 2026, against a roughly $382,000 county median sale price",
          },
          {
            label: "New Reserve Threshold",
            value: "15%",
            note: "Of annual assessment income, effective January 4, 2027",
          },
        ],
      },
      {
        type: "h2",
        text: "Why This Lands Harder Here Than the National Coverage Suggests",
      },
      {
        type: "paragraph",
        text: "Most of the write-ups framed this as a Florida and coastal high-rise story. That read misses Southeast Michigan entirely. Condos here do two jobs at once. They are the entry point, and they are the exit. A Royal Oak condo at a $264,250 median is where a buyer priced out of a county median near $382,000 actually lands. And an owner in Birmingham or Bloomfield Hills selling a large house is often buying a condo next, sometimes in a modest association whose board has not commissioned a reserve study in years.",
      },
      {
        type: "paragraph",
        text: "Those two groups, the first purchase and the downsize, are the ones whose loan file now includes an HOA. Detached inventory does not carry this constraint at all. So in the same stretch where Oakland County days on market ran near 36 against 27 a year earlier, one segment of the market picked up a brake that has nothing to do with buyer demand and everything to do with paperwork.",
      },
      {
        type: "callout",
        label: "Ask for these four documents",
        text: "Before writing an offer on any unit in a project over 10 units: the current association budget, the most recent reserve study with its completion date, the master policy declarations page showing the per-unit deductible, and a written statement on pending litigation. If a board cannot produce those inside a week, treat the closing timeline as a risk rather than a formality.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Get association documents to your lender before the inspection, not after. Full Review takes longer than the old shortcut did, so build that time into the financing contingency instead of requesting an extension on day 25. If a project comes back non-warrantable, portfolio lenders and local credit unions that keep loans in house are the realistic path, and they price differently.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your buyer pool is now partly a function of your association's records. Pull the budget, the reserve study, and the insurance declarations before you list, and find out where your reserve funding sits against the coming 15 percent line. Associations have until January to get ahead of it. Units that show up with clean documents will close while comparable units sit.",
        },
      },
      {
        type: "paragraph",
        text: "There is a version of this that becomes a story about condos being a bad idea. That is not what is happening. Underwriting tightens after every cycle where losses surface somewhere, and this round is a direct response to deferred maintenance and insurance costs across the country. The practical effect locally is a sorting. Associations that have been funding reserves properly are about to look considerably stronger than the ones that held dues flat to keep owners comfortable, and that gap will eventually show up in price.",
      },
      {
        type: "paragraph",
        text: "Condos are now the part of the Southeast Michigan market where documentation decides the deal. If you want to know whether a specific project clears Full Review before you spend money on an inspection, or whether your own association's records will survive a buyer's lender, reach the team at thepatrickgrp.com/contact or request a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "cost-of-waiting-13-months-oakland-county-2026",
    title: "The Number That Matters This Week Is Not 6.71 Percent. It Is 13 Months.",
    excerpt:
      "The 30-year fixed hit a 13-month high this week. The more useful number came from a survey: 72 percent of buyers have paused their search, and the average pause is 13 months. In Oakland County, that wait has a price.",
    date: "2026-09-08",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/fed-vote-timing-august-2026.jpg",
    imageAlt:
      "Mortgage rate chart and calendar illustrating the cost of waiting for lower rates in Oakland County",
    relatedSlugs: [
      "fannie-mae-rate-forecast-cost-of-waiting-2026",
      "rate-spike-2026-high-oakland-county-sellers",
      "national-buyers-market-vs-oakland-county-reality-july-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The 30-year fixed averaged 6.71 percent in Freddie Mac's September 3 survey, up from 6.66 percent the week before and the highest reading in 13 months. The 15-year came in at 6.04 percent. That is the headline everyone ran, and it is worth knowing. It is not the number I would build a decision around this week.",
      },
      {
        type: "paragraph",
        text: "The more useful figure came out of a survey. A Neighbors Bank poll of 1,000 adults, fielded in July, found 72 percent of would-be buyers have paused their search waiting on rates. The average pause they described was 13 months. More than half said the number they are holding out for is somewhere around 5 percent. Roughly four in ten said they already regret the delay.",
      },
      {
        type: "h2",
        text: "Price the Wait Before You Take It",
      },
      {
        type: "paragraph",
        text: "Oakland County's median single family sale price was $395,000 in Realcomp's June reporting. Put 20 percent down and you are financing $316,000. At 6.71 percent, principal and interest runs roughly $2,041 a month. At 5 percent, the same loan runs roughly $1,696. That $345 gap is what the waiting crowd is playing for, and I want to be fair about it: if 5 percent actually arrives, the wait pays.",
      },
      {
        type: "paragraph",
        text: "Now the other side of the ledger. Oakland County is tracking 2 to 4 percent appreciation this year, a step down from the 5 percent it posted in 2025. Call it 3 percent, and that same house costs about $11,850 more 13 months from now, which is roughly $2,370 more cash at the table and a bigger loan behind it. Financed at 5 percent, the payment lands near $1,747 instead of $1,696. Waiting still wins on payment, but by less than the sidelined version of the math suggests, and only in the world where the rate shows up. A year ago the 30-year averaged 6.50 percent. Everyone who paused last September is paying 21 basis points more today for the privilege.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "30-Year Fixed",
            value: "6.71%",
            note: "Freddie Mac, September 3. Highest in 13 months, and up from 6.50 percent a year ago.",
          },
          {
            label: "Buyers On Pause",
            value: "72%",
            note: "Neighbors Bank survey, July 2026. Average intended wait of 13 months.",
          },
          {
            label: "Active Listings, Metro Detroit",
            value: "25,885",
            note: "Up 12.6 percent year over year in Realcomp data, a five-year high.",
          },
        ],
      },
      {
        type: "callout",
        label: "The honest version",
        text: "Waiting is not automatically wrong. Waiting without a number is. If you cannot say what your rate target saves you per month and what 13 months of local appreciation costs you, you have not made a decision. You have deferred one, and the market gets a vote in the meantime.",
      },
      {
        type: "h2",
        text: "The Local Read",
      },
      {
        type: "paragraph",
        text: "This is where the national story and the Southeast Michigan story separate. Nationally, the share of listings in pending status just turned slightly negative year over year for the first time since November 2025, and that is being written up as demand cracking. What the same conditions produced locally is choice. Realcomp shows roughly 25,885 active listings across the MLS, up 12.6 percent from last year and the most inventory metro Detroit has carried in five years. At the same time, supply sits at 2.9 months against the 4 to 6 months that describes balance, and the tri-county median was $310,000 in June, up 5.4 percent year over year. Inventory near a five-year high inside a market that is still structurally short is the combination that lets a prepared buyer negotiate without needing prices to break. Prices are not breaking.",
      },
      {
        type: "bullets",
        items: [
          "Get the rate quoted on your file, not the survey average. Credit profile, down payment, and loan size all move it, sometimes by more than the weekly headline does.",
          "Have your lender price a permanent buydown against a seller concession. With competition up 12.6 percent, that concession is on the table more often than it was in the spring.",
          "Underwrite the payment you can carry at today's rate. If 5 percent arrives later, a refinance is a decision you get to make from inside the house rather than from the sidelines.",
          "Watch days on market on the specific homes you like, not the county average. Sitting inventory is where the negotiating room actually lives.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "You are shopping the widest selection metro Detroit has offered in five years against a buyer pool where roughly seven in ten of your competitors are sitting this out by choice. That is the trade for a payment you would not have picked. Buy what you can carry at 6.71 percent, negotiate terms and concessions hard while the leverage is there, and treat any future rate relief as upside instead of the plan.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your competition grew 12.6 percent this year, and a large share of your buyer pool has removed itself from the market on purpose. Pricing to the last comp that closed in May will cost you weeks you cannot get back. Price to what is actually going under contract now, and put money into condition and a rate buydown rather than into waiting for the market to come around to your number.",
        },
      },
      {
        type: "paragraph",
        text: "Rates moved the wrong way this summer, and they may do it again. The piece you control is whether you know your own numbers before the market decides for you. If you want your specific payment math run against current Oakland County comps, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "months-of-supply-4-9-national-vs-oakland-county-september-2026",
    title: "Everyone Quoted 4.9 Months of Supply. Oakland County Is at Two.",
    excerpt:
      "Existing home sales fell 2 percent in August and months of supply hit a ten year high of 4.9. That number is a fraction, and almost nobody who repeated it looked at the bottom of it.",
    date: "2026-09-14",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/june-2026-southeast-michigan-market-update.jpg",
    imageAlt:
      "National months of supply compared against Oakland County inventory levels in September 2026",
    relatedSlugs: [
      "oakland-county-sales-down-prices-up-august-2026",
      "national-buyers-market-vs-oakland-county-reality-july-2026",
      "cost-of-waiting-13-months-oakland-county-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "northville-mi",
      "clarkston-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The National Association of Realtors released its August existing home sales report on September 10, and one figure did all the traveling: 4.9 months of supply, the highest reading in more than ten years. It got written up everywhere as the moment the market handed the keys to buyers. It is a real number. It is also a fraction, and almost nobody who repeated it looked at the bottom of it.",
      },
      {
        type: "paragraph",
        text: "Months of supply is inventory divided by the current monthly sales pace. That means it can rise two ways: more homes come to market, or fewer of them sell. In August, both happened at once.",
      },
      {
        type: "h2",
        text: "The Denominator Did Some of the Work",
      },
      {
        type: "paragraph",
        text: "Sales ran at a 3.98 million annualized pace last month, down 2.0 percent from July and 1.2 percent from a year ago. Unsold inventory finished August at 1.62 million homes, up 5.9 percent year over year. Run the arithmetic and supply moved from roughly 4.6 months last August to 4.9 this August. The larger share of that came from listings, and a real slice of it came from homes simply not trading. That distinction matters. A market with more choice and a market with fewer closings look identical in a headline and nothing alike when you are standing in one.",
      },
      {
        type: "paragraph",
        text: "The price line is the tell. NAR put the national median at $429,100, up 1.6 percent and the 38th consecutive month of year over year gains. Freddie Mac's September 10 survey had the 30 year fixed at 6.76 percent, up from 6.71 the week before and 6.35 a year ago, with the 15 year at 6.09 percent. Sales cool when borrowing costs climb. Prices do not fall simply because the transaction count does, and so far they have not.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Months of Supply, National",
            value: "4.9",
            note: "NAR, August 2026. The highest reading in over ten years, up from roughly 4.6 a year earlier.",
          },
          {
            label: "Midwest Sales Pace",
            value: "940,000",
            note: "Down 3.1 percent from July and 2.1 percent from last year. The regional median still rose 3.3 percent to $340,400.",
          },
          {
            label: "Oakland County Supply",
            value: "About 2 months",
            note: "Roughly 3,414 active listings against the current absorption pace, even after inventory climbed 15.2 percent.",
          },
        ],
      },
      {
        type: "h2",
        text: "What 4.9 Looks Like From Oakland County",
      },
      {
        type: "paragraph",
        text: "The Midwest posted the steepest month over month sales drop of any region in August, down 3.1 percent to a 940,000 pace, and its median price still rose 3.3 percent to $340,400. Southeast Michigan sits inside that number, and the local version is sharper. Oakland County's median sale price reached $401,750 in the most recent reporting, up 4.4 percent. Active listings climbed 15.2 percent to roughly 3,414, which sounds like relief until you divide it by how quickly this county still absorbs homes. That works out to about two months of supply against a national 4.9. Realcomp data has Oakland homes averaging 23 days on market, the quickest of the three counties, while metro Detroit as a whole moved to 25 days from 21 a year ago.",
      },
      {
        type: "callout",
        label: "What the number actually tells you",
        text: "A supply reading of 4.9 describes the country. It does not describe your price band, your city, or your street. Oakland County is carrying roughly two months of inventory while the national conversation is about buyers taking control. Bring a national expectation into a two month market and you will lose a house you wanted while waiting on leverage that is not there.",
      },
      {
        type: "bullets",
        items: [
          "Ask for months of supply in your price band and your city, not the county or the country. The gap between a $300,000 ranch in Royal Oak and a $700,000 colonial in Bloomfield Hills is wider than the gap between Michigan and the national average.",
          "Read days on market before you read inventory count. Rising listings with flat days on market means more choice. Rising listings with climbing days on market means actual softening.",
          "Separate a price reduction from a price decline. Overpriced listings correcting downward is normal in every cycle. Comparable sales falling is a different event, and Southeast Michigan is not showing it.",
          "Watch the sales pace alongside supply. When transaction counts drop, the supply figure can climb in a market where nothing about pricing has changed.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "You have more to look at than a year ago and a national narrative telling you the leverage is yours. Half of that is true here. Inventory is genuinely up 15.2 percent in Oakland County, and that is real negotiating room on homes that have sat. It is not room on a well prepared listing in a two month market, where paying at or above ask remains a normal outcome. Decide which of those two houses you are writing on before you pick your number.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your competition grew, your buyer pool is financing at 6.76 percent, and the regional sales pace fell 3.1 percent in a single month. None of that is an argument for discounting. It is an argument for being the listing that is priced and prepared correctly on day one. Oakland County is still averaging 23 days. The homes that miss on price in week one are the ones producing the longer numbers in next month's report.",
        },
      },
      {
        type: "paragraph",
        text: "Every cycle produces a statistic that gets repeated far more often than it gets examined. This month it is 4.9. Understand how it was built and it stops being a verdict on your house and becomes what it actually is: a national average your specific block is entitled to ignore. If you want the supply, days on market, and pricing math for your own price band, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "fed-hike-7-percent-old-normal-oakland-county-september-2026",
    title: "The Fed Hiked and Everyone Called 7 Percent the New Normal. It Is the Old One.",
    excerpt:
      "The Fed raised rates on September 16 for the first time in three years, and the 30-year fixed hit 6.95 percent. The anomaly was never 7 percent. It was 3, and Oakland County is still pricing around it.",
    date: "2026-09-21",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/grants-rates-real-math.jpg",
    imageAlt:
      "Mortgage rate and payment math illustrating the September 2026 Fed rate hike and what it means for Oakland County buyers and sellers",
    relatedSlugs: [
      "rate-spike-2026-high-oakland-county-sellers",
      "cost-of-waiting-13-months-oakland-county-2026",
      "fannie-mae-rate-forecast-cost-of-waiting-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "On September 16 the Federal Reserve raised its benchmark rate a quarter point to a range of 3.75 to 4.00 percent. It was the first increase since 2023, the vote was unanimous, and officials penciled in at least one more hike before the year is out. Freddie Mac's survey the next day put the 30-year fixed at 6.95 percent, up from 6.76 percent a week earlier and the highest reading since January 2025.",
      },
      {
        type: "paragraph",
        text: "The line that traveled furthest came from NAR Chief Economist Lawrence Yun, who suggested 7 percent could be the new normal for buyers. It spread across LinkedIn and X within hours. I understand why it landed. I also think it has the history backwards, and the way you read it changes what you should do next.",
      },
      {
        type: "h2",
        text: "Seven Percent Is Not New",
      },
      {
        type: "paragraph",
        text: "Freddie Mac has tracked the 30-year fixed since 1971, and the long-run average across that entire record sits a little under 8 percent. Seven percent is not an emergency reading. It is roughly where mortgage money has been priced for most of the last half century. The outlier was the stretch from 2020 into early 2022, when rates spent months below 3 percent. That window reset the expectations of an entire generation of buyers and, just as importantly, locked a large share of current owners into loans they are reluctant to give up.",
      },
      {
        type: "paragraph",
        text: "It is also worth being clear about what the Fed actually did. The Fed sets an overnight rate. It does not set your mortgage rate. Mortgage pricing follows the 10-year Treasury and the market's read on inflation, and most of this move happened before the vote. Daily rate indexes had the 30-year near 7.19 percent on decision day, up about 38 basis points since the Jackson Hole speech in late August. The hike confirmed a trend. It did not start one.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Fed Funds Target",
            value: "3.75% to 4.00%",
            note: "Raised September 16, the first hike since 2023, with at least one more signaled for 2026.",
          },
          {
            label: "30-Year Fixed",
            value: "6.95%",
            note: "Freddie Mac, September 17. Up from 6.76 percent the prior week and the highest since January 2025.",
          },
          {
            label: "Oakland County Median",
            value: "$397,000",
            note: "Redfin, three months ending July. Up 3.8 percent year over year, with homes selling in about 20 days.",
          },
        ],
      },
      {
        type: "h2",
        text: "What It Looks Like on an Oakland County House",
      },
      {
        type: "paragraph",
        text: "Take Redfin's Oakland County median of $397,000 and put 20 percent down. You are financing $317,600. At 6.95 percent, principal and interest runs about $2,100 a month. At 6 percent it would be about $1,900. At the 3 percent a lot of current owners are sitting on, it is about $1,340. That last number is the one quietly shaping this market. It is why so many owners have not listed, and it is why inventory in this county has stayed tight even as the national supply count climbs.",
      },
      {
        type: "callout",
        label: "The part the headline skips",
        text: "A $200 monthly gap between 6 and 7 percent is real money. The $760 gap between 3 and 7 percent is the reason your move-up seller has not moved. Oakland County prices are still rising, up 3.8 percent in Redfin's latest read, because the rate did not create new supply. It mostly kept existing supply at home.",
      },
      {
        type: "paragraph",
        text: "Nationally, the rate pressure is showing up in transactions. Pending home sales in August were down 4.7 percent from a year earlier, and purchase applications for new construction fell for a fifth straight month. Locally the read is narrower. Fewer closings and firm prices can coexist for a long time in a county where supply is thin. I have watched that pattern hold through more than one tightening cycle, and it tends to break on inventory, not on rates alone.",
      },
      {
        type: "bullets",
        items: [
          "Stop underwriting a purchase around a rate you hope to see. Underwrite it at today's quote on your own file, and treat a future refinance as optional upside.",
          "Do not wait for the Fed to reverse. It just told you it plans to move the other way at least once more this year.",
          "Ask your lender to price a seller-paid buydown. With rates near 7, a concession aimed at the rate often does more for your payment than the same dollars taken off price.",
          "If you own with a sub-4 percent loan, run the real cost of the move before you list: the new payment, your equity, and what the next house costs. Buyers who purchased in 2020 and 2021 are sitting on meaningfully more equity than those who bought after 2022, and that cushion changes the math.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "The competition you are dreading is thinner than it looks, because a meaningful share of buyers are still waiting for a number that the Fed just pushed further away. Get preapproved at the current rate, shop the homes that have sat past the county's roughly 20-day average, and negotiate on terms and rate concessions. Do not assume a house in a two-month-supply county will discount just because the national news says rates are high.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your buyer is financing near 7 percent and doing the payment math before the showing. Price to what that payment supports, not to the spring comp. Offering a rate buydown instead of a price cut can widen your buyer pool without resetting your number for the next appraisal. If you are a move-up seller holding a low rate, the decision is not about the rate you lose. It is about whether the equity you have built pays for the house you want.",
        },
      },
      {
        type: "paragraph",
        text: "Calling 7 percent the new normal makes it sound like something went wrong. It is closer to the truth to say something unusual ended. The markets that adjust fastest are the ones that stop waiting for 2021 to come back. If you want your own payment, equity, and pricing math run against current Oakland County comps, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "seller-concessions-arm-share-oakland-county-september-2026",
    title: "Nearly Half of Buyers Got Seller Concessions in August. Detroit Was Not on the List.",
    excerpt:
      "Redfin says 44.7 percent of August buyers got money from the seller, and ARM applications just hit 9.8 percent. Both are workarounds for 7 percent rates. Only one of them is reliably available in Oakland County.",
    date: "2026-09-28",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/how-to-win-bidding-war.jpg",
    imageAlt:
      "Buyers negotiating an offer on a Southeast Michigan home as seller concessions and adjustable-rate mortgages rise nationally in September 2026",
    relatedSlugs: [
      "fed-hike-7-percent-old-normal-oakland-county-september-2026",
      "months-of-supply-4-9-national-vs-oakland-county-september-2026",
      "oakland-county-days-on-market-negotiating-leverage-august-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "clarkston-mi",
      "shelby-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Two numbers moved through the industry last week, and they are really the same story. Redfin reported that sellers gave concessions in 44.7 percent of U.S. home sales in August, the highest share for that month since at least 2020, and called it the strongest buyer's market in its records. A few days later the Mortgage Bankers Association said adjustable-rate loans climbed to 9.8 percent of all applications, up from 8.4 percent the week before. Then on September 24, Freddie Mac put the 30-year fixed at 7.03 percent, the first reading above 7 in twenty months.",
      },
      {
        type: "paragraph",
        text: "Put those together and you get a clear picture of how buyers are coping with the rate. Some are getting the seller to pay part of it. Some are borrowing on a shorter fuse. What the headlines did not mention is that Detroit was not one of the 29 metros in Redfin's concession table at all, and the markets at the top of it look very little like ours.",
      },
      {
        type: "h2",
        text: "Look at Who Is Leading That List",
      },
      {
        type: "paragraph",
        text: "Atlanta led with concessions in 72.8 percent of sales, followed by Charlotte, Phoenix, Las Vegas, and Raleigh. Eight of the top ten are in the South or the West. Those are markets that built aggressively over the last several years, where builders compete directly with resale owners and buy down rates to move inventory. When a new house down the road comes with a subsidized rate, the resale seller next to it has to match. That is what a 70 percent concession rate is made of.",
      },
      {
        type: "paragraph",
        text: "Oakland County is a different animal. Redfin has the county median at $397,000, up 3.8 percent year over year, with homes selling in about 20 days. Supply here has been running near two months while the national figure sits around 4.9. New construction is a small slice of what trades. A national average that blends Atlanta with Birmingham, Michigan tells you the direction of the wind. It does not tell you what the seller across the table is going to do.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Sales With Concessions",
            value: "44.7%",
            note: "Redfin, August 2026. Highest August share since at least 2020. Detroit was not among the 29 metros reported.",
          },
          {
            label: "ARM Share of Applications",
            value: "9.8%",
            note: "MBA, week ending September 18. The 5/1 ARM averaged 6.10 percent, more than a point below the 30-year fixed.",
          },
          {
            label: "30-Year Fixed",
            value: "7.03%",
            note: "Freddie Mac, September 24. First reading above 7 percent since January 2025. It was 6.30 percent a year ago.",
          },
        ],
      },
      {
        type: "h2",
        text: "Concessions Here Belong to the House, Not the Market",
      },
      {
        type: "paragraph",
        text: "In a two-month-supply county, concessions do not show up evenly. They show up on specific listings: the home that was priced to a spring comp, the one that needs a roof, the one sitting past 30 days while the county average is 20. On a freshly listed, well-prepared house in Troy or Royal Oak, asking for 3 percent back is often how you lose it to the buyer who did not ask. On a house that has been sitting for five weeks, the same request is a normal conversation. The skill is knowing which one you are standing in before you write.",
      },
      {
        type: "callout",
        label: "What the ARM math actually buys you",
        text: "On a $397,000 home with 20 percent down, a $317,600 loan at 7.03 percent runs about $2,119 a month in principal and interest. At the 6.10 percent 5/1 ARM rate, it is about $1,925. That $194 is real, and it is fixed for five years. After that, the rate resets to whatever the market says. A 3 percent seller concession on the same house is $11,910, which a lender can apply to a permanent buydown that never resets.",
      },
      {
        type: "paragraph",
        text: "I am not against adjustable loans. Today's ARMs are fully underwritten, capped, and a long way from the products that caused trouble two decades ago. For a buyer who knows they will move or refinance inside five years, a 5/1 can be the right tool. What I push back on is using an ARM because it is the only way the payment works. That is not a plan for the rate. That is a bet on it, and the Fed just told everyone it expects to raise again before year end.",
      },
      {
        type: "bullets",
        items: [
          "Before asking for a concession, check days on market against the roughly 20-day county average. Past 30 days, ask. Under 10 on a well-priced home, lead with a clean offer.",
          "Have your lender price three versions of the same house: the 30-year fixed, a 5/1 ARM, and the fixed rate with a seller-paid permanent buydown. Compare them over the years you actually expect to own.",
          "If you take an ARM, underwrite yourself at the first adjustment cap, not the start rate. If that payment would break your budget, the loan is too big.",
          "Concession dollars are capped by loan type and down payment. Confirm your limit with your lender before you write it into an offer.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "The national data says you have leverage, and on the right house you do. Spend it where it is real: the listings that have sat, the homes with visible deferred work, the sellers who already moved their price once. Use concession dollars on the rate before you use them on closing costs. A permanent buydown keeps paying you every month you own the house.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your buyer has read the same Redfin headline and will ask. That does not mean you owe it. A home priced to current contracts and presented well in this county still sells in about three weeks without giving much back. If you are past 30 days, a rate buydown offered in the listing often widens your buyer pool more than the same dollars taken off price, and it protects your number for the next appraisal.",
        },
      },
      {
        type: "paragraph",
        text: "Every cycle has a moment where the national story and the local one pull apart, and this is one of them. The buyer's market in the headlines is real in Atlanta and Phoenix. In Oakland County it is real on a house by house basis, which is a more useful thing to know. If you want your own payment run three ways against current comps, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "rates-7-28-october-listing-vs-spring-oakland-county-2026",
    title: "Rates Hit 7.28 Percent. That Is Not a Reason to Pull Your Listing Until Spring.",
    excerpt:
      "Freddie Mac's 25 basis point jump was the biggest in four years, and the national story is that housing froze. For Oakland County sellers, the math on waiting until spring looks worse than the math on listing now.",
    date: "2026-10-05",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    image: "/images/insights/best-time-to-sell.jpg",
    imageAlt:
      "A Southeast Michigan home prepared for an October listing as mortgage rates reach 7.28 percent in fall 2026",
    relatedSlugs: [
      "seller-concessions-arm-share-oakland-county-september-2026",
      "best-time-to-sell-a-house-southeast-michigan",
      "rate-spike-2026-high-oakland-county-sellers",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "bloomfield-hills-mi",
      "northville-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Last Thursday Freddie Mac put the 30-year fixed at 7.28 percent, up 25 basis points in a single week. That is the largest weekly jump since October 2022 and the highest average in nearly three years. Daily trackers ran even hotter, with Mortgage News Daily showing 7.6 percent on September 30. The Mortgage Bankers Association reported purchase applications 14 percent below a year ago, and the headlines did what headlines do. Housing froze.",
      },
      {
        type: "paragraph",
        text: "The phone calls I am getting this week are from sellers who had planned to list this month and are now asking whether they should sit tight until spring. It is a reasonable question. For most of them, I think the answer is no, and the reasons are more about the calendar than the rate.",
      },
      {
        type: "h2",
        text: "Read the Regional Line, Not the National One",
      },
      {
        type: "paragraph",
        text: "The same week's national reporting, drawing on Realtor.com and Compass data, showed prices down 3.8 percent year over year in the Northeast, down 2.4 percent in the South, and down 0.8 percent in the West. The Midwest was flat. Pending sales nationally fell 6.1 percent, cancellations climbed to about 13 percent, and 43 percent of listings carried a price cut. Those are real numbers. They are also averages pulled down hardest by markets that overbuilt or overpriced, and ours did neither.",
      },
      {
        type: "paragraph",
        text: "Locally, metro Detroit ended August at roughly 3.0 months of supply, up from 2.8 a year earlier. Oakland County has been running closer to two. Balanced sits near six. That is a market where buyers have more room to negotiate than they did in 2022, not a market where sellers are stranded.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "30-Year Fixed",
            value: "7.28%",
            note: "Freddie Mac, October 1. Up 25 basis points in one week, the biggest weekly move since October 2022.",
          },
          {
            label: "Purchase Applications",
            value: "-14%",
            note: "MBA, week ending September 25, versus a year ago. The fourth straight weekly decline in total applications.",
          },
          {
            label: "Midwest Prices",
            value: "Flat",
            note: "Year over year, while the Northeast fell 3.8 percent and the South fell 2.4 percent.",
          },
        ],
      },
      {
        type: "h2",
        text: "What Waiting Until Spring Actually Costs",
      },
      {
        type: "paragraph",
        text: "Sellers who wait are usually betting on two things: that rates come down and that spring brings more buyers. The second part is true. Spring does bring more buyers. It also brings far more listings, because everyone who waited through the fall lists in March and April at the same time. In every cycle I have worked, the sellers who were already on the market in October and November faced the thinnest competition of the year. The buyers shopping in the fall are not browsing. They have a relocation date, a lease ending, or a closed sale on their last house.",
      },
      {
        type: "paragraph",
        text: "The rate part of the bet is harder to call. The Fed raised in September and signaled it may go again before year end. Nobody should list or delist based on a forecast for where mortgage rates land in April. You can control the competition you face. You cannot control the rate.",
      },
      {
        type: "callout",
        label: "What the jump did to a buyer's payment",
        text: "On a $397,000 home with 20 percent down, a $317,600 loan at 7.03 percent runs about $2,119 a month in principal and interest. At 7.28 percent it is about $2,173. That is roughly $54 a month. It is enough to make a buyer hesitate. It is not enough to remove the buyers who need to move this fall, and those are the buyers an October listing is built for.",
      },
      {
        type: "h2",
        text: "If You List This Month, List Differently",
      },
      {
        type: "bullets",
        items: [
          "Price to what has gone under contract in the last 30 days, not to what closed in June. Spring comps were written at lower rates.",
          "Plan for 30 to 45 days on market rather than a weekend. If you need to close by a fixed date, back your timeline into that.",
          "Consider offering a rate buydown in the listing instead of building room into the price. It speaks directly to this week's headline and protects your number for the appraisal.",
          "Get the house fully ready before the first photo. With 43 percent of listings nationally showing a cut, buyers are trained to wait out anything that looks unfinished.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Selling",
          text: "The fall buyer pool is smaller and more serious. You face fewer competing listings now than you will in April, and the Midwest has held price while other regions gave some back. A well-prepared home priced to current contracts still sells here. The sellers who struggle this season will be the ones priced to last spring.",
        },
        right: {
          label: "If You Are Buying",
          text: "This is the week to be in the market, not the week to step out. Purchase applications are down 14 percent, which means fewer people are writing on the same house. Lock when you have an accepted offer, ask your lender to price a seller-paid buydown, and focus on listings past 30 days, where sellers are most open to a conversation.",
        },
      },
      {
        type: "paragraph",
        text: "Rate spikes feel permanent the week they happen. They rarely are, and they rarely matter as much as the headlines suggest to a seller who prices correctly. If you are weighing October against March, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation, and we will run both timelines against current Oakland County contracts.",
      },
    ],
  },
  {
    slug: "zillow-early-winter-metro-detroit-inventory-october-2026",
    title: "Zillow Called an Early Winter. Metro Detroit's Row in the Same Report Says Something Else.",
    excerpt:
      "Zillow's September report says newly pending sales fell 8.5 percent and winter came early. The Detroit metro line in that same table shows inventory up 6.6 percent, more than double the national gain. For buyers here, that is the number that matters.",
    date: "2026-10-12",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/may-2026-market-pulse.jpg",
    imageAlt:
      "Aerial view of a Southeast Michigan neighborhood as metro Detroit for-sale inventory rises in fall 2026",
    relatedSlugs: [
      "months-of-supply-4-9-national-vs-oakland-county-september-2026",
      "june-2026-quiet-buyer-window-oakland-county",
      "cost-of-waiting-13-months-oakland-county-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "royal-oak-mi",
      "rochester-hills-mi",
      "northville-mi",
      "west-bloomfield-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "On October 6 Zillow released its September market report and the headline wrote itself: newly pending sales down 8.5 percent from a year ago and 11.2 percent from August, which Zillow described as an early winter for housing. Two days later Freddie Mac put the 30-year fixed at 7.40 percent, the seventh straight weekly increase and the highest reading since November 2023. Redfin added that pending sales nationally sit at their lowest level in nearly three years. Put those together and the story this week is that buyers went home.",
      },
      {
        type: "paragraph",
        text: "I read the whole table. The Detroit metro row in Zillow's report tells a different story than the national paragraph above it, and if you are shopping in Oakland, Macomb, Wayne, Washtenaw, or Livingston County, it is the row you should be reading.",
      },
      {
        type: "h2",
        text: "The Detroit Row",
      },
      {
        type: "paragraph",
        text: "Zillow's typical home value for the Detroit metro came in at $264,838 in September, down 0.7 percent from August and up 1.5 percent from a year ago. For-sale inventory is up 6.6 percent year over year. Nationally, inventory is up 2.5 percent. Our supply is growing at more than twice the national pace. Zillow's sales nowcast for the metro is down 7.7 percent, so fewer buyers are competing for more homes. Typical rent in the metro rose 4.2 percent to $1,514, the kind of number that keeps the buy-versus-rent question alive even at 7.4 percent.",
      },
      {
        type: "paragraph",
        text: "Our own September market update, published last week, lines up with that. Oakland County moved to 3.2 months of supply, up 23.1 percent from a year ago and the highest September reading in three years. The county median settled at $380,000, down from $395,000 in August on the normal seasonal pattern but still 1.3 percent above last September. Sellers closed at 99.5 percent of asking after getting the full 100 percent in August, and the average home took 37 days to go under contract. More listings, slightly longer marketing times, prices holding. That is a market loosening from a very tight starting point, not a market rolling over.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Metro Detroit Inventory",
            value: "+6.6%",
            note: "Zillow, September, year over year. National inventory was up 2.5 percent in the same report.",
          },
          {
            label: "30-Year Fixed",
            value: "7.40%",
            note: "Freddie Mac, October 8. Seventh straight weekly increase. A year ago the rate was 6.30 percent.",
          },
          {
            label: "Oakland County Supply",
            value: "3.2 months",
            note: "September, up 23.1 percent from a year ago. Median $380,000, sellers closing at 99.5 percent of asking.",
          },
        ],
      },
      {
        type: "h2",
        text: "What the Monthly Dip Means, and What It Does Not",
      },
      {
        type: "paragraph",
        text: "The 0.7 percent monthly decline in Zillow's Detroit index is the first thing a nervous buyer will point to. Keep it in proportion. Values drift down most Septembers as the spring premium comes out of the comps, and a 0.7 percent move on a $265,000 typical value is about $1,850. In every cycle I have worked, the sellers who hold through a slow fall are the ones who were never in a hurry, and the sellers who adjust are the ones who are. Your job as a buyer is to find the second group, and rising inventory is what makes that possible.",
      },
      {
        type: "callout",
        label: "What 7.40 percent costs on an Oakland County purchase",
        text: "On a $380,000 home with 20 percent down, a $304,000 loan at 7.40 percent runs about $2,105 a month in principal and interest. At last October's 6.30 percent it would have been about $1,882. That is roughly $223 a month, or about $2,700 a year. It is also about the size of the concession a seller on day 45 will discuss once competing offers have thinned out, and a seller-paid buydown can cover most of that gap for the first two years.",
      },
      {
        type: "h2",
        text: "How to Shop an Early Winter",
      },
      {
        type: "bullets",
        items: [
          "Sort by days on market, not by newest. Oakland County is averaging 37 days to an accepted offer, so a home past 45 days has a seller who has had time to recalibrate.",
          "Ask for a 2-1 buydown before you ask for a price cut. A price cut saves you a few dollars a month. A buydown resets your first two years of payments and leaves the seller's number intact for the appraisal.",
          "Get fully underwritten at 7.40 percent and say so in the offer. Sellers are reading the same headlines you are, and a buyer who is already approved is worth more to them than one who is a quarter point lower on paper.",
          "Do not assume a discount everywhere. Redfin's latest four-week read had about a quarter of homes nationally still selling above list. A finished, correctly priced house in a tight Oakland County submarket still moves fast.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "This is the widest selection of homes metro Detroit has offered in about three years, with a smaller crowd to share it. The rate is high, and it was high last week too. Shop the inventory that has sat, negotiate terms before price, and let a seller-paid buydown do the work a Fed cut is not going to do for you this year.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your competition grew 6.6 percent in a year and your buyer pool shrank. That does not mean cut your price. It means price to the last 30 days of contracts, get the house fully ready before the first photo, and budget a buydown into your net sheet instead of a second reduction in November.",
        },
      },
      {
        type: "paragraph",
        text: "Zillow is right that the national market went quiet early this year. It is also publishing, in the same report, the best buyer conditions metro Detroit has offered in a while: more homes, fewer competing buyers, and prices that have held rather than broken. If you want the Detroit row run against the specific cities you are watching, reach the team at thepatrickgrp.com/contact, or start with a valuation at thepatrickgrp.com/home-valuation.",
      },
    ],
  },
  {
    slug: "metro-detroit-contract-cancellations-17-percent-october-2026",
    title: "One in Six Metro Detroit Deals Fell Apart in September. Most Were Lost Before the Offer Was Written.",
    excerpt:
      "Redfin says 17.3 percent of metro Detroit purchase contracts were canceled in September, nearly three points above the national rate. The headline reads like buyers fleeing. The closing table tells a more specific story, and it is one you can prepare for.",
    date: "2026-10-19",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    image: "/images/insights/how-to-avoid-home-contract-collapse.jpg",
    imageAlt:
      "A signed purchase agreement on a kitchen counter, representing metro Detroit contract cancellations in fall 2026",
    relatedSlugs: [
      "how-to-avoid-home-contract-collapse",
      "what-a-home-inspection-covers-michigan",
      "zillow-early-winter-metro-detroit-inventory-october-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "shelby-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "On October 12 Redfin published its September market report, and the line that traveled was the cancellation rate. Nationally, 14.5 percent of homes that went under contract fell out of contract. In metro Detroit the figure was 17.3 percent, about 2.8 points above the national rate and in the same neighborhood as Phoenix and San Antonio. At the other end of the table, San Francisco came in at 2.8 percent. Patch picked it up the same afternoon under a headline about a surprising shift in buyer behavior, and by midweek Crain's was describing a gloomy fall and year-end for Southeast Michigan housing.",
      },
      {
        type: "paragraph",
        text: "A day after the Redfin report, RE/MAX of Southeastern Michigan released its own September numbers, and they do not read like a market in retreat. Closed sales were down 4.3 percent from a year ago, the regional median edged up to about $331,000, average days on market fell to 27, and pending sales rose 7.8 percent year over year. Redfin's metro figure had pending sales down 10.7 percent. Two reports, same month, opposite signs on the forward indicator. That is not a mistake. It is two different footprints and two different data sets, and it should make you cautious about any single number that claims to describe this region.",
      },
      {
        type: "h2",
        text: "What a Metro Average Hides",
      },
      {
        type: "paragraph",
        text: "Metro Detroit is one of the widest price spreads of any large market in the country. In the same RE/MAX report, the city of Detroit's September median was $100,000. Oakland County's was $381,500, up 0.4 percent on 1,349 closings, down just 1.2 percent from last year. Livingston County closed 10.2 percent more homes at a $415,000 median. Macomb was the soft spot, with sales down 10.9 percent. When you blend all of that into one cancellation rate, the number is driven by wherever contracts are most fragile, and contracts are most fragile at lower price points, on older housing stock, with financing that has no room for a surprise. Redfin itself noted that cancellations run highest where buyers have leverage to walk, and lowest where competition makes walking expensive. Our region has both conditions, often within a fifteen-minute drive of each other.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Metro Detroit cancellations",
            value: "17.3%",
            note: "Redfin, September 2026, vs. 14.5% nationally",
          },
          {
            label: "Oakland County median",
            value: "$381,500",
            note: "RE/MAX of Southeastern Michigan, up 0.4% year over year",
          },
          {
            label: "Regional days on market",
            value: "27",
            note: "One day faster than September 2025",
          },
        ],
      },
      {
        type: "h2",
        text: "Where Deals Actually Die",
      },
      {
        type: "paragraph",
        text: "Having watched contracts fall apart through more than one rate cycle, I can tell you the causes rarely change. What changes is how much margin each side has to absorb them. In a 2021 market, a buyer who found a cracked heat exchanger on inspection swallowed it, because the next house had twelve offers. This fall that same buyer has 3.4 months of regional supply to choose from and a payment that is already stretched. The surprise does not have to be big to end the deal.",
      },
      {
        type: "bullets",
        items: [
          "Inspection findings on homes that were never pre-inspected. Roofs, furnaces, electrical panels, and basement water are the repeat offenders on 1950s and 1960s stock across Oakland and Macomb.",
          "Appraisal gaps on homes priced to last spring's comps instead of the last 60 days. With sale-to-list ratios slipping below 100 percent regionally, the appraiser is working from softer data than the list price assumed.",
          "Financing that was approved at the edge. A buyer who went under contract in late August without a rate lock watched the 30-year fixed climb through seven straight weekly increases before closing.",
          "Condo projects that cannot produce budgets, reserve studies, or insurance declarations inside the lender's timeline under the Full Review rule that took effect in August.",
          "Buyers who signed on emotion and did the math afterward. These are the ones a good pre-approval conversation catches before the offer, not after.",
        ],
      },
      {
        type: "callout",
        label: "The Rate Lock Math",
        text: "Freddie Mac held the 30-year fixed at 7.40 percent in its October 15 survey, flat from the prior week and up from roughly 6.74 percent in mid-August. On a $380,000 Oakland County purchase with ten percent down, that move added close to $150 a month to the payment between offer and closing for anyone who floated. For a buyer approved near the top of their debt-to-income limit, $150 is the whole deal.",
      },
      {
        type: "h2",
        text: "Keeping a Contract Together This Fall",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Selling",
          text: "Pre-inspect before you list and fix or disclose what it finds. Price to the last 60 days of closed comps, not to the neighbor's number from April. Ask for the buyer's lock confirmation, not just the pre-approval letter, and ask when it expires. A contract with a floating rate in a rising-rate month is a contract with a hidden contingency. Shorter inspection and financing windows protect you more than a higher price does right now.",
        },
        right: {
          label: "If You Are Buying",
          text: "Lock the rate the day the contract is accepted and know the expiration date. Get the inspection scheduled inside the first week so a problem surfaces while there is time to negotiate a credit instead of walking. Have your lender run the payment at a quarter point above today's rate before you write the offer. If that number does not work, the house does not work, and finding that out now costs nothing.",
        },
      },
      {
        type: "paragraph",
        text: "The Fed meets October 27 and 28, and whatever it does will move the headlines again. What it will not change is this: the deals that close in a tight-margin market are the ones where both sides removed the surprises before the ink dried. Metro Detroit's 17.3 percent is a real number and a regional one. In Oakland County, where the median is holding and homes are still moving in under a month, the cancellation risk you can control is larger than the one the market hands you.",
      },
    ],
  },
  {
    slug: "private-listing-pitch-compass-mls-lawsuits-oakland-county-sellers-october-2026",
    title:
      "The Private Listing Pitch Is Coming to Oakland County. Here Is What It Actually Costs.",
    excerpt:
      "Six MLSs sued Compass this week over who controls how a home is marketed. The study underneath the fight covered 10 million sales. On a $381,500 Oakland County house, the private listing discount is real money.",
    date: "2026-10-26",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    image: "/images/insights/cost-to-sell-michigan.jpg",
    imageAlt:
      "What a private listing costs an Oakland County seller compared to listing on the MLS",
    relatedSlugs: [
      "cost-to-sell-a-house-michigan",
      "best-time-to-sell-a-house-southeast-michigan",
      "oakland-county-days-on-market-negotiating-leverage-august-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "bloomfield-hills-mi",
      "west-bloomfield-mi",
      "northville-mi",
      "rochester-hills-mi",
      "troy-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "On October 21, six multiple listing services from Arizona, Colorado, the Carolinas, and the Bay Area sued Compass in federal court in New York. California Regional MLS, the largest in the country, had done the same two weeks earlier, and Compass sued it back on October 16. The question is whether a brokerage can market a home publicly while keeping it out of the shared MLS database. Compass says the homeowner should decide. Framed that way it sounds like a consumer rights story. It is a story about who holds your listing, and it is headed for Southeast Michigan whether or not a judge in New York ever rules.",
      },
      {
        type: "paragraph",
        text: "The pitch is already in circulation here, and sellers in Birmingham, Bloomfield Hills, and Northville hear it most often. List privately first. Test the price with our buyers. Stay off the days-on-market clock. It sounds reasonable in a listing presentation. The data says it costs you money.",
      },
      {
        type: "h2",
        text: "What the Study Underneath the Lawsuits Found",
      },
      {
        type: "paragraph",
        text: "In September, ARELLO, the association of state real estate regulators, published a white paper covering more than 10 million residential sales from January 2024 through June 2026. Private listings sold 1.26 percent below comparable MLS listings in 2024 and 0.87 percent below in 2025. Coming-soon listings, which are pre-marketed for a short window and then enter the MLS, sold 1.16 percent above standard MLS listings in 2025 and 1.55 percent above in the first half of this year. Zillow's own analysis of 15 million sales found a 1.3 percent penalty for off-MLS homes, wider at lower price points. A Bright MLS and Drexel University study found a gap near 17.5 percent. Compass, using 70,809 of its own closed transactions, reports that its phased marketing produced 4.6 percent more.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Private vs. MLS, 2025",
            value: "0.87% below",
            note: "ARELLO white paper, 10 million transactions",
          },
          {
            label: "Coming-soon vs. MLS, H1 2026",
            value: "1.55% above",
            note: "Pre-marketed, then entered into the MLS",
          },
          {
            label: "Oakland County median, September",
            value: "$381,500",
            note: "1,349 closed sales, RE/MAX of Southeastern Michigan",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Spread those figures across a local sale. Oakland County's September median was $381,500 on 1,349 closed sales, according to the RE/MAX of Southeastern Michigan housing report. ARELLO's 2025 gap is about $3,300 on that house. Zillow's is about $4,960. Bright's would be more than $66,000, and I do not believe that number travels to our market. But the smallest credible estimate is still a year of car payments handed over for a marketing theory. ARELLO notes the gap shows association, not proof of cause. Fair enough. I have yet to meet a seller who wanted to test it with their own equity.",
      },
      {
        type: "h2",
        text: "Why Private Listings Underperform in a Market Like Ours",
      },
      {
        type: "paragraph",
        text: "The reason is arithmetic. One brokerage's buyer list is a fraction of the pool working through every brokerage in Realcomp, the MLS that covers Southeast Michigan. Fewer eyes, fewer offers, less competition for your price. The private pitch promises protection from a long days-on-market count. In September the typical metro Detroit home went under contract in 27 days, a day faster than a year ago. You do not need protection from a 27-day clock. The homes that linger here are priced for a different month, and keeping a listing private does not fix the price. It only delays finding out.",
      },
      {
        type: "callout",
        label: "The rule the whole fight is about",
        text: "The National Association of Realtors' Clear Cooperation Policy requires a listing to be entered into the MLS within one business day of any public marketing. Realcomp enforces it locally. That single business day is what Compass is suing over, and the lawsuits filed this month exist to defend it.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Selling",
          text: "The one part of the private pitch the data supports is a short coming-soon window, and it works because it ends in the MLS with momentum behind it. Use it for photography, pre-inspection, and a firm launch date. Then go wide. If a brokerage proposes keeping your home in its own network beyond that, get the exit date in writing.",
        },
        right: {
          label: "If You Are Buying",
          text: "Private networks mean there are homes you are not seeing, and with 3.4 months of supply you have more to look at than a year ago. Ask your Realtor® to confirm you receive coming-soon alerts, not only active listings. If the listing side offers you an off-market home, the same brokerage is representing the seller's price and your offer at once. Negotiate accordingly.",
        },
      },
      {
        type: "h2",
        text: "When Privacy Is Actually the Point",
      },
      {
        type: "paragraph",
        text: "Some sellers need discretion. An estate with heirs who disagree. A divorce where neither spouse wants a public price history. Tenants in place, or a security concern. Those cases are real and I handle them. The distinction the MLS side draws in these lawsuits is the right one: a seller choosing privacy is different from a brokerage choosing it for them. Before you sign an office exclusive, ask four questions.",
      },
      {
        type: "bullets",
        items: [
          "How many buyers will actually see this listing in the private period, and how many of them are represented by your office?",
          "What happens on the day the private window ends? Does the home go to Realcomp at the same price, or do you expect to reduce?",
          "Will the private period count toward days on market when the listing goes public, and if not, will a buyer's Realtor® be able to see it anyway?",
          "If the buyer comes from inside your office, who represents whom, and how is the commission split?",
        ],
      },
      {
        type: "paragraph",
        text: "The Fed meets Tuesday and Wednesday and is expected to hold. Freddie Mac's rate slipped to 7.32 percent last week, the first weekly drop since August. None of that changes the advice. With Oakland County's median holding and homes moving in under a month, the widest net is still the one that pays the seller. Market the house to everyone, from a position of preparation, and let the buyers compete for it.",
      },
    ],
  },
  {
    slug: "builder-confidence-new-homes-below-resale-oakland-county-november-2026",
    title:
      "New Homes Now Sell for Less Than Resale. In Oakland County, Read the Fine Print.",
    excerpt:
      "Builder confidence just hit its lowest point since 2012 and 43 percent of builders are cutting prices. The real opening is narrower than the headline, and resale sellers need to know where it is.",
    date: "2026-11-02",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/new-construction-vs-resale.jpg",
    imageAlt:
      "House keys and a pen resting on a home purchase contract on a dark wood table",
    relatedSlugs: [
      "new-construction-vs-resale-michigan",
      "oakland-county-permits-down-inventory-window-august-2026",
      "metro-detroit-contract-cancellations-17-percent-october-2026",
    ],
    relatedCitySlugs: [
      "rochester-hills-mi",
      "shelby-township-mi",
      "clarkston-mi",
      "troy-mi",
      "northville-mi",
      "birmingham-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Census Bureau data released October 27 put the median new-home price at $400,400 for September, down 3.9 percent from a year ago. First American's Odeta Kushi placed that $17,100 below the existing-home median in National Association of Realtors data, the seventh straight month new construction has sold for less than resale. A week earlier, the National Association of Home Builders reported builder confidence at 29, the lowest since June 2012. The takeaway making the rounds is simple: new is now the cheaper option. In Oakland County, that conclusion needs work.",
      },
      {
        type: "paragraph",
        text: "Kushi herself said part of the price decline reflects a shift toward smaller homes, so the median is partly measuring a smaller product. The national figures also blend very different builders. NAHB's three-month regional index reads 26 in the West and 40 in the Midwest. And Oakland County's September resale median was $381,500, according to RE/MAX of Southeastern Michigan. That is $18,900 below the national new-home median before anyone picks a countertop. The useful question here is where the builder's flexibility actually sits, and who it affects.",
      },
      {
        type: "h2",
        text: "The Number Under the Headline",
      },
      {
        type: "paragraph",
        text: "An 8.4-month supply of new homes reads like a glut. Look inside it. Of the 476,000 new homes for sale at the end of September, only 111,000 were finished, down from 122,000 a year earlier. Homes not yet started rose to 115,000 from 103,000. A finished, unsold house is the builder's most expensive problem because it carries costs every month. That is where I would expect the most room to negotiate, and fewer than one in four homes in that count fit the description. An unstarted home gives the builder less urgency and leaves you exposed to rates for months.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Builders cutting prices, October",
            value: "43%",
            note: "NAHB, highest share of 2020 to 2026. Average cut: 6%",
          },
          {
            label: "Builders using incentives",
            value: "65%",
            note: "NAHB, 19th straight month at 60% or more",
          },
          {
            label: "Finished new homes for sale",
            value: "111,000",
            note: "Census via Inman, down from 122,000 a year earlier",
          },
        ],
      },
      {
        type: "h2",
        text: "Price Cut or Rate: Run Both",
      },
      {
        type: "paragraph",
        text: "Take a $380,000 purchase with 10 percent down at Freddie Mac's October 29 average of 7.24 percent. Principal and interest come to about $2,331 a month. NAHB's average 6 percent cut takes $22,800 off the price and saves about $140 a month. A rate one full point lower, on the original price, saves about $227. The cost of that rate reduction varies by builder and lender, so make them show you. Waiting for the market to do it is a weak plan. The Fed held on October 28, and the Mortgage Bankers Association's chief economist does not expect significant relief over the forecast horizon.",
      },
      {
        type: "callout",
        label: "An update to our own advice",
        text: "Our March guide to new construction said Southeast Michigan builders rarely move on base price. With 43 percent cutting nationally, test that. No one publishes a clean county figure, so ask directly. The rest of that guide still holds: the gap between base price and finished price can run 15 to 35 percent here, and a discount on the sign can disappear in the design center.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Ask for finished and nearly finished homes first. Compare the all-in price and payment against resale, including lot premium and options. Bring your Realtor® to the first sales office visit, and pay for an independent inspection. Remember that resale sellers negotiate too. A concession toward your rate is a fair ask on a home that has been sitting.",
        },
        right: {
          label: "If You Are Selling",
          text: "Near active production building, in places like Shelby Township, Macomb Township, and parts of Clarkston and Rochester Hills, a finished spec home is now part of your competition. Macomb was already the soft spot in September, with sales down 10.9 percent. In established towns like Birmingham and Royal Oak, the direct pressure is lighter. Either way, price a rate concession alongside a price cut. It may do more for the buyer's payment.",
        },
      },
      {
        type: "h2",
        text: "Four Questions for the Sales Office",
      },
      {
        type: "bullets",
        items: [
          "Which homes are finished or can close within 60 days, and how long has each been available?",
          "Is the rate offer permanent or temporary, and what is the payment when it ends?",
          "Does the incentive require your lender or title company, and what does my own lender quote without it?",
          "What is the total price with this lot and these options, in writing, before I visit the design center?",
        ],
      },
      {
        type: "paragraph",
        text: "The last time builder confidence read this low, the 30-year fixed was under 4 percent and the industry was still digging out of the foreclosure crisis. This time the pressure is rates and costs, and that kind of pressure can lift. Builders are adjusting now because they have to. Most resale sellers adjust later. For a buyer, that lag is the opening, on a specific finished house rather than on new construction in general. For a seller, it is a reason to look at the spec home down the road before setting a list price.",
      },
    ],
  },
  {
    slug: "pending-sales-record-low-november-buyer-window-oakland-county-2026",
    title:
      "Pending Sales Just Hit a Record Low. That Is the Best News an Oakland County Buyer Has Had All Year.",
    excerpt:
      "Redfin says fewer homes are going under contract than at any point in its records, while rates have eased three weeks running. For a prepared buyer, the November market is quieter than it will be again until next fall.",
    date: "2026-11-09",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "6 min read",
    image: "/images/insights/how-to-win-bidding-war.jpg",
    imageAlt:
      "Couple reviewing an offer at a table with their real estate advisor",
    relatedSlugs: [
      "june-2026-quiet-buyer-window-oakland-county",
      "oakland-county-days-on-market-negotiating-leverage-august-2026",
      "seller-concessions-arm-share-oakland-county-september-2026",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "clarkston-mi",
      "shelby-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Redfin reported on November 5 that pending home sales fell to 275,484 in the four weeks ending November 1, the lowest level in its weekly records, which go back to 2021. Pending sales were down 16.4 percent from a year earlier, the decline showed up in every metro Redfin tracks, and the share of listings with a price cut rose to 21.2 percent. The headlines wrote themselves: buyers have walked away.",
      },
      {
        type: "paragraph",
        text: "Read the same week from the other side. Freddie Mac's 30-year fixed averaged 7.18 percent on November 5, its third straight weekly decline. Rates are still high, but they are moving the right direction while most of the competition has stopped looking. Markets do not hand out many weeks like that. When they do, it is usually in November.",
      },
      {
        type: "h2",
        text: "A Record Low Is a Count of Buyers, Not a Price",
      },
      {
        type: "paragraph",
        text: "Pending sales measure how many people signed a contract. They say nothing about whether the homes those people wanted were worth less. In Oakland County, they were not. Redfin's county data for the three months ending September put the median sale price at $379,000, up 1.1 percent from a year earlier. RE/MAX of Southeastern Michigan put the September county median at $381,500. Values are holding. What changed is the pace: homes took a median of 27 days to sell, up from 24 a year earlier. That gap is small on paper and meaningful at the negotiating table.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "U.S. pending sales, 4 weeks to Nov. 1",
            value: "275,484",
            note: "Redfin, lowest in records back to 2021, down 16.4% year over year",
          },
          {
            label: "30-year fixed, Nov. 5",
            value: "7.18%",
            note: "Freddie Mac, third straight weekly decline",
          },
          {
            label: "Oakland County median days on market",
            value: "27",
            note: "Redfin, three months ending September, up from 24",
          },
        ],
      },
      {
        type: "h2",
        text: "Why November Favors the Buyer Who Is Ready",
      },
      {
        type: "paragraph",
        text: "I have watched this pattern through several cycles. Buyer traffic thins after Halloween and does not come back until the middle of January. Sellers who list or stay listed through the holidays usually have a reason: a job start, a closed purchase elsewhere, an estate to settle. Those sellers care about certainty and a clean timeline more than they care about squeezing out the last $5,000. Pair that with fewer competing offers and a rate that has eased, and the leverage sits with the buyer who can actually close.",
      },
      {
        type: "paragraph",
        text: "The math is modest but real. On a $380,000 home with 10 percent down, principal and interest at 7.18 percent come to roughly $2,317 a month. If you negotiate a seller credit toward a permanent rate buydown instead of a price cut, the payment can drop further than the same dollars would move the price. In a thin market, that request gets a hearing. In April, with three offers on the table, it usually does not.",
      },
      {
        type: "callout",
        label: "The part the headline leaves out",
        text: "A record low in pending sales does not mean prices are about to fall here. Oakland County's median is still up year over year. If you are waiting for a 2008-style discount, you will likely wait through the one stretch of the year when competition is lightest and pay spring prices with spring competition instead.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Get fully underwritten approval now, not a prequalification letter. Ask your Realtor® to pull every listing over 30 days on market in your target area and look at price history. Lead with terms the seller values, such as a flexible close or a short inspection window, and ask for a credit toward your rate rather than only a lower price. If rates keep easing, you can refinance later. You cannot go back and buy in a quieter market.",
        },
        right: {
          label: "If You Are Selling",
          text: "The buyers touring in November are the serious ones. Price within the range the last 90 days of closed sales support, not the range from last spring. Be ready to offer a rate credit instead of a larger price cut, since it often costs you less and moves the buyer's payment more. A home that sits into January competes with the fresh spring inventory, and that rarely helps the final number.",
        },
      },
      {
        type: "h2",
        text: "What to Do Before Thanksgiving",
      },
      {
        type: "bullets",
        items: [
          "Get full underwriting approval so your offer reads as certain, not conditional.",
          "Ask your lender to quote the payment with a 1-point permanent buydown, so you know what a seller credit is worth to you.",
          "Make a short list of homes over 30 days on market with at least one price reduction.",
          "Decide in advance what you would trade for a lower payment: closing date, possession, or appliances.",
        ],
      },
      {
        type: "paragraph",
        text: "Every cycle has a stretch where the national story and the local opportunity point in opposite directions. This is one of them. The record low is real, and it reflects a lot of buyers deciding to wait. The ones who do not wait are negotiating against fewer people, with rates moving in their favor, on homes that are holding their value. That is not a crisis. For a prepared buyer in Oakland County, it is the setup.",
      },
    ],
  },
  {
    slug: "median-down-7-percent-since-july-seasonal-oakland-county-november-2026",
    title:
      "Prices Are Down 7 Percent Since July. That Headline Is Measuring the Calendar.",
    excerpt:
      "Southeast Michigan's median has slipped every month since July, and October sales fell by double digits. Compare October to last October instead, and Oakland County prices are still up. Here is how to read it.",
    date: "2026-11-16",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/best-time-to-sell.jpg",
    imageAlt: "For sale sign in front of a well-maintained suburban home",
    relatedSlugs: [
      "oakland-county-sales-down-prices-up-august-2026",
      "zillow-early-winter-metro-detroit-inventory-october-2026",
      "rates-7-28-october-listing-vs-spring-oakland-county-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "clarkston-mi",
      "shelby-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Two reports landed last week, and together they made for an uneasy headline. Crain's Detroit Business, citing Realcomp data, reported that the median sale price of a house or condo in Southeast Michigan has fallen more than 7 percent since July, to $283,000. A few days earlier, the RE/MAX of Southeastern Michigan Housing Report showed metro Detroit closed sales down 13.9 percent in October from a year ago, with pending sales down 10.1 percent. Read quickly, that sounds like the start of a price slide.",
      },
      {
        type: "paragraph",
        text: "It is not. One of those numbers is measuring the market. The other is mostly measuring the time of year.",
      },
      {
        type: "h2",
        text: "Month Over Month Is the Wrong Ruler in the Fall",
      },
      {
        type: "paragraph",
        text: "Home prices in Southeast Michigan follow the calendar and the weather more than most people realize. The higher-priced homes, the ones with yards and square footage, tend to close in late spring and summer. By fall, the mix of what sells tilts toward smaller homes and condos, and the median drifts down with it. That happens in strong years and weak years alike. Comparing October to July is like comparing a January electric bill to an August one and concluding you have stopped using air conditioning.",
      },
      {
        type: "paragraph",
        text: "The comparison that tells you something is October against last October. On that ruler, Realcomp CEO Karen Kage noted that median prices are still at five-year October highs. The RE/MAX numbers agree: the metro Detroit median rose 2.1 percent year over year to $322,188, and Oakland County's median rose 2.6 percent to $374,375.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Oakland County October sales",
            value: "1,203",
            note: "RE/MAX of Southeastern Michigan, down 12.8% from 1,380",
          },
          {
            label: "Oakland County October median",
            value: "$374,375",
            note: "RE/MAX, up 2.6% from $365,000 a year ago",
          },
          {
            label: "Metro Detroit months of supply",
            value: "3.9",
            note: "RE/MAX, still below the roughly 6 months that marks a balanced market",
          },
        ],
      },
      {
        type: "h2",
        text: "What Actually Changed: The Count, Not the Value",
      },
      {
        type: "paragraph",
        text: "The real news in October is volume. Fewer people bought, across every county RE/MAX tracks. Macomb sales fell 15.5 percent, Wayne 14.4 percent, Oakland 12.8 percent, and Livingston 9 percent. With rates still above 7 percent, a lot of buyers decided this was not their year, and a lot of owners with low-rate mortgages decided the same about selling.",
      },
      {
        type: "paragraph",
        text: "When both sides step back at once, prices tend to hold while the pace slows. That is what we are seeing. Livingston's median was up 5.1 percent to $409,750 on fewer sales. Macomb's was up 1.5 percent to $270,000. Every cycle I have worked through has a phase like this, where activity cools well before values do, and sometimes values never follow at all. The cycles that ended in real price declines had something this one lacks: a wave of forced sellers. Today's owners mostly have equity and fixed payments they can live with.",
      },
      {
        type: "callout",
        label: "The number to watch instead",
        text: "Months of supply rose to 3.9 across metro Detroit. That is up meaningfully, and it is the honest signal of a cooling market. But it is still below the roughly 6 months that marks a balanced market. Buyers have more choice and more time. They do not yet have the upper hand on price across the board.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Do not wait for the July-to-October drop to keep going into spring. Seasonal softness tends to reverse when the spring buyers return. Use what this season does offer: more listings to compare, sellers who have been on the market for weeks, and room to ask for concessions or a rate credit. Judge any home against closed sales from the last 90 days, not against a headline.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your home is not worth 7 percent less than it was in July. But the buyer pool is smaller, so the gap between a well-priced listing and an optimistic one is wider than it was in the spring. Price against recent closed sales in your own neighborhood, prepare the home as if it were May, and expect a longer timeline. Sellers who chase the market down with small cuts usually net less than those who start in the right place.",
        },
      },
      {
        type: "h2",
        text: "How to Read the Next Few Reports",
      },
      {
        type: "bullets",
        items: [
          "Expect medians to keep easing month over month through January. That is the season, and it happens most years.",
          "Look at year-over-year medians by county. As long as Oakland stays positive, values are holding.",
          "Watch months of supply. A move toward 5 or 6 would be a real shift in leverage.",
          "Watch pending sales. They lead closed sales by a month or two and will show a turn before prices do.",
        ],
      },
      {
        type: "paragraph",
        text: "Markets this size do not turn on a single month, and they rarely turn in the direction the scariest headline points. What October showed is a quieter Southeast Michigan market with fewer transactions and stable values. That calls for more careful pricing on one side and more patient shopping on the other. It does not call for panic on either.",
      },
    ],
  },
  {
    slug: "home-sales-2010-pace-oakland-county-not-2010-november-2026",
    title:
      "Home Sales Are Moving at a 2010 Pace. Oakland County Is Not Living in 2010.",
    excerpt:
      "National existing-home sales just fell to their slowest pace since 2010. Anyone who sold a house here in 2010 knows why that comparison breaks down the moment you look past the sales count.",
    date: "2026-11-30",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/spring-2026-market-update.jpg",
    imageAlt: "Suburban Southeast Michigan homes on a quiet residential street",
    relatedSlugs: [
      "median-down-7-percent-since-july-seasonal-oakland-county-november-2026",
      "pending-sales-record-low-november-buyer-window-oakland-county-2026",
      "months-of-supply-4-9-national-vs-oakland-county-september-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "clarkston-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "The National Association of Realtors reported on November 12 that existing-home sales fell to an annualized pace of 3.75 million in October. That is the slowest since August 2010, down 5.5 percent from September and 8.8 percent from a year earlier. A week later, Freddie Mac's 30-year fixed jumped to 7.28 percent from 7.11 percent, ending a four-week run of declines. The comparison made the rounds quickly: we are back to the Great Recession.",
      },
      {
        type: "paragraph",
        text: "In Southeast Michigan, 2010 is not an abstract benchmark. This region was close to the center of that crash. So it is worth being precise about what the two years share, and what they do not.",
      },
      {
        type: "h2",
        text: "The Same Sales Count, a Different Market",
      },
      {
        type: "paragraph",
        text: "In 2010, sales were low because buyers could not or would not buy, and many of the homes that did sell were sold by people who had no choice. Realcomp's figures for June 2010 show 571 of Oakland County's 1,793 sales were foreclosures, roughly one in three. The median foreclosure sold for $61,500. Even the median non-foreclosure home sold for just $152,000. Prices were falling because forced sellers set the comps, and every distressed sale dragged the next appraisal down with it.",
      },
      {
        type: "paragraph",
        text: "Sales are low in 2026 for nearly the opposite reason. Owners are not being forced out. They are choosing to stay, many of them holding mortgages well below today's rates and plenty of equity. NAR's October median was $416,700, up 0.4 percent from a year earlier and the 40th straight month of year-over-year gains. In Oakland County, the RE/MAX of Southeastern Michigan Housing Report put the October median at $374,375, up 2.6 percent. Low volume with rising prices is a stalemate, not a collapse.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "U.S. existing-home sales, October",
            value: "3.75M",
            note: "NAR annualized pace, slowest since August 2010",
          },
          {
            label: "Oakland County foreclosure share, June 2010",
            value: "~32%",
            note: "Realcomp, 571 of 1,793 sales",
          },
          {
            label: "Oakland County median, October 2026",
            value: "$374,375",
            note: "RE/MAX of Southeastern Michigan, up 2.6% year over year",
          },
        ],
      },
      {
        type: "h2",
        text: "The Number That Deserves the Attention",
      },
      {
        type: "paragraph",
        text: "If there is a real warning in the NAR report, it is not the sales count. It is inventory. National supply rose to 5.1 months, the highest since November 2015, with 1.59 million homes for sale, up 4.6 percent from a year ago. That is a market drifting toward balance, and in some Sun Belt metros past it. Southeast Michigan is moving the same direction from a much tighter starting point. Last week's RE/MAX report put metro Detroit at 3.9 months of supply. Buyers here have more choice than they did in the spring, but they are not yet in a buyer's market.",
      },
      {
        type: "callout",
        label: "What would make this look like 2010",
        text: "Not slow sales. Forced sales. Watch for rising delinquencies, job losses concentrated in the auto sector, or a wave of owners who cannot carry their payments. None of those are showing up in local data today. Until they do, a 2010 sales pace is a measure of patience, not distress.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Do not wait for 2010 prices. The conditions that produced them are not here. What you can get is time and negotiating room: fewer competing offers, longer days on market, and sellers open to a rate buydown credit. With rates back above 7 percent, a credit that lowers your payment is often worth more to you than the same dollars off the price.",
        },
        right: {
          label: "If You Are Selling",
          text: "Your equity is real, and the market is not discounting it. What has changed is the size of the buyer pool. Price against closed sales from the last 90 days in your own neighborhood, not against a spring peak. A listing priced right in December faces less competition than the same house in March, when the inventory that has been waiting all winter comes out at once.",
        },
      },
      {
        type: "h2",
        text: "How I Would Read the Next Few Months",
      },
      {
        type: "bullets",
        items: [
          "Expect more headlines comparing today to 2010. Check whether the story is about sales volume or about prices. They are different stories.",
          "Watch local months of supply. A move from 3.9 toward 5 or 6 would shift real leverage to buyers.",
          "Watch the share of distressed sales in Realcomp reporting. That is the number that separated 2010 from every other slow year.",
          "Treat rate swings of a quarter point as noise. Treat a sustained move as a reason to revisit your plan.",
        ],
      },
      {
        type: "paragraph",
        text: "Slow markets come in two kinds. One is driven by people who have to sell, and it pulls prices down with it. The other is driven by people who choose not to, and it mostly just gets quiet. Southeast Michigan has lived through both. This is the quiet kind. That calls for patience and careful pricing, not fear.",
      },
    ],
  },
  {
    slug: "realcomp-pre-market-listing-network-oakland-county-sellers-december-2026",
    title:
      "Realcomp Just Opened a Pre-Market Network. The Pitch Will Be About Days on Market. The Real Value Is a Price Test.",
    excerpt:
      "Michigan's largest MLS now lets sellers show a home to local agents before it goes public, with no days on market and no listing history. In a market with 1.78 new listings for every new contract, how you use it matters.",
    date: "2026-12-08",
    author: "Sarah",
    category: "Seller Tips",
    readTime: "6 min read",
    image: "/images/insights/sorting-by-preparation.jpg",
    imageAlt: "Professionally staged home interior ready for market",
    relatedSlugs: [
      "private-listing-pitch-compass-mls-lawsuits-oakland-county-sellers-october-2026",
      "rates-7-28-october-listing-vs-spring-oakland-county-2026",
      "metro-detroit-contract-cancellations-17-percent-october-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "bloomfield-hills-mi",
      "troy-mi",
      "rochester-hills-mi",
      "west-bloomfield-mi",
      "northville-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Last Wednesday, Realcomp, the Farmington Hills MLS that serves more than 15,000 brokers, agents, and appraisers and is the largest Realtor-owned MLS in Michigan, launched what it calls a Pre-Market Listing Network. As DBusiness reported, it lets a listing brokerage share a home with every other Realcomp subscriber before the home is marketed to the public. Nothing goes to Zillow, Realtor.com, or brokerage websites. No days on market accrue. No listing history is created. A list price is not even required.",
      },
      {
        type: "paragraph",
        text: "In October I wrote about the private listing pitch coming from national brokerages, and the discount that tends to come with it. This is a different animal, and it deserves a fair read. It is run by the MLS itself, it is open to every subscriber regardless of brokerage, and the seller signs an acknowledgement that exposure is limited. That is a reasonable design. The question is what it is actually good for in this market.",
      },
      {
        type: "h2",
        text: "The Feature Everyone Will Sell Is the Least Useful One",
      },
      {
        type: "paragraph",
        text: "The headline benefit will be the blank days-on-market counter. Sellers have learned that a stale listing invites low offers, so a quiet start with no clock running sounds like free insurance. But a counter only goes stale if the price is wrong. Hiding the clock does not fix the price. It postpones the moment you find out.",
      },
      {
        type: "paragraph",
        text: "The local numbers make the point. Real Estate One's November housing report, built on Realcomp data across the five-county region, counted 5,498 new single-family listings in October against 3,087 new pending contracts. That is 1.78 new listings for every new pending, compared with 1.45 to 1.58 in each of the past three Octobers. Average time to contract stretched to 34 days from 32, and 34 percent of new pendings followed a price reduction, up from 25 percent in October 2023. In Oakland County alone, new pendings fell to 906, down 10 percent from September.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "New listings per new pending, Oct.",
            value: "1.78",
            note: "SE Michigan five-county, vs. 1.45 to 1.58 the prior three Octobers",
          },
          {
            label: "Pendings after a price cut",
            value: "34%",
            note: "Up from 25% in October 2023, per Realcomp data",
          },
          {
            label: "30-year fixed, Dec. 3",
            value: "7.21%",
            note: "Freddie Mac, vs. 6.19% a year earlier",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Add the national backdrop. Freddie Mac's 30-year average sat at 7.21 percent last week, a full point above a year ago. Redfin reported pending sales down 14.7 percent from last year. And as of Friday, CME FedWatch put the odds of a rate hike at this week's Fed meeting above 92 percent. Buyers are scarce and selective. In that environment, the first two weeks a home is public are the most valuable two weeks it will ever have, because that is when every active buyer sees it at once.",
      },
      {
        type: "h2",
        text: "Where the Pre-Market Network Earns Its Keep",
      },
      {
        type: "paragraph",
        text: "Used well, this is a price test with a built-in focus group. The agents searching it are working with buyers who are actively looking right now, which is exactly who you want reacting to your number before the public does. If three buyer agents look and none of them call, you learned something for the price of a week, and your public launch starts at the right number instead of correcting toward it.",
      },
      {
        type: "callout",
        label: "My rule for clients",
        text: "Treat pre-market as a short, structured test, not a waiting room. Set the exit date before you enter, seven to ten days is plenty, and decide in advance what response would justify your price and what response means it moves. A pre-market period with no end date tends to become a quiet listing that never gets the launch it needed.",
      },
      {
        type: "bullets",
        items: [
          "Enter with a price, even though the system does not require one. Feedback on a number is useful. Feedback on a house with no number is mostly polite.",
          "Have the home fully prepared before it enters. Agents form opinions from the first look, and you do not get a second first look.",
          "Track who looked and who asked. Silence from the agents most active in your price band is data.",
          "Keep the public launch ready to go. Photos, description, and showing schedule should be finished before the test starts, not after it ends.",
        ],
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Selling",
          text: "This is worth using if you are uncertain about price or want to gauge one specific buyer pool, such as a move-up buyer in your own neighborhood. It is not worth using as a way to avoid a market that has more listings than buyers. That market is waiting for you either way.",
        },
        right: {
          label: "If You Are Buying",
          text: "Any Realcomp subscriber can search the network, so ask your Realtor® whether they are checking it. A pre-market home has no competing public traffic yet, and a seller testing the water is often more open to a direct, clean offer than the same seller three weeks into a public listing.",
        },
      },
      {
        type: "h2",
        text: "The Longer View",
      },
      {
        type: "paragraph",
        text: "Every cycle produces a new tool that promises sellers a way around the market. Coming-soon statuses, office exclusives, and now a pre-market network. The tools change. The market underneath them does not: the right price, shown to the most buyers, at the moment of most attention, still wins. Realcomp built a sensible version of this idea. Use it to sharpen your price, then step into the open market with confidence.",
      },
    ],
  },
  {
    slug: "inventory-up-new-listings-down-stale-listings-oakland-county-december-2026",
    title:
      "Inventory Is Up 8 Percent. New Listings Are Down 8 Percent. Only One of Those Numbers Is Real Supply.",
    excerpt:
      "The national headline says buyers finally have more homes to choose from. Read one line further and the growth is homes that did not sell. Here is what that means in Oakland County this winter.",
    date: "2026-12-14",
    author: "Sarah",
    category: "Market Update",
    readTime: "6 min read",
    image: "/images/insights/october-2026-southeast-michigan-market-update.jpg",
    imageAlt: "Southeast Michigan residential neighborhood viewed in late fall",
    relatedSlugs: [
      "months-of-supply-4-9-national-vs-oakland-county-september-2026",
      "median-down-7-percent-since-july-seasonal-oakland-county-november-2026",
      "pending-sales-record-low-november-buyer-window-oakland-county-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "clarkston-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Realtor.com's November housing report landed last Monday, and the line that traveled was the inventory number. Active listings nationally reached about 1.16 million, up 8.2 percent from a year ago. For buyers who spent three years fighting over scraps, that reads like relief.",
      },
      {
        type: "paragraph",
        text: "Read one line further. New listings fell 8.0 percent from last year. Realtor.com said it plainly: the inventory growth is coming from homes sitting on the market longer, not from new sellers arriving. Those are two very different markets, and which one you are looking at changes how you should buy and how you should sell.",
      },
      {
        type: "h2",
        text: "More Homes Is Not the Same as More Choices",
      },
      {
        type: "paragraph",
        text: "A rising inventory count can mean two things. Either more owners decided to sell, which is genuine new supply, or the same homes are taking longer to find a buyer, which is accumulation. The first gives buyers more options. The second gives buyers more leverage on a specific set of homes, most of which were priced for a market that ended in the spring.",
      },
      {
        type: "paragraph",
        text: "The rest of the report confirms which one this is. Pending listings were down 13.5 percent year over year, the sharpest decline since September 2023. Median days on market stretched to 67, four days longer than last year. And 19.0 percent of listings carried a price cut. With 30-year rates holding around 7.2 percent after last week's inflation data, as Real Estate News reported, buyers are not absorbing what is already listed, and owners who do not have to move are staying put.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Active listings, Nov.",
            value: "+8.2%",
            note: "About 1.16 million nationally, per Realtor.com",
          },
          {
            label: "New listings, Nov.",
            value: "-8.0%",
            note: "Year over year. The growth is not new sellers",
          },
          {
            label: "Midwest vs. pre-pandemic",
            value: "-24.0%",
            note: "Active inventory still below typical 2017 to 2019 levels",
          },
        ],
      },
      {
        type: "h2",
        text: "The Oakland County Read",
      },
      {
        type: "paragraph",
        text: "Here is the part the national story skips. Realtor.com's own regional breakdown puts Midwest inventory 24.0 percent below pre-pandemic norms, while the South and West are now above them. Southeast Michigan never built the cushion of new construction that Texas and Florida did, so we started this slowdown short on homes and we are still short on homes.",
      },
      {
        type: "paragraph",
        text: "That shows up in price. Redfin's three-month median for Oakland County sits near $364,000, up about 4.5 percent from a year ago, even as the national median asking price fell 3.0 percent. Locally, the slowdown has shown up in time and in negotiation rather than in broad price declines. In October, Real Estate One's report on Realcomp data found 34 percent of new pendings across the region followed a price reduction. That is the accumulation effect in miniature: the homes that sell are often the ones that adjusted.",
      },
      {
        type: "callout",
        label: "What I watch instead",
        text: "Ignore the total listing count this time of year. Watch the share of active listings that have been on the market more than 60 days, and the share with a price cut. When both are rising while new listings fall, the market is not loosening across the board. It is splitting into fresh, well-priced homes that still move and older listings that are waiting for a seller to accept the new number.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Your leverage is real, but it is concentrated in the listings that have already sat. A home 75 days in with one price cut behind it is a different negotiation than a home listed last Thursday. Ask your Realtor® to pull days on market and price history before you write, and expect fresh, well-prepared listings to still draw competition in the price bands where Oakland County is thin.",
        },
        right: {
          label: "If You Are Selling",
          text: "With new listings down 8 percent, a fresh listing has less competition than the headline suggests. That is an opportunity, not a cushion. Price for the market buyers are in today, not the one from April, because the homes inflating the inventory count are mostly the ones that did not. You do not want to become part of that statistic in February.",
        },
      },
      {
        type: "h2",
        text: "Three Questions to Ask Before You Act",
      },
      {
        type: "bullets",
        items: [
          "How many of the homes in my price range are new in the last 30 days, and how many have been sitting for 60 or more?",
          "Of the homes that went under contract nearby this fall, how many had a price reduction first, and how large was it?",
          "Is the inventory growth in my town coming from new listings, or from the same listings getting older?",
        ],
      },
      {
        type: "h2",
        text: "The Longer View",
      },
      {
        type: "paragraph",
        text: "Markets rarely turn on the headline number. They turn on the composition underneath it. In past cycles, the real loosening came when owners decided they could sell and buy at the same time, and new listings climbed alongside inventory. We are not there yet. Until new listings start rising, Southeast Michigan is a market of selective leverage rather than broad surplus. Buyers should negotiate hard where the data supports it, and sellers should price so they are never on the wrong side of it.",
      },
    ],
  },
  {
    slug: "rates-7-15-percent-price-cuts-matter-more-oakland-county-december-2026",
    title:
      "Rates Fell to 7.15 Percent. On an Oakland County Home, That Is Worth About $16 a Month.",
    excerpt:
      "Mortgage rates just hit their lowest level in over a month, and that is the headline everyone shared. The number that matters more here is 44 percent, the share of metro Detroit listings with a price cut.",
    date: "2026-12-21",
    author: "Sarah",
    category: "Buyer Tips",
    readTime: "5 min read",
    image: "/images/insights/grants-rates-real-math.jpg",
    imageAlt: "Calculator, mortgage paperwork, house keys, and a small model house on a kitchen counter",
    relatedSlugs: [
      "inventory-up-new-listings-down-stale-listings-oakland-county-december-2026",
      "seller-concessions-arm-share-oakland-county-september-2026",
      "cost-of-waiting-13-months-oakland-county-2026",
    ],
    relatedCitySlugs: [
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "west-bloomfield-mi",
      "clarkston-mi",
      "shelby-township-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "Freddie Mac reported Thursday that the average 30-year fixed rate slipped to 7.15 percent from 7.23 percent, its lowest level in over a month. It was the friendliest housing headline of a rough December, and buyers who have been waiting for a sign started asking whether this is it.",
      },
      {
        type: "paragraph",
        text: "So let's put a dollar figure on it. The median Oakland County sale in November was $370,000, according to RE/MAX of Southeastern Michigan figures published by DBusiness. With 20 percent down, last week's rate drop lowers principal and interest on that home by about $16 a month. That is welcome. It is not a reason to buy a house, and it is not a reason to have waited for one.",
      },
      {
        type: "h2",
        text: "The Number That Deserved the Headline",
      },
      {
        type: "paragraph",
        text: "Last month the Detroit Free Press published Real Estate One's analysis of Realcomp data for Wayne, Oakland, and Macomb counties. About 44 percent of homes on the market had taken a price reduction, and the typical cut was about 6 percent. In October, 53 percent of sales closed below the final asking price, up from 48 percent a year earlier. Note the word final. More than half of buyers paid less than the last number the seller settled on.",
      },
      {
        type: "paragraph",
        text: "Run that through the same house. Take 6 percent off $370,000 and the price is $347,800. At 7.15 percent with 20 percent down, principal and interest falls by about $120 a month, and the down payment shrinks by $4,440. To get the same payment without the price cut, rates would have to fall to roughly 6.5 percent. Nobody can schedule that. A price is something you can discuss this week.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "Last week's rate drop",
            value: "$16/mo",
            note: "7.23% to 7.15% on a $370,000 home, 20% down",
          },
          {
            label: "A 6% price cut",
            value: "$120/mo",
            note: "Same home and terms at 7.15%, plus $4,440 less down",
          },
          {
            label: "Rate needed to match it",
            value: "6.5%",
            note: "Approximate. The average a year ago was 6.21%",
          },
        ],
      },
      {
        type: "h2",
        text: "Leverage Is Not the Same in Every County",
      },
      {
        type: "paragraph",
        text: "Before anyone writes an offer 6 percent under asking on principle, look at how differently the counties are behaving. In that same RE/MAX report, Oakland County sales fell 11.6 percent from last November, yet the median price rose 5.7 percent. Macomb sales fell 17.8 percent and the median slipped 3.5 percent, to $250,909. Wayne was flat at $211,000. In Livingston, sales rose 9 percent and the median climbed 6.8 percent, to $411,000.",
      },
      {
        type: "paragraph",
        text: "Metro-wide supply reached 4.4 months, up from 3.4 a year ago. That gives buyers more room than they had, but it does not make every seller flexible. The 44 percent figure covers three counties combined, so treat it as a sign that negotiation is normal again, not as a discount you are owed in Birmingham or Troy.",
      },
      {
        type: "callout",
        label: "How I would use the 6 percent",
        text: "Ask whether the cut has already happened. A home listed at $395,000 and now at $370,000 has absorbed its 6 percent, and the seller may be close to done. A home still at its original price after 60 days has not had that conversation yet. The second one is usually where the room is.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying",
          text: "Shop the price history before you shop the rate. Ask your Realtor® for days on market, every prior price, and closed sales from the last 90 days. Then have your lender price two versions of the same deal: a lower price, and a seller credit toward your rate. Depending on your down payment and how long you keep the loan, either one can win.",
        },
        right: {
          label: "If You Are Selling",
          text: "A small rate dip will not rescue a price the market has already passed on. Eight hundredths of a point does not bring a new group of buyers to your door. If you have been listed since fall, decide on your number now, before January brings fresh competition. If you are listing after the holidays, start where the closed sales are.",
        },
      },
      {
        type: "h2",
        text: "Before You Wait for the Next Rate Headline",
      },
      {
        type: "bullets",
        items: [
          "Work out what a quarter point is worth on your actual loan amount. On a $296,000 loan near today's rates, it is about $50 a month.",
          "Compare that with what a realistic negotiation would save on the homes you are watching.",
          "Remember that rates can be revisited later if they fall and you qualify to refinance. The price you pay is permanent.",
          "Buy only if today's payment works. A future refinance is a possibility, not a plan.",
        ],
      },
      {
        type: "h2",
        text: "The Longer View",
      },
      {
        type: "paragraph",
        text: "In every cycle, buyers watch the rate because it is printed every Thursday. The negotiation gets less attention because it happens one kitchen table at a time. When rates do fall in a meaningful way, more buyers tend to show up, and the willingness to negotiate is often the first thing to go. This winter the rate is high and the seller is listening. That trade is worth understanding before it changes.",
      },
    ],
  },
  {
    slug: "2027-housing-forecasts-graded-against-2026-oakland-county",
    title: "The 2027 Housing Forecasts Are Out. Grade the 2026 Ones First.",
    excerpt:
      "A year ago, two of the biggest names in housing data said mortgage rates would average 6.3 percent in 2026. They end the year at 7.21. Here is how to use the 2027 predictions without betting your house on them.",
    date: "2026-12-28",
    author: "Sarah",
    category: "Market Update",
    readTime: "5 min read",
    image: "/images/insights/best-time-to-sell.jpg",
    imageAlt: "Brick home with a front walk, spring garden beds, and a blank yard sign",
    relatedSlugs: [
      "rates-7-15-percent-price-cuts-matter-more-oakland-county-december-2026",
      "cost-of-waiting-13-months-oakland-county-2026",
      "inventory-up-new-listings-down-stale-listings-oakland-county-december-2026",
    ],
    relatedCitySlugs: [
      "birmingham-mi",
      "troy-mi",
      "rochester-hills-mi",
      "royal-oak-mi",
      "northville-mi",
      "clarkston-mi",
    ],
    content: [
      {
        type: "paragraph",
        text: "It is forecast season. Redfin expects mortgage rates to average 7.1 percent in 2027, which would be the highest annual average since 2000. Realtor.com says 6.9 percent. Numbers like these tend to get repeated as if they were already on the calendar.",
      },
      {
        type: "paragraph",
        text: "Before you plan a move around either one, pull up what the same two companies published last December. Redfin and Realtor.com both predicted that 30-year rates would average 6.3 percent in 2026. Freddie Mac's weekly survey has averaged about 6.6 percent this year, and last Thursday's reading was 7.21 percent.",
      },
      {
        type: "h2",
        text: "A Small Miss on Paper, a Large One at the Closing Table",
      },
      {
        type: "paragraph",
        text: "Three tenths of a point sounds like a respectable miss. The trouble is that nobody borrows at the annual average. You borrow at the rate available the week you lock, and in 2026 that ranged from 5.98 percent in late February to 7.40 percent in October. On a $370,000 home, Oakland County's November median, with 20 percent down, the distance between those two weeks is about $279 a month in principal and interest.",
      },
      {
        type: "stat-row",
        stats: [
          {
            label: "2026 rate forecast",
            value: "6.3%",
            note: "Annual average predicted by both Redfin and Realtor.com in December 2025",
          },
          {
            label: "Where 2026 is ending",
            value: "7.21%",
            note: "Freddie Mac 30-year average, December 24. A year ago it was 6.18%",
          },
          {
            label: "Low week to high week",
            value: "$279/mo",
            note: "5.98% vs. 7.40% on a $370,000 home, 20% down",
          },
        ],
      },
      {
        type: "h2",
        text: "What They Said About Metro Detroit",
      },
      {
        type: "paragraph",
        text: "Realtor.com also published a local call for 2026: metro Detroit prices up 4.2 percent, sales down 1.2 percent. The full-year totals are not in yet, but the most recent month leaned well away from that. RE/MAX of Southeastern Michigan reported that November sales across the region fell 11.6 percent from a year earlier, while the median price rose 1.8 percent. One month is not a year. Still, the direction on price held up in that report, and the slowdown in sales looks far deeper than anyone penciled in.",
      },
      {
        type: "paragraph",
        text: "For 2027, Realtor.com has metro Detroit prices up 3.7 percent and sales up 0.5 percent. Zillow has home values up 2.2 percent and sales down 2.5 percent. They measure slightly different things, but notice what they share. Both expect prices here to rise, and both expect more growth here than in the country as a whole. They do not agree on whether more homes will sell or fewer.",
      },
      {
        type: "callout",
        label: "The part worth trusting",
        text: "Forecasts are most useful for direction and least useful for timing. Modest price growth in metro Detroit is a reasonable planning assumption. A specific mortgage rate in a specific month is not. The gap between the two 2027 rate forecasts is two tenths of a point. Last year both missed by more than that, in the same direction.",
      },
      {
        type: "h2",
        text: "One Region, Several Markets",
      },
      {
        type: "paragraph",
        text: "A metro forecast also blends together places that are not behaving alike. In that same November report, Oakland County's median rose 5.7 percent and Livingston's rose 6.8 percent, to $411,000. Macomb's slipped 3.5 percent, to $250,909. Wayne's was roughly flat at $211,000. No single percentage describes all four, and it certainly does not describe your street.",
      },
      {
        type: "two-col",
        left: {
          label: "If You Are Buying in 2027",
          text: "Set your budget at today's rate and test it half a point higher. If the payment still works, the forecast stops mattering. A buyer who passed in February because rates were supposed to stay in the low sixes had a reasonable theory and an expensive result. If rates do fall later, you may be able to refinance. You cannot go back and lock last winter's rate.",
        },
        right: {
          label: "If You Are Selling in 2027",
          text: "Do not add next year's predicted appreciation to this year's price. A buyer's appraiser will be looking at closed sales, not predictions. With regional supply at 4.4 months, up from 3.4 a year ago, buyers have more to compare you against. Price from the last 90 days of closings near you and let any growth show up in the offers.",
        },
      },
      {
        type: "h2",
        text: "What to Watch Instead",
      },
      {
        type: "bullets",
        items: [
          "Closed sales in your own neighborhood over the last 90 days. That is the closest thing to a price forecast you can act on.",
          "Months of supply in your price range, not the metro average. A $300,000 home and a $900,000 home can sit in different markets on the same day.",
          "Your own calendar. A job change, a lease ending, or a house that no longer fits is better information than anyone's rate model.",
        ],
      },
      {
        type: "h2",
        text: "The Longer View",
      },
      {
        type: "paragraph",
        text: "Forecasts are worth reading. The people who write them are careful, and they are working with the same uncertainty as the rest of us. What the past cycles have taught me is that the people who did well were rarely the ones who guessed the rate. They bought a home they could carry, or sold at a price the market supported, and had a plan that worked even if the prediction did not. Build that plan first. Then read the forecast.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}
