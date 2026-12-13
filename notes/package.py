"""Build reproducible ZIP downloads from the eight notes in each edition."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


root = Path(__file__).resolve().parent
editions = {"or": "original", "en": "english", "cn": "chinese"}
formats = {"pdf": "compiled", "tex": "typeset"}
notes = ("mt1", "mt2", "mt3", "mt4", "mt5", "lo1", "lo2", "lo3")


def package():
    output = root / "archives"
    output.mkdir(exist_ok=True)
    for code, edition in editions.items():
        for ext, folder in formats.items():
            files = [root / folder / code / f"{note}-{code[0]}.{ext}" for note in notes]
            for path in files:
                if not path.is_file() or not path.stat().st_size:
                    raise ValueError(f"Missing or empty note: {path}")
            target = output / f"tmua-{edition}-{ext}.zip"
            with ZipFile(target, "w") as archive:
                for path in files:
                    # Fixed metadata keeps unchanged downloads identical across builds.
                    entry = ZipInfo(path.name)
                    entry.create_system = 3
                    entry.external_attr = 0o100644 << 16
                    archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
            print(f"{target.name} ({len(files)} files)")


if __name__ == "__main__":
    package()
