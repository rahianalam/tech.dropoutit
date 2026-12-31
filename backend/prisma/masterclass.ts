/**
 * Publishes the official "Professional Digital Marketing Masterclass" under the admin's profile.
 *
 *   npm run seed:masterclass                              (local)
 *   docker compose exec api node dist/seed/masterclass.js (server, after seed.js made the admin)
 *
 * Safe to run again: it adds what is missing and leaves everything edited in the admin panel alone.
 * The lessons play from this public repository, each pinned to the commit that added its current file. To serve one from your own
 * storage instead, upload the same file on the lesson in the admin panel (Admin, Courses, Edit).
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const file = (commit: string, path: string) => `https://raw.githubusercontent.com/rahianalam/tech.dropoutit/${commit}/content/dm-masterclass/${path}`;
const LESSON_1_1 = 'a152133a2449d013ea23e2e785e8a50f1805ad0d';
const LESSON_1_2 = 'a152133a2449d013ea23e2e785e8a50f1805ad0d';
const LESSON_1_3 = 'a152133a2449d013ea23e2e785e8a50f1805ad0d';
const LESSON_1_4 = 'a152133a2449d013ea23e2e785e8a50f1805ad0d';
const LESSON_1_5 = 'bb64e32ea025e7a3bd5eca655cec4e4c63250348';
const LESSON_1_6 = 'de580fa34068adf5b6f5f8f105893587e4fb56a4';
const LESSON_1_7 = '466ace0ffe19607bc27cd4395966e5affcd2dd51';
const LESSON_1_8 = '36fa849ea2a0b7b2a9984b7029d19a74d3aa6bec';
const LESSON_2_1 = 'cf61c5fda4a3559fb704882e6eac69b828a1d21a';
const LESSON_2_2 = 'fd6a5553cb3971f5e200e92dc047d5ce7291e439';
const LESSON_2_3 = '2a21c41a5bab759848b03190482d9825718dae28';
const LESSON_2_4 = '5e76e11c5b2c12d60c12863f903cc72b04d8a402';
const LESSON_2_5 = '4f00b7e6445375b26a486fcedf6d95bfd97f36db';
const LESSON_2_6 = '40cd87f41bafd23943394853bb7550f3877a7cc5';
const LESSON_2_7 = '8a187516c094a0239331d345629ccf712a5fd7b6';
const LESSON_2_8 = '42d7966cdeda1c8863b569556358102185542750';
const LESSON_2_9 = 'a7156c79cd7939ce34cbfe0ab6ca123add7568e5';
const LESSON_2_10 = 'b987e27dd4495cc1b86cf5d5279b963eeb6742eb';
const LESSON_3_1 = 'c2c931db5848635d2cd64fa795c9e5744702bde6';
const TITLE = 'Professional Digital Marketing Masterclass';

const modules = [
  {
    title: 'Module 01: Introduction to Digital Marketing',
    lessons: [
      {
        title: 'Lesson 1.1: What is Digital Marketing?',
        mediaKey: file(LESSON_1_1, 'lesson-1-1/dm-masterclass-lesson-1-1.mp4'),
        durationSec: 1080,
        content:
          'What digital marketing is, how it turns strangers into customers, its seven major channels, and how a London restaurant uses SEO, paid advertising, social media and its website together to win a booking.',
      },
      {
        title: 'Lesson 1.2: Traditional Marketing vs Digital Marketing',
        mediaKey: file(LESSON_1_2, 'lesson-1-2/dm-masterclass-lesson-1-2.mp4'),
        durationSec: 1168,
        content:
          'What traditional and digital marketing each do well, six major differences, a fashion launch planned both ways, how to read CTR, conversion rate, CPL and ROAS, and how to combine both in one integrated strategy.',
      },
      {
        title: 'Lesson 1.3: Types of Digital Marketing',
        mediaKey: file(LESSON_1_3, 'lesson-1-3/dm-masterclass-lesson-1-3.mp4'),
        durationSec: 1325,
        content:
          'The eight major types of digital marketing: SEO, Google Ads, social media, content, email, video, influencer and affiliate marketing. What each is best for, how to measure it, and how an online electronics shop combines all eight in one strategy.',
      },
      {
        title: 'Lesson 1.4: How Digital Marketing Works',
        mediaKey: file(LESSON_1_4, 'lesson-1-4/dm-masterclass-lesson-1-4.mp4'),
        durationSec: 1400,
        content:
          'The complete digital marketing process, from a clear business objective to audience research, channel selection, marketing assets, website traffic, leads, sales and customer retention, followed through one fictional London plumbing company, with a worked example of conversion rate, cost per lead and customer acquisition cost.',
      },
      {
        title: 'Lesson 1.5: B2B vs B2C Marketing',
        mediaKey: file(LESSON_1_5, 'lesson-1-5/dm-masterclass-lesson-1-5.mp4'),
        durationSec: 1407,
        content:
          'What business-to-business and business-to-consumer marketing mean, six key differences in one comparison table, how each type of buyer decides, and a complete example strategy for each: a fictional SEO agency and a fictional fashion brand, followed by a side-by-side case study.',
      },
      {
        title: 'Lesson 1.6: Digital Marketing Channels Explained',
        mediaKey: file(LESSON_1_6, 'lesson-1-6/dm-masterclass-lesson-1-6.mp4'),
        durationSec: 1324,
        content:
          'What a marketing channel is, how owned, paid and earned media differ and work together, eight major digital channels, a complete case study of a fictional online fashion store, and five questions for choosing the right channels.',
      },
      {
        title: 'Lesson 1.7: Digital Marketing Career Opportunities',
        mediaKey: file(LESSON_1_7, 'lesson-1-7/dm-masterclass-lesson-1-7.mp4'),
        durationSec: 1351,
        content:
          'Ten digital marketing roles and their daily work, freelancing, remote and agency careers, how to build an honest portfolio, the technical and professional skills employers look for, and a seven-stage career roadmap.',
      },
      {
        title: 'Lesson 1.8: Understanding the Marketing Funnel',
        mediaKey: file(LESSON_1_8, 'lesson-1-8/dm-masterclass-lesson-1-8.mp4'),
        durationSec: 1513,
        content:
          'TOFU, MOFU and BOFU explained, the content and KPIs that fit each stage, retention and advocacy, one customer journey from first search to recommendation, and a funnel plan built on screen. Assignment: build a marketing funnel for a business.',
      },
      {
        title: 'Lesson 1.8 (বাংলা): Marketing Funnel সহজ ভাষায়',
        mediaKey: file(LESSON_1_8, 'lesson-1-8-bn/dm-masterclass-lesson-1-8-bn.mp4'),
        durationSec: 1651,
        content:
          'বাংলা ভাষায় TOFU, MOFU ও BOFU, প্রতিটি ধাপের কনটেন্ট ও KPI, Retention ও Advocacy, একজন ক্রেতার পুরো যাত্রা, আর স্ক্রিনে একটি ফানেল প্ল্যান তৈরি। অ্যাসাইনমেন্ট: একটি ব্যবসার জন্য Marketing Funnel তৈরি করুন।',
      },
    ],
  },
  {
    title: 'Module 02: Marketing Strategy and Business Fundamentals',
    lessons: [
      {
        title: 'Lesson 2.1: Understanding Marketing Strategy and Business Fundamentals',
        mediaKey: file(LESSON_2_1, 'lesson-2-1/dm-masterclass-lesson-2-1.mp4'),
        durationSec: 1528,
        content:
          'How a business works and earns, what a marketing strategy is, measurable objectives, target audiences and personas, the Unique Value Proposition, business models, SWOT analysis, and a full strategy document built on screen. Assignment: create a basic business marketing strategy.',
      },
      {
        title: 'Lesson 2.2: Market Research, Competitor Analysis and Customer Insights',
        mediaKey: file(LESSON_2_2, 'lesson-2-2/dm-masterclass-lesson-2-2.mp4'),
        durationSec: 1816,
        content:
          'Primary and secondary research, target market segmentation, direct and indirect competitors, practical research tools and their limits, customer insights and pain points, personas, market gaps, and a full research case study. Assignment: conduct a market and competitor analysis.',
      },
      {
        title: 'Lesson 2.3: Marketing Goals, KPIs and SMART Objectives',
        mediaKey: file(LESSON_2_3, 'lesson-2-3/dm-masterclass-lesson-2-3.mp4'),
        durationSec: 1947,
        content:
          'Business goals and marketing goals, SMART objectives, ten important KPIs with formulas, vanity and meaningful metrics, KPIs by channel, a KPI dashboard in a spreadsheet, and the fictional TechZone case study. Assignment: build a marketing goals and KPI framework.',
      },
      {
        title: 'Lesson 2.4: Developing a Complete Digital Marketing Strategy',
        mediaKey: file(LESSON_2_4, 'lesson-2-4/dm-masterclass-lesson-2-4.mp4'),
        durationSec: 2243,
        content:
          'What a digital marketing strategy is and a nine-step framework to build one: business understanding, research, audience and personas, SMART objectives, channels, the integrated funnel, budget, KPIs with tracking, and a 90-day action plan, with the fictional Online Learning Hub case study. Assignment: create a complete digital marketing strategy.',
      },
      {
        title: 'Lesson 2.5: Website Fundamentals – Building a High-Converting Website',
        mediaKey: file(LESSON_2_5, 'lesson-2-5/dm-masterclass-lesson-2-5.mp4'),
        durationSec: 2189,
        content:
          'What a website is and how it works: domain names, DNS and hosting, website types and structure, UX and UI, responsive and mobile-friendly design, speed and Core Web Vitals, landing pages, calls to action and content structure, with real browser recordings of fictional demonstration websites and a 12-step audit. Assignment: conduct a professional website audit.',
      },
      {
        title: 'Lesson 2.6: Website Platforms and CMS – WordPress, Shopify, Webflow and Website Builders',
        mediaKey: file(LESSON_2_6, 'lesson-2-6/dm-masterclass-lesson-2-6.mp4'),
        durationSec: 2111,
        content:
          'What a CMS is, types of website platforms, WordPress, Shopify, Webflow, Wix, Squarespace and custom development, their typical uses, costs and limitations, planning a website structure, CMS and SEO, and a framework to choose the right platform. With real recordings of WordPress 7.2; other tools are labelled demonstrations. Assignment: write a platform recommendation report.',
      },
      {
        title: 'Lesson 2.7: Website Planning, Wireframes and Landing Page Structure',
        mediaKey: file(LESSON_2_7, 'lesson-2-7/dm-masterclass-lesson-2-7.mp4'),
        durationSec: 2117,
        content:
          'Website planning and objectives, primary and secondary user actions, sitemaps and navigation, low, mid and high fidelity wireframes, a homepage wireframe section by section, landing page anatomy, mobile structure, the customer journey and a case study. With real recordings of diagrams.net; the websites are fictional demonstrations. Assignment: create a website sitemap and wireframe.',
      },
      {
        title: 'Lesson 2.8: Website Development Basics and WordPress Practical Setup',
        mediaKey: file(LESSON_2_8, 'lesson-2-8/dm-masterclass-lesson-2-8.mp4'),
        durationSec: 2621,
        content:
          'WordPress architecture, domain, hosting, database and SSL, a complete installation, the dashboard and basic settings, themes, plugins, essential pages in the block editor, navigation menus, basic SEO, security, backup and restore, and the launch checklist. With real recordings of WordPress 7.2 on a test computer; the agency is fictional. Assignment: build a basic WordPress business website.',
      },
      {
        title: 'Lesson 2.9: Website Analytics, GA4 and Google Search Console Fundamentals',
        mediaKey: file(LESSON_2_9, 'lesson-2-9/dm-masterclass-lesson-2-9.mp4'),
        durationSec: 2186,
        content:
          'What website analytics is, from data to metrics, insights and actions, the structure of GA4, event-based measurement, essential metrics, acquisition channels, reports, Google Search Console with property types, verification and sitemaps, clicks, impressions, CTR and average position, GA4 compared with Search Console, a business analysis, data quality and privacy. GA4 and Search Console are shown as labelled drawings; the live measurement is recorded in the real tool Matomo on a test computer, with fictional visits. Assignment: prepare a basic website analytics and search performance report.',
      },
      {
        title: 'Lesson 2.10: Website Performance, Core Web Vitals and Technical Optimisation',
        mediaKey: file(LESSON_2_10, 'lesson-2-10/dm-masterclass-lesson-2-10.mp4'),
        durationSec: 2112,
        content:
          'Why website performance matters, how a page loads, the factors that affect it, Core Web Vitals (LCP, INP and CLS) with their thresholds, lab data and field data, Google PageSpeed Insights, Lighthouse, mobile responsiveness, optimisation of images, caching, CDN, CSS, JavaScript, hosting and fonts, WordPress performance and technical SEO fundamentals. Recorded with fictional practice websites in real Chrome and WordPress; the report screens of PageSpeed Insights are labelled drawings. Assignment: audit a website that you own or have permission to audit, and write five practical recommendations.',
      },
    ],
  },
  {
    title: 'Module 03: SEO Fundamentals and Keyword Research',
    lessons: [
      {
        title: 'Lesson 3.1: Introduction to Search Engine Optimisation (SEO)',
        mediaKey: file(LESSON_3_1, 'lesson-3-1/dm-masterclass-lesson-3-1.mp4'),
        durationSec: 2407,
        content:
          'What SEO is and why businesses need it, how search engines discover, crawl, render, index and rank pages, how to read a search results page, on-page, technical, off-page and local SEO, how SEO supports business growth, search intent, white hat, black hat and grey hat methods, and essential SEO tools. Recorded with fictional practice websites, real Chrome and the free search engine YaCy; the Google results pages are labelled drawings. Assignment: write a basic SEO overview report for a website that you own or have permission to analyse.',
      },
    ],
  },
];

async function main() {
  const admin = await prisma.user.findFirst({ where: { roles: { some: { role: 'ADMIN' } } }, orderBy: { createdAt: 'asc' } });
  if (!admin) throw new Error('No admin yet. Run the main seed first (ADMIN_EMAIL / ADMIN_PASSWORD).');
  const category = await prisma.category.findUnique({ where: { slug: 'digital-marketing' } });

  const course =
    (await prisma.course.findFirst({ where: { teacherId: admin.id, title: TITLE } })) ??
    (await prisma.course.create({
      data: {
        teacherId: admin.id,
        categoryId: category?.id ?? null,
        title: TITLE,
        subtitle: 'Learn how real businesses use digital channels to win customers and revenue',
        description:
          'A practical, plain-English course for complete beginners. Each lesson explains one idea at a time and shows it working in a realistic business.\n\nNew lessons are added module by module.',
        thumbnailUrl: file(LESSON_1_1, 'lesson-1-1/cover.jpg'),
        // Free while there are only a few lessons. Set the price in the admin panel when more are ready.
        isFree: true,
        pricePaisa: 0,
        level: 'BEGINNER',
        language: 'en',
        status: 'PUBLISHED',
        isFeatured: true,
        publishedAt: new Date(),
        outcomes: [
          'Define digital marketing in plain English',
          'Explain the customer journey from first search to repeat purchase',
          'Name the seven major digital marketing channels and what each does best',
          'Describe how SEO, paid ads, social media and a website work together',
        ],
        requirements: ['No marketing experience needed'],
        audience: ['Complete beginners', 'Small business owners', 'Students who want a marketing career'],
      },
    }));

  for (const [mi, m] of modules.entries()) {
    const section =
      (await prisma.section.findFirst({ where: { courseId: course.id, title: m.title } })) ??
      (await prisma.section.create({ data: { courseId: course.id, title: m.title, position: mi } }));
    for (const [li, l] of m.lessons.entries()) {
      const existing = await prisma.lesson.findFirst({ where: { sectionId: section.id, title: l.title } });
      if (!existing) await prisma.lesson.create({ data: { ...l, sectionId: section.id, position: li, type: 'VIDEO', isPreview: true } });
    }
  }
  console.log(`Course ready: ${TITLE} (${course.id})`);
}

main()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
