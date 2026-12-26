import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { makeLaterScreen } from "./laterScreen";

const Screen = ({ name }) => <p>Hello {name}</p>;

describe("a screen that is not in the first file", () => {
  it("comes as soon as it is there, and at once the next time", async () => {
    const load = vi.fn(async () => ({ default: Screen }));
    const LaterScreen = makeLaterScreen(load);
    const { unmount } = render(<LaterScreen name="cube" />);
    expect(screen.getByRole("progressbar", { name: "Loading…" })).toBeVisible();
    expect(await screen.findByText("Hello cube")).toBeVisible();
    unmount();

    render(<LaterScreen name="again" />);
    expect(screen.getByText("Hello again")).toBeVisible();
    expect(load).toHaveBeenCalledOnce();
  });

  it("says when there is no internet, and can be asked again", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error("No internet"))
      .mockResolvedValue({ default: Screen });
    const LaterScreen = makeLaterScreen(load);
    render(<LaterScreen name="cube" />);
    expect(await screen.findByRole("button", { name: "Try again" }));
    await act(() => LaterScreen.preload());
    expect(screen.getByText("Hello cube")).toBeVisible();
  });
});
