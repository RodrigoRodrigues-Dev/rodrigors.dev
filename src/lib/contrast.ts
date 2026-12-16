const CHANNEL =
  /^rgba?\(\s*(\d+(?:\.\d+)?)[,\s]+(\d+(?:\.\d+)?)[,\s]+(\d+(?:\.\d+)?)/i;

function channel(value: number): number {
  const normalized = value / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

export function parseColor(input: string): [number, number, number] {
  const color = input.trim().toLowerCase();
  const short = /^#([0-9a-f]{3})$/.exec(color);

  if (short) {
    const [red, green, blue] = short[1].split("");
    return [
      Number.parseInt(red + red, 16),
      Number.parseInt(green + green, 16),
      Number.parseInt(blue + blue, 16),
    ];
  }

  const full = /^#([0-9a-f]{6})$/.exec(color);

  if (full) {
    return [
      Number.parseInt(full[1].slice(0, 2), 16),
      Number.parseInt(full[1].slice(2, 4), 16),
      Number.parseInt(full[1].slice(4, 6), 16),
    ];
  }

  const rgb = CHANNEL.exec(color);

  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }

  throw new Error(`Unsupported color: ${input}`);
}

function luminance(color: string): number {
  const [red, green, blue] = parseColor(color);
  return (
    0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)
  );
}

export function contrastRatio(foreground: string, background: string): number {
  const lighter = luminance(foreground);
  const darker = luminance(background);
  const [high, low] = lighter > darker ? [lighter, darker] : [darker, lighter];
  return (high + 0.05) / (low + 0.05);
}

export const MIN_NON_TEXT_CONTRAST = 3;
