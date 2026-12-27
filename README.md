# NS1 grader

A school grading and ranking web app for Malawian primary and secondary schools, built by **Nyasatech1**.

On opening, choose **Primary School** or **Secondary School**. Each keeps its own students and settings.

> **Status: Beta.** Paid features are locked and no payments are taken.

## Features

- Enter, edit, search and delete student marks
- Automatic ranking with tie-breaking
- PDF export in portrait or landscape
- School name, district, teacher, term and year settings
- Light and dark themes, with 4 colour palettes
- Tutorial walkthrough, Privacy Policy and Terms of Use
- Records stored on the device only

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

| Free | Paid (K500), not yet available |
|---|---|
| Grading and ranking | Remove the watermark |
| PDF export | School logo on PDF (upload and positioning already work) |
| 4 colour palettes | Custom colour |
| | Excel and Word export |

## Running the app

The app is a single HTML file, with no build step.

1. Open `ns1_grader.html` in a modern browser while connected to the internet.
2. To share it, upload the file to any static web host that uses HTTPS.

## Built with

- HTML and JavaScript
- [Tailwind CSS](https://tailwindcss.com) (CDN)
- [jsPDF](https://github.com/parallax/jsPDF) and [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable)
- [SheetJS](https://sheetjs.com)
- Browser `localStorage`

## Known limitations

- **Offline use is not reliable yet.** Styles and export libraries load from the internet, and there is no service worker.
- **Install as App** may not work on every device.
- **Records are not backed up.** Clearing browser data erases them.
- **Paid features are not secure yet.** They need server-verified payment before launch.

## Roadmap

- [ ] Full offline support
- [ ] Backup and restore of records
- [ ] Server-verified K500 payments, one document per payment

## Contact

- Email: nyasatech1@gmail.com
- WhatsApp: [+265 881 199 024](https://wa.me/265881199024)
- Facebook: [Nyasatech1](https://www.facebook.com/share/1FopF9fezW/)

## Usage

Do not redistribute or reverse-engineer NS1 grader without permission from Nyasatech1.
