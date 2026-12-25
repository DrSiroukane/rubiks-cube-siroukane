# Backups in Google Drive

The user can keep a backup in their own Google Drive: every day, every week (the default), every month or never. On a new phone, the first page offers to bring it back. There is no server, and nobody but the user gets the data.

**This stays hidden until the app has a client ID of Google.** See [Turn it on](#turn-it-on).

## What the user sees

- **Me tab** — connect Google Drive, see the account and the time of the last backup, choose how often, make a backup now, bring one back, or disconnect.
- **A message on the main pages** — when a backup is due and something has changed since the last one. One tap makes it, and "Later" waits until the next day. It never comes in the middle of a lesson or a solve.
- **An offer** — once, after ten steps.
- **Learn tab** — "Did you use the app before?", only while there is no progress on the device.

## What is in a backup

The same as in [the file of the Me tab](lessons.md): the lessons, the results and reviews of the trainer, the solves of the timer, the days of practice, the user's own cube and the settings. The email address of the account stays on the device.

Bringing a backup back adds it to what is there. So the user can use two devices, and bring back the same backup twice.

## Why one tap is needed

A website cannot work while it is closed. Google gives a website without a server access for about an hour, and only after a tap. Making backups with no tap at all would need a server that keeps the permission of every user.

## How a backup stays safe

- It only counts when Google Drive says that every byte has arrived. Older ones are deleted after that, and not before.
- The last three of each device stay. Two devices never push out each other's backups.
- A device without progress never makes one, so an empty backup cannot replace a good one.
- If something goes wrong, the app says what to do, and the backup stays due.

## The code

| File                       | What it does                                                    |
| -------------------------- | --------------------------------------------------------------- |
| `src/drive/clientId.js`    | The client ID. Without one, nothing about Google Drive is shown |
| `src/drive/google.js`      | Loads the script of Google and opens its window                 |
| `src/drive/driveFiles.js`  | The files in the hidden folder of the app                       |
| `src/drive/driveBackup.js` | When a backup is due, making one and bringing one back          |
| `src/drive/fakeDrive.js`   | A pretend Google, only for the tests                            |
| `public/privacy.html`      | What happens with the data, in the three languages              |

The script of Google is only loaded when the user opens the dialog, or has connected Google Drive before.

## Turn it on

With a free project in the [Google Cloud console](https://console.cloud.google.com/):

1. Turn on the [Google Drive API](https://console.cloud.google.com/flows/enableapi?apiid=drive.googleapis.com).
2. Open **Google Auth platform → Branding** and choose **Get started**. Fill in the name of the app and the email addresses, and choose **External**. The users can see the support email.
3. Under **Audience → Test users**, choose **Add users** and add the Google accounts to test with.
4. Under **Data Access → Add or remove scopes**, add only `https://www.googleapis.com/auth/drive.appdata`, and save.
5. Under **Clients**, choose **Create client** and **Web application**. Under **Authorized JavaScript origins**, add `https://drsiroukane.github.io`, without a path and without a slash at the end.
6. Put the client ID in `src/drive/clientId.js`. It is not a secret. If Google also shows a **client secret**, this app does not need it: never put it in the code.

While the project is in **Testing**, only the test users can connect, and Google asks them again after seven days. **Publish app** opens it to everyone. The privacy page is at `https://drsiroukane.github.io/rubiks-cube-siroukane/privacy.html`.

To try it on this computer, add `http://localhost` and `http://localhost:5173` to the origins too. `VITE_GOOGLE_CLIENT_ID` in the environment replaces the client ID.
