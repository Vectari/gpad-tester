import { useCallback, useEffect, useRef, useState } from "react";
import { DEVICE_FILTERS, SonyController, isSupportedDevice } from "./sonyController";

export const isWebHidSupported = () =>
  typeof navigator !== "undefined" && "hid" in navigator;

export function useSonyController() {
  const [controller, setController] = useState(null);
  const [error, setError] = useState("");
  const [disconnects, setDisconnects] = useState(0);
  const currentRef = useRef(null);
  const busyRef = useRef(false);

  const open = useCallback(async (device) => {
    if (busyRef.current || currentRef.current) return;
    busyRef.current = true;
    const next = new SonyController(device);
    try {
      await next.open();
      currentRef.current = next;
      setController(next);
      setError("");
    } catch (e) {
      await next.shutdown();
      setError(e.message);
    } finally {
      busyRef.current = false;
    }
  }, []);

  // Must be called from a click, the browser shows a list of devices
  const connect = useCallback(async () => {
    setError("");
    try {
      const [device] = await navigator.hid.requestDevice({ filters: DEVICE_FILTERS });
      if (device) await open(device);
    } catch (e) {
      setError(e.message);
    }
  }, [open]);

  useEffect(() => {
    if (!isWebHidSupported()) return undefined;

    // Reconnect a controller that was already allowed earlier
    const openKnown = async () => {
      const devices = await navigator.hid.getDevices();
      const device = devices.find(isSupportedDevice);
      if (device) await open(device);
    };
    openKnown();

    const handleConnect = ({ device }) => {
      if (isSupportedDevice(device)) open(device);
    };
    const handleDisconnect = ({ device }) => {
      if (currentRef.current?.device !== device) return;
      currentRef.current = null;
      setController(null);
      setDisconnects((count) => count + 1);
    };
    const handlePageHide = () => currentRef.current?.shutdown();

    navigator.hid.addEventListener("connect", handleConnect);
    navigator.hid.addEventListener("disconnect", handleDisconnect);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      navigator.hid.removeEventListener("connect", handleConnect);
      navigator.hid.removeEventListener("disconnect", handleDisconnect);
      window.removeEventListener("pagehide", handlePageHide);
      currentRef.current?.shutdown();
      currentRef.current = null;
    };
  }, [open]);

  return { controller, error, disconnects, connect };
}
