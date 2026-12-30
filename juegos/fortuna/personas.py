"""PIELES Y ROPA: toma las texturas originales (Rocketbox) y deja en recursos/piel las versiones joven y mayor (_v), con la ropa del color de cada barrio.
python3 juegos/fortuna/personas.py carpeta_con_las_personas"""
import glob, os, sys, numpy as np
from PIL import Image, ImageFilter
from multiprocessing import Pool
A = sys.argv[1]; R = os.path.join(os.path.dirname(__file__), '../../recursos/piel'); os.makedirs(R, exist_ok=True)
P = {'Female_Adult_05': 'nora', 'Business_Male_05': 'marcus', 'Female_Adult_15': 'ruth', 'Male_Adult_10': 'owen', 'Male_Adult_16': 'cole'}
F = {os.path.basename(d): d for d in glob.glob(A + '/*/*') if os.path.isdir(d)}
def tex(n, k):
    f = [x for x in glob.glob(F[n] + f'/Textures/*_{k}.tga') if 'wrinkle' not in x]; return Image.open(f[0]) if f else None
def hsv(im): return np.asarray(im.convert('HSV')).astype(float) / 255
def tinta(im, m, h, s=1., v=1.):
    H = hsv(im); H[..., 0] = np.where(m, h, H[..., 0]); H[..., 1] = np.where(m, np.clip(H[..., 1] * s, 0, 1), H[..., 1]); H[..., 2] = np.where(m, np.clip(H[..., 2] * v, 0, 1), H[..., 2]); return Image.fromarray((H * 255).astype('uint8'), 'HSV').convert('RGB')
def ropa(q, im):
    H = hsv(im); h, s, v = H[..., 0], H[..., 1], H[..., 2]; n = im.size[0]; Y, X = np.mgrid[0:n, 0:n] / n
    if q == 'nora': mano = (Y < .30) & ((X < .27) | (X > .73)); return tinta(im, ((h < .06) | (h > .9)) & ~mano & (Y < .85) & ~((X > .42) & (X < .56) & (Y > .40) & (Y < .70) & (h < .06) & (h > .03)), .065, 1.75, .93)
    if q == 'marcus': return tinta(im, (h > .7) & (h < .92) & (s > .2), .07, 1.5, 1)
    if q == 'ruth': return tinta(im, (h > .55) & (h < .75) & (s > .15), .60, 1.35, 1.02)
    if q == 'owen': return tinta(im, ((h < .035) | (h > .95)) & (s > .45), .40, .8, .95)
    if q == 'cole': jean = (Y < .44) & ((X < .30) | (X > .70)); return tinta(im, (h > .5) & (h < .68) & (s > .25) & ~jean, .945, .95, 1.42)
def suave(a, r): return np.asarray(Image.fromarray(np.clip(a, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)
def uno(n):
    q = P.get(n, n.lower()); lado = 2048 if n in P else 1024; peque = lambda im: im.resize((lado, lado), Image.LANCZOS)
    c, b, o = tex(n, 'head_color').convert('RGB'), tex(n, 'body_color').convert('RGB'), tex(n, 'opacity_color')
    if n in P: b = ropa(q, b)
    peque(c).save(f'{R}/{q}_head.jpg', quality=93); peque(b).save(f'{R}/{q}_body.jpg', quality=92)
    for k in ('head', 'body'):
        peque(tex(n, k + '_normal').convert('RGB')).save(f'{R}/{q}_{k}_n.jpg', quality=93)
        e = np.asarray(peque(tex(n, k + '_specular').convert('L'))).astype(float) / 255; r = np.clip((.62 if k == 'head' else .92) - e * (.55 if k == 'head' else .5), .12, 1); z = np.zeros_like(r); Image.fromarray((np.dstack([z, r, z]) * 255).astype('uint8')).save(f'{R}/{q}_{k}_r.jpg', quality=90)
    if o: peque(o.convert('RGBA')).save(f'{R}/{q}_opacity.png', compress_level=4)
    if n in P:  # MAYOR: detalle de piel de una persona mayor (todas las cabezas comparten el plano) y pelo cano
        a = np.asarray(c).astype(float); v = np.asarray(tex('Business_Male_07', 'head_color').convert('RGB').resize(c.size)).astype(float); m = c.size[0]; Y, X = np.mgrid[0:m, 0:m] / m
        cara = np.clip((1.0 - np.sqrt(((X - .5) / .235) ** 2 + ((Y - .33) / .235) ** 2)) / .22, 0, 1); ojos = (Y > .58) & (X < .355); parp = 1 - np.clip(1.6 - np.sqrt(((np.abs(X - .5) - .075) / .045) ** 2 + ((Y - .277) / .028) ** 2), 0, 1); cara = cara * parp; det = v.mean(2, keepdims=True) - suave(v, m / 60).mean(2, keepdims=True)
        lum = a.mean(2) / 255; piel = np.median(a[int(m * .43):int(m * .47), int(m * .45):int(m * .55)].reshape(-1, 3), 0); dif = np.abs(a / (a.sum(2, keepdims=True) + 1) - piel / piel.sum()).sum(2); osc = piel.mean() / 255 - lum
        frente = np.clip((.30 - Y) / .05, 0, 1); fuera = np.clip((np.abs(X - .5) - .13) / .05, 0, 1); ceja = np.clip((.17 - np.abs(X - .5)) / .03, 0, 1) * np.clip((Y - .185) / .02, 0, 1); oreja = np.clip(1.5 - np.sqrt(((np.abs(X - .5) - .25) / .05) ** 2 + ((Y - .36) / .07) ** 2), 0, 1) * (q != 'nora'); zona = np.clip(1 - ceja, 0, 1) * (1 - oreja) * (Y < .56) + ((Y > .60) & (X > .355))
        pelo = np.clip((osc - .06) / .12, 0, 1) if q != 'cole' else np.clip(1 - cara * 1.6, 0, 1) * np.clip((.44 - Y) / .06, 0, 1); pelo = pelo * zona * ~ojos; pelo = suave(np.repeat((pelo * 255)[..., None], 3, 2), m / 700)[..., :1] / 255
        g = lum[..., None]; g = np.clip(.60 + (g - suave(np.repeat(a.mean(2, keepdims=True), 3, 2), m / 40)[..., :1] / 255) * 2.0, .16, .95) * 255 * np.array([.97, .985, 1.])
        w = cara[..., None] * ~ojos[..., None]; s = a * (1 - .05 * w) + det * 1.05 * w; gris = s.mean(2, keepdims=True); s = np.where(w > 0, s * (1 - .10 * w) + gris * .10 * w, s); s = s * (1 - pelo * .88) + g * pelo * .88
        peque(Image.fromarray(np.clip(s, 0, 255).astype('uint8'))).save(f'{R}/{q}_v_head.jpg', quality=93)
        N, V = np.asarray(tex(n, 'head_normal').convert('RGB')).astype(float), np.asarray(tex('Business_Male_07', 'head_normal').convert('RGB').resize(c.size)).astype(float); Vd = V - suave(V, m / 30); peque(Image.fromarray(np.clip(N + Vd * w * 1.0, 0, 255).astype('uint8'))).save(f'{R}/{q}_v_head_n.jpg', quality=93)
        if o:
            k = np.asarray(o.convert('RGBA')).astype(float); l = k[..., :3].mean(2, keepdims=True) / 255; k[..., :3] = np.clip(.42 + l * 1.9, 0, .93) * 255 * np.array([.97, .985, 1.]); peque(Image.fromarray(k.astype('uint8'), 'RGBA')).save(f'{R}/{q}_v_opacity.png', compress_level=4)
    for f in glob.glob(f'{R}/{q}_*'):   # version chica para el gentio, y 1024 para lo que no es rostro
        if '_g.' in f: continue
        im = Image.open(f); im.resize((512, 512), Image.LANCZOS).save(f[:-4] + '_g' + f[-4:], quality=90)
        if im.size[0] > 1024 and not (f.endswith('head.jpg') or 'opacity' in f): im.resize((1024, 1024), Image.LANCZOS).save(f, quality=93)
    return q
if __name__ == '__main__': print(Pool(4).map(uno, [n for n in F if glob.glob(F[n] + '/Textures/*head_color.tga')], 1))
