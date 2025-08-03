export const getIsWordMatching = (matchers: string[], word: string) => {
  return matchers.some((matcher) => {
    const safeMatcher = matcher.replaceAll("-", "");

    if (matcher.startsWith("-") && word.endsWith(safeMatcher)) {
      return true;
    }

    if (matcher.endsWith("-") && word.startsWith(safeMatcher)) {
      return true;
    }

    if (
      matcher.startsWith("-") &&
      matcher.endsWith("-") &&
      word.includes(safeMatcher)
    ) {
      return true;
    }

    return false;
  });
};
