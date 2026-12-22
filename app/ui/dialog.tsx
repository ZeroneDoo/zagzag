import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof Dialog.Title>) {
  return (
    <Dialog.Title
      data-slot="dialog-title"
      className={twMerge("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function PreviewDialog({
  title,
  visible,
  expandable,
  restoreFocus,
  close,
  children,
  drawer = false,
}: {
  title: string;
  visible: boolean;
  expandable: boolean;
  restoreFocus: () => void;
  close: () => void;
  children: React.ReactNode;
  drawer?: boolean;
}) {
  const [full, setFull] = useState(false);
  return (
    <Dialog.Root
      open={visible}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay data-slot="dialog-overlay" className="overlay" />
        <Dialog.Content
          data-slot="dialog-content"
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            setFull(false);
            restoreFocus();
          }}
          className={twMerge(
            clsx(
              "modal bg-white p-6",
              drawer && "drawer p-5",
              expandable && "demo-modal",
              full && expandable && "expanded",
            ),
          )}
        >
          <div className="dialog-bar">
            <DialogTitle className="pr-20 text-xl font-extrabold mb-5">
              {title}
            </DialogTitle>
            {expandable && (
              <button
                className="expand"
                onClick={() => setFull(!full)}
                aria-label={full ? "Keluar dari layar penuh" : "Layar penuh"}
              >
                {full ? <Minimize2 /> : <Maximize2 />}
              </button>
            )}
            <Dialog.Close
              className="absolute top-0 right-0 p-1"
              aria-label="Tutup"
            >
              <X />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
