# 🍽️ Frontend-Comidas

Aplicación web desarrollada en **React 19 + TypeScript + Vite** que consume la API de pedidos de comidas para un Centro de Distribución (CEDIS). Permite a los colaboradores realizar su solicitud diaria de desayunos y comidas, y al administrador gestionar los pedidos, el menú semanal y las solicitudes de cambio.

---

## 🚀 Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| React | `^19.2` | Librería de UI |
| TypeScript | `~5.9` | Tipado estático |
| Vite | `^7.3` | Bundler y servidor de desarrollo |
| React Router DOM | `^7.13` | Enrutamiento SPA |
| Zustand | `^5.0` | Gestión de estado global |
| Axios | `^1.13` | Cliente HTTP |
| React Hook Form | `^7.71` | Manejo de formularios |
| React Toastify | `^11.0` | Notificaciones toast |

---

## 🏛️ Arquitectura — Atomic Design + Clean Architecture

El proyecto combina **Atomic Design** para la capa de UI con los principios de **Clean Architecture** para la lógica de negocio y el acceso a datos.

```
src/
├── components/                ← 🎨 Atomic Design (UI por capas)
│   ├── atoms/                 ← Unidades mínimas reutilizables
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Input/
│   │   ├── Select/
│   │   └── Spinner/
│   ├── molecules/             ← Combinaciones de átomos con propósito
│   │   ├── DateFilter/
│   │   ├── DateInput/
│   │   ├── MenuDayCard/
│   │   ├── MenuDayRow/
│   │   ├── PedidoItem/
│   │   └── StatCard/
│   ├── organisms/             ← Secciones completas e independientes
│   │   ├── Header/
│   │   ├── MenuEditor/
│   │   ├── PedidoForm/
│   │   ├── PedidoList/
│   │   ├── Sidebar/
│   │   ├── SolicitudCambioForm/
│   │   ├── SolicitudesPanel/
│   │   └── WeeklyMenu/
│   └── templates/             ← Layouts que componen organismos
│       ├── ColaboradorTemplate.tsx
│       └── DashboardTemplate.tsx
│
├── pages/                     ← 📄 Páginas (instancias de templates)
│   ├── Colaborador/
│   ├── Dashboard/
│   ├── Login/
│   ├── Menu/
│   └── Settings/
│
├── domain/                    ← 🧠 Núcleo del negocio (sin dependencias externas)
│   ├── entities/              ← Tipos/interfaces: Pedido, Usuario
│   ├── observers/             ← Patrón Observer del dominio
│   └── services/              ← Contratos de servicios del dominio
│
├── infrastructure/            ← 🔧 Implementaciones concretas
│   ├── api/                   ← axiosClient.ts (instancia configurada de Axios)
│   └── repositories/          ← Implementaciones de los repositorios del dominio
│
├── store/                     ← 🗃️ Estado global (Zustand)
│   ├── appStatusStore.ts      ← Estado de bloqueo de la app
│   ├── appStore.ts            ← Estado general de la app
│   ├── authStore.ts           ← Autenticación (usuario actual)
│   ├── menuStore.ts           ← Menú semanal
│   ├── pedidoStore.ts         ← Pedidos
│   ├── solicitudStore.ts      ← Solicitudes de cambio
│   └── usuarioStore.ts        ← Usuarios/áreas
│
├── hooks/                     ← ⚡ Custom Hooks
│   ├── useAppStatus.ts        ← Estado de bloqueo de la app
│   ├── useAppStatusPolling.ts ← Polling periódico del estado
│   └── usePedidoActivo.ts     ← Pedido activo del usuario actual
│
├── routes/
│   └── ProtectedRoute.tsx     ← Guard de rutas privadas
│
├── app/router/                ← Configuración del router
└── main.tsx                   ← Punto de entrada
```

---

## 🎨 Atomic Design — Niveles

### ⚛️ Átomos
Los bloques más pequeños e indivisibles de la UI. No tienen dependencias de negocio.

| Componente | Descripción |
|---|---|
| `Button` | Botón reutilizable con variantes de estilo |
| `Input` | Campo de texto controlado |
| `Select` | Selector desplegable |
| `Badge` | Etiqueta de estado (ej. ACTIVO, CANCELADO) |
| `Card` | Contenedor con sombra y bordes redondeados |
| `Spinner` | Indicador de carga |

### 🧪 Moléculas
Combinaciones de átomos con un propósito funcional específico.

| Componente | Descripción |
|---|---|
| `MenuDayCard` | Tarjeta que muestra el menú de un día (desayuno + comida) |
| `MenuDayRow` | Fila editable del menú de un día (para el admin) |
| `PedidoItem` | Item de la lista de pedidos con estado y acciones |
| `StatCard` | Tarjeta de estadística (total desayunos/comidas) |
| `DateFilter` | Filtro de fecha con selector |
| `DateInput` | Input específico para fechas |

### 🦠 Organismos
Secciones completas e independientes de la interfaz.

| Componente | Descripción |
|---|---|
| `Header` | Barra de navegación superior |
| `Sidebar` | Menú lateral de navegación (admin) |
| `PedidoForm` | Formulario completo para crear un pedido |
| `PedidoList` | Lista completa de pedidos del día |
| `WeeklyMenu` | Vista del menú semanal completo |
| `MenuEditor` | Editor del menú semanal (solo admin) |
| `SolicitudCambioForm` | Formulario para solicitar modificación de pedido |
| `SolicitudesPanel` | Panel admin para gestionar solicitudes pendientes |

### 🖼️ Templates
Layouts estructurales que definen la disposición de los organismos.

| Template | Descripción |
|---|---|
| `ColaboradorTemplate` | Layout para las vistas del colaborador (header + contenido) |
| `DashboardTemplate` | Layout del panel admin (sidebar + header + contenido) |

### 📄 Pages
Instancias concretas de los templates con datos reales.

| Página | Ruta | Descripción |
|---|---|---|
| `Login` | `/` | Selección de área + acceso a la app |
| `Colaborador` | `/colaborador` | Vista principal del colaborador: ver menú y hacer pedido |
| `Dashboard` | `/dashboard` | Panel admin: pedidos del día, stats, exportar |
| `Menu` | `/menu` | Gestión del menú semanal (admin) |
| `Settings` | `/settings` | Configuración: PIN, bloqueo de app, etc. |

---

## 🗃️ Gestión de estado — Zustand

Cada dominio tiene su propio store independiente, aplicando el **Principio de Responsabilidad Única (SRP)**:

```
authStore      → Usuario autenticado (área seleccionada, es_admin)
menuStore      → Menú semanal actual
pedidoStore    → Pedidos del día / pedido del usuario
solicitudStore → Solicitudes de cambio pendientes
usuarioStore   → Lista de áreas/usuarios
appStatusStore → Estado de bloqueo de la app (bloqueada: true/false)
appStore       → Estado general compartido de la aplicación
```

---

## 📐 Principios SOLID aplicados

| Principio | Aplicación en el proyecto |
|---|---|
| **S** — Single Responsibility | Cada átomo, molécula y store tiene una única responsabilidad |
| **O** — Open/Closed | Los componentes aceptan props para extender su comportamiento sin modificar su código |
| **L** — Liskov Substitution | Los repositorios de infraestructura implementan contratos del dominio de forma intercambiable |
| **I** — Interface Segregation | Las entidades de dominio (`Pedido`, `Usuario`) definen solo los campos que necesitan |
| **D** — Dependency Inversion | Los componentes y hooks dependen de interfaces del dominio, no de Axios directamente |

---

## ⚡ Custom Hooks

| Hook | Descripción |
|---|---|
| `useAppStatus` | Obtiene el estado de bloqueo actual de la app desde el store |
| `useAppStatusPolling` | Realiza polling periódico a la API para detectar cambios de estado de bloqueo en tiempo real |
| `usePedidoActivo` | Obtiene y expone el pedido activo del usuario autenticado para el día actual |

---

## 🔒 Protección de rutas

`ProtectedRoute` verifica si el usuario está autenticado antes de renderizar rutas privadas. Si no hay sesión activa, redirige automáticamente al Login.

```tsx
<Route element={<ProtectedRoute />}>
  <Route path="/colaborador" element={<ColaboradorPage />} />
  <Route path="/dashboard" element={<DashboardPage />} />
  <Route path="/menu" element={<MenuPage />} />
  <Route path="/settings" element={<SettingsPage />} />
</Route>
```

---

## ⚙️ Instalación y configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/CarlosPaz64/Frontend-comidas.git
cd Frontend-comidas
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz:

```env
VITE_API_URL=http://localhost:3000
```

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

### 5. Build para producción
```bash
npm run build
npm run preview
```

---

## 📦 Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo con HMR
npm run build    # Compila TypeScript + genera bundle de producción
npm run lint     # Ejecuta ESLint
npm run preview  # Previsualiza el build de producción
```

---

## 🔗 Proyecto relacionado

Este frontend consume la [API-Comidas](https://github.com/CarlosPaz64/API-Comidas) — backend construido con Express + TypeScript + Clean Architecture + MySQL.

---
Desarrollado por **CarlosPaz64**  
🔗 [github.com/CarlosPaz64](https://github.com/CarlosPaz64)
