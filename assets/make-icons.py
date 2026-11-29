"""Generate site icons from assets/org-avatar.jpg (needs Pillow)."""
from PIL import Image, ImageDraw, ImageFont

SRC = r"H:\myweb.site\ceruleancode\assets\org-avatar.jpg"
PUB = r"H:\myweb.site\ceruleancode\public"
im = Image.open(SRC).convert("RGB")


def circular(img, size):
    out = img.resize((size, size), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    out.putalpha(mask.resize((size, size), Image.LANCZOS))
    return out


# favicon: tight crop on hat + face so it reads at 16-32px
im.crop((165, 30, 925, 790)).resize((96, 96), Image.LANCZOS).save(PUB + r"\favicon.png", optimize=True)

# apple touch icon: iOS applies its own rounding
im.resize((180, 180), Image.LANCZOS).save(PUB + r"\apple-touch-icon.png", optimize=True)

# in-page avatar: transparent corners, so it looks round without CSS tricks
circular(im, 256).save(PUB + r"\avatar.png", optimize=True)

# nav mark: same head crop as the favicon, so it still reads at 26px
circular(im.crop((165, 30, 925, 790)), 192).save(PUB + r"\avatar-mark.png", optimize=True)

# og image: black canvas, round avatar left, wordmark right
W, H, size = 1200, 630, 420
og = Image.new("RGB", (W, H), (0, 0, 0))
d = ImageDraw.Draw(og)
og.paste(im.resize((size, size), Image.LANCZOS), (90, (H - size) // 2), circular(im, size).split()[3])
d.text((580, 210), "CeruleanCode", font=ImageFont.truetype(r"C:\Windows\Fonts\msyhbd.ttc", 64), fill=(255, 255, 255))
d.text((580, 300), "把每天打开的软件，做到不将就。", font=ImageFont.truetype(r"C:\Windows\Fonts\msyh.ttc", 34), fill=(204, 204, 204))
d.text((580, 370), "an open-source organization · PiliPlus-Next", font=ImageFont.truetype(r"C:\Windows\Fonts\msyh.ttc", 26), fill=(122, 122, 122))
og.save(PUB + r"\og-image.png", optimize=True)

for n in ("favicon.png", "apple-touch-icon.png", "avatar.png", "avatar-mark.png", "og-image.png"):
    print(n, Image.open(PUB + "\\" + n).size)
