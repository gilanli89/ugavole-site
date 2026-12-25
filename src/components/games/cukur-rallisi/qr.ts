import qrcode from "qrcode-generator";

// Keep the four-module quiet zone and integral cells at all densities.
// The invitation and the downloadable result never leave the browser.
export function drawCode(
  ctx: CanvasRenderingContext2D,
  link: string,
  x: number,
  y: number,
  size: number,
) {
  const code = qrcode(0, "M");
  code.addData(link);
  code.make();
  const count = code.getModuleCount();
  const unit = Math.floor(size / (count + 8));
  if (unit < 1) throw Error("qr_too_large");
  const pad = Math.round((size - count * unit) / 2);
  ctx.save();
  ctx.fillStyle = "#fff";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#070c16";
  for (let i = 0; i < count; i++)
    for (let j = 0; j < count; j++) {
      if (code.isDark(i, j))
        ctx.fillRect(x + pad + j * unit, y + pad + i * unit, unit, unit);
    }
  ctx.restore();
}
