// data.js
// This is the permanent content of the site. Each entry is one case study.
// The "Copy code" button in the Add Case form generates an object shaped
// exactly like these — paste it into this array and commit to make it permanent.

const CASES = [
  {
    id: "what-is-a-product",
    title: "What is a product, really?",
    category: "PM Basics · Foundations",
    summary: "Before strategy or metrics, getting clear on what 'product' actually means.",
    standfirst: "A product is anything a business offers that solves a problem or meets a need for a customer, in exchange for something of value — usually money, but sometimes attention or data. It can be physical (a chair), digital (an app), or a service (a haircut).",
    prompt: "",
    sections: [
      {
        heading: "A product is a solution wrapped around a job",
        body: "People don't buy products for their own sake — they 'hire' them to do a job. Someone doesn't want a drill, they want a hole in the wall. Thinking this way keeps you focused on the underlying need instead of the feature list."
      },
      {
        heading: "Every product has three layers",
        body: "The core (the actual problem it solves), the actual product (the features, design, and experience delivering that solution), and the augmented product (support, docs, community — everything around it that makes it easier to adopt and trust)."
      },
      {
        heading: "Why this matters for a PM",
        body: "A Product Manager's job is to keep all three layers aligned — deciding what problem to solve, how to solve it, and how to make people successful using the solution. Most beginner mistakes come from jumping straight to features before nailing down the core problem."
      }
    ]
  },
  {
    id: "product-metrics-101",
    title: "Product metrics 101",
    category: "PM Basics · Metrics",
    summary: "The handful of numbers that actually tell you if a product is working.",
    standfirst: "New PMs often drown in dashboards. In practice, almost every product can be understood through a small set of metric categories — you just need to know which one answers which question.",
    prompt: "",
    sections: [
      {
        heading: "Acquisition: are people finding you?",
        body: "Signups, downloads, website visitors, cost per acquisition. This tells you whether your funnel at the very top is healthy — but says nothing about whether the product is actually good."
      },
      {
        heading: "Activation: do they get value quickly?",
        body: "The percentage of new users who reach a meaningful first milestone (e.g. sending their first message, completing their first project). This is usually the single highest-leverage metric for a young product."
      },
      {
        heading: "Retention: do they come back?",
        body: "Of the people who were active in a given period, how many are still active later? Retention is often called the most important metric in product because it's very hard to fake — you can buy signups, you can't buy people staying."
      },
      {
        heading: "Revenue and referral: does it sustain and spread itself?",
        body: "Revenue metrics (like conversion rate or average revenue per user) tell you if the business model works. Referral metrics (like how many new users come from existing users) tell you if the product creates its own growth loop."
      }
    ]
  },
  {
    id: "what-does-a-pm-do",
    title: "What does a Product Manager actually do all day?",
    category: "PM Basics · Role",
    summary: "The job description rarely matches the actual day-to-day.",
    standfirst: "PM is often described as sitting at the intersection of business, technology, and user experience. That's true, but it's abstract — here's what it looks like in practice.",
    prompt: "",
    sections: [
      {
        heading: "Deciding what to build, not building it",
        body: "A PM doesn't write the code or design the pixels. Their job is deciding what problem is worth solving next, and why, based on user needs, business goals, and technical constraints — then getting engineering and design aligned on it."
      },
      {
        heading: "Constant prioritization",
        body: "There are always more good ideas than time to build them. A large part of the job is comparing very different requests — a bug fix, a new feature, a piece of tech debt — on a shared framework so the team ships the highest-impact thing next."
      },
      {
        heading: "Being the translator",
        body: "PMs move constantly between rooms: explaining a technical trade-off to a sales team, translating a customer complaint into a specific engineering ticket, or turning a vague executive goal into a concrete roadmap."
      }
    ]
  }
];