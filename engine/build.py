"""Build a lesson page: python3 engine/build.py step1-foundations/02-relations-functions"""
import json, pathlib, re, sys

ENG = pathlib.Path(__file__).parent

def build(d):
    d = pathlib.Path(d)
    src = (d / "lesson.html").read_text()
    meta = json.loads(re.search(r"<!-- @meta(.*?)-->", src, re.S).group(1))
    parts = dict(re.findall(r"<!-- @(\w+) -->\n(.*?)(?=<!-- @\w+ -->|\Z)", src, re.S))
    code = {f.suffix[1:]: f.read_text() for f in sorted((d / "code").glob("*.*"))}
    vals = {**meta, **{k: v.strip() for k, v in parts.items()},
            "css": (ENG / "lesson.css").read_text(), "engine": (ENG / "engine.js").read_text(),
            "lessonjs": (d / "lesson.js").read_text(),
            "code": json.dumps(code, ensure_ascii=False).replace("</", "<\\/")}
    html = re.sub(r"\{\{(\w+)\}\}", lambda m: vals[m.group(1)], (ENG / "shell.html").read_text())
    (d / "index.html").write_text(html)
    return d / "index.html"

if __name__ == "__main__":
    for d in sys.argv[1:]:
        print(build(d))
