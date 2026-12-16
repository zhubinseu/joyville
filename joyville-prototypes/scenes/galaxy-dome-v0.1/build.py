from pathlib import Path
import json,base64
p=Path(__file__).parent
sky='const SKY_B64='+json.dumps({k:'data:image/jpeg;base64,'+base64.b64encode((p/(k+'.jpg')).read_bytes()).decode() for k in ['galaxy','nebula']})+';\n'
s='\n'.join((p/x).read_text() for x in ['engine.js','avatars.js','world.js'])+'\n'+sky+(p/'app.js').read_text()
(p/'index.html').write_text((p/'index.template.html').read_text().replace('/*__SCRIPT__*/',s));(p.parent/'Joyville_Galaxy_Dome_V01.html').write_text((p/'index.html').read_text())
