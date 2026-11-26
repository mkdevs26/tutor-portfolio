# Tutor Portfolio: Muhammad Moosa Khan

A fast, responsive portfolio website for Mathematics and Computer Science tutoring (Classes 6 to 10).
Built with plain HTML, CSS and JavaScript. No frameworks, no downloads, no build step.

## Folder structure

```
tutor-portfolio/
├── index.html            The whole page (all sections)
├── css/
│   └── style.css         Colours, layout and responsive design
├── js/
│   └── script.js         Mobile menu, active link, fade-in, photo fallback, footer year
├── images/
│   └── profile.jpg       YOUR PHOTO (you add this)
├── assets/
│   └── Moosa-Khan-CV.pdf YOUR TUTOR CV (you add this)
└── README.md             This file
```

Keep the folders exactly like this. The links inside the files depend on these names.

## Two files you need to add

### 1. Profile photo
- Create the folder `images` and save your photo as `images/profile.jpg`
- Size: 800 x 800 px (square), face and shoulders centred
- File size: under 150 KB (a free tool such as squoosh.app can compress it)
- Until the file exists, the site shows your initials "MK" instead. No code change is needed.

### 2. Tutor CV (for the Download CV button)
- Create the folder `assets` and save your CV as `assets/Moosa-Khan-CV.pdf`
- Recommendation: make a tutor-focused version first. Your current CV shows your personal
  phone number and lists your tutoring as Arts subjects, so it does not match the website.
- If you are not ready to share a CV yet, delete the one `Download CV` line in the Contact
  section of `index.html` (it has a comment above it). Otherwise the button will show a "file not found" page.

## Test the site on your computer
1. Open the `tutor-portfolio` folder.
2. Double-click `index.html`. It opens in your browser.
3. Resize the window to check phone, tablet and desktop layouts.

## Publish on GitHub Pages
1. Create a new repository on GitHub (for example `tutor-portfolio`).
2. Upload everything inside the `tutor-portfolio` folder, keeping the folders.
3. Open **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute your site appears at `https://mkdevs26.github.io/tutor-portfolio/`
   (the exact address is shown on the Pages screen).

## Common edits

| What you want to change | Where |
|---|---|
| Colours | The `:root` block at the top of `css/style.css` |
| Text, dates, projects | `index.html` (each section has a comment header) |
| WhatsApp number | Search for `923015172216` in `index.html` (3 places) |
| Email address | Search for `mk.devs26@gmail.com` in `index.html` |
| Add a testimonial section | Only when you have genuine feedback from a parent or student |

## Notes
- The WhatsApp buttons open a chat with a ready-made message, so parents only press send.
- The Airline Reservation, Inventory Management and Expense Tracker cards have no GitHub link yet.
  When you upload those projects to GitHub, copy one of the existing `project-link` lines into the card.
- The fade-in animation turns itself off for visitors who have "reduce motion" enabled on their device.
