// Los cuatro finales de la historia: dependen de si te vas o te quedas y de a cuanta gente has salvado
import type { Sim } from './sim'; import { HIST } from './misiones';
export type FinK = 'vuela' | 'todos' | 'queda' | 'hogar';
export const FINALES: Record<FinK, { t: string; d: string; pista: string }> = {
  vuela: { t: 'A salvo', d: 'El helicóptero gana altura y los barcos se quedan pequeños. En una nevera, a tus pies, van las primeras vacunas.', pista: 'Súbete al helicóptero.' },
  todos: { t: 'Nadie se queda atrás', d: 'Hacen falta tres viajes, pero salen todos. En el último, alguien se pone a cantar y nadie le manda callar.', pista: 'Súbete al helicóptero después de salvar a tres supervivientes o más.' },
  queda: { t: 'Los que se quedan', d: 'El helicóptero se lleva las vacunas y tú te quedas en tierra. Todavía hay gente ahí fuera y alguien tiene que ir a buscarla.', pista: 'Entrega la vacuna y quédate.' },
  hogar: { t: 'Un sitio donde vivir', d: 'Entregas la nevera y vuelves con los tuyos. Hay luz en las ventanas, huele a cena y la puerta se cierra por dentro.', pista: 'Quédate después de salvar a tres supervivientes o más.' } };
/** Decide el final y cuenta que ha sido de cada uno */
export function finalDe(s: Sim, queda: boolean): { k: FinK; l: string[] } { const M = s.mis as any, sup: number[] = (M.sup ?? []).slice(0, 5), v = sup.filter(e => e === 2).length, L: string[] = [];
  const k: FinK = queda ? v >= 3 ? 'hogar' : 'queda' : v >= 3 ? 'todos' : 'vuela';
  if (v >= 5) L.push('Los cinco supervivientes de la ciudad siguen vivos. Los cinco preguntan por ti.'); else if (v > 0) L.push(`${v === 1 ? 'Una persona de la ciudad está viva' : `${v} personas de la ciudad están vivas`} porque alguien fue a buscarla${v > 1 ? 's' : ''}.`); else L.push('En la ciudad quedó gente que pedía ayuda. Nadie llegó a tiempo.');
  if (s.pe?.mio) L.push(queda ? 'Rufo duerme atravesado en la puerta. Por ahí no pasa nadie.' : 'Rufo no quiere saltar al helicóptero. Al final, lo suben en brazos.');
  const h = [...s.ps.values()].filter(p => Math.max((p as any).his ?? 0, (p as any).hisC ?? 0) >= (HIST[p.ch]?.pasos.length ?? 9)).length; if (h) L.push(h > 1 ? 'Habéis cerrado las historias que teníais pendientes.' : 'Has cerrado la historia que tenías pendiente.');
  const n = (M.nid ?? []).length; if (n >= 6) L.push('Sin nidos, la ciudad se va quedando en silencio.');
  if (M.saq === 2) L.push('De los saqueadores no se ha vuelto a saber nada.'); return { k, l: L.slice(0, 4) }; }
