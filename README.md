# Serenica Facilities

A static, responsive sample business website for villa cleaning and short-term rental property care. No framework, server, build command or external image dependency is required.

## Run locally

Extract the ZIP and open `index.html` in your browser. Or open the folder in VS Code and use Live Server, if installed. All five website files should remain in the same folder.

## Publish for free using GitHub Pages

1. Sign into https://github.com and create a new public repository named `serenica-facilities`.
2. Upload `index.html`, `style.css`, `script.js`, `villa.svg`, `villa-icon.svg`, and optionally this README, directly to the root of the repository. Commit the files to `main`. Do not upload the ZIP itself or nest the files in an extra folder.
3. Go to the repository's Settings > Pages. Under Build and deployment, choose Deploy from a branch. Select `main` and `/ (root)`, then Save.
4. Check the Pages section and the Actions tab for the deployment result. The expected address is `https://YOUR-USERNAME.github.io/serenica-facilities/`. Use the actual address displayed by GitHub.
5. Test the published page on mobile and desktop. Enable Enforce HTTPS when available.

Optional: buy a domain name from a registrar, add it in Pages settings and configure the DNS records according to GitHub's documentation. Do not assume that a particular domain is available. Review GitHub Pages usage limits and terms before using it for a commercial site. It is suitable for this static sample, but a live business site may be better hosted on a static hosting provider that explicitly permits commercial sites.

## Maintain the site

- Edit `index.html` to change text, service offerings, FAQs and contact information.
- Edit `style.css` to change colors, layout and responsive styling.
- Edit `script.js` to change the menu or enquiry handling.
- Replace `villa.svg` with properly licensed or company-owned property photography if desired, and update the image path and alt text in the HTML.
- Commit changes to `main` to trigger redeployment. Review the live version after deployment.

## Before a public business launch

- Verify the service list, operational process, coverage area and actual company information. All are sample copy, not verified business claims.
- Add the company's real email address, telephone number and/or WhatsApp link; configure a reliable form delivery service if needed.
- The demo form validates input and produces a locally copyable enquiry. It does not deliver or retain customer information. Do not treat it as a live lead collection system.
- Add appropriate privacy information and business terms, and verify permissions for any photographs used. Never commit email credentials, API secrets, private customer details or other confidential data to a public repository.
- Check all navigation, contact routes and the mobile layout. Ensure the website hosting plan permits your intended commercial use.
