import { ArbolBST } from '../backend/models/ArbolBST';
import { ArbolMaxHeap } from '../backend/models/ArbolMaxHeap';
import { Recorridos } from '../backend/services/Recorridos';
import { Visualizador } from '../frontend/components/Visualizador';
import { generarNumerosAleatorios, formatearArray, esNumeroValido } from '../backend/utils/helpers';

/**
 * Aplicación Principal
 * Gestiona la lógica del juego y la interacción con el usuario
 */
class App {
  private arbolBST: ArbolBST;
  private arbolHeap: ArbolMaxHeap;
  private tipoActual: 'bst' | 'heap';
  private visualizador: Visualizador;

  // Elementos del DOM
  private valueInput!: HTMLInputElement;
  private insertBtn!: HTMLButtonElement;
  private randomBtn!: HTMLButtonElement;
  private clearBtn!: HTMLButtonElement;
  private amplitudBtn!: HTMLButtonElement;
  private preordenBtn!: HTMLButtonElement;
  private inordenBtn!: HTMLButtonElement;
  private postordenBtn!: HTMLButtonElement;
  private nodeCountEl!: HTMLElement;
  private treeHeightEl!: HTMLElement;
  private treeTypeEl!: HTMLElement;
  private resultValueEl!: HTMLElement;
  private infoContentEl!: HTMLElement;
  private radioButtons!: NodeListOf<HTMLInputElement>;

  constructor() {
    this.arbolBST = new ArbolBST();
    this.arbolHeap = new ArbolMaxHeap();
    this.tipoActual = 'bst';
    this.visualizador = new Visualizador('treeCanvas');

    this.inicializarElementos();
    this.configurarEventos();
    this.actualizarUI();
    this.crearParticulasDeFondo();
  }

  /**
   * Inicializa referencias a elementos del DOM
   */
  private inicializarElementos(): void {
    this.valueInput = document.getElementById('valueInput') as HTMLInputElement;
    this.insertBtn = document.getElementById('insertBtn') as HTMLButtonElement;
    this.randomBtn = document.getElementById('randomBtn') as HTMLButtonElement;
    this.clearBtn = document.getElementById('clearBtn') as HTMLButtonElement;
    this.amplitudBtn = document.getElementById('amplitudBtn') as HTMLButtonElement;
    this.preordenBtn = document.getElementById('preordenBtn') as HTMLButtonElement;
    this.inordenBtn = document.getElementById('inordenBtn') as HTMLButtonElement;
    this.postordenBtn = document.getElementById('postordenBtn') as HTMLButtonElement;
    this.nodeCountEl = document.getElementById('nodeCount')!;
    this.treeHeightEl = document.getElementById('treeHeight')!;
    this.treeTypeEl = document.getElementById('treeType')!;
    this.resultValueEl = document.getElementById('resultValue')!;
    this.infoContentEl = document.getElementById('infoContent')!;
    this.radioButtons = document.querySelectorAll('input[name="treeType"]');
  }

  /**
   * Configura los event listeners
   */
  private configurarEventos(): void {
    // Botón Insertar
    this.insertBtn.addEventListener('click', () => this.insertarValor());

    // Enter en el input
    this.valueInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.insertarValor();
    });

    // Botón Aleatorio
    this.randomBtn.addEventListener('click', () => this.insertarAleatorio());

    // Botón Limpiar
    this.clearBtn.addEventListener('click', () => this.limpiarArbol());

    // Botones de Recorrido
    this.amplitudBtn.addEventListener('click', () => this.ejecutarRecorrido('amplitud'));
    this.preordenBtn.addEventListener('click', () => this.ejecutarRecorrido('preorden'));
    this.inordenBtn.addEventListener('click', () => this.ejecutarRecorrido('inorden'));
    this.postordenBtn.addEventListener('click', () => this.ejecutarRecorrido('postorden'));

    // Radio buttons para cambiar tipo de árbol
    this.radioButtons.forEach(radio => {
      radio.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        this.cambiarTipoArbol(target.value as 'bst' | 'heap');
      });
    });
  }

  /**
   * Inserta un valor en el árbol actual
   */
  private insertarValor(): void {
    const valor = this.valueInput.value.trim();

    if (!valor) {
      this.mostrarNotificacion('⚠️ Ingresa un número', 'warning');
      return;
    }

    if (!esNumeroValido(valor)) {
      this.mostrarNotificacion('❌ Valor inválido', 'error');
      this.valueInput.value = '';
      return;
    }

    const numero = Number(valor);

    if (numero < 1 || numero > 999) {
      this.mostrarNotificacion('⚠️ Número debe estar entre 1 y 999', 'warning');
      return;
    }

    // Insertar en el árbol actual
    if (this.tipoActual === 'bst') {
      this.arbolBST.insertar(numero);
    } else {
      this.arbolHeap.insertar(numero);
    }

    this.valueInput.value = '';
    this.actualizarUI();
    this.mostrarNotificacion(`✅ ${numero} insertado`, 'success');
  }

  /**
   * Inserta un valor aleatorio
   */
  private insertarAleatorio(): void {
    const numeros = generarNumerosAleatorios(1, 1, 100);
    const numero = numeros[0];

    if (this.tipoActual === 'bst') {
      this.arbolBST.insertar(numero);
    } else {
      this.arbolHeap.insertar(numero);
    }

    this.actualizarUI();
    this.mostrarNotificacion(`🎲 ${numero} insertado`, 'success');
  }

  /**
   * Limpia el árbol actual
   */
  private limpiarArbol(): void {
    if (this.tipoActual === 'bst') {
      this.arbolBST.limpiar();
    } else {
      this.arbolHeap.limpiar();
    }

    this.resultValueEl.textContent = 'Selecciona un recorrido';
    this.actualizarUI();
    this.mostrarNotificacion('🗑️ Árbol limpiado', 'info');
  }

  /**
   * Cambia el tipo de árbol
   */
  private cambiarTipoArbol(tipo: 'bst' | 'heap'): void {
    this.tipoActual = tipo;
    this.actualizarUI();
    this.actualizarInfoPanel();
    this.resultValueEl.textContent = 'Selecciona un recorrido';
    
    const nombreTipo = tipo === 'bst' ? 'BST' : 'Max-Heap';
    this.mostrarNotificacion(`🔄 Cambiado a ${nombreTipo}`, 'info');
  }

  /**
   * Ejecuta un recorrido del árbol
   */
  private async ejecutarRecorrido(tipo: 'amplitud' | 'preorden' | 'inorden' | 'postorden'): Promise<void> {
    if (this.visualizador.estaAnimando()) {
      this.mostrarNotificacion('⏳ Espera a que termine la animación', 'warning');
      return;
    }

    const raiz = this.tipoActual === 'bst' ? this.arbolBST.raiz : this.arbolHeap.raiz;

    if (raiz === null) {
      this.mostrarNotificacion('⚠️ El árbol está vacío', 'warning');
      return;
    }

    let resultado: number[] = [];
    let nombreRecorrido = '';

    switch (tipo) {
      case 'amplitud':
        resultado = Recorridos.amplitud(raiz);
        nombreRecorrido = 'Amplitud';
        break;
      case 'preorden':
        resultado = Recorridos.preorden(raiz);
        nombreRecorrido = 'Preorden';
        break;
      case 'inorden':
        resultado = Recorridos.inorden(raiz);
        nombreRecorrido = 'Inorden';
        break;
      case 'postorden':
        resultado = Recorridos.postorden(raiz);
        nombreRecorrido = 'Postorden';
        break;
    }

    this.resultValueEl.textContent = `${nombreRecorrido}: ${formatearArray(resultado)}`;
    
    // Animar el recorrido
    await this.visualizador.animarRecorrido(resultado, raiz, 400);
    
    this.mostrarNotificacion(`✨ Recorrido ${nombreRecorrido} completado`, 'success');
  }

  /**
   * Actualiza la interfaz de usuario
   */
  private actualizarUI(): void {
    const arbol = this.tipoActual === 'bst' ? this.arbolBST : this.arbolHeap;
    const raiz = arbol.raiz;
    const altura = arbol.altura();

    // Actualizar información
    this.nodeCountEl.textContent = arbol.size.toString();
    this.treeHeightEl.textContent = altura.toString();
    this.treeTypeEl.textContent = this.tipoActual === 'bst' ? 'BST' : 'Max-Heap';

    // Redibujar el árbol con la altura para ajustar el canvas
    this.visualizador.dibujarArbol(raiz, altura);
  }

  /**
   * Actualiza el panel de información según el tipo de árbol
   */
  private actualizarInfoPanel(): void {
    if (this.tipoActual === 'bst') {
      this.infoContentEl.innerHTML = `
        <p><strong>BST (Árbol de Búsqueda Binaria):</strong></p>
        <p>• Izquierda &lt; Raíz &lt; Derecha</p>
        <p>• Búsquedas eficientes O(log n)</p>
        <p>• Inorden da valores ordenados</p>
      `;
    } else {
      this.infoContentEl.innerHTML = `
        <p><strong>Max-Heap (Montículo Máximo):</strong></p>
        <p>• Padre &gt; Hijos</p>
        <p>• Raíz siempre es el máximo</p>
        <p>• Útil para colas de prioridad</p>
      `;
    }
  }

  /**
   * Muestra una notificación temporal
   */
  private mostrarNotificacion(mensaje: string, tipo: 'success' | 'error' | 'warning' | 'info'): void {
    const colores = {
      success: '#4caf50',
      error: '#ef5350',
      warning: '#ffb74d',
      info: '#2196f3'
    };

    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${colores[tipo]};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      font-weight: 600;
      z-index: 1000;
      animation: slideInFromTop 0.3s ease-out;
    `;

    document.body.appendChild(notificacion);

    setTimeout(() => {
      notificacion.style.animation = 'slideOutToTop 0.3s ease-in';
      setTimeout(() => notificacion.remove(), 300);
    }, 2500);
  }

  /**
   * Crea partículas decorativas en el fondo
   */
  private crearParticulasDeFondo(): void {
    const container = document.getElementById('particles-background')!;
    const numParticulas = 20;

    for (let i = 0; i < numParticulas; i++) {
      const particula = document.createElement('div');
      particula.style.cssText = `
        position: absolute;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: radial-gradient(circle, rgba(76, 175, 80, 0.3), transparent);
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
      `;
      container.appendChild(particula);
    }
  }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
