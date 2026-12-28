# NS1 grader

A school grading and ranking web app for Malawian primary and secondary schools, built by **Nyasatech1**.

On opening, choose **Primary School** or **Secondary School**. Each keeps its own students and settings.

## Features

- Enter, edit, search and delete student marks
- Automatic ranking with tie-breaking
- PDF export in portrait or landscape
- School name, district, teacher, term and year settings
- Light and dark themes, with 4 colour palettes
- Tutorial walkthrough, Privacy Policy and Terms of Use
- Records stored on the device only
- Installable, and works offline after the first visit
- Reminder to reconnect after 2 days offline
- Request a Feature form (email, WhatsApp or Facebook)

## Primary School (Standard 1–8)

| Classes | Subjects |
|---|---|
| Standard 1–3 | Bible Knowledge, Chichewa, English, Life Skills, Mathematics, Social |
| Standard 4–8 | Chichewa, English, Expressive Arts and Life Skills, Mathematics, Primary Science, Social Studies and BK |

- Students are ranked by total marks out of 600, highest first.
- Equal totals are separated by English + Mathematics (Std 1–3), plus Primary Science (Std 4–8).
- A blank mark counts as 0.

## Secondary School (Form 1–4)

**Subjects:** Agriculture, Bible Knowledge, Biology, Chemistry, Chichewa, Computer Studies, English, Geography, History, Life Skills, Mathematics, Physics, Social Studies.

Use **Menu → Choose Subjects** to set what the school teaches in each Form. A blank mark means the student does not take that subject.

### Points

Points are the sum of the grades for English and the best 5 other subjects. **6 is the best score.**

| Grade | Default mark | Meaning |
|---|---|---|
| 1 | 75–100 | Distinction |
| 2 | 70–74 | Distinction |
| 3 | 65–69 | Strong Credit |
| 4 | 60–64 | Credit |
| 5 | 55–59 | Credit |
| 6 | 50–54 | Weak Credit |
| 7 | 45–49 | Pass |
| 8 | 40–44 | Weak Pass |
| 9 | 0–39 | Fail |

Schools can change these cut-offs in **Profile & School Settings**.

### Pass rule and ranking

A student passes with a pass in English and either:

- passes in 6 subjects, with at least 1 credit, or
- passes in 5 subjects, with at least 3 credits.

Passing students are ranked first, by lowest points. Equal points are separated by the higher raw total of the best 6 subjects.

*Confirm the grade bands and pass rule with your school before issuing official results.*

## Free and paid features

| Free | Paid (K500), coming soon |
|---|---|
| Grading and ranking | Remove the watermark |
| PDF export | School logo on PDF (upload and positioning already work) |
| 4 colour palettes | Custom colour |
| | Excel and Word export |

## Project structure

```
index.html              Page layout
css/styles.css          Custom styles and fonts
css/tailwind.css        Compiled Tailwind classes
js/config.js            Your contact email
js/data.js              Subjects, grade bands, tutorial text
js/app.js               Grading, ranking, exports, screens
js/pwa.js               Install, updates, offline reminder
js/feedback.js          Feature requests
sw.js                   Service worker (offline cache)
manifest.webmanifest    App install settings
vendor/                 jsPDF, jsPDF-AutoTable, SheetJS
fonts/  icons/          Inter font and app icons
robots.txt  sitemap.xml
```

## Deploying

1. Type your email into `js/config.js`.
2. Replace `https://YOUR-DOMAIN/` with your real address in `index.html`, `robots.txt` and `sitemap.xml`.
3. Upload **the contents of this folder** to a static host with HTTPS (for example Netlify or GitHub Pages).
4. Open the address in Chrome on the phone, then tap **Menu → Install as App**.

Opening `index.html` directly from phone storage will not install the app.

To test on a computer: `python3 -m http.server`, then open `http://localhost:8000`.

## Releasing an update

1. Make your changes.
2. Change `VERSION` in `sw.js` (for example `v1.0.0` to `v1.0.1`).
3. Upload. Users see **Update now** the next time they are online.

`css/tailwind.css` only holds the classes already used. If you add new ones, rebuild it:

```
npx tailwindcss@3 -i input.css -o css/tailwind.css --minify
```

## Known limitations

- **Records are not backed up.** Clearing browser data erases them.
- **The start-screen photo** comes from another website and may not show offline on every phone.
- **Paid features** need server-verified payment before launch.

## Roadmap

- [ ] Backup and restore of records
- [ ] Server-verified K500 payments, one document per payment

## Contact

- Email: set in `js/config.js`
- WhatsApp: [+265 881 199 024](https://wa.me/265881199024)
- Facebook: [Nyasatech1](https://www.facebook.com/share/1FopF9fezW/)

## Usage

Do not redistribute or reverse-engineer NS1 grader without permission from Nyasatech1.
