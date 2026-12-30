/** Resolucion automatica en moviles. Solo se fia de los fotogramas por segundo: el tiempo que da la grafica de un movil no sirve, porque baja de marcha cuando le sobra trabajo y parece siempre ocupada.
 *  Manda la nitidez: baja solo si va mal varios segundos seguidos, nunca por debajo de lo que se ve bien, y vuelve a subir en cuanto hay margen. */
export class Nitidez {
  /** lineas de alto por debajo de las que se ve borroso, y las de ultimo recurso si va a tirones */ static readonly LIN = 384; static readonly MIN = 320;
  private t = 0; private malo = 0; private bueno = 0; private techo = 1; private techoT = 0; private esp = 60; private chk = 0; private f0 = 0; private s0 = 1; private noT = 0;
  /** esc: escala actual; h1: lineas de alto a escala 1; ult: ya no hay un nivel grafico mas bajo. Devuelve la escala nueva y -1 si conviene bajar de nivel */
  paso(dt: number, fps: number, esc: number, h1: number, ult: boolean, coche = false): [number, number] {
    const sue = Math.min(1, Nitidez.LIN / h1), min = Math.min(1, Nitidez.MIN / h1); if (esc < min - .001) { this.malo = this.bueno = 0; return [sue, 0]; }
    if ((this.t += dt) < 1) return [esc, 0]; this.t = 0; if (this.techoT > 0) this.techoT--; if (this.noT > 0) this.noT--;
    if (this.chk > 0 && --this.chk === 0 && esc < this.s0 && fps < this.f0 * 1.05) { /* bajar no ha servido: el limite no es la grafica (ahorro de bateria, por ejemplo). Se deja como estaba */ this.noT = 90; this.malo = 0; return [this.s0, 0]; }
    /* en coche se nota mas un tiron que un poco menos de detalle: ahi se buscan 60 constantes */ const baj = coche ? 53 : 33, sub = coche ? 58 : 41;
    if (fps < baj) { this.bueno = 0; this.malo++; if (this.malo < 4 || this.chk > 0) return [esc, 0]; const tir = fps < 24; if (esc > sue + .001 && !this.noT) return [this.baja(esc, Math.max(sue, esc * .85), fps), 0]; if (this.malo < 8) return [esc, 0]; if (!ult && fps < 30) { this.malo = 0; return [esc, -1]; } if (tir && !this.noT && esc > min + .001) return [this.baja(esc, min, fps), 0]; return [esc, 0]; }
    this.malo = Math.max(0, this.malo - 1); if (fps < sub) { this.bueno = 0; return [esc, 0]; }
    if (++this.bueno < 4) return [esc, 0]; this.bueno = 0; const to = this.techoT > 0 ? this.techo : 1; return [esc < to ? Math.min(to, esc + (fps > 48 ? .1 : .05)) : esc, 0];
  }
  private baja(esc: number, n: number, fps: number) { this.s0 = esc; this.f0 = fps; this.chk = 5; this.malo = 0; this.techo = Math.max(n, esc - .05); this.techoT = this.esp; this.esp = Math.min(600, this.esp * 2); return n; }
}
