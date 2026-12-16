from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1440,'height':900});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.on('console',lambda m:print('console',m.type,m.text[:200]) if m.type=='error' else None)
 page.set_content((Path(__file__).parent/'index.html').read_text(),wait_until='load');page.wait_for_function('window.joyville && joyville.renders>0',timeout=40000);print('loaded',page.evaluate('({engine:joyville.engine,tri:joyville.triangles,models:Object.values(joyville.actors).map(a=>({total:a.model?.total,clips:a.model?.clips.map(c=>c.name)})),renders:joyville.renders})'))
 page.screenshot(path=str(Path(__file__).parent/'previews'/'Joyville_v070_overview.png'));page.click('[data-mode=third]');page.wait_for_timeout(700);page.screenshot(path=str(Path(__file__).parent/'previews'/'Joyville_v070_street.png'));
 before=page.evaluate('joyville.actors.male.pos.slice()');page.keyboard.down('w');page.wait_for_timeout(1100);page.keyboard.up('w');after=page.evaluate('joyville.actors.male.pos.slice()');print('move',before,after);assert before!=after
 page.keyboard.press('2');assert page.evaluate('joyville.avatar.slot')=='female';assert page.evaluate('joyville.actors.male.pos')==after
 page.evaluate('joyville.choose(1)');page.wait_for_timeout(650);page.screenshot(path=str(Path(__file__).parent/'previews'/'Joyville_v070_space.png'));page.evaluate('joyville.choose(2)');page.wait_for_timeout(600);page.screenshot(path=str(Path(__file__).parent/'previews'/'Joyville_v070_park.png'));page.click('[data-mode=first]');page.wait_for_timeout(300);assert page.evaluate('joyville.mode')=='first'; print('collision',page.evaluate('({mall:joyville.blocked(62,-5),edge:joyville.blocked(101,0),entries:joyville.spots.map(s=>!joyville.blocked(...s.entry))})'));print('errors',errs);assert not errs
 b.close()
