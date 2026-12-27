export type Cost = Partial<Record<string, number>>;
export const MATS = ['madera', 'metal', 'tela', 'quimicos', 'piezas'] as const;
export const NOM: Record<string, string> = { madera: 'Madera', metal: 'Metal', tela: 'Tela', quimicos: 'Químicos', piezas: 'Piezas', a9: 'Balas 9 mm', cart: 'Cartuchos', a556: 'Balas 5,56', acaza: 'Balas de caza', virote: 'Virotes', venda: 'Venda limpia', tablilla: 'Tablilla', antibiotico: 'Antibiótico', suero: 'Suero', botiquin: 'Botiquín', molotov: 'Cóctel incendiario', trampa: 'Trampa de púas', fusible: 'Fusible', radio: 'Pieza de radio', medicinas: 'Medicinas', gasolina: 'Bidón de gasolina', gas: 'Gasolina (litros)', comida: 'Conservas', chaleco: 'Chaleco (%)', carne: 'Carne cruda', pescado: 'Pescado crudo', verdura: 'Verduras', guiso: 'Plato caliente', semillas: 'Semillas', cana: 'Caña de pescar', pila: 'Pilas' };
export const CAP: Record<string, number> = { madera: 80, metal: 80, tela: 50, quimicos: 40, piezas: 40, a9: 120, cart: 48, a556: 210, acaza: 30, virote: 24, venda: 6, botiquin: 3, molotov: 5, trampa: 4, gas: 40, tablilla: 3, antibiotico: 4, suero: 2, comida: 8, chaleco: 100, carne: 8, pescado: 8, verdura: 12, guiso: 4, semillas: 12, cana: 1, pila: 6 };
export interface Wpn { n: string; k: 'm' | 'f'; dmg: number; rate: number; range: number; mag?: number; ammo?: string; rel?: number; spread?: number; pel?: number; auto?: boolean; rec?: number; knock: number; noise: number; slot: 0 | 1; head: number; st?: number; arc?: number; zoom?: number; two?: boolean; cost?: Cost; up: Cost[]; pierce?: number; desc: string }
export const W: Record<string, Wpn> = {
  punos: { n: 'Puños', k: 'm', dmg: 14, rate: .45, range: 1.7, knock: 2.2, noise: 5, slot: 0, head: 1.2, st: 6, arc: .9, up: [], desc: 'Mejor que nada.' },
  bate: { n: 'Bate', k: 'm', dmg: 38, rate: .62, range: 2.2, knock: 5.5, noise: 8, slot: 0, head: 1.5, st: 10, arc: 1.15, two: true, cost: { madera: 8, tela: 2 }, up: [{ metal: 8, piezas: 2 }, { metal: 14, piezas: 5 }, { metal: 20, piezas: 9 }], desc: 'Golpea a varios y los empuja.' },
  machete: { n: 'Machete', k: 'm', dmg: 46, rate: .5, range: 2.05, knock: 2.4, noise: 6, slot: 0, head: 1.9, st: 8, arc: .95, cost: { metal: 12, tela: 3 }, up: [{ metal: 8, tela: 4 }, { metal: 14, piezas: 5 }, { metal: 20, quimicos: 8 }], desc: 'Rápido y letal en la cabeza.' },
  hacha: { n: 'Hacha', k: 'm', dmg: 78, rate: .92, range: 2.25, knock: 4, noise: 9, slot: 0, head: 1.8, st: 16, arc: .8, two: true, cost: { madera: 6, metal: 16 }, up: [{ metal: 10, madera: 6 }, { metal: 16, piezas: 6 }, { metal: 24, piezas: 10 }], desc: 'Lenta, pero parte lo que toca.' },
  cuchillo: { n: 'Cuchillo', k: 'm', dmg: 30, rate: .34, range: 1.8, knock: 1.2, noise: 4, slot: 0, head: 2.3, st: 5, arc: .8, cost: { metal: 6, tela: 2 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Rapidísimo y silencioso. Apunta a la cabeza.' },
  espada: { n: 'Espada', k: 'm', dmg: 56, rate: .56, range: 2.35, knock: 2.6, noise: 6, slot: 0, head: 1.9, st: 10, arc: 1.05, cost: { metal: 22, tela: 4, piezas: 2 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Larga y afilada: corta a varios a la vez.' },
  porra: { n: 'Porra', k: 'm', dmg: 34, rate: .44, range: 2, knock: 5, noise: 6, slot: 0, head: 1.6, st: 7, arc: 1, cost: { madera: 6, tela: 3 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Golpea rápido y los aparta.' },
  martillo: { n: 'Martillo', k: 'm', dmg: 44, rate: .56, range: 1.85, knock: 3.4, noise: 8, slot: 0, head: 2.2, st: 9, arc: .8, cost: { madera: 5, metal: 10 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Corto, pero revienta cabezas.' },
  palanca: { n: 'Palanca', k: 'm', dmg: 42, rate: .6, range: 2.05, knock: 3.6, noise: 8, slot: 0, head: 1.8, st: 9, arc: .95, cost: { metal: 14 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Acero macizo. Nunca falla.' },
  tuberia: { n: 'Tubería', k: 'm', dmg: 36, rate: .52, range: 2.1, knock: 3.8, noise: 9, slot: 0, head: 1.6, st: 8, arc: 1, cost: { metal: 9 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Pesada y fácil de encontrar.' },
  pico: { n: 'Pico', k: 'm', dmg: 64, rate: .98, range: 2.3, knock: 3.6, noise: 12, slot: 0, head: 1.9, st: 13, arc: .75, two: true, cost: { madera: 10, metal: 14 }, up: [{ metal: 6, tela: 2 }, { metal: 12, piezas: 4 }, { metal: 18, piezas: 8 }], desc: 'Abre agujeros en las paredes. También sirve para lo demás.' },
  pistola: { n: 'Pistola', k: 'f', dmg: 30, rate: .17, range: 70, mag: 12, ammo: 'a9', rel: 1.4, spread: .012, rec: .022, knock: 1.4, noise: 45, slot: 1, head: 2.6, zoom: 1.35, cost: { metal: 14, piezas: 8 }, up: [{ piezas: 6, metal: 6 }, { piezas: 10, metal: 10 }, { piezas: 16, metal: 14 }], desc: 'Fiable y precisa.' },
  escopeta: { n: 'Escopeta', k: 'f', dmg: 17, pel: 9, rate: .85, range: 26, mag: 6, ammo: 'cart', rel: 2.3, spread: .062, rec: .07, knock: 7, noise: 70, slot: 1, head: 1.6, zoom: 1.2, two: true, cost: { metal: 24, madera: 10, piezas: 14 }, up: [{ piezas: 8, metal: 10 }, { piezas: 14, metal: 16 }, { piezas: 20, metal: 22 }], desc: 'De cerca no deja nada en pie.' },
  rifle: { n: 'Rifle de asalto', k: 'f', dmg: 31, rate: .1, range: 110, mag: 30, ammo: 'a556', rel: 2.1, spread: .014, rec: .017, knock: 1.6, noise: 75, slot: 1, head: 2.3, auto: true, zoom: 1.6, two: true, cost: { metal: 36, piezas: 24, quimicos: 6 }, up: [{ piezas: 12, metal: 12 }, { piezas: 18, metal: 18 }, { piezas: 26, metal: 26 }], desc: 'Automático. Consume mucha munición.' },
  caza: { n: 'Rifle de caza', k: 'f', dmg: 145, rate: 1.15, range: 190, mag: 5, ammo: 'acaza', rel: 2.6, spread: .003, rec: .075, knock: 6, noise: 85, slot: 1, head: 2.8, zoom: 3.4, two: true, pierce: 2, cost: { metal: 28, madera: 12, piezas: 20 }, up: [{ piezas: 10, metal: 10 }, { piezas: 16, metal: 14 }, { piezas: 24, metal: 20 }], desc: 'Un disparo, un muerto. Con mira.' },
  ballesta: { n: 'Ballesta', k: 'f', dmg: 115, rate: .4, range: 70, mag: 1, ammo: 'virote', rel: 1.35, spread: .004, rec: .02, knock: 3, noise: 7, slot: 1, head: 2.4, zoom: 1.8, two: true, cost: { madera: 18, metal: 12, tela: 4, piezas: 6 }, up: [{ piezas: 6, metal: 8 }, { piezas: 12, metal: 12 }, { piezas: 18, metal: 18 }], desc: 'Silenciosa. Recuperas la mitad de los virotes.' },
};
/** Accesorios de las armas de fuego. b: bit con el que se guardan en el arma (arm.ac) */
export const ACC: { b: number; n: string; desc: string; cost: Cost; para: string[] }[] = [
  { b: 1, n: 'Silenciador', desc: 'Los zombies casi no oyen los tiros.', cost: { metal: 12, piezas: 8 }, para: ['pistola', 'rifle', 'caza'] },
  { b: 2, n: 'Mira', desc: 'Acerca más al apuntar y desvía menos.', cost: { metal: 6, piezas: 10 }, para: ['pistola', 'escopeta', 'rifle', 'ballesta'] },
  { b: 4, n: 'Cargador grande', desc: 'Un 50 % más de balas.', cost: { metal: 14, piezas: 6 }, para: ['pistola', 'escopeta', 'rifle', 'caza'] }];
export interface Arm { lv: number; mag: number; ac?: number }
/** Balas que caben, con mejoras y cargador grande */
export const capDe = (w: string, a?: Arm) => Math.round((W[w].mag ?? 0) * (1 + (a?.lv ?? 0) * (w === 'ballesta' ? 1 : .25)) * ((a?.ac ?? 0) & 4 ? 1.5 : 1));
export const ruidoDe = (w: string, a?: Arm) => W[w].noise * ((a?.ac ?? 0) & 1 ? .22 : 1); export const desvioDe = (a?: Arm) => (1 - (a?.lv ?? 0) * .1) * ((a?.ac ?? 0) & 2 ? .6 : 1);
/** Nivel y accesorios en un numero, para saber que modelo dibujar */
export const codDe = (a?: Arm) => (a?.lv ?? 0) | ((a?.ac ?? 0) << 2);
export const RECIPES: { id: string; n: number; cost: Cost; mesa?: boolean; desc: string }[] = [
  { id: 'venda', n: 1, cost: { tela: 4 }, desc: 'Corta una hemorragia, limpia los rasguños y cura 28 de vida.' }, { id: 'tablilla', n: 1, cost: { madera: 3, tela: 2 }, desc: 'Sujeta una fractura.' }, { id: 'botiquin', n: 1, cost: { tela: 8, quimicos: 6 }, desc: 'Cura toda la vida y casi todas las heridas, menos una mordedura.' }, { id: 'suero', n: 1, cost: { quimicos: 12, antibiotico: 1 }, mesa: true, desc: 'Lo único que cura una mordedura.' }, { id: 'molotov', n: 1, cost: { tela: 2, quimicos: 5 }, desc: 'Prende fuego a un grupo.' }, { id: 'trampa', n: 1, cost: { metal: 8, piezas: 2 }, desc: 'Hiere y frena a quien la pisa.' }, { id: 'cana', n: 1, cost: { madera: 5, tela: 2 }, desc: 'Para pescar en el río y en el puerto. No se gasta.' }, { id: 'pila', n: 1, cost: { metal: 2, quimicos: 3 }, desc: 'Cuatro minutos de luz para la linterna. Solo hacen falta en Difícil.' },
  { id: 'a9', n: 18, cost: { metal: 5, quimicos: 2 }, mesa: true, desc: 'Munición de pistola.' }, { id: 'cart', n: 8, cost: { metal: 5, quimicos: 3 }, mesa: true, desc: 'Munición de escopeta.' }, { id: 'a556', n: 30, cost: { metal: 8, quimicos: 4 }, mesa: true, desc: 'Munición de rifle de asalto.' }, { id: 'acaza', n: 5, cost: { metal: 6, quimicos: 3 }, mesa: true, desc: 'Munición de rifle de caza.' }, { id: 'virote', n: 5, cost: { madera: 4, metal: 3 }, mesa: true, desc: 'Munición de ballesta.' }];
export const BUILD: Record<string, { n: string; hp: number; cost: Cost; h: [number, number, number]; desc: string; /** no se fabrica: lo pone la partida */ solo?: boolean }> = {
  barricada: { n: 'Barricada', hp: 420, cost: { madera: 10 }, h: [1, 1, .08], desc: 'En puertas y ventanas del refugio.' }, muro: { n: 'Muro de chapa', hp: 650, cost: { madera: 8, metal: 12 }, h: [1.5, 1.05, .12], desc: 'Corta el paso.' }, pinchos: { n: 'Pinchos', hp: 260, cost: { madera: 12 }, h: [1.25, .45, .55], desc: 'Hieren a los que empujan.' }, foco: { n: 'Foco', hp: 160, cost: { metal: 8, piezas: 6 }, h: [.35, .9, .35], desc: 'Ilumina y ciega a los trepadores.' }, torreta: { n: 'Torreta', hp: 320, cost: { metal: 30, piezas: 18 }, h: [.6, .75, .6], desc: 'Dispara sola. Gasta metal del almacén.' }, valla: { n: 'Valla eléctrica', hp: 420, cost: { metal: 16, piezas: 10 }, h: [1.5, 1, .1], desc: 'Corta el paso y da descargas a quien se acerca: hieren y aturden. Cada descarga la gasta un poco. En una noche de apagón no funciona.' }, fuego: { n: 'Trampa de fuego', hp: 240, cost: { metal: 10, quimicos: 12 }, h: [.7, .06, .7], desc: 'Se deja en el suelo. Cuando la pisan, echa una llamarada. Tarda 11 segundos en recargarse y aguanta ocho. A ti también te quema.' }, trampa: { n: 'Trampa', hp: 60, cost: {}, h: [.5, .1, .5], desc: 'Hiere y frena.' }, bloque: { n: 'Bloque de hormigón', hp: 1500, cost: {}, h: [1.45, .62, .34], desc: '', solo: true }, barril: { n: 'Barril', hp: 18, cost: {}, h: [.31, .46, .31], desc: '', solo: true } };
export interface Ch { id: string; n: string; rol: string; hp: number; pas: string; act: string; actD: string; cd: number; model: string; col: number; arma: string }
export const CHARS: Ch[] = [
  { id: 'medica', n: 'Vera', rol: 'Médica', hp: 100, pas: 'Reanima el doble de rápido y cura un 50 % más.', act: 'Pulso vital', actD: 'Cura 45 de vida a todos los que estén a 9 m.', cd: 55, model: 's_medica', col: 0x4f8fe0, arma: 'cuchillo' },
  { id: 'bombero', n: 'Bruno', rol: 'Bombero', hp: 145, pas: 'Más vida y casi inmune al fuego.', act: 'Embestida', actD: 'Carga hacia delante y derriba a los zombies.', cd: 24, model: 's_bombero', col: 0xd9a43a, arma: 'palanca' },
  { id: 'militar', n: 'Sargento Ibarra', rol: 'Militar', hp: 110, pas: '+20 % de daño con armas de fuego y recarga rápida.', act: 'Fuego a discreción', actD: '8 s disparando sin gastar munición.', cd: 60, model: 's_militar', col: 0x9aa67c, arma: 'machete' },
  { id: 'policia', n: 'Nadia', rol: 'Policía', hp: 115, pas: 'Los tiros a la cabeza hacen un 35 % más.', act: 'Granada cegadora', actD: 'Aturde 5 s a los zombies en 12 m.', cd: 40, model: 's_policia', col: 0x6f7a92, arma: 'porra' },
  { id: 'ingeniero', n: 'Tomás', rol: 'Ingeniero', hp: 105, pas: 'Construye y repara por la mitad de material.', act: 'Torreta portátil', actD: 'Coloca una torreta durante 30 s.', cd: 70, model: 's_ingeniero', col: 0xe0c23a, arma: 'martillo' },
  { id: 'atleta', n: 'Iris', rol: 'Atleta', hp: 90, pas: 'Corre más, salta más y hace menos ruido.', act: 'Sin aliento', actD: '8 s de velocidad extra: los zombies te pierden de vista.', cd: 38, model: 's_atleta', col: 0x9fb8bd, arma: 'espada' },
  { id: 'lenador', n: 'Goyo', rol: 'Leñador', hp: 130, pas: '+35 % de daño cuerpo a cuerpo.', act: 'Golpe sísmico', actD: 'Tumba a todos los zombies en 6 m.', cd: 30, model: 's_repartidor', col: 0x8fb0d0, arma: 'hacha' },
  { id: 'mecanica', n: 'Alba', rol: 'Exploradora', hp: 100, pas: 'Ve el botín cercano en el mapa y encuentra más piezas.', act: 'Radar', actD: 'Marca zombies y botín a 70 m durante 15 s.', cd: 45, model: 's_mecanica', col: 0xb98f6a, arma: 'pico' },
  { id: 'repartidor', n: 'Samir', rol: 'Repartidor', hp: 105, pas: 'Lleva un 50 % más de todo.', act: 'Paquete urgente', actD: 'Suelta munición y vendas para el equipo.', cd: 80, model: 's_lenador', col: 0xd05050, arma: 'bate' },
  { id: 'quimico', n: 'Dr. Quim', rol: 'Químico', hp: 95, pas: 'Sus cócteles queman más y gastan menos.', act: 'Nube tóxica', actD: 'Crea una nube ácida de 6 m durante 9 s.', cd: 42, model: 's_quimico', col: 0xe8ece8, arma: 'tuberia' }];
export interface Zt { n: string; hp: number; walk: number; run: number; dmg: number; rate: number; reach: number; r: number; h: number; knock: number; sight: number; w: number; models: number }
export const Z: Zt[] = [
  { n: 'Caminante', hp: 95, walk: .8, run: 3.35, dmg: 13, rate: 1.35, reach: 1.45, r: .34, h: 1.75, knock: 1, sight: 30, w: 1, models: 6 },
  { n: 'Corredor', hp: 60, walk: 1, run: 5.9, dmg: 9, rate: .85, reach: 1.4, r: .32, h: 1.7, knock: 1.3, sight: 40, w: 1.3, models: 1 },
  { n: 'Trepador', hp: 80, walk: 1.2, run: 4.7, dmg: 14, rate: 1.05, reach: 1.6, r: .4, h: 1.0, knock: 1.1, sight: 38, w: 1.6, models: 1 },
  { n: 'Gigante', hp: 900, walk: .9, run: 2.9, dmg: 38, rate: 2.2, reach: 2.6, r: .75, h: 2.9, knock: .12, sight: 34, w: 6, models: 1 },
  { n: 'Gritón', hp: 75, walk: .7, run: 3.1, dmg: 0, rate: 9, reach: 0, r: .32, h: 1.8, knock: 1, sight: 34, w: 2.5, models: 1 },
  { n: 'El Coloso', hp: 3800, walk: 1.6, run: 3.7, dmg: 45, rate: 2.6, reach: 4.2, r: 1.2, h: 4.4, knock: 0, sight: 200, w: 40, models: 1 },
  { n: 'Antidisturbios', hp: 190, walk: .75, run: 3.2, dmg: 18, rate: 1.5, reach: 1.5, r: .4, h: 1.9, knock: .42, sight: 30, w: 3, models: 1 },
  { n: 'Hinchado', hp: 110, walk: .7, run: 3, dmg: 0, rate: 9, reach: 0, r: .5, h: 1.8, knock: .7, sight: 30, w: 2.5, models: 1 },
  { n: 'El Carnicero', hp: 2600, walk: 1.6, run: 4.5, dmg: 30, rate: 1.3, reach: 2.6, r: .7, h: 2.7, knock: 0, sight: 200, w: 30, models: 1 },
  { n: 'La Madre', hp: 3000, walk: 1, run: 2.1, dmg: 32, rate: 2, reach: 3, r: .85, h: 2.7, knock: 0, sight: 200, w: 30, models: 1 },
  { n: 'La Sombra', hp: 1700, walk: 2, run: 7.2, dmg: 17, rate: .85, reach: 2, r: .5, h: 1.5, knock: 0, sight: 200, w: 30, models: 1 }];
/** Jefes: el Coloso y los de cada cinco noches */
export const esJefe = (t: number) => t === 5 || t >= 8;
/** Los que pesan y no caben por un hueco: el Gigante y los jefes grandes */
export const grande = (t: number) => t === 3 || t === 5 || t === 8 || t === 9; export const CASCO = 95;
/** Dificultad: daño que hacen, vida, cuantos vienen, mordeduras, municion que se encuentra, experiencia y cuanto cuenta cada golpe de mas en el mismo segundo */
export const DIF = [
  { n: 'Fácil', d: 'Menos zombies y más flojos. Encuentras más munición.', dmg: .55, hp: .85, num: .65, mor: .35, am: 1.35, exp: .8, rac: .3 },
  { n: 'Normal', d: 'Como está pensado el juego.', dmg: .9, hp: 1, num: 1, mor: 1, am: 1, exp: 1, rac: .5 },
  { n: 'Difícil', d: 'Más zombies, más fuertes y menos munición. Da un 50 % más de experiencia.', dmg: 1.25, hp: 1.2, num: 1.3, mor: 1.4, am: .8, exp: 1.5, rac: .9 }];
// estados de animacion compartidos
export const enum A { Idle, Walk, Run, Atk, Hit, Down, Climb, Scream, Up, Slam, Charge, Throw, Roar, Stun, Feed, Leap }
/** Version del juego en grupo: sube cuando un programa antiguo ya no se entiende con el servidor nuevo */
export const PROTO = 3;
export const DAY = 480, NIGHT = 300;
export const todOf = (t: number) => { const p = t % (DAY + NIGHT); return p < DAY ? 6.6 + p / DAY * 12.6 : (19.2 + (p - DAY) / NIGHT * 11.4) % 24; };
export const isNight = (t: number) => t % (DAY + NIGHT) >= DAY; export const nightN = (t: number) => Math.floor(t / (DAY + NIGHT)) + 1;
export const zoneOf = (x: number, z: number, y = 0) => y < -3.5 ? 'Metro' : x < 304 && Math.abs(z - riverZ(x)) < RIVER + 2 ? 'Río' : x < -200 && z < 0 ? 'Hospital' : x < 200 && z < 0 ? 'Centro financiero' : x < 0 ? 'Barrio residencial' : x < 200 ? 'El Intercambiador' : 'Puerto';
/** El rio cruza la ciudad de oeste a este y desemboca en el puerto */
export const riverZ = (x: number) => -11 + 4 * Math.sin(x * .021 + .6) + 1.5 * Math.sin(x * .053), RIVER = 10.5;
export const waterY = (x: number, z: number, y: number) => y < -4 ? -10.75 : (x > 304 && z > -191) || Math.abs(z - riverZ(x)) < RIVER ? -.65 : -99;
export const PING = ['¡Aquí!', '¡Peligro!', 'Botín', 'Reagrupaos', 'Necesito ayuda', 'Necesito munición', '¡Vamos al refugio!', '¡Gracias!'];

/** Gestos: lo que se lee y la animacion */
export const GESTOS: [string, string][] = [['Saludar', 'saluda'], ['Señalar', 'senala'], ['Celebrar', 'celebra'], ['Bailar', 'Dance_Loop'], ['Decir que sí', 'Yes'], ['Decir que no', 'Idle_No_Loop'], ['Cruzar los brazos', 'Idle_FoldArms_Loop'], ['Manos arriba', 'arriba']];
/** Cuanto se da de una vez a un companero */
export const DAR: Record<string, number> = { madera: 10, metal: 10, tela: 5, quimicos: 5, piezas: 5, a9: 12, cart: 6, a556: 30, acaza: 5, virote: 5, gas: 10 }; export const DABLE = (k: string) => k in CAP && k !== 'chaleco';
