import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from "react";

/**
 * Drives a native <dialog> as a modal: showModal() gives the top layer, an inert page,
 * focus inside and Escape. Focus goes back to the trigger on close.
 * The page behind does not scroll while it is open.
 */
export function useModal(open: boolean, onOpenChange: (open: boolean) => void, dismissible = true) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = prev; };
  }, [open]);

  return {
    ref,
    // Escape fires "cancel". Keep React in charge of the open state.
    onCancel: (e: SyntheticEvent<HTMLDialogElement>) => { e.preventDefault(); if (dismissible) onOpenChange(false); },
    // A click on the dialog element itself (not the panel inside) is a click on the backdrop area.
    onClick: (e: MouseEvent<HTMLDialogElement>) => { if (dismissible && e.target === e.currentTarget) onOpenChange(false); },
    // Closed by the browser some other way (e.g. a form with method="dialog").
    onClose: () => { if (open) onOpenChange(false); },
  };
}
