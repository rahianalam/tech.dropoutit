import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../core/i18n.dart';
import '../../core/theme.dart';
import '../../core/widgets.dart';
import '../home/home_screen.dart';
import 'course_screens.dart';

/// The official course's first lesson, built into the app so it plays without an
/// account and before the API is online. The same course is published on the
/// server by backend/prisma/masterclass.ts; once the catalogue lists it, the
/// Home card opens that course instead.
const masterclassTitle = 'Professional Digital Marketing Masterclass';
const _cover = 'assets/courses/dm-masterclass-cover.jpg';
const _lessonUrl =
    'https://raw.githubusercontent.com/rahianalam/tech.dropoutit/24597a4fbb50bfe84755a5edbcd97118e3c05860/content/dm-masterclass/lesson-1-1/dm-masterclass-lesson-1-1.mp4';

class MasterclassCard extends ConsumerWidget {
  const MasterclassCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final newest = ref.watch(coursesProvider(HomeScreen.newest)).value ?? const [];
    final live = newest.cast<Map<String, dynamic>>().where((c) => c['title'] == masterclassTitle).firstOrNull;
    final text = Theme.of(context).textTheme;
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      SectionHeader(t('Free lesson', 'ফ্রি লেসন'), subtitle: t('Watch now, no account needed', 'এখনই দেখুন, অ্যাকাউন্ট লাগবে না')),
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
                  Text(t('Lesson 1.1 · What is Digital Marketing? · 18 min', 'লেসন ১.১ · What is Digital Marketing? · ১৮ মিনিট'), style: text.bodySmall),
                ]),
              ),
            ]),
          ),
        ),
      ),
    ]);
  }
}

class MasterclassScreen extends StatelessWidget {
  const MasterclassScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final scheme = Theme.of(context).colorScheme;
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Brand.tealDeep,
        foregroundColor: Colors.white,
        title: const Text(masterclassTitle, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 16, color: Colors.white)),
      ),
      body: ListView(padding: EdgeInsets.zero, children: [
        LessonPlayer(url: _lessonUrl, onProgress: (_, _) {}),
        Padding(
          padding: const EdgeInsets.all(16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Module 01: Introduction to Digital Marketing', style: text.labelMedium?.copyWith(color: scheme.primary)),
            const SizedBox(height: 4),
            Text('Lesson 1.1: What is Digital Marketing?', style: text.titleLarge),
            const SizedBox(height: 4),
            Text(t('18 min · English, with subtitles', '১৮ মিনিট · ইংরেজি, সাবটাইটেলসহ'), style: text.bodySmall),
            const SizedBox(height: 16),
            Text(t('What you will learn', 'যা শিখবেন'), style: text.titleMedium),
            const SizedBox(height: 8),
            for (final x in [
              t('What digital marketing is, in plain English', 'ডিজিটাল মার্কেটিং কী, সহজ ভাষায়'),
              t('How it turns strangers into customers', 'কীভাবে অচেনা মানুষ কাস্টমার হয়'),
              t('The seven major channels', 'প্রধান সাতটি চ্যানেল'),
              t('How a restaurant uses them together', 'একটি রেস্টুরেন্ট কীভাবে সব একসাথে কাজে লাগায়'),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Icon(Icons.check_circle_rounded, size: 20, color: Brand.success),
                  const SizedBox(width: 10),
                  Expanded(child: Text(x)),
                ]),
              ),
          ]),
        ),
      ]),
    );
  }
}
