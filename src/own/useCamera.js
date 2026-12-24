import { useEffect, useState } from "react";

export const hasCamera = () =>
  typeof navigator.mediaDevices?.getUserMedia === "function";

const REFUSED = ["NotAllowedError", "SecurityError"];

// Shows the camera in a video element while the screen is open. Nothing is recorded,
// and no picture leaves the device.
// Returns { state, isBack }. The state is "waiting", "on", "refused" or "failed".
export const useCamera = (videoRef) => {
  const [state, setState] = useState("waiting");
  // Whether it is the one on the back of a phone.
  const [isBack, setIsBack] = useState(false);

  useEffect(() => {
    let stream = null;
    let isOpen = true;
    const stop = () => stream?.getTracks().forEach((track) => track.stop());

    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          // On a phone, the one on its back. Large enough to zoom in.
          video: {
            facingMode: "environment",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        // Closed before the user answered.
        if (!isOpen) return stop();
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (!isOpen) return;
        const [track] = stream.getTracks();
        setIsBack(track.getSettings?.().facingMode === "environment");
        setState("on");
      } catch (error) {
        if (!isOpen) return;
        console.warn("No camera:", error);
        stop();
        setState(REFUSED.includes(error.name) ? "refused" : "failed");
      }
    };
    start();

    return () => {
      isOpen = false;
      stop();
    };
  }, [videoRef]);

  return { state, isBack };
};
