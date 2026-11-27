# CareBridge Continuity — website prototype

A responsive, static website prototype for the WAI New Product Development project. It explains the proposed patient journey, opportunity hypotheses, stakeholder roles, care-pathway safeguards and a small pilot plan.

## Open the prototype

Open `index.html` in a modern browser. The site has no build step, server dependency, API, analytics or external image assets. The navigation, sample-journey dialog and care-pathway tabs work locally.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `carebridge-continuity`. Choose **Public** if your class needs to view it without signing in.
2. Add the contents of this folder to the **root** of the repository. Keep `index.html`, `styles.css` and `script.js` together at the root. Do not upload only the ZIP file.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select branch **main** and folder **/(root)**, then select **Save**.
5. Wait for the Pages deployment to finish. The website address will appear on the Pages settings page, usually as `https://YOUR-USERNAME.github.io/carebridge-continuity/`.
6. Open that address on a phone and computer. Copy the public link to share with your lecturer.

If you use Git instead of the upload page, run these commands from this folder after creating the empty repository. Replace the remote URL with your own repository URL:

```bash
git init
git add index.html styles.css script.js README.md
git commit -m "Create CareBridge website prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/carebridge-continuity.git
git push -u origin main
```

Then enable GitHub Pages using steps 3–5 above.

## Prototype boundaries

- This site is a concept visualization, not an operating health service.
- It does not collect, transmit or store information. Do not enter real patient, passport, payment or medical information.
- Hospital clinicians decide clinical suitability, treatment and clinical escalation. Government authorities decide visas. Insurers decide coverage.
- Government, embassy, hospital and insurer partnerships are proposed future relationships, not confirmed endorsements.
- Opportunity statements are hypotheses from formative facilitator input. Direct patient and attendant concept testing is still required before claiming validation.
