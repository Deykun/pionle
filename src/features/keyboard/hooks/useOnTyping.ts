import { useEffect } from "react";

import useKeyboardStore from "../stores/keyboardStore";

type UseOnTypingParams = (key: string) => Promise<boolean>;

function useOnTyping(callback: UseOnTypingParams) {
  const key = useKeyboardStore((state) => state.key);
  const timestamp = useKeyboardStore((state) => state.timestamp);

  useEffect(() => {
    callback(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timestamp, callback]);
}

export default useOnTyping;
