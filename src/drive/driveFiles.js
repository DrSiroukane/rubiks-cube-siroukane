// The files of this app in the Google Drive of the user. They are in a hidden folder that
// only this app can open.
import { DriveError, forgetAccess } from "./google.js";

const API = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";
const FOLDER = "appDataFolder";
const FIELDS = "id,size,createdTime,appProperties";
const MAX_WAIT = 30_000;

const findReason = async (response) => {
  if (response.status === 401) {
    forgetAccess();
    return "failed";
  }
  const { error } = await response.json().catch(() => ({}));
  const isFull = error?.errors?.some(
    ({ reason }) => reason === "storageQuotaExceeded"
  );
  return isFull ? "full" : "failed";
};

// read: what to do with the answer, which can also take long.
const call = async (token, url, read, { headers, ...options } = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MAX_WAIT);
  try {
    const response = await fetch(url, {
      ...options,
      headers: { ...headers, Authorization: `Bearer ${token}` },
      signal: controller.signal,
    });
    if (!response.ok) throw new DriveError(await findReason(response));
    return await read(response);
  } catch (error) {
    if (error instanceof DriveError) throw error;
    console.warn("Failed to reach Google Drive:", error);
    throw new DriveError("offline");
  } finally {
    clearTimeout(timer);
  }
};

const readJson = (response) => response.json();

export const getEmail = async (token) => {
  const { user } = await call(
    token,
    `${API}/about?fields=user(emailAddress)`,
    readJson
  );
  return user?.emailAddress ?? null;
};

// The newest first: [{ id, time, device, numSteps, numSolves }].
export const listBackups = async (token) => {
  const { files = [] } = await call(
    token,
    `${API}/files?spaces=${FOLDER}&pageSize=1000&fields=files(${FIELDS})`,
    readJson
  );
  return files
    .map(({ id, createdTime, appProperties }) => ({
      id,
      time: Date.parse(createdTime),
      device: appProperties?.device ?? null,
      numSteps: Number(appProperties?.steps ?? 0),
      numSolves: Number(appProperties?.solves ?? 0),
    }))
    .sort((one, other) => other.time - one.time);
};

export const readFile = (token, id) =>
  call(token, `${API}/files/${id}?alt=media`, (response) => response.text());

export const deleteFile = (token, id) =>
  call(token, `${API}/files/${id}`, () => {}, { method: "DELETE" });

export const createFile = async (
  token,
  { name, text, device, numSteps, numSolves }
) => {
  const boundary = `cube-${Math.random().toString(36).slice(2)}`;
  const type = "application/json; charset=UTF-8";
  const about = JSON.stringify({
    name,
    parents: [FOLDER],
    mimeType: "application/json",
    appProperties: {
      device,
      steps: String(numSteps),
      solves: String(numSolves),
    },
  });
  const part = (content) =>
    `--${boundary}\r\nContent-Type: ${type}\r\n\r\n${content}\r\n`;
  const { id, size } = await call(
    token,
    `${UPLOAD}/files?uploadType=multipart&fields=${FIELDS}`,
    readJson,
    {
      method: "POST",
      headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
      body: `${part(about)}${part(text)}--${boundary}--`,
    }
  );
  // A backup only counts when all of it has arrived.
  if (Number(size) !== new Blob([text]).size) {
    await deleteFile(token, id).catch(() => {});
    throw new DriveError("failed");
  }
};
