from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-webgl','--disable-gpu'])
 page=b.new_page(viewport={'width':1440,'height':960});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
 page.set_content(open('/mnt/data/3D_floorplan_v05.html').read().replace('requestAnimationFrame(frame);loadThree();','requestAnimationFrame(frame);'),wait_until='load')
 page.wait_for_function('window.v05Diagnostics && v05Diagnostics.state.actors.every(a=>a.geometry>0)',timeout=20000)
 page.locator('#third').click();page.wait_for_timeout(300);page.screenshot(path='/mnt/data/floorplan_v05_dual.png')
 # direct stepping uses same moveAvatar logic, no dependency on headless fps
 result=page.evaluate('''()=>{let m=actors.male,f=actors.female;let before=f.pos.slice();yaw=Math.atan2(f.pos[0]-m.pos[0],f.pos[2]-m.pos[2]);keys.add('w');keys.add('shift');let ran=false;for(let i=0;i<120;i++){moveAvatar(.025);ran||=avatar.state==='run';}keys.clear();moveAvatar(.025);let distance=Math.hypot(m.pos[0]-f.pos[0],m.pos[2]-f.pos[2]);return {ran,distance,minimum:m.radius+f.radius+.035,femaleUnchanged:before.every((x,i)=>x===f.pos[i]),blocked:actorBlocked(m,...[f.pos[0],f.pos[2]])};}''')
 print('collision',json.dumps(result));assert result['ran'] and result['femaleUnchanged'] and result['blocked'] and result['distance']>=result['minimum']-1e-8 and result['distance']<result['minimum']+.12
 page.locator('#pairReset').click();page.keyboard.press('2');page.wait_for_timeout(200)
 result=page.evaluate('''()=>{let m=actors.male,f=actors.female,before=m.pos.slice(),fp=f.pos.slice();yaw=Math.PI/2;keys.add('w');for(let i=0;i<12;i++)moveAvatar(.025);let moving=avatar.state==='walk';keys.clear();moveAvatar(.025);return {moving,femaleMoved:Math.hypot(f.pos[0]-fp[0],f.pos[2]-fp[2])>.1,maleUnchanged:before.every((x,i)=>x===m.pos[i])}}''');print('female walk',result);assert all(result.values())
 page.locator('#pano').click();page.wait_for_timeout(200);assert page.locator('#sceneRoles').is_hidden();print('pano hides dynamic role controls')
 page.locator('#third').click();page.wait_for_timeout(200);assert page.locator('#sceneRoles').is_visible();print('pano returns')
 page.locator('#overview').click();page.wait_for_timeout(1100);page.screenshot(path='/mnt/data/floorplan_v05_overview.png');assert not errs,errs
 print('PASS');b.close()
