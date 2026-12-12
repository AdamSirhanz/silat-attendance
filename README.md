# Smart Attendance (QR + Google Sheets + PWA)

People scan a QR code, fill in name, matric number and phone number, and a row is added to a Google Sheet
(Timestamp, Name, Matric Number, Phone Number). Share that sheet with HR.

## 1. Create the Google Sheet and script
1. Create a new Google Sheet (for example "Attendance").
2. Extensions > Apps Script. Delete the sample code and paste the contents of `Code.gs`. Save.
3. Deploy > New deployment > type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click Deploy, allow the permissions, and copy the **Web app URL** (ends with `/exec`).
5. Share the Google Sheet with your HR (Share button, Viewer or Editor).

If you change `Code.gs` later: Deploy > Manage deployments > edit > New version.

## 2. Connect the page
Open `index.html` and replace `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with your Web app URL.

## 3. Publish on GitHub Pages
1. Create a new GitHub repository and upload all files in this folder (keep the `icons` folder).
2. Settings > Pages > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. After a minute your site is at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## 4. Use it
- Open your site, tap **Show QR**, and display it (projector or print). People scan it with their phone camera.
- To open it like an app on your phone: Chrome shows **Install app**; on iPhone use Share > Add to Home Screen.

## Notes
- The page works offline for the form: entries are saved on the phone and sent when it is back online.
- Same matric number on the same day updates the existing row instead of adding a duplicate.
- Anyone with the page link can submit, so share the QR only with the people who should attend.
- The Apps Script URL is visible in the page source. That is normal, and it can only add attendance rows.
