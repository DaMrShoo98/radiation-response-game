# Radiation Response — GitHub Pages Game

A browser-based, individual-play simulation for high-school Physical Science. Students complete five decision-based missions covering radiation types, shielding, time/distance/shielding, exposure vs. contamination, and biological effects.

## Run locally
Open `index.html` in a modern browser. No build tools or dependencies are required.

## Publish with GitHub Pages
1. Create a new repository on GitHub (for example, `radiation-response-game`).
2. Upload `index.html`, `style.css`, and `game.js` to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub to publish the site. The URL will look like `https://YOUR-USERNAME.github.io/radiation-response-game/`.

## Classroom notes
- No student login or data collection is built in.
- Scores and progress exist only during the current browser session; refreshing restarts the game.
- The activity does not calculate a radiation dose. The dose field is labeled as not modeled; it is not a dosimeter or a calculation of a real exposure.
- This is a simplified educational model, not emergency-response training. It does not replace instructions from radiation-safety professionals or emergency authorities.

## Learning targets
Students will be able to:
- Compare the penetrating abilities of alpha, beta, and gamma radiation.
- Describe why shielding depends on radiation type and material thickness.
- Explain the time, distance, and shielding principles.
- Distinguish exposure from radioactive contamination.
- Describe possible effects of ionizing radiation on cells and DNA.

## Customization
Edit the `missions` array in `game.js` to change scenarios, choices, explanations, or point values. The correct answer is the zero-based index in each mission's `correct` property.
