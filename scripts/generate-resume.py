"""Generate the downloadable résumé from the supplied portfolio content.
Requires ReportLab. Review the generated PDF before publishing.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / "data" / "portfolio.json").read_text(encoding="utf-8"))
font_dir = Path("C:/Windows/Fonts")
if (font_dir / "arial.ttf").exists() and (font_dir / "arialbd.ttf").exists():
    pdfmetrics.registerFont(TTFont("Portfolio", str(font_dir / "arial.ttf")))
    pdfmetrics.registerFont(TTFont("PortfolioBold", str(font_dir / "arialbd.ttf")))
    regular, bold = "Portfolio", "PortfolioBold"
else:
    regular, bold = "Helvetica", "Helvetica-Bold"

output = ROOT / "test-results" / "resume-draft.pdf"
output.parent.mkdir(parents=True, exist_ok=True)
pdf = canvas.Canvas(str(output), pagesize=A4)
pdf.setTitle(data["name"] + " | Resume")
pdf.setAuthor(data["name"])
width, height = A4
margin = 42
usable = width - margin * 2
ink = colors.HexColor("#203039")
muted = colors.HexColor("#52636a")
accent = colors.HexColor("#116b60")
line = colors.HexColor("#d6ddd6")
y = height - 43


def text(value, size=9.2, leading=13, color=muted, font_name=regular, gap=3):
    global y
    style = ParagraphStyle("body", fontName=font_name, fontSize=size, leading=leading,
                           textColor=color, alignment=TA_LEFT, spaceAfter=0)
    para = Paragraph(escape(value), style)
    _, h = para.wrap(usable, 800)
    para.drawOn(pdf, margin, y - h)
    y -= h + gap


def heading(value):
    global y
    y -= 7
    pdf.setStrokeColor(line)
    pdf.line(margin, y, width - margin, y)
    y -= 8
    text(value.upper(), 9, 12, accent, bold, 5)


text(data["name"], 25, 30, ink, bold, 1)
text(data["title"], 12, 16, accent, bold, 3)
text(data["location"] + "  |  " + data["email"], 9, 12, muted, regular, 2)
for label, url in [("GitHub", data["github"]), ("LinkedIn", data["linkedin"]),
                   ("LeetCode", data["leetcode"]), ("Portfolio", data["site"])]:
    x = margin + [0, 69, 144, 219][["GitHub", "LinkedIn", "LeetCode", "Portfolio"].index(label)]
    pdf.setFillColor(accent)
    pdf.setFont(bold, 9)
    pdf.drawString(x, y - 10, label)
    pdf.linkURL(url, (x, y - 12, x + pdfmetrics.stringWidth(label, bold, 9), y), relative=0)
y -= 18
heading("Profile")
text(data["description"], 9.5, 13)
heading("Education")
edu = data["education"]
text(edu["college"] + " · " + edu["location"], 10, 13, ink, bold, 1)
text(edu["degree"] + "  |  " + edu["period"] + "  |  CGPA " + edu["cgpa"])
heading("Experience")
for item in data["experience"]:
    text(item["company"] + "  |  " + item["role"], 10, 13, ink, bold, 1)
    text(item["period"] + " · " + item["workplace"], 8.5, 11, accent, regular, 2)
    for contribution in item["contributions"]:
        text("• " + contribution.replace(" according to my résumé", ""), 8.7, 11.5, muted, regular, 1)
    y -= 4
heading("Selected projects")
for project in data["projects"][:4]:
    text(project["title"] + "  |  " + ", ".join(project["stack"]), 9.5, 12, ink, bold, 1)
    text(project["summary"], 8.7, 11.5, muted, regular, 3)
heading("Technical skills")
for group in data["skills"]:
    text(group["name"] + ": " + ", ".join(group["items"]), 8.5, 11, muted, regular, 1)
heading("Certifications")
for credential in data["credentials"]:
    text(credential, 8.7, 11, muted, regular, 1)
if y < 25:
    raise RuntimeError("Résumé content exceeds the page. Adjust the layout before publishing.")
pdf.showPage()
pdf.save()
print("Created", output, "Remaining page space:", round(y), "pt")

