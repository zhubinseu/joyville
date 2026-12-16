from playwright.sync_api import sync_playwright
import json,math,time
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-webgl','--disable-gpu'])
 page=b.new_page(viewport={'width':1440,'height':960},device_scale_factor=1)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(open('/mnt/data/3D_floorplan_v05.html').read().replace('requestAnimationFrame(frame);loadThree();','requestAnimationFrame(frame);'),wait_until='load');page.wait_for_function('window.v05Diagnostics && v05Diagnostics.state.actors.every(a=>a.triangles>0 && a.geometry>0)',timeout=20000)
 def state():return page.evaluate('v05Diagnostics.state')
 print('initial',json.dumps(state(),ensure_ascii=False),flush=True)
 page.locator('#third').click();page.wait_for_timeout(900);page.screenshot(path='/mnt/data/floorplan_v05_dual.png');s0=state();print('third',s0,flush=True)
 page.keyboard.down('w');page.wait_for_timeout(900);page.keyboard.up('w');page.wait_for_timeout(200);s1=state();print('move',s1,flush=True)
 assert s0['actors'][0]['pos']!=s1['actors'][0]['pos'];assert s0['actors'][1]['pos']==s1['actors'][1]['pos']
 page.keyboard.press('2');page.wait_for_timeout(300);s2=state();assert s2['controlled']=='female';assert s1['actors'][0]['pos']==s2['actors'][0]['pos'];assert s1['actors'][1]['pos']==s2['actors'][1]['pos'];print('switch',s2,flush=True)
 page.locator('#walk').click();page.wait_for_timeout(250);s3=state();assert s3['actors'][0]['geometry']>0 and s3['actors'][1]['geometry']==0;print('first',s3,flush=True)
 page.locator('#third').click();page.wait_for_timeout(250);page.screenshot(path='/mnt/data/floorplan_v05_female.png')
 # use import to selected slot
 page.locator('#avatarFile').set_input_files('/mnt/data/v04_assets/male.glb');page.wait_for_function("v05Diagnostics.state.actors[1].kind==='custom'");s4=state();assert s4['actors'][0]['kind']=='male';print('import',s4,flush=True)
 page.locator('#pano').click();page.wait_for_timeout(600);page.locator('#third').click();page.wait_for_timeout(250);s5=state();assert s5['actors'][0]['pos']==s4['actors'][0]['pos'];assert s5['actors'][1]['pos']==s4['actors'][1]['pos'];print('pano roundtrip OK',flush=True)
 page.locator('#pairReset').click();page.wait_for_timeout(250);page.keyboard.press('1');page.wait_for_timeout(250);s6=state();assert s6['controlled']=='male';print('reset',s6,flush=True)
 assert not errors,errors
 print('PASS',flush=True);b.close()
