type ApplyTypeOnTextParams = {
  text: string;
  max: number;
  keyCap: string;
  onSubmit: (text: string) => void;
};

export const applyTypeOnText = ({
  text,
  max,
  keyCap,
  onSubmit,
}: ApplyTypeOnTextParams) => {
  if (keyCap === "enter") {
    onSubmit(text);

    return {
      wasUpdated: false,
      text,
    };
  }

  if (keyCap === "backspace") {
    return {
      wasUpdated: true,
      text: text.slice(0, -1),
    };
  }

  if (text.length >= max) {
    return {
      wasUpdated: false,
      text,
    };
  }

  return {
    wasUpdated: true,
    text: `${text}${keyCap}`,
  };
};
