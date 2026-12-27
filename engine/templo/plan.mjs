// El puente del templo perdido. Por ahora solo los dos planos de la imagen de estetica: 1 = memorizar, 2 = cruzar.
export const P1 = [0, 1, 1, 0, 1], FZ = -1.7, FP = 2.95, FX = 1.42, fila = i => FZ - i * FP;   // camino: 0 izquierda, 1 derecha
export const plan = () => ({ dur: 60 });
