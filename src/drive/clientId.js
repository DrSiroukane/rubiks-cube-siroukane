// The name under which Google knows the app. It is no secret: every visitor gets it. It
// only works on the addresses that the Google Cloud project allows. Without one, the app
// does not mention Google Drive. See docs/drive.md.
const CLIENT_ID = "";

export const getClientId = () =>
  import.meta.env.VITE_GOOGLE_CLIENT_ID || CLIENT_ID;

export const isDriveOn = () => getClientId() !== "";
