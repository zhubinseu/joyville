from pathlib import Path
p=Path(__file__).parent
s="\n".join((p/f).read_text() for f in ["engine.js","world.js","avatars.js","app.js"])
(p/"index.html").write_text((p/"index.template.html").read_text().replace("/*__SCRIPT__*/",s))
