// Both renderers and the roadside planting pass use the same kilometre marks.
export const roadsideBoards = [
  [3.8, "nethouse"],
  [10.5, "hizlio"],
  [15.8, "macro"],
  [27.2, "ugavole"],
] as const;

export type Brand = (typeof roadsideBoards)[number][1];

export const billboardArt = {
  nethouse: {
    file: "nethouse.png",
    label: "Nethouse",
    caption: "BAĞLANTI TAM. ASFALT BEKLENİYOR.",
  },
  hizlio: { file: "hizlio.webp", label: "Hızlı O", caption: "HIZLI O KURYE" },
  macro: { file: "macro.svg", label: "macro", caption: "MACRO SÜPERMARKET" },
  ugavole: {
    file: "ugavole.svg",
    label: "ugavole",
    caption: "ADADA NE VARSA. BU ÇUKUR DA DAHİL.",
  },
} satisfies Record<Brand, { file: string; label: string; caption: string }>;

export function drawBillboardFace(
  c: CanvasRenderingContext2D,
  brand: Brand,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  c.save();
  c.fillStyle = brand === "macro" ? "#f26224" : "#fffdf7";
  c.fillRect(x, y, width, height);
  if (image.complete && image.naturalWidth) {
    // Keep the original Hızlı O lockup including its slogan, without the
    // transparent margins around it on the 800 × 533 source canvas.
    const [sx, sy, sw, sh] =
      brand === "hizlio"
        ? [62, 144, 707, 207]
        : [0, 0, image.naturalWidth, image.naturalHeight];
    const scale = Math.min((width * 0.92) / sw, (height * 0.85) / sh);
    const w = sw * scale,
      h = sh * scale;
    c.drawImage(
      image,
      sx,
      sy,
      sw,
      sh,
      x + (width - w) / 2,
      y + (height - h) / 2,
      w,
      h,
    );
  } else {
    c.fillStyle = brand === "macro" ? "#ffffff" : "#132238";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = `900 ${height * 0.64}px Arial`;
    c.fillText(
      billboardArt[brand].label,
      x + width / 2,
      y + height / 2,
      width * 0.9,
    );
  }
  c.restore();
}
