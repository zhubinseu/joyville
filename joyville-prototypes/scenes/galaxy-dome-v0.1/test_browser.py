from playwright.sync_api import sync_playwright
from pathlib import Path
p=Path(__file__).parent
with sync_playwright() as s:
 b=s.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']);pg=b.new_page(viewport={'width':1440,'height':900});errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('console',lambda m:print('console',m.text[:300]) if m.type=='error' else None)
 pg.set_content((p/'index.html').read_text(),wait_until='load');pg.wait_for_function('window.galaxyDome && galaxyDome.renders>1',timeout=30000);print('ready',pg.evaluate('({engine:galaxyDome.engine,mode:galaxyDome.mode,chairs:galaxyDome.chairs.length,models:Object.values(galaxyDome.actors).map(a=>a.model.clips.map(c=>c.name))})'),flush=True)
 def shot(name):
  pg.wait_for_timeout(300);pg.screenshot(path=str(p.parent/('Galaxy_Dome_'+name+'.png')))
 shot('galaxy');pg.click('[data-mode=third]');shot('dual');before=pg.evaluate('galaxyDome.actors.male.pos.slice()');pg.keyboard.down('w');pg.wait_for_timeout(1000);pg.keyboard.up('w');after=pg.evaluate('galaxyDome.actors.male.pos.slice()');print('move',before,after,flush=True);assert after!=before
 pg.keyboard.press('2');assert pg.evaluate('galaxyDome.active')=='female';assert pg.evaluate('galaxyDome.actors.male.pos')==after
 pg.click('[data-show=nebula]');pg.click('[data-mode=first]');shot('nebula');pg.click('[data-show=solar]');shot('solar');assert pg.evaluate('galaxyDome.show')=='solar';pg.click('#playPause');t=pg.evaluate('galaxyDome.clock');pg.wait_for_timeout(300);assert t==pg.evaluate('galaxyDome.clock');pg.click('#playPause');pg.click('[data-spot=gate]');pg.keyboard.press('e');assert not pg.evaluate('galaxyDome.actors.female.inside');pg.click('#enter');assert pg.evaluate('galaxyDome.actors.female.inside');assert pg.evaluate('galaxyDome.blocked(galaxyDome.chairs[0].x,galaxyDome.chairs[0].z)');assert pg.evaluate('galaxyDome.blocked(21,0)');pg.click('#outside');shot('exterior');pg.click('#cut');shot('cutaway');print('errors',errors,flush=True);assert not errors;b.close()
