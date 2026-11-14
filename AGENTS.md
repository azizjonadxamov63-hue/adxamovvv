# Project rules
- Embed standalone IELTS exams through iframe pages; use TestViewer for Reading and direct iframes for Listening to preserve each exam's layout and behavior.
- Register standalone Reading and Listening files in the shared attempt recorder so completed exams integrate with progress, activity, and coin rewards.
- Keep Mock section guidance inside its standalone iframe; isolate tutorial playback from exam audio, fall back to written instructions on tutorial loading errors, and gate manual and automatic section entry on Start so the existing exam engine stays unchanged.
- Keep Mock header interactions in a standalone presentation script that observes browser connectivity, audio events, and displayed timing without controlling the exam engine, preserving exam behavior.
- Keep learning lesson content and model answers in typed data modules, and account-scoped browser learning state in a shared storage hook; this preserves existing exam and activity integrations independently of learning-page presentation.
- Schedule vocabulary reviews with a pure interval function so review timing is testable independently of the flashcard interface.