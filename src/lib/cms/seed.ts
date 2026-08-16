import type { CmsStore } from "@/lib/types";

const now = "2026-08-15T10:00:00.000Z";

export const seedStore: CmsStore = {
  settings: {
    siteName: "Chinna Gudapati",
    tagline: "A builder of businesses. A strategist at heart. Always thinking about what comes next.",
    heroHeadline: "I build businesses that turn ideas into something bigger.",
    heroSubhead:
      "Entrepreneur and business strategist building across technology, experiences and emerging opportunities.",
    portraitUrl: "/images/chinna-portrait-hero.png",
    footerLine: "Building businesses. Finding opportunities. Sharing what I learn.",
    linkedinUrl: "",
    socialLinks: [],
    aboutHero: "I'm interested in one thing: building something that matters.",
    aboutEntrepreneur:
      "I work at the intersection of ideas and execution — seeing an opportunity, shaping a business around it, and staying close enough to the work to understand what it actually takes to make it real.",
    aboutStrategist:
      "Strategy, for me, is less about a slide and more about a decision. Where is the real opportunity? What needs to be true for this to scale? What should we ignore, even if it looks attractive?",
    aboutOperator:
      "Ideas become businesses when they become systems. I care about the unglamorous work: customer experience, operations, people, and the repeating loops that let something grow without breaking.",
    aboutHuman:
      "I like building. I like learning in public. And I like conversations with people who are trying to make something — not just talk about it.",
    aboutImagePrimary: "/images/chinna-about-space.png",
    aboutImageSecondary: "/images/chinna-about-human.png",
    speakingHeadline: "Conversations about building, scaling and what's next.",
    speakingIntro:
      "I speak with operators, founders and teams about the work of building businesses — from first customers to systems that can scale.",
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
    newsletterHeadline: "Ideas worth thinking about.",
    newsletterIntro:
      "Occasionally, I write about business, strategy, technology, and the lessons that come from building things in the real world.",
    contactHeadline: "Let's build something interesting.",
    contactIntro:
      "Whether you're exploring an idea, looking for strategic perspective, or simply want to connect, I'd love to hear from you.",
    contactEmail: "",
    seoTitle: "Chinna Gudapati — Entrepreneur, Builder & Business Strategist",
    seoDescription:
      "Chinna Gudapati is an entrepreneur and business strategist building businesses across technology, experiences and emerging opportunities.",
    personJobTitle: "Entrepreneur and business strategist",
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
      role: "Founder & CEO",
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
      role: "Founder",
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
      description:
        "Building a new kind of indoor play experience and developing the foundation for a scalable franchise model.",
      ventureId: "venture_hyperkidz",
      sortOrder: 1,
    },
    {
      id: "tl_2026",
      year: "2026",
      title: "Alnex.ai",
      description:
        "Moving into AI-powered business automation and mortgage technology.",
      ventureId: "venture_alnex",
      sortOrder: 2,
    },
  ],
  newsletters: [
    {
      id: "nl_welcome",
      subject: "Ideas worth thinking about",
      previewText: "A short note on building, strategy, and what I'm paying attention to.",
      content:
        "Thanks for being here.\n\nI'll write occasionally about business, strategy, technology, and the lessons that come from building things in the real world.\n\n— Chinna",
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
