# Project memory

## Product intent & audience

- ATHAR (أثر) — full-stack educational production platform bridging student education with practical skills, production, workshops, and a marketplace under institutional supervision.
- Primary audience: Arabic-speaking students; built Arabic-first with full RTL layout.
- Core modules: Home, Skills Explorer (مستكشف المهارات), Academy (الأكاديمية), Workshops (الورش), Project Production Space (مساحة إنتاج المشاريع), Gallery/Showcase (المعرض), Product Marketplace (حقيبة المنتجات), Student profile (ملف شيماء), Student dashboard (لوحة الطالب).

## Brand personality & voice

- Arabic-language UI, educational/institutional but modern and student-friendly tone.

## Visual design & UX direction

- RTL-first Arabic layout across all pages.
- Vite + React, JSX, Tailwind CSS, lucide-react icons (per `.bolt/prompt` conventions; `@/` path alias).
- Fully featured multi-page experience with navigation between modules.

## Decisions, constraints & rationale

- Backend: Supabase for skills, workshops, projects, products, and role/permission rules; auth includes login, signup, workshop registration, and project saving.
- Payments not yet integrated — marketplace purchases pending an approved payment provider.
- Project images shown as local previews until permanent storage is connected.
- Quality gates: build, type-check, and lint must pass with no errors before delivery.

## Open questions & assumptions

- Which payment provider will be adopted, and when.
- Permanent image/file storage solution (Supabase Storage?) not yet chosen.
- Demo student profile ("شيماء") may be placeholder — confirm real user model for profiles/dashboards.