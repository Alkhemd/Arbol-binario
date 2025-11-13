/**
 * Clase Nodo - Representa un nodo individual en el árbol binario
 * Cada nodo contiene un valor y referencias a sus hijos izquierdo y derecho
 */
export class Nodo {
  valor: number;
  izquierda: Nodo | null;
  derecha: Nodo | null;

  constructor(valor: number) {
    this.valor = valor;
    this.izquierda = null;
    this.derecha = null;
  }

  /**
   * Verifica si el nodo es una hoja (no tiene hijos)
   */
  esHoja(): boolean {
    return this.izquierda === null && this.derecha === null;
  }

  /**
   * Cuenta el número de hijos que tiene el nodo
   */
  contarHijos(): number {
    let count = 0;
    if (this.izquierda !== null) count++;
    if (this.derecha !== null) count++;
    return count;
  }
}
