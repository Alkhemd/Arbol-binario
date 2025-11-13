import { Nodo } from '../models/Nodo';

/**
 * Clase que implementa los 4 recorridos principales de árboles binarios
 * 
 * Los recorridos son IGUALES para cualquier tipo de árbol binario:
 * - BST (Árbol de Búsqueda Binaria)
 * - Max-Heap (Montículo Máximo)
 * - Min-Heap, AVL, etc.
 * 
 * Lo que cambia entre tipos de árboles es cómo se CONSTRUYEN,
 * no cómo se RECORREN.
 */
export class Recorridos {
  
  /**
   * RECORRIDO EN AMPLITUD (Breadth-First Search / Level Order)
   * 
   * Recorre el árbol nivel por nivel, de izquierda a derecha
   * 
   * Algoritmo:
   * 1. Usar una cola (queue)
   * 2. Agregar la raíz a la cola
   * 3. Mientras la cola no esté vacía:
   *    - Sacar el primer elemento
   *    - Procesar el nodo
   *    - Agregar sus hijos a la cola
   * 
   * Ejemplo:
   *       50
   *      /  \
   *     30   70
   *    / \   / \
   *   20 40 60 80
   * 
   * Resultado: [50, 30, 70, 20, 40, 60, 80]
   * 
   * Complejidad: O(n) tiempo, O(w) espacio (w = ancho máximo del árbol)
   */
  static amplitud(raiz: Nodo | null): number[] {
    if (raiz === null) return [];
    
    const resultado: number[] = [];
    const cola: Nodo[] = [raiz];
    
    while (cola.length > 0) {
      const nodoActual = cola.shift()!;
      resultado.push(nodoActual.valor);
      
      // Agregar hijos a la cola
      if (nodoActual.izquierda !== null) {
        cola.push(nodoActual.izquierda);
      }
      if (nodoActual.derecha !== null) {
        cola.push(nodoActual.derecha);
      }
    }
    
    return resultado;
  }

  /**
   * RECORRIDO PREORDEN (PreOrder - Depth First)
   * 
   * Orden: RAÍZ → IZQUIERDA → DERECHA
   * 
   * Proceso:
   * 1. Visitar la raíz
   * 2. Recorrer subárbol izquierdo
   * 3. Recorrer subárbol derecho
   * 
   * Ejemplo:
   *       50
   *      /  \
   *     30   70
   *    / \   / \
   *   20 40 60 80
   * 
   * Resultado: [50, 30, 20, 40, 70, 60, 80]
   * 
   * Uso: Copiar árboles, obtener expresiones prefijas
   * Complejidad: O(n) tiempo, O(h) espacio (h = altura del árbol)
   */
  static preorden(raiz: Nodo | null): number[] {
    if (raiz === null) return [];
    
    return [
      raiz.valor,
      ...this.preorden(raiz.izquierda),
      ...this.preorden(raiz.derecha)
    ];
  }

  /**
   * RECORRIDO INORDEN (InOrder - Depth First)
   * 
   * Orden: IZQUIERDA → RAÍZ → DERECHA
   * 
   * Proceso:
   * 1. Recorrer subárbol izquierdo
   * 2. Visitar la raíz
   * 3. Recorrer subárbol derecho
   * 
   * Ejemplo:
   *       50
   *      /  \
   *     30   70
   *    / \   / \
   *   20 40 60 80
   * 
   * Resultado: [20, 30, 40, 50, 60, 70, 80]
   * 
   * ⭐ IMPORTANTE: En un BST, el recorrido Inorden da los valores ORDENADOS
   * Uso: Obtener valores ordenados de un BST
   * Complejidad: O(n) tiempo, O(h) espacio
   */
  static inorden(raiz: Nodo | null): number[] {
    if (raiz === null) return [];
    
    return [
      ...this.inorden(raiz.izquierda),
      raiz.valor,
      ...this.inorden(raiz.derecha)
    ];
  }

  /**
   * RECORRIDO POSTORDEN (PostOrder - Depth First)
   * 
   * Orden: IZQUIERDA → DERECHA → RAÍZ
   * 
   * Proceso:
   * 1. Recorrer subárbol izquierdo
   * 2. Recorrer subárbol derecho
   * 3. Visitar la raíz
   * 
   * Ejemplo:
   *       50
   *      /  \
   *     30   70
   *    / \   / \
   *   20 40 60 80
   * 
   * Resultado: [20, 40, 30, 60, 80, 70, 50]
   * 
   * Uso: Eliminar árboles, obtener expresiones postfijas
   * Complejidad: O(n) tiempo, O(h) espacio
   */
  static postorden(raiz: Nodo | null): number[] {
    if (raiz === null) return [];
    
    return [
      ...this.postorden(raiz.izquierda),
      ...this.postorden(raiz.derecha),
      raiz.valor
    ];
  }

  /**
   * Obtiene todos los recorridos a la vez
   * Útil para comparar los diferentes resultados
   */
  static todosLosRecorridos(raiz: Nodo | null): {
    amplitud: number[];
    preorden: number[];
    inorden: number[];
    postorden: number[];
  } {
    return {
      amplitud: this.amplitud(raiz),
      preorden: this.preorden(raiz),
      inorden: this.inorden(raiz),
      postorden: this.postorden(raiz)
    };
  }
}
