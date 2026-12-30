import json,sys,urllib.request,urllib.error,os
P='''Mira este video de YouTube completo y analízalo para un equipo que hace videos largos solo con código (three.js 3D, 2D, simulaciones, voz sintética, música sintetizada). Responde en español, concreto, sin elogios, con minuto:segundo cuando cites algo. Si algo no se ve o no lo sabes, dilo.
1. CONCEPTO en una frase y la pregunta que mantiene mirando.
2. PRIMEROS 30 SEGUNDOS: qué se ve y qué se dice, segundo a segundo (frases textuales, traducidas).
3. ESTILO VISUAL: 3D/2D/mapa/fotos/IA generativa/grabación real, cámara, colores, textos en pantalla. ¿Se ve hecho con código, con Blender, con IA o con edición de material ajeno?
4. ESTRUCTURA: partes con minutos, cada cuánto cambia algo, cómo sube la tensión.
5. VOZ Y SONIDO: humana o sintética, tono, música.
6. QUÉ LO HACE FUNCIONAR (hipótesis, máximo 3).
7. DEBILIDADES que se podrían mejorar.
8. ¿SE PUEDE HACER SOLO CON CÓDIGO? de 1 a 10 y qué sería lo difícil.'''
def ve(v,mods=('gemini-3.5-flash','gemini-3.8-flash','gemini-3.6-flash','gemini-3.7-flash','gemini-3-flash-preview','gemini-2.5-flash','gemini-3.5-flash-lite'),p=P,fin=None):
    f=f'v/{v}.txt'
    if os.path.exists(f): return open(f).read()
    parte={'fileData':{'fileUri':f'https://www.youtube.com/watch?v={v}'}}
    if fin: parte['videoMetadata']={'endOffset':f'{fin}s'}
    b={'contents':[{'role':'user','parts':[parte,{'text':p}]}],'generationConfig':{'mediaResolution':'MEDIA_RESOLUTION_LOW'}}; E=[]
    for m in mods:
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',json.dumps(b).encode(),{'content-type':'application/json'}),timeout=170))
            t=''.join(q.get('text','') for q in r['candidates'][0]['content']['parts'] if not q.get('thought')); t=f"[{m}] {r.get('usageMetadata',{}).get('promptTokenCount')} tokens\n"+t; open(f,'w').write(t); return t
        except urllib.error.HTTPError as e: E.append((m,e.code,e.read()[:300]))
        except Exception as e: E.append((m,str(e)))
    return 'FALLA '+str(E)
if __name__=='__main__':
    os.makedirs('v',exist_ok=True); print(ve(sys.argv[1]))
