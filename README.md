# Academic profile

Personal academic site for Thomas Reed. Live at https://academic-profile-tau.vercel.app

Plain HTML and CSS, with no JavaScript and no packages to install.

- `templates/` and `style.css`: the words and the design
- `data/asr_summary.csv`: results copied from [safety-tax-dissertation](https://github.com/treed-research/safety-tax-dissertation)
- `build.py`: puts the results into the pages and writes them to `public/`
- `public/`: the finished site that Vercel serves

After changing the template, styles or data, run `python3 build.py` and commit the result.

Fonts: Gelasio and Source Sans 3, SIL Open Font License.
