#!/usr/bin/env python3
"""Собирает репозиторий SofLuv для GitHub Pages: index.html + css/ + js/ + vendor/ + fonts/ + supabase/."""
import os, re, shutil, sys
SRC = os.path.dirname(os.path.abspath(__file__))
REPO_MODE = os.path.basename(SRC) == 'src'   # запуск из репозитория: python3 src/build.py — пересобирает index.html, css, js
OUT = os.path.dirname(SRC) if REPO_MODE else (sys.argv[1] if len(sys.argv) > 1 else os.path.join(SRC, 'repo'))
NPM = '/tmp/npmx'
JS = ['icons.js','shader.js','app.js','crypto.js','cloud.js','loop.js','mech.js','life.js','ldr.js','cycle.js','geo.js','media.js','tour.js','perm.js','ui.js','name.js','wx.js','us.js']
def rd(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
os.makedirs(OUT, exist_ok=True)
for d in ('css','js','vendor','fonts','icons','supabase/functions/notify'): os.makedirs(os.path.join(OUT, d), exist_ok=True)
main, us = rd('main.html'), rd('us.html')
css = []
def take_styles(html):
    out = re.sub(r'<style>(.*?)</style>', lambda m: (css.append(m.group(1)), '')[1], html, flags=re.S); return out
main = take_styles(main); us = take_styles(us)
open(os.path.join(OUT,'css/app.css'),'w',encoding='utf-8').write('/* SofLuv · стили (собрано из main.html и us.html) */\n' + '\n'.join(css).replace('url(fonts/','url(../fonts/'))
head_end = main.index('</head>')
head = main[:head_end]; body = main[head_end+len('</head>'):]
CSP = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.basemaps.cartocdn.com; media-src 'self' blob:; "
       "font-src 'self'; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.open-meteo.com; "
       "worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'")
head = head.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">\n<meta name="referrer" content="no-referrer">' % CSP)
head += ('<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
         '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="default">\n'
         '<link rel="stylesheet" href="css/app.css">\n')
body = body.replace('</body></html>', '').replace('</body>', '').replace('</html>', '')
def page(test=False):
    s = head + '</head>' + body + us + '\n<script src="config.js"></script>\n<script src="vendor/supabase.js"></script>\n<script src="vendor/qrcode.js"></script>\n'
    if test: s += '<script src="js/test-flag.js"></script>\n'
    return s + '<script src="js/app.js"></script>\n</body></html>\n'
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(page())
open(os.path.join(OUT,'test.html'),'w',encoding='utf-8').write(page(True))
open(os.path.join(OUT,'js/test-flag.js'),'w').write('window.__TEST=1;\n')
app = '/* SofLuv · приложение (собрано build.py из исходников). Исходники — в папке src/ */\n(()=>{\n' + '\n'.join(rd(f) for f in JS) + \
      "\nif('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});\nrequestAnimationFrame(frame);\n})();\n"
open(os.path.join(OUT,'js/app.js'),'w',encoding='utf-8').write(app)
if REPO_MODE:
    print('built', OUT); sys.exit(0)
# исходники рядом — чтобы было что править
os.makedirs(os.path.join(OUT,'src'), exist_ok=True)
for f in JS + ['main.html','us.html','build.py']: shutil.copy(os.path.join(SRC,f), os.path.join(OUT,'src',f))
for f in ('sw.js','manifest.webmanifest','README.md'):
    if os.path.exists(os.path.join(SRC,f)): shutil.copy(os.path.join(SRC,f), os.path.join(OUT,f))
if not os.path.exists(os.path.join(OUT,'config.js')): shutil.copy(os.path.join(SRC,'config.js'), os.path.join(OUT,'config.js'))
for f in os.listdir(os.path.join(SRC,'icons')): shutil.copy(os.path.join(SRC,'icons',f), os.path.join(OUT,'icons',f))
shutil.copy(os.path.join(SRC,'supabase/schema.sql'), os.path.join(OUT,'supabase/schema.sql'))
if os.path.exists(os.path.join(SRC,'supabase/functions/notify/index.ts')): shutil.copy(os.path.join(SRC,'supabase/functions/notify/index.ts'), os.path.join(OUT,'supabase/functions/notify/index.ts'))
# сторонние файлы — свои копии, без CDN
shutil.copy(f'{NPM}/x_supabase-supabase-js-2.120.0/package/dist/umd/supabase.js', os.path.join(OUT,'vendor/supabase.js'))
shutil.copy(f'{NPM}/x_qrcode-generator-2.0.4/package/dist/qrcode.js', os.path.join(OUT,'vendor/qrcode.js'))
# шрифты: Inter и Inter Tight переменные (любой вес от 100 до 900), SIL OFL
for n in os.listdir(os.path.join(SRC,'fonts')): shutil.copy(os.path.join(SRC,'fonts',n), os.path.join(OUT,'fonts',n))
os.makedirs(os.path.join(OUT,'tools'), exist_ok=True)
for f in ('vapid.html','vapid.js'): shutil.copy(os.path.join(SRC,'tools',f), os.path.join(OUT,'tools',f))
for f in ('legal.html','admin.html','admin.js'):
    if os.path.exists(os.path.join(SRC,f)): shutil.copy(os.path.join(SRC,f), os.path.join(OUT,f))
open(os.path.join(OUT,'.nojekyll'),'w').write('')
print('built', OUT)
