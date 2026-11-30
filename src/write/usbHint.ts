// Which USB hint the write screen shows, from the USB mode the camera is in. Pure: the screen passes in what it knows.
// The write needs Mass Storage, so a camera in PTP (PC Remote or smartphone control on) is asked to turn PC Remote off.

export type UsbHintMode = "mass-storage" | "ptp" | "unknown";

/** "checking" until the first USB state is known; null when no camera is attached. */
export type UsbHintState = "checking" | null | { mode: UsbHintMode };

export type UsbHint = "ptpOff" | "replug" | null;

/**
 * droppedFromPtp: the camera was in PTP and then detached, so PC Remote was turned off and the cable has to be plugged
 * in again.
 */
export function usbHint(usb: UsbHintState, droppedFromPtp = false): UsbHint {
  if (usb === "checking") return null;
  if (usb !== null && usb.mode === "ptp") return "ptpOff";
  if (usb === null && droppedFromPtp) return "replug";
  return null;
}
