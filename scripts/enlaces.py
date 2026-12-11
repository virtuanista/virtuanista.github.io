# python scripts/enlaces.py  ->  comprueba en dist/ los enlaces e imágenes locales (archivo y #ancla) y avisa de descripciones cortas.
# Mira archivos, no respuestas HTTP: un servidor local enseña el listado de una carpeta sin index.html y GitHub Pages da 404.
import os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
ids, pags = {}, []
for d, _, fs in os.walk(R):
    for f in fs:
        if f.endswith('.html'):
            p = os.path.join(d, f); s = open(p, encoding='utf-8').read(); pags.append((p, s))
            ids[os.path.normpath(p)] = set(re.findall(r'\bid="([^"]+)"', s))
n = 0; mal = []; cortas = 0
for p, s in pags:
    rel = '/' + os.path.relpath(p, R).replace('\\', '/')
    m = re.search(r'<meta name="description" content="([^"]*)"', s)
    if 'http-equiv="refresh"' not in s and 'content="noindex"' not in s and (not m or len(m.group(1)) < 100): cortas += 1; print('descripción corta', rel, len(m.group(1)) if m else 0)
    for u in set(re.findall(r'(?:href|src)="([^"]+)"', s)):
        if re.match(r'(https?:|mailto:|data:|tel:|//)', u): continue
        n += 1; ruta, _, ancla = u.partition('#'); ruta = ruta.split('?')[0]
        if not ruta: dest = p
        else:
            dest = os.path.join(R, ruta.lstrip('/')) if ruta.startswith('/') else os.path.join(os.path.dirname(p), ruta)
            if ruta.endswith('/') or os.path.isdir(dest): dest = os.path.join(dest, 'index.html')
        dest = os.path.normpath(dest)
        if not os.path.isfile(dest): mal.append((rel, u, 'no existe'))
        elif ancla and dest in ids and ancla not in ids[dest]: mal.append((rel, u, 'sin ancla'))
for x in mal[:40]: print(*x)
print(f'{len(pags)} páginas, {n} enlaces locales, {len(mal)} rotos, {cortas} descripciones de menos de 100 caracteres')
sys.exit(1 if mal else 0)
