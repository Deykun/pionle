const timer: {
  [key: string]: number;
} = {
  main: 0,
};

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  if (!seconds) {
    return "";
  }

  const parts = [];
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  if (s > 0 || parts.length === 0) parts.push(`${Math.round(s)}s`);

  return parts.join(" ");
}

export const timerStart = ({ key = "main" }: { key?: string }) => {
  timer[key] = new Date().getTime();
};

export const timerStatus = ({
  progressPercent = 1,
  key = "main",
}: {
  progressPercent?: number;
  key?: string;
}) => {
  const now = new Date().getTime();
  const timeDifferenceInSeconds = Math.floor((now - timer[key]) / 1000);
  const timePerPercentage = timeDifferenceInSeconds / progressPercent / 100;
  const expectedTimeInSeconds = Math.floor(timePerPercentage * 100);

  const timeLeftInSeconds = Math.floor(
    expectedTimeInSeconds - timeDifferenceInSeconds
  );

  const timeLeftText = formatDuration(timeLeftInSeconds);
  const timePassedText = formatDuration(timeDifferenceInSeconds);

  return {
    progressPercent: (progressPercent * 100).toFixed(2),
    timeLeftText,
    timePassedInSeconds: timeDifferenceInSeconds,
    timePassedText,
  };
};
