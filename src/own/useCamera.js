import { useEffect, useState } from "react";

export const hasCamera = () =>
  typeof navigator.mediaDevices?.getUserMedia === "function";

const REFUSED = ["NotAllowedError", "SecurityError"];

// Shows the camera in a video element while the screen is open. Nothing is recorded,
// and no picture leaves the device.
// Returns "waiting", "on", "refused" or "failed".
export const useCamera = (videoRef) => {
  const [state, setState] = useState("waiting");

  useEffect(() => {
    let stream = null;
    let isOpen = true;
    const stop = () => stream?.getTracks().forEach((track) => track.stop());

    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          // On a phone, the one on its back.
          video: { facingMode: "environment" },
          audio: false,
        });
        // Closed before the user answered.
        if (!isOpen) return stop();
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (isOpen) setState("on");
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

  return state;
};
