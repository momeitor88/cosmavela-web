"""Builds the link pages from templates/link.html and worlds.json.

Run `python build.py` after changing either file and commit the output: GitHub Pages serves
the repository as it is, with no build step.

For every world it writes /reto/<world>/index.html and /i/<world>/index.html, so a shared link
answers 200 with the world's title in its preview. /404.html takes any other path, and
/worlds.js gives link.js the titles and tier names.
"""

import html
import json
import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parent
TEMPLATE = (ROOT / "templates" / "link.html").read_text(encoding="utf-8")
WORLDS = json.loads((ROOT / "worlds.json").read_text(encoding="utf-8"))


def page(title: str) -> str:
    return TEMPLATE.replace("{{title}}", html.escape(title))


def write(path: pathlib.Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def main() -> None:
    for kind in ("reto", "i"):
        shutil.rmtree(ROOT / kind, ignore_errors=True)
        for world, info in WORLDS.items():
            write(ROOT / kind / world / "index.html", page(info["title"]))
    write(ROOT / "404.html", page("Cosmavela"))
    write(ROOT / "worlds.js", "window.COSMAVELA_WORLDS = " + json.dumps(WORLDS, ensure_ascii=False, indent=2) + ";\n")


if __name__ == "__main__":
    main()
