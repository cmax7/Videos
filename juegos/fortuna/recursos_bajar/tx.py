import json,os,sys
sys.path.insert(0,'/tmp/claude-0/s/660787725556/scratchpad')
from get import q
from ph import save,R
from concurrent.futures import ThreadPoolExecutor
def tx(k):
    try:
        d=json.loads(q('https://api.polyhaven.com/files/'+k))
        for n,a in (('Diffuse','c'),('nor_gl','n'),('Rough','r')): save(d[n]['1k']['jpg']['url'],f'{R}/tex/{k}_{a}.jpg')
    except Exception as e: print(k,repr(e)[:100])
def sky(k):
    try:
        d=json.loads(q('https://api.polyhaven.com/files/'+k)); save(d['tonemapped']['url'],f'{R}/lugar/{k}.jpg'); save(d['hdri']['1k']['hdr']['url'],f'{R}/lugar/{k}.hdr')
    except Exception as e: print(k,repr(e)[:100])
if __name__=='__main__':
    with ThreadPoolExecutor(8) as p: list(p.map(tx,'wood_plank_wall oak_wood_planks asphalt_02 concrete_pavers_02 leafy_grass white_plaster_02 laminate_floor_02 herringbone_parquet fabric_pattern_07 brick_wall_10 large_floor_tiles_02 sparse_grass concrete_floor_02 hinoki_planks'.split())); list(p.map(sky,sys.argv[1:]))
