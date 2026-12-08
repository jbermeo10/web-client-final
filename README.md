# Final Project — Web Client Development I

## José Bermeo — Personal Website

**GitHub repository:** [https://github.com/jbermeo10/web-client-final](https://github.com/jbermeo10/web-client-final)

**GitHub Pages (live site):** [https://jbermeo10.github.io/web-client-final/](https://jbermeo10.github.io/web-client-final/)

Clone URL (copy and paste):

```
https://github.com/jbermeo10/web-client-final.git
```

Final project for **Web Client Development I** at LaSalle College, Montréal.

A responsive one-page personal website built from my résumé. It presents my profile as a
Senior Radio Frequency Engineer, my professional experience, education and skills, and it adds
two interactive features: a **New Year 2027 countdown** and a **Number Guessing Game**.

It is built only with **HTML, CSS and vanilla JavaScript**: no frameworks, no libraries and no build tools.

## Page content

| Section | Description |
|---|---|
| Countdown bar | Fixed top bar with the days, hours, minutes and seconds left until January 1st, 2027 |
| Navigation | Fixed menu that highlights the current section; collapses into a ☰ button on phones |
| Hero | Photo, name, role, scrolling text strip, location and links |
| Career highlights | Animated counters: years in telecom, projects, languages and countries visited |
| Professional Summary | Short profile description |
| Technical Skills | Skill cards shown as tags, plus language level bars |
| Professional Experience | Job cards with expandable achievements, from the current role back to 2006 |
| Education & Awards | Current studies at LaSalle College, university degrees, scholarships and awards |
| Number Guessing Game | Pick a maximum number and guess the random number with "too high / too low" hints |
| Interests & Contact | Personal interests, website, LinkedIn, Instagram and an anti-spam hidden email |

## Features

- **Responsive design** using CSS Grid, Flexbox and media queries (desktop, tablet and phone)
- **Hover effects**: cards, photo, tags and buttons get a shadow and grow on mouse over
- **Scroll animations**: sections fade in as they enter the screen (`IntersectionObserver`)
- **Active menu link** that follows the section currently on screen
- **Hidden email**: the address is not written in the HTML; JavaScript builds it only when a visitor clicks "Show email"
- **Semantic HTML5** (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) and accessibility attributes (`alt`, `aria-label`, `aria-live`, `aria-expanded`)
- **Print styles**: the page prints as a clean résumé, without the menu, countdown or game
- **Reduced motion** support for users who disable animations in their system settings

## Project structure

```
web-client-final/
├── index.html              # Page structure and content
├── README.md
└── assets/
    ├── css/
    │   ├── main.css        # Base, layout and components (cards, buttons, hover effects)
    │   ├── countdown.css   # New Year countdown bar
    │   └── game.css        # Number Guessing Game (scoped under .game)
    ├── js/
    │   ├── main.js         # Menu, scroll effects, counters, achievements toggle, hidden email
    │   ├── countdown.js    # Countdown logic (updates every second with setInterval)
    │   └── game.js         # Game logic: random number, validation, hints and history
    └── images/
        ├── lake.jpg        # Profile photo
        └── logo.svg        # Antenna logo (also used as favicon)
```

Each feature has a CSS file and a JavaScript file with the same name. Each JavaScript file is wrapped
in an IIFE so its variables do not clash with the other files.

## How to run

No installation is needed.

1. Clone or download this repository.
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari or Edge).

## Technologies

- HTML5
- CSS3: custom properties (variables), Grid, Flexbox, transitions, keyframe animations and media queries
- JavaScript (ES6): DOM manipulation, events, `setInterval`, `IntersectionObserver`, `requestAnimationFrame` and the Clipboard API

## Credits

- The countdown is based on the clock example from the course (Week 09).
- The Number Guessing Game was adapted from the in-class exercise of December 7th.

## Author

**José Bermeo**
- Website: [jdavid-portfolio.netlify.app](https://jdavid-portfolio.netlify.app/)
- LinkedIn: [jose-bermeo-a9830311](https://www.linkedin.com/in/jose-bermeo-a9830311/)
