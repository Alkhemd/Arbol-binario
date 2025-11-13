# 📚 DOCUMENTACIÓN DEL PROYECTO
## Árbol Binario Interactivo - Juego Educativo

**Autores:** Alan & Uziel  
**Materia:** Estructura de Datos  
**Fecha:** Diciembre 2025

---

# 1. CREACIÓN Y ESTRUCTURA DEL PROYECTO

## 1.1 Cómo se Creó el Proyecto

Para crear este proyecto, seguí los siguientes pasos:

1. **Creación de la carpeta principal**: Creé una carpeta llamada `ArbolBinarioJuego` en el directorio de proyectos.

2. **Inicialización del proyecto**: Configuré el proyecto con las herramientas necesarias:
   - Configuré `package.json` para gestionar las dependencias
   - Configuré `tsconfig.json` para TypeScript
   - Configuré `vite.config.ts` para el servidor de desarrollo

3. **Instalación de dependencias**: Instalé las librerías necesarias mediante npm.

## 1.2 División de Carpetas (Frontend/Backend)

Decidí organizar el proyecto separando claramente la lógica de negocio (Backend) de la interfaz visual (Frontend). Esta separación facilita el mantenimiento y la comprensión del código.

**Estructura elegida:**
- **Backend**: Contiene toda la lógica de los árboles binarios y sus operaciones
- **Frontend**: Contiene la interfaz de usuario, estilos y visualización

## 1.3 Estructura Completa del Proyecto

```
ArbolBinarioJuego/
│
├── backend/                          # 🧠 LÓGICA DE NEGOCIO
│   ├── models/                       # Modelos de datos
│   │   ├── Nodo.ts                  # Clase Nodo del árbol
│   │   ├── ArbolBST.ts              # Árbol de Búsqueda Binaria
│   │   └── ArbolMaxHeap.ts          # Montículo Máximo
│   │
│   ├── services/                     # Servicios y algoritmos
│   │   └── Recorridos.ts            # 4 recorridos del árbol
│   │
│   └── utils/                        # Utilidades
│       └── helpers.ts               # Funciones auxiliares
│
├── frontend/                         # 🎨 INTERFAZ DE USUARIO
│   ├── styles/                       # Estilos CSS
│   │   ├── main.css                 # Estilos principales
│   │   ├── neumorphism.css          # Estilos neumórficos
│   │   └── animations.css           # Animaciones
│   │
│   └── components/                   # Componentes visuales
│       └── Visualizador.ts          # Dibuja el árbol en canvas
│
├── src/                              # 🚀 APLICACIÓN PRINCIPAL
│   └── main.ts                      # Lógica principal del juego
│
├── index.html                        # Página principal
├── package.json                      # Dependencias del proyecto
├── tsconfig.json                     # Configuración TypeScript
├── vite.config.ts                    # Configuración Vite
├── README.md                         # Instrucciones básicas
└── .gitignore                        # Archivos ignorados por Git
```

### [SECCIÓN PARA IMAGEN 1.1: Captura de la estructura de carpetas en el explorador de archivos]

### [SECCIÓN PARA IMAGEN 1.2: Captura del árbol de directorios completo]

---

# 2. TECNOLOGÍAS UTILIZADAS

## 2.1 Backend

### Lenguaje Principal
- **TypeScript 5.3.3**: Elegí TypeScript porque proporciona tipado estático, lo que reduce errores y mejora la calidad del código. Es ideal para proyectos educativos donde la claridad es importante.

### Características del Backend
- **Programación Orientada a Objetos**: Utilicé clases para representar los árboles y nodos
- **Tipos estrictos**: Configuré TypeScript en modo estricto para mayor seguridad
- **Modularidad**: Separé las responsabilidades en diferentes archivos

### Librerías Backend
- No se requieren librerías externas para el backend
- Todo está implementado con TypeScript puro

### [SECCIÓN PARA IMAGEN 2.1: Captura del archivo tsconfig.json]

### [SECCIÓN PARA IMAGEN 2.2: Captura del package.json mostrando dependencias]

## 2.2 Frontend

### Lenguaje y Herramientas
- **TypeScript**: También para el frontend, manteniendo consistencia
- **HTML5**: Estructura semántica de la página
- **CSS3**: Estilos modernos con Neumorfismo

### Librerías y Frameworks Frontend

#### Vite 5.0.8
- **Propósito**: Servidor de desarrollo rápido y bundler
- **Por qué lo elegí**: Es extremadamente rápido, tiene Hot Module Replacement (HMR) y es fácil de configurar

#### GSAP 3.12.4
- **Propósito**: Animaciones profesionales
- **Por qué lo elegí**: Es la librería líder para animaciones en JavaScript, permite crear animaciones suaves y complejas

#### Canvas API (Nativo)
- **Propósito**: Dibujar el árbol binario
- **Por qué lo elegí**: Es nativo del navegador, no requiere dependencias adicionales y ofrece excelente rendimiento

### Frameworks CSS
- **Google Fonts**: Poppins e Inter para tipografía moderna
- **CSS Custom Properties**: Variables CSS para temas consistentes
- **Neumorfismo**: Diseño moderno con efectos de profundidad

### Características Visuales Implementadas
1. **Neumorfismo**: Efecto de elementos que "salen" de la superficie
2. **Animaciones CSS**: Transiciones suaves y micro-interacciones
3. **Responsive Design**: Adaptable a diferentes tamaños de pantalla
4. **Partículas de fondo**: Elementos decorativos animados
5. **Canvas dinámico**: Visualización interactiva del árbol

### [SECCIÓN PARA IMAGEN 2.3: Captura del vite.config.ts]

### [SECCIÓN PARA IMAGEN 2.4: Captura de los estilos CSS principales]

### [SECCIÓN PARA IMAGEN 2.5: Captura del HTML principal]

---

# 3. TIPOS DE ÁRBOLES Y RECORRIDOS

## 3.1 BST (Árbol Binario de Búsqueda)

### Definición
El Árbol Binario de Búsqueda (BST - Binary Search Tree) es una estructura de datos donde cada nodo tiene como máximo dos hijos, y cumple con la siguiente propiedad:
- Todos los valores del subárbol izquierdo son **menores** que el valor del nodo
- Todos los valores del subárbol derecho son **mayores** que el valor del nodo

### Por Qué lo Elegimos
Elegí implementar el BST porque:
1. **Es fundamental en Estructura de Datos**: Es uno de los árboles más estudiados
2. **Búsquedas eficientes**: Permite búsquedas en O(log n) en promedio
3. **Ordenamiento natural**: El recorrido Inorden da los valores ordenados
4. **Fácil de entender**: La regla "izquierda < raíz < derecha" es intuitiva

### Ejemplo Visual
```
Insertando: 50, 30, 70, 20, 40, 60, 80

        50
       /  \
      30   70
     / \   / \
    20 40 60 80
```

### Recorridos Implementados

#### 1. Amplitud (Breadth-First)
- **Orden**: Nivel por nivel, de izquierda a derecha
- **Resultado**: [50, 30, 70, 20, 40, 60, 80]
- **Uso**: Encontrar el camino más corto, procesar por niveles

#### 2. Preorden (PreOrder)
- **Orden**: Raíz → Izquierda → Derecha
- **Resultado**: [50, 30, 20, 40, 70, 60, 80]
- **Uso**: Copiar árboles, expresiones prefijas

#### 3. Inorden (InOrder)
- **Orden**: Izquierda → Raíz → Derecha
- **Resultado**: [20, 30, 40, 50, 60, 70, 80] ← ¡Ordenado!
- **Uso**: Obtener valores ordenados

#### 4. Postorden (PostOrder)
- **Orden**: Izquierda → Derecha → Raíz
- **Resultado**: [20, 40, 30, 60, 80, 70, 50]
- **Uso**: Eliminar árboles, expresiones postfijas

### [SECCIÓN PARA IMAGEN 3.1: Código de la clase ArbolBST.ts - Parte 1]

### [SECCIÓN PARA IMAGEN 3.2: Código de la clase ArbolBST.ts - Parte 2 (métodos)]

### [SECCIÓN PARA IMAGEN 3.3: Captura del frontend mostrando un BST construido]

### [SECCIÓN PARA IMAGEN 3.4: Captura del frontend mostrando recorrido Inorden del BST]

---

## 3.2 Max-Heap (Montículo Máximo)

### Definición
El Max-Heap es un árbol binario completo donde:
- El valor de cada nodo es **mayor o igual** que sus hijos
- La raíz siempre contiene el **valor máximo**
- Se llena nivel por nivel, de izquierda a derecha

### Por Qué lo Elegimos
Elegí implementar el Max-Heap porque:
1. **Contraste con BST**: Muestra que los recorridos son iguales pero la estructura es diferente
2. **Aplicación práctica**: Se usa en colas de prioridad y HeapSort
3. **Propiedad única**: La raíz siempre es el máximo
4. **Árbol completo**: Demuestra una organización diferente

### Ejemplo Visual
```
Insertando: 50, 30, 70, 20, 40, 60, 80

        80
       /  \
      40   70
     / \   / \
    20 30 60 50
```

**Nota**: Con los mismos números, el BST y el Max-Heap se ven completamente diferentes.

### Recorridos Implementados

Los 4 recorridos son **exactamente iguales** que en el BST:

#### 1. Amplitud
- **Resultado**: [80, 40, 70, 20, 30, 60, 50]

#### 2. Preorden
- **Resultado**: [80, 40, 20, 30, 70, 60, 50]

#### 3. Inorden
- **Resultado**: [20, 40, 30, 80, 60, 70, 50]
- **Nota**: En Heap, Inorden NO da valores ordenados

#### 4. Postorden
- **Resultado**: [20, 30, 40, 60, 50, 70, 80]

### Diferencia Clave
**Los recorridos funcionan igual, pero los árboles se organizan diferente:**
- **BST**: Organizado para búsquedas (izquierda < raíz < derecha)
- **Max-Heap**: Organizado para obtener el máximo (padre > hijos)

### [SECCIÓN PARA IMAGEN 3.5: Código de la clase ArbolMaxHeap.ts - Parte 1]

### [SECCIÓN PARA IMAGEN 3.6: Código de la clase ArbolMaxHeap.ts - Parte 2 (métodos)]

### [SECCIÓN PARA IMAGEN 3.7: Captura del frontend mostrando un Max-Heap construido]

### [SECCIÓN PARA IMAGEN 3.8: Captura del frontend mostrando recorrido Amplitud del Max-Heap]

---

# 4. IMPLEMENTACIÓN TÉCNICA

## 4.1 BST - Clases, Propiedades y Métodos

### Clase Nodo

**Propósito**: Representa un nodo individual del árbol.

**Propiedades:**
```typescript
valor: number           // El valor almacenado en el nodo
izquierda: Nodo | null // Referencia al hijo izquierdo
derecha: Nodo | null   // Referencia al hijo derecho
```

**Métodos:**
```typescript
esHoja(): boolean        // Verifica si es un nodo hoja (sin hijos)
contarHijos(): number    // Cuenta cuántos hijos tiene (0, 1 o 2)
```

### [SECCIÓN PARA IMAGEN 4.1: Código completo de Nodo.ts]

---

### Clase ArbolBST

**Propósito**: Implementa el Árbol Binario de Búsqueda con todas sus operaciones.

**Propiedades:**
```typescript
raiz: Nodo | null      // Raíz del árbol
_size: number          // Número de nodos en el árbol (privado)
```

**Métodos Principales:**

#### Constructor
```typescript
constructor()
```
Inicializa un árbol vacío.

#### Métodos de Inserción
```typescript
insertar(valor: number): void
```
Inserta un nuevo valor en el árbol siguiendo la regla BST.

```typescript
private insertarRecursivo(nodoActual: Nodo, nuevoNodo: Nodo): void
```
Método auxiliar recursivo para insertar.

#### Métodos de Búsqueda
```typescript
buscar(valor: number): boolean
```
Busca un valor en el árbol, retorna true si existe.

```typescript
private buscarRecursivo(nodo: Nodo | null, valor: number): boolean
```
Método auxiliar recursivo para buscar.

#### Métodos de Información
```typescript
get size(): number
```
Retorna el número de nodos.

```typescript
estaVacio(): boolean
```
Verifica si el árbol está vacío.

```typescript
altura(): number
```
Calcula la altura del árbol.

```typescript
encontrarMinimo(): number | null
```
Encuentra el valor mínimo (nodo más a la izquierda).

```typescript
encontrarMaximo(): number | null
```
Encuentra el valor máximo (nodo más a la derecha).

#### Método de Limpieza
```typescript
limpiar(): void
```
Elimina todos los nodos del árbol.

### Complejidad de Operaciones (BST)
- **Inserción**: O(log n) promedio, O(n) peor caso
- **Búsqueda**: O(log n) promedio, O(n) peor caso
- **Recorridos**: O(n) siempre

### [SECCIÓN PARA IMAGEN 4.2: Código de ArbolBST.ts - Constructor y propiedades]

### [SECCIÓN PARA IMAGEN 4.3: Código de ArbolBST.ts - Método insertar]

### [SECCIÓN PARA IMAGEN 4.4: Código de ArbolBST.ts - Método buscar]

### [SECCIÓN PARA IMAGEN 4.5: Código de ArbolBST.ts - Métodos de información]

---

## 4.2 Max-Heap - Clases, Propiedades y Métodos

### Clase ArbolMaxHeap

**Propósito**: Implementa el Montículo Máximo usando un array interno y manteniendo una representación en árbol.

**Propiedades:**
```typescript
private heap: number[]  // Array interno que almacena los valores
raiz: Nodo | null      // Representación en árbol para visualización
```

**Métodos Principales:**

#### Constructor
```typescript
constructor()
```
Inicializa un heap vacío.

#### Métodos de Inserción
```typescript
insertar(valor: number): void
```
Inserta un valor y mantiene la propiedad del heap.

```typescript
private bubbleUp(index: number): void
```
Hace "subir" un elemento para mantener la propiedad del heap.

#### Métodos de Extracción
```typescript
obtenerMaximo(): number | null
```
Obtiene el valor máximo sin eliminarlo.

```typescript
extraerMaximo(): number | null
```
Elimina y retorna el valor máximo.

```typescript
private bubbleDown(index: number): void
```
Hace "bajar" un elemento para mantener la propiedad del heap.

#### Métodos de Información
```typescript
get size(): number
```
Retorna el número de elementos.

```typescript
estaVacio(): boolean
```
Verifica si el heap está vacío.

```typescript
altura(): number
```
Calcula la altura del heap.

```typescript
obtenerArray(): number[]
```
Retorna el array interno (para debugging).

#### Método Auxiliar
```typescript
private reconstruirArbol(): void
```
Convierte el array interno en una estructura de nodos para visualización.

#### Método de Limpieza
```typescript
limpiar(): void
```
Elimina todos los elementos del heap.

### Complejidad de Operaciones (Max-Heap)
- **Inserción**: O(log n) siempre
- **Extraer máximo**: O(log n) siempre
- **Obtener máximo**: O(1) siempre
- **Recorridos**: O(n) siempre

### Diferencia con BST
El Max-Heap usa un **array interno** para almacenar los valores, lo que garantiza que sea un árbol completo. La relación padre-hijo se calcula con:
- Hijo izquierdo: `2 * i + 1`
- Hijo derecho: `2 * i + 2`
- Padre: `Math.floor((i - 1) / 2)`

### [SECCIÓN PARA IMAGEN 4.6: Código de ArbolMaxHeap.ts - Constructor y propiedades]

### [SECCIÓN PARA IMAGEN 4.7: Código de ArbolMaxHeap.ts - Método insertar y bubbleUp]

### [SECCIÓN PARA IMAGEN 4.8: Código de ArbolMaxHeap.ts - Método extraerMaximo y bubbleDown]

### [SECCIÓN PARA IMAGEN 4.9: Código de ArbolMaxHeap.ts - Método reconstruirArbol]

---

## 4.3 Clase Recorridos

**Propósito**: Implementa los 4 recorridos estándar de árboles binarios.

Esta clase es **genérica** y funciona con **cualquier tipo de árbol binario** (BST, Max-Heap, Min-Heap, AVL, etc.).

### Métodos Estáticos

#### Amplitud
```typescript
static amplitud(raiz: Nodo | null): number[]
```
Implementa el recorrido por niveles usando una cola.

#### Preorden
```typescript
static preorden(raiz: Nodo | null): number[]
```
Implementa el recorrido Raíz → Izquierda → Derecha de forma recursiva.

#### Inorden
```typescript
static inorden(raiz: Nodo | null): number[]
```
Implementa el recorrido Izquierda → Raíz → Derecha de forma recursiva.

#### Postorden
```typescript
static postorden(raiz: Nodo | null): number[]
```
Implementa el recorrido Izquierda → Derecha → Raíz de forma recursiva.

#### Método Auxiliar
```typescript
static todosLosRecorridos(raiz: Nodo | null): object
```
Retorna los 4 recorridos a la vez en un objeto.

### [SECCIÓN PARA IMAGEN 4.10: Código de Recorridos.ts - Método amplitud]

### [SECCIÓN PARA IMAGEN 4.11: Código de Recorridos.ts - Métodos preorden, inorden, postorden]

---

# 5. EL JUEGO

## 5.1 Explicación del Juego

### Concepto
Desarrollé un juego educativo interactivo que permite visualizar y comprender cómo funcionan los árboles binarios y sus recorridos. El juego combina aprendizaje con una interfaz moderna y atractiva.

### Objetivo Educativo
El objetivo principal es que los usuarios:
1. Comprendan la diferencia entre BST y Max-Heap
2. Visualicen cómo se construyen los árboles
3. Entiendan los 4 tipos de recorridos
4. Vean las animaciones de los recorridos en tiempo real

## 5.2 Cómo Funciona

### Flujo del Juego

#### 1. Selección del Tipo de Árbol
El usuario puede elegir entre:
- **BST**: Para ver cómo se organizan los datos para búsquedas
- **Max-Heap**: Para ver cómo se mantiene el máximo en la raíz

#### 2. Inserción de Valores
El usuario puede:
- **Insertar manualmente**: Escribir un número y agregarlo
- **Insertar aleatorio**: Generar un número aleatorio
- Los valores se insertan siguiendo las reglas del árbol seleccionado

#### 3. Visualización
- El árbol se dibuja automáticamente en el canvas
- Los nodos se muestran como círculos con sombras neumórficas
- Las conexiones se dibujan como líneas
- La información del árbol se actualiza en tiempo real

#### 4. Recorridos Animados
El usuario puede ejecutar cualquiera de los 4 recorridos:
- Los nodos se destacan en orden según el recorrido
- El resultado se muestra como un array
- La animación es suave y fácil de seguir

#### 5. Gestión del Árbol
El usuario puede:
- Ver el número de nodos
- Ver la altura del árbol
- Limpiar el árbol para empezar de nuevo

## 5.3 Características del Juego

### Interfaz de Usuario
1. **Diseño Neumórfico**: Botones y paneles con efecto 3D
2. **Colores Tema Nature**: Verde y tonos naturales
3. **Tipografía Moderna**: Poppins e Inter
4. **Responsive**: Funciona en diferentes tamaños de pantalla

### Interactividad
1. **Notificaciones**: Mensajes de éxito, error y advertencia
2. **Validación**: No permite valores inválidos
3. **Feedback visual**: Los botones responden al hover y click
4. **Animaciones suaves**: Transiciones en todos los elementos

### Elementos Visuales
1. **Canvas dinámico**: Dibuja el árbol en tiempo real
2. **Partículas de fondo**: Elementos decorativos animados
3. **Sombras y profundidad**: Efecto neumórfico en todos los paneles
4. **Colores destacados**: Nodos animados durante recorridos

## 5.4 Tecnologías Usadas en el Juego

### Canvas API
Utilicé Canvas para dibujar el árbol porque:
- Permite dibujo personalizado de formas
- Excelente rendimiento
- Control total sobre la visualización

### Animaciones
Implementé animaciones con:
- **CSS Animations**: Para transiciones de UI
- **JavaScript**: Para animaciones de recorridos
- **Promises**: Para secuenciar las animaciones

### Event Listeners
Configuré eventos para:
- Clicks en botones
- Tecla Enter en inputs
- Cambios en radio buttons
- Resize de ventana

## 5.5 Flujo de Datos

```
Usuario → Input → Validación → Árbol → Visualizador → Canvas
                                  ↓
                            Recorridos → Animación → Resultado
```

### [SECCIÓN PARA IMAGEN 5.1: Captura de la pantalla principal del juego]

### [SECCIÓN PARA IMAGEN 5.2: Captura insertando un valor en BST]

### [SECCIÓN PARA IMAGEN 5.3: Captura de un BST completo con varios nodos]

### [SECCIÓN PARA IMAGEN 5.4: Captura de la animación de recorrido Preorden]

### [SECCIÓN PARA IMAGEN 5.5: Captura del resultado de recorrido Inorden]

### [SECCIÓN PARA IMAGEN 5.6: Captura cambiando a Max-Heap]

### [SECCIÓN PARA IMAGEN 5.7: Captura de un Max-Heap con varios nodos]

### [SECCIÓN PARA IMAGEN 5.8: Captura de la animación de recorrido Amplitud]

### [SECCIÓN PARA IMAGEN 5.9: Captura de notificación de éxito]

### [SECCIÓN PARA IMAGEN 5.10: Captura del panel de información]

---

# 6. CONCLUSIONES

## 6.1 Conclusión Individual - Alan

[Espacio para que Alan escriba su conclusión personal sobre el proyecto, lo que aprendió, los desafíos que enfrentó y su experiencia desarrollando el juego]

---

## 6.2 Conclusión Individual - Uziel

[Espacio para que Uziel escriba su conclusión personal sobre el proyecto, lo que aprendió, los desafíos que enfrentó y su experiencia desarrollando el juego]

---

## 6.3 Conclusión General del Proyecto

### Logros Alcanzados

En este proyecto logramos implementar exitosamente:

1. **Dos tipos de árboles binarios**:
   - BST (Árbol de Búsqueda Binaria)
   - Max-Heap (Montículo Máximo)

2. **Cuatro recorridos estándar**:
   - Amplitud (Breadth-First)
   - Preorden (PreOrder)
   - Inorden (InOrder)
   - Postorden (PostOrder)

3. **Interfaz visual moderna**:
   - Diseño neumórfico atractivo
   - Animaciones suaves
   - Visualización en tiempo real

4. **Código bien estructurado**:
   - Separación Frontend/Backend
   - Código documentado
   - Tipado con TypeScript

### Aprendizajes Clave

Durante el desarrollo del proyecto aprendimos:

1. **Estructuras de Datos**:
   - Cómo funcionan los árboles binarios
   - Diferencias entre BST y Heap
   - Implementación de recorridos

2. **Programación**:
   - TypeScript y tipado estático
   - Programación Orientada a Objetos
   - Separación de responsabilidades

3. **Diseño Web**:
   - Neumorfismo y diseño moderno
   - Canvas API para visualización
   - Animaciones y transiciones

4. **Herramientas**:
   - Vite para desarrollo
   - Git para control de versiones
   - Configuración de proyectos

### Desafíos Superados

Los principales desafíos que enfrentamos fueron:

1. **Visualización del árbol**: Calcular las posiciones correctas de los nodos
2. **Animaciones**: Sincronizar las animaciones de recorridos
3. **Heap en árbol**: Convertir el array del heap a estructura de árbol
4. **Responsive**: Adaptar el canvas a diferentes tamaños

### Aplicaciones Prácticas

Este proyecto demuestra aplicaciones reales de árboles binarios:

1. **BST**: Bases de datos, sistemas de archivos, autocompletado
2. **Heap**: Colas de prioridad, algoritmos de ordenamiento, planificación de tareas
3. **Recorridos**: Procesamiento de datos, búsquedas, evaluación de expresiones

### Valor Educativo

El juego cumple su propósito educativo al:
- Hacer visual un concepto abstracto
- Permitir experimentación interactiva
- Mostrar diferencias entre estructuras
- Facilitar la comprensión de algoritmos

### Posibles Mejoras Futuras

Para versiones futuras, se podría:
1. Agregar más tipos de árboles (AVL, Rojo-Negro)
2. Implementar eliminación de nodos
3. Agregar modo de comparación lado a lado
4. Incluir más información educativa
5. Agregar tests unitarios
6. Implementar guardado de árboles

### Conclusión Final

Este proyecto demuestra que las estructuras de datos pueden ser enseñadas de manera visual e interactiva. La combinación de código bien estructurado, diseño moderno y animaciones hace que conceptos complejos sean más accesibles y comprensibles.

El uso de TypeScript, la separación Frontend/Backend y el diseño neumórfico resultaron en un proyecto profesional y educativo que cumple con todos los requisitos establecidos.

---

## Agradecimientos

Agradecemos a nuestro profesor de Estructura de Datos por la guía y el conocimiento compartido durante el curso.

---

**Fin de la Documentación**

*Proyecto desarrollado con 💚 por Alan & Uziel*
