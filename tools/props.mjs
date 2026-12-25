// Reduce y comprime los modelos de Poly Haven (CC0) para el juego
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, flatten, join, weld, simplify, prune, textureCompress, quantize, unpartition, dequantize } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'fs';
const T = { // nombre: [triangulos, textura]
 concrete_road_barrier:[260,512],concrete_road_barrier_02:[400,512],exterior_aircon_unit:[500,512],fire_hydrant:[700,512],modular_electricity_poles:[2500,512],portable_generator:[2500,512],power_box_01:[500,512],utility_box_01:[500,512],water_manhole_cover:[300,512],
 bolt_action_rifle_7_62:[3500,1024],machete:[900,1024],service_pistol:[3000,1024],covered_car:[2200,1024],old_tyre:[500,512],rusted_wheel_rim_01:[500,256],lifebuoy:[500,512],Barrel_01:[500,512],Barrel_02:[500,512],barrel_03:[500,512],ammo_box:[500,512],cardboard_box_01:[220,512],metal_jerrycan:[600,512],metal_trash_can:[500,512],old_military_crate:[600,512],plastic_crate_01:[600,512],trashbag:[500,512],wooden_crate_01:[450,512],wooden_military_crate:[600,512],cement_bag:[400,512],metal_toolbox:[600,512],metal_tool_chest:[700,512],hatchet:[900,1024],wooden_axe_02:[700,1024],crowbar_01:[500,512],sledgehammer_01:[500,512],
 wheelchair_01:[2500,512],medical_box:[500,512],vintage_crutches_01:[500,256],old_bed_frame:[1500,512],metal_office_desk:[500,512],SchoolChair_01:[600,512],sofa_02:[900,512],ArmChair_01:[900,512],WoodenTable_01:[400,512],steel_frame_shelves_01:[700,512],wooden_bookshelf_worn:[600,512],drawer_cabinet:[600,512],painted_wooden_cabinet:[600,512],plastic_monobloc_chair_01:[600,512],Television_01:[700,512],CashRegister_01:[700,512],vintage_radio_transceiver:[1500,512],classic_laptop:[800,512],korean_public_payphone_01:[900,512],
 street_lamp_01:[900,512],street_lamp_02:[900,512],flood_lights:[900,512],portable_searchlight:[1200,512],mounted_fluorescent_lights:[500,256],caged_hanging_light:[500,256],barrel_stove:[1200,512],modular_chainlink_fence:[2500,512],modular_fire_escape:[4000,512],rollershutter_door:[500,512],
 weed_plant_02:[1500,512],shrub_01:[2500,512],shrub_03:[2500,512],shrub_04:[2500,512],fern_02:[1500,512],nettle_plant:[1500,512],periwinkle_plant:[2000,512],tree_small_02:[9000,512],island_tree_02:[12000,512],grass_medium_01:[2500,512],grass_medium_02:[2500,512],rock_07:[500,512],rock_09:[600,512],boulder_01:[700,512],dead_tree_trunk:[900,512],dry_branches_medium_01:[900,512],street_rat:[1200,512],metal_stool_01:[500,256],vintage_microwave:[500,512],industrial_storage_cart:[900,512],bench_vice_01:[900,512],old_gas_mask:[1200,512],clipboard:[300,256],potted_plant_01:[2500,512],wooden_ladder:[500,512],WetFloorSign_01:[300,256],propane_tank:[600,512],searsia_lucida:[3000,512],root_cluster_01:[900,512]};
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); await MeshoptSimplifier.ready;
const src='/tmp/a/mod/', out='/tmp/a/out/m/'; fs.mkdirSync(out,{recursive:true});
const only=process.argv.slice(2); const info={};
for (const [n,[tri,tex]] of Object.entries(T)) {
  if (only.length && !only.includes(n)) continue;
  try {
    const d = await io.read(`${src}${n}/${n}_1k.gltf`);
    const names = d.getRoot().listNodes().filter(x=>x.getMesh()).map(x=>[x.getName(), x.getTranslation().map(v=>+v.toFixed(2))]);
    await d.transform(dedup(), flatten(), weld());
    let t0=0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t0+=(p.getIndices()?.getCount()??p.getAttribute('POSITION').getCount())/3;
    if (names.length<=1 || !/fence|escape|poles|grass|shrub|rock_|plant|fern|cluster|lamp/.test(n)) await d.transform(join({keepNamed:false}));
    if (t0>tri*1.15) await d.transform(simplify({simplifier:MeshoptSimplifier, ratio:tri/t0, error: /tree|shrub|grass|plant|fern|searsia/.test(n)?0.2:0.02, lockBorder:false}));
    await d.transform(textureCompress({encoder:sharp,targetFormat:'webp',resize:[tex,tex],quality:82}), prune(), quantize({quantizePosition:14,quantizeTexcoord:12,quantizeNormal:10}));
    let t1=0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t1+=(p.getIndices()?.getCount()??0)/3;
    const b=await io.writeBinary(d); fs.writeFileSync(out+n+'.glb',b); info[n]={t0:Math.round(t0),t1:Math.round(t1),kb:Math.round(b.length/1024),nodes:names.length>1?names.map(x=>x[0]):undefined,mats:d.getRoot().listMaterials().map(m=>m.getName()+':'+m.getAlphaMode())};
    console.log(n,JSON.stringify(info[n]).slice(0,420));
  } catch(e){ console.log('ERR',n,e.message); }
}
