from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

folder = Path("public/images/products")
files = sorted(
    list(folder.glob("*.webp")) + list(folder.glob("*.jpg"))
)

columns = 5
cell_width = 250
cell_height = 290
padding = 15

rows = (len(files) + columns - 1) // columns

sheet = Image.new(
    "RGB",
    (columns * cell_width, rows * cell_height),
    "white"
)

draw = ImageDraw.Draw(sheet)

for index, path in enumerate(files):
    with Image.open(path) as original:
        image = original.convert("RGB")
        image.thumbnail((220, 235))

    x = (index % columns) * cell_width
    y = (index // columns) * cell_height

    image_x = x + (cell_width - image.width) // 2
    image_y = y + 5

    sheet.paste(image, (image_x, image_y))

    draw.text(
        (x + padding, y + 250),
        path.name,
        fill="black"
    )

sheet.save("contact-sheet.jpg", quality=90)

print(f"Created contact sheet with {len(files)} images!")
print("Saved as contact-sheet.jpg")
