/**
 * Funciones auxiliares para el proyecto
 */

/**
 * Genera un número aleatorio entre min y max (inclusive)
 */
export function numeroAleatorio(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Genera un array de números aleatorios únicos
 */
export function generarNumerosAleatorios(cantidad: number, min: number = 1, max: number = 100): number[] {
  const numeros = new Set<number>();
  
  while (numeros.size < cantidad) {
    numeros.add(numeroAleatorio(min, max));
  }
  
  return Array.from(numeros);
}

/**
 * Formatea un array de números para mostrar
 */
export function formatearArray(arr: number[]): string {
  if (arr.length === 0) return '[]';
  return `[${arr.join(', ')}]`;
}

/**
 * Calcula la posición de un nodo en el canvas
 */
export interface PosicionNodo {
  x: number;
  y: number;
}

/**
 * Calcula las posiciones de todos los nodos del árbol para dibujar
 */
export function calcularPosiciones(
  nodo: any,
  x: number,
  y: number,
  horizontalSpacing: number,
  nivel: number = 0
): Map<any, PosicionNodo> {
  const posiciones = new Map<any, PosicionNodo>();
  
  if (nodo === null) return posiciones;
  
  posiciones.set(nodo, { x, y });
  
  const verticalSpacing = 80;
  const spacing = horizontalSpacing / Math.pow(2, nivel + 1);
  
  if (nodo.izquierda) {
    const posIzq = calcularPosiciones(
      nodo.izquierda,
      x - spacing,
      y + verticalSpacing,
      horizontalSpacing,
      nivel + 1
    );
    posIzq.forEach((pos, n) => posiciones.set(n, pos));
  }
  
  if (nodo.derecha) {
    const posDer = calcularPosiciones(
      nodo.derecha,
      x + spacing,
      y + verticalSpacing,
      horizontalSpacing,
      nivel + 1
    );
    posDer.forEach((pos, n) => posiciones.set(n, pos));
  }
  
  return posiciones;
}

/**
 * Espera un tiempo determinado (para animaciones)
 */
export function esperar(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Valida si un string es un número válido
 */
export function esNumeroValido(str: string): boolean {
  const num = Number(str);
  return !isNaN(num) && isFinite(num);
}
