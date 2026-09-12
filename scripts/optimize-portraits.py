"""Create responsive WebP derivatives from role-labelled sources; preserve originals."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'public' / 'media' / 'director'
for role in ['ceo', 'cto', 'cfo', 'executive-director']:
    with Image.open(root / f'{role}.png') as source:
        source = source.convert('RGB')
        for width in sorted({320, min(640, source.width)}):
            height = round(source.height * width / source.width)
            target = root / f'{role}-{width}.webp'
            source.resize((width, height), Image.Resampling.LANCZOS).save(target, 'WEBP', quality=84, method=6)
            print(f'{target.name}: {width}x{height}, {target.stat().st_size} bytes')
