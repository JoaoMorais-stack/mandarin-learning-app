from __future__ import annotations

import json
from collections import deque
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[2]
SHEETS_DIR = ROOT / "src" / "assets" / "mascot" / "longzi" / "sheets"
POSES_DIR = ROOT / "src" / "assets" / "mascot" / "longzi" / "poses"
PREVIEW_DIR = ROOT / "src" / "assets" / "mascot" / "longzi" / "preview"
DOCS_DESIGN_DIR = ROOT / "docs" / "design"


@dataclass(frozen=True)
class PoseCrop:
  output: str
  sheet: str
  box: tuple[int, int, int, int]
  approved: bool = True
  notes: str = ""


SHEETS = {
  "contextos": "longzi-sheet-contextos.png",
  "emocoes": "longzi-sheet-emocoes.png",
  "cultura": "longzi-sheet-cultura.png",
  "extra": "longzi-sheet-extra.png",
}


POSES: list[PoseCrop] = [
  PoseCrop("longzi-greeting.png", "emocoes", (704, 158, 1012, 455), notes="Saudacao com balao ni hao."),
  PoseCrop("longzi-happy-01.png", "emocoes", (44, 152, 333, 456), notes="Feliz celebrando."),
  PoseCrop("longzi-happy-02.png", "extra", (390, 440, 662, 700), notes="Dizendo ola."),
  PoseCrop("longzi-celebrating.png", "extra", (1082, 150, 1376, 430), notes="Conquista alcancada."),
  PoseCrop("longzi-proud.png", "emocoes", (1086, 500, 1368, 770), notes="Orgulhoso/vitorioso."),
  PoseCrop("longzi-sad.png", "emocoes", (405, 180, 655, 455), notes="Triste/desanimado."),
  PoseCrop("longzi-thinking.png", "emocoes", (735, 505, 972, 770), notes="Pensando com pergunta."),
  PoseCrop("longzi-sleeping.png", "emocoes", (365, 795, 652, 1018), notes="Descansando."),
  PoseCrop("longzi-teaching-board.png", "extra", (395, 178, 713, 425), notes="Guiando a licao no quadro."),
  PoseCrop("longzi-teaching-scroll.png", "emocoes", (1066, 172, 1368, 472), notes="Ensinando com pergaminho."),
  PoseCrop("longzi-review.png", "extra", (780, 180, 1030, 430), notes="Estudando guia/pergaminho."),
  PoseCrop("longzi-flashcards.png", "extra", (402, 728, 665, 972), notes="Apresentando vocabulario."),
  PoseCrop("longzi-quiz-success.png", "contextos", (225, 622, 395, 772), notes="Correto com check."),
  PoseCrop("longzi-quiz-error.png", "contextos", (895, 442, 1068, 595), notes="Quase la/erro de quiz."),
  PoseCrop("longzi-quiz-encourage.png", "contextos", (1345, 438, 1516, 595), notes="Incentivo depois do erro."),
  PoseCrop("longzi-encouraging.png", "extra", (1080, 725, 1395, 992), notes="Voce consegue."),
  PoseCrop("longzi-eating-lamian.png", "emocoes", (438, 492, 700, 760), notes="Comendo lamian."),
  PoseCrop("longzi-tea.png", "cultura", (1160, 196, 1432, 468), notes="Cha e serenidade."),
  PoseCrop("longzi-culture-flag.png", "cultura", (25, 168, 305, 480), notes="Bandeira da China."),
  PoseCrop("longzi-lantern.png", "cultura", (300, 185, 598, 468), notes="Festival das lanternas."),
  PoseCrop("longzi-calligraphy.png", "cultura", (622, 178, 900, 462), notes="Caligrafia."),
  PoseCrop("longzi-great-wall.png", "cultura", (35, 582, 330, 862), notes="Grande Muralha."),
  PoseCrop("longzi-tones.png", "cultura", (1168, 565, 1438, 872), notes="Tons do mandarim."),
  PoseCrop("longzi-hanzi.png", "cultura", (908, 178, 1188, 470), notes="Aprendendo hanzi."),
  PoseCrop("longzi-vocabulary.png", "extra", (390, 728, 665, 972), notes="Cartao de vocabulario."),
  PoseCrop("longzi-home-map.png", "contextos", (45, 245, 242, 392), notes="Jornada no mapa."),
  PoseCrop("longzi-home-next-lesson.png", "contextos", (278, 238, 560, 392), notes="Proxima licao no quadro."),
  PoseCrop("longzi-home-review.png", "contextos", (585, 232, 770, 392), notes="Revisoes pendentes."),
  PoseCrop("longzi-home-proud.png", "contextos", (805, 225, 1030, 392), notes="Home progresso bom."),
  PoseCrop("longzi-home-heart.png", "contextos", (1052, 222, 1245, 392), notes="Continue assim."),
  PoseCrop("longzi-home-return.png", "contextos", (1276, 225, 1510, 392), notes="Voltar a estudar."),
  PoseCrop("longzi-morning.png", "contextos", (1285, 28, 1500, 190), notes="Bom dia."),
  PoseCrop("longzi-tea-focus.png", "contextos", (540, 42, 720, 195), notes="Hora do foco."),
  PoseCrop("longzi-night-study.png", "contextos", (760, 18, 990, 198), notes="Boa noite bons estudos."),
  PoseCrop("longzi-review-done.png", "contextos", (1288, 620, 1518, 778), notes="Exploracao concluida."),
  PoseCrop("longzi-festival.png", "cultura", (345, 585, 615, 872), notes="Celebracao cultural."),
  PoseCrop("longzi-red-envelope.png", "cultura", (650, 570, 900, 876), notes="Boa sorte."),
  PoseCrop("longzi-mooncake.png", "cultura", (885, 582, 1168, 862), notes="Festival do meio do outono."),
  PoseCrop("longzi-welcome.png", "contextos", (35, 42, 255, 190), notes="Abrir app/boas-vindas."),
  PoseCrop("longzi-culture-wise.png", "extra", (1080, 438, 1365, 710), notes="Estudioso e sabio."),
  PoseCrop("longzi-ready.png", "contextos", (270, 30, 462, 190), notes="Pronto para aprender."),
  PoseCrop("longzi-star.png", "contextos", (608, 425, 792, 590), notes="Incrivel com estrela."),
  PoseCrop("longzi-trophy.png", "contextos", (422, 425, 602, 590), notes="Conquista com trofeu."),
]


def ensure_dirs() -> None:
  POSES_DIR.mkdir(parents=True, exist_ok=True)
  PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
  DOCS_DESIGN_DIR.mkdir(parents=True, exist_ok=True)


def load_sheets() -> dict[str, Image.Image]:
  sheets: dict[str, Image.Image] = {}
  for key, filename in SHEETS.items():
    path = SHEETS_DIR / filename
    if not path.exists():
      raise FileNotFoundError(f"Sheet not found: {path}")
    sheets[key] = Image.open(path).convert("RGB")
  return sheets


def background_reference(img: Image.Image) -> tuple[int, int, int]:
  points: list[tuple[int, int, int]] = []
  w, h = img.size
  sample_points = [
    (0, 0),
    (w - 1, 0),
    (0, h - 1),
    (w - 1, h - 1),
    (w // 2, 0),
    (w // 2, h - 1),
    (0, h // 2),
    (w - 1, h // 2),
  ]
  for x, y in sample_points:
    points.append(img.getpixel((x, y)))
  return tuple(sorted(channel)[len(channel) // 2] for channel in zip(*points))


def is_background_pixel(pixel: tuple[int, int, int, int], bg: tuple[int, int, int], tolerance: int) -> bool:
  r, g, b, a = pixel
  if a == 0:
    return True

  dist = abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2])
  lum = (r + g + b) / 3
  sat = (max(r, g, b) - min(r, g, b)) / max(max(r, g, b), 1)

  close_to_sheet_bg = dist <= tolerance
  pale_sheet = lum >= 220 and sat <= 0.22 and r >= 215 and g >= 210 and b >= 198
  near_white = lum >= 238 and sat <= 0.28

  return close_to_sheet_bg or pale_sheet or near_white


def flood_background_mask(img: Image.Image, tolerance: int = 74) -> Image.Image:
  rgba = img.convert("RGBA")
  bg = background_reference(img)
  pixels = rgba.load()
  w, h = rgba.size
  foreground = Image.new("L", (w, h), 255)
  mask_pixels = foreground.load()
  queue: deque[tuple[int, int]] = deque()
  seen: set[tuple[int, int]] = set()

  def add_if_background(x: int, y: int) -> None:
    if (x, y) in seen:
      return
    if is_background_pixel(pixels[x, y], bg, tolerance):
      seen.add((x, y))
      queue.append((x, y))

  for x in range(w):
    add_if_background(x, 0)
    add_if_background(x, h - 1)
  for y in range(h):
    add_if_background(0, y)
    add_if_background(w - 1, y)

  while queue:
    x, y = queue.popleft()
    mask_pixels[x, y] = 0
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
      if 0 <= nx < w and 0 <= ny < h:
        add_if_background(nx, ny)

  return foreground.filter(ImageFilter.GaussianBlur(radius=0.45))


def trim_alpha(img: Image.Image, padding: int = 18) -> Image.Image:
  bbox = img.getbbox()
  if not bbox:
    return img
  left = max(0, bbox[0] - padding)
  top = max(0, bbox[1] - padding)
  right = min(img.width, bbox[2] + padding)
  bottom = min(img.height, bbox[3] + padding)
  return img.crop((left, top, right, bottom))


def export_pose(sheet: Image.Image, crop: PoseCrop) -> dict[str, object]:
  raw = sheet.crop(crop.box)
  mask = flood_background_mask(raw)
  rgba = raw.convert("RGBA")
  rgba.putalpha(mask)
  cleaned = trim_alpha(rgba)

  if max(cleaned.size) > 560:
    scale = 560 / max(cleaned.size)
    cleaned = cleaned.resize((round(cleaned.width * scale), round(cleaned.height * scale)), Image.Resampling.LANCZOS)

  out = POSES_DIR / crop.output
  cleaned.save(out, optimize=True)

  alpha = cleaned.getchannel("A")
  alpha_values = alpha.getextrema()
  transparent_pixels = alpha.histogram()[0]
  total_pixels = cleaned.width * cleaned.height

  return {
    "approved": crop.approved,
    "alpha_extrema": alpha_values,
    "file": crop.output,
    "notes": crop.notes,
    "sheet": crop.sheet,
    "size": cleaned.size,
    "transparent_ratio": round(transparent_pixels / total_pixels, 4),
  }


def checker(size: tuple[int, int], a: tuple[int, int, int], b: tuple[int, int, int], block: int = 12) -> Image.Image:
  img = Image.new("RGB", size, a)
  draw = ImageDraw.Draw(img)
  for y in range(0, size[1], block):
    for x in range(0, size[0], block):
      if ((x // block) + (y // block)) % 2:
        draw.rectangle((x, y, x + block - 1, y + block - 1), fill=b)
  return img


def render_preview(pose_files: Iterable[Path]) -> None:
  files = list(pose_files)
  cell_w, cell_h = 300, 210
  cols = 3
  rows = len(files)
  preview = Image.new("RGB", (cols * cell_w, max(1, rows) * cell_h), "#F7F2E7")
  draw = ImageDraw.Draw(preview)
  backgrounds = [
    ("light", Image.new("RGB", (cell_w, cell_h), "#F7F2E7")),
    ("dark", Image.new("RGB", (cell_w, cell_h), "#0F2D2D")),
    ("jade", checker((cell_w, cell_h), (44, 196, 178), (127, 224, 209))),
  ]

  for row, path in enumerate(files):
    original = Image.open(path).convert("RGBA")
    for col, (label, bg) in enumerate(backgrounds):
      x = col * cell_w
      y = row * cell_h
      panel = bg.copy()
      pose = original.copy()
      pose.thumbnail((150, 145), Image.Resampling.LANCZOS)
      px = (cell_w - pose.width) // 2
      py = 18
      panel.paste(pose, (px, py), pose)
      preview.paste(panel, (x, y))
      text_color = "#123232" if label != "dark" else "#FFFFFF"
      draw.text((x + 10, y + cell_h - 48), path.name[:34], fill=text_color)
      draw.text((x + 10, y + cell_h - 28), label, fill=text_color)

  preview_path = PREVIEW_DIR / "longzi-contact-sheet.png"
  preview.save(preview_path, optimize=True)

  html = [
    "<!doctype html>",
    "<html lang=\"pt-BR\">",
    "<head><meta charset=\"utf-8\"><title>Longzi Assets Preview</title>",
    "<style>body{font-family:Arial,sans-serif;background:#f7f2e7;color:#123232;margin:24px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}.card{border:1px solid #d8d0be;border-radius:8px;padding:12px;background:#fff}.samples{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.sample{height:120px;display:grid;place-items:center;border-radius:6px;overflow:hidden}.dark{background:#0f2d2d}.light{background:#f7f2e7}.jade{background:linear-gradient(135deg,#2cc4b2 0 50%,#7fe0d1 50%)}img{max-width:100%;max-height:110px;object-fit:contain}.name{font-size:12px;margin-top:8px;word-break:break-all}</style>",
    "</head><body><h1>Longzi Assets Preview</h1><p>Confira cada PNG em fundo claro, escuro e jade. Qualquer quadrado branco fica visivel aqui.</p><div class=\"grid\">",
  ]
  for path in files:
    rel = Path("..") / ".." / "src" / "assets" / "mascot" / "longzi" / "poses" / path.name
    html.append("<div class=\"card\"><div class=\"samples\">")
    for css in ("light", "dark", "jade"):
      html.append(f"<div class=\"sample {css}\"><img src=\"{rel.as_posix()}\" alt=\"{path.name}\"></div>")
    html.append(f"</div><div class=\"name\">{path.name}</div></div>")
  html.append("</div></body></html>")
  (DOCS_DESIGN_DIR / "longzi-assets-preview.html").write_text("\n".join(html), encoding="utf-8")


def main() -> None:
  ensure_dirs()
  sheets = load_sheets()
  log: list[dict[str, object]] = []

  for crop in POSES:
    log.append(export_pose(sheets[crop.sheet], crop))

  (PREVIEW_DIR / "longzi-extraction-log.json").write_text(json.dumps(log, ensure_ascii=False, indent=2), encoding="utf-8")
  render_preview(sorted(POSES_DIR.glob("longzi-*.png")))
  print(f"Generated {len(log)} Longzi poses in {POSES_DIR}")
  print(f"Preview: {PREVIEW_DIR / 'longzi-contact-sheet.png'}")


if __name__ == "__main__":
  main()
