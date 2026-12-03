// Un instante guardado: la hora, los minutos y los segundos en el momento de pulsar el botón
export interface Instante {
  id: number;
  hora: number;
  minutos: number;
  segundos: number;
}

// Pone un 0 delante si el número tiene una sola cifra (7 -> "07")
export const dosCifras = (n: number): string => n.toString().padStart(2, '0');
