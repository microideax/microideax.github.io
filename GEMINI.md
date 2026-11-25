# GEMINI.md

## Directory Overview

This directory contains the source code for a personal academic website. It appears to be for Yao Chen (陈瑶), a Research Assistant Professor at the National University of Singapore (NUS). The website is a static site built with HTML, CSS, and some JavaScript. It is likely hosted on GitHub Pages, given the repository name `microideax.github.io`.

The website features a tabbed navigation system and supports both English and Chinese languages.

The `bak` directory contains a backup of a different website, for a conference called "CACM-EAO-2022". This seems unrelated to the personal website in the root directory.

## Key Files

*   `index.html`: The main entry point of the website. It contains the basic structure of the page, including the header, navigation tabs, and content sections for "Home", "Funding", "Teaching", "Services", "Publicity", "Awards", and "Misc".
*   `publication.html`: The publications page. Each `<li>` ends with a `<span class="pub-links">` (Paper / PDF / BibTeX buttons) followed by a hidden `<div class="bib-panel" id="bib-<key>">` holding the BibTeX source in a `<pre>`. To add a paper, copy an existing `<li>` and update the citation key, links and BibTeX; keys follow `familyYYYYfirsttitleword` and must be unique.
*   `bibtex.js`: Toggles the `.bib-panel` for a `.bib-btn` and copies the BibTeX for a `.bib-copy` button (Clipboard API, with a `execCommand` fallback).
*   `publicity.html`: This file contains a list of invited talks and presentations. The content is duplicated in the `index.html` file under the "Publicity" tab.
*   `style.css`: This file contains all the CSS styles for the website, controlling the layout, fonts, colors, and other visual aspects. The publication link buttons and BibTeX panel are styled at the end of the file.
*   `Yao-Homepage_files/`: This directory contains assets for the website, such as images.

## Usage

This is a static website. To view the website, you can open the `index.html` file in a web browser.

To make changes to the website, you can edit the HTML and CSS files directly. There is no build process or dependency management system in place.
