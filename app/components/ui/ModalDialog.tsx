"use client";

import { useEffect, useRef, type ComponentProps } from "react";

type Props = Omit<ComponentProps<"dialog">, "open" | "ref" | "onCancel" | "onClose" | "onClick"> & {
    onClose: () => void;
    returnFocusTo?: HTMLElement | null;
    closeOnBackdrop?: boolean;
};

export default function ModalDialog({ className, onClose, onKeyDown, returnFocusTo, closeOnBackdrop, ...props }: Props) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        const trigger = returnFocusTo ?? document.activeElement;

        dialog.showModal();
        dialog.querySelector<HTMLElement>("[data-dialog-focus]")?.focus({ preventScroll: true });

        return () => {
            dialog.close();
            queueMicrotask(() => {
                if (!dialog.open && trigger instanceof HTMLElement && trigger.isConnected) {
                    trigger.focus({ preventScroll: true });
                }
            });
        };
    }, [returnFocusTo]);

    return (
        <dialog
            {...props}
            className={["modal-dialog", className].filter(Boolean).join(" ")}
            ref={ref}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onKeyDown={(event) => {
                onKeyDown?.(event);
                if (event.defaultPrevented || event.key !== "Tab") return;

                const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
                    "button, input, select, textarea, a[href], video[controls], [tabindex]",
                )).filter((element) => element.tabIndex >= 0 && !element.matches(":disabled") && element.getClientRects().length > 0);
                const first = controls[0];
                const last = controls.at(-1);
                const boundary = event.shiftKey ? first : last;
                const destination = event.shiftKey ? last : first;

                if (event.target === boundary && destination) {
                    event.preventDefault();
                    destination.focus();
                }
            }}
            onClick={closeOnBackdrop ? (event) => {
                if (event.target !== event.currentTarget) return;
                const rect = event.currentTarget.getBoundingClientRect();
                if (event.clientX < rect.left || event.clientX > rect.right
                    || event.clientY < rect.top || event.clientY > rect.bottom) {
                    onClose();
                }
            } : undefined}
        />
    );
}
