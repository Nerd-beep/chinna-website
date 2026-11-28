import type { CmsStore } from "@/lib/types";

const now = "2026-08-15T10:00:00.000Z";

export const seedStore: CmsStore = {
  settings: {
    siteName: "Chinna Gudapati",
    tagline: "A quiet place for work, notes, and the occasional thought.",
    heroHeadline: "Work in progress.",
    heroSubhead:
      "This site shares what I'm working on and thinking about — without turning it into a résumé.",
    portraitUrl: "/images/chinna-portrait-hero.png",
    footerLine: "Updated when there's something worth sharing.",
    linkedinUrl: "https://www.linkedin.com/in/chinnagudapaticeo/",
    socialLinks: [],
    aboutHero: "A little context.",
    aboutEntrepreneur:
      "Most of my time goes into building and improving a few ventures. The details vary; the through-line is trying to solve real problems for real customers.",
    aboutStrategist:
      "I think about where effort should go — what to build, what to skip, and what has to be true for something to work.",
    aboutOperator:
      "Ideas only matter if they hold up in day-to-day operations: delivery, customer experience, and the systems that keep things running.",
    aboutHuman:
      "Outside of work, I read, spend time with family, and talk with people who are building things of their own.",
    aboutImagePrimary: "/images/chinna-about-space.png",
    aboutImageSecondary: "/images/chinna-about-human.png",
    speakingHeadline: "Open to the right conversation.",
    speakingIntro:
      "If you're putting together a panel or workshop on building businesses, customer experience, or practical strategy, feel free to reach out.",
    speakingTopics: [
      "Entrepreneurship",
      "Business strategy",
      "Scaling businesses",
      "AI & business",
      "Franchising",
      "Customer experience",
      "Leadership",
      "Building systems",
    ],
    newsletterHeadline: "Occasional notes.",
    newsletterIntro:
      "A short email now and then — usually about business, technology, or something I'm learning in the work.",
    contactHeadline: "Say hello.",
    contactIntro: "Questions, ideas, or a note — all welcome.",
    contactEmail: "",
    seoTitle: "Chinna Gudapati",
    seoDescription: "Notes, ventures, and occasional writing from Chinna Gudapati.",
    personJobTitle: "",
  },
  categories: [
    { id: "cat_opportunities", name: "Finding opportunities", slug: "finding-opportunities", color: "orange" },
    { id: "cat_scaling", name: "Scaling businesses", slug: "scaling-businesses", color: "green" },
    { id: "cat_cx", name: "Customer experience", slug: "customer-experience", color: "pink" },
    { id: "cat_tech", name: "Technology", slug: "technology", color: "blue" },
    { id: "cat_franchising", name: "Franchising", slug: "franchising", color: "yellow" },
    { id: "cat_leadership", name: "Leadership", slug: "leadership", color: "purple" },
    { id: "cat_strategy", name: "Strategy", slug: "strategy", color: "blue" },
  ],
  thoughts: [
    {
      id: "thought_today",
      title: "The best opportunities often hide in customer understanding",
      slug: "the-best-opportunities-often-hide-in-customer-understanding",
      excerpt:
        "The best business opportunities aren't always the ones with the biggest market. Sometimes they're the ones where you understand the customer better than everyone else.",
      content: `The best business opportunities aren't always the ones with the biggest market. Sometimes they're the ones where you understand the customer better than everyone else.

Market size is a useful question. It is not always the first question.

When you are close to a customer — their friction, their habits, what they will actually pay for — you can see a business that looks small from far away and very real up close.

That is usually where building starts for me: not with a category map, but with a person who has a problem worth solving well.

## What this changes

If you start with the customer, the product decisions get quieter. You stop adding features to look complete. You start removing the ones that do not help someone finish the job.

Scale, when it comes, is then a question of systems — not of inventing a new story every quarter.

This is a working note, not a finished theory. I will keep writing as the work teaches me more.`,
      coverImage: "/images/chinna-portrait-thought.png",
      categoryId: "cat_opportunities",
      tags: ["strategy", "customers", "building"],
      publishedAt: now,
      seoTitle: "The best opportunities often hide in customer understanding",
      seoDescription:
        "Why customer understanding can matter more than market size when choosing what to build.",
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "thought_systems",
      title: "An idea is not a business until it can repeat",
      slug: "an-idea-is-not-a-business-until-it-can-repeat",
      excerpt:
        "The jump from a promising idea to a real business is the jump from a one-time win to a system that can happen again tomorrow.",
      content: `The jump from a promising idea to a real business is the jump from a one-time win to a system that can happen again tomorrow.

I have a lot of respect for the spark. I have more respect for the loop.

A loop looks unromantic: how a customer finds you, what they experience, how the team delivers, what you measure, what you fix on Monday.

That is the work. That is also where most of the learning is.

If you cannot describe how the business works without you standing in the middle of it, you do not have a business yet. You have a project that happens to make money some days.

Building the system is how an idea earns the right to get bigger.`,
      coverImage: null,
      categoryId: "cat_scaling",
      tags: ["systems", "operations"],
      publishedAt: "2026-08-08T10:00:00.000Z",
      seoTitle: "An idea is not a business until it can repeat",
      seoDescription: "On turning ideas into repeatable systems.",
      status: "published",
      createdAt: "2026-08-08T10:00:00.000Z",
      updatedAt: "2026-08-08T10:00:00.000Z",
    },
    {
      id: "thought_tech",
      title: "Technology should make the business more itself",
      slug: "technology-should-make-the-business-more-itself",
      excerpt:
        "The useful question is not whether to use AI. It is whether the technology makes the customer experience clearer, faster, or more trustworthy.",
      content: `The useful question is not whether to use AI. It is whether the technology makes the customer experience clearer, faster, or more trustworthy.

Tools are easy to get excited about. The harder work is knowing which part of the business is actually slow, opaque, or expensive — and being honest about whether software can change that.

When technology is in service of a real operating problem, it stops being a demo and starts being leverage.

That is the standard I try to hold: not novelty, but usefulness at the point where the business meets the customer.`,
      coverImage: "/images/venture-alnex.png",
      categoryId: "cat_tech",
      tags: ["technology", "ai", "operations"],
      publishedAt: "2026-07-22T10:00:00.000Z",
      seoTitle: "Technology should make the business more itself",
      seoDescription: "A note on using technology in service of real operating problems.",
      status: "published",
      createdAt: "2026-07-22T10:00:00.000Z",
      updatedAt: "2026-07-22T10:00:00.000Z",
    },
  ],
  ventures: [
    {
      id: "venture_alnex",
      name: "Alnex.ai",
      slug: "alnex-ai",
      role: "",
      description:
        "A technology platform focused on making mortgage underwriting faster, more transparent and scalable.",
      category: "AI × Mortgage × Automation",
      websiteUrl: "https://alnex.ai",
      startYear: 2026,
      status: "building",
      logoUrl: null,
      heroImage: "/images/venture-alnex.png",
      gallery: [],
      featured: true,
      sortOrder: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "venture_hyperkidz",
      name: "Hyper Kidz",
      slug: "hyper-kidz",
      role: "",
      description:
        "A high-energy indoor play and entertainment concept built around experiences for children and families.",
      category: "Play × Family × Franchising",
      websiteUrl: "https://hyperkidz.com",
      startYear: 2018,
      status: "active",
      logoUrl: null,
      heroImage: "/images/venture-hyperkidz.png",
      gallery: [],
      featured: true,
      sortOrder: 2,
      createdAt: now,
      updatedAt: now,
    },
  ],
  timeline: [
    {
      id: "tl_2018",
      year: "2018",
      title: "Hyper Kidz",
      description: "Started Hyper Kidz, an indoor play concept for families.",
      ventureId: "venture_hyperkidz",
      sortOrder: 1,
    },
    {
      id: "tl_2026",
      year: "2026",
      title: "Alnex.ai",
      description: "Working on Alnex.ai, focused on mortgage technology.",
      ventureId: "venture_alnex",
      sortOrder: 2,
    },
  ],
  newsletters: [
    {
      id: "nl_welcome",
      subject: "Occasional notes",
      previewText: "A short note on work, strategy, and what I'm paying attention to.",
      content:
        "Thanks for being here.\n\nI'll write occasionally about business, technology, and things I'm learning in the work.\n\n— Chinna",
      status: "draft",
      scheduledAt: null,
      sentAt: null,
      recipientCount: 0,
      deliveredCount: 0,
      failedCount: 0,
      lastError: null,
      createdAt: now,
      updatedAt: now,
    },
  ],
  subscribers: [],
  messages: [],
  speaking: [],
  media: [
    {
      id: "media_portrait",
      filename: "chinna-portrait-hero.png",
      url: "/images/chinna-portrait-hero.png",
      altText: "Portrait of Chinna Gudapati",
      mimeType: "image/png",
      size: 0,
      usage: "Homepage hero",
      createdAt: now,
    },
    {
      id: "media_thought",
      filename: "chinna-portrait-thought.png",
      url: "/images/chinna-portrait-thought.png",
      altText: "Editorial portrait",
      mimeType: "image/png",
      size: 0,
      usage: "Thoughts",
      createdAt: now,
    },
    {
      id: "media_about_space",
      filename: "chinna-about-space.png",
      url: "/images/chinna-about-space.png",
      altText: "Bright indoor environment",
      mimeType: "image/png",
      size: 0,
      usage: "About",
      createdAt: now,
    },
    {
      id: "media_about_human",
      filename: "chinna-about-human.png",
      url: "/images/chinna-about-human.png",
      altText: "Conversation in natural light",
      mimeType: "image/png",
      size: 0,
      usage: "About",
      createdAt: now,
    },
    {
      id: "media_alnex",
      filename: "venture-alnex.png",
      url: "/images/venture-alnex.png",
      altText: "Alnex workspace",
      mimeType: "image/png",
      size: 0,
      usage: "Ventures",
      createdAt: now,
    },
    {
      id: "media_hk",
      filename: "venture-hyperkidz.png",
      url: "/images/venture-hyperkidz.png",
      altText: "Hyper Kidz environment",
      mimeType: "image/png",
      size: 0,
      usage: "Ventures",
      createdAt: now,
    },
  ],
  activity: [
    {
      id: "act_seed",
      label: "Site content initialized",
      createdAt: now,
    },
  ],
};
