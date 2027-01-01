# dev-dga templates · قوالب كود المنصات

DGA Platforms Code page templates in React: the home page, Saudi National Day, Saudi Founding Day in
four designs, service, about, help, FAQ, contact, search, site map, content, form, and 404. Every page
uses [`@dev-dga`](https://dev-dga-hub.vercel.app) components and nothing else, in Arabic and English,
light and dark.

**Live demo:** [dev-dga-templates.vercel.app](https://dev-dga-templates.vercel.app) ·
**Component docs:** [dev-dga-hub.vercel.app](https://dev-dga-hub.vercel.app) ·
**npm:** [@dev-dga/react](https://www.npmjs.com/package/@dev-dga/react)

> Independent, built and maintained outside the DGA. Not affiliated with, nor endorsed by, the
> Digital Government Authority (DGA). The copy, photo, and logo placeholders are the template's own
> demo assets, reproduced as drawn, and every identifier shown is sample data.

## بالعربية

<div dir="rtl">

قوالب كود المنصات بـ React: الصفحة الرئيسية، واليوم الوطني، ويوم التأسيس بأربعة تصاميم، وصفحة الخدمة، وعن الجهة، والمساعدة، والأسئلة الشائعة، والتواصل، والبحث، وخريطة الموقع، والمحتوى، والنموذج، وصفحة 404. القوالب مجانية برخصة MIT، بالعربية والإنجليزية، وفي الوضعين الفاتح والداكن.

- **المعاينة:** [كل القوالب](https://dev-dga-templates.vercel.app/ar)
- **التشغيل على جهازك:** ثبّت الحزم بـ `pnpm install`، ثم شغّل `pnpm dev`.
- **الاستخدام في منصتك:** انسخ الأقسام التي تحتاجها من `src/sections`، وغيّر النصوص والصور والشعار.
- **المكونات:** من مكتبة [dev-dga](https://dev-dga-hub.vercel.app/ar).

المشروع مستقل. هيئة الحكومة الرقمية لم تصدره ولم تعتمده، وكل الأرقام والشعارات فيه بيانات تجريبية.

</div>

<p>
  <img src="docs/screenshots/home-ar-desktop-light.jpg" width="49%" alt="The Arabic home page at 1440px in light mode: utility strip, header, hero, about, services, news, partners, and footer.">
  <img src="docs/screenshots/home-en-desktop-dark.jpg" width="49%" alt="The English home page at 1440px in dark mode.">
</p>

The [mobile rendering at 430px](docs/screenshots/home-ar-mobile-light.jpg) follows the template's
mobile frame.

## What this repo shows

The DGA publishes the Platforms Code design system as Figma files. `@dev-dga` implements its
components in React. This repo takes the official page templates and builds them with those
components alone: no custom components, no component restyling, only content and Tailwind utility
classes for page layout. Each section matches its Figma frame at 1440px and 430px in both locales.

Each template lives at its own path under the locale:

| Template               | Arabic                     | English                    |
| ---------------------- | -------------------------- | -------------------------- |
| Home page              | `/ar/home`                 | `/en/home`                 |
| Founding Day, heritage | `/ar/founding-day`         | `/en/founding-day`         |
| Founding Day, color    | `/ar/founding-day-color`   | `/en/founding-day-color`   |
| Founding Day, knights  | `/ar/founding-day-knights` | `/en/founding-day-knights` |
| Founding Day, palace   | `/ar/founding-day-palace`  | `/en/founding-day-palace`  |

You can use the repo in any of the following ways:

- As a starting point for a government portal home page. Replace the copy and the images and keep
  the sections you need.
- As a worked example of composing `@dev-dga` components into a full page: a header with a search
  panel and a drawer, a hero carousel, card grids, a partner carousel, and a footer.
- As a conformance check on the library. Any gap between the frames and the page is a library issue,
  not a page issue.

## Quick start

You need Node.js 22 or later and pnpm.

```bash
pnpm install
pnpm dev
```

The dev server listens on `http://localhost:5173` and redirects to `/ar`. English is at `/en`.

The following scripts are available:

| Script              | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `pnpm dev`          | Vite dev server                          |
| `pnpm build`        | Type-check, build, and prerender `dist/` |
| `pnpm preview`      | Serve the production build locally       |
| `pnpm typecheck`    | `tsc -b`                                 |
| `pnpm lint`         | ESLint                                   |
| `pnpm format:check` | Prettier                                 |

`pnpm build` writes one HTML file per page and locale, plus `404.html`, `robots.txt`, and
`sitemap.xml`. Page titles and descriptions come from `src/app/page-meta.ts`. To add a page, add its
route to `src/app/routes.tsx` and its entry to `src/app/templates.ts`.

To deploy, serve `dist/` as a static site and redirect `/` to `/ar`, as `vercel.json` does. If you
fork the repo, change `SITE_URL` in `scripts/prerender.mjs` to your domain.

## Sections

The following table lists each section of the template and the library components that build it.

| Section                                    | Library components                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------- |
| Digital stamp                              | `DigitalStamp` with Arabic and English strings                          |
| Utility strip (optional second nav header) | `Button` + `Tooltip`, including the theme toggle                        |
| Header, sub-menu, mobile drawer            | `Header` family, `SearchBox`, `Chip`, `SlideoutMenu` family             |
| Hero                                       | `Carousel` (dots) + `Button onColor`                                    |
| About                                      | `Card align="center"` + `CardIcon featured size="lg"`                   |
| Services                                   | `Carousel slideSize="320px" align="center"` + `Card` + `Tag` + `Button` |
| News and articles                          | `Card` + `CardImage`; a peeking `Carousel` at 430px                     |
| Partners                                   | `Carousel arrowStyle="neutral"` (overlay arrows at 430px) + `Card`      |
| Last modified date                         | Text line (the frame's feedback section is the date only)               |
| Footer                                     | `Footer` family (dark green) + `Button` icon buttons                    |

## How it's built

- **Components:** every UI element is a `@dev-dga/react` component, styled by `@dev-dga/css`. When
  a section needs something the library lacks, the fix goes into the library, not into this repo.
- **Layout:** Tailwind CSS v4 utility classes on the library's tokens. `src/styles/globals.css`
  imports the library's Tailwind bridge, `@dev-dga/css/tailwind.css`, which maps every `@dev-dga`
  token into the Tailwind theme, and defines one utility, `hp-container`, for the 1280px content
  width and the frame gutters. Tailwind's own color, type, and radius scales are disabled first,
  so every color and type size on the page resolves to a library token.
- **Locales:** the URL sets the locale (`/ar`, `/en`), and the text direction follows it. All copy
  lives in `src/i18n/copy.ts`. English is the type source and Arabic mirrors it. Both are the
  template's verbatim placeholder strings.
- **Theme:** light is the default. The moon or sun button in the utility strip switches themes, and
  the choice persists in `localStorage` under the `hp-mode` key.
- **Routing:** a react-router data router. `/` and `/ar` redirect to `/ar/home`, an unknown locale
  redirects to `/ar`, and unknown paths render a not-found page.

The following tree shows where things live:

```text
src/
  app/        routes, locale layout, providers, theme mode
  assets/     inline SVG icons and the logo placeholders
  hooks/      media-query hook
  i18n/       locale helpers and the typed copy dictionary (en, ar)
  pages/      the template gallery, and one page per template
  sections/   one component per section, plus national-day/ and founding-day/ for the seasonal layers
  styles/     globals.css, the Tailwind entry
public/images/  the template's exported assets
docs/reference/ Figma renders of the English frames at 1440 and 430
```

## Adapt it to your portal

To turn the home page template into a real home page, follow these steps:

1. Replace the strings in `src/i18n/copy.ts`. The dictionary is typed, so a missing key in either
   locale fails the build.
2. Replace the files in `public/images/`: the hero photo, the news photo, the logo placeholder at 32,
   48, and 64px, and the Year of AI mark. Keep the file names or update the paths in the sections.
3. Set your brand color on the `DgaProvider` in `src/app/providers.tsx` with its `theme` prop. It
   accepts a palette name or a CSS color, and the library derives the hover and active shades.
4. Remove the sections you don't need from `src/pages/home/HomePage.tsx`.

## Design source and fidelity

The design is the
[Home Page Template - Platforms Code](https://www.figma.com/community/file/1412792257811427893/home-page-template-platforms-code)
file on Figma Community, published by the DGA. The page follows the Arabic desktop frame `4:43884`
and the Arabic mobile frame `72:46744`, with the image hero and the dark green footer.

At 1440px and 430px, every Arabic section lands on its frame's height and offset. The English page
mirrors its frames except where Chromium sets a placeholder string a few pixels wider than Figma
does, which makes a few English cards one line taller.

The Founding Day pages follow the
[Saudi Founding Day](https://www.figma.com/community/file/1603323803149315509/saudi-founding-day)
file, published by the DGA under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The
photos are cropped and compressed. The DGA file covers Arabic in light mode, and a mobile frame for
the heritage design only. The English pages, dark mode, and the other mobile layouts are this repo's
own.

## Known limitations

- The utility strip is hidden under 768px, as in the mobile frames, so the theme toggle isn't
  available on mobile.
- The "Platform Logo" label inside the logo placeholder is gray-500 on white, as drawn, and fails
  the WCAG AA contrast ratio. Replace the placeholder with your logo.
- The flag photo and the two marks are the template's demo assets. Replace them before you deploy a
  real portal.

## Issues

- Problems with this template: open an issue in this repo.
- Problems with a component: open an issue in
  [dev-dga-hub](https://github.com/DevDhaif/dev-dga-hub/issues), the library's public tracker.

## License

The code in this repo is licensed under the MIT license. See [LICENSE](LICENSE). The `@dev-dga`
packages are also MIT and install from npm.

The license doesn't cover the design, photos, or marks. They come from the DGA's Figma files, adapted
under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- [Home page](https://www.figma.com/community/file/1412792257811427893) and the other
  [Platforms Code page templates](https://www.figma.com/@sdga)
- [Saudi National Day](https://www.figma.com/community/file/1542530337501214682)
- [Saudi Founding Day](https://www.figma.com/community/file/1603323803149315509)

Changes: rebuilt in React, English and dark mode added, photos cropped and compressed.

The palm and swords emblem and the National Day, Founding Day, Ehsan, and Year of AI marks belong to
their owners. CC BY doesn't grant trademark rights, so replace them, or get permission, before you
publish a real site.

## Credits

- Design: [the DGA Platforms Code team](https://www.figma.com/community/file/1412792257811427893/home-page-template-platforms-code?q_id=8e25a96a-dd0a-434f-9e9d-b85ded32af1d).
- Library and template: [DevDhaif](https://www.linkedin.com/in/devdhaif), maintainer of
  [`@dev-dga`](https://dev-dga-hub.vercel.app).
