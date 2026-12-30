import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../core/i18n.dart';
import '../../core/theme.dart';
import '../../core/widgets.dart';
import '../home/home_screen.dart';
import 'course_screens.dart';

/// The official course's free lessons, built into the app so they play without an
/// account and before the API is online. The same course is published on the
/// server by backend/prisma/masterclass.ts; once the catalogue lists it, the
/// Home card opens that course instead.
const masterclassTitle = 'Professional Digital Marketing Masterclass';
const _cover = 'assets/courses/dm-masterclass-cover.jpg';
const _repo = 'https://raw.githubusercontent.com/rahianalam/tech.dropoutit';

typedef MasterclassLesson = ({String title, String url, int minutes, List<(String, String)> points});

/// Each video is pinned to the commit that added its current file, so its link never changes.
const masterclassLessons = <MasterclassLesson>[
  (
    title: 'Lesson 1.1: What is Digital Marketing?',
    url: '$_repo/a152133a2449d013ea23e2e785e8a50f1805ad0d/content/dm-masterclass/lesson-1-1/dm-masterclass-lesson-1-1.mp4',
    minutes: 18,
    points: [
      ('What digital marketing is, in plain English', 'ডিজিটাল মার্কেটিং কী, সহজ ভাষায়'),
      ('How it turns strangers into customers', 'কীভাবে অচেনা মানুষ কাস্টমার হয়'),
      ('The seven major channels', 'প্রধান সাতটি চ্যানেল'),
      ('How a restaurant uses them together', 'একটি রেস্টুরেন্ট কীভাবে সব একসাথে কাজে লাগায়'),
    ],
  ),
  (
    title: 'Lesson 1.2: Traditional Marketing vs Digital Marketing',
    url: '$_repo/a152133a2449d013ea23e2e785e8a50f1805ad0d/content/dm-masterclass/lesson-1-2/dm-masterclass-lesson-1-2.mp4',
    minutes: 19,
    points: [
      ('What each approach is, and where it is strong', 'কোন পদ্ধতি কী, আর কোথায় শক্তিশালী'),
      ('Six major differences, side by side', 'পাশাপাশি ছয়টি বড় পার্থক্য'),
      ('How to read CTR, CPL and ROAS', 'CTR, CPL ও ROAS কীভাবে বুঝবেন'),
      ('How to combine both in one strategy', 'দুটিকে কীভাবে এক পরিকল্পনায় মেলাবেন'),
    ],
  ),
  (
    title: 'Lesson 1.3: Types of Digital Marketing',
    url: '$_repo/a152133a2449d013ea23e2e785e8a50f1805ad0d/content/dm-masterclass/lesson-1-3/dm-masterclass-lesson-1-3.mp4',
    minutes: 22,
    points: [
      ('The eight major types of digital marketing', 'ডিজিটাল মার্কেটিংয়ের প্রধান আটটি ধরন'),
      ('What each one is best for', 'কোনটি কোন কাজে সবচেয়ে ভালো'),
      ('How to measure each one', 'প্রতিটির ফলাফল কীভাবে মাপবেন'),
      ('How they work together in one strategy', 'এক পরিকল্পনায় সবগুলো কীভাবে একসাথে কাজ করে'),
    ],
  ),
  (
    title: 'Lesson 1.4: How Digital Marketing Works',
    url: '$_repo/a152133a2449d013ea23e2e785e8a50f1805ad0d/content/dm-masterclass/lesson-1-4/dm-masterclass-lesson-1-4.mp4',
    minutes: 23,
    points: [
      ('How to set a clear business objective', 'কীভাবে স্পষ্ট ব্যবসায়িক লক্ষ্য ঠিক করবেন'),
      ('How to know your audience and choose channels', 'কীভাবে অডিয়েন্স চিনবেন ও চ্যানেল বাছাই করবেন'),
      ('How visitors become leads, customers and sales', 'ভিজিটর কীভাবে লিড, কাস্টমার ও বিক্রিতে পরিণত হয়'),
      ('How to measure results and improve them', 'কীভাবে ফলাফল মাপবেন ও উন্নত করবেন'),
    ],
  ),
  (
    title: 'Lesson 1.5: B2B vs B2C Marketing',
    url: '$_repo/bb64e32ea025e7a3bd5eca655cec4e4c63250348/content/dm-masterclass/lesson-1-5/dm-masterclass-lesson-1-5.mp4',
    minutes: 23,
    points: [
      ('What B2B and B2C mean, with everyday examples', 'B2B ও B2C কী, পরিচিত উদাহরণসহ'),
      ('Six key differences in one comparison table', 'এক তুলনা-ছকে ছয়টি মূল পার্থক্য'),
      ('How business buyers and consumers decide', 'ব্যবসায়িক ক্রেতা ও সাধারণ ক্রেতা কীভাবে সিদ্ধান্ত নেন'),
      ('How to build a strategy for each model', 'প্রতিটি মডেলের জন্য কীভাবে কৌশল তৈরি করবেন'),
    ],
  ),
  (
    title: 'Lesson 1.6: Digital Marketing Channels Explained',
    url: '$_repo/de580fa34068adf5b6f5f8f105893587e4fb56a4/content/dm-masterclass/lesson-1-6/dm-masterclass-lesson-1-6.mp4',
    minutes: 22,
    points: [
      ('Owned, paid and earned media, with real examples', 'ওনড, পেইড ও আর্নড মিডিয়া, বাস্তব উদাহরণসহ'),
      ('Eight major channels and how they overlap', 'আটটি প্রধান চ্যানেল ও তাদের মিল'),
      ('How a fashion store combines all three', 'একটি ফ্যাশন স্টোর কীভাবে তিনটিই একসাথে ব্যবহার করে'),
      ('Five questions for choosing the right channels', 'সঠিক চ্যানেল বাছাইয়ের পাঁচটি প্রশ্ন'),
    ],
  ),
  (
    title: 'Lesson 1.7: Digital Marketing Career Opportunities',
    url: '$_repo/466ace0ffe19607bc27cd4395966e5affcd2dd51/content/dm-masterclass/lesson-1-7/dm-masterclass-lesson-1-7.mp4',
    minutes: 22,
    points: [
      ('Ten career paths and what each one does', 'দশটি পেশা ও প্রতিটির কাজ'),
      ('Freelance, remote, agency and in-house work compared', 'ফ্রিল্যান্স, রিমোট, এজেন্সি ও ইন-হাউস কাজের তুলনা'),
      ('Eight sections of a professional portfolio', 'পেশাদার পোর্টফোলিওর আটটি অংশ'),
      ('A seven-stage roadmap from learner to professional', 'শিক্ষার্থী থেকে পেশাদার হওয়ার সাত ধাপের রোডম্যাপ'),
    ],
  ),
  (
    title: 'Lesson 1.8: Understanding the Marketing Funnel',
    url: '$_repo/36fa849ea2a0b7b2a9984b7029d19a74d3aa6bec/content/dm-masterclass/lesson-1-8/dm-masterclass-lesson-1-8.mp4',
    minutes: 25,
    points: [
      ('What TOFU, MOFU and BOFU mean', 'TOFU, MOFU ও BOFU কী'),
      ('Which content fits each stage', 'কোন ধাপে কোন কনটেন্ট মানায়'),
      ('A complete customer journey, step by step', 'একজন ক্রেতার পুরো যাত্রা, ধাপে ধাপে'),
      ('How to build a funnel plan with KPIs', 'KPI-সহ ফানেল প্ল্যান কীভাবে বানাবেন'),
    ],
  ),
  (
    title: 'Lesson 1.8 (বাংলা): Marketing Funnel সহজ ভাষায়',
    url: '$_repo/36fa849ea2a0b7b2a9984b7029d19a74d3aa6bec/content/dm-masterclass/lesson-1-8-bn/dm-masterclass-lesson-1-8-bn.mp4',
    minutes: 27,
    points: [
      ('What TOFU, MOFU and BOFU mean', 'TOFU, MOFU ও BOFU কী'),
      ('Which content fits each stage', 'কোন ধাপে কোন কনটেন্ট মানায়'),
      ('A complete customer journey, step by step', 'একজন ক্রেতার পুরো যাত্রা, ধাপে ধাপে'),
      ('How to build a funnel plan with KPIs', 'KPI-সহ ফানেল প্ল্যান কীভাবে বানাবেন'),
    ],
  ),
  (
    title: 'Lesson 2.1: Understanding Marketing Strategy and Business Fundamentals',
    url: '$_repo/cf61c5fda4a3559fb704882e6eac69b828a1d21a/content/dm-masterclass/lesson-2-1/dm-masterclass-lesson-2-1.mp4',
    minutes: 25,
    points: [
      ('How a business creates value and earns money', 'একটি ব্যবসা কীভাবে মূল্য তৈরি করে ও আয় করে'),
      ('How to set clear, measurable objectives', 'পরিষ্কার, মাপা যায় এমন লক্ষ্য কীভাবে ঠিক করবেন'),
      ('Target audience, value proposition, business models and SWOT', 'Target Audience, Value Proposition, Business Model ও SWOT'),
      ('How to write a complete strategy document', 'পুরো একটি কৌশলের ডকুমেন্ট কীভাবে লিখবেন'),
    ],
  ),
  (
    title: 'Lesson 2.2: Market Research, Competitor Analysis and Customer Insights',
    url: '$_repo/fd6a5553cb3971f5e200e92dc047d5ce7291e439/content/dm-masterclass/lesson-2-2/dm-masterclass-lesson-2-2.mp4',
    minutes: 30,
    points: [
      ('Primary and secondary research, and the four ways to segment a market', 'Primary ও Secondary Research, আর বাজারকে ভাগ করার চারটি উপায়'),
      ('How to find and compare direct and indirect competitors', 'সরাসরি ও পরোক্ষ প্রতিযোগী কীভাবে খুঁজবেন ও তুলনা করবেন'),
      ('What free and paid research tools can and cannot tell you', 'ফ্রি ও পেইড গবেষণার টুল কী জানাতে পারে, আর কী পারে না'),
      ('How to turn customer pain points into a persona and market gaps', 'ক্রেতার সমস্যা থেকে Persona ও Market Gap কীভাবে বের করবেন'),
    ],
  ),
  (
    title: 'Lesson 2.3: Marketing Goals, KPIs and SMART Objectives',
    url: '$_repo/2a21c41a5bab759848b03190482d9825718dae28/content/dm-masterclass/lesson-2-3/dm-masterclass-lesson-2-3.mp4',
    minutes: 32,
    points: [
      ('How marketing goals support business goals', 'মার্কেটিংয়ের লক্ষ্য কীভাবে ব্যবসার লক্ষ্যকে সাহায্য করে'),
      ('How to write SMART objectives with a baseline, a target and a deadline', 'Baseline, Target ও সময়সীমা দিয়ে SMART Objective কীভাবে লিখবেন'),
      ('Ten important KPIs with formulas, and why ROAS is not profit', 'সূত্রসহ দশটি জরুরি KPI, আর ROAS মানে কেন লাভ নয়'),
      ('How to build a KPI dashboard that ends with an action', 'কাজের সিদ্ধান্ত দেয় এমন KPI ড্যাশবোর্ড কীভাবে বানাবেন'),
    ],
  ),
  (
    title: 'Lesson 2.4: Developing a Complete Digital Marketing Strategy',
    url: '$_repo/5e76e11c5b2c12d60c12863f903cc72b04d8a402/content/dm-masterclass/lesson-2-4/dm-masterclass-lesson-2-4.mp4',
    minutes: 37,
    points: [
      ('What a digital marketing strategy is, and how it differs from single activities', 'ডিজিটাল মার্কেটিং স্ট্র্যাটেজি কী, আর আলাদা আলাদা কাজের সঙ্গে এর পার্থক্য কোথায়'),
      ('A nine-step framework, from understanding the business to the action plan', 'ব্যবসা বোঝা থেকে কাজের পরিকল্পনা পর্যন্ত নয় ধাপের কাঠামো'),
      ('How to choose channels, plan the funnel, split a budget and pick KPIs', 'চ্যানেল বাছাই, ফানেল সাজানো, বাজেট ভাগ ও KPI ঠিক করার উপায়'),
      ('How to build a 90-day action plan, with a full example strategy', 'পুরো একটি উদাহরণসহ ৯০ দিনের কাজের পরিকল্পনা কীভাবে বানাবেন'),
    ],
  ),
  (
    title: 'Lesson 2.5: Website Fundamentals – Building a High-Converting Website',
    url: '$_repo/4f00b7e6445375b26a486fcedf6d95bfd97f36db/content/dm-masterclass/lesson-2-5/dm-masterclass-lesson-2-5.mp4',
    minutes: 36,
    points: [
      ('How websites, domain names, DNS and hosting work', 'ওয়েবসাইট, ডোমেইন, DNS ও হোস্টিং কীভাবে কাজ করে'),
      ('The difference between UX and UI, and how responsive design works', 'UX ও UI-এর পার্থক্য, আর রেসপন্সিভ ডিজাইন কীভাবে কাজ করে'),
      ('How to test speed and Core Web Vitals with Lighthouse in Chrome', 'Chrome-এর Lighthouse দিয়ে গতি ও Core Web Vitals পরীক্ষার উপায়'),
      ('How to build a landing page and do a 12-step website audit', 'ল্যান্ডিং পেজের গঠন আর ১২ ধাপে ওয়েবসাইট অডিট করার উপায়'),
    ],
  ),
  (
    title: 'Lesson 2.6: Website Platforms and CMS – WordPress, Shopify, Webflow and Website Builders',
    url: '$_repo/40cd87f41bafd23943394853bb7550f3877a7cc5/content/dm-masterclass/lesson-2-6/dm-masterclass-lesson-2-6.mp4',
    minutes: 35,
    points: [
      ('What a CMS is, and the daily work in a real WordPress dashboard', 'CMS কী, আর আসল WordPress ড্যাশবোর্ডে প্রতিদিনের কাজ'),
      ('When Shopify, Webflow, Wix or Squarespace fits, and their limitations', 'Shopify, Webflow, Wix বা Squarespace কখন মানায়, আর তাদের সীমাবদ্ধতা'),
      ('How to plan the structure of a website before choosing a tool', 'টুল বাছার আগে ওয়েবসাইটের কাঠামো পরিকল্পনার উপায়'),
      ('A framework to recommend the right platform to a client', 'ক্লায়েন্টকে সঠিক প্ল্যাটফর্ম সুপারিশ করার একটি কাঠামো'),
    ],
  ),
  (
    title: 'Lesson 2.7: Website Planning, Wireframes and Landing Page Structure',
    url: '$_repo/8a187516c094a0239331d345629ccf712a5fd7b6/content/dm-masterclass/lesson-2-7/dm-masterclass-lesson-2-7.mp4',
    minutes: 35,
    points: [
      ('How to turn business requirements into goals, user actions and conversions', 'ব্যবসার চাহিদা থেকে লক্ষ্য, ইউজার অ্যাকশন ও কনভার্সন ঠিক করার উপায়'),
      ('How to draw a sitemap, step by step in the real diagrams.net', 'আসল diagrams.net টুলে ধাপে ধাপে সাইটম্যাপ আঁকা'),
      ('How to build a homepage wireframe with ten sections', 'দশটি সেকশন দিয়ে হোমপেজের ওয়্যারফ্রেম তৈরি'),
      ('How to structure a landing page for computers and phones', 'কম্পিউটার ও মোবাইলের জন্য ল্যান্ডিং পেজের গঠন'),
    ],
  ),
  (
    title: 'Lesson 2.8: Website Development Basics and WordPress Practical Setup',
    url: '$_repo/42d7966cdeda1c8863b569556358102185542750/content/dm-masterclass/lesson-2-8/dm-masterclass-lesson-2-8.mp4',
    minutes: 44,
    points: [
      ('How WordPress works: core, database, theme, plugins, media and hosting', 'WordPress কীভাবে কাজ করে: কোর, ডেটাবেস, থিম, প্লাগিন, মিডিয়া ও হোস্টিং'),
      ('How to install WordPress, step by step in a real installation', 'আসল ইনস্টলেশনে ধাপে ধাপে WordPress সেটআপ'),
      ('How to choose a theme and only the necessary plugins', 'থিম ও শুধু দরকারি প্লাগিন বেছে নেওয়া'),
      ('How to create pages, a menu, basic SEO settings and a tested backup', 'পেজ, মেনু, বেসিক SEO সেটিংস ও পরীক্ষিত ব্যাকআপ তৈরি'),
    ],
  ),
  (
    title: 'Lesson 2.9: Website Analytics, GA4 and Google Search Console Fundamentals',
    url: '$_repo/a7156c79cd7939ce34cbfe0ab6ca123add7568e5/content/dm-masterclass/lesson-2-9/dm-masterclass-lesson-2-9.mp4',
    minutes: 36,
    points: [
      ('How GA4 works: account, property, data stream, tag and events', 'GA4 কীভাবে কাজ করে: অ্যাকাউন্ট, প্রপার্টি, ডেটা স্ট্রিম, ট্যাগ ও ইভেন্ট'),
      ('How to read users, sessions, engagement, key events and channels', 'ইউজার, সেশন, এনগেজমেন্ট, কি ইভেন্ট ও চ্যানেল পড়ার নিয়ম'),
      ('How Search Console shows clicks, impressions, CTR and position', 'Search Console-এ ক্লিক, ইমপ্রেশন, CTR ও পজিশন বোঝা'),
      ('How to turn data into a clear recommendation, and respect privacy', 'ডেটা থেকে পরিষ্কার পরামর্শ তৈরি ও গোপনীয়তা রক্ষা'),
    ],
  ),
  (
    title: 'Lesson 2.10: Website Performance, Core Web Vitals and Technical Optimisation',
    url: '$_repo/b987e27dd4495cc1b86cf5d5279b963eeb6742eb/content/dm-masterclass/lesson-2-10/dm-masterclass-lesson-2-10.mp4',
    minutes: 35,
    points: [
      ('What LCP, INP and CLS measure, and their good values', 'LCP, INP ও CLS কী মাপে এবং ভালো মান কত'),
      ('How to audit a page with PageSpeed Insights and Lighthouse', 'PageSpeed Insights ও Lighthouse দিয়ে পেজ অডিট করা'),
      ('How to make images, scripts and WordPress pages faster', 'ছবি, স্ক্রিপ্ট ও WordPress পেজ দ্রুত করার উপায়'),
      ('Mobile checks, technical SEO basics and clear recommendations', 'মোবাইল যাচাই, টেকনিক্যাল SEO ও পরিষ্কার সুপারিশ'),
    ],
  ),
  (
    title: 'Lesson 3.1: Introduction to Search Engine Optimisation (SEO)',
    url: '$_repo/c2c931db5848635d2cd64fa795c9e5744702bde6/content/dm-masterclass/lesson-3-1/dm-masterclass-lesson-3-1.mp4',
    minutes: 40,
    points: [
      ('What SEO is, and why businesses need it', 'SEO কী, আর ব্যবসার কেন এটি দরকার'),
      ('How search engines crawl, index and rank pages', 'সার্চ ইঞ্জিন কীভাবে পেজ ক্রল, ইনডেক্স ও র‍্যাঙ্ক করে'),
      ('On-page, technical, off-page and local SEO', 'অন-পেজ, টেকনিক্যাল, অফ-পেজ ও লোকাল SEO'),
      ('Search intent, honest methods and essential tools', 'সার্চ ইনটেন্ট, সৎ পদ্ধতি ও দরকারি টুল'),
    ],
  ),
];

String _bn(int n) => '$n'.split('').map((d) => '০১২৩৪৫৬৭৮৯'[int.parse(d)]).join();

class MasterclassCard extends ConsumerWidget {
  const MasterclassCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final newest = ref.watch(coursesProvider(HomeScreen.newest)).value ?? const [];
    final live = newest.cast<Map<String, dynamic>>().where((c) => c['title'] == masterclassTitle).firstOrNull;
    final text = Theme.of(context).textTheme;
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      SectionHeader(t('Free lessons', 'ফ্রি লেসন'), subtitle: t('Watch now, no account needed', 'এখনই দেখুন, অ্যাকাউন্ট লাগবে না')),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16),
        child: Card(
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: () => context.push(live == null ? '/masterclass' : '/courses/${live['id']}'),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Stack(children: [
                AspectRatio(aspectRatio: 16 / 9, child: Image.asset(_cover, fit: BoxFit.cover, width: double.infinity)),
                const Positioned(right: 12, bottom: 12, child: Icon(Icons.play_circle_fill_rounded, size: 56, color: Colors.white)),
              ]),
              Padding(
                padding: const EdgeInsets.all(14),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(masterclassTitle, style: text.titleMedium),
                  const SizedBox(height: 4),
                  Text(
                    t('Modules 01–03 · ${masterclassLessons.length} video lessons', 'মডিউল ০১–০৩ · ${_bn(masterclassLessons.length)}টি ভিডিও লেসন'),
                    style: text.bodySmall,
                  ),
                ]),
              ),
            ]),
          ),
        ),
      ),
    ]);
  }
}

class MasterclassScreen extends StatefulWidget {
  const MasterclassScreen({super.key});

  @override
  State<MasterclassScreen> createState() => _MasterclassScreenState();
}

class _MasterclassScreenState extends State<MasterclassScreen> {
  int _current = 0;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final scheme = Theme.of(context).colorScheme;
    final lesson = masterclassLessons[_current];
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Brand.tealDeep,
        foregroundColor: Colors.white,
        title: const Text(masterclassTitle, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 16, color: Colors.white)),
      ),
      // The player stays in view while the lesson list scrolls; on a wide or
      // rotated screen it is capped so the list keeps its space.
      body: Column(children: [
        ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * .55),
          child: LessonPlayer(key: ValueKey(lesson.url), url: lesson.url, onProgress: (_, _) {}),
        ),
        Expanded(
          child: ListView(padding: const EdgeInsets.all(16), children: [
            Text(_module(lesson), style: text.labelMedium?.copyWith(color: scheme.primary)),
            const SizedBox(height: 4),
            Text(lesson.title, style: text.titleLarge),
            const SizedBox(height: 4),
            Text(_length(lesson, subtitles: true), style: text.bodySmall),
            const SizedBox(height: 16),
            Text(t('What you will learn', 'যা শিখবেন'), style: text.titleMedium),
            const SizedBox(height: 8),
            for (final (en, bn) in lesson.points)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Icon(Icons.check_circle_rounded, size: 20, color: Brand.success),
                  const SizedBox(width: 10),
                  Expanded(child: Text(t(en, bn))),
                ]),
              ),
            const SizedBox(height: 16),
            Text(t('All lessons', 'সব লেসন'), style: text.titleMedium),
            const SizedBox(height: 8),
            for (final (i, l) in masterclassLessons.indexed)
              Card(
                clipBehavior: Clip.antiAlias,
                child: ListTile(
                  selected: i == _current,
                  leading: Icon(i == _current ? Icons.play_circle_fill_rounded : Icons.play_circle_outline_rounded),
                  title: Text(l.title),
                  subtitle: Text(_length(l)),
                  onTap: () => setState(() => _current = i),
                ),
              ),
          ]),
        ),
      ]),
    );
  }

  String _module(MasterclassLesson l) => switch (l.title.substring(7, 9)) {
    '3.' => 'Module 03: SEO Fundamentals and Keyword Research',
    '2.' => 'Module 02: Marketing Strategy and Business Fundamentals',
    _ => 'Module 01: Introduction to Digital Marketing',
  };

  String _length(MasterclassLesson l, {bool subtitles = false}) {
    final bangla = l.title.contains('(বাংলা)');
    return t(
      '${l.minutes} min${subtitles ? ' · ${bangla ? 'Bangla' : 'English'}, with subtitles' : ''}',
      '${_bn(l.minutes)} মিনিট${subtitles ? ' · ${bangla ? 'বাংলা' : 'ইংরেজি'}, সাবটাইটেলসহ' : ''}',
    );
  }
}
