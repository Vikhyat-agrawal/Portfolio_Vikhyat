"""Build optimized portfolio images from the retained source assets."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "public" / "images"
IMAGES.mkdir(parents=True, exist_ok=True)


def save_fit(source, destination, size, crop=None):
    with Image.open(source) as image:
        image = image.convert("RGB")
        if crop:
            image = image.crop(crop)
        image = ImageOps.fit(image, size, method=Image.Resampling.LANCZOS)
        image.save(destination, "WEBP", quality=84, method=6)


save_fit(ROOT / "public" / "vikhyat-photo.png", IMAGES / "vikhyat-portrait.webp",
         (880, 995), (250, 650, 2774, 3500))
save_fit(ROOT / "public" / "projects" / "travel-mate.png", IMAGES / "travelmate.webp", (1440, 900))
save_fit(IMAGES / "tasknotes.jpg", IMAGES / "tasknotes.webp", (720, 450), (360, 210, 1080, 660))
save_fit(IMAGES / "fintrack-dashboard.png", IMAGES / "fintrack-dashboard.webp",
         (1440, 900), (0, 0, 1440, 900))
save_fit(IMAGES / "fintrack-reports.png", IMAGES / "fintrack-reports.webp",
         (1440, 900), (0, 0, 1440, 900))


def font(size, bold=False):
    names = ["segoeuib.ttf", "arialbd.ttf"] if bold else ["segoeui.ttf", "arial.ttf"]
    for name in names:
        path = Path("C:/Windows/Fonts") / name
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.truetype("DejaVuSans.ttf", size)


social = Image.new("RGB", (1200, 630), "#f8f7f3")
draw = ImageDraw.Draw(social)
draw.rounded_rectangle((65, 62, 144, 141), radius=17, outline="#116b60", width=3)
draw.text((76, 80), "VA.", font=font(36, True), fill="#116b60")
draw.line((66, 201, 1150, 201), fill="#d6ddd6", width=2)
draw.text((64, 242), "Vikhyat Agrawal", font=font(78, True), fill="#203039")
draw.text((68, 355), "Full-Stack Developer & AI Application Developer", font=font(32), fill="#116b60")
draw.text((68, 516), "SOFTWARE ENGINEERING PORTFOLIO   /   JAIPUR, INDIA", font=font(19, True), fill="#52636a")
social.save(IMAGES / "social-preview.png", optimize=True)
print("Optimized portfolio images and social preview created.")

