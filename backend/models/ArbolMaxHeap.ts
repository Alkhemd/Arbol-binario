import { Nodo } from './Nodo';

/**
 * Max-Heap (Montículo Máximo)
 * 
 * Propiedades:
 * - El valor de cada nodo es mayor o igual que sus hijos
 * - Es un árbol binario completo (se llena nivel por nivel, de izquierda a derecha)
 * - La raíz siempre contiene el valor máximo
 * 
 * Uso: Colas de prioridad, algoritmos de ordenamiento (HeapSort)
 */
export class ArbolMaxHeap {
  private heap: number[];
  raiz: Nodo | null;

  constructor() {
    this.heap = [];
    this.raiz = null;
  }

  /**
   * Obtiene el tamaño del heap
   */
  get size(): number {
    return this.heap.length;
  }

  /**
   * Verifica si el heap está vacío
   */
  estaVacio(): boolean {
    return this.heap.length === 0;
  }

  /**
   * Inserta un nuevo valor en el heap
   * Complejidad: O(log n)
   */
  insertar(valor: number): void {
    // Agregar al final del array
    this.heap.push(valor);
    
    // Hacer "bubble up" para mantener la propiedad del heap
    this.bubbleUp(this.heap.length - 1);
    
    // Reconstruir el árbol visual
    this.reconstruirArbol();
  }

  /**
   * Hace "bubble up" de un elemento para mantener la propiedad del heap
   */
  private bubbleUp(index: number): void {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      
      if (this.heap[index] <= this.heap[parentIndex]) {
        break;
      }
      
      // Intercambiar con el padre
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }

  /**
   * Obtiene el valor máximo (raíz) sin eliminarlo
   */
  obtenerMaximo(): number | null {
    return this.heap.length > 0 ? this.heap[0] : null;
  }

  /**
   * Elimina y retorna el valor máximo
   */
  extraerMaximo(): number | null {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) {
      const max = this.heap.pop()!;
      this.raiz = null;
      return max;
    }

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.bubbleDown(0);
    this.reconstruirArbol();
    
    return max;
  }

  /**
   * Hace "bubble down" de un elemento para mantener la propiedad del heap
   */
  private bubbleDown(index: number): void {
    const length = this.heap.length;
    
    while (true) {
      const leftChildIndex = 2 * index + 1;
      const rightChildIndex = 2 * index + 2;
      let largest = index;

      if (leftChildIndex < length && this.heap[leftChildIndex] > this.heap[largest]) {
        largest = leftChildIndex;
      }

      if (rightChildIndex < length && this.heap[rightChildIndex] > this.heap[largest]) {
        largest = rightChildIndex;
      }

      if (largest === index) {
        break;
      }

      [this.heap[index], this.heap[largest]] = [this.heap[largest], this.heap[index]];
      index = largest;
    }
  }

  /**
   * Reconstruye la representación en árbol del heap
   * Convierte el array en una estructura de nodos
   */
  private reconstruirArbol(): void {
    if (this.heap.length === 0) {
      this.raiz = null;
      return;
    }

    const nodos: (Nodo | null)[] = this.heap.map(valor => new Nodo(valor));
    
    for (let i = 0; i < nodos.length; i++) {
      const leftChildIndex = 2 * i + 1;
      const rightChildIndex = 2 * i + 2;
      
      if (leftChildIndex < nodos.length) {
        nodos[i]!.izquierda = nodos[leftChildIndex];
      }
      
      if (rightChildIndex < nodos.length) {
        nodos[i]!.derecha = nodos[rightChildIndex];
      }
    }
    
    this.raiz = nodos[0];
  }

  /**
   * Calcula la altura del heap
   */
  altura(): number {
    if (this.heap.length === 0) return 0;
    return Math.floor(Math.log2(this.heap.length)) + 1;
  }

  /**
   * Obtiene el array interno del heap (para debugging)
   */
  obtenerArray(): number[] {
    return [...this.heap];
  }

  /**
   * Limpia el heap completamente
   */
  limpiar(): void {
    this.heap = [];
    this.raiz = null;
  }
}
