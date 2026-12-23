import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import 'package:techdropout/core/auth.dart';
import 'package:techdropout/core/router.dart';
import 'package:techdropout/features/course/course_screens.dart';
import 'package:techdropout/features/course/masterclass.dart';

class _SignedOut extends AuthController {
  @override
  AuthState build() => const AuthState(ready: true);
}

String _where(GoRouter r) => r.routerDelegate.currentConfiguration.uri.path;

void main() {
  late GoRouter router;

  Future<void> boot(WidgetTester tester) async {
    final container = ProviderContainer(overrides: [authProvider.overrideWith(_SignedOut.new)]);
    addTearDown(container.dispose);
    router = container.read(routerProvider);
    await tester.pumpWidget(
      UncontrolledProviderScope(
        container: container,
        child: MaterialApp.router(routerConfig: router),
      ),
    );
    await tester.pump(const Duration(milliseconds: 100));
  }

  Future<void> settle(WidgetTester tester) async {
    for (var i = 0; i < 10; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> back(WidgetTester tester) async {
    await tester.binding.handlePopRoute();
    await settle(tester);
  }

  testWidgets('Android back on a tab goes to Home, and Home asks before closing', (tester) async {
    await boot(tester);
    router.go('/search');
    await settle(tester);
    await back(tester);
    expect(_where(router), '/');
    await back(tester);
    expect(_where(router), '/');
    expect(find.text('Press back again to exit'), findsOneWidget);
  });

  testWidgets('a page opened from a link has a back arrow that lands on Home', (tester) async {
    await boot(tester);
    router.go('/jobs/abc');
    await settle(tester);
    expect(find.byTooltip('Back'), findsOneWidget);
    await back(tester);
    expect(_where(router), '/');
  });

  testWidgets('back from a pushed page returns to the tab it came from', (tester) async {
    await boot(tester);
    router.go('/search');
    await settle(tester);
    router.push('/courses/abc');
    await settle(tester);
    await back(tester);
    expect(_where(router), '/search');
  });

  testWidgets('the free masterclass lessons open from Home without signing in', (tester) async {
    await boot(tester);
    router.go('/');
    await settle(tester);
    await tester.drag(find.byType(CustomScrollView), const Offset(0, -300));
    await tester.pump(const Duration(seconds: 1));
    await tester.tap(find.byIcon(Icons.play_circle_fill_rounded));
    await settle(tester);
    expect(tester.widget<LessonPlayer>(find.byType(LessonPlayer)).url, masterclassLessons.first.url);
    // Down the list, then back up to the first lesson, which has scrolled away by then.
    for (final lesson in [...masterclassLessons.skip(1), masterclassLessons.first]) {
      final tile = find.widgetWithText(ListTile, lesson.title);
      final step = lesson == masterclassLessons.first ? -100.0 : 100.0;
      await tester.scrollUntilVisible(tile, step, scrollable: find.byType(Scrollable).last);
      await tester.ensureVisible(tile);
      await settle(tester);
      await tester.tap(tile);
      await settle(tester);
      expect(tester.widget<LessonPlayer>(find.byType(LessonPlayer)).url, lesson.url);
    }
    await back(tester);
    expect(_where(router), '/');
  });

  testWidgets('back from the login page lands on Home instead of closing the app', (tester) async {
    await boot(tester);
    router.go('/learning'); // needs login, so the router opens the login page
    await settle(tester);
    expect(_where(router), '/login');
    await back(tester);
    expect(_where(router), '/');
  });
}
