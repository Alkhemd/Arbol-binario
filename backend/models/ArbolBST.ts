import { Nodo } from './Nodo';

/**
 * Árbol Binario de Búsqueda (BST - Binary Search Tree)
 * 
 * Propiedades:
 * - Subárbol izquierdo contiene valores menores que la raíz
 * - Subárbol derecho contiene valores mayores que la raíz
 * - Ambos subárboles también son BST
 * 
 * Uso: Búsquedas eficientes, mantener datos ordenados
 */
export class ArbolBST {
  raiz: Nodo | null;
  private _size: number;

  constructor() {
    this.raiz = null;
    this._size = 0;
  }

  /**
   * Obtiene el tamaño del árbol (número de nodos)
   */
  get size(): number {
    return this._size;
  }

  /**
   * Verifica si el árbol está vacío
   */
  estaVacio(): boolean {
    return this.raiz === null;
  }

  /**
   * Inserta un nuevo valor en el árbol
   * Complejidad: O(log n) en promedio, O(n) en el peor caso
   */
  insertar(valor: number): void {
    const nuevoNodo = new Nodo(valor);
    
    if (this.raiz === null) {
      this.raiz = nuevoNodo;
      this._size++;
      return;
    }

    this.insertarRecursivo(this.raiz, nuevoNodo);
    this._size++;
  }

  private insertarRecursivo(nodoActual: Nodo, nuevoNodo: Nodo): void {
    if (nuevoNodo.valor < nodoActual.valor) {
      // Ir a la izquierda
      if (nodoActual.izquierda === null) {
        nodoActual.izquierda = nuevoNodo;
      } else {
        this.insertarRecursivo(nodoActual.izquierda, nuevoNodo);
      }
    } else {
      // Ir a la derecha
      if (nodoActual.derecha === null) {
        nodoActual.derecha = nuevoNodo;
      } else {
        this.insertarRecursivo(nodoActual.derecha, nuevoNodo);
      }
    }
  }

  /**
   * Busca un valor en el árbol
   * Retorna true si lo encuentra, false si no
   */
  buscar(valor: number): boolean {
    return this.buscarRecursivo(this.raiz, valor);
  }

  private buscarRecursivo(nodo: Nodo | null, valor: number): boolean {
    if (nodo === null) {
      return false;
    }

    if (valor === nodo.valor) {
      return true;
    }

    if (valor < nodo.valor) {
      return this.buscarRecursivo(nodo.izquierda, valor);
    } else {
      return this.buscarRecursivo(nodo.derecha, valor);
    }
  }

  /**
   * Calcula la altura del árbol
   */
  altura(): number {
    return this.calcularAltura(this.raiz);
  }

  private calcularAltura(nodo: Nodo | null): number {
    if (nodo === null) {
      return 0;
    }

    const alturaIzq = this.calcularAltura(nodo.izquierda);
    const alturaDer = this.calcularAltura(nodo.derecha);

    return Math.max(alturaIzq, alturaDer) + 1;
  }

  /**
   * Encuentra el valor mínimo en el árbol
   */
  encontrarMinimo(): number | null {
    if (this.raiz === null) return null;

    let actual = this.raiz;
    while (actual.izquierda !== null) {
      actual = actual.izquierda;
    }
    return actual.valor;
  }

  /**
   * Encuentra el valor máximo en el árbol
   */
  encontrarMaximo(): number | null {
    if (this.raiz === null) return null;

    let actual = this.raiz;
    while (actual.derecha !== null) {
      actual = actual.derecha;
    }
    return actual.valor;
  }

  /**
   * Limpia el árbol completamente
   */
  limpiar(): void {
    this.raiz = null;
    this._size = 0;
  }
}
