import json,os,sys
from concurrent.futures import ThreadPoolExecutor
from get import q
R='/home/user/Videos/recursos';os.makedirs(R+'/lugar',exist_ok=True)
def save(u,p):
    if not os.path.exists(p): os.makedirs(os.path.dirname(p),exist_ok=True); open(p+'.x','wb').write(q(u)); os.rename(p+'.x',p)
def lugar(k):
    d=json.loads(q('https://api.polyhaven.com/files/'+k)); save(d['tonemapped']['url'],f'{R}/lugar/{k}.jpg'); save(d['hdri']['1k']['hdr']['url'],f'{R}/lugar/{k}.hdr')
def cosa(k):
    d=json.loads(q('https://api.polyhaven.com/files/'+k))['gltf']['1k']['gltf']; save(d['url'],f'{R}/cosa/{k}/{k}.gltf')
    for n,v in d['include'].items(): save(v['url'],f'{R}/cosa/{k}/{n}')
def s(f):
    def g(k):
        try: f(k)
        except Exception as e: print(k,repr(e)[:120])
    return g
L='comfy_cafe unfinished_office unfinished_office_night lythwood_room lythwood_lounge kiara_interior veranda suburban_garden warm_bar bank_vault hospital_room stadium_01 ballroom reading_room piazza_bologni hansaplatz homecoming_center_rooftop rooftop_night potsdamer_platz modern_buildings_night tv_studio cinema_hall empty_warehouse_01 park_bench abandoned_bakery carpentry_shop_01 phone_shop hotel_room cayley_interior urban_street_04 stuttgart_suburbs events_hall_interior lebombo wooden_lounge photo_studio_loft_hall music_hall_01'.split()
C='ArmChair_01 Sofa_01 sofa_03 WoodenTable_01 WoodenTable_02 WoodenChair_01 dining_chair_02 dining_table modern_arm_chair_01 mid_century_lounge_chair metal_office_desk classic_laptop CashRegister_01 clipboard binder_notebook office_notepads mantel_clock_01 wall_clock alarm_clock_01 desk_lamp_arm_01 cardboard_box_01 potted_plant_01 potted_plant_02 potted_plant_04 croissant strawberry_chocolate_cake tea_set_01 coffee_table_round_01 round_wooden_table_01 standing_chalkboard_01 boombox jug_01 standing_picture_frame_01 wine_bottles_01 painted_wooden_bench side_table_01 throw_pillows_01 GreenChair_01 covered_car wooden_hammer_01 vintage_suitcase folding_wooden_stool ceramic_vase_01 television_02 bar_chair_round_01 WoodenTable_03 wooden_crate_01 street_lamp_01'.split()
if __name__=="__main__":
  with ThreadPoolExecutor(10) as p: list(p.map(s(lugar),L)); list(p.map(s(cosa),C))
