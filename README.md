# ATOM / ALERT — Unit 5 Physical Science Game

A browser-based individual-play simulation for high-school Physical Science.

## Included
- Atomic structure: protons, neutrons, electrons, atomic number, mass number
- Isotopes, including boron-10, boron-11, and boron-12
- Radioisotopes and neutron-to-proton ratio
- Alpha decay and balancing the U-238 alpha-decay equation
- Beta-minus decay and gamma emission concepts
- Relative penetrating power of alpha, beta, and gamma radiation
- Exposure versus contamination
- Radioactive decay-rate investigation with four hypothetical samples
- Time-series data table from 0 to 16,000 years in 1,000-year intervals
- Interactive line graph and remaining-atom readout
- Student conclusions: daughter products after two half-lives, estimated half-lives, and factors affecting biological harm
- Half-life definition and characteristic half-life
- Strontium-90 remaining-mass calculation (40 g after 84 years)
- Carbon-14 elapsed-time calculation (100 g to 6.25 g)
- Half-life calculation from elapsed time and sample mass (10 g to 2.5 g in 18 s)
- Instant feedback, score, progress, final review, and exit reflection

## Run locally
Open `index.html` in a modern browser. No build tools or dependencies are required.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload `index.html`, `style.css`, `game.js`, and `README.md` directly to the root of your GitHub repository.
3. Commit the files to the `main` branch.
4. In repository Settings → Pages, choose **Deploy from a branch**, branch `main`, folder `/(root)`, and save.
5. Wait for deployment, then select **Visit site**.

## Source alignment and limits
This version uses the available classroom material discussed in this conversation:
- Atomic structure and isotope quiz topics, including boron-10, boron-11, boron-12, and comparing nuclei.
- Unit 5 Notes 3: Radioactive Decay, including radioisotopes, neutron-to-proton ratio, alpha/beta/gamma radiation, penetrating strength, and nuclear symbols/decay equations (U-238 alpha decay and C-14 beta/gamma decay).

Half-life content from Unit 5 Notes 4 has been added. The separate radioactive-decay-rate assignment has not yet been reviewed. Additional biological-effect content from the previous game has not been made a major scored chapter in this version.

## Classroom safety note
This is a simplified educational model, not a real radiation detector, dose calculator, or emergency-response tool. It must not be used for real-world safety decisions.


### Source note
The Notes 4 worksheet labels its 10-g to 2.5-g, 18-second example as potassium-41. The game presents the numerical half-life exercise using the worksheet's stated values. Please verify the isotope label with the teacher/source before using it as a factual isotope example, because potassium-41 is generally identified as a stable isotope.


### Decay-rate model details
The extended research lab uses four hypothetical samples beginning with 100 radioactive parent atoms. Their modeled half-lives are A = 2,000 years, B = 4,000 years, C = 8,000 years, and D = 16,000 years. Counts are calculated with exponential decay and rounded to the nearest whole atom for the table. These values are not presented as McGraw Hill's Element A–D results; students should use the actual virtual lab data for the classroom assignment if required.
