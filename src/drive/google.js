// Asks Google for access to the backups of the user. This opens a window of Google, so it
// must follow a tap. The access lasts for about an hour and is never saved.
import { getClientId } from "./clientId.js";

const SCRIPT = "https://accounts.google.com/gsi/client";

// Only the hidden folder of this app, and no other file of the user.
const SCOPE = "https://www.googleapis.com/auth/drive.appdata";

// Before the end, so that it does not end in the middle of a backup.
const MARGIN = 5 * 60 * 1000;

// reason: one of app.drive.errors.
export class DriveError extends Error {
  constructor(reason) {
    super(`Google Drive: ${reason}`);
    this.reason = reason;
  }
}

const getGoogle = () => window.google?.accounts?.oauth2;

let loading = null;

// Browsers can block a window that opens long after the tap, so this comes before it.
// Nothing is asked of Google until somebody wants to use it.
export const prepareGoogle = () => {
  if (getGoogle()) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new DriveError("offline"));
    };
    document.head.append(script);
  });
  return loading;
};

let access = null;

export const forgetAccess = () => {
  access = null;
};

const REASONS = {
  popup_failed_to_open: "blocked",
  popup_closed: "closed",
  access_denied: "refused",
};

const openWindow = (email) =>
  new Promise((resolve, reject) => {
    const fail = (type) => reject(new DriveError(REASONS[type] ?? "failed"));
    getGoogle()
      .initTokenClient({
        client_id: getClientId(),
        scope: SCOPE,
        // Somebody who is known only sees the window open and close.
        ...(email
          ? { prompt: "", login_hint: email }
          : { prompt: "select_account" }),
        callback: ({ access_token, expires_in, scope, error }) => {
          if (error) return fail(error);
          // The user can say no to a part of it.
          if (!scope?.split(" ").includes(SCOPE)) return fail("access_denied");
          access = {
            token: access_token,
            until: Date.now() + Number(expires_in) * 1000 - MARGIN,
          };
          resolve(access_token);
        },
        error_callback: ({ type }) => fail(type),
      })
      .requestAccessToken();
  });

// email: the account that is connected, or null to choose one.
export const askForAccess = async (email) => {
  if (email && access && access.until > Date.now()) return access.token;
  if (!getGoogle()) await prepareGoogle();
  return openWindow(email);
};
