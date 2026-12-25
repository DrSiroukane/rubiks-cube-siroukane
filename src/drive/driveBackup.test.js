import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProgress, markStepDone } from "../lessons/progress";
import { addSolve, getTimerSolves } from "../timer/timerSolves";
import {
  answerOffer,
  backUp,
  bringBack,
  chooseInterval,
  closeWelcome,
  disconnect,
  enterDrive,
  findBackups,
  getDriveState,
  getNotice,
  postpone,
} from "./driveBackup";
import { installFakeDrive } from "./fakeDrive";
import { forgetAccess } from "./google";

const DAY = 24 * 60 * 60 * 1000;

let fake;

// Only the date, as the pretend Google works with real timers.
const wait = (numDays) => vi.setSystemTime(Date.now() + numDays * DAY);

const getNewPhone = () => {
  window.localStorage.clear();
  forgetAccess();
};

const learn = (count, name = "step") => {
  for (let i = 0; i < count; i++) markStepDone(`${name}/${i}`);
};

beforeEach(() => {
  window.localStorage.clear();
  forgetAccess();
  vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "app");
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 25, 12) });
  vi.spyOn(console, "warn").mockImplementation(() => {});
  fake = installFakeDrive();
});

afterEach(() => {
  fake.remove();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("a backup in Google Drive", () => {
  it("brings everything back on a new phone", async () => {
    learn(3);
    addSolve(12_340, "R U é");
    window.localStorage.setItem("rubiks-cube-hand", '{"hand":"left"}');
    expect(await backUp()).toBe(true);
    expect(getDriveState()).toMatchObject({
      isConnected: true,
      email: "learner@example.com",
      every: "weekly",
    });

    getNewPhone();
    const entry = await enterDrive();
    const backups = await findBackups(entry);
    expect(backups).toMatchObject([
      { numSteps: 3, numSolves: 1, isFromHere: false },
    ]);
    await bringBack(entry, backups[0].id);
    expect(getProgress().doneSteps).toHaveLength(3);
    expect(getTimerSolves()).toMatchObject([{ scramble: "R U é" }]);
    expect(window.localStorage.getItem("rubiks-cube-hand")).toBe(
      '{"hand":"left"}'
    );
    expect(getNotice()).toBe("back");
    closeWelcome();
    expect(getNotice()).toBeNull();
    // The new phone has its own backup, next to the one of the old phone.
    expect((await findBackups(entry)).map((one) => one.isFromHere)).toEqual(
      expect.arrayContaining([true, false])
    );
  });

  it("adds to what is already on the phone, and keeps its settings", async () => {
    learn(3, "old");
    window.localStorage.setItem("rubiks-cube-hand", '{"hand":"left"}');
    await backUp();
    getNewPhone();
    learn(2, "new");
    window.localStorage.setItem("rubiks-cube-hand", '{"hand":"right"}');
    const entry = await enterDrive();
    await bringBack(entry, (await findBackups(entry))[0].id);
    expect(getProgress().doneSteps).toHaveLength(5);
    expect(window.localStorage.getItem("rubiks-cube-hand")).toContain("right");
  });

  it("keeps the last three of each device", async () => {
    fake.files.push({
      id: "other",
      createdTime: "2020-01-01T00:00:00Z",
      appProperties: { device: "other" },
      text: "",
    });
    for (let i = 0; i < 5; i++) {
      learn(i + 1);
      await backUp();
      wait(7);
    }
    const backups = await findBackups(await enterDrive());
    expect(backups.map(({ numSteps }) => numSteps)).toEqual([5, 4, 3, 0]);
  });

  it("never puts an empty one there", async () => {
    learn(3);
    await backUp();
    window.localStorage.removeItem("rubiks-cube-lessons");
    expect(await backUp()).toBe(false);
    expect(fake.files).toHaveLength(1);
  });

  it("does not count one that did not arrive completely", async () => {
    learn(3);
    await backUp();
    const { lastTime } = getDriveState();
    wait(8);
    learn(4);
    fake.numLost = 5;
    await expect(backUp()).rejects.toMatchObject({ reason: "failed" });
    expect(getDriveState().lastTime).toBe(lastTime);
    expect(fake.files).toHaveLength(1);
    expect(getNotice()).toBe("due");
  });

  it("refuses a damaged one, and changes nothing", async () => {
    learn(3);
    await backUp();
    fake.files[0].text = "{";
    const entry = await enterDrive();
    await expect(bringBack(entry, fake.files[0].id)).rejects.toMatchObject({
      reason: "failed",
    });
    expect(getProgress().doneSteps).toHaveLength(3);
  });

  it.each([
    ["blocked", { windowError: "popup_failed_to_open" }],
    ["closed", { windowError: "popup_closed" }],
    ["refused", { refusal: "access_denied" }],
    ["refused", { scope: "email" }],
    ["failed", { refusal: "server_error" }],
    ["offline", { isOffline: true }],
    [
      "full",
      {
        failure: [
          { error: { errors: [{ reason: "storageQuotaExceeded" }] } },
          403,
        ],
      },
    ],
    ["failed", { failure: ["<html>", 500] }],
  ])("says why it did not work: %s, %o", async (reason, state) => {
    learn(3);
    Object.assign(fake, state);
    await expect(backUp()).rejects.toMatchObject({ reason });
    expect(getDriveState().isConnected).toBe(false);
    expect(fake.files).toHaveLength(0);
  });

  it("opens the window again when the access has ended", async () => {
    learn(3);
    await backUp();
    await backUp();
    expect(fake.windows).toHaveLength(1);
    wait(1);
    await backUp();
    // Google knows the account, so there is nothing to choose.
    expect(fake.windows.at(-1)).toMatchObject({
      prompt: "",
      login_hint: "learner@example.com",
    });

    fake.failure = [{}, 401];
    await expect(backUp()).rejects.toMatchObject({ reason: "failed" });
    fake.failure = null;
    await backUp();
    expect(fake.windows).toHaveLength(3);
  });

  it("stays in Google Drive after disconnecting", async () => {
    learn(3);
    await backUp();
    const { device } = getDriveState();
    disconnect();
    expect(getDriveState()).toMatchObject({ isConnected: false, email: null });
    expect(fake.files).toHaveLength(1);
    await backUp();
    expect(getDriveState().device).toBe(device);
    expect(fake.windows.at(-1).prompt).toBe("select_account");
  });
});

describe("the message about a backup", () => {
  it.each([
    ["daily", 1],
    ["weekly", 7],
    ["monthly", 30],
  ])("comes when it is time: %s", async (every, numDays) => {
    learn(3);
    await backUp();
    chooseInterval(every);
    learn(4);
    wait(numDays - 1);
    expect(getNotice()).toBeNull();
    wait(1);
    expect(getNotice()).toBe("due");
    await backUp();
    expect(getNotice()).toBeNull();
  });

  it("does not come when nothing has changed, or when it is off", async () => {
    learn(3);
    await backUp();
    wait(40);
    expect(getNotice()).toBeNull();
    addSolve(5000, "R");
    expect(getNotice()).toBe("due");
    chooseInterval("never");
    expect(getNotice()).toBeNull();
  });

  it("can wait until the next day", async () => {
    learn(3);
    await backUp();
    learn(4);
    wait(7);
    postpone();
    expect(getNotice()).toBeNull();
    wait(1);
    expect(getNotice()).toBe("due");
  });

  it("waits for the internet", async () => {
    learn(3);
    await backUp();
    learn(4);
    wait(7);
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    expect(getNotice()).toBeNull();
  });

  it("offers it once, when there is something to lose", () => {
    learn(9);
    expect(getNotice()).toBeNull();
    learn(10);
    expect(getNotice()).toBe("offer");
    answerOffer();
    expect(getNotice()).toBeNull();
  });

  it("never comes while the app has no name at Google", () => {
    vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "");
    learn(20);
    expect(getNotice()).toBeNull();
  });
});
