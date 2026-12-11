# Ducky Dive on iOS (Capacitor) – setup and automation

The repo is now the Capacitor project. The web app stays at the root (it is also what GitHub Pages serves). `npm run build` copies it into `www/`, and Capacitor puts `www/` inside the iOS app.

## 1. One-time setup on the Mac (Terminal)

```bash
cd ~/Documents                      # or wherever you keep projects
git clone https://github.com/damienganem-a11y/ducky-dive.git
cd ducky-dive
npm install
npx cap add ios                     # creates the ios/ folder (once)
npm run ios                         # copies the web files, syncs, opens Xcode
```

In Xcode: select the **App** target › Signing & Capabilities › Team = your Apple account. Press ▶ to run on your iPhone.

If your current Xcode project used another bundle id, change `appId` in `capacitor.config.json` to the same value before `npx cap add ios`.

Then save the iOS project in the repo:

```bash
git add ios package.json capacitor.config.json
git commit -m "Add iOS project"
git push
```

## 2. Day to day

Claude pushes changes to GitHub. On the Mac:

```bash
git pull && npm run ios
```

That is the only manual step until step 3 is on.

## 3. Automatic TestFlight builds (needs the Apple Developer Program)

After you join the Apple Developer Program:

1. **App Store Connect › Apps › +** › New app, bundle id `com.damienganem.duckydive` (or yours), name Ducky Dive.
2. **App Store Connect › Users and Access › Integrations › App Store Connect API** › Generate a key with the **App Manager** role. Download the `.p8` file (only once!) and note the **Key ID** and **Issuer ID**.
3. Your **Team ID**: developer.apple.com › Account › Membership details.
4. GitHub › ducky-dive › Settings › Secrets and variables › Actions:
   - **Secrets**: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `APPLE_TEAM_ID`, and `ASC_KEY_P8` (paste the whole content of the .p8 file, including the BEGIN/END lines).
   - **Variables**: `IOS_CI` = `on`.

From then on, every push to `main` builds the app on GitHub's Mac servers and sends it to TestFlight (about 15–20 min). You install it from the TestFlight app on your iPhone; publishing to the App Store stays a manual click in App Store Connect.

Note: if the repo is private, GitHub's Mac minutes use the free quota much faster than Linux minutes.
