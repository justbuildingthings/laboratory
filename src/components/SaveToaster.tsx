import { Toaster } from "./helix";
import { useLanguage } from "../lib/i18n";

/**
 * Where save toasts appear (`useSaveToast`): the library's toaster at the bottom centre of the
 * screen, in the theme's success colours (`.save-toaster` in index.css). Mounted once, at the root
 * of the app.
 */
export function SaveToaster() {
  const { t } = useLanguage();
  return (
    <Toaster
      position="bottom-center"
      className="save-toaster"
      toastOptions={{ closeButtonAriaLabel: t("Close") }}
    />
  );
}
