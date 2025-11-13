import { Nodo } from '../../backend/models/Nodo';
import { PosicionNodo, calcularPosiciones } from '../../backend/utils/helpers';

/**
 * Visualizador del Árbol
 * Dibuja el árbol binario en un canvas con animaciones
 */
export class Visualizador {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width: number = 0;
  private height: number = 0;
  private nodosDestacados: Set<Nodo>;
  private animacionActiva: boolean;

  // Estilos
  private readonly NODE_RADIUS = 30;
  private readonly NODE_COLOR = '#4caf50';
  private readonly NODE_HIGHLIGHT_COLOR = '#ffb74d';
  private readonly NODE_TEXT_COLOR = '#ffffff';
  private readonly LINE_COLOR = '#81c784';
  private readonly LINE_WIDTH = 2;

  constructor(canvasId: string) {
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.nodosDestacados = new Set();
    this.animacionActiva = false;

    this.inicializarCanvas();
    this.configurarResponsive();
  }

  /**
   * Inicializa el canvas con el tamaño correcto
   */
  private inicializarCanvas(alturaArbol: number = 0): void {
    const container = this.canvas.parentElement!;
    this.width = container.clientWidth;
    
    // Calcular altura dinámica basada en la altura del árbol
    // Mínimo 500px, pero crece según la altura del árbol
    const alturaMinima = 500;
    const espacioPorNivel = 100;
    this.height = Math.max(alturaMinima, alturaArbol * espacioPorNivel + 100);
    
    // Configurar resolución para pantallas de alta densidad
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.scale(dpr, dpr);
  }

  /**
   * Configura el redimensionamiento responsive
   */
  private configurarResponsive(): void {
    window.addEventListener('resize', () => {
      this.inicializarCanvas();
    });
  }

  /**
   * Dibuja el árbol completo
   */
  dibujarArbol(raiz: Nodo | null, alturaArbol: number = 0): void {
    // Ajustar el tamaño del canvas según la altura del árbol
    this.inicializarCanvas(alturaArbol);
    this.limpiarCanvas();

    if (raiz === null) {
      this.dibujarMensajeVacio();
      return;
    }

    const posiciones = calcularPosiciones(
      raiz,
      this.width / 2,
      60,
      this.width / 3
    );

    // Primero dibujar las líneas
    this.dibujarLineas(raiz, posiciones);

    // Luego dibujar los nodos
    this.dibujarNodos(raiz, posiciones);
  }

  /**
   * Dibuja las líneas de conexión entre nodos
   */
  private dibujarLineas(nodo: Nodo | null, posiciones: Map<Nodo, PosicionNodo>): void {
    if (nodo === null) return;

    const pos = posiciones.get(nodo)!;

    this.ctx.strokeStyle = this.LINE_COLOR;
    this.ctx.lineWidth = this.LINE_WIDTH;

    if (nodo.izquierda) {
      const posIzq = posiciones.get(nodo.izquierda)!;
      this.ctx.beginPath();
      this.ctx.moveTo(pos.x, pos.y);
      this.ctx.lineTo(posIzq.x, posIzq.y);
      this.ctx.stroke();
      this.dibujarLineas(nodo.izquierda, posiciones);
    }

    if (nodo.derecha) {
      const posDer = posiciones.get(nodo.derecha)!;
      this.ctx.beginPath();
      this.ctx.moveTo(pos.x, pos.y);
      this.ctx.lineTo(posDer.x, posDer.y);
      this.ctx.stroke();
      this.dibujarLineas(nodo.derecha, posiciones);
    }
  }

  /**
   * Dibuja todos los nodos del árbol
   */
  private dibujarNodos(nodo: Nodo | null, posiciones: Map<Nodo, PosicionNodo>): void {
    if (nodo === null) return;

    // Dibujar hijos primero (para que los padres queden encima)
    if (nodo.izquierda) {
      this.dibujarNodos(nodo.izquierda, posiciones);
    }
    if (nodo.derecha) {
      this.dibujarNodos(nodo.derecha, posiciones);
    }

    // Dibujar el nodo actual
    const pos = posiciones.get(nodo)!;
    const esDestacado = this.nodosDestacados.has(nodo);
    this.dibujarNodo(pos.x, pos.y, nodo.valor, esDestacado);
  }

  /**
   * Dibuja un nodo individual
   */
  private dibujarNodo(x: number, y: number, valor: number, destacado: boolean = false): void {
    // Sombra
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    this.ctx.shadowBlur = 10;
    this.ctx.shadowOffsetX = 3;
    this.ctx.shadowOffsetY = 3;

    // Círculo del nodo
    this.ctx.fillStyle = destacado ? this.NODE_HIGHLIGHT_COLOR : this.NODE_COLOR;
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.NODE_RADIUS, 0, Math.PI * 2);
    this.ctx.fill();

    // Borde
    this.ctx.strokeStyle = destacado ? '#ff9800' : '#2e7d32';
    this.ctx.lineWidth = 3;
    this.ctx.stroke();

    // Resetear sombra
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetX = 0;
    this.ctx.shadowOffsetY = 0;

    // Texto del valor
    this.ctx.fillStyle = this.NODE_TEXT_COLOR;
    this.ctx.font = 'bold 18px Poppins, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(valor.toString(), x, y);
  }

  /**
   * Limpia el canvas
   */
  private limpiarCanvas(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  /**
   * Dibuja mensaje cuando el árbol está vacío
   */
  private dibujarMensajeVacio(): void {
    this.ctx.fillStyle = '#81c784';
    this.ctx.font = '24px Poppins, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(
      '🌱 Árbol vacío - Agrega nodos para comenzar',
      this.width / 2,
      this.height / 2
    );
  }

  /**
   * Anima un recorrido del árbol
   */
  async animarRecorrido(valores: number[], raiz: Nodo | null, velocidad: number = 500): Promise<void> {
    if (raiz === null || this.animacionActiva) return;

    this.animacionActiva = true;
    this.nodosDestacados.clear();

    for (const valor of valores) {
      const nodo = this.encontrarNodo(raiz, valor);
      if (nodo) {
        this.nodosDestacados.add(nodo);
        this.dibujarArbol(raiz);
        await this.esperar(velocidad);
      }
    }

    // Limpiar destacados después de la animación
    await this.esperar(1000);
    this.nodosDestacados.clear();
    this.dibujarArbol(raiz);
    this.animacionActiva = false;
  }

  /**
   * Encuentra un nodo por su valor
   */
  private encontrarNodo(nodo: Nodo | null, valor: number): Nodo | null {
    if (nodo === null) return null;
    if (nodo.valor === valor) return nodo;

    const izq = this.encontrarNodo(nodo.izquierda, valor);
    if (izq) return izq;

    return this.encontrarNodo(nodo.derecha, valor);
  }

  /**
   * Espera un tiempo determinado
   */
  private esperar(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Verifica si hay una animación activa
   */
  estaAnimando(): boolean {
    return this.animacionActiva;
  }

  /**
   * Detiene la animación actual
   */
  detenerAnimacion(): void {
    this.animacionActiva = false;
    this.nodosDestacados.clear();
  }
}
