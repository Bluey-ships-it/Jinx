# Accessible Profile Card (HTML, CSS, JS)

This project is a responsive, accessible Profile Card built with plain HTML, CSS, and JavaScript.

## Features

- Semantic HTML structure using `article`, `header`, `figure`, `nav`, and `section`
- Required `data-testid` attributes for stable automated tests
- Live epoch time in milliseconds (`Date.now()`) updated every second
- Avatar image with meaningful `alt` text
- Keyboard-focusable social links with visible focus styles
- Responsive layout for mobile, tablet, and desktop
- External social links open safely in a new tab (`target="_blank"` + `rel="noopener noreferrer"`)

## Required Test IDs Included

- `test-profile-card`
- `test-user-name`
- `test-user-bio`
- `test-user-time`
- `test-user-avatar`
- `test-user-social-links`
- `test-user-hobbies`
- `test-user-dislikes`
- Optional per-link IDs:
  - `test-user-social-twitter`
  - `test-user-social-github`
  - `test-user-social-linkedin`

## Project Structure

- `index.html` - markup and semantic structure
- `styles.css` - responsive styles, contrast, focus visibility
- `main.js` - current epoch time updates and avatar URL override

## Run Locally

1. Clone or download this project.
2. Open the project folder.
3. Open `index.html` in your browser.

You can also serve it with a simple local server:

- VS Code Live Server extension
## Optional Avatar URL Override

You can pass an avatar URL query param:

`index.html?avatar=https://example.com/photo.jpg`

The script reads the `avatar` query parameter and updates the profile image source.

## Accessibility Notes

- Avatar includes descriptive `alt` text.
- Social links are keyboard accessible and have visible focus styles.
- Time value uses `aria-live="polite"` so updates can be announced by assistive tech.
- Color choices are selected for readable contrast on light background.
