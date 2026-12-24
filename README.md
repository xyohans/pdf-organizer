# PDF Organizer

A simple desktop app that arranges a PDF into chapters, topics and subtopics. No login and no database.

## Features

- Detects headings such as `Chapter 1`, `1.1` and `1.1.1`
- Click a heading to read its section
- Copy the outline or a section

## Built With

- Electron
- HTML, CSS, JavaScript
- PDF.js

## Getting Started

You need [Node.js](https://nodejs.org) and an internet connection (PDF.js loads from a CDN).

```bash
git clone https://github.com/YOUR-USERNAME/pdf-organizer.git
cd pdf-organizer
npm install
npm start
```

## Build the .exe

```bash
npm run dist
```

The output is in the `dist` folder.

## Project Structure

```
pdf-organizer/
├── main.js
├── package.json
└── render/
    ├── index.html
    ├── style.css
    └── script.js
```

## Limitations

- Scanned (image-only) PDFs are not supported
- Headings without chapter or number patterns may be missed

## Author

Yohannis
