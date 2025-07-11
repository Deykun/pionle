import { useCallback } from "react";
import useEventListener from "@/hooks/useEventListener";
import { startPressing, stopPressing, type } from "../stores/keyboardStore";

function useKeyboardListener() {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const keyTyped = (event?.key || "").toLowerCase();

    startPressing(keyTyped);
    type(keyTyped);
  }, []);

  const handleKeyUp = useCallback(() => {
    stopPressing();
  }, []);

  useEventListener("keydown", handleKeyDown);
  useEventListener("keyup", handleKeyUp);
}

export default useKeyboardListener;
