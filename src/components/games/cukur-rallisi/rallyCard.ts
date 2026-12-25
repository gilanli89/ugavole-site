import qrcode from "qrcode-generator";
import type { VehicleId } from "./vehicles";
import { vehicleById } from "./vehicles";
import { formatTime } from "./game";

// Render locally and on demand. No upload, link shortener or tracking pixel.
export async function rallyCard(
  vehicle: VehicleId,
  time: number,
  stops: number,
  link: string,
) {
  const image = new Image();
  image.src = "/oyunlar/cukur-rallisi/kart-" + vehicle + ".webp";
  const display = (n: number) =>
    "italic 900 " + n + 'px "Barlow Condensed", Impact, sans-serif';
  await Promise.all([
    image.decode(),
    document.fonts.load(display(134), "ÇUKUR RALLİSİ ŞİMŞEK"),
  ]);
  const sheet = document.createElement("canvas");
  sheet.width = 1080;
  sheet.height = 1350;
  const ctx = sheet.getContext("2d");
  if (!ctx) throw new Error("missing_canvas");
  const gold = "#ffce1f",
    white = "#fffdf6",
    ink = "#070c16";
  ctx.drawImage(image, 0, 0, sheet.width, sheet.height);
  const shade = ctx.createLinearGradient(0, 0, 0, 1350);
  shade.addColorStop(0, "#070c16e8");
  shade.addColorStop(0.23, "#070c1600");
  shade.addColorStop(0.52, "#070c1600");
  shade.addColorStop(0.72, "#070c16ec");
  shade.addColorStop(1, ink);
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1080, 1350);
  const write = (
    text: string,
    x: number,
    y: number,
    font: string,
    color: string,
    max = 975,
  ) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, max);
  };
  const mono = (n: number) => "bold " + n + "px 'Courier New', monospace";
  const sans = (n: number) => "bold " + n + "px Arial, sans-serif";
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = (i + j) % 2 ? gold : ink;
      ctx.fillRect(59 + 16 * i, 54 + j * 16, 16, 16);
    }
  write("UGAVOLE", 172, 87, display(49), gold);
  ctx.textAlign = "right";
  write("GİRNE  →  LEFKOŞA    /    30 KM", 1023, 80, sans(28), white);
  ctx.textAlign = "left";
  ctx.save();
  ctx.shadowColor = "#0009";
  ctx.shadowOffsetY = 7;
  ctx.shadowBlur = 13;
  write("ÇUKUR RALLİSİ", 50, 247, display(151), white);
  ctx.restore();
  const status = stops ? stops + " DURDURMA" : "TEMİZ TUR";
  const statusWidth = stops ? 258 : 218;
  ctx.save();
  ctx.translate(64, 834);
  ctx.transform(1, 0, -0.15, 1, 0, 0);
  ctx.fillStyle = gold;
  ctx.fillRect(0, -47, statusWidth, 65);
  ctx.restore();
  write(status, 85, 834, sans(29), ink, statusWidth - 36);
  write(
    vehicleById(vehicle).name.toLocaleUpperCase("tr-TR"),
    statusWidth + 88,
    839,
    display(53),
    white,
    560,
  );
  write(formatTime(time), 45, 1064, display(227), gold, 638);
  write("BENİ GEÇEBİLİR MİSİN?", 55, 1174, display(73), white, 614);
  ctx.fillStyle = "#ffffff55";
  ctx.fillRect(61, 1223, 963, 2);
  write("ugavole.com/oyunlar", 60, 1296, mono(34), white);
  // For exceptionally long input histories preserve readable module sizes.
  // The full challenge remains available through the separate share button.
  const full = link.length <= 650;
  const qr = qrcode(0, "M");
  qr.addData(full ? link : link.split("#")[0]);
  qr.make();
  const n = qr.getModuleCount();
  const unit = Math.floor(315 / (n + 8));
  const startX = Math.round(867 - (n * unit) / 2),
    startY = Math.round(1028 - (n * unit) / 2);
  ctx.fillStyle = "white";
  ctx.fillRect(710, 871, 315, 315);
  ctx.fillStyle = ink;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      if (qr.isDark(i, j))
        ctx.fillRect(startX + j * unit, startY + i * unit, unit, unit);
    }
  ctx.textAlign = "right";
  write(
    full ? "KODU OKUT, YARIŞ" : "KODU OKUT, OYNA",
    1023,
    1296,
    sans(30),
    gold,
  );
  const blob = await new Promise<Blob>((resolve, reject) =>
    sheet.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("export_failed"))),
      "image/png",
    ),
  );
  return { blob, full };
}
