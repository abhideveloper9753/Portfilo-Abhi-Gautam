import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content
          onOpenAutoFocus={(e) => {
            const input =
              document.querySelector<HTMLInputElement>(".modal input");
            if (input) {
              e.preventDefault();
              input.focus();
            }
          }}
          aria-describedby={undefined}
          className="modal"
        >
          <Dialog.Close aria-label="Close" className="float-right">
            <X />
          </Dialog.Close>
          <Dialog.Title>{title}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
